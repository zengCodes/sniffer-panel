<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue';
import { decodeMvtTile, type MvtTile } from '../proto/mvt';
import { decodeProtobufWire, type WireDecodeResult, type WireField } from '../proto/wire';
import MvtView from './MvtView.vue';
import { copyText } from './utils';

defineOptions({ name: 'ProtoView' });

/**
 * 二进制响应解析视图:
 * - 先按 MVT 试解(矢量瓦片是最常见的 protobuf 场景),成功就交给 MvtView;
 * - 否则按通用 protobuf 线格式拆成字段树,没有 schema 也能看到字段号与真实值;
 * - 都不是就给"未识别"提示,原始字节仍可在 Hex 页看/下载。
 *
 * 解析放在 setTimeout 里:先让"解析中"渲染出来,大瓦片的解析不会让界面一片空白。
 */
const props = defineProps<{
  bytes: Uint8Array | null;
  /** 记录 URL,用于未识别时的提示 */
  url: string;
}>();

/** 字段树最多渲染的行数(展开后):再多的面板里也没法看 */
const MAX_ROWS = 20_000;
/** 复制 JSON 时的节点上限 */
const MAX_COPY_NODES = 20_000;
/** 字段树行高(px) */
const ROW = 22;
const OVERSCAN = 10;

const loading = ref(true);
const mvt = shallowRef<MvtTile | null>(null);
const wire = shallowRef<WireDecodeResult | null>(null);
const parseMs = ref(0);
const failed = ref(false);

let timer: ReturnType<typeof setTimeout> | undefined;

function parse(): void {
  const bytes = props.bytes;
  mvt.value = null;
  wire.value = null;
  failed.value = false;
  if (!bytes || bytes.length === 0) {
    loading.value = false;
    return;
  }
  const t0 = performance.now();
  const tile = decodeMvtTile(bytes);
  if (tile) {
    mvt.value = tile;
    parseMs.value = Math.round((performance.now() - t0) * 10) / 10;
    loading.value = false;
    return;
  }
  const w = decodeProtobufWire(bytes);
  wire.value = w;
  failed.value = w.fields.length === 0;
  parseMs.value = Math.round((performance.now() - t0) * 10) / 10;
  loading.value = false;
}

watch(
  () => props.bytes,
  () => {
    loading.value = true;
    clearTimeout(timer);
    // 先让 loading 渲染出来,再开始解析(解析仍是主线程同步,但界面不是一片空白)
    timer = setTimeout(parse, 0);
  },
  { immediate: true },
);
onBeforeUnmount(() => clearTimeout(timer));

// ---------- 通用 protobuf 字段树 ----------
interface Row {
  f: WireField;
  depth: number;
  path: string;
}

const expanded = ref(new Set<string>());

const rows = computed<Row[]>(() => {
  const fields = wire.value?.fields;
  if (!fields) return [];
  const out: Row[] = [];
  const walk = (list: WireField[], depth: number, prefix: string): void => {
    for (let i = 0; i < list.length; i++) {
      if (out.length >= MAX_ROWS) return;
      const f = list[i];
      const path = `${prefix}/${f.no}:${i}`;
      out.push({ f, depth, path });
      if (f.msg && expanded.value.has(path)) walk(f.msg, depth + 1, path);
    }
  };
  walk(fields, 0, '');
  return out;
});

const truncatedRows = computed(() => rows.value.length >= MAX_ROWS);

function toggle(path: string): void {
  const next = new Set(expanded.value);
  if (next.has(path)) next.delete(path);
  else next.add(path);
  expanded.value = next;
}

/** 字段树虚拟滚动 */
const scroller = ref<HTMLElement | null>(null);
const scrollTop = ref(0);
const viewH = ref(400);
let ro: ResizeObserver | null = null;
const first = computed(() => Math.max(0, Math.floor(scrollTop.value / ROW) - OVERSCAN));
const last = computed(() => Math.min(rows.value.length, Math.ceil((scrollTop.value + viewH.value) / ROW) + OVERSCAN));
const visibleRows = computed(() => rows.value.slice(first.value, last.value));

