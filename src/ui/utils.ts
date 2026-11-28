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

export function methodClass(m: string): string {
  switch (m) {
    case 'GET':
      return 'bg-emerald-500/15 text-emerald-400';
    case 'POST':
      return 'bg-sky-500/15 text-sky-400';
    case 'PUT':
    case 'PATCH':
      return 'bg-amber-500/15 text-amber-400';
    case 'DELETE':
      return 'bg-rose-500/15 text-rose-400';
    default:
      return 'bg-zinc-500/15 text-zinc-400';
  }
}

export function statusClass(s: number): string {
  if (s >= 200 && s < 300) return 'bg-emerald-500/15 text-emerald-400';
  if (s >= 300 && s < 400) return 'bg-sky-500/15 text-sky-400';
  if (s >= 400 && s < 500) return 'bg-amber-500/15 text-amber-400';
  if (s >= 500) return 'bg-rose-500/15 text-rose-400';
  return 'bg-zinc-500/15 text-zinc-400';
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

export async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.cssText = 'position:fixed;opacity:0;';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      ta.remove();
      return ok;
    } catch {
      return false;
    }
  }
}
