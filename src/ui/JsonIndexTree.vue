<script lang="ts">
import { ref } from 'vue';
import type { JsonIndex } from './jsonIndex';
import { copyText, downloadText, fmtBytes } from './utils';

/** 模块级共享:所有递归实例复用同一个复制提示(仅根实例渲染) */
const toast = ref('');
let toastTimer: ReturnType<typeof setTimeout> | undefined;

function flashToast(text: string): void {
  toast.value = text;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toast.value = ''), 1200);
}

/**
 * 索引树上下文:状态由 RecordDetail 持有,递归实例共享。
 * - expanded / collapsed / showAll:展开状态
 * - subtreeHits:节点(含后代)的命中数,渲染为角标
 * - activeNode / activeHit:当前命中所在节点与命中序号,定位时高亮
 */
export interface TreeCtx {
  idx: JsonIndex;
  text: string;
  hits: number[];
  lens: number[];
  expanded: Set<number>;
  collapsed: Set<number>;
  /** 大容器的分页窗口起点(子节点序号):每次只渲染 [from, from + WINDOW) 项,前后翻页 */
  winFrom: Map<number, number>;
  subtreeHits: Map<number, number>;
  activeNode: number;
  activeHit: number;
  /** 根实例挂载后回填,供定位时 querySelector */
  rootEl: HTMLElement | null;
  countCache: Map<number, number>;
}
</script>

<script setup lang="ts">
import { computed, nextTick, onMounted } from 'vue';
import { JsonKind, childCount, childrenRange, keyText } from './jsonIndex';
import { lowerBound } from './bodySearch';

defineOptions({ name: 'JsonIndexTree' });

const props = defineProps<{
  ctx: TreeCtx;
  node: number;
  depth: number;
}>();

/** 单个容器一次渲染的子项数(分页窗口),几万项的数组靠翻页而非全量渲染 */
const WINDOW = 300;
/** 超过该长度的字符串截断展示,点击弹层查看完整内容 */
const STR_LIMIT = 500;

const rootEl = ref<HTMLElement | null>(null);
const longStr = ref<string | null>(null);

onMounted(() => {
  if (props.depth === 0) props.ctx.rootEl = rootEl.value;
});

const idx = computed(() => props.ctx.idx);
const kind = computed(() => idx.value.kinds[props.node]);
const isContainer = computed(() => kind.value <= JsonKind.Array);
const isArr = computed(() => kind.value === JsonKind.Array);
const isRoot = computed(() => idx.value.parents[props.node] === -1);

/** 前两层默认展开(与旧版 JsonTree 行为一致),用户手动收起后以 collapsed 为准 */
const isOpen = computed(() =>
  props.depth < 2 ? !props.ctx.collapsed.has(props.node) : props.ctx.expanded.has(props.node),
);

const label = computed(() => {
  const k = idx.value.keys[props.node];
  if (k !== 0xffffffff) return keyText(idx.value, props.ctx.text, props.node);
  return isRoot.value ? undefined : `[${idx.value.ords[props.node]}]`;
});

function count(): number {
  const c = props.ctx.countCache.get(props.node);
  if (c !== undefined) return c;
  const n = childCount(idx.value, props.node);
  props.ctx.countCache.set(props.node, n);
  return n;
}
const total = computed(() => (isContainer.value ? count() : 0));
const from = computed(() => props.ctx.winFrom.get(props.node) ?? 0);
/**
 * 分页窗口:容器子项超过 WINDOW 时只渲染 [from, from + WINDOW)。
 * 几万项的数组一次全渲染会产生几十万个 DOM 节点,滚动必卡;
 * 翻页按钮 / 定位只改 winFrom,DOM 规模恒定。
 */
const children = computed(() => {
  if (!isContainer.value || !isOpen.value) return [];
  return childrenRange(idx.value, props.node, from.value, Math.min(from.value + WINDOW, total.value));
});
const prevCount = computed(() => Math.min(WINDOW, from.value));
const nextCount = computed(() => Math.max(0, Math.min(WINDOW, total.value - from.value - WINDOW)));
function page(delta: number): void {
  const next = Math.max(0, Math.min(total.value - 1, from.value + delta * WINDOW));
  props.ctx.winFrom.set(props.node, next);
}
const hits = computed(() => props.ctx.subtreeHits.get(props.node) ?? 0);
const isActive = computed(() => props.ctx.activeNode === props.node);

