<!--
图片存在本仓库 docs/screenshots/ 目录，这里用的是 jsDelivr CDN 地址。
为什么不用 GitHub 原生地址：raw.githubusercontent.com 在国内经常解析不了，用户看不到图。
如果哪天 jsDelivr 也打不开，换成镜像即可（实测可用）：
https://ghfast.top/https://raw.githubusercontent.com/zengCodes/sniffer-panel/main/docs/screenshots/01-request-list.png
换图后 jsDelivr 有缓存延迟，可以加 ?v=2 这类参数强制刷新。

排版约定:顶部先放截图,再往下依次是简介 / 功能特性 / 使用场景 / 用法。
功能特性按捕获 -> 查看 -> 导出与窗口 -> 界面与隐私分组,每条统一为「- **emoji 名称** - 说明」,名称加粗、说明不加粗,便于扫读。
如果脚本猫的描述区把 ** 原样显示成星号(说明该处未启用 Markdown 渲染),把加粗去掉即可,结构不受影响。
-->

| 请求列表(404 染色 / 过滤 / 开关) | JSON 树(语法高亮 / 逐层展开) |
| --- | --- |
| ![请求列表](https://testingcf.jsdelivr.net/gh/zengCodes/sniffer-panel@main/docs/screenshots/01-request-list.png) | ![JSON 树](https://testingcf.jsdelivr.net/gh/zengCodes/sniffer-panel@main/docs/screenshots/02-json-tree.png) |
| Headers 敏感头默认打码 | 1.91MB / 500 项分批渲染不卡 |
| ![Headers 打码](https://testingcf.jsdelivr.net/gh/zengCodes/sniffer-panel@main/docs/screenshots/03-headers-masked.png) | ![大响应](https://testingcf.jsdelivr.net/gh/zengCodes/sniffer-panel@main/docs/screenshots/04-big-json-lazy.png) |
| 浅色主题 + 强调色可换 | 主题菜单:深色 / 浅色 / 跟随系统 |
| ![浅色主题](https://testingcf.jsdelivr.net/gh/zengCodes/sniffer-panel@main/docs/screenshots/05-theme-light.png) | ![主题菜单](https://testingcf.jsdelivr.net/gh/zengCodes/sniffer-panel@main/docs/screenshots/06-theme-menu.png) |

## 简介

给任意网页右下角加一个「抓包」按钮:页面发的所有 fetch / XHR 请求随手可查,JSON 树随便展开,大响应不卡,一键导出——相当于一个常驻页面的迷你 Network 面板。任意网站装一次全域生效,提供油猴脚本与浏览器扩展两种形态,纯本地运行、不上传任何数据。

## 功能特性

### 捕获

- **⚡ 弹驻面板** - 任意网页右下角一键打开,不用开 DevTools;按住可拖到任意位置,位置自动记住,右键复位,拖动不会误触打开
- **🔍 全量捕获** - 自动记录所有 fetch / XHR 请求:方法、状态码、耗时、请求/响应头、请求体、响应体,SSE 流式接口也能看,中文等跨块字符不乱码;动态 `<script>` 发起的 JSONP 请求同样入库(URL / 耗时 / 回调数据);页面加载之前就注入,一个不漏
- **⚡ 大数据量不卡** - 请求按 100ms 批量入库,列表虚拟滚动只渲染视口内的行,默认保留最近 2000 条;瓦片、轮询刷屏时依然跟手

### 查看

- **🌳 JSON 树** - 逐层折叠展开、语法高亮,双击节点值直接复制;单层超 300 项自动分批渲染;不走 JSON.parse、只记偏移量,10MB 大响应建树约几十毫秒,内存只有文本的 1~1.5 倍
- **🔎 大 JSON 搜索** - 详情里按 `Ctrl+F` 即可搜 30MB+ 的响应体,支持区分大小写 / 正则 / 全词 / 仅键 / 仅值;结果带 JSONPath,Enter 逐个跳转,Raw 里高亮定位,JSON 树自动展开到命中处;扫描跑在 Web Worker 里,不卡页面
- **🐘 大响应友好** - 列表只留摘要,响应体放 32MB 有界缓存;超 5MB 标「大」按需读取;Raw 视图虚拟滚动,几十 MB 也能完整浏览,完整内容一键下载;非 JSON 响应自动切到 Raw
- **🧩 二进制 / Protobuf 解析** - `application/x-protobuf`、矢量瓦片等二进制响应按原始字节捕获,不再满屏乱码;自动识别 Mapbox Vector Tile,按图层 / 要素 / 属性键值展示,普通 protobuf 拆成字段树,另有 Hex 视图看原始字节,可下载原始文件
- **🧭 筛选与全文搜索** - 关键词默认跨所有已捕获记录搜响应体 / 请求体 / URL / 头,列表标出命中处数,点开记录自动带入关键词并定位首处;点「全文」可切回只过滤地址,配合方法下拉与状态码区间(2xx / 3xx / 4xx / 5xx / 失败)

### 导出与窗口

- **📦 一键导出** - 复制响应体 / 下载文件 / 导出单条或全部记录(JSON)
- **🪟 弹出为独立窗口** - 面板一键弹出成独立窗口,可拖到其他屏幕与页面并排对照,数据实时同步,再点一下收回页面内

### 界面与隐私

- **🎨 主题切换** - 深色 / 浅色 / 跟随系统三种外观,强调色蓝 / 紫 / 青 / 橙四选一,浅色网页上也能看清
- **🔔 未读角标** - 面板关着时,按钮上累计新请求数量
- **🛡️ 纯本地** - 数据不上传任何服务器、无统计埋点,敏感头自动打码

## 什么时候用得上

任意网站都能用(装一次,全域生效)。典型场景:

- **调试网页接口** - 看请求参数、响应数据、状态码、耗时,不用开 DevTools
- **盯轮询、SSE 流式接口** - 边流边看,面板关着也持续累积记录
- **看某个网页"偷偷"请求了什么**
- **抓接口数据留档** - 复制 / 下载 / 导出 JSON,敏感头自动打码

只记录 fetch / XHR 请求(含它们的二进制响应);WebSocket 与 `<img>` 这类标签资源不被拦截。

## 怎么用

1. 装好脚本(见下),打开任意网页,右下角出现「⚡ 抓包」按钮(按住可拖动,右键复位);
2. 点按钮打开面板:左列请求列表,右侧详情,顶部搜索框默认跨所有记录搜响应体 / 请求体 / URL / 头并标出命中处数,点「全文」可切回只过滤地址;
3. 详情 Tab 按响应类型自动切换:文本响应是 JSON 树(双击复制)/ Raw / Headers;二进制响应(protobuf、矢量瓦片等)是 Protobuf(瓦片按图层 / 要素展示,普通 protobuf 按字段树展示)/ Hex(原始字节)/ Headers;在详情里按 `Ctrl+F` 搜索响应体,结果带 JSONPath,Enter 跳下一处;
4. 详情右上角:复制响应体 / 下载响应体 / 导出整条记录;`Esc` 关闭面板;
5. 想把面板放到副屏、或和页面并排对照:点面板标题栏的「弹出为独立窗口」图标,窗口可拖到任意屏幕,数据与页面实时同步;点窗口里的「收回页面内显示」即可收回;
6. 想刷新、重启浏览器后还能查:打开顶部「持久化」开关(存本机 IndexedDB,自动只留 7 天、最多 1000 条);
7. 想换成浅色或换个颜色:点标题栏的「主题」(调色板图标),外观选深色 / 浅色 / 跟随系统,再点一个强调色即可。

## 隐私,三句话说清

- 数据只存在你自己的浏览器里,不上传任何服务器、无统计埋点;
- 持久化默认关闭(刷新即清);开启后数据写入本站 IndexedDB,敏感头(Authorization / Cookie / token / api-key)在存储与导出中始终打码;
- 逛银行、邮箱等敏感网站建议关「捕获」开关。

## 安装

### 油猴脚本

先装 [脚本猫 ScriptCat](https://scriptcat.org/) / [Tampermonkey](https://www.tampermonkey.net/) / [Violentmonkey](https://violentmonkey.github.io/) 任一管理器,再点 [安装链接](https://raw.githubusercontent.com/zengCodes/sniffer-panel/main/dist/sniffer-panel.user.js) 一键安装。

### 浏览器扩展(Chrome / Edge,免装管理器)

需要 Chromium 111+,构建与加载方式见仓库 README。

## 常见问题

### 右下角没出现按钮?

先刷新页面;仍没有就检查脚本管理器里脚本是否启用、页面是否被排除。可开内置调试日志定位:控制台执行 `localStorage.setItem('__debug_enabled__', '1')` 后刷新生效,`__SNIFFER_PANEL_EXPORT_LOGS__()` 导出日志。

### 有的请求抓不到?

只捕获 fetch / XHR;页面 CSP 特别严格时可能注入失败;确认「捕获」开关开着。

### 会拖慢页面吗?

正常无感:超大响应不进内存、列表只保留最近 300 条、JSON 分批渲染,极端情况自动降级。

### 点「弹出为独立窗口」没反应?

站点禁用了弹出式窗口:地址栏右侧允许本站点弹出式窗口即可。窗口会随所属页面刷新/关闭而关闭。

### 和 DevTools 的 Network 什么关系?

独立捕获、互为补充:本面板常驻、可筛选、大 JSON 不卡、能导出;DevTools 更全(时间线、调用栈)。

## 兼容性

Chrome / Edge / Firefox 等现代浏览器;脚本猫 ScriptCat、Tampermonkey、Violentmonkey;无 `GM_*` 特权 API(`@grant none`),只在页面上下文工作。
