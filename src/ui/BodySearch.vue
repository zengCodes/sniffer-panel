<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue';
import type { BodySearchState } from './bodySearch';

defineOptions({ name: 'BodySearch' });

/**
 * 响应体搜索条:JSON / Raw 两个 Tab 共用,状态由 useBodySearch 持有。
 * Enter / Shift+Enter 下一个 / 上一个,Esc 只关搜索条不关面板(事件截停在这里)。
 */
const props = defineProps<{
  s: BodySearchState;
  total: number;
  /** 是否已构建 JSON 偏移索引(决定"键 / 值"范围可选) */
  canScope: boolean;
}>();
const emit = defineEmits<{ run: []; next: []; prev: []; close: [] }>();

const input = ref<HTMLInputElement | null>(null);

const ON = 'bg-sp-accent-soft text-sp-accent-fg';
const OFF = 'text-sp-muted hover:bg-sp-hover hover:text-sp-fg';
const TOGGLE =
  'h-7 rounded-md px-1.5 font-mono text-[11px] whitespace-nowrap transition-colors select-none';

async function focusInput(): Promise<void> {
  await nextTick();
  input.value?.focus();
  input.value?.select();
}

watch(
  () => props.s.open,
  (v) => {
    if (v) void focusInput();
  },
  { immediate: true },
);

function onKey(e: KeyboardEvent): void {
  if (e.key === 'Enter') {
    e.preventDefault();
    if (e.shiftKey) emit('prev');
    else emit('next');
  } else if (e.key === 'Escape') {
    e.stopPropagation();
    emit('close');
  }
}

const counter = computed(() => {
  if (props.s.scanning) return `${Math.round(props.s.progress * 100)}%`;
  if (props.total) return `${props.s.active + 1} / ${props.total}`;
  return props.s.query ? '无结果' : '0 / 0';
});
</script>

<template>
  <div class="flex shrink-0 items-center gap-1 border-b border-sp-border bg-sp-elev px-3 py-1.5">
    <svg class="h-3.5 w-3.5 shrink-0 text-sp-faint" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
    <input
      ref="input"
      v-model="s.query"
      spellcheck="false"
      placeholder="搜索响应体"
      title="搜索响应体(Ctrl+F 唤起,Enter 下一个)"
      class="h-7 min-w-16 flex-1 truncate rounded-md bg-sp-input px-2 font-mono text-xs text-sp-fg outline-none ring-sp-border placeholder:text-sp-faint focus:ring-1"
      @keydown="onKey"
    />
    <button :class="[TOGGLE, s.ignoreCase ? ON : OFF]" title="区分大小写" @click="s.ignoreCase = !s.ignoreCase">Aa</button>
    <button :class="[TOGGLE, s.regex ? ON : OFF]" title="正则表达式" @click="s.regex = !s.regex">.*</button>
    <button :class="[TOGGLE, s.word ? ON : OFF]" title="全词匹配" @click="s.word = !s.word">全词</button>
    <select
      v-model="s.scope"
      :disabled="!canScope"
      class="h-7 rounded-md bg-sp-input px-1 font-mono text-[11px] text-sp-body outline-none disabled:cursor-not-allowed disabled:opacity-40"
      :title="canScope ? '搜索范围(基于 JSON 偏移索引)' : '需先构建 JSON 索引树'"
    >
      <option value="all">全部</option>
      <option value="key">仅键</option>
      <option value="value">仅值</option>
    </select>

    <span class="w-[5.5rem] shrink-0 text-center font-mono text-[11px]" :class="s.scanning ? 'text-sp-muted' : total ? 'text-sp-fg' : 'text-sp-faint'">
      {{ counter }}
    </span>
    <button
      v-if="total"
      :class="[TOGGLE, s.showList ? ON : OFF]"
      title="结果列表(JSONPath + 上下文)"
      @click="s.showList = !s.showList"
    >列表</button>
    <button
      title="上一个(Shift+Enter)"
      class="flex h-7 w-7 items-center justify-center rounded-md text-sp-muted transition-colors hover:bg-sp-hover hover:text-sp-fg disabled:cursor-not-allowed disabled:opacity-40"
      :disabled="!total"
      @click="emit('prev')"
    >
      <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m18 15-6-6-6 6" /></svg>
    </button>
    <button
      title="下一个(Enter)"
      class="flex h-7 w-7 items-center justify-center rounded-md text-sp-muted transition-colors hover:bg-sp-hover hover:text-sp-fg disabled:cursor-not-allowed disabled:opacity-40"
      :disabled="!total"
      @click="emit('next')"
    >
      <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></svg>
    </button>

    <span v-if="s.reachedMax" class="shrink-0 font-mono text-[11px] text-sp-warn" title="命中数达到上限,请细化关键词">已截断</span>
    <span v-else-if="s.error" class="max-w-40 truncate font-mono text-[11px] text-sp-err" :title="s.error">{{ s.error }}</span>
    <span v-else-if="!s.scanning && total && s.elapsedMs" class="shrink-0 font-mono text-[11px] text-sp-faint" title="扫描耗时">{{ s.elapsedMs }}ms</span>

    <button
      title="关闭搜索(Esc)"
      class="flex h-7 w-7 items-center justify-center rounded-md text-sp-muted transition-colors hover:bg-sp-hover hover:text-sp-fg"
      @click="emit('close')"
    >
      <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
    </button>
  </div>
</template>
