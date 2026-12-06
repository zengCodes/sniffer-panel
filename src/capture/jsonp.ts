import type { CapturedRecord } from '../types';
import { addRecord, putBody } from '../store/records';
import { settings } from '../store/settings';
import { db } from './db';
import { maskRecordHeaders } from './sensitive';
import { logger } from '../debug';
import { nextRecordId } from './id';

/**
 * JSONP 捕获:淘宝等站点的 mtop 接口大量走 `<script src="...&callback=xxx">`。
 * 这类请求不属于 fetch/XHR,拿不到响应体的常规手段是包装全局回调:
 * 1. 发现 JSONP script(监听 src 赋值 / DOM 插入 / MutationObserver 兜底);
 * 2. 从 URL 取 callback 名,把 `window[callback]` 换成包装函数(保留页面原实现);
 * 3. 页面原回调被执行时,顺带把参数序列化后记一条记录。
 * 包装失败或页面之后覆盖回调时静默放弃,不影响页面。
 */

/** body 超过该阈值标记为"大"(与 fetch/XHR 一致) */
const MAX_INLINE_BODY = 5 * 1024 * 1024;
/** 同名回调的待处理队列上限,防止脚本加载失败时无限堆积 */
const MAX_PENDING = 100;

interface PendingJsonp {
  url: string;
  /** 发起时间,用于计算耗时 */
  start: number;
}

const pendingByCallback = new Map<string, PendingJsonp[]>();
const wrappedCallbacks = new Set<string>();
/** 同一 script 可能被 src setter / 插入钩子 / MutationObserver 多次看到 */
const processedScripts = new WeakSet<HTMLScriptElement>();

/** 从 script URL 解析 JSONP 回调名;只接受合法全局标识符 */
function resolveCallback(src: string): { name: string; url: string } | null {
  try {
    const u = new URL(src, document.baseURI);
    const name =
      u.searchParams.get('callback') ||
      u.searchParams.get('cb') ||
      u.searchParams.get('jsonp');
    if (!name || !/^[A-Za-z_$][\w$]*$/.test(name)) return null;
    return { name, url: u.href };
  } catch {
    return null;
  }
}

/** 回调参数转文本:对象走 JSON,字符串原样,序列化失败退回 String */
function toBody(data: unknown): string {
  if (typeof data === 'string') return data;
  if (data === undefined) return '';
  try {
    return JSON.stringify(data) ?? String(data);
  } catch {
    return String(data);
  }
}

/** 写入一条 JSONP 记录(方法固定 GET;script 请求拿不到状态码与头) */
function emit(p: PendingJsonp, data: unknown): void {
  if (!settings.capture) return;
  const text = toBody(data);
  const record: CapturedRecord = {
    id: nextRecordId(),
    ts: Date.now(),
    source: 'jsonp',
    method: 'GET',
    url: p.url,
    status: 200,
    statusText: 'OK',
    duration: Math.round(performance.now() - p.start),
    contentType: 'application/javascript; jsonp',
    reqHeaders: [],
    resHeaders: [],
    reqBody: '',
    body: '',
    size: text.length,
    oversized: text.length > MAX_INLINE_BODY,
    streamed: false,
  };
  putBody(record.id, text);
  if (settings.persist) db.put({ ...maskRecordHeaders(record), body: text });
  addRecord(record);
  logger.debug('capture', 'jsonp', { url: p.url, size: text.length });
}

/**
 * 包装全局回调。用访问器保留页面原函数:页面可能在我们安装包装之后才赋值,
 * setter 会更新实际实现,保证页面逻辑与捕获都正常。
 */
