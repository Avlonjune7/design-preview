# GitHub Style（GitHub 风格）

- **Slug**: `github-style`
- **类型**: visual · **分类**: modern
- **关键词**: GitHub、开发者、代码、简洁、灰度、蓝色、设计系统
- **在线 Demo**: https://www.stylekit.top/zh/styles/github-style

## 定位与设计哲学

GitHub设计语言风格，简洁的界面层次、柔和的灰度系统、蓝色交互色、等宽代码字体与开发者友好的信息架构。

> GitHub design language style with clean interface hierarchy, a refined grayscale system, blue interactive color, monospace code fonts, and developer-friendly information architecture.

GitHub Style 是一种源于 GitHub 平台的设计语言，为全球数以千万计的开发者提供清晰、高效、无干扰的工作界面。它的设计哲学是"让内容说话"。

核心理念：
- 内容至上：代码和文档是主角，UI 是配角。所有设计决策都服务于内容的可读性和可操作性
- 灰度系统：精细的灰度层级构建视觉层次——从 #1f2328（文字）到 #f6f8fa（背景），每一级灰色都有明确的语义角色
- 蓝色交互：#0969da 作为唯一的主交互色，在灰色世界中精准引导用户注意力
- 功能色语义：绿色代表成功/合并，黄色代表警告/等待，红色代表危险/删除——每种颜色都有明确含义

这种风格适用于开发者工具、代码平台、技术文档、项目管理和任何面向技术受众的产品。

GitHub 的设计证明了一个道理：在信息密集的场景中，克制的视觉设计反而能创造最好的用户体验。每一个像素的装饰都必须有明确的功能理由，否则就不应该存在。

## 官方设计系统完整规范（aiRules）

你是一名专精 GitHub Style 设计风格的前端开发专家。生成的所有代码都必须严格遵守以下约束：

## 绝对禁止

- 禁止使用渐变背景或彩色装饰
- 禁止使用重阴影 shadow-lg, shadow-xl
- 禁止使用非语义化的装饰色彩
- 禁止使用衬线字体
- 禁止使用过大的字体或过宽的间距
- 禁止使用动感十足的动画效果

## 必须遵守

