/**
 * 超大响应体搜索:扫描层(纯函数,无 DOM / Vue 依赖,主线程与 Web Worker 共用)。
 *
 * 核心原则:搜索不依赖 JSON 树,直接在原始字符串上找命中偏移量。
 * - 纯文本走原生 indexOf(百 MB/s 级),正则只在用户勾选时才用;
 * - 分片扫描 + 每片让出主线程,几十 MB 也不会卡 UI;
 * - AbortSignal 随时可中断,输入新关键词时上一轮扫描立即作废;
 * - 只存偏移量与长度,不存子串,几千条命中也只是几千个数字。
 */

export interface ScanOptions {
  /** 忽略大小写(纯文本模式会先整体 toLowerCase 一份) */
  ignoreCase?: boolean;
  /** 把 query 当正则处理 */
  regex?: boolean;
  /** 全词匹配:命中两侧不能是字母 / 数字 / _ / $ */
  word?: boolean;
  /** 命中上限,达到即停止扫描 */
  maxHits?: number;
  /** 每片字符数,默认 100 万 */
  chunk?: number;
  /** 中断信号 */
  signal?: AbortSignal;
  /** 命中过滤器(键 / 值范围过滤走这里,在计数上限之前生效;函数无法跨线程,仅主线程路径支持) */
  accept?: (offset: number, length: number) => boolean;
  /** 进度回调:已扫描字符数 / 总长度 */
  onProgress?: (scanned: number, total: number) => void;
}

export interface ScanResult {
  /** 命中起始偏移,升序 */
  offsets: number[];
  /** 与 offsets 一一对应的命中长度(正则模式下各不相同) */
  lens: number[];
}

/** 默认最多收集的命中数,超出提示用户细化关键词 */
export const MAX_HITS = 1000;

export class ScanAbortedError extends Error {
  constructor() {
    super('scan aborted');
    this.name = 'AbortError';
  }
}

function isWordChar(c: string): boolean {
  return (
    (c >= 'a' && c <= 'z') ||
    (c >= 'A' && c <= 'Z') ||
    (c >= '0' && c <= '9') ||
    c === '_' ||
    c === '$'
  );
}

function isWordBoundary(hay: string, i: number, len: number): boolean {
  const before = i > 0 ? hay[i - 1] : '';
  const after = i + len < hay.length ? hay[i + len] : '';
  return !isWordChar(before) && !isWordChar(after);
}

/**
 * 纯扫描核心:收集 [from, to) 窗口内的命中,返回下一片的起始位置。
 * 不碰 DOM、不依赖闭包,主线程分片与 Worker 共用这一份逻辑。
 */
function scanWindow(
  hay: string,
  needle: string,
  re: RegExp | null,
  from: number,
  to: number,
  word: boolean,
  maxHits: number,
  accept: ((offset: number, length: number) => boolean) | undefined,
  offsets: number[],
  lens: number[],
): number {
  if (re) {
    re.lastIndex = from;
    let m: RegExpExecArray | null;
    while ((m = re.exec(hay)) !== null) {
      if (m.index >= to) break;
      const len = m[0].length;
      if (!word || isWordBoundary(hay, m.index, len)) {
        if (!accept || accept(m.index, len)) {
          offsets.push(m.index);
          lens.push(len);
          if (offsets.length >= maxHits) break;
        }
      }
      // 零宽匹配手动前进,防死循环
      if (len === 0) re.lastIndex++;
    }
    // 第一个未收集的命中留给下一片(正则从 from 开始能重新找到它)
    return to;
  }
  let i = hay.indexOf(needle, from);
  while (i !== -1 && i < to) {
    const len = needle.length;
    if (!word || isWordBoundary(hay, i, len)) {
      if (!accept || accept(i, len)) {
        offsets.push(i);
        lens.push(len);
        if (offsets.length >= maxHits) break;
      }
    }
    i = hay.indexOf(needle, i + len);
  }
  // indexOf 不受窗口限制:命中 < to 的都已收集,>= to 的或不存在时下一片直接从 to 起
  return i > to ? i : to;
}

