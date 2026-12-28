# PEAK LOG 参考工程

[已构建的单文件](dist/index.html)可直接双击，浏览器不需联网。页面只使用原生 HTML、CSS、JavaScript 和内联 SVG。修改点数保留在当前页面内，刷新时恢复本次构建的源表。所有样本均为合成点数。

## 安装与构建

保留题包结构，进入 reference 执行下列命令，或在题包根执行相同命令。Node.js 22、npm、可写目录和可用本机端口。首次安装需访问 npm 及 Playwright 的 Chromium 下载源，另需浏览器系统依赖。前两步为自动化复验准备依赖。

```sh
npm ci
npx playwright install chromium
npm run build
npm test
npm run preview
```

构建写入 reference/dist/index.html。预览服务绑定 127.0.0.1 的空闲端口，访问输出的网址，按 Ctrl+C 停止。也可 `PORT=4173 npm run preview` 指定端口。`npm run dev` 先构建再预览。

|命令|预期|
|---|---|
|包根 `node verify.mjs`|在 reference 自动安装、构建、核实 HTTP 预览并运行全检，退出 0|
|`npm test`|离线交互、布局、独立重建和数据异常测试，随后核对归档材料|
|`npm run replay`|两种视口各独立重建 42、46、42 三份输入并比对真实下载，退出 0|
|`npm run fault`|刻意保留旧 CSV，应报 R02 的最高点期望 46 实际 42，退出 1|
|`npm run fault:row`|刻意删除第 3 行最高点，应报原始行和字段，退出 1|
|`npm run audit:files`|按归档摘要核对文件、实测记录、上游许可和反例，退出 0|

运行中间件位于 reference/.checks。审核只适用于原始交付。手动换输入时使用副本，在 reference 中执行 `node tools/build.mjs ./sample.json ./.checks/sample`，打开 .checks/sample/index.html。主样本复制自 ../inputs/rows.json。三次回放和故障注入均将变体写入隔离目录。

## 数据与交互

[构建器](tools/build.mjs)在排序前检查原始数组、编号、字段与数值，随后将数据和图稿直接嵌入页面。[应用逻辑](src/app.js)用一张编号到当前有效值的表和一组命中编号作为输入。按时段排序后维护运行中的最高点，单独保存上一格纪录和是否突破。图、卡片、表和 CSV 都读取这组记录。悬浮和回放不修改命中集合。

点图上黄旗查看先前纪录，点明细铅笔修改数值。播放按 920 ms 一格推进，暂停后可继续，下一格在末尾回绕。当前定位用亮色竖带、圆环、文字和表格底色共同提示。换屏后依据容器宽高重新投影。测试可通过 `#count`、`#plot [data-flag="R05"]`、`#id`、`#prior`、`#gain` 观察，编辑路径为 `[data-edit="R02"]`、`#high`、`#apply`，`#reset` 恢复。测试无需调用界面的计算函数。
