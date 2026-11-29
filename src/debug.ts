/**
 * 调试埋点:排查"脚本已启用但按钮不出现"这类注入层问题。
 *
 * 功能开关(默认关闭):在目标页面控制台执行
 *   localStorage.setItem('__debug_enabled__', '1') 后刷新页面开启;
 *   localStorage.removeItem('__debug_enabled__') 关闭。
 * 开启后控制台输出 [sniffer-panel] 前缀的生命周期日志(category/action + 上下文)。
 *
 * error 级别不受开关限制:始终写入内存环形缓冲并打印(致命错误必须可见);
 * 其余级别仅在开关开启时输出,不影响生产环境。
 * 导出:控制台执行 __SNIFFER_PANEL_EXPORT_LOGS__() 下载 JSON 日志文件,
 * 埋点关闭期间静默记录的 error 也一并导出。
 */

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface DebugLogEntry {
  /** 记录时间戳 */
  t: number;
  level: LogLevel;
  /** 模块分类:boot / capture / ui / settings / page / debug */
  category: string;
  /** 动作:start / panel-mounted / uncaught-error 等 */
  action: string;
  /** 上下文信息(JSON 可序列化) */
  ctx?: Record<string, unknown>;
  /** 错误详情 */
  err?: { message: string; stack?: string };
}

/** 环形缓冲上限:只保留最近 N 条,防长驻页面内存膨胀 */
const BUFFER_MAX = 300;
const buffer: DebugLogEntry[] = [];

/** 每次实时查询开关,控制台改 key 后无需重建即生效;localStorage 不可用时视为关闭 */
function debugEnabled(): boolean {
  try {
    return localStorage.getItem('__debug_enabled__') === '1';
  } catch {
    return false;
  }
}

function toErrInfo(e: unknown): DebugLogEntry['err'] {
  if (e instanceof Error) return { message: e.message, stack: e.stack };
  return { message: String(e) };
}

function emit(entry: DebugLogEntry): void {
  buffer.push(entry);
  if (buffer.length > BUFFER_MAX) buffer.shift();

  if (entry.level === 'error' || debugEnabled()) {
    const args: unknown[] = [
      '[sniffer-panel]',
      `${entry.category}/${entry.action}`,
      entry.ctx ?? '',
      entry.err ?? '',
    ];
    console[entry.level](...args);
  }
}

export const logger = {
  debug(category: string, action: string, ctx?: Record<string, unknown>): void {
    emit({ t: Date.now(), level: 'debug', category, action, ctx });
  },
  info(category: string, action: string, ctx?: Record<string, unknown>): void {
    emit({ t: Date.now(), level: 'info', category, action, ctx });
  },
  warn(category: string, action: string, ctx?: Record<string, unknown>): void {
    emit({ t: Date.now(), level: 'warn', category, action, ctx });
  },
  error(category: string, action: string, ctx: Record<string, unknown> | undefined, e: unknown): void {
    emit({ t: Date.now(), level: 'error', category, action, ctx, err: toErrInfo(e) });
  },
};

/** 把环形缓冲导出为 JSON 文件(Blob 下载,轻量) */
function downloadLogs(): void {
  const text = JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      href: location.href,
      userAgent: navigator.userAgent,
      debugEnabled: debugEnabled(),
      bufferMax: BUFFER_MAX,
      entries: buffer,
    },
    null,
    2,
  );
  const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = `sniffer-panel-debug-${Date.now()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * 安装全局钩子:未捕获异常兜底记录 + 控制台导出入口。
 * main.ts 最早调用,保证后续任何模块崩溃都能留下线索。
 */
export function initDebug(): void {
  const w = window as typeof window & { __SNIFFER_PANEL_EXPORT_LOGS__?: () => void };
  w.__SNIFFER_PANEL_EXPORT_LOGS__ = () => {
    logger.info('debug', 'export-logs', { count: buffer.length });
    downloadLogs();
  };

  // 页面与脚本自身的未捕获异常都记下来:注入层崩溃时这往往是唯一线索
  window.addEventListener('error', (e) => {
    logger.error('page', 'uncaught-error', { filename: e.filename, line: e.lineno }, e.error ?? e.message);
  });
  window.addEventListener('unhandledrejection', (e) => {
    logger.error('page', 'unhandled-rejection', undefined, e.reason);
  });
}
