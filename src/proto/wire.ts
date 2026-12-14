import {
  ByteReader,
  decodeUtf8Strict,
  isReadableText,
  toHexPreview,
} from './bytes';

/**
 * 通用 protobuf 线格式解码(无 .proto schema)。
 *
 * 没有 schema 就不知道字段名和真实类型,所以这里只按线格式(字段号 + wire type)拆结构,
 * 再对 length-delimited 字段做形态猜测:严格 UTF-8 文本 → 文本;能递归解析 → 嵌套消息;
 * 一串 varint → packed 数组;都不是 → 原始字节。猜测只影响展示,不改变数据本身。
 */

export type WireKind = 'varint' | 'fixed64' | 'fixed32' | 'bytes';

export interface WireField {
  /** 字段号(线格式里的 key >> 3) */
  no: number;
  /** wire type 0/1/2/5 */
  wire: number;
  kind: WireKind;
  /** varint 值(十进制字符串,超过 MAX_SAFE_INTEGER 也不丢精度) */
  num?: string;
  /** fixed64 按 IEEE754 double 解释 */
  asDouble?: number;
  /** fixed32 按 IEEE754 float 解释 */
  asFloat?: number;
  /** fixed64 / fixed32 / bytes 的原始字节长度 */
  size?: number;
  /** 严格 UTF-8 且可读的文本 */
  text?: string;
  /** 递归解析成功的嵌套消息 */
  msg?: WireField[];
  /** 一组 varint(packed repeated 字段) */
  packed?: string[];
  /** 无法判定的原始字节:十六进制预览 */
  hex?: string;
  /** 递归/解析该字段时的错误(仅展示用) */
  error?: string;
}

export interface WireDecodeResult {
  fields: WireField[];
  /** 顶层就出错时记录原因:能解出多少算多少,便于排查非 protobuf 数据 */
  error?: string;
  /** 字段数超过上限被截断 */
  truncated: boolean;
}

/** 单层字段数上限:恶意/异常数据不至于让解析循环跑不完 */
const MAX_FIELDS = 200_000;
/** 嵌套深度上限 */
const MAX_DEPTH = 8;
/** 嵌套消息里最多展示的 packed 值个数(其余折叠在 count 上) */
const PACKED_PREVIEW = 64;

function varintOf(r: ByteReader): string {
  return r.readVarintBig().toString();
}

function readFixed(r: ByteReader, n: number): Uint8Array {
  return r.readBytes(n);
}

/** 4 字节小端 → float / 8 字节小端 → double;复制到独立 buffer 保证对齐,避免 DataView 对 subarray 的 byteOffset 敏感 */
function toFloat32(bytes: Uint8Array): number {
  const ab = new ArrayBuffer(4);
  new Uint8Array(ab).set(bytes);
  return new DataView(ab).getFloat32(0, true);
}
function toFloat64(bytes: Uint8Array): number {
  const ab = new ArrayBuffer(8);
  new Uint8Array(ab).set(bytes);
  return new DataView(ab).getFloat64(0, true);
}

/** length-delimited 字节的一类猜测结果 */
type PayloadGuess =
  | { kind: 'text'; text: string }
  | { kind: 'msg'; msg: WireField[] }
  | { kind: 'packed'; packed: string[] }
  | { kind: 'raw'; hex: string };

/** 尝试把字节按 packed varint 序列解析:整段恰好由 varint 组成才算数 */
function tryPacked(bytes: Uint8Array): string[] | null {
  if (bytes.length < 2) return null;
  const r = new ByteReader(bytes);
  const out: string[] = [];
  try {
    while (!r.done) {
      out.push(r.readVarintBig().toString());
      if (out.length > PACKED_PREVIEW) return null; // 太长的不当 packed 预览,走原始字节
    }
  } catch {
    return null;
  }
  return out.length >= 2 ? out : null;
}

/** 尝试递归解析为嵌套消息:要求字节完全消费且至少有一个字段 */
function tryNested(bytes: Uint8Array, depth: number): WireField[] | null {
  if (depth >= MAX_DEPTH || bytes.length === 0) return null;
  try {
    const r = decodeFields(bytes, depth + 1);
    return r.fields.length ? r.fields : null;
  } catch {
    return null;
  }
}

/** 对 length-delimited 字段的内容做形态猜测(顺序:文本 → 嵌套消息 → packed → 原始字节) */
function guessPayload(bytes: Uint8Array, depth: number): PayloadGuess {
  if (bytes.length === 0) return { kind: 'text', text: '' };
  const text = decodeUtf8Strict(bytes);
  if (text !== null && isReadableText(text)) return { kind: 'text', text };
  const nested = tryNested(bytes, depth);
  if (nested) return { kind: 'msg', msg: nested };
  const packed = tryPacked(bytes);
  if (packed) return { kind: 'packed', packed };
  return { kind: 'raw', hex: toHexPreview(bytes) };
}

/** 解析一段字节里的全部字段;遇到错误抛出,由调用方决定如何处理部分结果 */
function decodeFields(buf: Uint8Array, depth: number): WireDecodeResult {
  const r = new ByteReader(buf);
  const fields: WireField[] = [];
  let truncated = false;
  while (!r.done) {
    if (fields.length >= MAX_FIELDS) {
      truncated = true;
      break;
    }
    const tag = r.readVarintNumber();
    const no = Math.floor(tag / 8);
    const wire = tag % 8;
    if (no <= 0) throw new RangeError(`字段号非法:${no}`);
    if (wire === 0) {
      fields.push({ no, wire, kind: 'varint', num: varintOf(r) });
    } else if (wire === 1) {
      const raw = readFixed(r, 8);
      fields.push({ no, wire, kind: 'fixed64', size: 8, asDouble: toFloat64(raw), hex: toHexPreview(raw) });
    } else if (wire === 2) {
      const len = r.readVarintNumber();
      const bytes = r.readBytes(len);
      const guess = guessPayload(bytes, depth);
      const field: WireField = { no, wire, kind: 'bytes', size: len };
      if (guess.kind === 'text') field.text = guess.text;
      else if (guess.kind === 'msg') field.msg = guess.msg;
      else if (guess.kind === 'packed') field.packed = guess.packed;
      else field.hex = guess.hex;
      fields.push(field);
    } else if (wire === 5) {
      const raw = readFixed(r, 4);
      fields.push({ no, wire, kind: 'fixed32', size: 4, asFloat: toFloat32(raw), hex: toHexPreview(raw) });
    } else {
      // wire 3/4 是已废弃的 group,6/7 非法;无法安全跳过,直接报错
      throw new RangeError(`不支持的 wire type:${wire}`);
    }
  }
  return { fields, truncated };
}

/**
 * 解析一段可能是 protobuf 的字节。
 * 顶层错误不抛出:尽量返回已解出的字段,外加 error 说明,方便面板提示"这段数据不是 protobuf"。
 */
export function decodeProtobufWire(bytes: Uint8Array): WireDecodeResult {
  try {
    return decodeFields(bytes, 0);
  } catch (e) {
    return {
      fields: [],
      error: e instanceof Error ? e.message : String(e),
      truncated: false,
    };
  }
}

/** 字节是否像一个完整的 protobuf 消息:完整消费 + 至少一个合法字段 */
export function isProtobufLike(bytes: Uint8Array): boolean {
  if (bytes.length === 0) return false;
  const r = decodeProtobufWire(bytes);
  return !r.error && !r.truncated && r.fields.length > 0;
}
