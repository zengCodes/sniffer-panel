import { onBeforeUnmount, onMounted, ref, useTemplateRef } from 'vue';
import { logger } from '../debug';

/**
 * 浮动"抓包"按钮的拖动逻辑。
 * - 位置以"按钮中心点的视口坐标"记录,按钮宽度变化(未读角标出现/消失)时位置不漂移;
 * - 按住拖动超过阈值才算拖动,否则松手视为点击(打开面板),两种操作互不干扰;
 * - 拖动结束后位置写入 localStorage,刷新/下次打开页面仍在原处;窗口缩小时自动夹回视口内。
 */
const KEY = 'sniffer-panel:fab-pos';
/** 按钮距视口边缘的最小留白(px) */
const EDGE = 8;
/** 判定为拖动的最小位移(px),以内视为点击 */
const DRAG_THRESHOLD = 4;

interface FabPos {
  x: number;
  y: number;
}

function loadPos(): FabPos | null {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const p = JSON.parse(raw) as Partial<FabPos>;
    return typeof p.x === 'number' && typeof p.y === 'number' ? { x: p.x, y: p.y } : null;
  } catch {
    return null;
  }
}

function savePos(p: FabPos | null): void {
  try {
    if (p) localStorage.setItem(KEY, JSON.stringify(p));
    else localStorage.removeItem(KEY);
  } catch {
    /* 隐私模式等场景静默失败 */
  }
}

/** 把中心点夹到视口内(视口比按钮还窄时退化为居中,保证不丢失按钮) */
function clampToViewport(p: FabPos, w: number, h: number): FabPos {
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const halfW = w / 2;
  const halfH = h / 2;
  const clamp = (v: number, half: number, size: number): number => {
    const lo = Math.min(EDGE + half, size / 2);
    const hi = Math.max(size - EDGE - half, size / 2);
    return Math.min(Math.max(v, lo), hi);
  };
  return { x: clamp(p.x, halfW, vw), y: clamp(p.y, halfH, vh) };
}

export function useFabDrag(onTap: () => void) {
  /** 按钮元素(模板里 ref="btn"):用于量取当前尺寸 */
  const btn = useTemplateRef<HTMLElement>('btn');
  /** 已保存的位置;null 表示默认位置(右下角) */
  const pos = ref<FabPos | null>(loadPos());
  /** 是否正在拖动(模板据此切换光标、关闭过渡动画) */
  const dragging = ref(false);

  let el: HTMLElement | null = null;
  let start = { x: 0, y: 0 };
  let origin = { x: 0, y: 0 };
  let size = { w: 0, h: 0 };
  let moved = false;

  function measure(): DOMRect | null {
    return btn.value ? btn.value.getBoundingClientRect() : null;
  }

  /** 按 pos 设定的位置重新夹取(窗口尺寸变化、初次挂载时调用) */
  function keepInViewport(): void {
    if (!pos.value) return;
    const r = measure();
    if (!r) return;
    pos.value = clampToViewport(pos.value, r.width, r.height);
  }

  function onPointerDown(e: PointerEvent): void {
    if (!e.isPrimary || e.button !== 0) return;
    el = e.currentTarget as HTMLElement;
    const r = el.getBoundingClientRect();
    size = { w: r.width, h: r.height };
    origin = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
    start = { x: e.clientX, y: e.clientY };
    moved = false;
    // 指针捕获:指针移出按钮、甚至移出窗口后仍持续收到 move/up
    el.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: PointerEvent): void {
    if (!el) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (!moved) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD) return;
      moved = true;
      dragging.value = true;
    }
    pos.value = clampToViewport({ x: origin.x + dx, y: origin.y + dy }, size.w, size.h);
  }

  function onPointerUp(): void {
    if (!el) return;
    if (moved) {
      savePos(pos.value);
      logger.debug('ui', 'fab-dragged', pos.value ?? undefined);
    }
    el = null;
    dragging.value = false;
  }

  function onPointerCancel(): void {
    el = null;
    dragging.value = false;
  }

  /** 拖动结束后浏览器仍会派发一次 click,这里拦掉,避免"拖一下就把面板打开" */
  function onClick(e: MouseEvent): void {
    if (moved) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    onTap();
  }

  /** 右键复位:回到默认右下角 */
  function resetPos(): void {
    pos.value = null;
    savePos(null);
  }

  onMounted(() => {
    keepInViewport();
    window.addEventListener('resize', keepInViewport);
  });
  onBeforeUnmount(() => window.removeEventListener('resize', keepInViewport));

  return { pos, dragging, onPointerDown, onPointerMove, onPointerUp, onPointerCancel, onClick, resetPos };
}
