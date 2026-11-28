<script lang="ts">
import { ref } from 'vue';

/** 模块级共享:所有递归实例复用同一个复制提示(仅根实例渲染) */
const toast = ref('');
let toastTimer: ReturnType<typeof setTimeout> | undefined;

function flashToast(text: string): void {
  toast.value = text;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (toast.value = ''), 1200);
}
</script>

<script setup lang="ts">
import { computed } from 'vue';
import { copyText, downloadText, fmtBytes } from './utils';

defineOptions({ name: 'JsonTree' });

const props = defineProps<{
  /** 字段名(根节点无) */
  name?: string;
  value: unknown;
  /** 递归深度,前两层默认展开 */
  depth: number;
}>();

/** 单个容器节点最多渲染的子项,超出分批 */
const BATCH = 300;
/** 超过该长度的字符串截断展示,点击弹层查看完整内容 */
const STR_LIMIT = 500;

const expanded = ref(props.depth < 2);
const showAll = ref(false);
const longStr = ref<string | null>(null);

const isCollapsible = computed(() => {
  const v = props.value;
  return v !== null && typeof v === 'object';
});
const isArr = computed(() => Array.isArray(props.value));
const count = computed(() => {
  if (!isCollapsible.value) return 0;
  return isArr.value
    ? (props.value as unknown[]).length
    : Object.keys(props.value as object).length;
});
const entries = computed<[string, unknown][]>(() => {
  if (!isCollapsible.value || !expanded.value) return [];
  const v = props.value;
  const list: [string, unknown][] = isArr.value
    ? (v as unknown[]).map((x, i) => [String(i), x])
    : Object.entries(v as object);
  return showAll.value ? list : list.slice(0, BATCH);
});
const restCount = computed(() => Math.max(0, count.value - entries.value.length));

function typeOf(v: unknown): 'string' | 'number' | 'boolean' | 'other' {
  const t = typeof v;
  if (t === 'string') return 'string';
  if (t === 'number') return 'number';
  if (t === 'boolean') return 'boolean';
  return 'other';
}

const isStr = computed(() => typeOf(props.value) === 'string');
const strOverflow = computed(() => isStr.value && (props.value as string).length > STR_LIMIT);
const truncStr = computed(() =>
  strOverflow.value ? (props.value as string).slice(0, STR_LIMIT) : props.value as string,
);

async function copyLong(): Promise<void> {
  if (longStr.value) await copyText(longStr.value);
}
function downloadLong(): void {
  if (longStr.value) {
    downloadText(`${props.name || 'value'}.txt`, longStr.value, 'text/plain');
  }
}

/** 提示文本里值太长时截断展示 */
function preview(s: string): string {
  return s.length > 24 ? `${s.slice(0, 24)}…` : s;
}

/** 双击复制通用入口:写剪贴板并短暂提示结果 */
async function copySnippet(text: string, label: string): Promise<void> {
  const ok = await copyText(text);
  flashToast(ok ? label : '复制失败');
}

function copyKey(k: string): void {
  void copySnippet(k, `已复制属性名 ${preview(k)}`);
}

/** 叶子值原文:字符串不带引号,且取完整值(展示层可能已截断) */
function copyLeafValue(): void {
  const v = props.value;
  const text = typeof v === 'string' ? v : String(v);
  void copySnippet(text, `已复制值 ${preview(text)}`);
}

/** 复制当前子树的格式化 JSON */
function copySubtree(): void {
  let json: string;
  try {
    json = JSON.stringify(props.value, null, 2);
  } catch {
    flashToast('复制失败:不可序列化');
    return;
  }
  void copySnippet(json, `已复制 JSON(${fmtBytes(json.length)})`);
}

/** 双击的第二连击不再翻转,避免双击复制属性时节点闪烁收起 */
function toggle(e: MouseEvent): void {
  if (e.detail > 1) return;
  expanded.value = !expanded.value;
}
</script>

