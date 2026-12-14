/**
 * 生成 protobuf / MVT 测试样本(供 public/demo.html 与解析单测使用):
 * - public/api/tile-demo.pbf    MVT 矢量瓦片(vector_tile 2.1):点 / 线 / 面三个图层,含中文属性
 * - public/api/message-demo.pb  普通 protobuf 消息:字符串 / varint / 嵌套消息 / packed / 定长 / 原始字节
 * 运行:node scripts/gen-proto-samples.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const enc = new TextEncoder();

function concat(parts) {
  let len = 0;
  for (const p of parts) len += p.length;
  const out = new Uint8Array(len);
  let o = 0;
  for (const p of parts) {
    out.set(p, o);
    o += p.length;
  }
  return out;
}

function varint(n) {
  let v = BigInt(n);
  if (v < 0n) v = BigInt.asUintN(64, v); // int64 负数按补码编码
  const out = [];
  while (v > 0x7fn) {
    out.push(Number(v & 0x7fn) | 0x80);
    v >>= 7n;
  }
  out.push(Number(v));
  return Uint8Array.from(out);
}

const tag = (no, wire) => varint(no * 8 + wire);
const fVarint = (no, n) => concat([tag(no, 0), varint(n)]);
const fBytes = (no, b) => concat([tag(no, 2), varint(b.length), b]);
const fStr = (no, s) => fBytes(no, enc.encode(s));

function fDouble(no, value) {
  const b = new Uint8Array(8);
  new DataView(b.buffer).setFloat64(0, value, true);
  // double 是 wire type 1(64 位定长),不是长度定界
  return concat([tag(no, 1), b]);
}

function fFloat(no, value) {
  const b = new Uint8Array(4);
  new DataView(b.buffer).setFloat32(0, value, true);
  // float 是 wire type 5(32 位定长)
  return concat([tag(no, 5), b]);
}

/** packed repeated uint32(长度定界,内容是一串 varint) */
function fPacked(no, values) {
  return fBytes(no, concat(values.map((v) => varint(v))));
}

const zigzag = (n) => (n << 1) ^ (n >> 31);

/** MVT geometry 命令流:cmd = (count << 3) | id(1=MoveTo 2=LineTo 7=ClosePath) */
function geometryPoints(points, lineTo) {
  const out = [ (1 << 3) | 1, zigzag(points[0][0]), zigzag(points[0][1]) ];
  let x = points[0][0];
  let y = points[0][1];
  if (lineTo) {
    out.push((points.length - 1) << 3 | 2);
    for (let i = 1; i < points.length; i++) {
      out.push(zigzag(points[i][0] - x), zigzag(points[i][1] - y));
      x = points[i][0];
      y = points[i][1];
    }
  }
  return out;
}

function geometryPolygon(ring) {
  const out = geometryPoints(ring, true);
  out.push((1 << 3) | 7); // ClosePath
  return out;
}

/** 一个 MVT Value message */
function mvtValue(v) {
  if (typeof v === 'string') return fStr(1, v);
  if (typeof v === 'boolean') return fVarint(7, v ? 1 : 0);
  if (!Number.isInteger(v)) return fDouble(3, v);
  return fVarint(5, v);
}

/** 一个 MVT Feature message:tags 是 [键, 值] 列表,键/值先换成所在图层的 keys / values 下标 */
function mvtFeature({ id, type, geom, keys, values, tags }) {
  const tagIdx = [];
  for (const [k, v] of tags) {
    const ki = keys.indexOf(k);
    const vi = values.indexOf(v);
    if (ki < 0 || vi < 0) throw new Error(`tags 引用了图层字典里不存在的键值:${k}=${String(v)}`);
    tagIdx.push(ki, vi);
  }
  return concat([
    id != null ? fVarint(1, id) : new Uint8Array(0),
    fPacked(2, tagIdx),
    fVarint(3, type),
    fPacked(4, geom),
  ]);
}

/** 一个 MVT Layer message */
function mvtLayer({ name, keys, values, features, extent = 4096 }) {
  const parts = [fStr(1, name), fVarint(15, 2), fVarint(5, extent)];
  for (const k of keys) parts.push(fStr(3, k));
  for (const v of values) parts.push(fBytes(4, mvtValue(v)));
  // feature 的 tags 需要图层 keys / values 下标,统一在这里补齐
  for (const f of features) parts.push(fBytes(2, mvtFeature({ ...f, keys, values })));
  return concat(parts);
}

