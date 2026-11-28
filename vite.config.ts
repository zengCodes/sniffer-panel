import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import monkey from 'vite-plugin-monkey';

// 用户脚本构建配置:产物为单文件 .user.js,Vue 与全部样式内联,离线可用
export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    monkey({
      entry: 'src/main.ts',
      userscript: {
        name: 'API Sniffer Panel',
        namespace: 'sniffer-panel',
        version: '0.1.1',
        author: 'sniffer-panel',
        description: '捕获页面 fetch/XHR 的 JSON 响应,内置查看面板;大响应体不受 DevTools 渲染限制',
        // 脚本图标:指向仓库内的 LOGO(public/logo/favicon-128.png,由 scripts/make-logo-assets.py 从 logo-master.png 缩放生成)
        icon: 'https://raw.githubusercontent.com/zengCodes/sniffer-panel/main/public/logo/favicon-128.png',
        match: '*://*/*',
        'run-at': 'document-start',
        grant: 'none',
        // 不在 iframe 中运行:避免每个 iframe 重复 hook / 挂载面板 / 写 IndexedDB
        noframes: true,
        license: 'MIT',
        // 仓库信息:面板"支持/主页"入口 + 脚本管理器自动更新地址(指向 GitHub Raw 的构建产物)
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
