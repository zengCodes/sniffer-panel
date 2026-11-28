// 顺序关键:先 hook 再挂载面板,保证 @run-at document-start 时尽早完成注入
import { startCapture } from './capture/hook';
import { mountPanel } from './ui/mount';
import { db } from './capture/db';
import { settings } from './store/settings';
import panelCss from './ui/main.css?inline';

startCapture();
// 持久化开启时启动即清理:过期(7 天)与超量(>1000 条)记录;关闭时不动 IndexedDB
if (settings.persist) void db.purge(Date.now());
mountPanel(panelCss);
