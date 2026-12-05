<script setup lang="ts">
import { computed, ref } from 'vue';
import { store } from '../store/records';
import { settings, themeAttrs } from '../store/settings';
import { openPopout, popout } from './popout';
import { useFabDrag } from './dragFab';
// 面板内嵌 LOGO(64px,构建时内联为 data URL,不依赖外链)
import logoUrl from '../assets/logo-64.png';
import Panel from './Panel.vue';

/** 轻量提示(仅用于"弹出窗口被拦截"这类一次性反馈),定时自动消失 */
const notice = ref('');
let noticeTimer: ReturnType<typeof setTimeout> | undefined;
function toast(message: string, ms = 4000): void {
  notice.value = message;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => (notice.value = ''), ms);
}

/** 点击浮动按钮:面板已弹出时聚焦独立窗口,否则打开页面内抽屉 */
function onFabTap(): void {
  if (popout.open) {
    openPopout();
    return;
  }
  store.open = true;
  store.unread = 0;
}

/** 页面内抽屉 → 独立窗口 */
function requestPopout(): void {
  if (openPopout()) {
    store.open = false;
    store.unread = 0;
  } else {
    toast('独立窗口被浏览器拦截:请在本站点允许"弹出式窗口"后重试');
  }
}

const {
  pos,
  dragging,
  onPointerDown,
  onPointerMove,
  onPointerUp,
  onPointerCancel,
  onClick: onFabClick,
  resetPos,
} = useFabDrag(onFabTap);

const fabTitle = computed(() => {
  if (popout.open) return '面板已弹出为独立窗口,点击聚焦';
  const base = settings.capture ? '点击打开抓包面板' : '捕获已暂停,点击打开面板';
  return `${base}(可拖动,右键复位)`;
});
</script>

<template>
  <!-- 浮动入口:可拖动,位置记忆;默认停在右下角。
       w-max + nowrap:拖动后用 left/top 定位,贴近视口右缘时可用宽度不足,浏览器会把按钮压窄换行,
       固定为内容宽度后尺寸恒定,边界夹取(按下时量到的尺寸)才准确 -->
  <button
    ref="btn"
    type="button"
    class="fixed z-[2147483647] flex w-max select-none items-center gap-2 rounded-full bg-sp-bg/90 py-2.5 pr-4 pl-4 text-sm text-sp-fg shadow-lg shadow-black/40 ring-1 ring-sp-border backdrop-blur touch-none whitespace-nowrap"
    :class="[
      pos ? '-translate-x-1/2 -translate-y-1/2' : 'right-5 bottom-5',
      dragging ? 'cursor-grabbing transition-none' : 'cursor-grab transition-all hover:scale-105 hover:bg-sp-elev/90 active:scale-95',
      settings.capture ? '' : 'opacity-70',
    ]"
    v-bind="themeAttrs"
    :style="pos ? { left: `${pos.x}px`, top: `${pos.y}px` } : undefined"
    :title="fabTitle"
    @pointerdown="onPointerDown"
    @pointermove="onPointerMove"
    @pointerup="onPointerUp"
    @pointercancel="onPointerCancel"
    @click="onFabClick"
    @contextmenu.prevent="resetPos"
  >
    <img :src="logoUrl" alt="" class="h-5 w-5 shrink-0" draggable="false" />
    <span class="text-sm font-medium">抓包</span>
    <span
      v-if="store.unread"
      :key="store.unread"
      class="sp-pop flex h-5 min-w-5 items-center justify-center rounded-full bg-sp-accent px-1.5 text-[11px] font-bold text-sp-on-accent"
    >
      {{ store.unread > 99 ? '99+' : store.unread }}
    </span>
  </button>

  <!-- 一次性提示(顶部居中);v-bind 主题属性:它在面板外,需要自己带一份主题变量 -->
  <div
    v-if="notice"
    v-bind="themeAttrs"
    class="pointer-events-none fixed top-6 left-1/2 z-[2147483647] -translate-x-1/2 rounded-lg bg-sp-input px-3 py-1.5 text-xs text-sp-fg shadow-lg shadow-black/40 ring-1 ring-sp-border"
  >
    {{ notice }}
  </div>

  <!-- 面板抽屉:面板弹出为独立窗口期间不渲染 -->
  <Transition name="sp-drawer">
    <Panel v-if="store.open && !popout.open" @popout="requestPopout" />
  </Transition>
</template>
