// 顺序关键:先 hook 再挂载面板,保证 @run-at document-start 时尽早完成注入;
// 两者分别 try/catch:hook 失败不得连累面板挂载——按钮必须出现,原因从埋点日志定位
import { initDebug, logger } from './debug';
import { startCapture } from './capture/hook';
import { mountPanel } from './ui/mount';
import { db } from './capture/db';
import { settings } from './store/settings';
import panelCss from './ui/main.css?inline';

initDebug();
logger.info('boot', 'start', {
  href: location.href,
  // dev 版代码来自本地 dev server(脚本管理器里名为 "server:接口抓包面板"),以此区分形态
  form: import.meta.env.DEV ? 'dev-server' : 'production',
  // document-start 生效时页面应处于 loading
  readyState: document.readyState,
});

try {
  startCapture();
  logger.info('boot', 'capture-hooked');
} catch (e) {
  logger.error('boot', 'capture-failed', undefined, e);
}
// 持久化开启时启动即清理:过期(7 天)与超量(>1000 条)记录;关闭时不动 IndexedDB
if (settings.persist) void db.purge(Date.now());
try {
  mountPanel(panelCss);
  logger.info('boot', 'panel-mounted');
} catch (e) {
  logger.error('boot', 'panel-mount-failed', undefined, e);
}
