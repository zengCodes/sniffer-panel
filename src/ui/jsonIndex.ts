import { ScanAbortedError, floorIndex, yieldToMain } from './scanCore';

/**
 * JSON 偏移索引:顺序扫一遍原文,只记录每个节点的偏移量与父子关系(TypedArray),
 * 不保留任何值,所以 30MB 的 JSON 不会像 JSON.parse 那样膨胀成几百 MB 的对象。
 * 用途:
 * - 命中偏移 → 所在节点 → JSONPath,并沿父链自动展开树;
 * - 键 / 值范围过滤(命中落在 key 区间还是 value 区间);
 * - 直接驱动懒加载的索引树(子节点按 firstChild / nextSibling 链按需读取)。
 *
 * 每个节点约 29 字节(starts/ends/parents/keys/ords/firstChild/nextSibling 各 4B + kinds 1B),
 * 100 万节点约 29MB,而 JSON.parse 同体量通常要 200MB 以上。
 */

/** 节点类型 */
export enum JsonKind {
  Object = 0,
  Array = 1,
  String = 2,
  Number = 3,
  /** true / false / null */
  Literal = 4,
}

/** keys 数组里"无键"(数组元素 / 根)的哨兵 */
export const NO_KEY = 0xffffffff;

export interface JsonIndex {
  /** 节点数 */
  count: number;
  /** 值起始偏移:容器指向 { 或 [,字符串含开引号 */
  starts: Uint32Array;
  /** 值结束偏移(不含):容器指向 } 或 ] 之后 */
  ends: Uint32Array;
  /** 父节点下标,根为 -1 */
  parents: Int32Array;
  /** 对象成员 key 的起始偏移(含开引号),数组元素 / 根为 NO_KEY */
  keys: Uint32Array;
  /** 在父容器中的序号:对象为第几个键,数组为下标 */
  ords: Uint32Array;
  kinds: Uint8Array;
  /** 第一个子节点下标,-1 无 */
  firstChild: Int32Array;
  /** 下一个兄弟节点下标,-1 无 */
  nextSibling: Int32Array;
  /** 对象 key 区间(升序),用于键 / 值范围过滤 */
  keyStarts: Uint32Array;
  keyEnds: Uint32Array;
}

export interface BuildOptions {
  signal?: AbortSignal;
  onProgress?: (scanned: number, total: number) => void;
  /** 每处理多少字符让出一次主线程 */
  chunk?: number;
}

export class JsonIndexError extends Error {
  /** 出错位置的字符偏移 */
  offset: number;
  constructor(message: string, offset: number) {
    super(`${message}(偏移 ${offset})`);
    this.offset = offset;
  }
}

interface Frame {
  node: number;
  isObject: boolean;
  /** 对象:key 已读,下一 token 必须是值 */
  pendingValue: boolean;
  /** 对象:当前成员 key 的起始偏移 */
  pendingKey: number;
  childCount: number;
  lastChild: number;
  /** 上一个有效 token 是值,此时逗号才合法 */
  allowComma: boolean;
}

const isWs = (c: number): boolean => c === 32 || c === 9 || c === 10 || c === 13;
const isDigit = (c: number): boolean => c >= 48 && c <= 57;

/** 从开引号扫到闭引号之后,处理反斜杠转义 */
function scanString(text: string, i: number, n: number): number {
  let j = i + 1;
  while (j < n) {
    const c = text.charCodeAt(j);
    if (c === 92) j += 2;
    else if (c === 34) return j + 1;
    else j++;
  }
  throw new JsonIndexError('字符串未闭合', i);
}

function scanNumber(text: string, i: number, n: number): number {
  let j = i;
  if (text.charCodeAt(j) === 45) j++;
  let digits = 0;
  while (j < n && isDigit(text.charCodeAt(j))) {
    j++;
    digits++;
  }
  if (!digits) throw new JsonIndexError('数字格式错误', i);
  if (j < n && text.charCodeAt(j) === 46) {
    j++;
    while (j < n && isDigit(text.charCodeAt(j))) j++;
  }
  if (j < n && (text.charCodeAt(j) === 101 || text.charCodeAt(j) === 69)) {
    j++;
    if (j < n && (text.charCodeAt(j) === 43 || text.charCodeAt(j) === 45)) j++;
    let e = 0;
    while (j < n && isDigit(text.charCodeAt(j))) {
      j++;
      e++;
    }
    if (!e) throw new JsonIndexError('数字格式错误', i);
  }
  return j;
}