function installCallback(name: string, p: PendingJsonp): void {
  const queue = pendingByCallback.get(name) ?? [];
  queue.push(p);
  if (queue.length > MAX_PENDING) queue.shift();
  pendingByCallback.set(name, queue);
  if (wrappedCallbacks.has(name)) return;
  wrappedCallbacks.add(name);

  const target = window as unknown as Record<string, unknown>;
  let impl =
    typeof target[name] === 'function'
      ? (target[name] as (...args: unknown[]) => unknown)
      : undefined;

  const wrapper = function (this: unknown, ...args: unknown[]): unknown {
    try {
      const cur = pendingByCallback.get(name)?.shift();
      if (cur) emit(cur, args[0]);
    } catch (e) {
      logger.error('capture', 'jsonp-callback-failed', { name }, e);
    }
    return impl?.apply(this, args);
  };

  try {
    Object.defineProperty(target, name, {
      configurable: true,
      enumerable: true,
      get: () => wrapper,
      set: (fn: unknown) => {
        impl = typeof fn === 'function' ? (fn as (...args: unknown[]) => unknown) : undefined;
      },
    });
  } catch {
    // 属性不可配置等场景:直接替换,页面之后覆盖会丢捕获
    try {
      target[name] = wrapper;
      logger.debug('capture', 'jsonp-fallback-assign', { name });
    } catch {
      logger.debug('capture', 'jsonp-skip-locked', { name });
    }
  }
}

/** 判断并登记一个 script 节点(幂等) */
function handleScript(el: HTMLScriptElement, start?: number): void {
  if (processedScripts.has(el)) return;
  const src = el.src;
  if (!src) return;
  const info = resolveCallback(src);
  if (!info) return;
  processedScripts.add(el);
  installCallback(info.name, { url: info.url, start: start ?? performance.now() });
}

/** 插入的节点可能是容器(innerHTML 批量插入),向下找 script */
function scanNode(node: Node): void {
  if (node instanceof HTMLScriptElement) {
    handleScript(node);
    return;
  }
  if (!(node instanceof Element) || !node.firstElementChild) return;
  for (const s of Array.from(node.querySelectorAll('script'))) {
    if (s instanceof HTMLScriptElement) handleScript(s);
  }
}

function hookInsertion(): void {
  const origAppend = Node.prototype.appendChild;
  Node.prototype.appendChild = function <T extends Node>(this: Node, node: T): T {
    const result = origAppend.call(this, node) as T;
    try {
      scanNode(node);
    } catch {
      /* 捕获逻辑异常不得影响页面 */
    }
    return result;
  };

  const origInsert = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function <T extends Node>(
    this: Node,
    node: T,
    child: Node | null,
  ): T {
    const result = origInsert.call(this, node, child) as T;
    try {
      scanNode(node);
    } catch {
      /* 同上 */
    }
    return result;
  };

  // src 赋值时尽早登记:start 时间更接近真实请求发起,也覆盖尚未插入文档的 script
  const desc = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, 'src');
  if (desc?.set && desc.configurable) {
    Object.defineProperty(HTMLScriptElement.prototype, 'src', {
      ...desc,
      set(this: HTMLScriptElement, value: string) {
        desc.set!.call(this, value);
        try {
          handleScript(this);
        } catch {
          /* 同上 */
        }
      },
    });
  }
}

function observeInsertions(): void {
  const start = (): void => {
    const root = document.documentElement;
    if (!root) {
      document.addEventListener('readystatechange', start, { once: true });
      return;
    }
    // innerHTML / document.write 等绕过 appendChild 的插入方式靠这里兜底
    new MutationObserver((records) => {
      for (const r of records) {
        for (const n of Array.from(r.addedNodes)) {
          try {
            scanNode(n);
          } catch {
            /* 同上 */
          }
        }
      }
    }).observe(root, { childList: true, subtree: true });
  };
  start();
}

/** 启动 JSONP 捕获:必须在页面业务脚本之前调用 */
export function startJsonpCapture(): void {
  try {
    hookInsertion();
    observeInsertions();
    logger.debug('capture', 'jsonp-hook-start');
  } catch (e) {
    logger.error('capture', 'jsonp-hook-failed', undefined, e);
  }
}