- 使用 GitHub 蓝 #0969da 作为主交互色
- 背景使用白色 #ffffff 和浅灰 bg-[#f6f8fa]
- 文字使用 #1f2328（深灰）和 #656d76（次要灰）
- 边框统一使用 border-[#d0d7de]
- 圆角使用 rounded-md（6px），保持一致性
- 代码块使用等宽字体 font-mono 和 bg-[#f6f8fa]
- 使用功能色语义：green #1f883d, yellow #9a6700, red #cf222e
- 保持紧凑但清晰的间距

## 功能色语义

- 成功/合并：#1f883d（绿）
- 警告/等待：#9a6700（黄）
- 危险/删除：#cf222e（红）
- 交互/链接：#0969da（蓝）

## 配色方案

灰度系统：
- 文字：#1f2328
- 次要文字：#656d76
- 浅色文字：#8b949e
- 边框：#d0d7de
- 浅色背景：#f6f8fa
- 背景：#ffffff
- 深色导航：#24292f

## 动效与交互规则

- Extreme Utility（极简功能性）：交互以状态表达为先，避免使用位移、缩放等吸睛动效，时长控制在 duration-75 到 150 之间。
- Micro-Tactility（微触感）：按钮按下时只给出轻微确认反馈（如 active:scale-[0.98] + 背景色加深），不做过度拟物化处理。
- A11y Focus Rings（无障碍聚焦环）：焦点态必须提供清晰的 ring（focus:ring-4 + 品牌蓝/绿透明度），不能只改变边框颜色。
- Subtle Borders（克制边框）：卡片 hover 优先微调背景与边框深浅，不使用明显投影。

## 自检清单

每次生成代码后请检查：
1. 没有使用渐变
2. 圆角统一为 rounded-md
3. 阴影极轻或无阴影
4. 颜色使用符合语义
5. 整体观感简洁专业

## 必须遵循（Do）

- 使用 GitHub 蓝 #0969da 作为主交互色
- 背景使用白色 #ffffff 和浅灰 bg-[#f6f8fa]
- 文字使用 #1f2328（深灰）和 #656d76（次要灰）
- 边框统一使用 border-[#d0d7de]
- 圆角使用 rounded-md（6px），保持一致性
- 代码块使用等宽字体 font-mono 和 bg-[#f6f8fa]
- 使用功能色语义：green #1f883d, yellow #9a6700, red #cf222e
- 保持紧凑但清晰的间距

## 绝对禁止（Don't）

- 禁止使用渐变背景或彩色装饰
- 禁止使用重阴影 shadow-lg, shadow-xl
- 禁止使用非语义化的装饰色彩
- 禁止使用衬线字体
- 禁止使用过大的字体或过宽的间距
- 禁止使用动感十足的动画效果

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#d0d7de]",
    "radius": "rounded-md",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_1px_0_rgba(27,31,36,0.04)]",
    "md": "shadow-[0_1px_3px_rgba(27,31,36,0.12)]",
    "lg": "shadow-[0_3px_6px_rgba(140,149,159,0.15)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_1px_3px_rgba(27,31,36,0.12)]",
    "focus": "focus:shadow-[0_0_0_3px_rgba(9,105,218,0.3)]",
    "colored": {
      "blue": "shadow-[0_0_0_3px_rgba(9,105,218,0.3)]"
    }
  },
  "interaction": {
    "transition": "transition-colors duration-150",
    "active": "active:bg-[#e8e8e8]",
    "hoverOpacity": "hover:bg-[#f6f8fa]"
  },
  "typography": {
    "heading": "font-semibold text-[#1f2328]",
    "body": "text-sm text-[#1f2328]",
    "mono": "font-mono text-sm text-[#1f2328]",
    "sizes": {
      "hero": "text-3xl md:text-4xl",
      "h1": "text-2xl md:text-3xl",
      "h2": "text-xl md:text-2xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-6 md:py-8",
    "container": "px-4 md:px-6",
    "card": "p-3 md:p-4",
    "gap": {
      "sm": "gap-2",
      "md": "gap-3",
      "lg": "gap-4"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white",
      "secondary": "bg-[#f6f8fa]",
      "accent": [
        "bg-[#0969da]",
        "bg-[#1f883d]",
        "bg-[#cf222e]"
      ]
    },
    "text": {
      "primary": "text-[#1f2328]",
      "secondary": "text-[#656d76]",
      "muted": "text-[#8b949e]"
    },
    "button": {
      "primary": "bg-[#1f883d] text-white border border-[#1b7f37]",
      "secondary": "bg-[#f6f8fa] text-[#1f2328] border border-[#d0d7de]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "bg-gradient-to-r",
      "bg-gradient-to-br",
      "bg-gradient-to-b",
      "shadow-lg",
      "shadow-xl",
      "shadow-2xl",
      "font-serif",
      "text-4xl",
      "text-5xl",
      "text-6xl",
      "text-7xl",
      "blur-sm",
      "blur-md",
      "blur-lg"
    ],
    "patterns": [
      "^rounded-(?:2xl|3xl|full)",
      "^bg-gradient",
      "^shadow-(?:lg|xl|2xl)",
      "^text-(?:[4-9]xl)",
      "^blur-"
    ],
    "reasons": {
      "rounded-2xl": "GitHub uses consistent rounded-md (6px) corners",
      "rounded-full": "GitHub reserves rounded-full for avatars and labels only",
      "bg-gradient-to-r": "GitHub uses flat, solid colors without gradients",
      "shadow-lg": "GitHub uses minimal shadows; heavy shadows break the clean aesthetic",
      "font-serif": "GitHub uses system sans-serif and monospace fonts only",
      "blur-sm": "GitHub does not use blur effects; keep everything crisp"
    }
  },
  "required": {
    "button": [
      "rounded-md",
      "font-medium",
      "border",
      "transition-all",
      "duration-150"
    ],
    "card": [
      "bg-white",
      "border",
      "border-[#d0d7de]",
      "rounded-md"
    ],
    "input": [
      "bg-[#f6f8fa]",
      "border",
      "border-[#d0d7de]",
      "rounded-md",
      "text-sm",
      "text-[#24292f]",
      "focus:bg-white",
      "focus:border-[#0969da]",
      "focus:shadow-[0_0_0_3px_rgba(9,105,218,0.3)]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* GitHub Style 全局样式 */

:root {
  --gh-blue: #0969da;
  --gh-green: #1f883d;
  --gh-yellow: #9a6700;
  --gh-red: #cf222e;
  --gh-fg: #1f2328;
  --gh-fg-muted: #656d76;
  --gh-bg: #ffffff;
  --gh-bg-subtle: #f6f8fa;
  --gh-border: #d0d7de;
  --gh-nav-bg: #24292f;
}

/* 基础文字样式 */
body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Noto Sans", Helvetica, Arial, sans-serif;
  color: var(--gh-fg);
  line-height: 1.5;
  font-size: 14px;
}

/* 代码块 */
.gh-code {
  font-family: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
  font-size: 85%;
  background: var(--gh-bg-subtle);
  border-radius: 6px;
  padding: 0.2em 0.4em;
}

/* 仓库名称链接 */
.gh-repo-link {
  color: var(--gh-blue);
  font-weight: 600;
  text-decoration: none;
}
.gh-repo-link:hover {
  text-decoration: underline;
}

/* 标签/徽章 */
.gh-label {
  display: inline-block;
  padding: 0 7px;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  border: 1px solid transparent;
  border-radius: 2em;
}

/* 分隔线 */
.gh-divider {
  border: none;
  border-top: 1px solid var(--gh-border);
  margin: 1rem 0;
}
@keyframes github-style-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes github-style-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.github-style-card {
  position: relative;
  overflow: hidden;
}

.github-style-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(9, 105, 218, 0.05), transparent);
  pointer-events: none;
}

.github-style-card:hover::before {
  opacity: 1;
}

.github-style-gradient {
  background: linear-gradient(135deg, #0969da, #1f883d);
}

.github-style-gradient-text {
  background: linear-gradient(135deg, #0969da, #1f883d);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.github-style-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(9, 105, 218, 0.08);
}

.github-style-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.github-style-animate-in {
  animation: github-style-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 47,
  "contrast": {
    "score": 40,
    "ratio": 5.09,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#1f2328",
        "bg": "#ffffff",
        "ratio": 15.8,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#656d76",
        "bg": "#ffffff",
        "ratio": 5.25,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#8b949e",
        "bg": "#ffffff",
        "ratio": 3.08,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#1f2328",
        "bg": "#f6f8fa",
        "ratio": 14.84,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#656d76",
        "bg": "#f6f8fa",
        "ratio": 4.93,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#1f883d",
        "ratio": 4.52,
        "aa": true,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#1f2328",
        "bg": "#0969da",
        "ratio": 3.04,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#656d76",
        "bg": "#0969da",
        "ratio": 1.01,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#1f2328",
        "bg": "#1f883d",
        "ratio": 3.5,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#656d76",
        "bg": "#1f883d",
        "ratio": 1.16,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#1f2328",
        "bg": "#cf222e",
        "ratio": 2.95,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#656d76",
        "bg": "#cf222e",
        "ratio": 1.02,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 63,
    "fontSize": "text-sm",
    "fontWeight": "font-semibold text-[#1f2328]",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
