// 把 dist-extension/ 打成 sniffer-panel-v<版本号>.zip(版本号取自 package.json)。
// Chrome Web Store / Edge Add-ons 发布格式要求 zip 根即 manifest.json,不套顶层目录。
// 用法:node scripts/pack-extension.mjs(build:extension 在扩展构建后自动调用)
import { createWriteStream, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { readFileSync } from 'node:fs';
import archiver from 'archiver';

const rootDir = resolve(fileURLToPath(new URL('..', import.meta.url)));
const sourceDir = resolve(rootDir, 'dist-extension');
// 从 package.json 读版本号,产物命名为 sniffer-panel-v<版本号>.zip
const { version } = JSON.parse(readFileSync(resolve(rootDir, 'package.json'), 'utf8'));
const zipPath = resolve(rootDir, `sniffer-panel-v${version}.zip`);

if (!existsSync(resolve(sourceDir, 'manifest.json'))) {
  console.error('dist-extension/ 缺少 manifest.json,请先执行扩展构建(vite build --config vite.config.extension.ts)');
  process.exit(1);
}

await new Promise((resolvePromise, rejectPromise) => {
  const output = createWriteStream(zipPath);
  const archive = archiver('zip', { zlib: { level: 9 } });

  output.on('close', () => {
    console.log(`sniffer-panel-v${version}.zip  ${(archive.pointer() / 1024).toFixed(1)} KB`);
    resolvePromise();
  });
  archive.on('error', rejectPromise);
  archive.on('warning', (error) => {
    // zlib level 9 下偶发的 ENOENT 警告可忽略,其余当错误处理
    if (error.code !== 'ENOENT') rejectPromise(error);
  });

  archive.pipe(output);
  // 第二个参数 false:不套顶层目录,manifest.json 直接位于 zip 根
  archive.directory(sourceDir, false);
  void archive.finalize();
});
