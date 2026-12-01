import { ScanAbortedError, scanText } from './scanCore';
import { buildJsonIndex } from './jsonIndex';

/**
 * 搜索 / 索引构建的 Web Worker 端:逻辑与主线程完全同一份(scanCore / jsonIndex),
 * 只是把几十 MB 的扫描挪出主线程。构建时以 ?worker&inline 内联进单文件脚本,
 * 站点 CSP 禁止 blob:/data: Worker 时由客户端捕获并回退主线程分片方案。
 */
interface Req {
  id: number;
  type: 'scan' | 'index' | 'abort';
  text?: string;
  query?: string;
  ignoreCase?: boolean;
  regex?: boolean;
  word?: boolean;
  maxHits?: number;
}

type Res =
  | { id: number; type: 'progress'; p: number }
  | { id: number; type: 'done'; offsets: number[]; lens: number[] }
  | { id: number; type: 'done'; idx: unknown }
  | { id: number; type: 'error'; aborted: boolean; error: string };

const post = (msg: Res, transfer: Transferable[] = []): void => {
  (self as unknown as { postMessage: (m: Res, t?: Transferable[]) => void }).postMessage(msg, transfer);
};

const jobs = new Map<number, AbortController>();
let seq = 0;

self.addEventListener('message', (e: MessageEvent<Req>) => {
  const req = e.data;
  if (req.type === 'abort') {
    jobs.get(req.id)?.abort();
    jobs.delete(req.id);
    return;
  }
  const id = req.id ?? ++seq;
  const ctl = new AbortController();
  jobs.set(id, ctl);
  const progress = (d: number, t: number) => post({ id, type: 'progress', p: t ? d / t : 1 });
  void (async () => {
    try {
      if (req.type === 'scan') {
        const r = await scanText(req.text ?? '', req.query ?? '', {
          ignoreCase: req.ignoreCase,
          regex: req.regex,
          word: req.word,
          maxHits: req.maxHits,
          signal: ctl.signal,
          onProgress: progress,
        });
        post({ id, type: 'done', offsets: r.offsets, lens: r.lens });
      } else {
        const idx = await buildJsonIndex(req.text ?? '', { signal: ctl.signal, onProgress: progress });
        const buffers = Object.values(idx)
          .filter((v): v is ArrayBufferView => ArrayBuffer.isView(v))
          .map((v) => v.buffer);
        post({ id, type: 'done', idx }, buffers);
      }
    } catch (err) {
      post({
        id,
        type: 'error',
        aborted: err instanceof ScanAbortedError,
        error: err instanceof Error ? err.message : String(err),
      });
    } finally {
      jobs.delete(id);
    }
  })();
});
