<script setup lang="ts">
import { computed, markRaw, nextTick, ref, shallowRef, watch } from 'vue';
import { store, getBody, getBodyBytes, getRecord } from '../store/records';
import { settings } from '../store/settings';
import { db } from '../capture/db';
import { isSensitiveHeader, MASK } from '../capture/sensitive';
import { base64ToBytes, bytesToBase64 } from '../proto/bytes';
import type { HeaderPair } from '../types';
import BodySearch from './BodySearch.vue';
import RawView from './RawView.vue';
import HexView from './HexView.vue';
import ProtoView from './ProtoView.vue';
import HitList from './HitList.vue';
import JsonIndexTree, { type TreeCtx } from './JsonIndexTree.vue';
import { ScanAbortedError, useBodySearch } from './bodySearch';
import { type JsonIndex, JsonIndexError, makeScopeFilter, nodeAt } from './jsonIndex';
import { buildIndexAnywhere } from './workerClient';
import { copyText, downloadBytes, downloadText, fmtBytes, safeFileName } from './utils';

/**
 * 文本响应走 JSON 树 / Raw;二进制响应(protobuf 等)走 Protobuf 解析 / Hex。
 * 两类视图互斥,tab 列表按记录类型动态给出。
 */
type Tab = 'JSON' | 'Raw' | 'Headers' | 'Protobuf' | 'Hex';

const tab = ref<Tab>('JSON');
const fullBody = ref('');
/** 二进制响应体的原始字节(shallowRef:几 MB 的 TypedArray 不该进响应式代理) */
const fullBytes = shallowRef<Uint8Array | null>(null);
const loadingBody = ref(false);
const copied = ref(false);

const record = computed(() => {
  // 记录对象刻意不做深响应式(大对象不进 Proxy),原地更新靠 selectedVersion 通知;
  // 按 id 走非响应式索引取,列表批量刷新时详情不必跟着重渲染
  void store.selectedVersion;
  return getRecord(store.selectedId);
});

const isBinary = computed(() => !!record.value?.binary);

const tabs = computed<{ id: Tab; label: string }[]>(() =>
  isBinary.value
    ? [
        { id: 'Protobuf', label: 'Protobuf' },
        { id: 'Hex', label: 'Hex' },
        { id: 'Headers', label: 'Headers' },
      ]
    : [
        { id: 'JSON', label: 'JSON 树' },
        { id: 'Raw', label: 'Raw' },
        { id: 'Headers', label: 'Headers' },
      ],
);

const hasBody = computed(() => (isBinary.value ? !!fullBytes.value : !!fullBody.value));

const EMPTY_BYTES = new Uint8Array(0);
/** Hex 视图要求非空 Uint8Array;数据缺失时上层会先给提示,这里只做类型兜底 */
const hexBytes = computed(() => fullBytes.value ?? EMPTY_BYTES);

/**
 * JSON 视图走"偏移索引树":顺序扫一遍原文只记偏移(TypedArray),不 JSON.parse,
 * 内存约为文本的 1~1.5 倍而非 3~5 倍,几十 MB 的响应也能出树、出 JSONPath。
 * 2MB 以内选中即自动构建;更大的默认不构建(防选中就卡),按钮按需构建。
 */
const PARSE_LIMIT = 2 * 1024 * 1024;

// 索引里全是 TypedArray,不该被响应式代理(代理后的下标访问慢数倍),用 shallowRef + markRaw 保持原始引用
const idx = shallowRef<JsonIndex | null>(null);
const idxError = ref('');
/** 响应声明 / 内容嗅探为非 JSON */
const nonJson = ref(false);
const building = ref(false);
const buildProgress = ref(0);
const buildMs = ref(0);
const treeRef = ref<{ reveal: (target: number) => Promise<void> } | null>(null);
let buildCtl: AbortController | null = null;

/** 是否按 JSON 处理:content-type 声明 json,或内容以 { [ 开头(服务端漏标类型时按内容嗅探) */
function isJsonLike(ctype: string, body: string): boolean {
  if (ctype.toLowerCase().includes('json')) return true;
  const head = body.slice(0, 100).trimStart();
  return head.startsWith('{') || head.startsWith('[');
}