<template>
  <!-- 容器节点:对象 / 数组 -->
  <div v-if="isCollapsible">
    <div
      class="flex cursor-pointer items-center gap-1 rounded py-0.5 hover:bg-white/5"
      title="双击复制子树 JSON"
      @click="toggle"
      @dblclick="copySubtree"
    >
      <svg
        class="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform"
        :class="expanded ? 'rotate-90' : ''"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        @dblclick.stop
      >
        <path d="m9 18 6-6-6-6" />
      </svg>
      <span
        v-if="name !== undefined"
        class="font-mono text-xs text-sky-300"
        title="双击复制属性名"
        @dblclick.stop="copyKey(name)"
      >{{ name }}</span>
      <span class="font-mono text-xs text-zinc-500">{{ isArr ? '[' : '{' }}</span>
      <span class="font-mono text-[11px] text-zinc-600">{{ isArr ? `${count} items` : `${count} keys` }}</span>
      <span class="font-mono text-xs text-zinc-500">{{ isArr ? ']' : '}' }}</span>
    </div>

    <div v-if="expanded" class="ml-4 border-l border-white/10 pl-3">
      <div v-for="[k, v] in entries" :key="k" class="min-w-0">
        <JsonTree :name="k" :value="v" :depth="depth + 1" />
      </div>
      <button
        v-if="restCount > 0"
        class="my-0.5 font-mono text-[11px] text-blue-400 hover:text-blue-300"
        @click="showAll = true"
      >
        显示剩余 {{ restCount }} 项…
      </button>
    </div>
  </div>

  <!-- 叶子节点:原始值 -->
  <div
    v-else
    class="flex min-w-0 items-baseline gap-1 rounded py-0.5 hover:bg-white/5"
    title="双击复制值"
    @dblclick="copyLeafValue"
  >
    <span
      v-if="name !== undefined"
      class="shrink-0 font-mono text-xs text-sky-300"
      title="双击复制属性名"
      @dblclick.stop="copyKey(name)"
    >{{ name }}:</span>

    <template v-if="isStr">
      <span class="min-w-0 break-all font-mono text-xs text-emerald-400">"{{ truncStr }}"</span>
      <button
        v-if="strOverflow"
        class="shrink-0 text-[11px] whitespace-nowrap text-blue-400 hover:underline"
        @click="longStr = props.value as string"
        @dblclick.stop
      >
        展开全部({{ fmtBytes((props.value as string).length) }})
      </button>
    </template>
    <span v-else-if="typeOf(props.value) === 'number'" class="font-mono text-xs text-amber-300">{{ props.value }}</span>
    <span v-else-if="typeOf(props.value) === 'boolean'" class="font-mono text-xs text-violet-400">{{ props.value }}</span>
    <span v-else class="font-mono text-xs text-rose-400">{{ props.value === null ? 'null' : String(props.value) }}</span>
  </div>

  <!-- 超长字符串弹层 -->
  <div
    v-if="longStr"
    class="fixed inset-0 z-[2147483647] flex items-center justify-center bg-black/70 p-8"
    @click.self="longStr = null"
  >
    <div class="flex max-h-[80vh] w-full max-w-3xl flex-col rounded-xl bg-zinc-900 shadow-2xl shadow-black/60 ring-1 ring-white/10">
      <div class="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <span class="font-mono text-xs font-semibold text-zinc-200">
          {{ name ?? 'value' }} · 完整内容 {{ fmtBytes(longStr.length) }}
        </span>
        <div class="flex items-center gap-2">
          <button class="rounded-md px-2.5 py-1 text-xs text-zinc-300 hover:bg-white/10" @click="copyLong">复制</button>
          <button class="rounded-md px-2.5 py-1 text-xs text-zinc-300 hover:bg-white/10" @click="downloadLong">下载</button>
          <button class="rounded-md px-2.5 py-1 text-xs text-zinc-400 hover:bg-white/10" @click="longStr = null">关闭</button>
        </div>
      </div>
      <pre class="sp-scroll flex-1 overflow-auto p-4 font-mono text-xs break-all whitespace-pre-wrap text-zinc-300">{{ longStr }}</pre>
    </div>
  </div>

  <!-- 双击复制结果提示(仅根实例渲染,所有实例共享状态) -->
  <div
    v-if="depth === 0 && toast"
    class="pointer-events-none fixed bottom-8 left-1/2 z-[2147483647] -translate-x-1/2 rounded-lg bg-zinc-800 px-3 py-1.5 font-mono text-xs text-zinc-100 shadow-lg shadow-black/40 ring-1 ring-white/10"
  >
    {{ toast }}
  </div>
</template>
