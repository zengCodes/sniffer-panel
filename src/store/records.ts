import { reactive } from 'vue';
import type { CapturedRecord } from '../types';

/**
 * 内存窗口上限:列表只渲染摘要;超出后淘汰最旧记录。
 * 完整记录仅在持久化开关开启时写入 IndexedDB(默认关闭),导出时优先从库里取。
 */
const MAX_MEM = 300;

export const store = reactive({
  records: [] as CapturedRecord[],
  open: false,
  unread: 0,
  filter: '',
  methodFilter: '' as string,
  statusFilter: '' as string,
  selectedId: null as string | null,
});

/**
 * 超大响应体(>5MB)不进列表 body,放这里供详情按需读取:
 * - 持久化关闭时这是唯一副本(有界,防止长会话页面撑爆内存)
 * - 持久化开启时 IndexedDB 也有,这里作为热缓存
 */
const OVERSIZED_MEM_LIMIT = 32 * 1024 * 1024;
const oversizedCache = new Map<string, string>();
let oversizedBytes = 0;

export function putOversizedBody(id: string, body: string): void {
  const prev = oversizedCache.get(id);
  if (prev != null) oversizedBytes -= prev.length;
  oversizedCache.set(id, body);
  oversizedBytes += body.length;
  while (oversizedBytes > OVERSIZED_MEM_LIMIT && oversizedCache.size > 1) {
    const first = oversizedCache.keys().next().value as string;
    oversizedBytes -= (oversizedCache.get(first) as string).length;
    oversizedCache.delete(first);
  }
}

export function getOversizedBody(id: string): string | null {
  return oversizedCache.get(id) ?? null;
}

export function addRecord(record: CapturedRecord): void {
  store.records.push(record);
  if (store.records.length > MAX_MEM) {
    store.records.splice(0, store.records.length - MAX_MEM);
  }
  if (!store.open) store.unread++;
}

export function updateRecord(id: string, patch: Partial<CapturedRecord>): void {
  const r = store.records.find((x) => x.id === id);
  if (r) Object.assign(r, patch);
}

export function selectRecord(id: string | null): void {
  store.selectedId = id;
}

export function clearAll(): void {
  store.records.splice(0);
  store.selectedId = null;
  store.unread = 0;
  oversizedCache.clear();
  oversizedBytes = 0;
}
