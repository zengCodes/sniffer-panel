<script setup lang="ts">
import { ref } from 'vue';
import { settings, THEME_MODES, THEME_ACCENTS } from '../store/settings';

/**
 * 主题菜单:外观(深色 / 浅色 / 跟随系统)+ 强调色(四个预设)。
 * 选择直接写 settings,App 根节点把 resolvedMode / accent 绑成 data 属性驱动样式变量。
 */
const open = ref(false);

const MODE_LABEL: Record<(typeof THEME_MODES)[number], string> = {
  dark: '深色',
  light: '浅色',
  auto: '跟随系统',
};
/** 色点展示色(不随模式变,只用于选中) */
const ACCENT_COLOR: Record<(typeof THEME_ACCENTS)[number], string> = {
  blue: '#3b82f6',
  violet: '#8b5cf6',
  teal: '#14b8a6',
  orange: '#f97316',
};
const ACCENT_LABEL: Record<(typeof THEME_ACCENTS)[number], string> = {
  blue: '蓝',
  violet: '紫',
  teal: '青',
  orange: '橙',
};

function pickMode(m: (typeof THEME_MODES)[number]): void {
  settings.mode = m;
}
</script>

<template>
  <div class="relative shrink-0">
    <button
      title="主题:外观与强调色"
      class="flex h-8 w-8 cursor-pointer items-center justify-center rounded-md transition-colors"
      :class="open ? 'bg-sp-hover text-sp-fg' : 'text-sp-muted hover:bg-sp-hover hover:text-sp-fg'"
      @click="open = !open"
    >
      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
        <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
        <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
        <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
        <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
      </svg>
    </button>

    <template v-if="open">
      <!-- 透明遮罩:点任意处关闭;面板事件已被 mount.ts 截停,不会漏到页面 -->
      <div class="fixed inset-0 z-10" @click="open = false"></div>

      <div class="absolute top-full right-0 z-20 mt-1.5 w-44 rounded-lg border border-sp-border bg-sp-elev p-2 shadow-xl" @click.stop>
        <div class="mb-1.5 px-1 text-[10px] font-semibold tracking-wider text-sp-faint uppercase">外观</div>
        <div class="grid grid-cols-3 gap-1">
          <button
            v-for="m in THEME_MODES"
            :key="m"
            class="flex cursor-pointer flex-col items-center gap-1 rounded-md px-1 py-1.5 text-[10px] transition-colors"
            :class="settings.mode === m ? 'bg-sp-accent-soft text-sp-accent-fg' : 'text-sp-muted hover:bg-sp-hover hover:text-sp-fg'"
            @click="pickMode(m)"
          >
            <svg class="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <template v-if="m === 'dark'">
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </template>
              <template v-else-if="m === 'light'">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
              </template>
              <template v-else>
                <rect width="20" height="14" x="2" y="3" rx="2" /><line x1="8" x2="16" y1="21" y2="21" /><line x1="12" x2="12" y1="17" y2="21" />
              </template>
            </svg>
            {{ MODE_LABEL[m] }}
          </button>
        </div>

        <div class="mt-2.5 mb-1.5 px-1 text-[10px] font-semibold tracking-wider text-sp-faint uppercase">强调色</div>
        <div class="flex items-center gap-2 px-1 pb-0.5">
          <button
            v-for="a in THEME_ACCENTS"
            :key="a"
            :title="`强调色:${ACCENT_LABEL[a]}`"
            class="h-5 w-5 cursor-pointer rounded-full ring-2 ring-offset-2 ring-offset-sp-elev transition-transform hover:scale-110"
            :class="settings.accent === a ? 'ring-sp-fg' : 'ring-transparent'"
            :style="{ background: ACCENT_COLOR[a] }"
            @click="settings.accent = a"
          ></button>
        </div>
      </div>
    </template>
  </div>
</template>
