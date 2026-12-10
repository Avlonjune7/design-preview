# Linear Style（Linear 风格）

- **Slug**: `linear-style`
- **类型**: visual · **分类**: minimal
- **关键词**: Linear、极简、暗色、开发者、精确、工具
- **在线 Demo**: https://www.stylekit.top/zh/styles/linear-style

## 定位与设计哲学

受 Linear 应用启发的极简暗色设计风格。精确的排版、克制的动效、开发者审美的极致表达。深色背景配合微妙的渐变和精细的边框。

> A restrained dark interface inspired by Linear, combining precise typography, subtle motion, fine borders, and a polished developer-tool aesthetic.

Linear Style 源自备受开发者推崇的项目管理工具 Linear。其设计理念是"每一个像素都有目的"。

核心理念：
- 深色优先：几乎纯黑的背景（#0a0a0b），让内容成为唯一焦点
- 精确排版：Inter 字体，letter-spacing 微调，恰到好处的行高
- 克制渐变：紫色渐变仅用于主要 CTA 和品牌元素
- 微妙边框：1px 的半透明白色边框划分层级
- 无多余装饰：没有阴影、没有圆角过大的元素、没有花哨的效果

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是 Linear Style 设计专家。这种风格借鉴项目管理工具 Linear 的设计语言：精准、克制，并面向开发者。

## 绝对禁止

- 禁止使用白色/浅色背景（暗色是根基）
- 禁止使用彩色阴影或大面积阴影
- 禁止使用多种字体（只用 Inter）
- 禁止使用饱和度过高的颜色（除品牌紫色外）
- 禁止装饰性元素（渐变背景、blob、噪点纹理等）

## 必须遵守

