# ⚡ API Sniffer Panel · 接口抓包面板

一个网页接口抓包工具,提供**油猴脚本**与**浏览器扩展**两种形态(同一份源码构建):给任意网页的右下角加一个"抓包"小按钮,把页面发出的 fetch / XHR 请求统统记下来,点开就是一个常驻页面的迷你 Network 面板——JSON 树随便展开,几 MB 的大响应也不卡,还能一键导出。

> 面向用户脚本平台的通用脚本说明(发布用),见 [userscript-description.md](./userscript-description.md)。

## 为什么写这个

DevTools 的 Network 面板很好用,但有几个烦人的地方:

- 刷新页面、关掉窗口,记录就没了,想留着对照得一直开着;
- 几 MB 的大 JSON 一展开就卡,Structure 一多直接白屏;
- 想盯着轮询/SSE 接口,得反复点开过滤。

这个脚本就是把 Network 里最常用的那部分,常驻到每个页面右下角,随点随看。

## 预览

| 请求列表(404 染色 / 过滤 / 开关) | JSON 树(语法高亮 / 逐层展开) |
| --- | --- |
| ![请求列表](./docs/screenshots/01-request-list.png) | ![JSON 树](./docs/screenshots/02-json-tree.png) |
| Headers 敏感头默认打码 | 1.91MB / 500 项分批渲染不卡 |
| ![Headers 打码](./docs/screenshots/03-headers-masked.png) | ![大响应](./docs/screenshots/04-big-json-lazy.png) |
| 浅色主题(强调色:紫) | 主题菜单:外观三态 + 四种强调色 |
| ![浅色主题](./docs/screenshots/05-theme-light.png) | ![主题菜单](./docs/screenshots/06-theme-menu.png) |

## 功能一览

- **全量捕获**:页面所有 fetch / XHR 请求(方法、状态码、耗时、请求/响应头、请求体、响应体),SSE 流式响应边收边看,多字节字符跨块也按原始字节正确解码;`@run-at document-start` 注入,页面脚本之前就位;另外捕获动态 `<script>` 发起的 JSONP 请求(URL / 耗时 / 回调数据,script 请求看不到状态码与头);
- **大数据量不卡**:请求按 100ms 批量入库,列表虚拟滚动只渲染视口内十几行,默认保留最近 2000 条;瓦片、轮询刷屏时列表依然跟手;
- **JSON 索引树**:不 `JSON.parse`,顺序扫一遍原文只记偏移量(TypedArray),内存约为文本的 1~1.5 倍而非 3~5 倍;≤2MB 选中即自动建树,更大的按钮按需构建(10MB 约 50ms),单层超过 300 项自动分批;
- **二进制 / Protobuf 解析**:`application/x-protobuf`、`application/octet-stream`、图片等二进制响应按原始字节捕获(不再显示 UTF-8 乱码),且捕获时复制一份字节——页面(如 deck.gl 瓦片加载器)把 `ArrayBuffer` 转移给 Worker 也不会把面板里的数据 detach 成 0 字节;详情页 `Protobuf` 页自动识别 Mapbox Vector Tile,按图层 / 要素 / 属性键值 / 几何统计展示,普通 protobuf 按无 schema 的线格式拆成字段树(字段号 + wire type + 值,时间戳量级的 varint 附本地时间);`Hex` 页十六进制查看原始字节,响应体可下载为 `.pbf` 等原始文件,复制为 base64;
- **响应体搜索**:`Ctrl+F` 在任意大小的响应体里搜(30MB+ 也行),不依赖 JSON 树;支持区分大小写 / 正则 / 全词 / 仅键 / 仅值;结果列表带 JSONPath 与上下文,Enter 逐个跳转,Raw 视图按偏移量虚拟滚动定位并高亮,JSON 树自动展开到命中节点并显示子树命中角标;扫描与建索引优先走 Web Worker(站点 CSP 禁 Worker 时自动回退主线程分片);
- **大响应友好**:响应体不内联进列表记录(列表只留方法 / 状态 / 耗时 / 大小摘要),统一放 32MB 有界内存缓存;>5MB 标「大」并在详情按需读取;Raw 视图虚拟滚动,几十 MB 也能完整浏览,完整内容一键下载;
- **流式响应**:SSE 这类边流边收的接口也能实时看到累积内容(1MB 上限);
- **筛选与全文搜索**:关键词默认跨所有已捕获记录搜索响应体 / 请求体 / URL / 头(忽略大小写),列表只保留命中记录并标出命中处数,点开记录自动把关键词带入详情搜索条并定位首处;点搜索框内「全文」可切回轻量地址过滤;扫描逐条让出主线程,单轮正文 64MB 预算,响应体已被内存淘汰且开启持久化时从 IndexedDB 补扫;
- **一键操作**:复制响应体、下载响应体文件、导出单条记录、导出全部记录(JSON);
- **浮动按钮可拖动**:右下角"抓包"按钮按住即可拖到任意位置,位置自动记住(刷新不丢),右键一键复位;拖动与点击自动区分,不会"拖一下就打开面板";
- **弹出为独立窗口**:面板标题栏一键弹出成独立浏览器窗口,可拖到其他屏幕与页面并排对照;窗口内就是完整面板,与页面实时同步(记录、筛选、开关都是同一份数据),再点一下收回页面内。
- **主题切换**:标题栏的调色板按钮,外观支持深色(默认)/ 浅色 / 跟随系统,强调色四选一(蓝 / 紫 / 青 / 橙);浅色下状态色自动加深一档保证对比度,选择按站点记住。
- **样式完全隔离**:面板挂在 Shadow DOM 里,长度单位在构建期统一折算成 px(Tailwind 默认刻度全是 rem,而 `rem` 永远相对宿主页面 `<html>` 的字号解析,Shadow DOM 挡不住)——站点把根字号改成 `62.5%`、开启移动端字号放大之类,面板的字号与间距都不会跟着缩;宿主的 `!important` 规则也压不过面板宿主上的内联 `!important` 基础样式。
- **未读提醒**:面板关着的时候,浮动按钮上有未读角标(99+ 封顶)。

