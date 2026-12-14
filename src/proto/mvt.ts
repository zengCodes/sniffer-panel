import { ByteReader, decodeUtf8Strict } from './bytes';

/**
 * Mapbox Vector Tile(MVT / vector_tile.proto 2.1)专用解析。
 *
 * 抓到的瓦片响应没有 .proto 文件,但 MVT 结构是公开且固定的小 schema,按字段号直接解出来,
 * 就能看到图层、要素、属性键值这些真正有用的信息,比通用线格式树可读得多。
 * 解码失败返回 null,由调用方退回通用 protobuf 视图,不影响其他格式。
 */

/** 几何类型:0 UNKNOWN / 1 POINT / 2 LINESTRING / 3 POLYGON */
export type MvtGeomType = 0 | 1 | 2 | 3;

export interface MvtTag {
  key: string;
  value: string | number | boolean;
}

export interface MvtFeature {
  id: number | null;
  type: MvtGeomType;
  tags: MvtTag[];
  /** 网格坐标点数(完整统计) */
  pointCount: number;
  /** MoveTo 命令数(线/面的子路径数) */
  parts: number;
  /** 前若干个坐标对(只留展示用,避免几万个要素把内存顶起来) */
  coords: number[];
  /** 网格坐标包围盒 [minX, minY, maxX, maxY] */
  bbox: [number, number, number, number] | null;
}

export interface MvtLayer {
  name: string;
  version: number;
  /** 图层网格边长,坐标范围是 [0, extent) */
  extent: number;
  keys: string[];
  values: (string | number | boolean)[];
  features: MvtFeature[];
  /** 要素数超过上限被截断 */
  truncated: boolean;
  /** 图层内全部要素的网格包围盒 */
  bbox: [number, number, number, number] | null;
  /** 各几何类型要素数:[UNKNOWN, POINT, LINESTRING, POLYGON] */
  typeCounts: [number, number, number, number];
  /** 图层原始字节数 */
  size: number;
}

export interface MvtTile {
  layers: MvtLayer[];
  /** 瓦片总字节数 */
  size: number;
  /** 解析耗时(ms),由调用方填 */
  ms: number;
}

/** 单图层最多解析的要素数:几十万个要素的面板里也没人看得完 */
const MAX_FEATURES = 50_000;
/** keys / values 表上限 */
const MAX_DICT = 20_000;
/** 单个要素保留的坐标个数(展示用) */
const MAX_COORDS = 64;
/** 单个要素 geometry 命令数组的硬上限,防坏数据导致死循环 */
const MAX_GEOM_VALUES = 1_000_000;

/** varint 的 zigzag 还原(MVT 坐标增量) */
function zigzag(n: number): number {
  return (n >>> 1) ^ -(n & 1);
}

/** 读取 packed uint32 数组(packed = true 的长度定界形式) */
function readPackedU32(bytes: Uint8Array, limit: number): number[] {
  const r = new ByteReader(bytes);
  const out: number[] = [];
  while (!r.done && out.length < limit) out.push(r.readVarintNumber());
  return out;
}

/** 读取 Value message:每个 Value 恰好带一个字段,按字段号解释类型 */
function readValue(bytes: Uint8Array): string | number | boolean {
  const r = new ByteReader(bytes);
  // 取第一个字段即可:规范里 Value 是 oneof 语义,多字段属于非常规数据
  if (r.done) return '';
  const tag = r.readVarintNumber();
  const no = Math.floor(tag / 8);
  const wire = tag % 8;
  if (wire === 0) {
    const n = r.readVarintBig();
    if (no === 7) return n !== 0n;
    if (no === 6) return Number((n >> 1n) ^ -(n & 1n)); // sint64
    if (no === 4) return Number(BigInt.asIntN(64, n)); // int64 负数按补码解释
    return Number(n);
  }
  if (wire === 2) {
    const len = r.readVarintNumber();
    const b = r.readBytes(len);
    return no === 1 ? (decodeUtf8Strict(b) ?? '') : '';
  }
  if (wire === 5) {
    const b = r.readBytes(4);
    const ab = new ArrayBuffer(4);
    new Uint8Array(ab).set(b);
    return new DataView(ab).getFloat32(0, true);
  }
  if (wire === 1) {
    const b = r.readBytes(8);
    const ab = new ArrayBuffer(8);
    new Uint8Array(ab).set(b);
    return new DataView(ab).getFloat64(0, true);
  }
  return '';
}

