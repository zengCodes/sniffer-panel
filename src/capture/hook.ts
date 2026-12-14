import AjaxInterceptor from 'ajax-hooker';
import type { CapturedRecord, HeaderPair } from '../types';
import { addRecord, updateRecord, putBody } from '../store/records';
import { settings } from '../store/settings';
import { db } from './db';
import { maskRecordHeaders } from './sensitive';
import { logger } from '../debug';
import { nextRecordId } from './id';
import { startJsonpCapture } from './jsonp';
import { extractPayload } from './payload';
import { bytesToBase64 } from '../proto/bytes';

/** body 超过该阈值标记为"大"(列表徽标 + 详情按需读取) */
const MAX_INLINE_BODY = 5 * 1024 * 1024;
/** 流式响应(SSE 等)累积的文本上限 */
const MAX_STREAM_BODY = 1 * 1024 * 1024;
/** 二进制响应落库上限:base64 会膨胀约 1/3,再大就不写 IndexedDB(本次会话仍可查看) */
const MAX_PERSIST_BINARY = 8 * 1024 * 1024;

function headersToPairs(h?: Headers): HeaderPair[] {
  const out: HeaderPair[] = [];
  try {
    h?.forEach((value, name) => out.push({ name, value }));
  } catch {
    /* 头不可枚举时忽略 */
  }
  return out;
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
    /** 流式响应自己维护解码器:库按块新建 TextDecoder,多字节字符跨块会被解坏 */
    let streamDecoder: TextDecoder | null = null;
    let streamFlushTimer: ReturnType<typeof setTimeout> | undefined;

    const flushStream = (): void => {
      clearTimeout(streamFlushTimer);
      streamFlushTimer = undefined;
      if (myId) updateRecord(myId, { body: streamBuf, size: streamBuf.length, streamed: true });
    };

    // 响应回调:统一在请求完成后触发
    request.response = (resp) => {
      try {
        const id = nextRecordId();
        myId = id;
        const contentType = resp.headers?.get('content-type') ?? '';
        // 流式响应(SSE 等):ajax-hooker 先回调 response(无 body),chunk 走 onStreamChunk
        const streamed =
          resp.text === undefined &&
          resp.json === undefined &&
          resp.response === undefined &&
          resp.responseText === undefined;
        // 响应体可能是文本,也可能是 protobuf / 图片这类二进制:先分类,再决定存什么
        const payload = extractPayload(request.type, resp, contentType);
        const bodySize = payload.binary
          ? (payload.bytes?.byteLength ?? payload.blob?.size ?? 0)
          : payload.text.length;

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
          size: bodySize,
          oversized: bodySize > MAX_INLINE_BODY,
          streamed,
          binary: payload.binary,
        };

        if (!streamed) {
          if (payload.binary) {
            // 二进制:原始字节进有界缓存,详情页按需解码;文本视图不存(乱码字符串没有意义)
            if (payload.bytes && payload.bytes.byteLength > 0) {
              putBody(id, payload.bytes);
              if (settings.persist && payload.bytes.byteLength <= MAX_PERSIST_BINARY) {
                db.put({ ...maskRecordHeaders(record), body: '', bodyB64: bytesToBase64(payload.bytes) });
              }
            } else if (payload.blob) {
              // XHR responseType='blob':响应回调里同步拿不到字节,先入库占位,读完再回填
              const blob = payload.blob;
              void blob
                .arrayBuffer()
                .then((buf) => {
                  const bytes = new Uint8Array(buf);
                  putBody(id, bytes);
                  updateRecord(id, { size: bytes.byteLength });
                  if (settings.persist && bytes.byteLength <= MAX_PERSIST_BINARY) {
                    db.put({ ...maskRecordHeaders(record), body: '', bodyB64: bytesToBase64(bytes) });
                  }
                })
                .catch(() => {
                  /* Blob 读不出来时保持"只有大小"的状态,不影响其他记录 */
                });
            }
          } else {
            // 列表记录不内联响应体,统一放有界缓存,详情按 id 取(避免每条记录都背着大字符串)
            putBody(id, payload.text);
            // 持久化默认关闭;开启时才落库,且敏感头先掩码(明文凭据只存在于内存)
            if (settings.persist) {
              db.put({ ...maskRecordHeaders(record), body: payload.text });
            }
          }
        } else if (!streamDecoder) {
          streamDecoder = new TextDecoder();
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
      // 用原始字节 + 持久解码器还原跨块的多字节字符;返回修正后的文本,同时修好页面自己读到的流
      const text = chunk.raw
        ? (streamDecoder ??= new TextDecoder()).decode(chunk.raw, { stream: true })
        : (chunk.text ?? '');
      if (myId && streamBuf.length < MAX_STREAM_BODY) {
        streamBuf += text;
        if (streamBuf.length > MAX_STREAM_BODY) streamBuf = streamBuf.slice(0, MAX_STREAM_BODY);
        const now = performance.now();
        if (now - lastStreamFlush > 500 || streamBuf.length >= MAX_STREAM_BODY) {
          lastStreamFlush = now;
          flushStream();
        } else {
          // 流结束时可能不再有新块:短延迟兜底刷新最后一次累积
          clearTimeout(streamFlushTimer);
          streamFlushTimer = setTimeout(flushStream, 300);
        }
      }
      // 始终回传自己解码的文本(含空串),避免库用它按块新建解码器的错误结果覆盖页面流
      return text;
    };

    return request;
  });

  interceptor.inject();
  // JSONP 走 <script> 标签,不属于 fetch/XHR,单独挂一套轻量钩子
  startJsonpCapture();
  logger.debug('capture', 'hook-injected');
}
