import AjaxInterceptor from 'ajax-hooker';
import type { CapturedRecord, HeaderPair } from '../types';
import { addRecord, updateRecord, putOversizedBody } from '../store/records';
import { settings } from '../store/settings';
import { db } from './db';
import { maskRecordHeaders } from './sensitive';
import { logger } from '../debug';

/** body 超过该阈值不进内存面板,只存 IndexedDB(详情按需读取) */
const MAX_INLINE_BODY = 5 * 1024 * 1024;
/** 流式响应(SSE 等)累积的文本上限 */
const MAX_STREAM_BODY = 1 * 1024 * 1024;

let seq = 0;
/** 标签页会话前缀:同源多标签页共用一个 IndexedDB,纯数字 id 会互相覆盖 */
const TAB_ID = Math.random().toString(36).slice(2, 10);

function headersToPairs(h?: Headers): HeaderPair[] {
  const out: HeaderPair[] = [];
  try {
    h?.forEach((value, name) => out.push({ name, value }));
  } catch {
    /* 头不可枚举时忽略 */
  }
  return out;
}

/** 从 ajax-hooker 的响应对象中提取文本形式的 body */
function extractBody(type: 'xhr' | 'fetch', resp: {
  text?: string | null;
  json?: unknown;
  blob?: Blob | null;
  arrayBuffer?: ArrayBuffer | null;
  formData?: FormData | null;
  response?: unknown;
  responseText?: string | null;
}): string {
  try {
    if (type === 'fetch') {
      if (resp.text != null) return resp.text;
      if (resp.json != null) return JSON.stringify(resp.json);
      if (resp.blob) return `(二进制 Blob,${resp.blob.size} bytes,未解码)`;
      if (resp.arrayBuffer) return `(二进制 ArrayBuffer,${resp.arrayBuffer.byteLength} bytes,未解码)`;
      if (resp.formData) return '(FormData,未展示)';
      return '';
    }
    // XHR
    if (typeof resp.responseText === 'string') return resp.responseText;
    const r = resp.response;
    if (typeof r === 'string') return r;
    if (r instanceof Blob) return `(二进制 Blob,${r.size} bytes,未解码)`;
    if (r instanceof ArrayBuffer) return `(二进制 ArrayBuffer,${r.byteLength} bytes,未解码)`;
    if (r && typeof r === 'object') return JSON.stringify(r);
  } catch {
    /* 响应体不可读时返回空,不影响页面 */
  }
  return '';
}

/**
 * 启动全局捕获:hook 页面的 fetch/XHR,旁路记录响应体。
 * 必须在页面业务脚本运行前调用(main.ts 顶层)。
 */
export function startCapture(): void {
  const interceptor = AjaxInterceptor.getInstance();
  logger.debug('capture', 'hook-start');

  interceptor.hook((request) => {
    // 捕获开关:关闭时完全不记录(仍返回 request,不干扰页面)
    if (!settings.capture) return request;
    const startedAt = performance.now();
    let myId = ''; // 本请求分配到的记录 id(response 回调时确定)
    let streamBuf = '';
    let lastStreamFlush = 0;

    // 响应回调:统一在请求完成后触发
    request.response = (resp) => {
      try {
        const id = `${TAB_ID}-${++seq}`;
        myId = id;
        const contentType = resp.headers?.get('content-type') ?? '';
        // 流式响应(SSE 等):ajax-hooker 先回调 response(无 body),chunk 走 onStreamChunk
        const streamed =
          resp.text === undefined &&
          resp.json === undefined &&
          resp.response === undefined &&
          resp.responseText === undefined;

        const record: CapturedRecord = {
          id,
          ts: Date.now(),
          source: request.type,
          method: (request.method || 'GET').toUpperCase(),
          url: resp.finalUrl || request.url,
          status: resp.status ?? 0,
          statusText: resp.statusText || '',
          duration: Math.round(performance.now() - startedAt),
          contentType,
          reqHeaders: headersToPairs(request.headers),
          resHeaders: headersToPairs(resp.headers),
          reqBody:
            typeof request.data === 'string'
              ? request.data
              : request.data instanceof FormData
                ? '(FormData)'
                : request.data
                  ? String(request.data)
                  : '',
          body: '',
          size: 0,
          oversized: false,
          streamed,
        };

        if (!streamed) {
          const text = extractBody(request.type, resp);
          record.size = text.length;
          if (text.length > MAX_INLINE_BODY) {
            record.oversized = true;
            putOversizedBody(id, text); // 有界内存缓存,持久化关闭时也能查看超大响应
          } else {
            record.body = text;
          }
          // 持久化默认关闭;开启时才落库,且敏感头先掩码(明文凭据只存在于内存)
          if (settings.persist) {
            db.put({ ...maskRecordHeaders(record), body: text });
          }
        }
        addRecord(record);
        logger.debug('capture', 'response', {
          method: record.method,
          url: record.url,
          status: record.status,
          ms: record.duration,
          size: record.size,
        });
      } catch (e) {
        // 捕获逻辑异常不得影响页面,但要留痕:埋点关闭时 error 也会写入缓冲并打印
        logger.error('capture', 'response-failed', { method: request.method, url: request.url }, e);
      }
    };

    // 流式响应:累积 chunk 文本,节流刷新到面板
    request.onStreamChunk = (chunk) => {
      if (!myId) return;
      if (streamBuf.length < MAX_STREAM_BODY) {
        streamBuf += chunk.text;
        const now = performance.now();
        if (now - lastStreamFlush > 500 || streamBuf.length >= MAX_STREAM_BODY) {
          lastStreamFlush = now;
          updateRecord(myId, { body: streamBuf, size: streamBuf.length, streamed: true });
        }
      }
    };

    return request;
  });

  interceptor.inject();
  logger.debug('capture', 'hook-injected');
}