// 响应体搜索:不依赖 JSON 树,直接在全文上扫偏移量,Raw 视图按偏移量虚拟滚动定位
type ScopeFilter = (offset: number, length: number, scope: 'all' | 'key' | 'value') => boolean;
const scopeFilter = ref<ScopeFilter | null>(null);
const treeCtx = ref<TreeCtx | null>(null);
const search = useBodySearch(
  fullBody,
  () => record.value?.id,
  scopeFilter,
  computed(
    () =>
      (tab.value === 'JSON' || tab.value === 'Raw') &&
      !!record.value &&
      !!fullBody.value &&
      !loadingBody.value,
  ),
);

watch(
  () => record.value?.id,
  async (id) => {
    buildCtl?.abort();
    fullBody.value = '';
    fullBytes.value = null;
    resetIndex();
    if (id == null) return;
    const rec = record.value;
    // 二进制响应:原始字节单独存放(内存缓存 / IndexedDB 的 base64),不参与 JSON 树与全文搜索
    if (rec?.binary) {
      if (tab.value !== 'Protobuf' && tab.value !== 'Hex' && tab.value !== 'Headers') tab.value = 'Protobuf';
      let bytes = getBodyBytes(id);
      if (!bytes && settings.persist) {
        loadingBody.value = true;
        const saved = await db.get(id);
        loadingBody.value = false;
        const decoded = saved?.bodyB64 ? base64ToBytes(saved.bodyB64) : null;
        // 空数组同样视为不可用(历史数据里可能存过空 base64 或已 detach 的字节)
        bytes = decoded && decoded.byteLength > 0 ? decoded : null;
      }
      fullBytes.value = bytes;
      if (!bytes) {
        idxError.value =
          '该二进制响应体的原始字节不可用:可能已被页面转移(transfer)给 Worker、超出 32MB 缓存被淘汰,或未被持久化;重新请求一次即可查看';
      }
      return;
    }
    // 从二进制记录切回文本记录时,把 tab 拉回文本视图
    if (tab.value === 'Protobuf' || tab.value === 'Hex') tab.value = 'JSON';
    // 响应体统一存放在 store 的有界缓存里(列表记录只留摘要);持久化开启时可从 IndexedDB 兜底
    let body = getBody(id) ?? rec?.body ?? '';
    if (!body && settings.persist) {
      loadingBody.value = true;
      const r = await db.get(id);
      body = r?.body ?? '';
      loadingBody.value = false;
    }
    fullBody.value = body;
    if (!body && (rec?.size ?? 0) > 0) {
      idxError.value = '该响应体已不在内存缓存中(超出 32MB 预算被淘汰),且未持久化到 IndexedDB,无法读取详情;可开启持久化后重新请求';
      return;
    }
    // 非 JSON 响应(text/plain、text/html 等):不构建索引,提示后自动切到 Raw
    if (body && !isJsonLike(record.value?.contentType ?? '', body)) {
      const ct = record.value?.contentType || '';
      nonJson.value = true;
      idxError.value = ct ? `响应类型为 ${ct},非 JSON 数据` : '响应未声明 content-type,内容非 JSON';
      if (tab.value === 'JSON') tab.value = 'Raw';
      return;
    }
    if (body && body.length <= PARSE_LIMIT) void buildIndex();
  },
  { immediate: true },
);

function resetIndex(): void {
  idx.value = null;
  idxError.value = '';
  nonJson.value = false;
  building.value = false;
  buildProgress.value = 0;
  buildMs.value = 0;
  scopeFilter.value = null;
  treeCtx.value = null;
}

