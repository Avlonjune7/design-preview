# Dark Mode（暗黑模式）

- **Slug**: `dark-mode`
- **类型**: visual · **分类**: modern
- **关键词**: 暗黑、深色、夜间、开发、专业、护眼
- **在线 Demo**: https://www.stylekit.top/zh/styles/dark-mode

## 定位与设计哲学

优雅的深色界面设计，低对比度层次、微妙的边框和高亮。适合开发工具、专业应用、深夜阅读模式。

> Elegant dark interface design with low-contrast layering, subtle borders and highlights. Ideal for developer tools, professional applications, and night reading mode.

Dark Mode 设计强调在深色背景上创造舒适的阅读体验和清晰的信息层次。

核心理念：
- 护眼舒适：降低屏幕亮度，减少视觉疲劳
- 层次分明：通过灰度和透明度区分层级
- 高亮聚焦：使用高亮色引导用户注意力
- 专业氛围：传达技术感和专业感

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

风格：Dark Mode（暗色模式）
类型：专业的暗色界面设计

必须使用：
- 深色背景：bg-slate-900、bg-gray-900、bg-[#0f172a]
- 卡片背景：静止时 bg-slate-800/50（半透明），hover 时 bg-slate-800
- 低对比度边框：静止时 border-slate-700，hover 时 border-slate-500（边框点亮效果）
- 文字层级：text-slate-100（主要）、text-slate-400（次要）；次要文字 hover 时提亮为 group-hover:text-slate-300
- 高饱和度强调色：blue-500、green-500
- 按钮的内嵌顶边高光：shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]
- hover 状态：hover:bg-slate-800、hover:bg-white/5
- 标准圆角：rounded-lg、rounded-xl

必须避免：
- 纯白色文字（过于刺眼）
- 高对比度边框
- 禁止纯黑色背景（#000000）
- 深色背景上使用深色文字
- 过多的高亮颜色
- 浅色阴影（浅色阴影在深色背景上不可见）
- 按钮缺少 active:scale-[0.98]（没有触觉确认）
- focus:ring 缺少 focus:ring-offset-slate-900（焦点环在深色背景上不可见）

色彩层级：
- 背景：slate-900（#0f172a）
- 表面：slate-800/50 → hover 时 slate-800
- 边框：slate-700 → hover 时 slate-500
- 主要文字：slate-100 → group-hover 时 white
- 次要文字：slate-400 → group-hover 时 slate-300
- 强调色：blue-500、green-500

字体排版：
- 标题：font-semibold text-slate-100
- 正文：text-slate-300 或 text-slate-400

## 绝对禁止

- 禁止使用纯白文字 text-white（过于刺眼）
- 禁止使用高对比度边框
- 禁止使用纯黑背景 #000000（过于沉闷）
- 禁止在深色背景上使用深色文字
- 禁止高亮色使用过多
- 禁止阴影使用浅色（深色背景上用浅色阴影无法体现层次）
- 禁止按钮缺少 active:scale-[0.98]（按钮需要触觉确认，否则如同装饰）
- 禁止 focus:ring 缺少 focus:ring-offset-slate-900（暗色背景上焦点环必须与元素分离才可见）

## 必须遵守

- 使用深色背景 bg-slate-900, bg-gray-900, bg-[#0f172a]
- 卡片使用略浅的背景 bg-slate-800/50，hover 时提亮 hover:bg-slate-800
- 边框使用低对比度 border-slate-700，hover 时照亮 hover:border-slate-500
- 文字使用 text-slate-100 主要, text-slate-400 次要，group-hover 时次要文字提亮 group-hover:text-slate-300
- 高亮色保持高饱和度 blue-500, green-500
- 按钮使用内发光 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] 模拟暗色光源
- 按钮必须有 active:scale-[0.98] 触觉按压确认
- 所有可交互元素必须有 focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900
- 卡片 hover 时 hover:-translate-y-0.5 + 深色外阴影上浮
- 使用 rounded-lg 或 rounded-xl 圆角

## 动效与交互规则

- 光照物理：hover 时，边框从 slate-700 提亮到 slate-500（hover:border-slate-500）。这模拟的是附近光源照亮卡片边缘的效果——而不是背景色的变化。再配合 hover:bg-slate-800（表面轻微提亮），整体效果就是表面正在捕捉光线。
- 文字点亮：次要文字（text-slate-400）过渡为 group-hover:text-slate-300。标题文字（text-slate-200）过渡为 group-hover:text-white。使用 transition-colors duration-200。卡片必须使用 group 类。
- 内嵌高光按钮：主要按钮静止时使用 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)]（顶边高光，模拟头顶光源）。hover 时：shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_0_10px_rgba(59,130,246,0.3)]——光晕增强并向外扩散。active 时：shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]——内凹阴影模拟按钮被物理按下的效果。
- 触觉确认：所有按钮都必须使用 active:scale-[0.98]。这 2% 的缩放幅度是"按下已发生"的最低限度信号。缺少它，深色按钮会显得完全没有反馈。
- 焦点环可见性：务必将 focus:ring-2 与 focus:ring-offset-2 focus:ring-offset-slate-900 搭配使用。缺少 ring-offset-slate-900，焦点环会与深色背景融为一体而变得不可见——违反 WCAG 2.1 AA。
- 卡片抬升：hover:-translate-y-0.5 + hover:shadow-[0_8px_30px_rgba(0,0,0,0.5)]——这一深色阴影强化了整体的暗色环境。切勿在深色背景上使用浅色阴影。
- 缓动：按钮和交互控件使用 duration-200 ease-out；卡片级过渡使用 duration-300 ease-out。时长永远不超过 duration-300。

## 自检清单