function buildTile() {
  const layers = [];

  // ---- 图层 1:点要素(图标场景),20 个 POI ----
  const pois = {
    name: 'pois',
    keys: ['name', 'kind', 'rank', 'has_icon'],
    values: [
      '加油站', '充电站', '停车场', '餐饮',
      12, 34, 56, 78, true, false,
      ...Array.from({ length: 20 }, (_, i) => `POI 点位 ${i + 1}`),
    ],
    features: [],
  };
  for (let i = 0; i < 20; i++) {
    const x = 120 + i * 170;
    const y = 200 + ((i * 373) % 3600);
    const geo = geometryPoints([[x, y]], false);
    pois.features.push({
      id: 1000 + i,
      type: 1,
      geom: geo,
      keys: pois.keys,
      values: pois.values,
      tags: [
        ['name', `POI 点位 ${i + 1}`],
        ['kind', ['加油站', '充电站', '停车场', '餐饮'][i % 4]],
        ['rank', [12, 34, 56, 78][i % 4]],
        ['has_icon', i % 2 === 0],
      ],
    });
  }
  layers.push(mvtLayer(pois));

  // ---- 图层 2:线要素(道路) ----
  const roads = {
    name: 'roads',
    keys: ['name', 'class', 'lanes'],
    values: ['京港澳高速', '沪昆高速', '国道 G107', 'primary', 'motorway', 4, 6],
    features: [],
  };
  const roadLines = [
    [[100, 100], [800, 300], [1600, 250], [3200, 900]],
    [[200, 3900], [900, 3000], [2000, 2600], [3900, 3100]],
    [[50, 2000], [1200, 2100], [2400, 1800], [4000, 2200]],
  ];
  roadLines.forEach((line, i) => {
    roads.features.push({
      id: 2000 + i,
      type: 2,
      geom: geometryPoints(line, true),
      keys: roads.keys,
      values: roads.values,
      tags: [
        ['name', ['京港澳高速', '沪昆高速', '国道 G107'][i]],
        ['class', i === 0 ? 'motorway' : 'primary'],
        ['lanes', i === 2 ? 4 : 6],
      ],
    });
  });
  layers.push(mvtLayer(roads));

  // ---- 图层 3:面要素(区域) ----
  const areas = {
    name: 'areas',
    keys: ['name', 'area'],
    values: ['测试区域 A', '测试区域 B', 1234.5, 6789.25],
    features: [],
  };
  const polys = [
    [[300, 300], [900, 300], [900, 900], [300, 900]],
    [[2000, 1500], [3300, 1500], [3300, 2800], [2600, 3200], [2000, 2800]],
  ];
  polys.forEach((ring, i) => {
    areas.features.push({
      id: 3000 + i,
      type: 3,
      geom: geometryPolygon(ring),
      keys: areas.keys,
      values: areas.values,
      tags: [
        ['name', ['测试区域 A', '测试区域 B'][i]],
        ['area', [1234.5, 6789.25][i]],
      ],
    });
  });
  layers.push(mvtLayer(areas));

  // Tile message:repeated Layer layers = 3
  return concat(layers.map((l) => fBytes(3, l)));
}

function buildMessage() {
  const nested = concat([fStr(1, '嵌套消息'), fVarint(2, 7)]);
  return concat([
    fStr(1, 'hello 世界'),
    fVarint(2, 42),
    fBytes(3, nested),
    fPacked(4, [1, 2, 3, 4, 5]),
    fDouble(5, 3.5),
    fFloat(6, 1.25),
    // 连续续位字节构成不完整 varint:既不是文本、嵌套,也不算 packed,用来覆盖"原始字节"分支
    fBytes(7, new Uint8Array([0xff, 0xff, 0xff])),
    fVarint(8, 1),
  ]);
}

mkdirSync(resolve(process.cwd(), 'public/api'), { recursive: true });

const tile = buildTile();
const msg = buildMessage();
writeFileSync(resolve(process.cwd(), 'public/api/tile-demo.pbf'), tile);
writeFileSync(resolve(process.cwd(), 'public/api/message-demo.pb'), msg);
console.log(`已生成 public/api/tile-demo.pbf(${tile.length} bytes, 3 个图层 / 25 个要素)`);
console.log(`已生成 public/api/message-demo.pb(${msg.length} bytes)`);
