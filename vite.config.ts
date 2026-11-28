import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import monkey from 'vite-plugin-monkey';

// 鐢ㄦ埛鑴氭湰鏋勫缓閰嶇疆:浜х墿涓哄崟鏂囦欢 .user.js,Vue 涓庡叏閮ㄦ牱寮忓唴鑱?绂荤嚎鍙敤
export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    monkey({
      entry: 'src/main.ts',
      userscript: {
        name: 'API Sniffer Panel',
        namespace: 'sniffer-panel',
        version: '0.1.2',
        author: 'sniffer-panel',
        description: '鎹曡幏椤甸潰 fetch/XHR 鐨?JSON 鍝嶅簲,鍐呯疆鏌ョ湅闈㈡澘;澶у搷搴斾綋涓嶅彈 DevTools 娓叉煋闄愬埗',
        // 鑴氭湰鍥炬爣:鎸囧悜浠撳簱鍐呯殑 LOGO(public/logo/favicon-128.png,鐢?scripts/make-logo-assets.py 浠?logo-master.png 缂╂斁鐢熸垚)
        icon: 'https://raw.githubusercontent.com/zengCodes/sniffer-panel/main/public/logo/favicon-128.png',
        match: '*://*/*',
        'run-at': 'document-start',
        grant: 'none',
        // 涓嶅湪 iframe 涓繍琛?閬垮厤姣忎釜 iframe 閲嶅 hook / 鎸傝浇闈㈡澘 / 鍐?IndexedDB
        noframes: true,
        license: 'MIT',
        // 浠撳簱淇℃伅:闈㈡澘"鏀寔/涓婚〉"鍏ュ彛 + 鑴氭湰绠＄悊鍣ㄨ嚜鍔ㄦ洿鏂板湴鍧€(鎸囧悜 GitHub Raw 鐨勬瀯寤轰骇鐗?
        homepageURL: 'https://github.com/zengCodes/sniffer-panel',
        supportURL: 'https://github.com/zengCodes/sniffer-panel/issues',
        downloadURL:
          'https://raw.githubusercontent.com/zengCodes/sniffer-panel/main/dist/sniffer-panel.user.js',
        updateURL:
          'https://raw.githubusercontent.com/zengCodes/sniffer-panel/main/dist/sniffer-panel.user.js',
      },
      build: {
        fileName: 'sniffer-panel.user.js',
      },
    }),
  ],
});
