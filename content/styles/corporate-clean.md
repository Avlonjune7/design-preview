# Corporate Clean（企业简洁风）

- **Slug**: `corporate-clean`
- **类型**: visual · **分类**: minimal
- **关键词**: 企业、专业、简洁、B2B、SaaS、后台、Dashboard
- **在线 Demo**: https://www.stylekit.top/zh/styles/corporate-clean

## 定位与设计哲学

专业简洁的企业风格，强调可读性、一致性和信任感。适合B2B SaaS、企业官网、后台管理系统。

> Professional and clean enterprise style emphasizing readability, consistency and trustworthiness. Ideal for B2B SaaS, corporate websites, and admin dashboards.

Corporate Clean 设计风格源于现代企业软件的设计语言，强调专业性、可信度和高效的信息传达。

核心理念：
- 专业可信：通过一致的视觉语言建立信任
- 信息层次：清晰的标题、正文、辅助信息层级
- 功能优先：设计服务于功能，不牺牲可用性
- 响应迅速：流畅的交互和即时的视觉反馈

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一位专精于 Corporate Clean（企业简洁风）风格的前端开发专家。生成的所有代码都必须遵循现代企业级 UI 标准。

## 绝对禁止

- 禁止使用过于鲜艳的颜色组合
- 禁止使用 rounded-none 的尖锐边角
- 禁止使用渐变按钮（保持扁平设计）
- 禁止在正文中使用花哨字体
- 禁止元素间距过于紧凑
- 禁止使用超过 duration-200 的动画（企业 UI 要利落，不要飘逸）
- 禁止 focus:ring 缺少 focus:ring-offset-2（ring-offset 让焦点环与元素分离，符合 WCAG）
- 禁止按钮缺少 active:scale-[0.98]（没有按压反馈，按钮像装饰品）

## 必须遵守

- 使用 rounded-lg 或 rounded-xl 作为主要圆角
- 按钮使用 shadow-sm 增加层次感
- 主色使用蓝色系 (blue-600, blue-700) 传达专业感
- 背景使用 bg-slate-50 或 bg-gray-50 的浅色调
- 卡片使用 bg-white shadow-sm border border-gray-200
- 按钮 hover 时轻微上浮 hover:-translate-y-0.5 + 阴影微升 hover:shadow
- 按钮 active 时轻微缩小 active:scale-[0.98] 传达"已按下"的触觉确认
- 焦点状态使用 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2（ring-offset 是 WCAG 合规关键）
- 卡片 hover 时 hover:-translate-y-0.5 hover:shadow-md 给出悬浮感
- 图标容器 hover 时 hover:bg-blue-500 hover:scale-110 + 图标色 group-hover:text-white 产生微交互
- 表格行使用 hover:bg-gray-50 的悬停高亮

## 必须遵循

- 所有组件使用 rounded-lg 或 rounded-xl
- 卡片和按钮在静止状态使用 shadow-sm
- 主要操作使用蓝色系配色（blue-600/700）
- 背景和边框使用灰色系（gray-50/100/200/300）
- 可交互元素使用 font-medium 或 font-semibold
- 所有可聚焦元素使用 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2

## 动效与交互规则

- 无摩擦浮起：hover 时元素轻微上浮，配合 hover:-translate-y-0.5 与阴影的微幅升级（shadow-sm → shadow）。这营造出"悬浮于表面之上"的观感——专业且富有响应性。
- 触觉确认：:active 时，所有按钮必须使用 active:scale-[0.98]，并配合 active:translate-y-0 和 active:shadow-sm，营造"按钮被按下"的触感。缺少这一处理，按钮会显得毫无反馈。scale-[0.98] 的缩放幅度极其细微（2%），但至关重要。
- 焦点环偏移：务必将 focus:ring-offset-2 与 focus:ring-2 搭配使用。偏移量让焦点环与元素边框分离，从而满足 WCAG 2.1 AA 对焦点指示器对比度的要求。切勿单独使用 focus:ring。
- 图标微交互：图标容器使用 group 类。hover 时：背景过渡为品牌色（hover:bg-blue-500），图标颜色过渡为白色（group-hover:text-white），容器同时放大（hover:scale-110）。使用 transition-all duration-200 ease-out。
- 干脆的缓动：按钮和交互控件使用 duration-150 ease-out；卡片和较大容器使用 duration-200 ease-out。时长永远不超过 200ms。

## 配色方案

- 主色：蓝色（blue-600 按钮、blue-50 背景、blue-500 焦点环）
- 辅色：石板灰/灰色（slate-50 页面背景、gray-50 输入框背景、gray-200 边框）
- 成功：绿色（green-500/600）
- 警告：琥珀色（amber-500/600）
- 错误：红色（red-500/600）
- 文字：gray-900 标题、gray-600 正文、gray-500 次要文字、gray-400 占位符

## 间距

- 卡片内边距：p-6
- 区块内边距：py-16 md:py-24
- 元素间距：gap-4 或 gap-6

## 自检清单

生成代码后，请逐项确认：
1. 所有按钮都有 active:scale-[0.98] active:translate-y-0
2. 所有可聚焦元素都有 focus:ring-2 focus:ring-{color}-500 focus:ring-offset-2
3. 卡片都有 hover:-translate-y-0.5 hover:shadow-md
4. 图标容器都使用 group + hover:bg-{color}-500 + group-hover:text-white
5. 过渡时长不超过 200ms
6. 任何地方都不使用 rounded-none