/** 顺序扫描构建索引;每处理 chunk 字符让出一次主线程,可中断 */
export async function buildJsonIndex(text: string, o: BuildOptions = {}): Promise<JsonIndex> {
  const n = text.length;
  const starts: number[] = [];
  const ends: number[] = [];
  const parents: number[] = [];
  const keys: number[] = [];
  const ords: number[] = [];
  const kinds: number[] = [];
  const firstChild: number[] = [];
  const nextSibling: number[] = [];
  const keyStarts: number[] = [];
  const keyEnds: number[] = [];
  const stack: Frame[] = [];
  const chunk = o.chunk ?? 1_000_000;
  let nextYield = chunk;

  function push(start: number, end: number, parent: Frame | null, key: number, ord: number, kind: JsonKind): number {
    const id = starts.length;
    starts.push(start);
    ends.push(end);
    parents.push(parent ? parent.node : -1);
    keys.push(key);
    ords.push(ord);
    kinds.push(kind);
    firstChild.push(-1);
    nextSibling.push(-1);
    if (parent) {
      if (parent.lastChild === -1) firstChild[parent.node] = id;
      else nextSibling[parent.lastChild] = id;
      parent.lastChild = id;
    }
    return id;
  }

  /** 解析一个值,返回值结束后的偏移 */
  function parseValue(i: number, parent: Frame | null, key: number, ord: number): number {
    const c = text.charCodeAt(i);
    if (c === 123 || c === 91) {
      const node = push(i, i + 1, parent, key, ord, c === 123 ? JsonKind.Object : JsonKind.Array);
      stack.push({ node, isObject: c === 123, pendingValue: false, pendingKey: NO_KEY, childCount: 0, lastChild: -1, allowComma: false });
      return i + 1;
    }
    let end: number;
    let kind: JsonKind;
    if (c === 34) {
      end = scanString(text, i, n);
      kind = JsonKind.String;
    } else if (c === 45 || isDigit(c)) {
      end = scanNumber(text, i, n);
      kind = JsonKind.Number;
    } else if (text.startsWith('true', i) || text.startsWith('null', i)) {
      end = i + 4;
      kind = JsonKind.Literal;
    } else if (text.startsWith('false', i)) {
      end = i + 5;
      kind = JsonKind.Literal;
    } else {
      throw new JsonIndexError('非法字符', i);
    }
    push(i, end, parent, key, ord, kind);
    return end;
  }

  let i = 0;
  while (i < n) {
    if (i >= nextYield) {
      if (o.signal?.aborted) throw new ScanAbortedError();
      o.onProgress?.(i, n);
      await yieldToMain();
      nextYield = i + chunk;
    }
    while (i < n && isWs(text.charCodeAt(i))) i++;
    if (i >= n) break;
    const top = stack[stack.length - 1];
    if (!top) {
      // 根值只允许一个:若是容器,后续由栈顶帧继续解析;否则后面不能再有内容
      i = parseValue(i, null, NO_KEY, 0);
      if (stack.length) continue;
      while (i < n && isWs(text.charCodeAt(i))) i++;
      if (i < n) throw new JsonIndexError('根值之后有多余内容', i);
      break;
    }
    const c = text.charCodeAt(i);
    if (c === (top.isObject ? 125 : 93)) {
      if (top.isObject && top.pendingValue) throw new JsonIndexError('对象成员缺少值', i);
      // 有子节点但上一个 token 是逗号 → 尾逗号,与 JSON.parse 保持一致拒绝
      if (top.childCount > 0 && !top.allowComma) throw new JsonIndexError('末尾多余逗号', i);
      ends[top.node] = i + 1;
      stack.pop();
      i++;
      continue;
    }
    if (c === 44) {
      if (!top.allowComma) throw new JsonIndexError('逗号位置错误', i);
      i++;
      top.allowComma = false;
      continue;
    }
    if (top.isObject) {
      if (top.pendingValue) {
        i = parseValue(i, top, top.pendingKey, top.childCount);
        top.childCount++;
        top.pendingValue = false;
        top.allowComma = true;
      } else {
        if (c !== 34) throw new JsonIndexError('对象键必须是字符串', i);
        const keyStart = i;
        let j = scanString(text, i, n);
        while (j < n && isWs(text.charCodeAt(j))) j++;
        if (text.charCodeAt(j) !== 58) throw new JsonIndexError('对象键之后缺少冒号', j);
        top.pendingKey = keyStart;
        top.pendingValue = true;
        keyStarts.push(keyStart);
        keyEnds.push(j);
        i = j + 1;
      }
    } else {
      i = parseValue(i, top, NO_KEY, top.childCount);
      top.childCount++;
      top.allowComma = true;
    }
  }
  if (stack.length) {
    const open = stack[stack.length - 1].node;
    throw new JsonIndexError('容器未闭合', starts[open]);
  }
  if (!starts.length) throw new JsonIndexError('内容为空', 0);

  o.onProgress?.(n, n);
  return {
    count: starts.length,
    starts: Uint32Array.from(starts),
    ends: Uint32Array.from(ends),
    parents: Int32Array.from(parents),
    keys: Uint32Array.from(keys),
    ords: Uint32Array.from(ords),
    kinds: Uint8Array.from(kinds),
    firstChild: Int32Array.from(firstChild),
    nextSibling: Int32Array.from(nextSibling),
    keyStarts: Uint32Array.from(keyStarts),
    keyEnds: Uint32Array.from(keyEnds),
  };
}

