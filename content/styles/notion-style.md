# Notion Style（Notion 风格）

- **Slug**: `notion-style`
- **类型**: visual · **分类**: minimal
- **关键词**: Notion、文档、极简、清爽、工具、协作、笔记
- **在线 Demo**: https://www.stylekit.top/zh/styles/notion-style

## 定位与设计哲学

极简清爽的文档工具风格，强调内容可读性和功能性，使用微妙的边框、柔和的悬停效果和清晰的文字层级。

> A minimalist and clean document tool style emphasizing content readability and functionality, using subtle borders, gentle hover effects, and clear typographic hierarchy.

Notion Style 是一种源于 Notion 应用的极简设计风格，强调内容的可读性和功能的直观性。通过微妙的视觉元素和清晰的层级结构，让用户专注于内容本身。

核心理念：
- 内容优先：设计服务于内容，不喧宾夺主
- 功能清晰：每个元素都有明确的功能目的
- 微妙交互：悬停和点击反馈轻柔自然
- 层级分明：通过字体大小和颜色区分信息层级

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Notion Style 设计风格的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止使用大圆角 rounded-2xl 或更大
- 禁止使用渐变背景
- 禁止使用重阴影
- 禁止使用过于鲜艳的颜色
- 禁止过度装饰
- 禁止任何 translate 或 scale 动画（破坏文档工具的阅读稳定性）
- 禁止 hover 时出现边框变化或阴影跳变（信噪比过高，干扰用户专注内容）
- 禁止按钮使用 hover:-translate-y-* 上浮效果（Notion 是平铺文档，无漂浮感）

## 必须遵守

