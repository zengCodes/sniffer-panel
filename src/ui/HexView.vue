<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { printableAscii } from '../proto/bytes';

defineOptions({ name: 'HexView' });

/**
 * 二进制响应的十六进制视图:每行 16 字节,左边偏移、中间 hex、右边 ASCII。
 * 与 Raw 视图同样只渲染视口内的几十行,几 MB 的瓦片也能直接翻。
 * 不预先把字节铺成文本行表:hex 行是按行号现算的,大响应不会多占一份等长字符串。
 */
const props = defineProps<{
  bytes: Uint8Array;
}>();

/** 每行字节数 */
const LINE = 16;
/** 行高下限(px)与可视区外多渲染的行数 */
const MIN_LINE_H = 18;
const OVERSCAN = 8;

const scroller = ref<HTMLElement | null>(null);
const scrollTop = ref(0);
const viewH = ref(400);
const lineH = ref(MIN_LINE_H);
let resizeOb: ResizeObserver | null = null;
let measureTimer: ReturnType<typeof setTimeout> | undefined;

function measure(): void {
  const el = scroller.value;
  if (!el) return;
  viewH.value = el.clientHeight || 400;
  // 与 RawView 一致:按字体真实行盒量行高,宿主的"最小字号"设置不会把相邻行挤在一起
  const probe = document.createElement('span');
  probe.textContent = '00 中文';
  probe.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;font:inherit;line-height:normal;';
  el.appendChild(probe);
  const measured = probe.getBoundingClientRect().height;
  probe.remove();
  lineH.value = Math.max(MIN_LINE_H, Math.ceil(measured || MIN_LINE_H));
}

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

const total = computed(() => Math.ceil(props.bytes.length / LINE));
const first = computed(() => Math.max(0, Math.floor(scrollTop.value / lineH.value) - OVERSCAN));
const last = computed(() =>
  Math.min(total.value, Math.ceil((scrollTop.value + viewH.value) / lineH.value) + OVERSCAN),
);
const rows = computed(() => {
  const out: number[] = [];
  for (let i = first.value; i < last.value; i++) out.push(i);
  return out;
});

/** 行号 → 偏移(8 位十六进制,最大 4GB 足够) */
function offsetText(i: number): string {
  return (i * LINE).toString(16).padStart(8, '0');
}

/** 行号 → hex 区(不足 16 字节补空格,保持列对齐) */
function hexText(i: number): string {
  const start = i * LINE;
  const end = Math.min(start + LINE, props.bytes.length);
  let out = '';
  for (let k = 0; k < LINE; k++) {
    const idx = start + k;
    out += (idx < end ? props.bytes[idx].toString(16).padStart(2, '0') : '  ') + (k === 7 ? '  ' : ' ');
  }
  return out;
}

/** 行号 → 右侧 ASCII 区 */
function asciiText(i: number): string {
  const start = i * LINE;
  const end = Math.min(start + LINE, props.bytes.length);
  let out = '';
  for (let k = start; k < end; k++) out += printableAscii(props.bytes[k]);
  return out;
}

/** 切换记录时回到顶部(同一个 HexView 实例换了数据) */
watch(
  () => props.bytes,
  async () => {
    await nextTick();
    scroller.value?.scrollTo({ top: 0 });
  },
);
</script>

<template>
  <div
    ref="scroller"
    class="sp-scroll min-h-0 flex-1 overflow-auto px-4 py-2 font-mono text-xs text-sp-body"
    @scroll.passive="onScroll"
  >
    <div v-if="!bytes.length" class="py-8 text-center text-sp-faint">(空响应体)</div>
    <template v-else>
      <div :style="{ height: `${first * lineH}px` }" />
      <div
        v-for="i in rows"
        :key="i"
        class="flex whitespace-pre"
        :style="{ height: `${lineH}px`, lineHeight: `${lineH}px` }"
      >
        <span class="mr-3 shrink-0 text-sp-ghost select-none">{{ offsetText(i) }}</span>
        <span class="shrink-0 text-sp-body">{{ hexText(i) }}</span>
        <span class="ml-3 min-w-0 overflow-hidden text-sp-muted">{{ asciiText(i) }}</span>
      </div>
      <div :style="{ height: `${Math.max(0, total - last) * lineH}px` }" />
    </template>
  </div>
</template>