interface GeometryStats {
  coords: number[];
  pointCount: number;
  parts: number;
  bbox: [number, number, number, number] | null;
}

/**
 * 解码 MVT geometry 命令流:
 * cmd = (count << 3) | id,id 1=MoveTo 2=LineTo 7=ClosePath;后面跟 zigzag 编码的相对坐标增量。
 * 完整坐标只统计点数与包围盒,保留前 MAX_COORDS 个用于展示。
 */
function decodeGeometry(geom: number[]): GeometryStats {
  let x = 0;
  let y = 0;
  let i = 0;
  let pointCount = 0;
  let parts = 0;
  let bbox: [number, number, number, number] | null = null;
  const coords: number[] = [];

  const addPoint = (): void => {
    pointCount++;
    if (bbox === null) bbox = [x, y, x, y];
    else {
      if (x < bbox[0]) bbox[0] = x;
      if (y < bbox[1]) bbox[1] = y;
      if (x > bbox[2]) bbox[2] = x;
      if (y > bbox[3]) bbox[3] = y;
    }
    if (coords.length < MAX_COORDS) coords.push(x, y);
  };

  while (i < geom.length) {
    const cmd = geom[i++];
    const id = cmd & 0x7;
    const count = cmd >>> 3;
    if (id === 7) continue; // ClosePath 无参数
    if (id !== 1 && id !== 2) break; // 未知命令,停止解析(坏数据保护)
    if (count < 0 || count > MAX_GEOM_VALUES / 2) break;
    if (id === 1) parts++;
    for (let k = 0; k < count; k++) {
      if (i + 1 >= geom.length) return { coords, pointCount, parts, bbox };
      x += zigzag(geom[i++]);
      y += zigzag(geom[i++]);
      addPoint();
    }
  }
  return { coords, pointCount, parts, bbox };
}

/** 解析 Feature message */
function readFeature(bytes: Uint8Array, keys: string[], values: (string | number | boolean)[]): MvtFeature {
  const r = new ByteReader(bytes);
  let id: number | null = null;
  let type: MvtGeomType = 0;
  let tags: number[] = [];
  let geom: number[] = [];
  while (!r.done) {
    const tag = r.readVarintNumber();
    const no = Math.floor(tag / 8);
    const wire = tag % 8;
    if (wire === 0) {
      const n = r.readVarintNumber();
      if (no === 1) id = n;
      else if (no === 3) type = (n === 1 || n === 2 || n === 3 ? n : 0) as MvtGeomType;
      // 非 packed 的 repeated:field 2 是 tags,field 4 是 geometry
      else if (no === 2 && tags.length < MAX_GEOM_VALUES) tags.push(n);
      else if (no === 4 && geom.length < MAX_GEOM_VALUES) geom.push(n);
    } else if (wire === 2) {
      const len = r.readVarintNumber();
      const b = r.readBytes(len);
      if (no === 2) tags = readPackedU32(b, MAX_GEOM_VALUES);
      else if (no === 4) geom = readPackedU32(b, MAX_GEOM_VALUES);
    } else {
      break;
    }
  }
  const pairs: MvtTag[] = [];
  for (let i = 0; i + 1 < tags.length; i += 2) {
    const k = keys[tags[i]];
    const v = values[tags[i + 1]];
    if (k === undefined) continue;
    pairs.push({ key: k, value: v ?? '' });
  }
  const g = decodeGeometry(geom);
  return { id, type, tags: pairs, ...g };
}

