import { reactive, watch } from 'vue';
import { logger } from '../debug';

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
}

const KEY = 'sniffer-panel:settings';
const DEFAULTS: SnifferSettings = { capture: true, persist: false, showSecrets: false };

function load(): SnifferSettings {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULTS };
    return { ...DEFAULTS, ...(JSON.parse(raw) as Partial<SnifferSettings>) };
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
