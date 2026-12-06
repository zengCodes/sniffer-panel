import { computed, onBeforeUnmount, reactive, ref, watch, type Ref } from 'vue';
import { MAX_HITS, ScanAbortedError } from './scanCore';
import { scanAnywhere } from './workerClient';

/**
 * 响应体搜索:组合式状态(JSON / Raw 两个 Tab 共用一份)。
 * 扫描核心在 scanCore.ts,能建 Worker 时走 workerClient.scanAnywhere 挪出主线程,
 * 否则回退主线程分片;带键 / 值范围过滤(accept 函数)时始终主线程。
 */
export {
  MAX_HITS,
  ScanAbortedError,
  buildVisualLines,
  floorIndex,
  lowerBound,
  scanText,
  yieldToMain,
} from './scanCore';
export type { ScanOptions, ScanResult } from './scanCore';

export type SearchScope = 'all' | 'key' | 'value';

export interface BodySearchState {
  open: boolean;
  query: string;
  ignoreCase: boolean;
  regex: boolean;
  word: boolean;
  scope: SearchScope;
  offsets: number[];
  lens: number[];
  scanning: boolean;
  /** 0 ~ 1 */
  progress: number;
  elapsedMs: number;
  /** 当前命中下标,-1 表示无 */
  active: number;
  error: string;
  /** 命中数达到上限被截断 */
  reachedMax: boolean;
  /** 是否展开结果列表(JSONPath + 上下文) */
  showList: boolean;
}

/** 面板任意位置 Ctrl/Cmd+F 时递增,详情里的搜索条响应打开 */
const searchDemand = ref(0);
/** 由列表全文搜索带入的关键词,消费一次后置空 */
let pendingQuery: string | null = null;
export function requestBodySearch(query?: string): void {
  if (query != null) pendingQuery = query;
  searchDemand.value++;
}

/**
 * 响应体搜索的状态与动作:JSON / Raw 两个 Tab 共用一份,
 * 切换记录时自动中断扫描并清空结果。
 * @param body 响应体全文(响应式)
 * @param resetKey 变化即重置(传记录 id)
 * @param scopeFilter 键 / 值范围过滤器(由 JSON 偏移索引提供),为 null 时范围选项不可用
 * @param available 当前是否允许搜索(Headers 页 / 无响应体时 Ctrl+F 不响应)
 */
export function useBodySearch(
  body: Ref<string>,
  resetKey: () => string | number | null | undefined,
  scopeFilter: Ref<((offset: number, length: number, scope: SearchScope) => boolean) | null>,
  available: Ref<boolean>,
) {
  const s = reactive<BodySearchState>({
    open: false,
    query: '',
    ignoreCase: false,
    regex: false,
    word: false,
    scope: 'all',
    offsets: [],
    lens: [],
    scanning: false,
    progress: 0,
    elapsedMs: 0,
    active: -1,
    error: '',
    reachedMax: false,
    showList: true,
  });

  let controller: AbortController | null = null;
  let timer: ReturnType<typeof setTimeout> | undefined;
  // 代际号:每次 run / reset 递增,旧扫描的异步回调据此作废
  let gen = 0;

  const total = computed(() => s.offsets.length);
  /** 当前命中的起始偏移,Raw 视图据此滚动定位 */
  const activeOffset = computed(() =>
    s.active >= 0 && s.active < s.offsets.length ? s.offsets[s.active] : null,
  );
  /** 键 / 值范围过滤需要 JSON 偏移索引,未构建时选项置灰 */
  const canScope = computed(() => scopeFilter.value != null);

  function stop(): void {
    controller?.abort();
    controller = null;
  }

  async function run(): Promise<void> {
    clearTimeout(timer);
    stop();
    const myGen = ++gen;
    s.offsets = [];
    s.lens = [];
    s.active = -1;
    s.error = '';
    s.reachedMax = false;
    const text = body.value;
    const q = s.query;
    if (!text || !q) {
      s.scanning = false;
      s.progress = 0;
      return;
    }
    if (s.scope !== 'all' && !canScope.value) s.scope = 'all';
    const filter = scopeFilter.value;
    const accept =
      s.scope !== 'all' && filter
        ? (off: number, len: number) => filter(off, len, s.scope)
        : undefined;
    controller = new AbortController();
    const t0 = performance.now();
    s.scanning = true;
    s.progress = 0;
    try {
      const r = await scanAnywhere(text, q, {
        ignoreCase: s.ignoreCase,
        regex: s.regex,
        word: s.word,
        maxHits: MAX_HITS,
        signal: controller.signal,
        accept,
        onProgress: (done, tot) => {
          if (myGen === gen) s.progress = tot ? done / tot : 1;
        },
      });
      if (myGen !== gen) return;
      s.offsets = r.offsets;
      s.lens = r.lens;
      s.reachedMax = r.offsets.length >= MAX_HITS;
      s.active = r.offsets.length ? 0 : -1;
    } catch (e) {
      if (e instanceof ScanAbortedError) return;
      if (myGen === gen) s.error = e instanceof Error ? e.message : String(e);
    } finally {
      if (myGen === gen) {
        s.scanning = false;
        s.progress = 1;
        s.elapsedMs = Math.round(performance.now() - t0);
      }
    }
  }

  /** 输入防抖 200ms;选项变化同样触发 */
  function schedule(): void {
    clearTimeout(timer);
    timer = setTimeout(run, 200);
  }

  function next(): void {
    if (!total.value) return;
    s.active = (s.active + 1) % total.value;
  }
  function prev(): void {
    if (!total.value) return;
    s.active = (s.active - 1 + total.value) % total.value;
  }
  function open(): void {
    s.open = true;
  }
  function close(): void {
    s.open = false;
    stop();
    ++gen;
    clearTimeout(timer);
    s.scanning = false;
    s.offsets = [];
    s.lens = [];
    s.active = -1;
    s.error = '';
  }

  watch(() => [s.query, s.ignoreCase, s.regex, s.word, s.scope], schedule);
  // 切换记录:中断旧扫描、清空结果;搜索条还开着且有关键词则自动在新记录上重搜
  watch(resetKey, () => {
    stop();
    ++gen;
    clearTimeout(timer);
    s.offsets = [];
    s.lens = [];
    s.active = -1;
    s.scanning = false;
    s.progress = 0;
    s.error = '';
    s.reachedMax = false;
    s.elapsedMs = 0;
    if (s.open && s.query) schedule();
  });
  // 正文异步就绪(如 IndexedDB 补读)且搜索条已打开时补搜一次,避免关键词先到、正文后到导致空结果
  watch(body, () => {
    if (s.open && s.query) schedule();
  });
  watch(searchDemand, () => {
    const q = pendingQuery;
    pendingQuery = null;
    if (q != null) {
      // 带关键词时无条件打开:正文可能还在加载,由 body watcher 在就绪后补搜
      const changed = s.query !== q;
      s.query = q;
      // 列表全文搜索固定忽略大小写,详情里保持同样的匹配口径,避免命中却搜不到
      s.ignoreCase = true;
      s.open = true;
      if (!changed) schedule();
      return;
    }
    if (available.value) s.open = true;
  });
  onBeforeUnmount(() => {
    stop();
    clearTimeout(timer);
  });

  return { s, total, activeOffset, canScope, run, next, prev, open, close };
}