/** 解析 Layer message */
function readLayer(bytes: Uint8Array): MvtLayer | null {
  const r = new ByteReader(bytes);
  let name = '';
  let version = 0;
  // version 是 MVT 规范里的 required 字段,拿它当"这确实是一层"的硬证据:
  // 别的 protobuf 里恰好有个 field 3 嵌套消息、恰好也有个字符串字段时不会误判成瓦片
  let hasVersion = false;
  let extent = 4096;
  let truncated = false;
  const keys: string[] = [];
  const values: (string | number | boolean)[] = [];
  const rawFeatures: Uint8Array[] = [];
  let bbox: [number, number, number, number] | null = null;
  const typeCounts: [number, number, number, number] = [0, 0, 0, 0];

  try {
    while (!r.done) {
      const tag = r.readVarintNumber();
      const no = Math.floor(tag / 8);
      const wire = tag % 8;
      if (wire === 0) {
        const n = r.readVarintNumber();
        if (no === 15) {
          version = n;
          hasVersion = true;
        }
        else if (no === 5) extent = n || 4096;
      } else if (wire === 2) {
        const len = r.readVarintNumber();
        const b = r.readBytes(len);
        if (no === 1) name = decodeUtf8Strict(b) ?? '';
        else if (no === 2) {
          if (rawFeatures.length < MAX_FEATURES) rawFeatures.push(b);
          else truncated = true;
        } else if (no === 3 && keys.length < MAX_DICT) {
          const k = decodeUtf8Strict(b);
          if (k != null) keys.push(k);
        } else if (no === 4 && values.length < MAX_DICT) {
          values.push(readValue(b));
        }
      } else {
        // 未知 wire type:该图层不可信,放弃 MVT 识别
        return null;
      }
    }
  } catch {
    return null;
  }
  if (!name || !hasVersion || (version !== 1 && version !== 2)) return null;

  const features: MvtFeature[] = [];
  for (const fb of rawFeatures) {
    let f: MvtFeature;
    try {
      f = readFeature(fb, keys, values);
    } catch {
      continue;
    }
    features.push(f);
    typeCounts[f.type]++;
    const fb2 = f.bbox;
    if (fb2) {
      if (bbox === null) bbox = [fb2[0], fb2[1], fb2[2], fb2[3]];
      else {
        if (fb2[0] < bbox[0]) bbox[0] = fb2[0];
        if (fb2[1] < bbox[1]) bbox[1] = fb2[1];
        if (fb2[2] > bbox[2]) bbox[2] = fb2[2];
        if (fb2[3] > bbox[3]) bbox[3] = fb2[3];
      }
    }
  }

  return { name, version, extent, keys, values, features, truncated, bbox, typeCounts, size: bytes.length };
}

/**
 * 解码 MVT 瓦片;不是 MVT(或结构不符)时返回 null。
 * 顶层只认 field 3(message Layer),其余字段按规范忽略,给不同编码器留余地。
 */
export function decodeMvtTile(bytes: Uint8Array): MvtTile | null {
  if (bytes.length < 2) return null;
  const t0 = typeof performance !== 'undefined' ? performance.now() : 0;
  const r = new ByteReader(bytes);
  const layers: MvtLayer[] = [];
  try {
    while (!r.done) {
      const tag = r.readVarintNumber();
      const no = Math.floor(tag / 8);
      const wire = tag % 8;
      if (wire === 2) {
        const len = r.readVarintNumber();
        const b = r.readBytes(len);
        if (no === 3) {
          const layer = readLayer(b);
          if (!layer) return null;
          layers.push(layer);
        }
      } else if (wire === 0) {
        r.readVarintNumber();
      } else if (wire === 5) {
        r.skip(4);
      } else if (wire === 1) {
        r.skip(8);
      } else {
        return null;
      }
    }
  } catch {
    return null;
  }
  if (!layers.length) return null;
  const t1 = typeof performance !== 'undefined' ? performance.now() : 0;
  return { layers, size: bytes.length, ms: Math.round((t1 - t0) * 10) / 10 };
}