export function yieldToMain(): Promise<void> {
  const sched = (globalThis as { scheduler?: { yield?: () => Promise<void> } }).scheduler;
  if (sched?.yield) return sched.yield();
  return new Promise((r) => setTimeout(r, 0));
}

/** 分片扫描:边扫边回报进度,可被 signal 中断;主线程与 Worker 都调用它 */
export async function scanText(text: string, query: string, o: ScanOptions = {}): Promise<ScanResult> {
  const offsets: number[] = [];
  const lens: number[] = [];
  if (!text || !query) return { offsets, lens };

  let re: RegExp | null = null;
  if (o.regex) {
    try {
      re = new RegExp(query, o.ignoreCase ? 'gi' : 'g');
    } catch (e) {
      throw new Error(`正则无效:${e instanceof Error ? e.message : String(e)}`);
    }
  }

  const lower = !!o.ignoreCase && !o.regex;
  // 注:toLowerCase 对个别 Unicode 字符会改变长度(如 İ),ASCII 为主的 JSON 不受影响
  const hay = lower ? text.toLowerCase() : text;
  const needle = lower ? query.toLowerCase() : query;
  const maxHits = o.maxHits ?? MAX_HITS;
  const chunk = o.chunk ?? 1_000_000;

  let pos = 0;
  while (pos < text.length) {
    if (o.signal?.aborted) throw new ScanAbortedError();
    const to = Math.min(pos + chunk, text.length);
    pos = scanWindow(hay, needle, re, pos, to, !!o.word, maxHits, o.accept, offsets, lens);
    o.onProgress?.(Math.min(pos, text.length), text.length);
    if (offsets.length >= maxHits) break;
    await yieldToMain();
  }
  return { offsets, lens };
}

/** 估算字符显示宽度:全角 / CJK / emoji 按 2,其余按 1(等宽字体下的近似比例) */
function charWidth(c: number): number {
  const wide =
    c >= 0x1100 &&
    (c <= 0x115f ||
      c === 0x2329 ||
      c === 0x232a ||
      (c >= 0x2e80 && c <= 0xa4cf && c !== 0x303f) ||
      (c >= 0xac00 && c <= 0xd7a3) ||
      (c >= 0xf900 && c <= 0xfaff) ||
      (c >= 0xfe30 && c <= 0xfe6f) ||
      (c >= 0xff00 && c <= 0xff60) ||
      (c >= 0xffe0 && c <= 0xffe6) ||
      (c >= 0x1f300 && c <= 0x1faff) ||
      (c >= 0x20000 && c <= 0x3fffd));
  return wide ? 2 : 1;
}

/**
 * 视觉行表:真实行按 \n 切分,超长行再按显示宽度切段(单行几十 MB 的 JSON 也能虚拟滚动),
 * 返回每段起始偏移,末尾附 text.length 作哨兵,第 i 行的范围即 [lines[i], lines[i+1])。
 * 宽度按等宽字符估算:中文 / 全角按 2,避免按字符数切段后中文行超出容器被裁掉。
 */
export function buildVisualLines(text: string, wrap: number): Uint32Array {
  const w = Math.max(1, Math.floor(wrap));
  if (!text.length) return Uint32Array.of(0, 0);
  const starts: number[] = [0];
  let lineStart = 0;
  for (;;) {
    const nl = text.indexOf('\n', lineStart);
    const lineEnd = nl === -1 ? text.length : nl + 1;
    let width = 0;
    for (let i = lineStart; i < lineEnd; i++) {
      const cw = charWidth(text.charCodeAt(i));
      if (width > 0 && width + cw > w) {
        starts.push(i);
        width = 0;
      }
      width += cw;
    }
    if (nl === -1) break;
    lineStart = lineEnd;
  }
  starts.push(text.length);
  return Uint32Array.from(starts);
}

/** 第一个 >= x 的下标(数组升序) */
export function lowerBound(arr: ArrayLike<number>, x: number): number {
  let lo = 0;
  let hi = arr.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (arr[mid] < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/** 最后一个 <= x 的下标(数组升序),x 小于首元素时返回 -1 */
export function floorIndex(arr: ArrayLike<number>, x: number): number {
  const i = lowerBound(arr, x);
  return arr[i] === x ? i : i - 1;
}