/** 叶子值:按命中切片高亮 */
interface Seg {
  t: string;
  k: number;
}
const leaf = computed<{ segs: Seg[]; raw: string; isStr: boolean; overflow: boolean }>(() => {
  const { text } = props.ctx;
  const s = idx.value.starts[props.node];
  const e = idx.value.ends[props.node];
  const raw = text.slice(s, e);
  const isStr = kind.value === JsonKind.String;
  const overflow = isStr && raw.length - 2 > STR_LIMIT;
  const end = overflow ? s + STR_LIMIT + 1 : e;
  const innerStart = isStr ? s + 1 : s;
  const segs: Seg[] = [];
  const hs = props.ctx.hits;
  let k = lowerBound(hs, innerStart);
  if (k > 0) k--;
  let cur = innerStart;
  for (; k < hs.length && hs[k] < end; k++) {
    const he = hs[k] + (props.ctx.lens[k] ?? 0);
    if (he <= cur) continue;
    const h = Math.max(hs[k], cur);
    const heClamped = Math.min(he, end);
    if (h > cur) segs.push({ t: text.slice(cur, h), k: -1 });
    segs.push({ t: text.slice(h, heClamped), k });
    cur = heClamped;
  }
  if (cur < end) segs.push({ t: text.slice(cur, end), k: -1 });
  return { segs, raw, isStr, overflow };
});

const VALUE_CLASS: Record<number, string> = {
  [JsonKind.String]: 'text-sp-ok',
  [JsonKind.Number]: 'text-sp-warn',
  [JsonKind.Literal]: 'text-sp-bool',
};

function valueClass(): string {
  const raw = leaf.value.raw;
  if (kind.value === JsonKind.Literal && raw === 'null') return 'text-sp-err';
  return VALUE_CLASS[kind.value] ?? 'text-sp-body';
}

function preview(s: string): string {
  return s.length > 24 ? `${s.slice(0, 24)}…` : s;
}

async function copySnippet(text: string, label: string): Promise<void> {
  const ok = await copyText(text);
  flashToast(ok ? label : '复制失败');
}

function copyKey(): void {
  if (label.value !== undefined) void copySnippet(label.value, `已复制属性名 ${preview(label.value)}`);
}

/** 叶子值原文:字符串去引号,含转义时 JSON.parse 还原 */
function leafText(): string {
  const raw = leaf.value.raw;
  if (!leaf.value.isStr) return raw;
  return raw.includes('\\') ? (JSON.parse(raw) as string) : raw.slice(1, -1);
}
function copyLeaf(): void {
  const t = leafText();
  void copySnippet(t, `已复制值 ${preview(t)}`);
}
/** 复制子树:索引里就是原文区间,直接切片,不用 stringify */
function copySubtree(): void {
  if (!isContainer.value) return;
  const json = props.ctx.text.slice(idx.value.starts[props.node], idx.value.ends[props.node]);
  void copySnippet(json, `已复制 JSON(${fmtBytes(json.length)})`);
}

/** 双击的第二连击不再翻转 */
function toggle(e: MouseEvent): void {
  if (e.detail > 1) return;
  const set = props.depth < 2 ? props.ctx.collapsed : props.ctx.expanded;
  if (set.has(props.node)) set.delete(props.node);
  else set.add(props.node);
}

function openLong(): void {
  if (leaf.value.isStr) longStr.value = leafText();
}
async function copyLong(): Promise<void> {
  if (longStr.value) await copySnippet(longStr.value, `已复制 ${fmtBytes(longStr.value.length)}`);
}
function downloadLong(): void {
  if (longStr.value) downloadText(`${label.value ?? 'value'}.txt`, longStr.value, 'text/plain');
}

/**
 * 外部定位入口(根实例调用):沿父链展开目标的所有祖先,再滚动到可见。
 * 目标在某个容器的第 BATCH 项之后时,把该容器设为全部显示。
 */
async function reveal(target: number): Promise<void> {
  const { idx: ix, expanded, collapsed, winFrom } = props.ctx;
  let child = target;
  for (let a = ix.parents[child]; a !== -1; a = ix.parents[a]) {
    // 目标在某个大容器里:把该容器的分页窗口挪到目标附近(前留 50 项作上下文)
    if (ix.ords[child] >= WINDOW) winFrom.set(a, Math.max(0, ix.ords[child] - 50));
    const shallow = ix.parents[a] === -1 || ix.parents[ix.parents[a]] === -1;
    if (shallow) collapsed.delete(a);
    else expanded.add(a);
    child = a;
  }
  await nextTick();
  // 手动居中到滚动容器:scrollIntoView(block:center) 在刚展开的子树上偶尔落在边缘
  const el = props.ctx.rootEl?.querySelector(`[data-node="${target}"]`) as HTMLElement | null;
  const scroller = el?.closest('.overflow-auto') as HTMLElement | null;
  if (el && scroller) scroller.scrollTop = el.offsetTop - scroller.clientHeight / 2;
}
defineExpose({ reveal });
</script>