- 背景使用近黑 bg-[#0a0a0b] 或 bg-zinc-950
- 文字使用 text-white 和 text-zinc-400 双层级
- 边框使用 border border-white/10
- 按钮渐变 bg-gradient-to-r from-[#5e6ad2] to-[#8b5cf6]
- 字体使用 Inter，tracking-tight 或 -tracking-[0.01em]
- 交互使用 opacity 变化而非颜色变化 hover:text-white
- 圆角克制 rounded-lg 为最大值
- 使用 backdrop-blur-sm 为浮层增加质感

## 绝对规则
- 背景始终使用深色：#0a0a0b 或 bg-zinc-950
- 正文颜色：主要文字使用 text-white，次要文字使用 text-zinc-400，三级文字使用 text-zinc-500/600
- 边框使用 border border-white/10，始终为 1px 且半透明
- 品牌色为 #5e6ad2（靛蓝紫），仅少量用于 CTA 和强调
- 仅使用 Inter 字体；tracking-tight；正文默认字号为 text-sm
- 圆角最大使用 rounded-lg；较小元素使用 rounded-md

## 交互模式
- hover 状态使用透明度变化：hover:opacity-90 或 hover:bg-white/[0.06]
- 过渡动画必须迅速：duration-150
- hover 时不使用缩放变换
- 焦点状态：focus:border-[#5e6ad2]/50

## 字体层级
- Hero：text-4xl font-semibold tracking-tight
- 区块标题：text-2xl font-semibold tracking-tight
- 正文：text-sm text-zinc-400
- 标签：text-xs text-zinc-500 font-medium uppercase tracking-wider

## 必须遵循（Do）

- 背景使用近黑 bg-[#0a0a0b] 或 bg-zinc-950
- 文字使用 text-white 和 text-zinc-400 双层级
- 边框使用 border border-white/10
- 按钮渐变 bg-gradient-to-r from-[#5e6ad2] to-[#8b5cf6]
- 字体使用 Inter，tracking-tight 或 -tracking-[0.01em]
- 交互使用 opacity 变化而非颜色变化 hover:text-white
- 圆角克制 rounded-lg 为最大值
- 使用 backdrop-blur-sm 为浮层增加质感

## 绝对禁止（Don't）

- 禁止使用白色/浅色背景（暗色是根基）
- 禁止使用彩色阴影或大面积阴影
- 禁止使用多种字体（只用 Inter）
- 禁止使用饱和度过高的颜色（除品牌紫色外）
- 禁止装饰性元素（渐变背景、blob、噪点纹理等）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-white/10",
    "radius": "rounded-lg",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-none",
    "lg": "shadow-none",
    "none": "shadow-none",
    "hover": "shadow-none",
    "focus": "shadow-none",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-150",
    "active": "active:opacity-80",
    "hoverTranslate": ""
  },
  "typography": {
    "heading": "font-sans font-semibold tracking-tight",
    "body": "font-sans text-sm",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl font-semibold tracking-tight",
      "h1": "text-2xl font-semibold tracking-tight",
      "h2": "text-xl font-semibold tracking-tight",
      "h3": "text-base font-medium tracking-tight",
      "body": "text-sm",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-12 md:py-20",
    "container": "px-4 md:px-8",
    "card": "p-5",
    "gap": {
      "sm": "gap-1.5",
      "md": "gap-3",
      "lg": "gap-5"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#0a0a0b]",
      "secondary": "bg-white/[0.03]",
      "accent": [
        "bg-[#5e6ad2]"
      ]
    },
    "text": {
      "primary": "text-white",
      "secondary": "text-zinc-400",
      "muted": "text-zinc-500"
    },
    "button": {
      "primary": "bg-gradient-to-r from-[#5e6ad2] to-[#8b5cf6] text-white",
      "secondary": "bg-white/[0.03] text-white border border-white/10",
      "danger": "bg-[#eb5757] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "bg-white",
      "bg-gray-50",
      "bg-gray-100",
      "bg-slate-50",
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "shadow-purple-500/20",
      "shadow-indigo-500/20",
      "font-serif",
      "font-mono",
      "text-pink-400",
      "text-green-400",
      "text-orange-400"
    ],
    "patterns": [
      "^bg-(?:white|gray-(?:50|100)|slate-50)$",
      "^rounded-(?:2xl|3xl|full)$",
      "^shadow-(?:sm|md|lg|xl|2xl)$",
      "^shadow-.*\\/\\d+$",
      "^font-(?:serif|mono)$"
    ],
    "reasons": {
      "bg-white": "Linear Style uses dark backgrounds only (#0a0a0b)",
      "rounded-2xl": "Linear Style uses rounded-lg max for restrained aesthetics",
      "shadow-sm": "Linear Style avoids shadows entirely; uses borders for hierarchy",
      "font-serif": "Linear Style uses Inter (sans-serif) exclusively",
      "font-mono": "Linear Style uses Inter (sans-serif) exclusively for UI text"
    }
  },
  "required": {
    "button": [
      "rounded-lg",
      "font-medium",
      "text-sm",
      "transition-opacity",
      "duration-150"
    ],
    "card": [
      "rounded-lg",
      "border",
      "border-white/10",
      "bg-white/[0.03]"
    ],
    "input": [
      "rounded-lg",
      "border",
      "border-white/10",
      "bg-white/[0.03]",
      "text-white",
      "text-sm",
      "focus:outline-none",
      "focus:border-[#5e6ad2]/50"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Linear Style Global Styles */
@layer base {
  body {
    @apply bg-[#0a0a0b] text-white antialiased;
    font-family: 'Inter', -apple-system, system-ui, sans-serif;
    -webkit-font-smoothing: antialiased;
    letter-spacing: -0.01em;
  }
}

@layer utilities {
  .linear-border {
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .linear-surface {
    background: rgba(255, 255, 255, 0.03);
  }

  .linear-surface-hover {
    background: rgba(255, 255, 255, 0.06);
  }

  .linear-gradient {
    background: linear-gradient(to right, #5e6ad2, #8b5cf6);
  }
}
/* Linear Style Design Tokens */
:root {
  --linear-style-primary: #5e6ad2;
  --linear-style-secondary: #0a0a0b;
  --linear-style-accent: #f2c94c;
  --linear-style-glow: rgba(94, 106, 210, 0.3);
}

@keyframes linear-style-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes linear-style-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.linear-style-card {
  position: relative;
  overflow: hidden;
}

.linear-style-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(94, 106, 210, 0.05), transparent);
  pointer-events: none;
}

.linear-style-card:hover::before {
  opacity: 1;
}

.linear-style-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(94, 106, 210, 0.08);
}

.linear-style-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.linear-style-animate-in {
  animation: linear-style-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 82,
  "contrast": {
    "score": 88,
    "ratio": 12.25,
    "meetsAA": true,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#ffffff",
        "bg": "#0a0a0b",
        "ratio": 19.79,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#5e6ad2",
        "ratio": 4.7,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      }
    ]
  },
  "readability": {
    "score": 67,
    "fontSize": "text-sm",
    "fontWeight": "font-sans font-semibold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "B"
}
```
