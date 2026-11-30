import { createApp, h, reactive, watch } from 'vue';
import { logger } from '../debug';
import { store } from '../store/records';
import { resolvedMode } from '../store/settings';
import { setActiveView } from './utils';
import { attachShadowPanel } from './mount';
import Panel from './Panel.vue';
import panelCss from './main.css?inline';
import logoUrl from '../assets/logo-64.png';

/**
 * 面板的"独立窗口"形态:点标题栏的弹出按钮,把面板渲染到 window.open 出来的窗口里。
 * - 窗口是普通浏览器窗口,可以拖到任意位置/其他屏幕,与页面并排对照着看;
 * - 面板代码仍运行在本页面的 JS 上下文里(records / settings 是同一份单例),两边实时同步;
 * - 页面导航/关闭时窗口随之关闭(内存记录本来就随页面销毁,留着只会是一张"僵尸"界面)。
 */
export const popout = reactive({
  /** 独立窗口是否存活;为 true 时页面内抽屉不渲染,浮动按钮点击改为聚焦该窗口 */
  open: false,
});

/** 窗口名固定:同名窗口重复弹出时复用,不会越点越多 */
const WINDOW_NAME = 'sniffer-panel-popout';
const WINDOW_FEATURES = 'popup,width=960,height=720';
const HOST_ID = 'sniffer-panel-popout-host';

/** 独立窗口 html 的底色:面板铺满窗口后基本被盖住,这里只负责首帧与面板缩放时不露白/露黑。须与 main.css 的 --sp-bg 保持一致 */
function docBg(mode: 'dark' | 'light'): string {
  return mode === 'light' ? '#ffffff' : '#09090b';
}

// 切换主题时同步独立窗口底色(面板本体由 Shadow DOM 内的主题变量驱动,无需处理)
watch(resolvedMode, (mode) => {
  if (popWin && !popWin.closed) popWin.document.documentElement.style.background = docBg(mode);
});

let popWin: Window | null = null;
let popApp: ReturnType<typeof createApp> | null = null;

function teardown(): void {
  popApp?.unmount();
  popApp = null;
  popWin = null;
  popout.open = false;
  setActiveView(null);
}

/** 关闭独立窗口(窗口已不在时仅清理内部状态) */
export function closePopout(): void {
  const win = popWin;
  teardown();
  win?.close();
}

/** 把独立窗口收回到页面内抽屉 */
export function dockPopout(): void {
  closePopout();
  store.open = true;
}

/**
 * 把面板弹出到独立窗口。必须在用户点击的调用链里执行,否则会被浏览器当成弹窗广告拦截。
 * @returns false 表示被浏览器拦截(window.open 返回 null),调用方给出提示
 */
export function openPopout(): boolean {
  if (popWin && !popWin.closed) {
    popWin.focus();
    return true;
  }
  // 清理上一轮的残留状态(例如窗口被导航后 unload 没来得及触发)
  teardown();

  const win = window.open('about:blank', WINDOW_NAME, WINDOW_FEATURES);
  if (!win) {
    logger.warn('ui', 'popout-blocked');
    return false;
  }

  let doc: Document;
  try {
    // 同名窗口可能是之前残留的(页面刷新前的旧窗口):显式导航到空白页,拿到干净的文档
    doc = win.document;
    doc.title = '接口抓包面板';
    doc.documentElement.style.cssText = `height:100%;background:${docBg(resolvedMode.value)};`;
    doc.body.style.cssText = 'margin:0;height:100%;overflow:hidden;';
    const icon = doc.createElement('link');
    icon.rel = 'icon';
    icon.href = logoUrl;
    doc.head.appendChild(icon);

    const app = attachShadowPanel(doc, panelCss, HOST_ID, 'position:fixed;inset:0;');
    app.style.cssText = 'width:100%;height:100%;';
    // Escape 关闭:与页面内抽屉一致(按键事件已在 host 处被截停)
    app.addEventListener('keydown', (e) => {
      if ((e as KeyboardEvent).key === 'Escape') closePopout();
    });
    popApp = createApp({
      render: () => h(Panel, { popout: true, onDock: dockPopout, onClose: closePopout }),
    });
    popApp.mount(app);
  } catch (e) {
    logger.error('ui', 'popout-render-failed', undefined, e);
    win.close();
    return false;
  }

  popWin = win;
  popout.open = true;
  // 面板里的复制/下载等操作在弹出窗口内触发,需要用该窗口的 navigator/document
  setActiveView(win);
  win.addEventListener('unload', () => {
    logger.debug('ui', 'popout-unload');
    teardown();
  });
  logger.debug('ui', 'popout-open');
  return true;
}

// 页面卸载(刷新 / 跳转 / 关闭标签页)时收掉独立窗口
window.addEventListener('pagehide', () => {
  if (popout.open) {
    logger.debug('ui', 'popout-pagehide');
    closePopout();
  }
});
