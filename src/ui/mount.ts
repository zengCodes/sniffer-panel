import { createApp } from 'vue';
import App from './App.vue';
import { store } from '../store/records';
import { logger } from '../debug';

/**
 * 面板内需要阻止冒泡到页面的事件。
 * Shadow DOM 只隔离样式,事件默认 composed 会穿透 shadow 边界,
 * 不拦截的话页面脚本可以监听面板里的按键输入、复制动作等。
 * 注意:页面在 window/document 上的捕获阶段监听无法拦截,这是页面上下文脚本的固有限度。
 */
const MUTED_EVENTS = [
  'keydown',
  'keyup',
  'input',
  'change',
  'compositionstart',
  'compositionupdate',
  'compositionend',
  'copy',
  'cut',
  'paste',
  'contextmenu',
  'mousedown',
  'mouseup',
  'mousemove',
  'mouseover',
  'wheel',
  'click',
  'dblclick',
  'touchstart',
  'touchend',
  'focusin',
  'focusout',
] as const;

/**
 * 将面板挂载到 Shadow DOM,与页面样式完全隔离:
 * - host 挂在 documentElement 上,避免被 SPA 重渲染时连带清除
 * - host 零尺寸 + all:initial,内部元素以 fixed 定位到视口
 */
export function mountPanel(css: string): void {
  logger.debug('ui', 'mount-start');
  if (document.getElementById('sniffer-panel-host')) {
    logger.warn('ui', 'already-mounted', { href: location.href });
    return;
  }

  const host = document.createElement('div');
  host.id = 'sniffer-panel-host';
  host.style.cssText = 'all:initial;position:fixed;top:0;left:0;width:0;height:0;z-index:2147483647;';
  (document.documentElement || document.body).appendChild(host);
  logger.debug('ui', 'host-appended');

  const root = host.attachShadow({ mode: 'open' });
  const style = document.createElement('style');
  style.textContent = css;
  const app = document.createElement('div');
  root.appendChild(style);
  root.appendChild(app);

  // 事件隔离:面板内事件截停在 host,不再冒泡到页面
  for (const type of MUTED_EVENTS) {
    host.addEventListener(type, (e) => e.stopPropagation());
  }
  // Escape 关闭:面板内按键已被上面的隔离截停在 host,需在这里处理
  host.addEventListener('keydown', (e) => {
    if ((e as KeyboardEvent).key === 'Escape') store.open = false;
  });

  createApp(App).mount(app);
  logger.debug('ui', 'vue-mounted');
}
