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
        // 标题即搜索入口:参考脚本猫高曝光脚本的"品牌词｜功能词(技术词)"结构,
        // 覆盖用户最常搜的词——抓包 / 网络请求 / JSON。
        // 不要再往标题里堆协议名:脚本猫标题区宽度有限,过会长折成两行;fetch / XHR / SSE 放在描述与 tag 里同样可被索引
        name: '⚡接口抓包面板｜网络请求监控·JSON查看器',
        namespace: 'sniffer-panel',
        version: pkg.version,
        author: 'sniffer-panel',
        // 描述即搜索结果摘要(脚本猫/GreasyFork 均按此字段索引)。
        // 脚本猫标题区把 description 当纯文本一段渲染,不保留换行、不解析 Markdown,
        // 所以这里只写一句话 + 补齐协议关键词(fetch / XHR / SSE / DevTools),功能清单放到 userscript-description.md 的「功能」一节
        description:
          '网页右下角一键打开的迷你 Network 面板,不用开 DevTools:全量捕获 fetch / XHR 请求(SSE 流式接口也能看),JSON 树逐层展开、双击复制,一键复制 / 下载 / 导出 JSON,纯本地运行不上传。任意网站装上即用。',
        // 脚本图标:内联仓库内的 LOGO(public/logo/favicon-64.png,由 scripts/make-logo-assets.py 从 logo-master.png 缩放生成)
        icon: iconDataUrl,
        match: '*://*/*',
        'run-at': 'document-start',
        grant: 'none',
        // 不在 iframe 中运行,避免每个 iframe 重复 hook / 挂载面板 / 写 IndexedDB
        noframes: true,
        // 分类标签(脚本猫等脚本市场/管理器按此分类检索,会以 hashtag 形式展示),每个数组项输出一行 // @tag
        tag: ['网络抓包', '抓包工具', '网络请求', '接口调试', 'JSON查看', '开发者工具', 'fetch', 'XHR'],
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
