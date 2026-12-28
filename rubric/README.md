# 模拟日内突破格 · 逐项是非表

固定 Chromium、DPR 1，视口 1280×900 与 390×844。两端都达到一行的所有条件才判“是”。任何一项判否、超时、缺证或预置错误未被识别均不通过。允许正常竖向滚动和系统字体差异。图形、状态与交互可依等价实现判定，无须照搬控件名称。

|项|操作与通过条件|实测|证据|
|---|---|---|---|
|V1 布局|检查标题、主次数与单位、时段、最高点、已选文字和图例。两栏转单列，横向溢出 0 px，无文本和按钮交叠，图点不裁切|是。两端自动布局检查无异常，人工核对初始与修改帧|[桌面](evidence/test/operations/1280-base.png) · [手机](evidence/test/operations/390-base.png)|
|V2 状态|从第 2 格向右键选第 3 格，应有可见焦点及文字，明细标出同一条|是。R03，持平，超出 0|[焦点](evidence/test/operations/390-keyboard.png)|
|F1 一致性|逐次比较筛选钮、表中编号、时段、最高点、前纪录和状态。输入反序时仍按时段排列|是。反序后首行仍为 R01|[反序](evidence/test/reverse/1280-reverse.png)|
|F2 空态|清空时无图点与明细，有文字、下载禁用，次数为“—”。有数据但无突破时次数为 0，允许下载|是。空态与零值分开|[空态](evidence/test/operations/390-filter4.png) · [全持平](evidence/test/ties/390-ties.png)|
|F3 导出|实际下载，逐行比对三列、顺序、表头及 BOM、CRLF。移除 R02 后同输入样本逐字节一致|是。R01、R03、R04、R05|[实存 CSV](evidence/test/operations/1280-sample.csv) · [样本](../inputs/filtered.csv)|
|F4 预览|悬浮 R02，显示 42 点和新高，已选 R05 与五项筛选不变|是|[预览](evidence/test/operations/1280-hover.png)|
|F5 定位|点击 R02 旗，前纪录 40，超出 2，表中同号高亮。末格超出 3，点表 R04 回查 41 低于 42|是|[旗标](evidence/test/operations/390-flag.png) · [末格](evidence/test/operations/1280-last.png) · [回查](evidence/test/operations/390-miss.png)|
|F6 回放|依次定位 01 至 05，实线逐段延长。第二格暂停后保持，继续能播完。单步回首格，播放中重置不被旧帧改写|是。播放中总次数始终 2|[第二格](evidence/test/operations/1280-frame2.png) · [暂停](evidence/test/operations/390-paused.png) · [末格](evidence/test/operations/1280-frame5.png)|
|F7 筛选|执行六步脚本，每步编号与输入说明一致。此前持平的第 3 格在去掉第 2 格后应成为新高|是。次数依次 2、2、1、0、—、2|[筛掉 02](evidence/test/operations/390-filter1.png) · [零次](evidence/test/operations/390-filter3.png)|
|F8 编辑|空值留在编辑框并提示，取消不改有效值。将 42 改成 46，末格不再刷新，重置两次均为原始五条|是。修改后 R05 前纪录为 46|[空值](evidence/test/operations/390-invalid.png) · [改值](evidence/test/operations/1280-edit.png) · [复原](evidence/test/operations/390-reset2.png)|
|F9 校验|依次输入缺列、重复编号、重复时段、字符串时段、非有限最高点。均应报原始行号和字段，构建非零退出|是。分别命中第 3、4、5、1、1 行|[日志](evidence/test.log) · [缺列](evidence/bad.log)|
|Q1 独立值|先核对下表，再分别写入输入副本并重建。原始、修改、复原各在独立上下文开页，比较次数、纪录和旗标|是。六次重建全通过|[固定答案](expected.json) · [复验](evidence/replay.log)|
|Q2 计数|只把第 2 行最高点由 42 改成 46，次数及旗标准确一致，复原必须恢复原答案|是。2 → 1 → 2 次|[原始](evidence/test/replay-1/1280-rebuild.png) · [修改](evidence/test/replay-2/1280-rebuild.png) · [还原](evidence/test/replay-3/1280-rebuild.png)|
|Q3 坐标|通过坐标轴刻度反算各点最高值与阶梯横段，时段从左到右递增，结果与源表及下表相同|是。读回整数值一致|[几何读取](inspect.mjs) · [逐步记录](evidence/test/actual.json)|

## 手算与独立验算

首条无先前纪录。对第 i 条，独立取此前全部命中行的最大值，与本条直接比较。大于才计 1 次，超出部分为两者之差。第二条改高以后，第三、四、五条均低于 46。

|输入|各时段最高点|先前纪录|阶梯高度|旗标与次数|
|---|---|---|---|---|
|原始|40、42、42、41、45|—、40、42、42、42|40、42、42、42、45|R02、R05，共 2|
|只改第 2 行|40、46、42、41、45|—、40、46、46、46|40、46、46、46、46|R02，共 1|
|复原|40、42、42、41、45|—、40、42、42、42|40、42、42、42、45|R02、R05，共 2|

## 证据和失败诊断

[测试程序](test.mjs)读固定答案和源表，不调用应用的计算函数。使用离线 file://、模拟时钟和独立浏览器上下文。SVG 纵坐标以刻度两端校准，读图点变换及阶梯路径，换算到 6 位小数。全持平另核对固定值及唯一刻度。DOM 量测覆盖主布局、图例、表格、选中项和 SVG 标签，构图及可读性结合截图复核。

[正例目录](evidence/test/)含 627 条断言与 60 张实测截图。actual.json 中 key 为表项，action 为操作，expected 和 actual 为期望与实测，result 为是或否，evidence 相对本组目录。每项下载的同宽度 CSV 和对应页面放在一起。operations 为连续操作，replay-1、replay-2、replay-3 分别保留原始、改值、复原。另用 `npm run replay` 独立保存 [132 条结果](evidence/core/actual.json)。

- `npm run fault` 将原始下载留在修改后的检查路径，正确页面仍显示 1 次。比较[旧文件](evidence/stale/replay-2/1280-rows.csv)与[新下载](evidence/stale/replay-2/incoming.csv)，必须定位 R02 最高点期望 46、实际 42，并退出 1。[截图](evidence/stale/replay-2/1280-rebuild.png) · [记录](evidence/stale/actual.json) · [日志](evidence/stale.log)。
- `npm run fault:row` 移除[副本](evidence/bad/missing/rows.json)第 3 行最高点，在构建时拒绝，退出 1，见[日志](evidence/bad.log)。
- 另在副本移走 390-flag.png 后调用 `npm run audit:files`，应报缺失材料并退出 1，见[日志](evidence/missing.log)。原包复核与反例分开运行。页面等待上限 6 秒，输入重建单次上限 20 秒，包根验证各命令上限 300 秒。
