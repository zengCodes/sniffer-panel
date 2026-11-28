<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { store, getOversizedBody } from '../store/records';
import { settings } from '../store/settings';
import { db } from '../capture/db';
import { isSensitiveHeader, MASK } from '../capture/sensitive';
import type { HeaderPair } from '../types';
import JsonTree from './JsonTree.vue';
import { copyText, downloadText, fmtBytes, safeFileName } from './utils';

const TABS = ['JSON', 'Raw', 'Headers'] as const;
type Tab = (typeof TABS)[number];

const tab = ref<Tab>('JSON');
const fullBody = ref('');
const loadingBody = ref(false);
const copied = ref(false);

const record = computed(() => store.records.find((r) => r.id === store.selectedId) ?? null);

// 2MB 以内选中即自动解析;超大响应默认不解析(防止选中记录就卡页面),提供按钮按需解析
const PARSE_LIMIT = 2 * 1024 * 1024;
// 超过该大小时解析内存约为文本的 3~5 倍,按钮上提示风险
const HARD_WARN_LIMIT = 50 * 1024 * 1024;
const parsed = ref<{ ok: boolean; data?: unknown; error?: string; large?: boolean; nonJson?: boolean } | null>(null);
const forceParsing = ref(false);
const parseMs = ref(0);

/** 是否按 JSON 处理:content-type 声明 json,或内容以 { [ 开头(服务端漏标类型时按内容嗅探) */
function isJsonLike(ctype: string, body: string): boolean {
  if (ctype.toLowerCase().includes('json')) return true;
  const head = body.slice(0, 100).trimStart();
  return head.startsWith('{') || head.startsWith('[');
}

watch(
  () => record.value?.id,
  async (id) => {
    fullBody.value = '';
    parsed.value = null;
    forceParsing.value = false;
    parseMs.value = 0;
    if (id == null) return;
    let body = record.value?.body ?? '';
    if (record.value?.oversized) {
      // 超大响应体:优先读有界内存缓存,其次(持久化开启时)读 IndexedDB
      const cached = getOversizedBody(id);
      if (cached != null) {
        body = cached;
      } else if (settings.persist) {
        loadingBody.value = true;
        const r = await db.get(id);
        body = r?.body ?? '';
        loadingBody.value = false;
      }
    }
    fullBody.value = body;
    if (!body && record.value?.oversized) {
      parsed.value = {
        ok: false,
        error: '该超大响应体不在内存缓存中(未开启持久化,或缓存已被淘汰),无法读取详情;可开启持久化后重新请求',
      };
      return;
    }
    // 非 JSON 响应(text/plain、text/html 等):不尝试解析,提示后自动切到 Raw
    if (body && !isJsonLike(record.value?.contentType ?? '', body)) {
      const ct = record.value?.contentType || '';
      parsed.value = {
        ok: false,
        nonJson: true,
        error: ct ? `响应类型为 ${ct},非 JSON 数据` : '响应未声明 content-type,内容非 JSON',
      };
      if (tab.value === 'JSON') tab.value = 'Raw';
      return;
    }
    if (body && body.length <= PARSE_LIMIT) {
      try {
        parsed.value = { ok: true, data: JSON.parse(body) };
      } catch (e) {
        parsed.value = { ok: false, error: `JSON 解析失败:${e instanceof Error ? e.message : String(e)}` };
      }
    } else if (body) {
      parsed.value = { ok: false, large: true, error: '响应体超过 2MB 解析阈值,未自动渲染 JSON 树' };
    }
  },
  { immediate: true },
);

// Raw 视图只渲染前 200KB,完整内容走下载
const RAW_LIMIT = 200 * 1024;
const rawText = computed(() => fullBody.value.slice(0, RAW_LIMIT));
const rawTruncated = computed(() => fullBody.value.length > RAW_LIMIT);

const sizeLabel = computed(() => fmtBytes(record.value?.size ?? fullBody.value.length));

async function copyBody(): Promise<void> {
  if (!fullBody.value) return;
  copied.value = await copyText(fullBody.value);
  setTimeout(() => (copied.value = false), 1200);
}

// 超大响应体的按需解析:先让出一帧渲染 loading,再阻塞式 parse,避免 UI 无响应的错觉
async function parseLarge(): Promise<void> {
  if (!fullBody.value || forceParsing.value) return;
  forceParsing.value = true;
  await new Promise((r) => setTimeout(r, 50));
  const t0 = performance.now();
  try {
    parsed.value = { ok: true, data: JSON.parse(fullBody.value), large: true };
    parseMs.value = Math.round(performance.now() - t0);
  } catch (e) {
    parsed.value = { ok: false, large: true, error: `JSON 解析失败:${e instanceof Error ? e.message : String(e)}` };
  } finally {
    forceParsing.value = false;
  }
}

function downloadBody(): void {
  if (!record.value || !fullBody.value) return;
  // 文件名来自 URL 尾段,清洗特殊字符并限长
  const base = safeFileName(record.value.url.split('/').pop()?.split('?')[0] || 'response', 'response');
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
  if (!record.value) return;
  downloadText(`record-${record.value.id}.json`, JSON.stringify(record.value, null, 2));
}
</script>

