export function fmtBytes(n: number): string {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(2)} MB`;
}

export function fmtDuration(ms: number): string {
  if (ms < 1000) return `${ms}ms`;
  return `${(ms / 1000).toFixed(2)}s`;
}

export function relTime(ts: number): string {
  const diff = Date.now() - ts;
  if (diff < 60_000) return '刚刚';
  if (diff < 3_600_000) return `${Math.floor(diff / 60_000)} 分钟前`;
  if (diff < 86_400_000) return `${Math.floor(diff / 3_600_000)} 小时前`;
  return new Date(ts).toLocaleTimeString();
}

/** 方法 / 状态码徽标配色走主题语义色,深浅模式自动切换对比度 */
export function methodClass(m: string): string {
  switch (m) {
    case 'GET':
      return 'bg-sp-ok/15 text-sp-ok';
    case 'POST':
      return 'bg-sp-info/15 text-sp-info';
    case 'PUT':
    case 'PATCH':
      return 'bg-sp-warn/15 text-sp-warn';
    case 'DELETE':
      return 'bg-sp-err/15 text-sp-err';
    default:
      return 'bg-sp-ghost/15 text-sp-muted';
  }
}

export function statusClass(s: number): string {
  if (s >= 200 && s < 300) return 'bg-sp-ok/15 text-sp-ok';
  if (s >= 300 && s < 400) return 'bg-sp-info/15 text-sp-info';
  if (s >= 400 && s < 500) return 'bg-sp-warn/15 text-sp-warn';
  if (s >= 500) return 'bg-sp-err/15 text-sp-err';
  return 'bg-sp-ghost/15 text-sp-muted';
}

/** 只取路径部分展示,完整 URL 放 title */
export function shortUrl(u: string): string {
  try {
    const p = new URL(u);
    return p.pathname + p.search;
  } catch {
    return u;
  }
}

/** 清洗下载文件名(可能来自 URL 尾段等不可信输入):去掉路径分隔/控制字符并限长 */
export function safeFileName(name: string, fallback = 'download'): string {
  const cleaned = name.replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').trim().slice(0, 120);
  return cleaned || fallback;
}

export function downloadText(name: string, text: string, mime = 'application/json'): void {
  const blob = new Blob([text], { type: `${mime};charset=utf-8` });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}

/**
 * 面板当前所在的"焦点窗口":页面内为 null(用当前 window);面板弹出到独立窗口后,
 * 复制等操作在弹出窗口内触发,剪贴板 / execCommand 都要求焦点文档,必须用该窗口的对象。
 */
let activeView: Window | null = null;
export function setActiveView(view: Window | null): void {
  activeView = view;
}

export async function copyText(text: string): Promise<boolean> {
  const view = activeView ?? window;
  try {
    await view.navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = view.document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;opacity:0;';
      view.document.body.appendChild(ta);
      ta.select();
      const ok = view.document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}
