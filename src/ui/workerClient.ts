import SearchWorker from './search.worker?worker&inline';
import { type ScanOptions, type ScanResult, ScanAbortedError, scanText } from './scanCore';
import { type BuildOptions, type JsonIndex, buildJsonIndex } from './jsonIndex';

/**
 * Worker 客户端:能建就用 Worker(扫描 / 建索引不占主线程),建不起来(CSP 禁 blob:/data: Worker)
 * 或运行中崩掉时标记不可用并回退主线程分片方案。两条路径跑的是同一份核心逻辑。
 *
 * 范围过滤(accept 函数)无法跨线程,带 accept 的扫描始终走主线程。
 */
export class WorkerUnavailableError extends Error {
  constructor() {
    super('worker unavailable');
    this.name = 'WorkerUnavailableError';
  }
}

interface Pending {
  resolve: (v: { offsets?: number[]; lens?: number[]; idx?: JsonIndex }) => void;
  reject: (e: Error) => void;
  onProgress?: (p: number) => void;
}

let worker: Worker | null | undefined;
let seq = 0;
const pending = new Map<number, Pending>();

function failAll(e: Error): void {
  for (const p of pending.values()) p.reject(e);
  pending.clear();
}

function getWorker(): Worker | null {
  if (worker !== undefined) return worker;
  try {
    const w = new SearchWorker();
    w.onmessage = (e: MessageEvent) => {
      const m = e.data as { id: number; type: string; p?: number; offsets?: number[]; lens?: number[]; idx?: JsonIndex; aborted?: boolean; error?: string };
      const p = pending.get(m.id);
      if (!p) return;
      if (m.type === 'progress') {
        p.onProgress?.(m.p ?? 0);
        return;
      }
      pending.delete(m.id);
      if (m.type === 'done') p.resolve({ offsets: m.offsets, lens: m.lens, idx: m.idx });
      else p.reject(m.aborted ? new ScanAbortedError() : new Error(m.error ?? 'worker error'));
    };
    // CSP 拒绝或脚本语法错误会走 onerror:整个 Worker 作废,在途任务回退主线程
    w.onerror = (ev) => {
      ev.preventDefault();
      w.terminate();
      worker = null;
      failAll(new WorkerUnavailableError());
    };
    worker = w;
  } catch {
    worker = null;
  }
  return worker;
}

function call(type: 'scan' | 'index', payload: Record<string, unknown>, onProgress?: (p: number) => void): { id: number; promise: Promise<{ offsets?: number[]; lens?: number[]; idx?: JsonIndex }> } {
  const w = getWorker();
  const id = ++seq;
  if (!w) return { id, promise: Promise.reject(new WorkerUnavailableError()) };
  const promise = new Promise<{ offsets?: number[]; lens?: number[]; idx?: JsonIndex }>((resolve, reject) => {
    pending.set(id, { resolve, reject, onProgress });
    w.postMessage({ id, type, ...payload });
  });
  return { id, promise };
}

function abort(id: number): void {
  if (worker) worker.postMessage({ id, type: 'abort' });
}

/** 扫描:Worker 优先,不可用回退主线程 */
export async function scanAnywhere(text: string, query: string, o: ScanOptions = {}): Promise<ScanResult> {
  const progress = (p: number) => o.onProgress?.(p * text.length, text.length);
  if (!o.accept) {
    try {
      const { id, promise } = call(
        'scan',
        { text, query, ignoreCase: o.ignoreCase, regex: o.regex, word: o.word, maxHits: o.maxHits },
        progress,
      );
      o.signal?.addEventListener('abort', () => abort(id), { once: true });
      const r = await promise;
      return { offsets: r.offsets ?? [], lens: r.lens ?? [] };
    } catch (e) {
      if (e instanceof ScanAbortedError) throw e;
      // WorkerUnavailableError / 崩溃:回退主线程
    }
  }
  return scanText(text, query, o);
}

/** 建索引:Worker 优先,不可用回退主线程 */
export async function buildIndexAnywhere(text: string, o: BuildOptions = {}): Promise<JsonIndex> {
  const progress = (p: number) => o.onProgress?.(p * text.length, text.length);
  try {
    const { id, promise } = call('index', { text }, progress);
    o.signal?.addEventListener('abort', () => abort(id), { once: true });
    const r = await promise;
    if (r.idx) return r.idx;
    throw new WorkerUnavailableError();
  } catch (e) {
    if (e instanceof ScanAbortedError) throw e;
    if (e instanceof WorkerUnavailableError) return buildJsonIndex(text, o);
    // Worker 里抛的是 JsonIndexError 的消息文本,原样抛出由上层展示
    throw e;
  }
}