<template>
  <div ref="rootEl" class="min-w-0">
    <!-- 容器节点:对象 / 数组 -->
    <div v-if="isContainer">
      <div
        :data-node="node"
        class="flex cursor-pointer items-center gap-1 rounded py-0.5 hover:bg-sp-hover"
        :class="isActive ? 'sp-on-soft bg-sp-accent-soft ring-1 ring-inset ring-sp-accent/40' : ''"
        title="双击复制子树 JSON"
        @click="toggle"
        @dblclick="copySubtree"
      >
        <svg
          class="h-3.5 w-3.5 shrink-0 text-sp-faint transition-transform"
          :class="isOpen ? 'rotate-90' : ''"
          viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
          @dblclick.stop
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
        <span
          v-if="label !== undefined"
          class="shrink-0 font-mono text-xs text-sp-info"
          title="双击复制属性名"
          @dblclick.stop="copyKey"
        >{{ label }}</span>
        <span class="font-mono text-xs text-sp-faint">{{ isArr ? '[' : '{' }}</span>
        <span class="font-mono text-[11px] text-sp-ghost">{{ total }} {{ isArr ? 'items' : 'keys' }}</span>
        <span class="font-mono text-xs text-sp-faint">{{ isArr ? ']' : '}' }}</span>
        <span
          v-if="hits > 0"
          class="ml-1 rounded-full bg-sp-warn/20 px-1.5 font-mono text-[10px] leading-4 text-sp-warn"
          :title="`子树内 ${hits} 处命中`"
        >{{ hits }}</span>
      </div>
      <div v-if="isOpen" class="ml-4 border-l border-sp-border pl-3">
        <button
          v-if="from > 0"
          class="my-0.5 font-mono text-[11px] text-sp-accent-fg hover:text-sp-accent-fg"
          title="显示前面一页"
          @click="page(-1)"
        >
          « 前 {{ prevCount }} 项(第 1 ~ {{ from }} 项)
        </button>
        <div v-for="c in children" :key="c" class="min-w-0">
          <JsonIndexTree :ctx="ctx" :node="c" :depth="depth + 1" />
        </div>
        <button
          v-if="nextCount > 0"
          class="my-0.5 font-mono text-[11px] text-sp-accent-fg hover:text-sp-accent-fg"
          title="显示后面一页"
          @click="page(1)"
        >
          后 {{ nextCount }} 项 »(第 {{ from + children.length + 1 }} ~ {{ total }} 项)
        </button>
      </div>
    </div>

    <!-- 叶子节点:原始值 -->
    <div
      v-else
      :data-node="node"
      class="flex min-w-0 items-baseline gap-1 rounded py-0.5 hover:bg-sp-hover"
      :class="isActive ? 'sp-on-soft bg-sp-accent-soft ring-1 ring-inset ring-sp-accent/40' : ''"
      title="双击复制值"
      @dblclick="copyLeaf"
    >
      <span
        v-if="label !== undefined"
        class="shrink-0 font-mono text-xs text-sp-info"
        title="双击复制属性名"
        @dblclick.stop="copyKey"
      >{{ label }}:</span>
      <span class="min-w-0 break-all font-mono text-xs" :class="valueClass()"><template v-for="(sg, j) in leaf.segs" :key="j"><mark v-if="sg.k >= 0" :class="sg.k === ctx.activeHit ? 'rounded-[2px] bg-sp-accent-solid text-sp-on-accent' : 'rounded-[2px] bg-sp-warn/35 text-sp-fg'">{{ sg.t }}</mark><template v-else>{{ sg.t }}</template></template></span>
      <button
        v-if="leaf.overflow"
        class="shrink-0 text-[11px] whitespace-nowrap text-sp-accent-fg hover:underline"
        title="展开全部"
        @click="openLong"
        @dblclick.stop
      >
        展开全部({{ fmtBytes(leaf.raw.length - 2) }})
      </button>
    </div>

    <!-- 超长字符串弹层(仅根实例渲染) -->
    <div
      v-if="depth === 0 && longStr"
      class="fixed inset-0 z-[2147483647] flex items-center justify-center bg-sp-mask p-8"
      @click.self="longStr = null"
    >
      <div class="flex max-h-[80vh] w-full max-w-3xl flex-col rounded-xl bg-sp-elev shadow-2xl shadow-black/60 ring-1 ring-sp-border">
        <div class="flex items-center justify-between border-b border-sp-border px-4 py-2.5">
          <span class="font-mono text-xs font-semibold text-sp-fg">{{ label ?? 'value' }} · 完整内容 {{ fmtBytes(longStr.length) }}</span>
          <div class="flex items-center gap-2">
            <button class="rounded-md px-2.5 py-1 text-xs text-sp-body hover:bg-sp-hover" @click="copyLong">复制</button>
            <button class="rounded-md px-2.5 py-1 text-xs text-sp-body hover:bg-sp-hover" @click="downloadLong">下载</button>
            <button class="rounded-md px-2.5 py-1 text-xs text-sp-muted hover:bg-sp-hover" @click="longStr = null">关闭</button>
          </div>
        </div>
        <pre class="sp-scroll flex-1 overflow-auto p-4 font-mono text-xs break-all whitespace-pre-wrap text-sp-body">{{ longStr }}</pre>
      </div>
    </div>

    <!-- 复制结果提示(仅根实例) -->
    <div
      v-if="depth === 0 && toast"
      class="pointer-events-none fixed bottom-8 left-1/2 z-[2147483647] -translate-x-1/2 rounded-lg bg-sp-input px-3 py-1.5 font-mono text-xs text-sp-fg shadow-lg shadow-black/40 ring-1 ring-sp-border"
    >
      {{ toast }}
    </div>
  </div>
</template>
