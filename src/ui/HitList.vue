<script setup lang="ts">
import { computed } from 'vue';
import { type JsonIndex, nodeAt, pathOf } from './jsonIndex';

defineOptions({ name: 'HitList' });

/**
 * 搜索结果列表:每条显示所在节点的 JSONPath + 前后 30 字符上下文。
 * 只对前 LIMIT 条计算路径(沿父链拼字符串有成本),点击选中,"树"按钮切到 JSON 树并定位。
 */
const props = defineProps<{
  idx: JsonIndex;
  text: string;
  hits: number[];
  lens: number[];
  active: number;
}>();
const emit = defineEmits<{ select: [i: number]; locate: [i: number] }>();

const LIMIT = 200;

interface Item {
  i: number;
  path: string;
  pre: string;
  hit: string;
  post: string;
}

const items = computed<Item[]>(() => {
  const out: Item[] = [];
  const n = Math.min(props.hits.length, LIMIT);
  for (let i = 0; i < n; i++) {
    const off = props.hits[i];
    const len = props.lens[i] ?? 0;
    const node = nodeAt(props.idx, off);
    out.push({
      i,
      path: node === -1 ? '$' : pathOf(props.idx, props.text, node),
      pre: props.text.slice(Math.max(0, off - 30), off),
      hit: props.text.slice(off, off + Math.min(len, 120)),
      post: props.text.slice(off + len, off + len + 30),
    });
  }
  return out;
});
</script>

<template>
  <div class="sp-scroll max-h-48 shrink-0 overflow-auto border-b border-sp-border bg-sp-bg">
    <div
      v-for="it in items"
      :key="it.i"
      class="flex cursor-pointer items-center gap-2 px-3 py-0.5 font-mono text-[11px] hover:bg-sp-hover"
      :class="it.i === active ? 'sp-on-soft bg-sp-accent-soft' : ''"
      :title="it.path"
      @click="emit('select', it.i)"
    >
      <span class="w-8 shrink-0 text-right text-sp-ghost">{{ it.i + 1 }}</span>
      <span class="max-w-[40%] shrink-0 truncate text-sp-info">{{ it.path }}</span>
      <span class="min-w-0 flex-1 truncate text-sp-faint"><span>{{ it.pre }}</span><span class="rounded-[2px] bg-sp-warn/35 text-sp-fg">{{ it.hit }}</span><span>{{ it.hit.length >= 120 ? '…' : it.post }}</span></span>
      <button
        class="shrink-0 rounded px-1 text-sp-muted hover:bg-sp-hover hover:text-sp-fg"
        title="在 JSON 树中定位"
        @click.stop="emit('locate', it.i)"
      >树</button>
    </div>
    <div v-if="hits.length > LIMIT" class="px-3 py-1 text-[11px] text-sp-faint">仅列出前 {{ LIMIT }} 条,共 {{ hits.length }} 处;用 Enter / ↑↓ 逐个跳转</div>
  </div>
</template>
