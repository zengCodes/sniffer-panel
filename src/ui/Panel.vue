<script setup lang="ts">
import { computed } from 'vue';
import { store, clearAll, getOversizedBody } from '../store/records';
import { settings } from '../store/settings';
import { db } from '../capture/db';
import { maskRecordHeaders } from '../capture/sensitive';
import { downloadText } from './utils';
// 面板内嵌 LOGO(64px,构建时内联为 data URL,不依赖外链)
import logoUrl from '../assets/logo-64.png';
import RecordList from './RecordList.vue';
import RecordDetail from './RecordDetail.vue';

/**
 * 面板主体(标题栏 + 列表 + 详情),两种宿主共用:
 * - 页面内抽屉(popout=false):贴右侧滑入的固定宽度抽屉;
 * - 独立窗口(popout=true):由 popout.ts 渲染到 window.open 出来的窗口里,铺满整个窗口。
 * 状态(records / settings)是模块级单例,两种宿主天然实时同步。
 */
const props = defineProps<{ popout?: boolean }>();
const emit = defineEmits<{
  /** 请求把面板弹出到独立窗口(仅页面内抽屉会发) */
  popout: [];
  /** 请求把独立窗口收回到页面内抽屉 */
  dock: [];
  /** 请求关闭(独立窗口宿主下由 popout.ts 关闭窗口) */
  close: [];
}>();

/** 状态码区间筛选:err 表示未收到响应(网络层失败) */
function matchStatus(status: number, f: string): boolean {
  switch (f) {
    case '2xx': return status >= 200 && status < 300;
    case '3xx': return status >= 300 && status < 400;
    case '4xx': return status >= 400 && status < 500;
    case '5xx': return status >= 500;
    case 'err': return !status;
    default: return true;
  }
}

const filtered = computed(() => {
  const q = store.filter.trim().toLowerCase();
  const mf = store.methodFilter;
  const sf = store.statusFilter;
  return store.records.filter(
    (r) => {
      if (mf && r.method !== mf) return false;
      if (sf && !matchStatus(r.status, sf)) return false;
      if (!q) return true;
      return (
        r.url.toLowerCase().includes(q) ||
        r.method.toLowerCase().includes(q) ||
        String(r.status).includes(q)
      );
    },
  );
});

/** 方法下拉只列当前记录里出现过的,避免空选项 */
const methodOptions = computed(() =>
  [...new Set(store.records.map((r) => r.method))].sort(),
);

function onClose(): void {
  if (props.popout) emit('close');
  else store.open = false;
}

/** 导出上限:防止全量导出把标签页内存撑爆,只导出最近的记录 */
const EXPORT_MAX = 500;

async function exportAll(): Promise<void> {
  let records = (settings.persist ? await db.all() : null) ?? store.records;
  const truncated = records.length > EXPORT_MAX;
  if (truncated) records = records.slice(-EXPORT_MAX);
  downloadText(
    `sniffer-records-${Date.now()}.json`,
    JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        count: records.length,
        truncated,
        // 敏感请求头(Authorization/Cookie/Token 等)在导出中始终掩码
        sensitiveHeadersMasked: true,
        records: records.map((r) => ({
          ...maskRecordHeaders(r),
          body: r.body || getOversizedBody(r.id) || '',
        })),
      },
      null,
      2,
    ),
  );
}

async function clearRecords(): Promise<void> {
  clearAll();
  await db.clear();
}
</script>

