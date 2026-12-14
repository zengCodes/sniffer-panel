<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue';
import { store, clearAll, getBody, selectRecord } from '../store/records';
import { DEFAULT_PANEL_WIDTH, settings, themeAttrs } from '../store/settings';
import { db } from '../capture/db';
import { maskRecordHeaders } from '../capture/sensitive';
import { downloadText } from './utils';
import { useGlobalSearch } from './globalSearch';
// 面板内嵌 LOGO(64px,构建时内联为 data URL,不依赖外链)
import logoUrl from '../assets/logo-64.png';
import RecordList from './RecordList.vue';
import RecordDetail from './RecordDetail.vue';
import ThemeMenu from './ThemeMenu.vue';
import { requestBodySearch } from './bodySearch';
import { lockPageScroll, unlockPageScroll } from './scrollLock';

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

/**
 * 页面内抽屉打开期间锁住宿主页面滚动:全局滚动条不再露在面板边缘,面板内滚动也不会带动整页。
 * 独立窗口有自己的文档(popout.ts 已设 overflow:hidden),不碰宿主页面。
 */
const locksPageScroll = !props.popout;
onMounted(() => {
  if (locksPageScroll) lockPageScroll();
  window.addEventListener('resize', onWinResize);
});
onBeforeUnmount(() => {
  if (locksPageScroll) unlockPageScroll();
  window.removeEventListener('resize', onWinResize);
});

/**
 * 抽屉最小宽度:顶栏(搜索 / 方法 / 状态 / 开关 / 按钮)与「列表 + 详情」两栏在这个宽度下才都不至于挤爆。
 * 更宽的内容(如 MVT 三栏)靠拖拽或双击全宽解决。
 */
const MIN_PANEL_WIDTH = 560;
/** 视口宽度(响应窗口缩放,用来夹取抽屉上限 96vw) */
const vw = ref(window.innerWidth);
function onWinResize(): void {
  vw.value = window.innerWidth;
}
const maxPanelWidth = computed(() => Math.round(vw.value * 0.96));

/** 拖动过程中的实时宽度(只在松手时落盘,避免 pointermove 每次写 localStorage) */
const dragWidth = ref<number | null>(null);
const resizing = ref(false);
const panelWidth = computed(() => {
  const w = dragWidth.value ?? settings.panelWidth;
  return Math.min(Math.max(w, MIN_PANEL_WIDTH), maxPanelWidth.value);
});

let dragStartX = 0;
let dragStartW = 0;
let dragPointer = -1;

/**
 * 左边缘拖拽调宽:抽屉贴右侧,所以「鼠标左移 = 变宽」。
 * 用 pointer capture 接管事件,拖动时鼠标划出分隔条也不会丢;松手才写 settings(自动持久化)。
 */
