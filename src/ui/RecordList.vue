<script setup lang="ts">
import { store, selectRecord } from '../store/records';
import type { CapturedRecord } from '../types';
import { fmtBytes, fmtDuration, relTime, methodClass, statusClass, shortUrl } from './utils';

defineProps<{ records: CapturedRecord[]; total?: number }>();
</script>

<template>
  <div class="flex h-full min-h-0 flex-col">
    <div class="sp-scroll flex-1 overflow-y-auto">
      <div
        v-for="r in records"
        :key="r.id"
        class="cursor-pointer border-l-2 px-3 py-2 transition-colors"
        :class="
          r.id === store.selectedId
            ? 'border-blue-500 bg-blue-500/10'
            : 'border-transparent hover:bg-white/5'
        "
        @click="selectRecord(r.id)"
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
            class="rounded bg-violet-500/15 px-1.5 py-0.5 text-[10px] text-violet-400"
          >流</span>
          <span v-if="r.oversized" class="rounded bg-orange-500/15 px-1.5 py-0.5 text-[10px] text-orange-400">大</span>
          <span class="ml-auto font-mono text-[10px] text-zinc-500">{{ fmtBytes(r.size) }}</span>
        </div>
        <div class="mt-1 truncate font-mono text-xs text-zinc-300" :title="r.url">{{ shortUrl(r.url) }}</div>
        <div class="mt-0.5 font-mono text-[10px] text-zinc-600">{{ fmtDuration(r.duration) }} · {{ relTime(r.ts) }}</div>
      </div>

      <div v-if="!records.length" class="flex h-48 flex-col items-center justify-center gap-2 px-6 text-center">
        <svg class="h-8 w-8 text-zinc-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
        <p class="text-xs text-zinc-500">{{ total ? '无匹配记录' : '暂无捕获记录' }}</p>
        <p class="text-[10px] text-zinc-700">
          {{ total ? '试试放宽关键词,或把方法 / 状态筛选切回“全部”' : '页面发出的 fetch / XHR 请求会自动出现在这里' }}
        </p>
      </div>
    </div>
  </div>
</template>