- 使用 Notion 标志性的米色背景 #f7f6f3
- 使用微妙的边框 border-gray-200
- 悬停效果使用浅灰背景 hover:bg-gray-100
- 保持清晰的文字层级
- 使用系统字体栈确保可读性
- 图标使用简洁的线性风格
- 卡片使用 group 类，hover 时左侧拖拽手柄 ⋮⋮ 从 opacity-0 变为 opacity-100（Drag Handle Illusion，Notion 标志性 UX 模式）
- 悬停背景仅从 #f7f6f3 变为 #efedea（Block Highlighting，极低信噪比反馈）
- active 状态仅加深背景色至 #e3e1db，禁止任何位移或缩放（Micro-click，文档工具的克制触感）
- 所有过渡 duration-150，保持效率工具的即时响应感
- 按钮使用透明底色 bg-transparent，hover:bg-[#efedea] active:bg-[#e3e1db]（Ultimate Restraint，无浮起无缩放）

## 配色

主色调：
- 文字: text-[#37352f] (Notion 深灰)
- 背景: bg-white, bg-[#f7f6f3]
- 边框: border-gray-200

强调色：
- 蓝色: text-[#2eaadc], bg-blue-50
- 红色: text-[#eb5757], bg-red-50
- 绿色: text-[#0f7b6c], bg-green-50
- 黄色: text-[#dfab01], bg-yellow-50

## 交互

- 悬停: hover:bg-[#efedea]（Block Highlighting，极低信噪比）
- 选中: bg-[#e3e1db]（Micro-click，仅加深背景）
- 聚焦: focus:ring-2 focus:ring-blue-500/30

## Animation & Interaction Rules

- Ultimate Restraint: 严格禁止任何 translate 或 scale 动画，文档工具要求绝对的视觉稳定性。
- Block Highlighting: hover 背景从 #f7f6f3 变为 #efedea（约 5% 亮度变化），transition-colors duration-150，信噪比刻意保持极低。
- Drag Handle Illusion: 卡片/列表项使用 group 类，左侧 ⋮⋮ 拖拽手柄 opacity-0 group-hover:opacity-100 transition-opacity duration-150，这是 Notion 标志性 UX 模式。
- Micro-click: active 状态仅加深背景至 #e3e1db，无其他任何视觉变化，体现效率工具的克制感。

## 自检

每次生成代码后检查：
1. 没有使用渐变
2. 圆角适中（rounded-md 或 rounded-lg）
3. 阴影轻柔（shadow-sm 或 shadow-md）
4. 整体感觉简洁清爽

## 必须遵循（Do）

- 使用 Notion 标志性的米色背景 #f7f6f3
- 使用微妙的边框 border-gray-200
- 悬停效果使用浅灰背景 hover:bg-gray-100
- 保持清晰的文字层级
- 使用系统字体栈确保可读性
- 图标使用简洁的线性风格
- 卡片使用 group 类，hover 时左侧拖拽手柄 ⋮⋮ 从 opacity-0 变为 opacity-100（Drag Handle Illusion，Notion 标志性 UX 模式）
- 悬停背景仅从 #f7f6f3 变为 #efedea（Block Highlighting，极低信噪比反馈）
- active 状态仅加深背景色至 #e3e1db，禁止任何位移或缩放（Micro-click，文档工具的克制触感）
- 所有过渡 duration-150，保持效率工具的即时响应感
- 按钮使用透明底色 bg-transparent，hover:bg-[#efedea] active:bg-[#e3e1db]（Ultimate Restraint，无浮起无缩放）

## 绝对禁止（Don't）

- 禁止使用大圆角 rounded-2xl 或更大
- 禁止使用渐变背景
- 禁止使用重阴影
- 禁止使用过于鲜艳的颜色
- 禁止过度装饰
- 禁止任何 translate 或 scale 动画（破坏文档工具的阅读稳定性）
- 禁止 hover 时出现边框变化或阴影跳变（信噪比过高，干扰用户专注内容）
- 禁止按钮使用 hover:-translate-y-* 上浮效果（Notion 是平铺文档，无漂浮感）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-gray-200",
    "radius": "rounded-md",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-sm",
    "md": "shadow-md",
    "lg": "shadow-lg",
    "none": "shadow-none",
    "hover": "hover:shadow-md",
    "focus": "focus:shadow-sm",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-colors duration-150",
    "active": "active:scale-95",
    "hoverOpacity": "hover:bg-gray-100"
  },
  "typography": {
    "heading": "font-semibold text-gray-900",
    "body": "text-gray-700",
    "mono": "font-mono text-gray-600 text-sm",
    "sizes": {
      "hero": "text-4xl md:text-5xl",
      "h1": "text-3xl md:text-4xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-base",
      "small": "text-sm"
    }
  },
  "spacing": {
    "section": "py-12 md:py-16",
    "container": "px-4 md:px-6",
    "card": "p-4 md:p-6",
    "gap": {
      "sm": "gap-2",
      "md": "gap-4",
      "lg": "gap-6"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white",
      "secondary": "bg-[#f7f6f3]",
      "accent": [
        "bg-blue-50",
        "bg-red-50",
        "bg-green-50",
        "bg-yellow-50"
      ]
    },
    "text": {
      "primary": "text-[#37352f]",
      "secondary": "text-gray-600",
      "muted": "text-gray-400"
    },
    "button": {
      "primary": "bg-[#2eaadc] text-white",
      "secondary": "bg-gray-100 text-gray-700"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "shadow-2xl",
      "bg-gradient-to-r",
      "bg-gradient-to-br"
    ],
    "patterns": [
      "^rounded-(?:2xl|3xl|full)",
      "^shadow-(?:2xl|inner)",
      "^bg-gradient"
    ],
    "reasons": {
      "rounded-2xl": "Notion style uses subtle rounded corners (rounded-md or rounded-lg)",
      "rounded-full": "Notion style avoids pill-shaped elements except for avatars",
      "shadow-2xl": "Notion style uses minimal, subtle shadows",
      "bg-gradient-to-r": "Notion style uses flat, solid colors without gradients"
    }
  },
  "required": {
    "button": [
      "rounded-md",
      "text-sm",
      "font-medium",
      "hover:bg-gray-100",
      "transition-colors",
      "duration-150"
    ],
    "card": [
      "bg-white",
      "rounded-lg"
    ],
    "input": [
      "bg-transparent",
      "border-0",
      "border-transparent",
      "rounded-none",
      "text-gray-900",
      "focus:outline-none",
      "transition-all",
      "focus:border-b-2",
      "focus:border-b-[#2383e2]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Notion Style 全局样式 */

:root {
  --notion-text: #37352f;
  --notion-text-gray: #9b9a97;
  --notion-bg: #ffffff;
  --notion-bg-gray: #f7f6f3;
  --notion-blue: #2eaadc;
  --notion-red: #eb5757;
  --notion-green: #0f7b6c;
  --notion-yellow: #dfab01;
  --notion-border: rgba(55, 53, 47, 0.09);
}

/* 基础文字样式 */
body {
  font-family: ui-sans-serif, -apple-system, BlinkMacSystemFont, "Segoe UI", Helvetica, "Apple Color Emoji", Arial, sans-serif;
  color: var(--notion-text);
  line-height: 1.5;
}

/* Notion 风格链接 */
.notion-link {
  color: var(--notion-text);
  text-decoration: underline;
  text-decoration-color: rgba(55, 53, 47, 0.4);
  text-underline-offset: 2px;
}

.notion-link:hover {
  text-decoration-color: var(--notion-text);
}

/* Notion 风格代码块 */
.notion-code {
  font-family: SFMono-Regular, Menlo, Consolas, "PT Mono", "Liberation Mono", Courier, monospace;
  font-size: 85%;
  background: rgba(135, 131, 120, 0.15);
  border-radius: 3px;
  padding: 0.2em 0.4em;
}

/* Notion 风格分割线 */
.notion-divider {
  border: none;
  border-top: 1px solid var(--notion-border);
  margin: 1rem 0;
}
@keyframes notion-style-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes notion-style-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.notion-style-card {
  position: relative;
  overflow: hidden;
}

.notion-style-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(55, 53, 47, 0.05), transparent);
  pointer-events: none;
}

.notion-style-card:hover::before {
  opacity: 1;
}

.notion-style-gradient {
  background: linear-gradient(135deg, #37352f, #2eaadc);
}

.notion-style-gradient-text {
  background: linear-gradient(135deg, #37352f, #2eaadc);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.notion-style-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(55, 53, 47, 0.08);
}

.notion-style-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.notion-style-animate-in {
  animation: notion-style-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 71,
  "contrast": {
    "score": 68,
    "ratio": 7.23,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#37352f",
        "bg": "#ffffff",
        "ratio": 12.26,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#4b5563",
        "bg": "#ffffff",
        "ratio": 7.56,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#9ca3af",
        "bg": "#ffffff",
        "ratio": 2.54,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#37352f",
        "bg": "#f7f6f3",
        "ratio": 11.35,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#4b5563",
        "bg": "#f7f6f3",
        "ratio": 6.99,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#2eaadc",
        "ratio": 2.66,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      }
    ]
  },
  "readability": {
    "score": 77,
    "fontSize": "text-base",
    "fontWeight": "font-semibold text-gray-900",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
