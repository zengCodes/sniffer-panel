import type { HeaderPair } from '../types';

/**
 * 敏感请求头判定与掩码:
 * - 落库(IndexedDB)与导出前强制掩码,防止明文凭据被同源页面脚本读取
 *   (@grant none 时 IndexedDB 与页面共享,页面 XSS / 第三方脚本可直接枚举读取)
 * - 面板展示默认掩码,可通过"显形"开关查看(数据仅来自内存,不落库)
 */
const SENSITIVE_HEADERS = new Set([
  'authorization',
  'proxy-authorization',
  'cookie',
  'set-cookie',
  'x-api-key',
  'api-key',
  'apikey',
  'x-apikey',
  'x-auth-token',
  'x-access-token',
  'access-token',
  'auth-token',
  'refresh-token',
  'id-token',
  'x-csrf-token',
  'csrf-token',
  'x-xsrf-token',
  'xsrf-token',
  'session-token',
  'x-session-token',
  'x-amz-security-token',
  'x-goog-api-key',
]);

/** 掩码占位符 */
export const MASK = '••••••••';

export function isSensitiveHeader(name: string): boolean {
  const n = name.toLowerCase().trim();
  return SENSITIVE_HEADERS.has(n) || /(token|secret|authorization)/.test(n);
}

export function maskHeaders(headers: HeaderPair[]): HeaderPair[] {
  return headers.map((h) => (isSensitiveHeader(h.name) ? { ...h, value: MASK } : h));
}

/** 返回敏感头已掩码的记录副本(用于落库/导出) */
export function maskRecordHeaders<T extends { reqHeaders: HeaderPair[]; resHeaders: HeaderPair[] }>(
  record: T,
): T {
  return {
    ...record,
    reqHeaders: maskHeaders(record.reqHeaders),
    resHeaders: maskHeaders(record.resHeaders),
  };
}