/** 偏移是否落在某个对象 key 的区间内(含引号) */
export function isInKey(idx: JsonIndex, offset: number): boolean {
  const k = floorIndex(idx.keyStarts, offset);
  return k !== -1 && offset < idx.keyEnds[k];
}

/** 包含该偏移的最深节点;落在根外空白处返回 -1 */
export function nodeAt(idx: JsonIndex, offset: number): number {
  let k = floorIndex(idx.starts, offset);
  while (k !== -1 && offset >= idx.ends[k]) k = idx.parents[k];
  return k;
}

/** 键 / 值范围过滤器:交给扫描层在收集命中时过滤 */
export function makeScopeFilter(idx: JsonIndex): (offset: number, length: number, scope: 'all' | 'key' | 'value') => boolean {
  return (offset, _length, scope) => {
    if (scope === 'all') return true;
    const inKey = isInKey(idx, offset);
    return scope === 'key' ? inKey : !inKey && nodeAt(idx, offset) !== -1;
  };
}

/** key 的文本(已去引号;含转义时走 JSON.parse 还原) */
export function keyText(idx: JsonIndex, text: string, node: number): string {
  const k = idx.keys[node];
  if (k === NO_KEY) return '';
  const end = scanString(text, k, text.length);
  const raw = text.slice(k, end);
  return raw.includes('\\') ? (JSON.parse(raw) as string) : raw.slice(1, -1);
}

const IDENT_RE = /^[A-Za-z_$][A-Za-z0-9_$]*$/;

/** 节点的 JSONPath,如 $.data.list[1234].name */
export function pathOf(idx: JsonIndex, text: string, node: number): string {
  const segs: string[] = [];
  for (let i = node; i >= 0 && idx.parents[i] !== -1; i = idx.parents[i]) {
    const p = idx.parents[i];
    if (idx.kinds[p] === JsonKind.Array) segs.unshift(`[${idx.ords[i]}]`);
    else {
      const key = keyText(idx, text, i);
      segs.unshift(IDENT_RE.test(key) ? `.${key}` : `[${JSON.stringify(key)}]`);
    }
  }
  return `$${segs.join('')}`;
}

/** 节点原文片段(容器只取开头一段) */
export function nodePreview(idx: JsonIndex, text: string, node: number, limit = 120): string {
  const s = idx.starts[node];
  const e = Math.min(idx.ends[node], s + limit);
  const isContainer = idx.kinds[node] <= JsonKind.Array;
  const out = text.slice(s, isContainer ? e : idx.ends[node]);
  return isContainer && idx.ends[node] > s + limit ? `${out}…` : out;
}

/** 容器的直接子节点数(沿 firstChild / nextSibling 链数一遍) */
export function childCount(idx: JsonIndex, node: number): number {
  let c = 0;
  for (let k = idx.firstChild[node]; k !== -1; k = idx.nextSibling[k]) c++;
  return c;
}

/** 容器的第 from 到 to 个子节点(不含 to) */
export function childrenRange(idx: JsonIndex, node: number, from: number, to: number): number[] {
  const out: number[] = [];
  let k = idx.firstChild[node];
  for (let i = 0; k !== -1 && i < to; i++, k = idx.nextSibling[k]) {
    if (i >= from) out.push(k);
  }
  return out;
}
