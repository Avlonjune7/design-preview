# Design Preview

本地零后端、纯静态离线的设计系统与视觉流派预览工作台，收录 **84 套品牌规范** 与 **151 套美学流派**（共 **235 项**，统一十段式中文展示结构）。

## 特性
- **开箱即用**：单文件离线构建至 `dist/index.html`，断网双击 `file://` 直接浏览。
- **统一工作台**：跨库实时搜索、`全部 / 品牌 / 流派 / 收藏` 筛选、桌面/平板/手机视口切换、画框内悬浮章节目录、原文对照与一键复制 `/0-plan` 选型指令。

## Quick Start

```powershell
npm.cmd install
npm.cmd run build
npm.cmd run verify
```

直接双击或浏览器打开 `dist/index.html` 即可离线使用；本地开发调试运行 `npm.cmd run dev`。

## 目录结构

| 路径 | 说明 |
|---|---|
| `src/` | React + shadcn/ui 外层工作台源码 |
| `content/` | 235 套规范原文（`DESIGN.md` / 流派 `.md`）与 `meta.json` |
| `assets/` | 离线预览 HTML、SVG 图标与 `manifest.json` 校验清单 |
| `scripts/` | 自动扫描构建（`build.mjs`）、批量导入与 `verify.mjs` |
| `dist/` | 离线交付产物（`dist/index.html`） |

## 来源与许可
品牌与流派规范源自 `getdesign.md`、VoltAgent、`me-ui` 与 `me-style`，各条目保留原始出处与对应许可证文件。