<template>
  <div v-if="record" class="flex h-full min-h-0 flex-col">
    <!-- 详情顶栏 -->
    <div class="flex h-10 shrink-0 items-center gap-3 border-b border-white/10 px-4">
      <div class="flex shrink-0 gap-0.5 rounded-md bg-zinc-800/60 p-0.5 ring-1 ring-white/10">
        <button
          v-for="t in TABS"
          :key="t"
          class="rounded px-2.5 py-1 text-xs whitespace-nowrap transition-colors"
          :class="tab === t ? 'bg-zinc-600/60 text-zinc-100' : 'text-zinc-400 hover:text-zinc-200'"
          @click="tab = t"
        >
          {{ t === 'JSON' ? 'JSON 树' : t }}
        </button>
      </div>

      <!-- 敏感头显形开关:仅影响当前视图,落库/导出始终掩码 -->
      <button
        v-if="tab === 'Headers'"
        :title="settings.showSecrets ? '隐藏敏感头(仅当前视图生效)' : '显示敏感头明文(仅当前视图,数据来自内存,未落库)'"
        class="flex h-7 w-7 items-center justify-center rounded-md transition-colors"
        :class="settings.showSecrets ? 'text-amber-300 hover:bg-white/10' : 'text-zinc-400 hover:bg-white/10 hover:text-zinc-100'"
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

      <span class="ml-auto min-w-0 truncate font-mono text-[11px] text-zinc-500" :title="record.contentType">
        {{ sizeLabel }} · {{ record.contentType || '(无 content-type)' }}
      </span>

      <div class="flex shrink-0 items-center gap-1">
        <button
          :title="!fullBody ? '响应体为空,无可复制内容' : copied ? '已复制' : '复制响应体'"
          class="flex h-7 w-7 items-center justify-center rounded-md transition-colors disabled:cursor-not-allowed disabled:opacity-40"
          :class="copied ? 'text-emerald-400' : 'text-zinc-400 enabled:hover:bg-white/10 enabled:hover:text-zinc-100'"
          :disabled="!fullBody"
          @click="copyBody"
        >
          <svg v-if="copied" class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
          <svg v-else class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect width="14" height="14" x="8" y="8" rx="2" />
            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
          </svg>
        </button>
        <button
          :title="!fullBody ? '响应体为空,无可下载内容;需要完整信息请用右侧「导出整条记录」' : '下载响应体文件'"
          class="flex h-7 w-7 items-center justify-center rounded-md text-zinc-400 transition-colors disabled:cursor-not-allowed disabled:opacity-40 enabled:hover:bg-white/10 enabled:hover:text-zinc-100"
          :disabled="!fullBody"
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
          class="flex h-7 w-7 items-center justify-center rounded-md text-zinc-400 transition-colors hover:bg-white/10 hover:text-zinc-100"
          @click="downloadRecord"
        >
          <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>

    <!-- 内容区 -->
    <div class="sp-scroll min-h-0 flex-1 overflow-auto p-4">
      <!-- JSON 树 -->
      <template v-if="tab === 'JSON'">
        <div v-if="loadingBody" class="py-8 text-center text-xs text-zinc-500">正在从 IndexedDB 读取完整响应体…</div>
        <div v-else-if="parsed?.ok" class="min-w-0">
          <div v-if="parsed.large" class="mb-3 rounded-lg bg-sky-500/10 px-3 py-2 font-mono text-[11px] text-sky-300 ring-1 ring-sky-500/30">
            超大响应体已手动解析:{{ sizeLabel }} · 耗时 {{ parseMs }}ms(树已分批渲染,单层最多 300 项)
          </div>
          <JsonTree :value="parsed.data" :depth="0" />
        </div>
        <div v-else class="rounded-lg bg-zinc-900 p-4 ring-1 ring-white/10">
          <p class="text-xs text-amber-400">{{ parsed?.error || '响应体为空' }}</p>
          <p v-if="parsed?.nonJson" class="mt-1 text-[11px] text-zinc-500">已按非 JSON 响应处理,可在 Raw / Headers 查看原始内容</p>
          <template v-else>
            <p v-if="parsed?.large" class="mt-1 text-[11px] text-zinc-500">
              树组件已做分批渲染,可直接解析查看;超过 {{ fmtBytes(HARD_WARN_LIMIT) }} 时解析内存占用较大{{ fullBody.length > HARD_WARN_LIMIT ? `(当前 ${sizeLabel},建议下载文件)` : '' }}
            </p>
            <p v-else class="mt-1 text-[11px] text-zinc-500">该响应不是合法 JSON,可切换到 Raw / Headers 查看</p>
          </template>
          <button
            v-if="parsed?.nonJson"
            class="mt-3 rounded-md bg-sky-600/80 px-3 py-1.5 text-xs text-white transition-colors hover:bg-sky-500"
            @click="tab = 'Raw'"
          >
            切换到 Raw 查看
          </button>
          <button
            v-else-if="parsed?.large && fullBody && !forceParsing"
            class="mt-3 rounded-md bg-sky-600/80 px-3 py-1.5 text-xs text-white transition-colors hover:bg-sky-500"
            @click="parseLarge"
          >
            解析 JSON 树({{ sizeLabel }}{{ fullBody.length > HARD_WARN_LIMIT ? ',较慢' : '' }})
          </button>
          <div v-else-if="forceParsing" class="mt-3 text-xs text-zinc-400">解析中,{{ sizeLabel }} 体量约需几百毫秒…</div>
        </div>
      </template>

      <!-- Raw -->
      <template v-else-if="tab === 'Raw'">
        <div v-if="loadingBody" class="py-8 text-center text-xs text-zinc-500">正在从 IndexedDB 读取完整响应体…</div>
        <template v-else>
          <div v-if="rawTruncated" class="mb-3 flex items-center justify-between rounded-lg bg-amber-500/10 px-3 py-2 ring-1 ring-amber-500/30">
            <span class="text-[11px] text-amber-400">仅渲染前 200KB(共 {{ sizeLabel }}),完整内容请下载文件</span>
            <button class="text-[11px] text-amber-300 underline hover:text-amber-200" @click="downloadBody">下载完整文件</button>
          </div>
          <pre class="sp-scroll font-mono text-xs break-all whitespace-pre-wrap text-zinc-300">{{ rawText || '(空响应体)' }}</pre>
        </template>
      </template>

      <!-- Headers -->
      <template v-else>
        <div class="space-y-4">
          <section>
            <h3 class="mb-1.5 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">请求</h3>
            <div class="space-y-1.5 rounded-lg bg-zinc-900 p-3 font-mono text-xs ring-1 ring-white/10">
              <div class="break-all"><span class="text-zinc-500">URL:</span><span class="text-zinc-300"> {{ record.url }}</span></div>
              <div><span class="text-zinc-500">方法:</span><span class="text-zinc-300"> {{ record.method }}</span><span class="ml-3 text-zinc-500">来源:</span><span class="text-zinc-300"> {{ record.source }}</span><span class="ml-3 text-zinc-500">耗时:</span><span class="text-zinc-300"> {{ record.duration }}ms</span></div>
              <div v-if="record.reqBody" class="break-all">
                <span class="text-zinc-500">请求体:</span>
                <template v-if="prettyReqBody">
                  <pre class="sp-scroll mt-1.5 max-h-72 overflow-auto rounded bg-black/30 p-2 font-mono text-xs break-all whitespace-pre-wrap text-zinc-300">{{ prettyReqBody.slice(0, PRETTY_REQ_LIMIT) }}</pre>
                  <div v-if="prettyReqTruncated" class="mt-1 text-[11px] text-amber-400">请求体较大,格式化后仅渲染前 {{ fmtBytes(PRETTY_REQ_LIMIT) }},完整内容请用顶栏「导出整条记录」</div>
                </template>
                <span v-else class="text-zinc-300"> {{ record.reqBody.slice(0, 2000) }}</span>
              </div>
            </div>
          </section>

          <section>
            <h3 class="mb-1.5 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">响应头({{ record.resHeaders.length }})</h3>
            <div class="overflow-hidden rounded-lg bg-zinc-900 ring-1 ring-white/10">
              <div v-for="h in record.resHeaders" :key="h.name" class="flex gap-3 border-b border-white/5 px-3 py-1.5 font-mono text-xs last:border-b-0">
                <span class="w-48 shrink-0 text-sky-300">{{ h.name }}</span>
                <span class="min-w-0 break-all" :class="headerMasked(h) ? 'text-amber-400/80' : 'text-zinc-400'">{{ headerMasked(h) ? MASK : h.value }}</span>
              </div>
              <div v-if="!record.resHeaders.length" class="px-3 py-2 text-xs text-zinc-600">(无)</div>
            </div>
          </section>

          <section>
            <h3 class="mb-1.5 text-[11px] font-semibold tracking-wider text-zinc-500 uppercase">请求头({{ record.reqHeaders.length }})</h3>
            <div class="overflow-hidden rounded-lg bg-zinc-900 ring-1 ring-white/10">
              <div v-for="h in record.reqHeaders" :key="h.name" class="flex gap-3 border-b border-white/5 px-3 py-1.5 font-mono text-xs last:border-b-0">
                <span class="w-48 shrink-0 text-sky-300">{{ h.name }}</span>
                <span class="min-w-0 break-all" :class="headerMasked(h) ? 'text-amber-400/80' : 'text-zinc-400'">{{ headerMasked(h) ? MASK : h.value }}</span>
              </div>
              <div v-if="!record.reqHeaders.length" class="px-3 py-2 text-xs text-zinc-600">(无)</div>
            </div>
          </section>
        </div>
      </template>
    </div>
  </div>

  <!-- 空状态 -->
  <div v-else class="flex h-full items-center justify-center">
    <div class="text-center">
      <svg class="mx-auto h-10 w-10 text-zinc-800" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
      <p class="mt-3 text-xs text-zinc-600">在左侧选择一条记录查看详情</p>
    </div>
  </div>
</template>
