import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import monkey from 'vite-plugin-monkey';

// 用户脚本构建配置:产物为单文件 .user.js,Vue 与全部样式内联,离线可用

// LOGO 内联为 data URL:脚本管理器(脚本猫/Tampermonkey)面板无需访问外网即可渲染图标,
// 规避 GitHub Raw 不可达导致图标显示为字母占位符的问题
const iconDataUrl = `data:image/png;base64,${readFileSync(
  new URL('./public/logo/favicon-64.png', import.meta.url),
).toString('base64')}`;

// 版本号单一来源:package.json(扩展 manifest 的 version 也在构建时从这里注入)
const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8')) as {
  version: string;
};

export default defineConfig({
  // dev server 端口锁死 5277:monkey 默认 5173 与 hub-sync-web 撞车(面板注册表也用 CLI 参数再锁一次)
  server: {
    port: 5277,
    strictPort: true,
  },
  plugins: [
    vue(),
    tailwindcss(),
    monkey({
      entry: 'src/main.ts',
      userscript: {
        name: '接口抓包面板',
        namespace: 'sniffer-panel',
        version: pkg.version,
        author: 'sniffer-panel',
        description: '捕获页面 fetch/XHR 的 JSON 响应,内置查看面板;大响应体不受 DevTools 渲染限制',
        // 脚本图标:内联仓库内的 LOGO(public/logo/favicon-64.png,由 scripts/make-logo-assets.py 从 logo-master.png 缩放生成)
        icon: iconDataUrl,
        match: '*://*/*',
        'run-at': 'document-start',
        grant: 'none',
        // 不在 iframe 中运行,避免每个 iframe 重复 hook / 挂载面板 / 写 IndexedDB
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
