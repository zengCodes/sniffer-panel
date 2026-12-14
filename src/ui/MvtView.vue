<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import type { MvtLayer, MvtTile } from '../proto/mvt';
import { copyText } from './utils';

defineOptions({ name: 'MvtView' });

/**
 * Mapbox Vector Tile 结构化视图:左侧图层、右侧要素列表。
 * 瓦片动辄上万个要素,列表按固定行高虚拟滚动;属性表、几何统计在选中要素的详情区展示,
 * 只把用户真正要看的那点内容渲染出来。
 */
const props = defineProps<{
  tile: MvtTile;
}>();

const TYPE_LABELS = ['未知', '点', '线', '面'] as const;
const TYPE_CLASSES = [
  'bg-sp-ghost/15 text-sp-muted',
  'bg-sp-ok/15 text-sp-ok',
  'bg-sp-info/15 text-sp-info',
  'bg-sp-warn/15 text-sp-warn',
] as const;

const active = ref(0);
const selected = ref<number | null>(null);
const copied = ref(false);

const layer = computed<MvtLayer>(() => props.tile.layers[active.value] ?? props.tile.layers[0]);
const totalFeatures = computed(() => props.tile.layers.reduce((n, l) => n + l.features.length, 0));

/** 要素列表:固定行高虚拟滚动,窗口按视口高度算 */
const ROW = 30;
const OVERSCAN = 6;
const scroller = ref<HTMLElement | null>(null);
const scrollTop = ref(0);
const viewH = ref(400);
let ro: ResizeObserver | null = null;

const start = computed(() => Math.max(0, Math.floor(scrollTop.value / ROW) - OVERSCAN));
const end = computed(() =>
  Math.min(layer.value.features.length, start.value + Math.ceil(viewH.value / ROW) + OVERSCAN * 2),
);
const visible = computed(() => layer.value.features.slice(start.value, end.value));
const selectedFeature = computed(() =>
  selected.value == null ? null : (layer.value.features[selected.value] ?? null),
);

function onScroll(e: Event): void {
  scrollTop.value = (e.target as HTMLElement).scrollTop;
}

onMounted(() => {
  const el = scroller.value;
  if (!el) return;
  viewH.value = el.clientHeight || 400;
  ro = new ResizeObserver(() => {
    viewH.value = el.clientHeight || 400;
  });
  ro.observe(el);
});
onBeforeUnmount(() => {
  ro?.disconnect();
  ro = null;
});

/** 切图层:清掉选中要素并回到列表顶部 */
watch(active, () => {
  selected.value = null;
  scrollTop.value = 0;
  scroller.value?.scrollTo({ top: 0 });
});

function fmtBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(2)} MB`;
}

function bboxText(b: [number, number, number, number] | null): string {
  return b ? `${b[0]},${b[1]} → ${b[2]},${b[3]}` : '—';
}

/** 各几何类型要素数摘要(只列非 0 的) */
function typeSummary(l: MvtLayer): string {
  const parts: string[] = [];
  for (let i = 1; i < 4; i++) if (l.typeCounts[i]) parts.push(`${TYPE_LABELS[i]} ${l.typeCounts[i]}`);
  return parts.join(' · ') || '—';
}

/** 要素行里的属性摘要:key=value,最多 4 条 */
function tagsText(f: MvtLayer['features'][number]): string {
  if (!f.tags.length) return '(无属性)';
  const parts = f.tags.slice(0, 4).map((t) => `${t.key}=${String(t.value)}`);
  if (f.tags.length > 4) parts.push('…');
  return parts.join(' · ');
}

function coordsText(f: MvtLayer['features'][number]): string {
  if (!f.coords.length) return '—';
  const head = f.coords.slice(0, 8).join(', ');
  return `(${head}${f.coords.length > 8 ? ', …' : ''})`;
}

/** 复制当前要素为 JSON:属性按对象展开,几何只带统计与前几个坐标 */
async function copyFeature(): Promise<void> {
  const f = selectedFeature.value;
  if (!f) return;
  const json = JSON.stringify(
    {
      id: f.id,
      type: TYPE_LABELS[f.type],
      tags: Object.fromEntries(f.tags.map((t) => [t.key, t.value])),
      pointCount: f.pointCount,
      parts: f.parts,
      bbox: f.bbox,
      coords: f.coords,
    },
    null,
    2,
  );
  copied.value = await copyText(json);
  setTimeout(() => (copied.value = false), 1200);
}
</script>

<template>
  <div class="flex h-full min-h-0 flex-col">
    <!-- 瓦片统计:窄面板下允许折行,避免挤压后每个数字各占一行 -->
    <div class="flex min-h-9 shrink-0 flex-wrap items-center gap-x-2 gap-y-1 border-b border-sp-border px-3 py-1.5 font-mono text-[10px] text-sp-faint">
      <span class="whitespace-nowrap rounded bg-sp-info/15 px-1.5 py-0.5 font-semibold text-sp-info">MVT</span>
      <span class="whitespace-nowrap">{{ fmtBytes(tile.size) }}</span>
      <span class="text-sp-ghost">·</span>
      <span class="whitespace-nowrap">{{ tile.layers.length }} 图层</span>
      <span class="text-sp-ghost">·</span>
      <span class="whitespace-nowrap">{{ totalFeatures }} 要素</span>
      <span class="text-sp-ghost">·</span>
      <span class="whitespace-nowrap">解析 {{ tile.ms }}ms</span>
      <span class="ml-auto hidden text-sp-ghost sm:inline">坐标为 extent 网格坐标</span>
    </div>

    <div class="flex min-h-0 flex-1">
      <!-- 图层列表:窄面板下按比例收窄,把宽度让给要素属性 -->
      <div class="sp-scroll w-[clamp(120px,18%,176px)] shrink-0 overflow-auto border-r border-sp-line py-1">
        <button
          v-for="(l, i) in tile.layers"
          :key="l.name"
          class="w-full px-3 py-2 text-left transition-colors"
          :class="i === active ? 'sp-on-soft bg-sp-accent-soft text-sp-accent-fg' : 'text-sp-body hover:bg-sp-hover'"
          @click="active = i"
        >
          <div class="truncate font-mono text-xs" :title="l.name">{{ l.name }}</div>
          <div class="mt-0.5 flex gap-2 font-mono text-[10px] text-sp-faint">
            <span>{{ l.features.length }} 要素</span>
            <span>v{{ l.version }}</span>
          </div>
        </button>
      </div>

      <!-- 当前图层 -->
      <div class="flex min-w-0 flex-1 flex-col">
        <div class="shrink-0 border-b border-sp-line px-3 py-2">
          <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span class="min-w-0 truncate font-mono text-xs text-sp-fg" :title="layer.name">{{ layer.name }}</span>
            <span class="shrink-0 rounded bg-sp-input px-1.5 py-0.5 font-mono text-[10px] text-sp-muted">v{{ layer.version }}</span>
            <span class="shrink-0 rounded bg-sp-input px-1.5 py-0.5 font-mono text-[10px] text-sp-muted">extent {{ layer.extent }}</span>
            <span v-if="layer.truncated" class="shrink-0 rounded bg-sp-warn/15 px-1.5 py-0.5 text-[10px] text-sp-warn">已截断</span>
          </div>
          <div class="mt-1 truncate font-mono text-[10px] text-sp-faint">
            类型 {{ typeSummary(layer) }} · 包围盒 {{ bboxText(layer.bbox) }} · 键 {{ layer.keys.length }} / 值 {{ layer.values.length }}
          </div>
          <div
            v-if="layer.keys.length"
            class="mt-0.5 truncate font-mono text-[10px] text-sp-ghost"
            :title="layer.keys.join(', ')"
          >
            keys: {{ layer.keys.slice(0, 8).join(', ') }}<template v-if="layer.keys.length > 8"> …(+{{ layer.keys.length - 8 }})</template>
          </div>
        </div>

        <!-- 选中要素详情 -->
        <div
          v-if="selectedFeature"
          class="sp-scroll max-h-[45%] shrink-0 overflow-auto border-b border-sp-line bg-sp-elev px-3 py-2"
        >
          <div class="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span class="font-mono text-xs whitespace-nowrap text-sp-fg">要素 {{ selectedFeature.id ?? '(无 id)' }}</span>
            <span class="rounded px-1.5 py-0.5 text-[10px]" :class="TYPE_CLASSES[selectedFeature.type]">
              {{ TYPE_LABELS[selectedFeature.type] }}
            </span>
            <span class="font-mono text-[10px] whitespace-nowrap text-sp-faint">
              {{ selectedFeature.pointCount }} 个坐标点 · {{ selectedFeature.parts }} 个子路径
            </span>
            <button
              class="ml-auto shrink-0 rounded px-1.5 py-0.5 text-[10px] text-sp-faint transition-colors hover:bg-sp-hover hover:text-sp-fg"
              @click="selected = null"
            >
              关闭
            </button>
          </div>
          <div class="mt-2 grid gap-x-4 gap-y-1 [grid-template-columns:repeat(auto-fit,minmax(190px,1fr))]">
            <div v-for="t in selectedFeature.tags" :key="t.key" class="flex min-w-0 gap-2 font-mono text-[11px]">
              <span class="max-w-[45%] shrink-0 truncate text-sp-info" :title="t.key">{{ t.key }}</span>
              <span class="min-w-0 truncate text-sp-body" :title="String(t.value)">{{ t.value }}</span>
            </div>
            <div v-if="!selectedFeature.tags.length" class="font-mono text-[11px] text-sp-ghost">(无属性)</div>
          </div>
          <div class="mt-2 font-mono text-[10px] text-sp-faint">
            bbox {{ bboxText(selectedFeature.bbox) }} · 坐标 {{ coordsText(selectedFeature) }}
          </div>
          <div class="mt-2 flex items-center gap-2">
            <button
              class="rounded-md bg-sp-accent-solid px-2.5 py-1 text-[11px] text-sp-on-accent transition-colors hover:opacity-90"
              @click="copyFeature"
            >
              {{ copied ? '已复制' : '复制要素 JSON' }}
            </button>
            <span class="text-[10px] text-sp-ghost">属性已按 key → value 展开</span>
          </div>
        </div>

        <!-- 要素列表 -->
        <div ref="scroller" class="sp-scroll min-h-0 flex-1 overflow-auto" @scroll.passive="onScroll">
          <div v-if="!layer.features.length" class="py-8 text-center text-xs text-sp-faint">(该图层没有要素)</div>
          <template v-else>
            <div :style="{ height: `${start * ROW}px` }" />
            <div
              v-for="(f, i) in visible"
              :key="start + i"
              class="flex cursor-pointer items-center gap-2 border-l-2 px-3 transition-colors"
              :style="{ height: `${ROW}px` }"
              :class="
                selected === start + i
                  ? 'sp-on-soft border-sp-accent bg-sp-accent-soft'
                  : 'border-transparent hover:bg-sp-hover'
              "
              @click="selected = selected === start + i ? null : start + i"
            >
              <span class="w-14 shrink-0 truncate font-mono text-[10px] text-sp-faint">{{ f.id ?? '—' }}</span>
              <span class="shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px]" :class="TYPE_CLASSES[f.type]">
                {{ TYPE_LABELS[f.type] }}
              </span>
              <span class="min-w-0 flex-1 truncate font-mono text-[11px] text-sp-body">{{ tagsText(f) }}</span>
              <span class="shrink-0 font-mono text-[10px] text-sp-ghost">{{ f.pointCount }} 点</span>
            </div>
            <div :style="{ height: `${Math.max(0, layer.features.length - end) * ROW}px` }" />
          </template>
        </div>
      </div>
    </div>
  </div>
</template>
