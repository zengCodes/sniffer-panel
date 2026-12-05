import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import vue from '@vitejs/plugin-vue';
import tailwindcss from '@tailwindcss/vite';
import { remToPx } from './scripts/postcss-rem-to-px.ts';

// 浏览器扩展构建配置(MV3):产物为 dist-extension/ 解包目录,
// 再由 scripts/pack-extension.mjs 打成 dist-extension.zip(商店发布格式)。
// 与 vite.config.ts 共用入口 src/main.ts;manifest 声明 world: "MAIN",
// content script 直接跑在页面上下文,行为与油猴 @grant none 完全一致,业务源码零改动。
// 兼容 Chromium 111+;Firefox 的 MV3 MAIN world 需 128+,不在支持范围。

const pkg = JSON.parse(
  readFileSync(new URL('./package.json', import.meta.url), 'utf8'),
) as { version: string };

// 拷贝 manifest 与图标到 dist-extension/。version 以 package.json 为单一来源
// (manifest 模板里是 0.0.0 占位,构建时覆盖);图标从 public/logo 的 favicon 系列拷入,
// 48px 由 scripts/make-logo-assets.py 生成,缺失时用 64px 兜底(浏览器自动缩放)。
function copyExtensionAssets(): Plugin {
  return {
    name: 'copy-extension-assets',
    closeBundle() {
      const rootDir = resolve(fileURLToPath(new URL('.', import.meta.url)));
      const outDir = resolve(rootDir, 'dist-extension');

      const manifest = JSON.parse(
        readFileSync(resolve(rootDir, 'extension/manifest.json'), 'utf8'),
      ) as Record<string, unknown>;
      manifest.version = pkg.version;
      mkdirSync(outDir, { recursive: true });
      writeFileSync(resolve(outDir, 'manifest.json'), `${JSON.stringify(manifest, null, 2)}\n`);

      mkdirSync(resolve(outDir, 'icons'), { recursive: true });
      for (const size of [16, 32, 48, 128]) {
        const source = resolve(rootDir, `public/logo/favicon-${size}.png`);
        const fallback = resolve(rootDir, 'public/logo/favicon-64.png');
        copyFileSync(existsSync(source) ? source : fallback, resolve(outDir, `icons/icon-${size}.png`));
      }
    },
  };
}

export default defineConfig({
  plugins: [vue(), tailwindcss(), copyExtensionAssets()],
  // 与油猴配置一致:面板 CSS 的 rem 折算成 px,避免宿主页面根字号影响面板尺寸
  css: {
    postcss: { plugins: [remToPx()] },
  },
  // 扩展只需要 JS + manifest + 图标;publicDir(demo.html、api 测试大文件等)不拷入,避免 zip 虚胖
  publicDir: false,
  build: {
    outDir: 'dist-extension',
    emptyOutDir: true,
    // logo PNG 全部内联进 JS,与油猴产物保持"单文件、离线可用"的同一形态
    assetsInlineLimit: 10 * 1024 * 1024,
    lib: {
      entry: resolve(fileURLToPath(new URL('.', import.meta.url)), 'src/main.ts'),
      formats: ['iife'],
      name: 'SnifferPanel',
      fileName: () => 'sniffer-panel.js',
    },
  },
});
