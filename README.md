# 模拟日内突破格 · PEAK LOG

双击[离线成品](reference/dist/index.html)即可操作。点时段 05 的黄旗可见本段 45、先前纪录 42、超出 3 点。点击明细 R02 的铅笔，把 42 改成 46，刷新前高次数应从 2 次降为 1 次。重置后回到 2 次。

![原始五个时段](rubric/evidence/test/operations/1280-base.png)

## 发题与复验

单发 brief/ 与 inputs/ 即可答题。其余目录与根文件供评测方使用。本样本只含虚构点数。使用 Node.js 22、npm 与 Chromium，初装需要依赖下载源。本机端口及可写目录用于预览和复验。包根执行下列命令。

```sh
node verify.mjs
npm run preview
```

访问打印的网址，按 Ctrl+C 退出。各项命令与输入副本操作详见[构建说明](reference/README.md)。[交接记录](ACCEPTANCE.md)含核对依据。

## 平台验收

|平台验收原文|操作与证据|
|---|---|
|1. 一道完整的「行情走势·Visual Coding 数据看板·中等」题：原始需求、输入素材、参考成品、rubric 四部分齐全，放一个目录/仓库。|[原始委托与变更](brief/README.md)、[数据和设计稿](inputs/README.md)、[完整代码及构建说明](reference/README.md)、[逐项是非表](rubric/README.md)位于同一目录。|
|2. 参考成品能在干净环境启动运行，与原始需求逐条对应，达可交付水准。|在包根运行 `node verify.mjs`。见[离线实测](rubric/evidence/test.log)和[本机预览](rubric/evidence/services.log)，R1 至 R8 对应操作见下表。|
|3. rubric 对视觉、功能、定量结果各有可判定（是/否）的达标条件。|[627 条实测](rubric/evidence/test/actual.json)和 [132 条回放](rubric/evidence/core/actual.json)均通过。只改第 2 行最高点，次数 2 → 1 → 2，另查[旧 CSV](rubric/evidence/stale.log)、[缺列](rubric/evidence/bad.log)和[缺图](rubric/evidence/missing.log)。|
|4. 附素材来源与授权说明（覆盖训练并允许改写）。|[逐文件来源与授权](SOURCES.md)含 AI 训练、评测、改写加工与必要再分发。[上游许可](licenses/)和[文件清单](rubric/inventory.json)随附。|
|5. 属指定场景与题型，不与其他单重复。|[同场景对照](rubric/uniqueness.md)核对三道相邻选题。逐格播放与严格超过历史纪录的次数判定独立。|

## 委托对应表

|要求|输入与操作|判据与证据|
|---|---|---|
|R1 统计|读取 [rows.json](inputs/rows.json)，原始刷新 2 次|Q1、Q2 · [初始](rubric/evidence/test/operations/1280-base.png)|
|R2 绘图|按原始记录和[图稿](inputs/desktop.svg)绘制阶梯与点|V1、Q3 · [坐标读取](rubric/inspect.mjs)|
|R3 定位|悬浮、点 R02、右方向键到 R03、回查 R04|V2、F4、F5 · [定位](rubric/evidence/test/operations/390-flag.png)|
|R4 筛选|依次执行 [filters.json](inputs/filters.json) 的六步|F1、F2、F7 · [空态](rubric/evidence/test/operations/390-filter4.png)|
|R5 下载|核对[预期样本](inputs/filtered.csv)与相同时段实存文件|F3 · [下载](rubric/evidence/test/operations/1280-sample.csv)|
|R6 回放|播放、暂停、继续、下一格、重置|F6 · [进度](rubric/evidence/test/operations/390-frame3.png)|
|R7 修正|把 R02 改为 46，核查第 5 段再复原|F8、Q2 · [改值](rubric/evidence/test/operations/390-edit.png)|
|R8 交接|对照[窄屏](inputs/mobile.svg)检查排版，用缺列副本重建|V1、F9 · [错误定位](rubric/evidence/bad.log)|