function onResizeDown(e: PointerEvent): void {
  if (props.popout) return;
  e.preventDefault();
  resizing.value = true;
  dragStartX = e.clientX;
  dragStartW = panelWidth.value;
  dragPointer = e.pointerId;
  (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
}
function onResizeMove(e: PointerEvent): void {
  if (!resizing.value) return;
  dragWidth.value = Math.min(Math.max(dragStartW + (dragStartX - e.clientX), MIN_PANEL_WIDTH), maxPanelWidth.value);
}
function onResizeUp(e: PointerEvent): void {
  if (!resizing.value) return;
  resizing.value = false;
  if (dragWidth.value != null) settings.panelWidth = dragWidth.value;
  dragWidth.value = null;
  (e.currentTarget as HTMLElement).releasePointerCapture?.(dragPointer);
}
/** 双击分隔条:在默认宽度与接近全屏之间切换(最常用的一步到位) */
function onResizeDblClick(): void {
  const full = maxPanelWidth.value;
  settings.panelWidth = panelWidth.value >= full - 8 ? DEFAULT_PANEL_WIDTH : full;
}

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

/** 全文搜索状态(仅在 store.contentSearch 为 true 时实际扫描) */
const { state: globalState, hits: globalHits } = useGlobalSearch();

const scanPct = computed(() =>
  globalState.total ? Math.round((globalState.scanned / globalState.total) * 100) : 0,
);

const filtered = computed(() => {
  const mf = store.methodFilter;
  const sf = store.statusFilter;
  const base = store.records.filter((r) => {
    if (mf && r.method !== mf) return false;
    if (sf && !matchStatus(r.status, sf)) return false;
    return true;
  });

  // 全文模式:命中集合由 globalSearch 统一维护,URL 匹配不再单独处理
  if (store.contentSearch) {
    if (!store.filter.trim()) return base;
    // 扫描期间先展示全部,完成后再收敛到命中记录
    if (globalState.scanning) return base;
    return base.filter((r) => globalHits.value.has(r.id));
  }

  const q = store.filter.trim().toLowerCase();
  if (!q) return base;
  return base.filter(
    (r) =>
      r.url.toLowerCase().includes(q) ||
      r.method.toLowerCase().includes(q) ||
      String(r.status).includes(q),
  );
});

/** 点选记录:全文模式下把关键词带进详情搜索条,自动定位首处命中 */
function onSelectRecord(id: string): void {
  selectRecord(id);
  const q = store.filter.trim();
  if (store.contentSearch && q) requestBodySearch(q);
}

/** 方法下拉只列当前记录里出现过的,避免空选项 */

/** 面板内任意位置 Ctrl/Cmd+F 唤起响应体搜索(焦点在列表里也生效),并截停浏览器自带查找 */
function onKeydown(e: KeyboardEvent): void {
  if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'f') {
    e.preventDefault();
    requestBodySearch();
  }
}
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
        records: records.map((r) => {
          const copy = maskRecordHeaders(r);
          // 二进制原始内容不塞进全量导出(可能几十 MB 的 base64),需要时在详情页下载原始文件
          delete copy.bodyB64;
          return {
            ...copy,
            body: r.binary
              ? `(二进制响应,${r.size} 字节,导出不含原始内容;可在面板详情页下载)`
              : r.body || getBody(r.id) || '',
          };
        }),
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
    v-bind="themeAttrs"
    class="sp-root flex flex-col bg-sp-bg font-sans text-sp-fg outline-none"
    tabindex="-1"
    @keydown="onKeydown"
    :style="popout ? undefined : { width: `${panelWidth}px` }"
    :class="
      popout
        ? 'h-full w-full'
        : [
            'fixed inset-y-0 right-0 z-[2147483647] max-w-[96vw] shadow-2xl shadow-black/60 ring-1 ring-sp-border',
            /* 拖动中锁光标与文本选择:指针可能划出面板,别让页面里的文字被框选 */
            resizing ? 'cursor-col-resize select-none' : '',
          ]
    "
  >
    <!-- 左边缘拖拽调宽:抽屉贴右侧,向左拖即变宽;双击在默认/近全屏之间切换 -->
    <div
      v-if="!popout"
      class="absolute inset-y-0 left-0 z-20 w-1.5 cursor-col-resize touch-none transition-colors"
      :class="resizing ? 'bg-sp-accent' : 'hover:bg-sp-accent/50'"
      title="拖动调整面板宽度(双击切换全宽)"
      @pointerdown="onResizeDown"
      @pointermove="onResizeMove"
      @pointerup="onResizeUp"
      @pointercancel="onResizeUp"
      @dblclick="onResizeDblClick"
    />
    <!-- 顶栏在窄面板下允许折行:搜索框保底 150px,其余固定项换到第二行而不是被裁掉 -->
    <header class="flex min-h-12 shrink-0 flex-wrap items-center gap-x-2 gap-y-1.5 border-b border-sp-border bg-sp-elev/60 px-4 py-1.5">
      <div class="flex shrink-0 items-center gap-2">
        <img :src="logoUrl" alt="" class="h-[18px] w-[18px] shrink-0" draggable="false" />
        <span class="text-sm font-semibold text-sp-fg">接口抓包</span>
        <span class="text-xs font-normal text-sp-faint">{{ filtered.length }} 条</span>
      </div>

      <div
        class="flex h-8 min-w-[150px] max-w-md flex-1 items-center gap-2 rounded-md bg-sp-input/80 pr-3 pl-2.5 ring-1 ring-sp-border transition-colors focus-within:ring-sp-accent/60"
      >
        <svg
          class="h-3.5 w-3.5 shrink-0 text-sp-faint"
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
          :placeholder="
            store.contentSearch
              ? '搜索响应体 / 请求体 / URL / 头…'
              : '过滤 URL / 方法 / 状态码…'
          "
          class="min-w-0 flex-1 bg-transparent text-xs text-sp-fg outline-none placeholder:text-sp-faint"
        />
        <span
          v-if="store.contentSearch && store.filter.trim()"
          class="shrink-0 font-mono text-[10px] tabular-nums"
          :class="globalState.truncated ? 'text-sp-warn' : 'text-sp-faint'"
          :title="
            globalState.truncated
              ? '正文扫描超出预算,结果可能不完整'
              : globalState.scanning
                ? '正在扫描已捕获记录'
                : `命中 ${globalState.matched} 条记录`
          "
        >{{ globalState.scanning ? `${scanPct}%` : `${globalState.totalHits} 处` }}</span>
        <button
          :title="
            store.contentSearch
              ? '当前搜索响应体 / 请求体 / 头,点击只过滤 URL'
              : '当前只过滤 URL,点击搜索响应体 / 请求体 / 头'
          "
          class="h-6 shrink-0 cursor-pointer rounded px-1.5 text-[11px] transition-colors select-none"
          :class="
            store.contentSearch
              ? 'bg-sp-accent-soft text-sp-accent-fg'
              : 'text-sp-faint hover:bg-sp-hover hover:text-sp-fg'
          "
          @click="store.contentSearch = !store.contentSearch"
        >全文</button>
      </div>

      <select
        v-model="store.methodFilter"
        title="按请求方法筛选"
        class="h-7 shrink-0 cursor-pointer rounded-md bg-sp-input/80 text-xs text-sp-body ring-1 ring-sp-border outline-none focus:ring-sp-accent/60"
        :class="store.methodFilter ? 'text-sp-accent-fg ring-sp-accent/60' : ''"
      >
        <option value="">全部方法</option>
        <option v-for="m in methodOptions" :key="m" :value="m">{{ m }}</option>
      </select>
      <select
        v-model="store.statusFilter"
        title="按状态码筛选"
        class="h-7 shrink-0 cursor-pointer rounded-md bg-sp-input/80 text-xs text-sp-body ring-1 ring-sp-border outline-none focus:ring-sp-accent/60"
        :class="store.statusFilter ? 'text-sp-accent-fg ring-sp-accent/60' : ''"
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
        :class="settings.capture ? 'bg-sp-ok/15 text-sp-ok ring-sp-ok/40' : 'bg-sp-input/80 text-sp-faint ring-sp-border'"
        @click="settings.capture = !settings.capture"
      >
        <span class="h-1.5 w-1.5 rounded-full" :class="settings.capture ? 'bg-sp-ok' : 'bg-sp-faint'"></span>
        捕获
      </button>
      <!-- 持久化开关:默认关闭,开启时响应体明文写入本源 IndexedDB -->
      <button
        :title="settings.persist ? '持久化已开启:响应体明文写入本源 IndexedDB(页面脚本可读),点击关闭' : '持久化已关闭(推荐);开启后响应体明文写入本源 IndexedDB,供跨会话查看/导出'"
        class="flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-md px-2 text-xs ring-1 transition-colors"
        :class="settings.persist ? 'bg-sp-warn/15 text-sp-warn ring-sp-warn/40' : 'bg-sp-input/80 text-sp-faint ring-sp-border'"
        @click="settings.persist = !settings.persist"
      >
        <span class="h-1.5 w-1.5 rounded-full" :class="settings.persist ? 'bg-sp-warn' : 'bg-sp-faint'"></span>
        持久化
      </button>

      <div class="ml-auto flex shrink-0 items-center gap-1">
        <ThemeMenu />
        <!-- 弹出 / 收回:面板在"页面内抽屉"与"独立窗口"之间切换 -->
        <button
          v-if="popout"
          title="收回页面内显示"
          class="flex h-8 w-8 items-center justify-center rounded-md text-sp-muted transition-colors hover:bg-sp-hover hover:text-sp-fg"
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
          class="flex h-8 w-8 items-center justify-center rounded-md text-sp-muted transition-colors hover:bg-sp-hover hover:text-sp-fg"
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
          class="flex h-8 w-8 items-center justify-center rounded-md text-sp-muted transition-colors hover:bg-sp-hover hover:text-sp-fg disabled:opacity-30 disabled:hover:bg-transparent"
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
          class="flex h-8 w-8 items-center justify-center rounded-md text-sp-muted transition-colors hover:bg-sp-hover hover:text-sp-fg disabled:opacity-30 disabled:hover:bg-transparent"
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
          class="flex h-8 w-8 items-center justify-center rounded-md text-sp-muted transition-colors hover:bg-sp-hover hover:text-sp-fg"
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
      class="flex h-8 shrink-0 items-center gap-2 border-b border-sp-warn/20 bg-sp-warn/10 px-4 text-[11px] text-sp-warn"
    >
      <svg class="h-3.5 w-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
        <path d="M12 9v4" />
        <path d="M12 17h.01" />
      </svg>
      持久化已开启:响应体会明文写入本源 IndexedDB,本页面脚本可读取;敏感请求头已掩码落库,仅建议在可信环境使用。
    </div>

    <div class="flex min-h-0 flex-1">
      <RecordList
        :records="filtered"
        :total="store.records.length"
        :hits="globalHits"
        class="w-[clamp(220px,34%,320px)] shrink-0 border-r border-sp-border"
        @select="onSelectRecord"
      />
      <!-- RecordDetail 是 v-if/v-else 多根组件,class 无法透传,宽度由这层包装提供 -->
      <div class="min-w-0 flex-1">
        <RecordDetail />
      </div>
    </div>
  </div>
</template>
