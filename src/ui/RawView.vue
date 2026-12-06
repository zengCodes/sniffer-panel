<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { buildVisualLines, floorIndex, lowerBound } from './bodySearch';

defineOptions({ name: 'RawView' });

/**
 * 虚拟滚动的 Raw 视图:把全文切成视觉行表(真实行 + 超长行按宽度切段),
 * 只渲染可视区域内的几十行,几十 MB 的响应体也能流畅滚动、按偏移量定位并高亮命中。
 */
const props = defineProps<{
  text: string;
  /** 命中起始偏移(升序) */
  hits: number[];
  /** 与 hits 一一对应的命中长度 */
  lens: number[];
  /** 当前命中下标,-1 表示无 */
  active: number;
}>();

/** 行高下限(px);实际行高按字体行盒测量,见 measure() */
const MIN_LINE_H = 18;
/** 可视区外多渲染的行数,减少快速滚动时的白屏 */
const OVERSCAN = 8;
/** 行号栏宽度(ch) */
const GUTTER = 7;

const scroller = ref<HTMLElement | null>(null);
const meter = ref<HTMLElement | null>(null);
const scrollTop = ref(0);
const viewH = ref(400);
const charsPerLine = ref(160);
/**
 * 实际渲染行高。写死 18px 时,浏览器"最小字号"设置或字体回退会把 12px 字撑大,
 * 字形溢出固定行高后与上下行叠在一起,看起来就像乱码;这里按字体真实行盒测量。
 */
const lineH = ref(MIN_LINE_H);
let resizeOb: ResizeObserver | null = null;
let measureTimer: ReturnType<typeof setTimeout> | undefined;

/** 根据容器宽度估算一行能放多少字符:用 100 个等宽字符的探针实测字宽 */
function measure(): void {
  const el = scroller.value;
  const m = meter.value;
  if (!el || !m) return;
  const charW = m.getBoundingClientRect().width / 100 || 7.2;
  // 右侧留 2 字符余量,避免字体度量误差导致换行
  const usable = el.clientWidth - GUTTER * charW - 24;
  charsPerLine.value = Math.max(20, Math.floor(usable / charW) - 2);
  viewH.value = el.clientHeight || 400;
  // 用同样字体量一个探针的自然行高:最小字号/字体回退造成的放大都会体现在这里
  const probe = document.createElement('span');
  probe.textContent = 'Mg中文';
  probe.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;font:inherit;line-height:normal;';
  el.appendChild(probe);
  const measured = probe.getBoundingClientRect().height;
  probe.remove();
  lineH.value = Math.max(MIN_LINE_H, Math.ceil(measured || MIN_LINE_H));
}

/** 滚动回调按帧节流:同一帧内多次 scroll 事件只触发一次行窗口重算 */
let rafPending = false;
function onScroll(e: Event): void {
  if (rafPending) return;
  rafPending = true;
  requestAnimationFrame(() => {
    rafPending = false;
    scrollTop.value = (e.target as HTMLElement).scrollTop;
  });
}

onMounted(() => {
  measure();
  resizeOb = new ResizeObserver(() => {
    clearTimeout(measureTimer);
    measureTimer = setTimeout(measure, 150);
  });
  if (scroller.value) resizeOb.observe(scroller.value);
});
onBeforeUnmount(() => {
  resizeOb?.disconnect();
  clearTimeout(measureTimer);
});

const lines = computed(() => buildVisualLines(props.text, charsPerLine.value));
/** 视觉行总数(去掉末尾哨兵) */
const total = computed(() => lines.value.length - 1);
const first = computed(() => Math.max(0, Math.floor(scrollTop.value / lineH.value) - OVERSCAN));
const last = computed(() =>
  Math.min(total.value, Math.ceil((scrollTop.value + viewH.value) / lineH.value) + OVERSCAN),
);

interface Seg {
  t: string;
  /** 命中下标,-1 为普通文本 */
  k: number;
}
interface Row {
  n: number;
  segs: Seg[];
}

