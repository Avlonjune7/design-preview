# Design Preview

本地零后端、纯静态离线的设计系统预览工作台（84 套品牌 + 151 套流派，共 235 项，支持 `file://` 双击）。

## 命令
- 开发预览：`npm.cmd run dev`（`http://localhost:5173`）
- 离线构建：`npm.cmd run build`（自动扫描 `content/` 生成 `dist/index.html`）
- 统一验收：`npm.cmd run verify`（构建 + 清单 SHA-256 + 离线含空格目录双端实测）

## 目录与边界
- 外层框架：`src/`（React + shadcn/ui，遵循项目根 [DESIGN.md](DESIGN.md)）
- 内容资产：`content/`、`assets/`（遵循 `.specs/content-contract.md`，保留来源与许可证）
- 离线产物：`dist/index.html`（不入库，由 `npm.cmd run build` 生成）
- 原则：外框固定 Linear 暗色；内嵌展示页通过 `<iframe>` 隔离；不修改原仓库 `D:/project/0`。