/** 构建偏移索引(分片让出主线程,可被切换记录中断);失败时把错误写进 idxError */
async function buildIndex(): Promise<void> {
  const body = fullBody.value;
  if (!body || building.value || idx.value) return;
  buildCtl?.abort();
  buildCtl = new AbortController();
  const ctl = buildCtl;
  building.value = true;
  buildProgress.value = 0;
  idxError.value = '';
  const t0 = performance.now();
  try {
    // Worker 优先(不占主线程),CSP 禁 Worker 时内部回退主线程分片
    const r = await buildIndexAnywhere(body, {
      signal: ctl.signal,
      onProgress: (done, total) => {
        if (!ctl.signal.aborted) buildProgress.value = total ? done / total : 1;
      },
    });
    if (ctl.signal.aborted) return;
    idx.value = r;
    buildMs.value = Math.round(performance.now() - t0);
    scopeFilter.value = makeScopeFilter(r);
    treeCtx.value = {
      idx: markRaw(r),
      text: body,
      hits: search.s.offsets,
      lens: search.s.lens,
      expanded: new Set(),
      collapsed: new Set(),
      winFrom: new Map(),
      subtreeHits: new Map(),
      activeNode: -1,
      activeHit: -1,
      rootEl: null,
      countCache: new Map(),
    };
  } catch (e) {
    if (e instanceof ScanAbortedError) return;
    idxError.value = e instanceof JsonIndexError ? `JSON 解析失败:${e.message}` : `JSON 解析失败:${e instanceof Error ? e.message : String(e)}`;
  } finally {
    if (!ctl.signal.aborted) building.value = false;
  }
}

const sizeLabel = computed(() => fmtBytes(record.value?.size ?? fullBody.value.length));

/** 命中 → 节点角标:每处命中沿父链向上累加,树里就能看到哪些子树有结果 */
watch(
  () => [search.s.offsets, idx.value],
  () => {
    const ix = idx.value;
    const ctx = treeCtx.value;
    if (!ix || !ctx) return;
    const m = new Map<number, number>();
    for (const off of search.s.offsets) {
      for (let n = nodeAt(ix, off); n !== -1; n = ix.parents[n]) m.set(n, (m.get(n) ?? 0) + 1);
    }
    ctx.subtreeHits = m;
    ctx.activeHit = search.s.active;
    ctx.activeNode = search.s.active >= 0 ? nodeAt(ix, search.s.offsets[search.s.active]) : -1;
  },
);

/** 当前命中变化且在 JSON 页:自动展开到命中节点 */
watch(
  () => [search.s.active, tab.value, treeCtx.value],
  async () => {
    if (tab.value !== 'JSON' || search.s.active < 0 || !idx.value || !treeCtx.value) return;
    await nextTick();
    await treeRef.value?.reveal(nodeAt(idx.value, search.s.offsets[search.s.active]));
  },
);

/** 结果列表"树"按钮:切到 JSON 页并定位(未建索引时先构建) */
async function locateInTree(i: number): Promise<void> {
  search.s.active = i;
  tab.value = 'JSON';
  if (!idx.value) await buildIndex();
}

/** Ctrl/Cmd+F 在详情区任意位置唤起搜索(截停浏览器查找) */
function onKeydown(e: KeyboardEvent): void {
  if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'f') {
    e.preventDefault();
    if ((tab.value === 'JSON' || tab.value === 'Raw') && fullBody.value) search.open();
  }
}

/** 二进制响应的下载扩展名:瓦片用 .pbf,图片 / wasm 等按 content-type 给常见后缀 */
function binaryExt(ctype: string, url: string): string {
  const ct = ctype.toLowerCase();
  if (ct.includes('protobuf') || ct.includes('vector-tile') || /\/\d+\/\d+\/\d+(?:\?|$)/.test(url)) return '.pbf';
  if (ct.includes('png')) return '.png';
  if (ct.includes('jpeg') || ct.includes('jpg')) return '.jpg';
  if (ct.includes('gif')) return '.gif';
  if (ct.includes('webp')) return '.webp';
  if (ct.includes('svg')) return '.svg';
  if (ct.includes('wasm')) return '.wasm';
  if (ct.includes('pdf')) return '.pdf';
  if (ct.includes('zip')) return '.zip';
  return '.bin';
}

