/**
 * 二进制响应处理的基础工具:严格 UTF-8 判定、base64、hex,以及 protobuf 线格式的读取游标。
 * 全部为纯函数 / 轻量类,不依赖 DOM,便于在 Node 里直接单测。
 */

/** 严格 UTF-8 解码:遇到非法字节序列返回 null,而不是产出替换字符(U+FFFD) */
const strictDecoder = new TextDecoder('utf-8', { fatal: true });
export function decodeUtf8Strict(bytes: Uint8Array): string | null {
  try {
    return strictDecoder.decode(bytes);
  } catch {
    return null;
  }
}

/**
 * 文本是否"可读":严格解码成功之余,还不能夹杂大量控制字符。
 * protobuf 里字符串字段和二进制字节都是 length-delimited,只能靠内容形态区分。
 */
export function isReadableText(s: string): boolean {
  if (!s) return false;
  let ctrl = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    if (c === 9 || c === 10 || c === 13) continue; // \t \n \r
    if (c < 0x20 || c === 0x7f) {
      ctrl++;
      // 控制字符占比过高直接判为二进制,不必扫完
      if (ctrl > 24 && ctrl / (i + 1) > 0.05) return false;
    }
  }
  return ctrl / s.length <= 0.05;
}

/** U+FFFD 替换字符数量:ajax-hooker 用 TextDecoder 解二进制响应时会产出这些字符 */
export function countReplacementChars(text: string): number {
  let n = 0;
  for (let i = text.indexOf('\uFFFD'); i !== -1; i = text.indexOf('\uFFFD', i + 1)) n++;
  return n;
}

/**
 * 用"按文本解码后的样子"反推原始内容是不是二进制。
 * 浏览器/库对任意字节都能给出一个字符串,所以只能靠替换字符与 NUL 这类痕迹判断。
 */
export function looksBinaryText(text: string): boolean {
  if (!text) return false;
  if (text.includes('\u0000')) return true;
  const bad = countReplacementChars(text);
  return bad >= 2 && bad / text.length > 0.001;
}

const B64 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';

/**
 * bytes → base64。分块处理:把数组一次性铺给 String.fromCharCode 会撑爆调用栈,
 * 而持久化时瓦片动辄几 MB。块长必须是 3 的倍数,否则跨块的字节会被拆散、整段编码出错。
 */
export function bytesToBase64(bytes: Uint8Array): string {
  const chunk = 0x7ffe; // 32766 = 3 × 10922
  let out = '';
  for (let i = 0; i < bytes.length; i += chunk) {
    const part = bytes.subarray(i, Math.min(i + chunk, bytes.length));
    // 每 3 字节 → 4 个字符
    let j = 0;
    let pad = part.length % 3;
    const end = part.length - pad;
    for (; j < end; j += 3) {
      const n = (part[j] << 16) | (part[j + 1] << 8) | part[j + 2];
      out += B64[(n >>> 18) & 63] + B64[(n >>> 12) & 63] + B64[(n >>> 6) & 63] + B64[n & 63];
    }
    if (pad === 1) {
      const n = part[j] << 16;
      out += B64[(n >>> 18) & 63] + B64[(n >>> 12) & 63] + '==';
    } else if (pad === 2) {
      const n = (part[j] << 16) | (part[j + 1] << 8);
      out += B64[(n >>> 18) & 63] + B64[(n >>> 12) & 63] + B64[(n >>> 6) & 63] + '=';
    }
  }
  return out;
}

const B64_REV = (() => {
  const t = new Uint8Array(128);
  for (let i = 0; i < B64.length; i++) t[B64.charCodeAt(i)] = i;
  return t;
})();

/** base64 → bytes;内容非法时返回 null(持久化数据可能被外部改坏) */
export function base64ToBytes(b64: string): Uint8Array | null {
  const clean = b64.replace(/[\s=]/g, '');
  const len = clean.length;
  if (len % 4 === 1) return null;
  const out = new Uint8Array(Math.floor((len * 3) / 4));
  let o = 0;
  for (let i = 0; i < len; i += 4) {
    const a = B64_REV[clean.charCodeAt(i)] ?? 0;
    const b = B64_REV[clean.charCodeAt(i + 1)] ?? 0;
    const c = B64_REV[clean.charCodeAt(i + 2)] ?? 0;
    const d = B64_REV[clean.charCodeAt(i + 3)] ?? 0;
    const n = (a << 18) | (b << 12) | (c << 6) | d;
    out[o++] = (n >>> 16) & 255;
    if (o < out.length) out[o++] = (n >>> 8) & 255;
    if (o < out.length) out[o++] = n & 255;
  }
  return out;
}

/** 前 maxBytes 个字节的十六进制预览(空格分隔),用于字段值 / 列表摘要 */
export function toHexPreview(bytes: Uint8Array, maxBytes = 48): string {
  const n = Math.min(bytes.length, maxBytes);
  let out = '';
  for (let i = 0; i < n; i++) out += (i ? ' ' : '') + bytes[i].toString(16).padStart(2, '0');
  if (bytes.length > n) out += ` …(+${bytes.length - n})`;
  return out;
}

/** 单字节可打印 ASCII(hex 视图右侧那一列) */
export function printableAscii(byte: number): string {
  return byte >= 0x20 && byte <= 0x7e ? String.fromCharCode(byte) : '.';
}

/**
 * protobuf 线格式的读取游标。
 * 所有读取都做越界检查:响应体来自网络,可能是任何东西,不能让坏数据把面板卡死或抛出不可控异常。
 */
export class ByteReader {
  readonly buf: Uint8Array;
  pos: number;
  readonly end: number;

  constructor(buf: Uint8Array, pos = 0, end = buf.length) {
    this.buf = buf;
    this.pos = pos;
    this.end = Math.min(end, buf.length);
  }

  get done(): boolean {
    return this.pos >= this.end;
  }

  get length(): number {
    return this.end - this.pos;
  }

  /** varint 的 number 快路径:只用于 tag / 长度 / MVT 坐标这类确定不超过 2^53 的值 */
  readVarintNumber(): number {
    let result = 0;
    let shift = 0;
    for (let i = 0; i < 10; i++) {
      if (this.pos >= this.end) throw new RangeError('varint 越界');
      const b = this.buf[this.pos++];
      result += (b & 0x7f) * 2 ** shift;
      if ((b & 0x80) === 0) return result;
      shift += 7;
    }
    throw new RangeError('varint 超过 10 字节');
  }

  /** varint 的 bigint 版本:字段值可能是 int64(时间戳等),number 会丢精度 */
  readVarintBig(): bigint {
    let result = 0n;
    let shift = 0n;
    for (let i = 0; i < 10; i++) {
      if (this.pos >= this.end) throw new RangeError('varint 越界');
      const b = this.buf[this.pos++];
      result |= BigInt(b & 0x7f) << shift;
      if ((b & 0x80) === 0) return result;
      shift += 7n;
    }
    throw new RangeError('varint 超过 10 字节');
  }

  /** 读取 n 个字节的视图(不复制);越界抛错 */
  readBytes(n: number): Uint8Array {
    if (n < 0 || this.pos + n > this.end) throw new RangeError(`长度定界字段越界:需要 ${n} 字节`);
    const v = this.buf.subarray(this.pos, this.pos + n);
    this.pos += n;
    return v;
  }

  skip(n: number): void {
    if (n < 0 || this.pos + n > this.end) throw new RangeError('跳过字段越界');
    this.pos += n;
  }
}
