import { looksBinaryText } from '../proto/bytes';

/**
 * 从 ajax-hooker 的响应对象里提取响应体,并判断它是文本还是二进制。
 *
 * 单独成模块的原因:
 * - 二进制判定规则(明确二进制 content-type / 文本解码出大量乱码)是这段捕获逻辑里最容易出错的点,
 *   抽成无副作用的纯函数后可以在 Node 里直接针对各种响应形态做单测;
 * - hook.ts 只负责把结果写进缓存 / IndexedDB,职责更清楚。
 */

/**
 * 明确的二进制 content-type:命中后不再把字节按文本解码。
 * ajax-hooker 对 fetch 会同时拿到 text 和 arrayBuffer,text 是把任意字节强解成 UTF-8 的乱码,
 * 用它展示 protobuf / 图片只会满屏替换字符,这里优先用原始字节。
 */
const BINARY_CONTENT_TYPE =
  /^application\/(?:x-)?(?:protobuf|grpc\S*|octet-stream|wasm|pdf|zip|gzip|zstd|msgpack|cbor|flatbuffers?)|^application\/vnd\.(?:mapbox-vector-tile|google\.protobuf\S*)|^(?:image|audio|video|font)\//i;

/** 提取到的响应体:文本与原始字节二选一,二进制时文本不可用 */
export interface ExtractedPayload {
  /** 文本响应体(二进制响应为空串) */
  text: string;
  /** 原始字节(能拿到时) */
  bytes: Uint8Array | null;
  /** 是否二进制响应:详情页据此走 Protobuf / Hex 视图 */
  binary: boolean;
  /** 需要异步读取的 Blob(XHR responseType = 'blob',或 fetch 只拿到 Blob) */
  blob: Blob | null;
}

/** 响应的文本视角:能拿到文本 / JSON / 表单时使用;二进制判定与它无关 */
export interface ResponseLike {
  text?: string | null;
  json?: unknown;
  blob?: Blob | null;
  arrayBuffer?: ArrayBuffer | null;
  formData?: FormData | null;
  response?: unknown;
  responseText?: string | null;
}

/**
 * 转成字节视图——必须复制一份,不能直接包原 ArrayBuffer。
 *
 * ajax-hooker 会把 hook 时读好的同一个 ArrayBuffer 交给页面(response.arrayBuffer() 直接返回
 * hooker.resp.arrayBuffer,不是重新读流);而 deck.gl 这类瓦片加载器拿到后经常 postMessage
 * 把 buffer **transfer** 给 Worker,转移后底层 ArrayBuffer 被 detach,我们再持有的视图会变成
 * 0 字节。表现就是:列表大小正常(捕获时记录的),点开详情却是"响应体 0 字节"。
 * 复制一次的成本是几 MB 以内的 memcpy,换捕获数据可靠。
 */
function toBytes(buf: ArrayBuffer | null | undefined): Uint8Array | null {
  if (!buf) return null;
  try {
    return new Uint8Array(buf.slice(0));
  } catch {
    // 极端情况下已被页面转移:放弃这份字节,记录仍保留大小
    return null;
  }
}

/**
 * 提取响应体。
 * fetch:优先判断 content-type / 乱码嗅探,命中则返回 arrayBuffer 原始字节;
 * XHR:responseType 决定 response 的类型,string → 文本,ArrayBuffer / Blob → 二进制。
 */
export function extractPayload(type: 'xhr' | 'fetch', resp: ResponseLike, contentType: string): ExtractedPayload {
  const TEXT_ONLY: ExtractedPayload = { text: '', bytes: null, binary: false, blob: null };
  try {
    if (type === 'fetch') {
      const bytes = toBytes(resp.arrayBuffer);
      // 声明为二进制类型,或文本解码出明显乱码(服务端漏标 content-type)时按字节处理
      const wantBinary = BINARY_CONTENT_TYPE.test(contentType) || (resp.text != null && looksBinaryText(resp.text));
      if (wantBinary) {
        if (bytes) return { text: '', bytes, binary: true, blob: null };
        // 字节读不出来(被 transfer / clone 失败)但还有 Blob:交给调用方异步读取
        if (resp.blob) return { text: '', bytes: null, binary: true, blob: resp.blob };
        // 连兜底都没有:宁可标成二进制(详情提示字节不可用),也不展示 UTF-8 乱码
        return { text: '', bytes: null, binary: true, blob: null };
      }
      if (resp.text != null) return { ...TEXT_ONLY, text: resp.text };
      if (resp.json != null) return { ...TEXT_ONLY, text: JSON.stringify(resp.json) };
      // 确实没拿到文本、但拿到了 Blob:按二进制交给调用方异步读取
      if (resp.blob) return { text: '', bytes: null, binary: true, blob: resp.blob };
      if (resp.formData) return { ...TEXT_ONLY, text: '(FormData,未展示)' };
      return TEXT_ONLY;
    }
    // XHR:responseText 只有在 responseType 为空 / 'text' 时才有值
    if (typeof resp.responseText === 'string') return { ...TEXT_ONLY, text: resp.responseText };
    const r = resp.response;
    if (typeof r === 'string') return { ...TEXT_ONLY, text: r };
    if (r instanceof ArrayBuffer) return { text: '', bytes: toBytes(r), binary: true, blob: null };
    if (r instanceof Blob) return { text: '', bytes: null, binary: true, blob: r };
    if (r && typeof r === 'object') return { ...TEXT_ONLY, text: JSON.stringify(r) };
  } catch {
    /* 响应体不可读时返回空,不影响页面 */
  }
  return TEXT_ONLY;
}
