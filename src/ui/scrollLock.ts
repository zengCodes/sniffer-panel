/**
 * 宿主页面滚动锁:页面内抽屉打开期间生效。
 *
 * 为什么需要:
 * - 浏览器滚动条绘制在布局视口之外,fixed 元素(哪怕 right:0)盖不住它,抽屉一打开滚动条就贴着面板边缘露出来;
 * - 面板内滚动到底后,剩余滚动会沿滚动链传给 document,整页跟着动、滚动条跟着走。
 * 打开期间把 html/body 的 overflow 锁成 hidden:滚动条消失,页面不再跟随面板滚动;
 * 关闭时按原内联值还原,不在宿主页面上留痕迹。
 *
 * 用内联 !important:部分站点写 `html{overflow:auto!important}` 这类规则,
 * 只有内联 important 能压住(与 mount.ts 里宿主样式的处理同一个理由)。
 *
 * 滚动条消失会让可用宽度多出 gap 像素,用等量 padding-right 补偿,避免页面内容横向跳动。
 * 代价:页面里 fixed 定位的元素会跟着视口变化移动 gap 像素,这是所有滚动锁方案的共有局限。
 */
interface DeclSnapshot {
  value: string;
  priority: string;
}

interface Snapshot {
  htmlOverflow: DeclSnapshot;
  htmlPaddingRight: DeclSnapshot;
  bodyOverflow: DeclSnapshot | null;
}

let depth = 0;
let saved: Snapshot | null = null;

function readDecl(el: HTMLElement, prop: string): DeclSnapshot {
  return { value: el.style.getPropertyValue(prop), priority: el.style.getPropertyPriority(prop) };
}

/** 原内联值原样写回;原本没有该声明时直接移除,回到样式表定义的状态 */
function writeDecl(el: HTMLElement, prop: string, snap: DeclSnapshot): void {
  if (snap.value) el.style.setProperty(prop, snap.value, snap.priority);
  else el.style.removeProperty(prop);
}

/** 引用计数:多个入口先后开关时不会互相解锁 */
export function lockPageScroll(): void {
  depth += 1;
  if (depth > 1) return;

  const html = document.documentElement;
  const body = document.body;
  // 滚动条宽度:经典滚动条下 innerWidth 与 clientWidth 的差;overlay 滚动条(macOS / 移动端)为 0
  const gap = Math.max(0, window.innerWidth - html.clientWidth);

  saved = {
    htmlOverflow: readDecl(html, 'overflow'),
    htmlPaddingRight: readDecl(html, 'padding-right'),
    bodyOverflow: body ? readDecl(body, 'overflow') : null,
  };

  html.style.setProperty('overflow', 'hidden', 'important');
  if (gap > 0) {
    // 页面可能已有 padding-right,叠加而不是覆盖
    const basePad = parseFloat(getComputedStyle(html).paddingRight) || 0;
    html.style.setProperty('padding-right', `${basePad + gap}px`, 'important');
  }
  // 少数站点把滚动放在 body 上(html 已 hidden),一并锁住;它的滚动条不占 html 布局宽度,无需补偿
  body?.style.setProperty('overflow', 'hidden', 'important');
}

export function unlockPageScroll(): void {
  depth = Math.max(0, depth - 1);
  if (depth > 0 || !saved) return;

  const snap = saved;
  saved = null;

  const html = document.documentElement;
  writeDecl(html, 'overflow', snap.htmlOverflow);
  writeDecl(html, 'padding-right', snap.htmlPaddingRight);
  if (document.body && snap.bodyOverflow) writeDecl(document.body, 'overflow', snap.bodyOverflow);
}