async function copyBody(): Promise<void> {
  if (isBinary.value) {
    // 二进制没有可读文本:复制 base64,方便粘到其他工具里解码
    const bytes = fullBytes.value;
    if (!bytes) return;
    copied.value = await copyText(bytesToBase64(bytes));
    setTimeout(() => (copied.value = false), 1200);
    return;
  }
  if (!fullBody.value) return;
  copied.value = await copyText(fullBody.value);
  setTimeout(() => (copied.value = false), 1200);
}

function downloadBody(): void {
  const rec = record.value;
  if (!rec) return;
  // 文件名来自 URL 尾段,清洗特殊字符并限长
  const base = safeFileName(rec.url.split('/').pop()?.split('?')[0] || 'response', 'response');
  if (rec.binary) {
    const bytes = fullBytes.value;
    if (!bytes) return;
    const ext = binaryExt(rec.contentType, rec.url);
    downloadBytes(base.endsWith(ext) ? base : `${base}${ext}`, bytes, rec.contentType || 'application/octet-stream');
    return;
  }
  if (!fullBody.value) return;
  downloadText(base.endsWith('.json') ? base : `${base}.json`, fullBody.value);
}

/** 敏感头在视图中默认掩码,"显形"开关只影响当前视图(内存数据) */
function headerMasked(h: HeaderPair): boolean {
  return isSensitiveHeader(h.name) && !settings.showSecrets;
}

// Headers 页请求体格式化:合法 JSON 美化为缩进文本;超过该阈值不解析(防卡 DOM),按原文截断展示
const PRETTY_REQ_LIMIT = 200 * 1024;
const prettyReqBody = computed(() => {
  const raw = record.value?.reqBody ?? '';
  if (!raw || raw.length > PRETTY_REQ_LIMIT) return null;
  try {
    return JSON.stringify(JSON.parse(raw), null, 2);
  } catch {
    return null;
  }
});
const prettyReqTruncated = computed(() => (prettyReqBody.value?.length ?? 0) > PRETTY_REQ_LIMIT);

function downloadRecord(): void {
  const rec = record.value;
  if (!rec) return;
  // 响应体不在列表记录里,导出时用详情已读取的全文补回;二进制不塞 base64(可能几 MB),提示另行下载
  const body = rec.binary
    ? `(二进制响应,${rec.size} 字节;原始内容请用顶栏「下载响应体」获取)`
    : fullBody.value;
  downloadText(
    `record-${rec.id}.json`,
    JSON.stringify({ ...rec, body }, null, 2),
  );
}
</script>