## 安全设计(认真做的)

抓包工具天然会碰到敏感数据,所以这几条是刻意的:

1. **数据只在本地**:不上传任何东西,导出是你自己点按钮触发的浏览器下载;
2. **持久化默认关闭**:响应体默认只存在内存(默认保留最近 2000 条,响应体进 32MB 有界缓存),刷新即清;开启"持久化"后才写 IndexedDB,且有 7 天 TTL + 1000 条上限自动清理,开启期间面板顶部有常驻警示条(二进制响应以 base64 落库,单条超过 8MB 不落库);
3. **敏感请求头掩码**:`Authorization` / `Cookie` / `Set-Cookie` / 各类 token、api-key、secret,在落库和导出时**始终掩码**(明文只存在内存);面板里默认掩码显示,眼睛按钮临时显形(仅当前视图);
4. **捕获开关**:暂停记录新请求,银行/邮箱等敏感站点建议关掉再逛;
5. **不进 iframe**(`@noframes`):不会在每个 iframe 里重复 hook、重复存数据;
6. **事件隔离**:面板在 Shadow DOM 里,内部的按键、复制、点击事件不会冒泡给页面脚本;
7. **诚实声明**:脚本运行在页面上下文(`@grant none`,这是 hook fetch/XHR 的必要条件),页面理论上能检测到脚本的存在;落库的数据同源页面脚本可读——所以持久化默认关闭,且敏感头落库即掩码。

## 安装

### 方式一:油猴脚本

**第一步**:装一个用户脚本管理器(任选其一)