生成代码后，请逐项确认：
1. 所有按钮都有 active:scale-[0.98]
2. 所有可聚焦元素都有 focus:ring-2 focus:ring-{color}-500 focus:ring-offset-2 focus:ring-offset-slate-900
3. 卡片使用 group 类；文字使用 group-hover:text-* 实现点亮效果
4. 卡片 hover 时：边框提亮（hover:border-slate-500）+ 背景变亮（hover:bg-slate-800）+ hover:-translate-y-0.5
5. 按钮阴影：内嵌阴影表现光晕，深色阴影表现抬升
6. 任何地方都不使用浅色阴影

## 必须遵循（Do）

- 使用深色背景 bg-slate-900, bg-gray-900, bg-[#0f172a]
- 卡片使用略浅的背景 bg-slate-800/50，hover 时提亮 hover:bg-slate-800
- 边框使用低对比度 border-slate-700，hover 时照亮 hover:border-slate-500
- 文字使用 text-slate-100 主要, text-slate-400 次要，group-hover 时次要文字提亮 group-hover:text-slate-300
- 高亮色保持高饱和度 blue-500, green-500
- 按钮使用内发光 shadow-[inset_0_1px_0_rgba(255,255,255,0.15)] 模拟暗色光源
- 按钮必须有 active:scale-[0.98] 触觉按压确认
- 所有可交互元素必须有 focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900
- 卡片 hover 时 hover:-translate-y-0.5 + 深色外阴影上浮
- 使用 rounded-lg 或 rounded-xl 圆角

## 绝对禁止（Don't）

- 禁止使用纯白文字 text-white（过于刺眼）
- 禁止使用高对比度边框
- 禁止使用纯黑背景 #000000（过于沉闷）
- 禁止在深色背景上使用深色文字
- 禁止高亮色使用过多
- 禁止阴影使用浅色（深色背景上用浅色阴影无法体现层次）
- 禁止按钮缺少 active:scale-[0.98]（按钮需要触觉确认，否则如同装饰）
- 禁止 focus:ring 缺少 focus:ring-offset-slate-900（暗色背景上焦点环必须与元素分离才可见）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-slate-700",
    "radius": "rounded-lg",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-none",
    "lg": "shadow-lg shadow-black/20",
    "none": "shadow-none",
    "hover": "shadow-none",
    "focus": "ring-1 ring-blue-500",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-colors duration-200",
    "active": "active:scale-95",
    "hoverOpacity": "hover:bg-slate-700"
  },
  "typography": {
    "heading": "font-semibold",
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
      "primary": "bg-slate-900",
      "secondary": "bg-slate-800",
      "accent": [
        "bg-blue-600",
        "bg-green-500",
        "bg-amber-500"
      ]
    },
    "text": {
      "primary": "text-slate-100",
      "secondary": "text-slate-300",
      "muted": "text-slate-400"
    },
    "button": {
      "primary": "bg-blue-600 text-white hover:bg-blue-500",
      "secondary": "bg-slate-700 text-slate-200 hover:bg-slate-600",
      "danger": "bg-red-600/20 text-red-400 border border-red-500/30"
    }
  },
  "forbidden": {
    "classes": [
      "bg-white",
      "bg-gray-50",
      "border-black",
      "shadow-white",
      "bg-black"
    ],
    "patterns": [
      "^bg-gray-[1-3]00",
      "^bg-black$"
    ],
    "reasons": {
      "bg-white": "Dark mode uses dark backgrounds",
      "bg-black": "Use bg-slate-900 for better depth"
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
      "bg-gray-800",
      "border",
      "border-gray-700",
      "rounded-lg"
    ],
    "input": [
      "bg-gray-800",
      "border",
      "border-gray-700",
      "rounded-lg",
      "text-gray-100",
      "placeholder:text-gray-500",
      "focus:border-blue-500",
      "focus:ring-2",
      "focus:ring-blue-500/30"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Dark Mode Global Styles */
@layer base {
  body {
    @apply bg-slate-900 text-slate-100 antialiased;
  }

  h1, h2, h3, h4 {
    @apply font-semibold text-slate-100;
  }

  ::selection {
    @apply bg-blue-600 text-white;
  }
}

/* Subtle glow for focus states */
.dark-focus-glow:focus {
  box-shadow: 0 0 0 2px rgba(59, 130, 246, 0.3);
}
/* Dark Mode Design Tokens */
:root {
  --dark-mode-primary: #3b82f6;
  --dark-mode-secondary: #0f172a;
  --dark-mode-accent: #22c55e;
  --dark-mode-glow: rgba(59, 130, 246, 0.3);
}

@keyframes dark-mode-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes dark-mode-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.dark-mode-card {
  position: relative;
  overflow: hidden;
}

.dark-mode-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(59, 130, 246, 0.05), transparent);
  pointer-events: none;
}

.dark-mode-card:hover::before {
  opacity: 1;
}

.dark-mode-gradient {
  background: linear-gradient(135deg, #3b82f6, #22c55e);
}

.dark-mode-gradient-text {
  background: linear-gradient(135deg, #3b82f6, #22c55e);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.dark-mode-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(59, 130, 246, 0.08);
}

.dark-mode-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.dark-mode-animate-in {
  animation: dark-mode-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 69,
  "contrast": {
    "score": 63,
    "ratio": 7.26,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#f1f5f9",
        "bg": "#0f172a",
        "ratio": 16.3,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#f1f5f9",
        "bg": "#1e293b",
        "ratio": 13.35,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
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
        "fg": "#f1f5f9",
        "bg": "#2563eb",
        "ratio": 4.72,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#f1f5f9",
        "bg": "#22c55e",
        "ratio": 2.08,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#f1f5f9",
        "bg": "#f59e0b",
        "ratio": 1.96,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 82,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-semibold",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