<template>
  <div
    class="sp-root flex flex-col bg-zinc-950 font-sans text-zinc-200"
    :class="
      popout
        ? 'h-full w-full'
        : 'fixed inset-y-0 right-0 z-[2147483647] w-[840px] max-w-[96vw] shadow-2xl shadow-black/60 ring-1 ring-white/10'
    "
  >
    <header class="flex h-12 shrink-0 items-center gap-2 border-b border-white/10 bg-zinc-900/60 px-4">
      <div class="flex shrink-0 items-center gap-2">
        <img :src="logoUrl" alt="" class="h-[18px] w-[18px] shrink-0" draggable="false" />
        <span class="text-sm font-semibold text-zinc-100">接口抓包</span>
        <span class="text-xs font-normal text-zinc-500">{{ filtered.length }} 条</span>
      </div>

      <div
        class="ml-2 flex h-8 min-w-0 max-w-md flex-1 items-center gap-2 rounded-md bg-zinc-800/80 pr-3 pl-2.5 ring-1 ring-white/10 transition-colors focus-within:ring-blue-500/60"
      >
        <svg
          class="h-3.5 w-3.5 shrink-0 text-zinc-500"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          v-model="store.filter"
          placeholder="过滤 URL / 方法 / 状态码…"
          class="min-w-0 flex-1 bg-transparent text-xs text-zinc-200 outline-none placeholder:text-zinc-500"
        />
      </div>

      <select
        v-model="store.methodFilter"
        title="按请求方法筛选"
        class="h-7 shrink-0 cursor-pointer rounded-md bg-zinc-800/80 text-xs text-zinc-300 ring-1 ring-white/10 outline-none focus:ring-blue-500/60"
        :class="store.methodFilter ? 'text-blue-300 ring-blue-500/60' : ''"
      >
        <option value="">全部方法</option>
        <option v-for="m in methodOptions" :key="m" :value="m">{{ m }}</option>
      </select>
      <select
        v-model="store.statusFilter"
        title="按状态码筛选"
        class="h-7 shrink-0 cursor-pointer rounded-md bg-zinc-800/80 text-xs text-zinc-300 ring-1 ring-white/10 outline-none focus:ring-blue-500/60"
        :class="store.statusFilter ? 'text-blue-300 ring-blue-500/60' : ''"
      >
        <option value="">全部状态</option>
        <option value="2xx">2xx 成功</option>
        <option value="3xx">3xx 重定向</option>
        <option value="4xx">4xx 客户端错误</option>
        <option value="5xx">5xx 服务端错误</option>
        <option value="err">失败(无响应)</option>
      </select>

      <!-- 捕获开关:关闭后不再记录新请求 -->
      <button
        :title="settings.capture ? '捕获已开启,点击暂停记录新请求' : '捕获已暂停,点击恢复记录'"
        class="flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2 text-xs ring-1 transition-colors"
        :class="settings.capture ? 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/40' : 'bg-zinc-800/80 text-zinc-500 ring-white/10'"
        @click="settings.capture = !settings.capture"
      >
        <span class="h-1.5 w-1.5 rounded-full" :class="settings.capture ? 'bg-emerald-400' : 'bg-zinc-500'"></span>
        捕获
      </button>
      <!-- 持久化开关:默认关闭,开启时响应体明文写入本源 IndexedDB -->
      <button
        :title="settings.persist ? '持久化已开启:响应体明文写入本源 IndexedDB(页面脚本可读),点击关闭' : '持久化已关闭(推荐);开启后响应体明文写入本源 IndexedDB,供跨会话查看/导出'"
        class="flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2 text-xs ring-1 transition-colors"
        :class="settings.persist ? 'bg-amber-500/15 text-amber-300 ring-amber-500/40' : 'bg-zinc-800/80 text-zinc-500 ring-white/10'"
        @click="settings.persist = !settings.persist"
      >
        <span class="h-1.5 w-1.5 rounded-full" :class="settings.persist ? 'bg-amber-400' : 'bg-zinc-500'"></span>
        持久化
      </button>

      <div class="ml-auto flex shrink-0 items-center gap-1">
        <!-- 弹出 / 收回:面板在"页面内抽屉"与"独立窗口"之间切换 -->
        <button
          v-if="popout"
          title="收回页面内显示"
          class="flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-white/10 hover:text-zinc-100"
          @click="emit('dock')"
        >
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect width="18" height="18" x="3" y="3" rx="2" />
            <path d="M15 3v18" />
          </svg>
        </button>
        <button
          v-else
          title="弹出为独立窗口:可拖到其他屏幕,与页面实时同步"
          class="flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-white/10 hover:text-zinc-100"
          @click="emit('popout')"
        >
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M15 3h6v6" />
            <path d="M10 14 21 3" />
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
          </svg>
        </button>
        <button
          title="导出全部记录(JSON)"
          :disabled="!store.records.length"
          class="flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-white/10 hover:text-zinc-100 disabled:opacity-30 disabled:hover:bg-transparent"
          @click="exportAll"
        >
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" x2="12" y1="15" y2="3" />
          </svg>
        </button>
        <button
          title="清空记录"
          :disabled="!store.records.length"
          class="flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-white/10 hover:text-zinc-100 disabled:opacity-30 disabled:hover:bg-transparent"
          @click="clearRecords"
        >
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M3 6h18" />
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
            <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
          </svg>
        </button>
        <button
          :title="popout ? '关闭窗口(Esc)' : '关闭(Esc)'"
          class="flex h-8 w-8 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-white/10 hover:text-zinc-100"
          @click="onClose"
        >
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </button>
      </div>
    </header>

    <!-- 持久化警示条:开启期间常驻 -->
    <div
      v-if="settings.persist"
      class="flex h-8 shrink-0 items-center gap-2 border-b border-amber-500/20 bg-amber-500/10 px-4 text-[11px] text-amber-300"
    >
      <svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </svg>
      持久化已开启:响应体会明文写入本源 IndexedDB,本页面脚本可读取;敏感请求头已掩码落库,仅建议在可信环境使用。
    </div>

    <div class="flex min-h-0 flex-1">
      <RecordList :records="filtered" :total="store.records.length" class="w-[320px] shrink-0 border-r border-white/10" />
      <!-- RecordDetail 是 v-if/v-else 多根组件,class 无法透传,宽度由这层包装提供 -->
      <div class="min-w-0 flex-1">
        <RecordDetail />
      </div>
    </div>
  </div>
</template>