function onScroll(e: Event): void {
  scrollTop.value = (e.target as HTMLElement).scrollTop;
}

/** 字段树列表在解析完成后才出现(v-if),所以挂载与每次解析后都要重新绑定滚动容器 */
function bindScroller(): void {
  const el = scroller.value;
  if (!el) return;
  viewH.value = el.clientHeight || 400;
  ro?.disconnect();
  ro = new ResizeObserver(() => {
    viewH.value = el.clientHeight || 400;
  });
  ro.observe(el);
}

onMounted(bindScroller);
onBeforeUnmount(() => {
  ro?.disconnect();
  ro = null;
});

// 切换记录/重建解析结果时重置滚动与展开状态
watch(wire, async () => {
  expanded.value = new Set();
  scrollTop.value = 0;
  await nextTick();
  bindScroller();
  scroller.value?.scrollTo({ top: 0 });
});

// ---------- 字段展示 ----------
function wireLabel(w: number): string {
  if (w === 0) return 'varint';
  if (w === 1) return 'fixed64';
  if (w === 5) return 'fixed32';
  return 'bytes';
}

/** 常见时间戳量级的 varint 顺手给个本地时间,值可能是秒或毫秒 */
function timestampOf(num: string | undefined): string | null {
  if (!num) return null;
  const n = Number(num);
  if (!Number.isFinite(n)) return null;
  if (n >= 1e12 && n <= 4.2e12) return `${new Date(n).toLocaleString()} (ms)`;
  if (n >= 1e9 && n <= 4.2e9) return `${new Date(n * 1000).toLocaleString()} (s)`;
  return null;
}

function escapeText(s: string, max = 160): string {
  const clipped = s.length > max ? `${s.slice(0, max)}…` : s;
  return JSON.stringify(clipped);
}

/** 字段值的单行摘要 */
function fieldValue(f: WireField): { text: string; title?: string } {
  if (f.kind === 'varint' && f.num != null) {
    const ts = timestampOf(f.num);
    return { text: `= ${f.num}${ts ? ` · ${ts}` : ''}` };
  }
  if (f.kind === 'fixed64') return { text: `double = ${f.asDouble} · ${f.hex}` };
  if (f.kind === 'fixed32') return { text: `float = ${f.asFloat} · ${f.hex}` };
  if (f.text != null) {
    const shown = escapeText(f.text);
    return { text: `string ${shown}`, title: f.text };
  }
  if (f.msg) return { text: `message (${f.msg.length} 字段)` };
  if (f.packed) {
    const head = f.packed.slice(0, 10).join(', ');
    return { text: `packed [${head}${f.packed.length > 10 ? ', …' : ''}] (${f.packed.length} 项)` };
  }
  return { text: `bytes (${f.size ?? 0} B) ${f.hex ?? ''}` };
}

/** 展开状态下的字段树转 JSON(复制用);节点数超限就截断 */
function toPlain(list: WireField[], counter: { n: number }): unknown[] {
  const out: unknown[] = [];
  for (const f of list) {
    if (counter.n++ > MAX_COPY_NODES) break;
    const item: Record<string, unknown> = { no: f.no, wire: wireLabel(f.wire) };
    if (f.kind === 'varint') item.value = f.num;
    else if (f.kind === 'fixed64') item.value = f.asDouble;
    else if (f.kind === 'fixed32') item.value = f.asFloat;
    else if (f.text != null) item.value = f.text;
    else if (f.msg) item.value = toPlain(f.msg, counter);
    else if (f.packed) item.value = f.packed;
    else item.value = { hex: f.hex, size: f.size };
    out.push(item);
  }
  return out;
}

const copied = ref(false);
async function copyTree(): Promise<void> {
  if (!wire.value || !wire.value.fields.length) return;
  const json = JSON.stringify(toPlain(wire.value.fields, { n: 0 }), null, 2);
  copied.value = await copyText(json);
  setTimeout(() => (copied.value = false), 1200);
}
</script>