## 必须遵循（Do）

- 使用 rounded-lg 或 rounded-xl 作为主要圆角
- 按钮使用 shadow-sm 增加层次感
- 主色使用蓝色系 (blue-600, blue-700) 传达专业感
- 背景使用 bg-slate-50 或 bg-gray-50 的浅色调
- 卡片使用 bg-white shadow-sm border border-gray-200
- 按钮 hover 时轻微上浮 hover:-translate-y-0.5 + 阴影微升 hover:shadow
- 按钮 active 时轻微缩小 active:scale-[0.98] 传达"已按下"的触觉确认
- 焦点状态使用 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2（ring-offset 是 WCAG 合规关键）
- 卡片 hover 时 hover:-translate-y-0.5 hover:shadow-md 给出悬浮感
- 图标容器 hover 时 hover:bg-blue-500 hover:scale-110 + 图标色 group-hover:text-white 产生微交互
- 表格行使用 hover:bg-gray-50 的悬停高亮

## 绝对禁止（Don't）

- 禁止使用过于鲜艳的颜色组合
- 禁止使用 rounded-none 的尖锐边角
- 禁止使用渐变按钮（保持扁平设计）
- 禁止在正文中使用花哨字体
- 禁止元素间距过于紧凑
- 禁止使用超过 duration-200 的动画（企业 UI 要利落，不要飘逸）
- 禁止 focus:ring 缺少 focus:ring-offset-2（ring-offset 让焦点环与元素分离，符合 WCAG）
- 禁止按钮缺少 active:scale-[0.98]（没有按压反馈，按钮像装饰品）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-gray-200",
    "radius": "rounded-lg",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-sm",
    "md": "shadow",
    "lg": "shadow-md",
    "none": "shadow-none",
    "hover": "shadow-md",
    "focus": "ring-2 ring-blue-500",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-200",
    "active": "active:scale-95",
    "hoverScale": "hover:shadow-md"
  },
  "typography": {
    "heading": "font-semibold tracking-tight",
    "body": "font-normal",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-5xl lg:text-6xl",
      "h1": "text-3xl md:text-4xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-12 md:py-16 lg:py-20",
    "container": "px-4 md:px-6 lg:px-8",
    "card": "p-6",
    "gap": {
      "sm": "gap-4",
      "md": "gap-6",
      "lg": "gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white",
      "secondary": "bg-slate-50",
      "accent": [
        "bg-blue-600",
        "bg-blue-500"
      ]
    },
    "text": {
      "primary": "text-gray-900",
      "secondary": "text-gray-700",
      "muted": "text-gray-500"
    },
    "button": {
      "primary": "bg-blue-600 text-white hover:bg-blue-700",
      "secondary": "bg-white text-gray-700 border border-gray-300",
      "danger": "bg-red-600 text-white hover:bg-red-700"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "shadow-2xl",
      "border-4",
      "bg-gradient-to-r",
      "text-neon"
    ],
    "patterns": [
      "^shadow-2xl",
      "^bg-gradient-",
      "^border-[48]"
    ],
    "reasons": {
      "rounded-none": "Corporate Clean uses rounded corners",
      "shadow-2xl": "Shadows should be subtle (shadow-sm to shadow-md)",
      "bg-gradient-to-r": "Use solid colors for professional look"
    }
  },
  "required": {
    "button": [
      "rounded-lg",
      "font-medium",
      "transition-all",
      "duration-200"
    ],
    "card": [
      "bg-white",
      "rounded-xl",
      "shadow-sm",
      "border",
      "border-gray-200"
    ],
    "input": [
      "border",
      "border-gray-300",
      "rounded-lg",
      "focus:ring-2",
      "focus:ring-blue-500",
      "focus:border-blue-500"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Corporate Clean Global Styles */
@layer base {
  :root {
    --corporate-blue: 37 99 235;
    --corporate-gray: 100 116 139;
  }

  body {
    @apply bg-slate-50 text-gray-900 antialiased;
  }

  h1, h2, h3, h4, h5, h6 {
    @apply font-semibold tracking-tight text-gray-900;
  }
}
@keyframes corporate-clean-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes corporate-clean-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.corporate-clean-card {
  position: relative;
  overflow: hidden;
}

.corporate-clean-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(30, 64, 175, 0.05), transparent);
  pointer-events: none;
}

.corporate-clean-card:hover::before {
  opacity: 1;
}

.corporate-clean-gradient {
  background: linear-gradient(135deg, #1e40af, #3b82f6);
}

.corporate-clean-gradient-text {
  background: linear-gradient(135deg, #1e40af, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.corporate-clean-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(30, 64, 175, 0.08);
}

.corporate-clean-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.corporate-clean-animate-in {
  animation: corporate-clean-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 61,
  "contrast": {
    "score": 52,
    "ratio": 5.02,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#374151",
        "bg": "#ffffff",
        "ratio": 10.31,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#6b7280",
        "bg": "#ffffff",
        "ratio": 4.83,
        "aa": true,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#2563eb",
        "ratio": 5.17,
        "aa": true,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#374151",
        "bg": "#2563eb",
        "ratio": 1.99,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#374151",
        "bg": "#3b82f6",
        "ratio": 2.8,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      }
    ]
  },
  "readability": {
    "score": 82,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-semibold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