/** 把 [start, end) 按命中切成 普通文本 / 命中 交替的片段 */
function segments(start: number, end: number): Seg[] {
  const segs: Seg[] = [];
  const { hits, lens, text } = props;
  if (!hits.length || end <= start) {
    if (end > start) segs.push({ t: text.slice(start, end), k: -1 });
    return segs;
  }
  let k = lowerBound(hits, start);
  // 前一个命中可能从上一行延续进来
  if (k > 0) k--;
  let cur = start;
  for (; k < hits.length && hits[k] < end; k++) {
    const h = hits[k];
    const he = h + (lens[k] ?? 0);
    if (he <= start) continue;
    const hs = Math.max(h, start);
    const heClamped = Math.min(he, end);
    if (hs > cur) segs.push({ t: text.slice(cur, hs), k: -1 });
    segs.push({ t: text.slice(hs, heClamped), k });
    cur = heClamped;
  }
  if (cur < end) segs.push({ t: text.slice(cur, end), k: -1 });
  return segs;
}

const rows = computed<Row[]>(() => {
  const ls = lines.value;
  const out: Row[] = [];
  for (let i = first.value; i < last.value; i++) {
    const start = ls[i];
    let end = ls[i + 1];
    // 去掉行尾换行符(\n 或 \r\n)
    if (end > start && props.text.charCodeAt(end - 1) === 10) {
      end--;
      if (end > start && props.text.charCodeAt(end - 1) === 13) end--;
    }
    out.push({ n: i, segs: segments(start, end) });
  }
  return out;
});

/** 切换记录时回到顶部 */
watch(
  () => props.text,
  async () => {
    await nextTick();
    scroller.value?.scrollTo({ top: 0 });
  },
);

/** 当前命中变化时滚动到可见位置(已可见则不动) */
watch(
  () => [props.active, props.hits, props.text],
  async () => {
    if (props.active < 0 || props.active >= props.hits.length) return;
    await nextTick();
    const el = scroller.value;
    if (!el) return;
    const ln = floorIndex(lines.value, props.hits[props.active]);
    if (ln < 0) return;
    const top = ln * lineH.value;
    if (top < el.scrollTop || top + lineH.value > el.scrollTop + el.clientHeight) {
      el.scrollTo({ top: Math.max(0, top - el.clientHeight / 2) });
    }
  },
  { immediate: true },
);

const HIT = 'rounded-[2px] bg-sp-warn/35 text-sp-fg';
const HIT_ACTIVE = 'rounded-[2px] bg-sp-accent-solid text-sp-on-accent';
</script>

<template>
  <div
    ref="scroller"
    class="sp-scroll relative min-h-0 flex-1 overflow-auto px-3 font-mono text-xs text-sp-body"
    @scroll.passive="onScroll"
  >
    <div v-if="!text" class="py-8 text-center text-sp-faint">(空响应体)</div>
    <template v-else>
      <div :style="{ height: `${first * lineH}px` }" />
      <div
        v-for="r in rows"
        :key="r.n"
        class="flex items-start overflow-hidden"
        :style="{ height: `${lineH}px`, lineHeight: `${lineH}px` }"
      >
        <span class="w-[7ch] shrink-0 pr-2 text-right text-sp-ghost select-none">{{ r.n + 1 }}</span>
        <span class="min-w-0 overflow-hidden whitespace-pre" style="tab-size: 2"><template v-for="(sg, j) in r.segs" :key="j"><mark v-if="sg.k >= 0" :class="sg.k === active ? HIT_ACTIVE : HIT">{{ sg.t }}</mark><template v-else>{{ sg.t }}</template></template></span>
      </div>
      <div :style="{ height: `${Math.max(0, total - last) * lineH}px` }" />
    </template>
    <!-- 字宽探针:100 个等宽字符;外层 w-0 + overflow-hidden 防止它撑出横向滚动区 -->
    <span aria-hidden="true" class="pointer-events-none absolute top-0 left-0 w-0 overflow-hidden opacity-0"><span ref="meter" class="whitespace-nowrap">{{ 'x'.repeat(100) }}</span></span>
  </div>
</template>
