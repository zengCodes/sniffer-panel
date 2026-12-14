<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { store } from '../store/records';
import type { CapturedRecord } from '../types';
import { fmtBytes, fmtDuration, relTime, methodClass, statusClass, shortUrl } from './utils';

/**
 * 虚拟滚动:列表只渲染视口内的行。
 * 行高固定(徽标行 + URL 行 + 时间行,含 py-2 共 72px),
 * 所以直接用 scrollTop 算窗口,不需要逐行测量。
 */
const ROW = 72;
/** 视口上下各多渲染几行,快速滚动时不露白 */
const OVERSCAN = 8;
/** 距底部小于该值视为"贴底",新记录到达时自动跟随 */
const STICK_THRESHOLD = 12;

const props = defineProps<{
  records: CapturedRecord[];
  total?: number;
  /** 全文搜索的命中处数(仅全文模式有值) */
  hits?: Map<string, number>;
}>();
const emit = defineEmits<{ select: [id: string] }>();

/** 命中数展示:超过上限显示 999+ */
function hitLabel(id: string): string {
  const n = props.hits?.get(id);
  return n == null ? '' : n >= 1000 ? '999+' : String(n);
}

const viewport = ref<HTMLElement | null>(null);
const scrollTop = ref(0);
const viewportH = ref(600);
/** 用户是否停在底部(默认是:新记录自动可见) */
let stick = true;
let ro: ResizeObserver | null = null;

const start = computed(() => Math.max(0, Math.floor(scrollTop.value / ROW) - OVERSCAN));
const windowSize = computed(() => Math.ceil(viewportH.value / ROW) + OVERSCAN * 2);
const end = computed(() => Math.min(props.records.length, start.value + windowSize.value));
// 读取 version:流式响应原地更新 size 时也要刷新可见行
const visible = computed(() => {
  void store.version;
  return props.records.slice(start.value, end.value);
});
const offsetY = computed(() => start.value * ROW);
const totalHeight = computed(() => props.records.length * ROW);

/**
 * 记录滚动状态:组件会随面板关闭被卸载,位置必须存在模块级 store 里,
 * 否则下次打开只能重新挂载并跳到底部。
 */
function saveScroll(el: HTMLElement): void {
  scrollTop.value = el.scrollTop;
  store.listScrollTop = el.scrollTop;
  store.listStick = stick;
}

function onScroll(): void {
  const el = viewport.value;
  if (!el) return;
  stick = el.scrollTop + el.clientHeight >= el.scrollHeight - STICK_THRESHOLD;
  saveScroll(el);
}

/** 贴底时跟随新记录;用户主动往上翻则不打扰,只做越界回夹 */
async function onRecordsChange(): Promise<void> {
  await nextTick();
  const el = viewport.value;
  if (!el) return;
  const max = Math.max(0, el.scrollHeight - el.clientHeight);
  if (stick) el.scrollTop = max;
  else if (el.scrollTop > max) el.scrollTop = max;
  saveScroll(el);
}

// 过滤结果 / 批量入库导致数组变化时重算窗口;贴底则跟随
watch(() => props.records, onRecordsChange);

// 换筛选条件回到顶部,避免停在旧位置的空白区
watch(
  () => [store.filter, store.methodFilter, store.statusFilter, store.contentSearch],
  async () => {
    stick = false;
    store.listStick = false;
    store.listScrollTop = 0;
    await nextTick();
    const el = viewport.value;
    if (el) el.scrollTop = 0;
    scrollTop.value = 0;
  },
);

onMounted(() => {
  const el = viewport.value;
  if (!el) return;
  viewportH.value = el.clientHeight || viewportH.value;
  ro = new ResizeObserver(() => {
    viewportH.value = el.clientHeight || viewportH.value;
  });
  ro.observe(el);
  // 恢复上次离开时的位置:之前在底部就继续跟随最新记录,否则回到原滚动处
  stick = store.listStick;
  const max = Math.max(0, el.scrollHeight - el.clientHeight);
  el.scrollTop = stick ? max : Math.min(store.listScrollTop, max);
  saveScroll(el);
});

onBeforeUnmount(() => {
  ro?.disconnect();
  ro = null;
});
</script>

<template>
  <div class="flex h-full min-h-0 flex-col">
    <div ref="viewport" class="sp-scroll flex-1 overflow-y-auto" @scroll.passive="onScroll">
      <!-- 撑出总高度,只渲染窗口内的行 -->
      <div v-if="records.length" :style="{ height: `${totalHeight}px`, position: 'relative' }">
        <div :style="{ transform: `translateY(${offsetY}px)` }">
          <div
            v-for="r in visible"
            :key="r.id"
            :style="{ height: `${ROW}px` }"
            class="cursor-pointer overflow-hidden border-l-2 px-3 py-2 transition-colors"
            :class="
              r.id === store.selectedId
                ? 'sp-on-soft border-sp-accent bg-sp-accent-soft'
                : 'border-transparent hover:bg-sp-hover'
            "
            @click="emit('select', r.id)"
          >
            <div class="flex items-center gap-1.5">
              <span
                class="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold"
                :class="methodClass(r.method)"
              >{{ r.method }}</span>
              <span
                class="rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold"
                :class="statusClass(r.status)"
              >{{ r.status || 'ERR' }}</span>
              <span
                v-if="r.streamed"
                class="rounded bg-sp-bool/15 px-1.5 py-0.5 text-[10px] text-sp-bool"
              >流</span>
              <span
                v-if="r.binary"
                class="rounded bg-sp-bool/15 px-1.5 py-0.5 text-[10px] text-sp-bool"
                title="二进制响应(protobuf / 图片等),详情页可解析或查看 Hex"
              >bin</span>
              <span v-if="r.oversized" class="rounded bg-sp-warn/15 px-1.5 py-0.5 text-[10px] text-sp-warn">大</span>
              <span
                v-if="hitLabel(r.id)"
                class="ml-auto shrink-0 whitespace-nowrap rounded bg-sp-accent/15 px-1.5 py-0.5 font-mono text-[10px] text-sp-accent-fg"
                title="全文搜索命中处数"
              >{{ hitLabel(r.id) }} 处</span>
              <span class="font-mono text-[10px] text-sp-faint" :class="hitLabel(r.id) ? 'ml-1' : 'ml-auto'">{{ fmtBytes(r.size) }}</span>
            </div>
            <!-- 选中行把 URL 提到主文字色:强调色底上比 body 更抓眼,也是这一行的视觉锚点 -->
            <div class="mt-1 truncate font-mono text-xs" :class="r.id === store.selectedId ? 'text-sp-fg' : 'text-sp-body'" :title="r.url">{{ shortUrl(r.url) }}</div>
            <div class="mt-0.5 font-mono text-[10px] text-sp-ghost">{{ fmtDuration(r.duration) }} · {{ relTime(r.ts) }}</div>
          </div>
        </div>
      </div>

      <div v-else class="flex h-48 flex-col items-center justify-center gap-2 px-6 text-center">
        <svg class="h-8 w-8 text-sp-ghost" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
        <p class="text-xs text-sp-faint">{{ total ? (store.contentSearch ? '无内容命中' : '无匹配记录') : '暂无捕获记录' }}</p>
        <p class="text-[10px] text-sp-ghost">
          {{ total
            ? (store.contentSearch
              ? '试试更短的关键词,或切回「全文」旁的模式只过滤 URL'
              : '试试放宽关键词,或把方法 / 状态筛选切回“全部”')
            : '页面发出的 fetch / XHR 请求会自动出现在这里' }}
        </p>
      </div>
    </div>
  </div>
</template>
