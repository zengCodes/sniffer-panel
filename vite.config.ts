import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import monkey from 'vite-plugin-monkey';
import { remToPx } from './scripts/postcss-rem-to-px.ts';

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
  // 面板 CSS 里的 rem 统一折算成 px:rem 始终相对宿主页面 <html> 的字号,
  // Shadow DOM 挡不住,站点改根字号会连带缩放面板(见 scripts/postcss-rem-to-px.ts)
  css: {
    postcss: { plugins: [remToPx()] },
  },
  plugins: [
    vue(),
    tailwindcss(),
    monkey({
      entry: 'src/main.ts',
      userscript: {
        // 标题即搜索入口:参考脚本猫高曝光脚本的"品牌词｜功能词(技术词)"结构,
        // 覆盖用户最常搜的词——抓包 / 网络请求 / JSON。
        // 不要再往标题里堆协议名:脚本猫标题区宽度有限,过会长折成两行;fetch / XHR / SSE 放在描述与 tag 里同样可被索引
        name: '⚡接口抓包面板｜网络请求监控·JSON查看器',
        namespace: 'sniffer-panel',
        version: pkg.version,
        author: 'sniffer-panel',
        // 描述即搜索结果摘要(脚本猫/GreasyFork 均按此字段索引)。
        // 脚本猫标题区把 description 当纯文本一段渲染,不保留换行、不解析 Markdown(emoji 是普通字符,可以正常显示),
        // 所以用「emoji 图标 + 短语 ｜ 分隔」的形式分块;差异化卖点(大 JSON 搜索)放最前面。
        // 功能清单完整版在 userscript-description.md 的「功能特性」一节
        description:
          '🔎 大 JSON 也能秒搜:30MB+ 响应体 Ctrl+F 直接搜,支持正则 / 仅键 / 仅值,结果带 JSONPath 逐个跳转 ｜ 🌳 JSON 树逐层展开、双击复制 ｜ 🔍 fetch / XHR / SSE 全量捕获 ｜ 📦 一键导出 JSON ｜ 🛡️ 纯本地不上传 ｜ ⚡ 右下角一键打开,不用开 DevTools,任意网站装上即用。',
        // 脚本图标:内联仓库内的 LOGO(public/logo/favicon-64.png,由 scripts/make-logo-assets.py 从 logo-master.png 缩放生成)
        icon: iconDataUrl,
        match: '*://*/*',
        'run-at': 'document-start',
        grant: 'none',
        // 不在 iframe 中运行,避免每个 iframe 重复 hook / 挂载面板 / 写 IndexedDB
        noframes: true,
        // 分类标签(脚本猫等脚本市场/管理器按此分类检索,会以 hashtag 形式展示),每个数组项输出一行 // @tag
        tag: ['网络抓包', '抓包工具', '网络请求', '接口调试', 'JSON查看', 'JSON搜索', '开发者工具', 'fetch', 'XHR'],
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
