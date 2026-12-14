import { computed, reactive, ref, watch } from 'vue';
import { logger } from '../debug';

/** 主题模式:深色 / 浅色 / 跟随系统 */
export type ThemeMode = 'dark' | 'light' | 'auto';
/** 强调色预设 */
export type ThemeAccent = 'blue' | 'violet' | 'teal' | 'orange';

export const THEME_MODES: readonly ThemeMode[] = ['dark', 'light', 'auto'];
export const THEME_ACCENTS: readonly ThemeAccent[] = ['blue', 'violet', 'teal', 'orange'];

export interface SnifferSettings {
  /** 捕获开关:关闭后不记录新请求(不影响页面本身) */
  capture: boolean;
  /**
   * 持久化开关:默认关闭。开启后响应体会明文写入本源 IndexedDB,
   * 同源页面脚本可读取(indexedDB.databases() 可枚举库名),仅在可信环境开启。
   */
  persist: boolean;
  /** Headers 视图中显示敏感头明文(仅当前视图,内存数据;落库/导出始终掩码) */
  showSecrets: boolean;
  /** 主题模式,默认深色(与历史版本一致) */
  mode: ThemeMode;
  /** 强调色 */
  accent: ThemeAccent;
  /** 页面内抽屉的宽度(px):MVT 这类多栏内容可以拖到接近全屏 */
  panelWidth: number;
}

const KEY = 'sniffer-panel:settings';
/** 抽屉默认宽度:够放下「列表 + 一般 JSON 详情」,更宽的内容靠用户拖拽或独立窗口 */
export const DEFAULT_PANEL_WIDTH = 840;
const DEFAULTS: SnifferSettings = {
  capture: true,
  persist: false,
  showSecrets: false,
  mode: 'dark',
  accent: 'blue',
  panelWidth: DEFAULT_PANEL_WIDTH,
};

/** 枚举字段只接受预设值,防止手改 localStorage 后出现未知主题 */
function pick<T extends string>(list: readonly T[], v: unknown, fallback: T): T {
  return list.includes(v as T) ? (v as T) : fallback;
}

function load(): SnifferSettings {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULTS };
    const saved = JSON.parse(raw) as Partial<SnifferSettings>;
    // 宽度可能被手改成负数/字符串,这里只接受有限正数;范围交给渲染时按视口夹取
    const width = Number(saved.panelWidth);
    return {
      ...DEFAULTS,
      ...saved,
      mode: pick(THEME_MODES, saved.mode, DEFAULTS.mode),
      accent: pick(THEME_ACCENTS, saved.accent, DEFAULTS.accent),
      panelWidth: Number.isFinite(width) && width > 0 ? Math.round(width) : DEFAULTS.panelWidth,
    };
  } catch {
    logger.warn('settings', 'load-failed');
    return { ...DEFAULTS };
  }
}

export const settings = reactive<SnifferSettings>(load());

watch(
  settings,
  () => {
    try {
      localStorage.setItem(KEY, JSON.stringify(settings));
    } catch {
      /* 隐私模式等场景静默失败 */
    }
  },
  { deep: true },
);

const LIGHT_QUERY = '(prefers-color-scheme: light)';

/** 系统是否为浅色外观;matchMedia 不可用时视为深色 */
const systemLight = ref(
  typeof matchMedia === 'function' ? matchMedia(LIGHT_QUERY).matches : false,
);
if (typeof matchMedia === 'function') {
  matchMedia(LIGHT_QUERY).addEventListener('change', (e) => (systemLight.value = e.matches));
}

/** 实际生效的模式:auto 时跟随系统,否则取用户所选 */
export const resolvedMode = computed<'dark' | 'light'>(() =>
  settings.mode === 'auto' ? (systemLight.value ? 'light' : 'dark') : settings.mode,
);

/**
 * 绑到各根节点(浮动按钮 / 面板 / 提示条)上的主题属性:
 * main.css 按 [data-sp-mode] / [data-sp-accent] 切换主题变量,面板与独立窗口两处宿主实时同步。
 */
export const themeAttrs = computed<Record<string, string>>(() => ({
  'data-sp-mode': resolvedMode.value,
  'data-sp-accent': settings.accent,
}));