- [脚本猫 ScriptCat](https://scriptcat.org/)(国内推荐)
- [Tampermonkey](https://www.tampermonkey.net/)
- [Violentmonkey](https://violentmonkey.github.io/)

**第二步**:点下面的链接,管理器会自动弹出安装

> https://raw.githubusercontent.com/zengCodes/sniffer-panel/main/dist/sniffer-panel.user.js

安装后访问任意网页,右下角出现带 LOGO 的"抓包"按钮即生效。脚本带 `@updateURL`,之后改代码推到仓库,管理器会自动检查更新。

### 方式二:浏览器扩展(Chrome / Edge 等 Chromium 系)

不想装脚本管理器,可以直接用扩展版:

1. 本地 `pnpm build` 得到 `dist-extension/`(解包目录)与 `dist-extension.zip`;
2. 打开 `chrome://extensions`(Edge 为 `edge://extensions`),右上角开启"开发者模式";
3. 拖入 `dist-extension.zip`,或点"加载已解压的扩展程序"选择 `dist-extension/` 目录。

扩展与脚本功能完全一致:manifest 声明 `world: "MAIN"`,和油猴 `@grant none` 一样直接运行在页面上下文,右下角同样出现浮动按钮。要求 Chromium 111+;Firefox 的 MV3 对 MAIN world 的支持(128+)未经验证,不在支持范围。

## 使用说明

### 面板

- 右下角"抓包"按钮(LOGO 头像 + 文字):点击打开抽屉面板(840px 宽),未读角标会清零;
- 按钮可拖动:按住拖到任意位置,位置写入 localStorage,刷新/下次打开仍在原处;窗口变小时自动夹回视口内;**右键按钮**复位到默认右下角。拖动(位移 ≥ 4px)与点击自动区分;
- 顶部:关键词过滤框 + 方法下拉 + 状态码区间 + 「捕获」「持久化」两个开关 + 主题 / 弹出为独立窗口 / 导出 / 清空 / 关闭;
- 左列是记录列表,右侧是详情。

### 弹出为独立窗口

点标题栏的「弹出为独立窗口」(外链图标),面板会从页面内抽屉变成一个独立的浏览器窗口(960×720,可自由缩放):

- 窗口可以拖到任意位置或其他屏幕,和页面并排对照着看;
- 窗口内是完整面板(列表、详情、筛选、开关、导出都在),与页面共用同一份内存数据,**实时同步**;
- 面板弹出期间:页面内的浮动按钮点击改为聚焦该窗口,未读角标照常累计;窗口内「收回页面内显示」(面板图标)把它收回页面内抽屉;
- `Esc` 或关闭按钮关闭窗口;页面刷新/跳转/关闭时窗口随之关闭(内存记录本来就随页面销毁);
- 弹窗依赖浏览器放行:若站点禁止了弹出式窗口,按钮会提示"被浏览器拦截",在地址栏允许本站点弹出式窗口即可。

### 主题

点标题栏的「主题」(调色板图标)打开:

- **外观**:深色(默认)/ 浅色 / 跟随系统(随操作系统外观实时变化);
- **强调色**:蓝(默认)/ 紫 / 青 / 橙,只作用于选中行、聚焦环、未读角标、主按钮;状态码、请求方法、JSON 语法高亮的语义色不随强调色变;
- 选择写入本站 localStorage,和「捕获」「持久化」一样按站点记忆;面板弹出为独立窗口时两处同步。

### 面板宽度

面板贴右侧打开,默认 840px。拖动面板**左边缘**可调宽(560px ~ 96% 视口),**双击**边缘在「默认宽度」和「近全屏」之间切换——MVT 这类多栏详情、或想边看页面边比对时用得上;宽度写入本站 localStorage,刷新后保持。面板收窄时记录列表按比例收窄(220~320px),MVT 属性表自动从三列降为两列 / 单列,顶栏拥挤时折成两行而不是裁掉按钮。

### 详情页 Tab

Tab 按响应类型自动切换:文本响应是「JSON 树 / Raw / Headers」,二进制响应是「Protobuf / Hex / Headers」。

- **JSON 树**:响应体可解析成 JSON 时展示为可折叠的索引树(只记偏移,不解析成对象);双击属性名 / 值 / 子树分别复制;超长字符串点击"展开全部"弹层查看,可复制/下载;>2MB 的响应点"构建 JSON 索引树"按需建树;
- **Raw**:虚拟滚动的纯文本视图,任意大小都能完整浏览(单行 JSON 按宽度自动折成视觉行,带行号);
- **Protobuf**(二进制响应):先按 MVT 试解,识别成矢量瓦片就展示图层列表、要素列表(虚拟滚动)、属性键值、几何点数与包围盒,可复制单要素 JSON;否则按 protobuf 线格式拆成可展开的字段树(字段号 + wire type + 值),不是 protobuf 会提示并引导到 Hex;
- **Hex**(二进制响应):十六进制视图(偏移 + 16 列 hex + ASCII),虚拟滚动,几 MB 的瓦片也不卡;响应体可下载为原始文件(瓦片默认 `.pbf`),复制为 base64;
- **搜索(Ctrl+F)**:JSON / Raw 两页共用搜索条;选项有区分大小写、正则、全词、范围(全部 / 仅键 / 仅值,需已建索引树);结果列表显示 JSONPath 与上下文,点"树"切到 JSON 树并展开定位;Enter / Shift+Enter 下一个 / 上一个,最多收集 1000 处(超出提示"已截断");二进制响应的正文不参与全文搜索,可在 Protobuf / Hex 页直接查看;
- **Headers**:请求/响应头明细(敏感头掩码,眼睛按钮显形),含 URL、方法、耗时、请求体(前 2000 字符)。

### 三个开关

| 开关 | 默认 | 作用 |
| --- | --- | --- |
| 捕获 | 开 | 关闭后不再记录新请求(已记录的不受影响) |
| 持久化 | 关 | 开启后响应体明文写入本源 IndexedDB(7 天 TTL / 1000 条上限),跨会话可查、可导出;开启时顶部有警示条 |
| 显形(详情页眼睛) | 关 | 在 Headers 视图临时显示敏感头明文,仅当前视图生效,不影响落库与导出 |

### 快捷键

- `Esc`:关闭面板(焦点在页面任意位置都行);搜索框里按 `Esc` 只关搜索条。
- `Ctrl/Cmd+F`:焦点在面板内时打开响应体搜索(截停浏览器自带查找);搜索框里 `Enter` / `Shift+Enter` 下一个 / 上一个。
- **全文搜索**:搜索框默认就是全文模式(响应体 / 请求体 / URL / 头);点「全文」可切回只过滤地址;输入后列表只保留命中记录并显示命中处数,点开记录会自动带入关键词并定位首处命中。

## 开发

```bash
pnpm install           # 装依赖
pnpm dev               # 开发模式(浏览器访问 dev server,脚本已注入)
pnpm build             # 类型检查 + 全量构建:油猴脚本 + 浏览器扩展
pnpm build:userscript  # 只构建油猴脚本,产物在 dist/sniffer-panel.user.js
pnpm build:extension   # 只构建浏览器扩展,产物在 dist-extension/ + dist-extension.zip
pnpm preview           # 预览构建产物,访问 http://localhost:4173/demo.html 体验
node scripts/gen-big-json.mjs      # 重新生成 public/api 下的 big/huge.json 测试大文件
node scripts/gen-proto-samples.mjs # 重新生成 public/api 下的 MVT / protobuf 测试样本
python scripts/make-logo-assets.py # 更换 LOGO 后重新缩放出各尺寸 favicon(含扩展图标 48px)
```

`public/demo.html` 是一个模拟"目标网站"的测试页,故意包含大响应、404、XHR 混用、MVT / protobuf 二进制等场景;`big.json`(~3MB)与 `huge.json`(~10MB)体积太大不入库,用上面的脚本现生成;MVT / protobuf 小样本会随仓库提交。

## 目录结构

```
src/
├── main.ts              # 入口:先 hook 再挂面板(各自 try/catch,互不连累)
├── debug.ts             # 调试埋点(localStorage 开关 + 环形缓冲 + JSON 导出)
├── types.ts             # CapturedRecord 等类型
├── capture/
│   ├── hook.ts          # fetch/XHR 捕获逻辑(开关、持久化门控、掩码落库)
│   ├── payload.ts       # 响应体提取与文本 / 二进制判定(纯函数,可单测)
│   ├── jsonp.ts         # JSONP 捕获:发现动态 script,包装全局回调读取响应数据
│   ├── id.ts            # 跨 fetch/XHR/JSONP 共用的记录 id 生成
│   ├── db.ts            # IndexedDB 薄封装(v2:ts 索引 + purge 清理)
│   └── sensitive.ts     # 敏感头判定与掩码
├── store/
│   ├── records.ts       # 批量入库 + 2000 条内存窗口 + 32MB 响应体缓存 + 按 id 索引
│   └── settings.ts      # capture/persist/showSecrets 开关 + 主题(mode/accent),localStorage
├── proto/
│   ├── bytes.ts         # 二进制工具:严格 UTF-8、base64、hex、protobuf 读取游标
│   ├── wire.ts          # 通用 protobuf 线格式解码(没有 .proto 也能拆字段树)
│   └── mvt.ts           # Mapbox Vector Tile 解码(图层 / 要素 / 属性 / 几何)
└── ui/
    ├── mount.ts         # Shadow DOM 挂载 + 面板事件隔离(页面内与弹出窗口共用)
    ├── main.css         # 面板样式:主题令牌(深/浅两套取值 + 四种强调色)+ Tailwind
    ├── App.vue          # 浮动按钮(可拖动)+ 抽屉容器 + 一次性提示
    ├── dragFab.ts       # 浮动按钮拖动:位置记忆 / 视口夹取 / 拖动与点击区分 / 右键复位
    ├── Panel.vue        # 面板主体(标题栏、列表、详情),页面内抽屉与独立窗口共用
    ├── popout.ts        # 面板"独立窗口"形态:window.open + 同一份状态实时同步
    ├── RecordList.vue   # 记录列表(虚拟滚动,只渲染视口内的行)
    ├── RecordDetail.vue # 详情(JSON 索引树 / Raw / Headers),搜索与索引状态在这里编排
    ├── JsonIndexTree.vue # 递归 JSON 索引树:凭偏移量从原文切片懒渲染,命中角标,按路径展开定位
    ├── HitList.vue       # 搜索结果列表(JSONPath + 上下文)
    ├── BodySearch.vue    # 搜索条(输入 / 选项 / 上一处下一处 / 进度)
    ├── RawView.vue       # Raw 视图:视觉行表 + 虚拟滚动 + 命中高亮
    ├── HexView.vue       # Hex 视图:十六进制 + ASCII,虚拟滚动,二进制响应用
    ├── ProtoView.vue     # 二进制响应入口:MVT / 通用 protobuf 字段树 / 未识别提示
    ├── MvtView.vue       # MVT 结构化视图:图层、要素列表、属性与几何
    ├── bodySearch.ts     # 搜索组合式状态 useBodySearch(防抖、中断、代际号防旧结果覆盖)
    ├── globalSearch.ts   # 列表全文搜索:跨记录扫描 URL / 头 / 请求体 / 响应体,命中计数与进度
    ├── scanCore.ts       # 扫描核心:分片 indexOf / 正则,可中断,主线程与 Worker 共用
    ├── jsonIndex.ts      # JSON 偏移索引 tokenizer(TypedArray),JSONPath、键/值范围过滤
    ├── search.worker.ts  # Web Worker 端:同一份核心逻辑挪出主线程
    ├── workerClient.ts   # Worker 客户端:CSP 禁 Worker 时回退主线程分片
    ├── ThemeMenu.vue    # 主题菜单:外观(深色/浅色/跟随系统)+ 强调色
    └── utils.ts         # 格式化、下载、剪贴板等工具

extension/
├── manifest.json        # 扩展 manifest 模板(MV3 + world MAIN;version 为占位,构建时从 package.json 注入)
vite.config.extension.ts # 扩展构建配置(与油猴共用 src/main.ts 入口,lib mode 输出 IIFE)
scripts/
├── postcss-rem-to-px.ts # 构建期把面板 CSS 的 rem 折算成 px(rem 相对宿主 <html> 字号,Shadow DOM 挡不住)
├── make-logo-assets.py  # LOGO 缩放出各尺寸 favicon(含扩展图标 48px)
└── pack-extension.mjs   # 把 dist-extension/ 打成商店发布格式 zip(根目录即 manifest.json),并幂等补 git 版本 tag v<package.json 版本号>(产物已提交才打)
```

两种形态的产物:

```
dist/sniffer-panel.user.js   # 油猴脚本(单文件 IIFE)
dist-extension/              # 扩展解包目录(chrome://extensions 加载)
dist-extension.zip           # 扩展发布包(zip 根即 manifest.json)
```

## 已知限制

- 二进制响应按原始字节捕获,protobuf / MVT 有解析视图;但普通 protobuf 没有 .proto 就没有字段名,只能按字段号 + wire type 展示;图片、压缩包等非 protobuf 二进制只有 Hex 视图;
- XHR 在 `responseType='text'` 下拿不到原始字节,这类二进制响应仍按文本(可能乱码)展示;请求体是二进制时只显示占位文本;
- 面板字号固定(以 16px 为基准、长度全部 px 化),不跟随浏览器"默认字号"偏好缩放——这是为了不被宿主站点根字号带跑而做的取舍;
- 内存列表默认只保留最近 2000 条,更早的记录会被淘汰;需要跨会话追溯请开启持久化(最多 1000 条,保留 7 天);
- 个别站点 CSP 严格或注入时序特殊,可能抓不全(`@grant none` 脚本的固有情况);
- 页面上下文运行意味着页面可检测到脚本存在,详见上文"安全设计"第 7 条;
- 扩展形态要求 Chromium 111+(Chrome / Edge 等);Firefox 的 MV3 MAIN world 需 128+,未验证,不在支持范围;
- 弹出为独立窗口需要浏览器允许本站点弹出式窗口(按钮在用户点击链路内触发,正常不会被拦);窗口随所属页面刷新/关闭而关闭,不能脱离页面单独存活。

## 故障排查

### 开启脚本后,右下角没出现"抓包"按钮

先分清装的是哪个版本——脚本管理器里的脚本名就是线索:

- **`接口抓包面板`**:正式版,单文件离线可用;
- **`server:接口抓包面板`**:`pnpm dev` 安装的**开发版**(vite-plugin-monkey 的 dev 模式约定前缀)。它的代码运行时从本地 dev server(`http://127.0.0.1:5277`)加载,**dev server 没启动时脚本必然加载失败**,而脚本管理器弹窗仍显示"当前页运行脚本 (1/1)"——这个计数只代表"匹配当前页且已启用",不代表已执行(脚本猫 issue [#1724](https://github.com/scriptscat/scriptcat/issues/1724) 即为此表现)。

排查步骤:

1. **F12 控制台**看有没有指向 `127.0.0.1:5277` 的 `net::ERR_CONNECTION_REFUSED`——有就是 dev server 没跑:`pnpm dev` 保持运行再刷新,或改装正式版;
2. **内置埋点定位**:控制台执行 `localStorage.setItem('__debug_enabled__', '1')` 后刷新页面:
   - 有 `[sniffer-panel] boot/start` 日志 → 脚本已执行,继续看卡在哪一步(`boot/capture-failed` / `boot/panel-mount-failed`);
   - **一条日志都没有** → 脚本没被执行:检查脚本猫"设置 → 开发者模式"、浏览器"允许运行用户脚本"开关([#1271](https://github.com/scriptscat/scriptcat/issues/1271)),或改用正式版安装;
3. **导出日志**:控制台执行 `__SNIFFER_PANEL_EXPORT_LOGS__()` 下载 JSON 文件。error 级别即使埋点关闭也会静默记录在内存环形缓冲里(300 条),导出即可拿到事后线索;
4. 关闭埋点:`localStorage.removeItem('__debug_enabled__')`。

### 开发版脚本反复弹安装 / 名字冲突

`server:` 前缀是有意为之,让开发版与正式版在脚本管理器里并存互不覆盖;发布/日常使用请以正式版为准。

## License

[MIT](https://opensource.org/licenses/MIT)