<template>
  <div v-if="record" class="flex h-full min-h-0 flex-col outline-none" tabindex="-1" @keydown="onKeydown">
    <!-- 详情顶栏 -->
    <div class="flex h-10 shrink-0 items-center gap-3 border-b border-sp-border px-4">
      <div class="flex shrink-0 gap-0.5 rounded-md bg-sp-input/60 p-0.5 ring-1 ring-sp-border">
        <button
          v-for="t in tabs"
          :key="t.id"
          class="rounded px-2.5 py-1 text-xs whitespace-nowrap transition-colors"
          :class="tab === t.id ? 'bg-sp-accent-soft text-sp-accent-fg' : 'text-sp-muted hover:text-sp-fg'"
          @click="tab = t.id"
        >
          {{ t.label }}
        </button>
      </div>

      <!-- 敏感头显形开关:仅影响当前视图,落库/导出始终掩码 -->
      <button
        v-if="tab === 'Headers'"
        :title="settings.showSecrets ? '隐藏敏感头(仅当前视图生效)' : '显示敏感头明文(仅当前视图,数据来自内存,未落库)'"
        class="flex h-7 w-7 items-center justify-center rounded-md transition-colors"
        :class="settings.showSecrets ? 'text-sp-warn hover:bg-sp-hover' : 'text-sp-muted hover:bg-sp-hover hover:text-sp-fg'"
        @click="settings.showSecrets = !settings.showSecrets"
      >
        <svg v-if="settings.showSecrets" class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
          <circle cx="12" cy="12" r="3" />
        </svg>
        <svg v-else class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
          <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
          <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
          <line x1="2" x2="22" y1="2" y2="22" />
        </svg>
      </button>

      <span class="ml-auto min-w-0 truncate font-mono text-[11px] text-sp-faint" :title="record.contentType">
        <span v-if="isBinary" class="rounded bg-sp-bool/15 px-1.5 py-0.5 text-[10px] text-sp-bool">二进制</span>
        {{ sizeLabel }} · {{ record.contentType || '(无 content-type)' }}
      </span>

      <div class="flex shrink-0 items-center gap-1">
        <button
          v-if="tab === 'JSON' || tab === 'Raw'"
          :title="!fullBody ? '响应体为空,无可搜索内容' : search.s.open ? '关闭搜索(Esc)' : '搜索响应体(Ctrl+F)'"
          class="flex h-7 w-7 items-center justify-center rounded-md transition-colors disabled:cursor-not-allowed disabled:opacity-40"
          :class="search.s.open ? 'bg-sp-accent-soft text-sp-accent-fg' : 'text-sp-muted enabled:hover:bg-sp-hover enabled:hover:text-sp-fg'"
          :disabled="!fullBody"
          @click="search.s.open ? search.close() : search.open()"
        >
          <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </button>
        <button
          :title="!hasBody ? '响应体为空,无可复制内容' : copied ? '已复制' : isBinary ? '复制响应体(base64)' : '复制响应体'"
          class="flex h-7 w-7 items-center justify-center rounded-md transition-colors disabled:cursor-not-allowed disabled:opacity-40"
          :class="copied ? 'text-sp-ok' : 'text-sp-muted enabled:hover:bg-sp-hover enabled:hover:text-sp-fg'"
          :disabled="!hasBody"
          @click="copyBody"
        >
          <svg v-if="copied" class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
          <svg v-else class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect width="14" height="14" x="8" y="8" rx="2" />
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
          </svg>
        </button>
        <button
          :title="!hasBody ? '响应体为空,无可下载内容;需要完整信息请用右侧「导出整条记录」' : isBinary ? '下载响应体原始文件' : '下载响应体文件'"
          class="flex h-7 w-7 items-center justify-center rounded-md text-sp-muted transition-colors disabled:cursor-not-allowed disabled:opacity-40 enabled:hover:bg-sp-hover enabled:hover:text-sp-fg"
          :disabled="!hasBody"
          @click="downloadBody"
        >
          <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <polyline points="7 10 12 15 17 10" />
            <line x1="12" x2="12" y1="15" y2="3" />
          </svg>
        </button>
        <button
          title="导出整条记录"
          class="flex h-7 w-7 items-center justify-center rounded-md text-sp-muted transition-colors hover:bg-sp-hover hover:text-sp-fg"
          @click="downloadRecord"
        >
          <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>

    <!-- 内容区:搜索条(JSON / Raw 共用)+ 各 Tab 自持滚动 -->
    <div class="flex min-h-0 flex-1 flex-col">
      <BodySearch
        v-if="search.s.open && (tab === 'JSON' || tab === 'Raw')"
        :s="search.s"
        :total="search.total.value"
        :can-scope="search.canScope.value"
        @next="search.next"
        @prev="search.prev"
        @close="search.close"
      />
      <!-- 搜索结果列表:JSONPath + 上下文,两个 Tab 共用 -->
      <HitList
        v-if="search.s.open && search.s.showList && idx && search.s.offsets.length"
        :idx="idx"
        :text="fullBody"
        :hits="search.s.offsets"
        :lens="search.s.lens"
        :active="search.s.active"
        @select="search.s.active = $event"
        @locate="locateInTree"
      />

      <!-- JSON 索引树 -->
      <div v-if="tab === 'JSON'" class="sp-scroll relative min-h-0 flex-1 overflow-auto p-4">
        <div v-if="loadingBody" class="py-8 text-center text-xs text-sp-faint">正在从 IndexedDB 读取完整响应体…</div>
        <div v-else-if="treeCtx" class="min-w-0">
          <div v-if="fullBody.length > PARSE_LIMIT" class="mb-3 rounded-lg bg-sp-info/10 px-3 py-2 font-mono text-[11px] text-sp-info ring-1 ring-sp-info/30">
            超大响应体索引树:{{ sizeLabel }} · {{ treeCtx.idx.count }} 节点 · 构建 {{ buildMs }}ms(只记偏移不解析对象,单层最多 300 项分批渲染)
          </div>
          <JsonIndexTree ref="treeRef" :ctx="treeCtx" :node="0" :depth="0" />
        </div>
        <div v-else class="rounded-lg bg-sp-elev p-4 ring-1 ring-sp-border">
          <p class="text-xs text-sp-warn">{{ idxError || (building ? '' : '响应体为空') }}</p>
          <p v-if="nonJson" class="mt-1 text-[11px] text-sp-faint">已按非 JSON 响应处理,可在 Raw / Headers 查看原始内容</p>
          <p v-else-if="!idxError && fullBody" class="mt-1 text-[11px] text-sp-faint">
            响应体超过 {{ fmtBytes(PARSE_LIMIT) }},未自动构建 JSON 索引树;搜索响应体不受此限制,无需建树即可搜(Ctrl+F)
          </p>
          <div v-if="building" class="mt-3 flex items-center gap-2 text-xs text-sp-muted">
            <span>正在构建索引,{{ sizeLabel }} 体量约需 1~2 秒…</span>
            <span class="font-mono text-sp-faint">{{ Math.round(buildProgress * 100) }}%</span>
          </div>
          <button
            v-else-if="nonJson"
            class="mt-3 rounded-md bg-sp-accent-solid px-3 py-1.5 text-xs text-sp-on-accent transition-colors hover:opacity-90"
            @click="tab = 'Raw'"
          >
            切换到 Raw 查看
          </button>
          <button
            v-else-if="!idxError && fullBody"
            class="mt-3 rounded-md bg-sp-accent-solid px-3 py-1.5 text-xs text-sp-on-accent transition-colors hover:opacity-90"
            @click="buildIndex"
          >
            构建 JSON 索引树({{ sizeLabel }})
          </button>
        </div>
      </div>

      <!-- Raw:虚拟滚动,任意大小都能完整浏览 -->
      <template v-else-if="tab === 'Raw'">
        <div v-if="loadingBody" class="py-8 text-center text-xs text-sp-faint">正在从 IndexedDB 读取完整响应体…</div>
        <RawView
          v-else
          :text="fullBody"
          :hits="search.s.offsets"
          :lens="search.s.lens"
          :active="search.s.active"
        />
      </template>

      <!-- Protobuf:二进制响应的解析视图(MVT / 通用线格式) -->
      <template v-else-if="tab === 'Protobuf'">
        <div v-if="loadingBody" class="py-8 text-center text-xs text-sp-faint">正在从 IndexedDB 读取完整响应体…</div>
        <div v-else-if="!fullBytes" class="p-4">
          <div class="rounded-lg bg-sp-elev p-4 ring-1 ring-sp-border">
            <p class="text-xs text-sp-warn">{{ idxError || '响应体为空或已不在内存缓存中' }}</p>
            <p class="mt-1 text-[11px] text-sp-faint">
              二进制原始字节保存在内存缓存(32MB 预算)中;开启「持久化」后刷新页面也能从 IndexedDB 重新读取。
            </p>
          </div>
        </div>
        <ProtoView v-else :bytes="fullBytes" :url="record.url" class="min-h-0 flex-1" />
      </template>

      <!-- Hex:二进制原始字节 -->
      <template v-else-if="tab === 'Hex'">
        <div v-if="loadingBody" class="py-8 text-center text-xs text-sp-faint">正在从 IndexedDB 读取完整响应体…</div>
        <div v-else-if="!fullBytes" class="p-4">
          <div class="rounded-lg bg-sp-elev p-4 ring-1 ring-sp-border">
            <p class="text-xs text-sp-warn">{{ idxError || '响应体为空或已不在内存缓存中' }}</p>
          </div>
        </div>
        <HexView v-else :bytes="hexBytes" />
      </template>

      <!-- Headers -->
      <div v-else class="sp-scroll min-h-0 flex-1 overflow-auto p-4">
        <div class="space-y-4">
          <section>
            <h3 class="mb-1.5 text-[11px] font-semibold tracking-wider text-sp-faint uppercase">请求</h3>
            <div class="space-y-1.5 rounded-lg bg-sp-elev p-3 font-mono text-xs ring-1 ring-sp-border">
              <div class="break-all"><span class="text-sp-faint">URL:</span><span class="text-sp-body"> {{ record.url }}</span></div>
              <div><span class="text-sp-faint">方法:</span><span class="text-sp-body"> {{ record.method }}</span><span class="ml-3 text-sp-faint">来源:</span><span class="text-sp-body"> {{ record.source }}</span><span class="ml-3 text-sp-faint">耗时:</span><span class="text-sp-body"> {{ record.duration }}ms</span></div>
              <div v-if="record.reqBody" class="break-all">
                <span class="text-sp-faint">请求体:</span>
                <template v-if="prettyReqBody">
                  <pre class="sp-scroll mt-1.5 max-h-72 overflow-auto rounded bg-sp-inset p-2 font-mono text-xs break-all whitespace-pre-wrap text-sp-body">{{ prettyReqBody.slice(0, PRETTY_REQ_LIMIT) }}</pre>
                  <div v-if="prettyReqTruncated" class="mt-1 text-[11px] text-sp-warn">请求体较大,格式化后仅渲染前 {{ fmtBytes(PRETTY_REQ_LIMIT) }},完整内容请用顶栏「导出整条记录」</div>
                </template>
                <span v-else class="text-sp-body"> {{ record.reqBody.slice(0, 2000) }}</span>
              </div>
            </div>
          </section>

          <section>
            <h3 class="mb-1.5 text-[11px] font-semibold tracking-wider text-sp-faint uppercase">响应头({{ record.resHeaders.length }})</h3>
            <div class="overflow-hidden rounded-lg bg-sp-elev ring-1 ring-sp-border">
              <div v-for="h in record.resHeaders" :key="h.name" class="flex gap-3 border-b border-sp-line px-3 py-1.5 font-mono text-xs last:border-b-0">
                <span class="w-48 shrink-0 text-sp-info">{{ h.name }}</span>
                <span class="min-w-0 break-all" :class="headerMasked(h) ? 'text-sp-warn/80' : 'text-sp-muted'">{{ headerMasked(h) ? MASK : h.value }}</span>
              </div>
              <div v-if="!record.resHeaders.length" class="px-3 py-2 text-xs text-sp-ghost">(无)</div>
            </div>
          </section>

          <section>
            <h3 class="mb-1.5 text-[11px] font-semibold tracking-wider text-sp-faint uppercase">请求头({{ record.reqHeaders.length }})</h3>
            <div class="overflow-hidden rounded-lg bg-sp-elev ring-1 ring-sp-border">
              <div v-for="h in record.reqHeaders" :key="h.name" class="flex gap-3 border-b border-sp-line px-3 py-1.5 font-mono text-xs last:border-b-0">
                <span class="w-48 shrink-0 text-sp-info">{{ h.name }}</span>
                <span class="min-w-0 break-all" :class="headerMasked(h) ? 'text-sp-warn/80' : 'text-sp-muted'">{{ headerMasked(h) ? MASK : h.value }}</span>
              </div>
              <div v-if="!record.reqHeaders.length" class="px-3 py-2 text-xs text-sp-ghost">(无)</div>
            </div>
          </section>
        </div>
      </div>
    </div>
  </div>

  <!-- 空状态 -->
  <div v-else class="flex h-full items-center justify-center">
    <div class="text-center">
      <svg class="mx-auto h-10 w-10 text-sp-ghost" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
      <p class="mt-3 text-xs text-sp-ghost">在左侧选择一条记录查看详情</p>
    </div>
  </div>
</template>
