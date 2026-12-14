import { markRaw, shallowReactive } from 'vue';
import type { CapturedRecord } from '../types';

/**
 * 内存窗口上限:列表只渲染摘要;超出后淘汰最旧记录。
 * 列表是虚拟滚动,渲染成本与条数无关,上限可以放心放大。
 */
const MAX_MEM = 2000;

/**
 * 批量入库间隔:请求可能成批到达(瓦片、轮询),逐条 push 会触发逐条全量过滤 + 重渲染。
 * 先进非响应式缓冲,每 100ms 合并刷新一次,渲染次数降到原来的十分之一以下。
 */
const FLUSH_MS = 100;

/**
 * 浅响应式:records 数组本身参与响应,数组里的记录对象保持原始引用(markRaw)。
 * 记录里带着 headers / body 等大对象,深代理既慢又没必要——列表只读摘要字段。
 * 内容更新(流式响应等)通过 version 递增通知视图。
 */
export const store = shallowReactive({
  records: [] as CapturedRecord[],
  open: false,
  unread: 0,
  filter: '',
  /** 搜索范围:true 扫描请求体 / 响应体 / 头 / URL,false 只匹配 URL / 方法 / 状态码 */
  contentSearch: true,
  methodFilter: '' as string,
  statusFilter: '' as string,
  selectedId: null as string | null,
  /** 列表滚动位置记忆:面板卸载再打开时恢复,而不是每次跳到底部 */
  listScrollTop: 0,
  /** 离开时列表是否贴底(贴底则重开时继续跟随最新记录) */
  listStick: true,
  /** 记录内容变化计数:流式响应等原地更新后递增,驱动依赖列表的视图重算 */
  version: 0,
  /** 当前选中记录的内容变化计数:避免列表批量刷新时详情面板跟着整块重渲染 */
  selectedVersion: 0,
});

/**
 * 响应体统一放这里,列表记录里不再持有 body:
 * - 列表只需要 size,body 内联会让每条记录都背着几十 KB ~ 5MB 的字符串,GC 与内存都吃紧
 * - 有界缓存(按插入顺序淘汰),详情按 id 取;持久化开启时可从 IndexedDB 兜底
 * - 文本响应存字符串,二进制响应(protobuf 等)存原始字节,两者共用同一份预算与淘汰顺序
 */
const BODY_MEM_LIMIT = 32 * 1024 * 1024;
type BodyPayload = string | Uint8Array;
const bodies = new Map<string, BodyPayload>();
let bodyBytes = 0;

function payloadSize(p: BodyPayload): number {
  return typeof p === 'string' ? p.length : p.byteLength;
}

export function putBody(id: string, body: BodyPayload): void {
  const prev = bodies.get(id);
  if (prev != null) {
    bodyBytes -= payloadSize(prev);
    bodies.delete(id); // 删了再塞:保持 Map 插入顺序即淘汰顺序
  }
  bodies.set(id, body);
  bodyBytes += payloadSize(body);
  while (bodyBytes > BODY_MEM_LIMIT && bodies.size > 1) {
    const first = bodies.keys().next().value as string;
    bodyBytes -= payloadSize(bodies.get(first) as BodyPayload);
    bodies.delete(first);
  }
}

/** 文本响应体;二进制记录返回 null(用 getBodyBytes) */
export function getBody(id: string): string | null {
  const p = bodies.get(id);
  return typeof p === 'string' ? p : null;
}

/** 二进制响应体的原始字节;文本记录返回 null */
export function getBodyBytes(id: string): Uint8Array | null {
  const p = bodies.get(id);
  // 0 字节视为不可用:可能来自历史缓存里底层 buffer 已被页面 transfer 走的 detached 视图
  return p instanceof Uint8Array && p.byteLength > 0 ? p : null;
}

function dropBody(id: string): void {
  const prev = bodies.get(id);
  if (prev == null) return;
  bodyBytes -= payloadSize(prev);
  bodies.delete(id);
}

/** 待入库缓冲(非响应式,避免每条请求都触发渲染) */
const pending: CapturedRecord[] = [];
let flushTimer: ReturnType<typeof setTimeout> | undefined;

/** id → 记录(非响应式索引):详情按 id 直取,不必依赖 records 数组身份,避免批量刷新牵连详情重渲染 */
const byId = new Map<string, CapturedRecord>();

export function getRecord(id: string | null): CapturedRecord | null {
  return id == null ? null : (byId.get(id) ?? null);
}

function flush(): void {
  flushTimer = undefined;
  if (!pending.length) return;
  const batch = pending.splice(0);
  const all = store.records.concat(batch);
  const overflow = Math.max(0, all.length - MAX_MEM);
  let next = all;
  if (overflow) {
    // 淘汰最旧:同步清索引;选中的记录被淘汰时收起详情
    const evicted = all.slice(0, overflow);
    for (const r of evicted) {
      byId.delete(r.id);
      dropBody(r.id);
    }
    if (evicted.some((r) => r.id === store.selectedId)) store.selectedId = null;
    next = all.slice(overflow);
  }
  // 整组替换数组:配合 shallowReactive 只触发一次依赖更新
  store.records = next;
  store.version++;
  if (!store.open) store.unread += batch.length;
}

function scheduleFlush(): void {
  if (flushTimer !== undefined) return;
  // 用 setTimeout 而不是 rAF:后台标签页的 rAF 会被暂停,抓包不能因此停摆
  flushTimer = setTimeout(flush, FLUSH_MS);
}

export function addRecord(record: CapturedRecord): void {
  // 记录对象不进入响应式代理
  const raw = markRaw(record);
  byId.set(raw.id, raw);
  pending.push(raw);
  scheduleFlush();
}

export function updateRecord(id: string, patch: Partial<CapturedRecord>): void {
  const r = byId.get(id);
  if (!r) return;
  const { body, ...rest } = patch;
  if (Object.keys(rest).length) Object.assign(r, rest);
  if (body !== undefined) putBody(id, body);
  store.version++;
  // 只有被选中的记录变化才需要刷新详情,列表批量刷新不牵连详情
  if (id === store.selectedId) store.selectedVersion++;
}

export function selectRecord(id: string | null): void {
  store.selectedId = id;
}

export function clearAll(): void {
  pending.length = 0;
  byId.clear();
  store.records = [];
  store.selectedId = null;
  store.unread = 0;
  store.version++;
  store.listScrollTop = 0;
  store.listStick = true;
  bodies.clear();
  bodyBytes = 0;
}
