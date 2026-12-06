import { computed, onBeforeUnmount, reactive, shallowRef, watch } from 'vue';
import type { CapturedRecord } from '../types';
import { getBody, store } from '../store/records';
import { settings } from '../store/settings';
import { db } from '../capture/db';
import { yieldToMain } from './scanCore';

/**
 * 全局内容搜索:在顶部搜索框的"全文"模式下,跨所有已捕获记录匹配关键词。
 * - 范围:URL / 方法 / 状态码 / 请求与响应头 / 请求体 / 响应体;
 * - 纯文本子串匹配,统一忽略大小写(详情内的搜索条仍可选择正则等高级选项);
 * - 逐条扫描 + 周期性让出主线程,输入变化或记录增长时重扫,代际号丢弃旧结果;
 * - 响应体在内存缓存(32MB 预算)里取不到且开启持久化时,从 IndexedDB 补读。
 */

/** 单条记录命中计数上限:徽标最多展示 999+ */
const MAX_HITS_PER_RECORD = 1000;
/** 单轮最多扫描的正文(请求体 + 响应体)字符数,超出即截断,防止大库拖慢主线程 */
const MAX_SCAN_CHARS = 64 * 1024 * 1024;
/** 输入 / 记录变化后的扫描防抖 */
const DEBOUNCE_MS = 250;
/** 每处理这么多种记录让出一次主线程 */
const YIELD_EVERY = 8;

export interface GlobalSearchState {
  /** 本轮扫描进行中 */
  scanning: boolean;
  /** 已扫描记录数 */
  scanned: number;
  /** 本轮总记录数 */
  total: number;
  /** 命中记录数 */
  matched: number;
  /** 命中总处数(每条封顶后累加) */
  totalHits: number;
  /** 正文超出扫描预算,结果可能不完整 */
  truncated: boolean;
  elapsedMs: number;
}

/** 统计纯文本子串命中数,达到 limit 提前停止 */
function countHits(text: string, needle: string, limit: number): number {
  if (!text || limit <= 0) return 0;
  const hay = text.toLowerCase();
  let n = 0;
  let i = hay.indexOf(needle);
  while (i !== -1) {
    if (++n >= limit) break;
    i = hay.indexOf(needle, i + needle.length);
  }
  return n;
}

/** 请求 / 响应头拼成可搜索文本(值里可能包含目标关键词) */
function headerText(r: CapturedRecord): string {
  let out = '';
  for (const h of r.reqHeaders) out += `${h.name}: ${h.value}\n`;
  for (const h of r.resHeaders) out += `${h.name}: ${h.value}\n`;
  return out;
}

export function useGlobalSearch() {
  const state = reactive<GlobalSearchState>({
    scanning: false,
    scanned: 0,
    total: 0,
    matched: 0,
    totalHits: 0,
    truncated: false,
    elapsedMs: 0,
  });
  /** id → 命中处数;整体替换以驱动列表重算 */
  const hits = shallowRef<Map<string, number>>(new Map());

  /** 仅"全文"模式且有关键词时才需要扫描 */
  const active = computed(() => store.contentSearch && !!store.filter.trim());

  let gen = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  /** 扫描期间记录数增长:结束后补跑一轮,避免中断当前进度 */
  let dirty = false;

  function reset(): void {
    state.scanning = false;
    state.scanned = 0;
    state.total = 0;
    state.matched = 0;
    state.totalHits = 0;
    state.truncated = false;
    state.elapsedMs = 0;
    hits.value = new Map();
  }

  function schedule(): void {
    clearTimeout(timer);
    timer = setTimeout(() => void scan(), DEBOUNCE_MS);
  }

  async function scan(): Promise<void> {
    const myGen = ++gen;
    clearTimeout(timer);
    const q = store.filter.trim().toLowerCase();
    if (!q || !store.contentSearch) {
      reset();
      return;
    }

    // 快照:本轮扫描期间到达的新记录由 length watcher 在结束后补跑
    const records = store.records.slice();
    state.scanning = true;
    state.scanned = 0;
    state.total = records.length;
    state.matched = 0;
    state.totalHits = 0;
    state.truncated = false;
    state.elapsedMs = 0;
    hits.value = new Map();

    const t0 = performance.now();
    const next = new Map<string, number>();
    /** 已扫描的正文长度,用于总预算控制 */
    let scannedChars = 0;
    let budgetExhausted = false;

    for (let i = 0; i < records.length; i++) {
      if (myGen !== gen) return;
      const r = records[i];
      let count = 0;

      const add = (text: string): void => {
        if (count >= MAX_HITS_PER_RECORD) return;
        count += countHits(text, q, MAX_HITS_PER_RECORD - count);
      };

      add(r.url);
      add(r.method);
      add(String(r.status));
      add(headerText(r));

      /** 正文受总字符预算约束:超预算后不再扫任何正文,只保留 URL / 头等小字段结果 */
      const addBody = (text: string): void => {
        if (!text || budgetExhausted || count >= MAX_HITS_PER_RECORD) return;
        if (scannedChars + text.length > MAX_SCAN_CHARS) {
          budgetExhausted = true;
          state.truncated = true;
          return;
        }
        scannedChars += text.length;
        add(text);
      };

      addBody(r.reqBody);

      // 响应体统一存在有界缓存里;被淘汰且开启持久化时从 IndexedDB 兜底补读
      let body = getBody(r.id) ?? r.body;
      if (!body && !budgetExhausted && settings.persist) {
        const full = await db.get(r.id);
        if (myGen !== gen) return;
        body = full?.body ?? '';
      }
      addBody(body);

      if (count) {
        next.set(r.id, Math.min(count, MAX_HITS_PER_RECORD));
        state.totalHits += Math.min(count, MAX_HITS_PER_RECORD);
      }
      state.scanned = i + 1;
      if ((i + 1) % YIELD_EVERY === 0) await yieldToMain();
    }

    if (myGen !== gen) return;
    hits.value = next;
    state.matched = next.size;
    state.scanning = false;
    state.elapsedMs = Math.round(performance.now() - t0);

    if (dirty) {
      dirty = false;
      schedule();
    }
  }

  watch(
    () => [store.contentSearch, store.filter],
    () => {
      dirty = false;
      if (!active.value) {
        ++gen;
        clearTimeout(timer);
        reset();
        return;
      }
      schedule();
    },
  );

  // 只监听条数变化:流式响应原地更新不应反复触发全量重扫
  watch(
    () => store.records.length,
    () => {
      if (!active.value) return;
      if (state.scanning) dirty = true;
      else schedule();
    },
  );

  onBeforeUnmount(() => {
    ++gen;
    clearTimeout(timer);
  });

  return { state, hits };
}