<template>
  <!-- 单根容器:外层 class 要能落到组件根节点上(RecordDetail 用它做 flex 布局) -->
  <div class="flex min-h-0 flex-1 flex-col">
  <!-- 解析中 -->
  <div v-if="loading" class="flex min-h-0 flex-1 items-center justify-center">
    <span class="text-xs text-sp-faint">正在解析二进制响应…</span>
  </div>

  <!-- MVT 矢量瓦片 -->
  <MvtView v-else-if="mvt" :tile="mvt" class="min-h-0 flex-1" />

  <!-- 通用 protobuf -->
  <div v-else class="flex min-h-0 flex-1 flex-col">
    <div class="flex min-h-9 shrink-0 flex-wrap items-center gap-x-2 gap-y-1 border-b border-sp-border px-3 py-1.5 font-mono text-[10px] text-sp-faint">
      <template v-if="wire && wire.fields.length">
        <span class="whitespace-nowrap rounded bg-sp-bool/15 px-1.5 py-0.5 font-semibold text-sp-bool">Protobuf</span>
        <span class="whitespace-nowrap">不是 MVT · {{ wire.fields.length }} 个顶层字段</span>
        <span class="text-sp-ghost">·</span>
        <span class="whitespace-nowrap">解析 {{ parseMs }}ms</span>
        <span v-if="truncatedRows" class="whitespace-nowrap text-sp-warn">· 字段树超过 {{ MAX_ROWS }} 行,已截断</span>
        <button
          class="ml-auto shrink-0 rounded-md bg-sp-accent-solid px-2 py-1 text-[10px] text-sp-on-accent transition-colors hover:opacity-90"
          @click="copyTree"
        >
          {{ copied ? '已复制' : '复制 JSON' }}
        </button>
      </template>
      <template v-else>
        <span class="whitespace-nowrap rounded bg-sp-warn/15 px-1.5 py-0.5 font-semibold text-sp-warn">未识别</span>
        <span class="whitespace-nowrap">不是有效的 MVT / protobuf 数据</span>
      </template>
    </div>

    <div
      v-if="wire && wire.fields.length"
      ref="scroller"
      class="sp-scroll min-h-0 flex-1 overflow-auto px-3 py-1 font-mono text-xs"
      @scroll.passive="onScroll"
    >
      <div :style="{ height: `${first * ROW}px` }" />
      <div
        v-for="r in visibleRows"
        :key="r.path"
        class="flex items-center whitespace-nowrap"
        :style="{ height: `${ROW}px`, paddingLeft: `${r.depth * 14}px` }"
      >
        <button
          v-if="r.f.msg"
          class="mr-1 w-3 shrink-0 text-left text-sp-faint hover:text-sp-fg"
          :title="expanded.has(r.path) ? '折叠' : '展开'"
          @click="toggle(r.path)"
        >{{ expanded.has(r.path) ? '▾' : '▸' }}</button>
        <span v-else class="mr-1 w-3 shrink-0" />
        <span class="shrink-0 text-sp-info">#{{ r.f.no }}</span>
        <span class="ml-1.5 shrink-0 text-sp-ghost">{{ wireLabel(r.f.wire) }}</span>
        <span class="ml-2 min-w-0 truncate text-sp-body" :title="fieldValue(r.f).title">{{ fieldValue(r.f).text }}</span>
      </div>
      <div :style="{ height: `${Math.max(0, rows.length - last) * ROW}px` }" />
    </div>

    <div v-else class="sp-scroll min-h-0 flex-1 overflow-auto p-4">
      <div class="rounded-lg bg-sp-elev p-4 ring-1 ring-sp-border">
        <p class="text-xs text-sp-warn">
          {{ bytes && bytes.length ? `响应体 ${bytes.length} 字节,但无法按 protobuf / MVT 解析` : '响应体为空或原始字节已不可用' }}
        </p>
        <p class="mt-1 text-[11px] text-sp-faint">
          {{ wire?.error ? `线格式错误:${wire.error}` : '可能是图片、压缩包等其他二进制格式。' }}
        </p>
        <p class="mt-1 break-all font-mono text-[11px] text-sp-ghost">{{ url }}</p>
        <p class="mt-2 text-[11px] text-sp-faint">可在 Hex 页查看原始字节,或用顶栏「下载响应体」保存后用专门工具解析。</p>
      </div>
    </div>
  </div>
  </div>
</template>
