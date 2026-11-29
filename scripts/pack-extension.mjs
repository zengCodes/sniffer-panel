// 把 dist-extension/ 打成 sniffer-panel-v<版本号>.zip(版本号取自 package.json)。
// Chrome Web Store / Edge Add-ons 发布格式要求 zip 根即 manifest.json,不套顶层目录。
// zip 完成后幂等补 git 版本 tag:v<版本号>(annotated),发版不再漏打 tag。
// 用法:node scripts/pack-extension.mjs(build:extension 在扩展构建后自动调用)
import { execFileSync } from 'node:child_process';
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

// 在仓库根目录执行 git 命令;git 不可用/不在仓库内等一律返回 null,不连累构建产物
function runGit(args) {
  try {
    return execFileSync('git', args, { cwd: rootDir, encoding: 'utf8' }).trim();
  } catch {
    return null;
  }
}

// 幂等打版本 tag:v<版本号>(annotated)。
// 只有产物 dist/sniffer-panel.user.js 已提交(工作区对该文件无变更)才打——tag 必须指向
// "包含本版本产物"的 commit;产物未提交时只提示,commit 后重跑 pnpm build(产物无变化)即自动补上。
function createVersionTag() {
  const tagName = `v${version}`;
  if (runGit(['tag', '-l', tagName])) {
    console.log(`git tag ${tagName} 已存在,跳过`);
    return;
  }
  const dirty = runGit(['status', '--porcelain', '--', 'dist/sniffer-panel.user.js']);
  if (dirty === null) {
    console.log('[提示] git 不可用,跳过打 tag(不影响构建产物)');
    return;
  }
  if (dirty) {
    console.log(`[提示] dist/sniffer-panel.user.js 尚未提交,暂不打 ${tagName};commit 后重跑 pnpm build 即自动补上`);
    return;
  }
  try {
    execFileSync('git', ['tag', '-a', tagName, '-m', `sniffer-panel ${tagName}`], { cwd: rootDir, stdio: 'inherit' });
    console.log(`已打 git tag: ${tagName} -> ${runGit(['rev-parse', '--short', 'HEAD'])}`);
  } catch (error) {
    console.warn(`[提示] git tag 失败(不影响构建产物): ${error instanceof Error ? error.message : error}`);
  }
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

// zip 落盘成功后才打 tag:zip 失败时上面 await 已抛出,不会走到这里
createVersionTag();
