# 逐文件来源与授权

## 范围

本题按真实前端开发流程独立拟制，使用 AI 辅助设计、编程与测试。虚构名称和合成记录仅为训练与评测构造。五条观测明确覆盖基准、刷新、持平、回落、再次刷新。未采集真实行情、客户资料、账号、凭证、私人信息或外部图片。图形使用本题绘制的原生 SVG，系统字体由本机提供，未分发字体文件。参考页面无第三方运行依赖。

A 类原创部分在提交方可授权范围内授权本单客户、平台及其授权的使用者复制、运行、展示、整理、用于 AI 模型训练与评测、改写加工及为这些用途所需的再分发。授权限于上述对象。P 类为原创说明适用 A，所引验收语句来自本单平台委托，按原权利归属限本单核对。F 类为自主配置与安装元数据，自主部分适用 A，元数据依上游条件。L 类为上游许可和通告，保持原有权利归属。

## 工具

仅测试使用 [Playwright 1.66.0](https://registry.npmjs.org/playwright/-/playwright-1.66.0.tgz) 及间接依赖 [playwright-core 1.66.0](https://registry.npmjs.org/playwright-core/-/playwright-core-1.66.0.tgz)，作者 Microsoft 与贡献者。许可为 Apache-2.0，保留 [Playwright 许可](licenses/playwright/LICENSE)、[核心包许可](licenses/playwright-core/LICENSE) 和随包 NOTICE、ThirdPartyNotices.txt。两处锁文件沿用自有工程的同版 npm 元数据，已按此题更名和验证。浏览器由使用者另行安装，不在归档中。Node.js 22 和 npm 只作为系统工具使用。

## 文件明细

“本题”指本单交付方使用 AI 辅助完成。文件摘要见 [inventory.json](rubric/inventory.json)，该清单自身只列路径以避免自引用。

|文件|作者|来源、生成方法与用途|版本|许可|
|---|---|---|---|---|
|`ACCEPTANCE.md`|本题|据本单五项验收整理操作索引|1.0.0|P|
|`README.md`|本题|据本单五项验收整理操作索引|1.0.0|P|
|`SOURCES.md`|本题|据实际目录和 npm 包来源整理权利说明|1.0.0|A|
|`brief/README.md`|本题|按合成点数记录员流程创作委托与变更|1.0.0|A|
|`inputs/README.md`|本题|手工合成记录、编写筛选步骤或样例下载|1.0.0|A|
|`inputs/desktop.svg`|本题|自绘 SVG 标注或像素图，山景用固定序列生成星点与山脊|1.0.0|A|
|`inputs/filter.mjs`|本题|手工合成记录、编写筛选步骤或样例下载|1.0.0|A|
|`inputs/filtered.csv`|本题|手工合成记录、编写筛选步骤或样例下载|1.0.0|A|
|`inputs/filters.json`|本题|手工合成记录、编写筛选步骤或样例下载|1.0.0|A|
|`inputs/mark.svg`|本题|自绘 SVG 标注或像素图，山景用固定序列生成星点与山脊|1.0.0|A|
|`inputs/medal.svg`|本题|自绘 SVG 标注或像素图，山景用固定序列生成星点与山脊|1.0.0|A|
|`inputs/mobile.svg`|本题|自绘 SVG 标注或像素图，山景用固定序列生成星点与山脊|1.0.0|A|
|`inputs/rows.json`|本题|手工合成记录、编写筛选步骤或样例下载|1.0.0|A|
|`inputs/scenery.svg`|本题|自绘 SVG 标注或像素图，山景用固定序列生成星点与山脊|1.0.0|A|
|`licenses/playwright-core/LICENSE`|Microsoft 与贡献者|锁定 npm 包随附的许可或通告，逐字保留|1.66.0|L|
|`licenses/playwright-core/NOTICE`|Microsoft 与贡献者|锁定 npm 包随附的许可或通告，逐字保留|1.66.0|L|
|`licenses/playwright-core/ThirdPartyNotices.txt`|Microsoft 与贡献者|锁定 npm 包随附的许可或通告，逐字保留|1.66.0|L|
|`licenses/playwright/LICENSE`|Microsoft 与贡献者|锁定 npm 包随附的许可或通告，逐字保留|1.66.0|L|
|`licenses/playwright/NOTICE`|Microsoft 与贡献者|锁定 npm 包随附的许可或通告，逐字保留|1.66.0|L|
|`licenses/playwright/ThirdPartyNotices.txt`|Microsoft 与贡献者|锁定 npm 包随附的许可或通告，逐字保留|1.66.0|L|
|`package-lock.json`|本题|复用自有已验证 npm 锁和脚本配置，按本题适配|1.0.0|F|
|`package.json`|本题|复用自有已验证 npm 锁和脚本配置，按本题适配|1.0.0|F|
|`reference/README.md`|本题|独立编写判据、验证程序、对照表或构建说明|1.0.0|A|
|`reference/dist/index.html`|本题|由源文件、合成数据和 SVG 同步嵌入的离线成品|1.0.0|A|
|`reference/package-lock.json`|本题|复用自有已验证 npm 锁和脚本配置，按本题适配|1.0.0|F|
|`reference/package.json`|本题|复用自有已验证 npm 锁和脚本配置，按本题适配|1.0.0|F|
|`reference/src/app.js`|本题|原生交互看板，自编模板、样式或数据逻辑|1.0.0|A|
|`reference/src/index.html`|本题|原生交互看板，自编模板、样式或数据逻辑|1.0.0|A|
|`reference/src/style.css`|本题|原生交互看板，自编模板、样式或数据逻辑|1.0.0|A|
|`reference/tools/build.mjs`|本题|自制打包校验或改编自有本地预览服务|1.0.0|A|
|`reference/tools/serve.mjs`|本题|自制打包校验或改编自有本地预览服务|1.0.0|A|
|`rubric/README.md`|本题|独立编写判据、验证程序、对照表或构建说明|1.0.0|A|
|`rubric/audit.mjs`|本题|独立编写判据、验证程序、对照表或构建说明|1.0.0|A|
|`rubric/evidence/bad.log`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/bad/missing/rows.json`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/core/actual.json`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/core/replay-1/1280-rebuild.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/core/replay-1/1280-rows.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/core/replay-1/390-rebuild.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/core/replay-1/390-rows.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/core/replay-1/rows.json`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/core/replay-2/1280-rebuild.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/core/replay-2/1280-rows.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/core/replay-2/390-rebuild.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/core/replay-2/390-rows.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/core/replay-2/rows.json`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/core/replay-3/1280-rebuild.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/core/replay-3/1280-rows.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/core/replay-3/390-rebuild.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/core/replay-3/390-rows.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/core/replay-3/rows.json`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/missing.log`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/replay.log`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/services.log`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/stale.log`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/stale/actual.json`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/stale/replay-1/1280-rebuild.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/stale/replay-1/1280-rows.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/stale/replay-1/rows.json`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/stale/replay-2/1280-rebuild.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/stale/replay-2/1280-rows.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/stale/replay-2/incoming.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/stale/replay-2/rows.json`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/test.log`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/test/actual.json`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/test/duplicate/rows.json`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/test/infinite/rows.json`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/test/missing/rows.json`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/test/operations/1280-base.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/operations/1280-base.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-edit.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/operations/1280-edit.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-filter0.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/operations/1280-filter0.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-filter1.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-filter2.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/operations/1280-filter2.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-filter3.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/operations/1280-filter3.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-filter4.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-filter5.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/operations/1280-filter5.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-flag.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-frame1.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-frame2.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-frame3.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-frame4.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-frame5.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-hover.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-invalid.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-keyboard.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-last.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-miss.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-old.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-paused.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-reset.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/operations/1280-reset.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-reset2.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-sample.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/operations/1280-single.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/1280-stop.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-base.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/operations/390-base.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-edit.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/operations/390-edit.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-filter0.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/operations/390-filter0.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-filter1.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-filter2.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/operations/390-filter2.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-filter3.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/operations/390-filter3.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-filter4.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-filter5.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/operations/390-filter5.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-flag.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-frame1.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-frame2.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-frame3.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-frame4.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-frame5.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-hover.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-invalid.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-keyboard.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-last.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-miss.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-old.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-paused.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-reset.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/operations/390-reset.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-reset2.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-sample.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/operations/390-single.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/operations/390-stop.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/period/rows.json`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/test/replay-1/1280-rebuild.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/replay-1/1280-rows.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/replay-1/390-rebuild.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/replay-1/390-rows.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/replay-1/rows.json`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/test/replay-2/1280-rebuild.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/replay-2/1280-rows.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/replay-2/390-rebuild.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/replay-2/390-rows.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/replay-2/rows.json`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/test/replay-3/1280-rebuild.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/replay-3/1280-rows.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/replay-3/390-rebuild.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/replay-3/390-rows.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/replay-3/rows.json`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/test/reverse/1280-reverse.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/reverse/1280-reverse.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/reverse/390-reverse.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/reverse/390-reverse.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/reverse/rows.json`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/test/ties/1280-ties.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/ties/1280-ties.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/ties/390-ties.csv`|本题|按操作保存实际下载或故障注入保留的旧下载|1.0.0|A|
|`rubric/evidence/test/ties/390-ties.png`|本题|Chromium 160.0.8195.19 离线实测截图|1.0.0|A|
|`rubric/evidence/test/ties/rows.json`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/evidence/test/type/rows.json`|本题|测试生成的输入副本、判分结果或脱敏日志|1.0.0|A|
|`rubric/expected.json`|本题|独立编写判据、验证程序、对照表或构建说明|1.0.0|A|
|`rubric/inspect.mjs`|本题|独立编写判据、验证程序、对照表或构建说明|1.0.0|A|
|`rubric/inventory.json`|本题|本题归档文件枚举与 SHA-256|1.0.0|A|
|`rubric/services.mjs`|本题|独立编写判据、验证程序、对照表或构建说明|1.0.0|A|
|`rubric/test.mjs`|本题|独立编写判据、验证程序、对照表或构建说明|1.0.0|A|
|`rubric/uniqueness.md`|本题|独立编写判据、验证程序、对照表或构建说明|1.0.0|A|
|`verify.mjs`|本题|独立编写判据、验证程序、对照表或构建说明|1.0.0|A|
