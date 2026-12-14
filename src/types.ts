/** 请求/响应头键值对 */
export interface HeaderPair {
  name: string;
  value: string;
}

/** 一条被捕获的请求记录 */
export interface CapturedRecord {
  /** 标签页前缀-序号:避免同源多标签页写同一 IndexedDB 时 keyPath 冲突互相覆盖 */
  id: string;
  /** 响应完成时间戳 */
  ts: number;
  /** 请求来源 */
  source: 'xhr' | 'fetch' | 'jsonp';
  method: string;
  url: string;
  status: number;
  statusText: string;
  /** 耗时(ms) */
  duration: number;
  contentType: string;
  reqHeaders: HeaderPair[];
  resHeaders: HeaderPair[];
  /** 请求体(文本形式) */
  reqBody: string;
  /** 原始响应体文本;超限时为空串,完整内容仅存于 IndexedDB */
  body: string;
  /** 响应体大小:文本为字符数,二进制为字节数 */
  size: number;
  /** body 超过内存阈值,详情需从 IndexedDB 读取 */
  oversized: boolean;
  /** 流式响应(SSE 等) */
  streamed: boolean;
  /** 二进制响应(protobuf / 图片等):body 文本为空,详情走 Protobuf / Hex 视图 */
  binary?: boolean;
  /** 二进制响应体的 base64(仅持久化记录;内存里的原始字节放在 body 缓存) */
  bodyB64?: string;
}
