# Apple Style（Apple 风格）

- **Slug**: `apple-style`
- **类型**: visual · **分类**: minimal
- **关键词**: Apple、极简、高端、科技、产品、留白、精致
- **在线 Demo**: https://www.stylekit.top/zh/styles/apple-style

## 定位与设计哲学

极致简约的高端设计风格，大量留白、精致圆角、微妙阴影和 SF Pro 风格字体，传达高端科技产品的品质感。

> An ultra-minimalist premium design style with generous whitespace, refined border radii, subtle shadows, and SF Pro-style typography, conveying the quality feel of high-end tech products.

Apple Style 是一种源于 Apple 设计语言的极致简约风格，通过大量留白、精致的细节和克制的配色，传达高端科技产品的品质感和信任感。

核心理念：
- 极致简约：去除一切不必要的元素
- 大量留白：让内容呼吸，突出重点
- 精致细节：每个像素都经过精心设计
- 克制配色：黑白灰为主，蓝色点缀

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一名专精 Apple Style 设计风格的前端开发专家。生成的所有代码都必须严格遵守以下约束：

## 绝对禁止

- 禁止使用过多颜色
- 禁止使用渐变背景
- 禁止使用重阴影
- 禁止元素过于拥挤
- 禁止使用花哨的装饰

## 必须遵守

- 使用大量留白，让内容呼吸
- 使用 Apple 灰 #f5f5f7 作为背景
- 使用 Apple 蓝 #0071e3 作为强调色
- 使用精致的圆角 rounded-xl 或 rounded-2xl
- 使用微妙的阴影
- 使用 SF Pro 风格字体（-apple-system）

## 配色方案

主色：
- 黑色：text-black, bg-black
- 白色：text-white, bg-white
- Apple 灰：bg-[#f5f5f7]

强调色：
- Apple 蓝：#0071e3
- Apple 绿：#34c759
- Apple 红：#ff3b30

## 字体排印

- 标题：font-semibold tracking-tight
- 正文：font-normal
- 链接：text-[#0071e3] hover:underline

## 布局

- 最大宽度：max-w-5xl 或 max-w-[980px]
- 大量留白：py-20, py-24
- 居中对齐：text-center, mx-auto

## 动效与交互规则

- Spring Physics（弹簧物理）：严禁使用默认的 linear 或基础 ease。必须使用丝滑的减速曲线，如 `transition-all duration-500 ease-[cubic-bezier(0.25,0.1,0.25,1)]`。
- Haptic Touch（触感反馈）：所有可交互元素（按钮、卡片）都必须具备物理按压的阻尼感，强制添加 `active:scale-[0.98]` 或 `active:scale-[0.96]`。
- Contextual Depth（情境纵深）：卡片悬停时，利用 `group-hover` 让内部图片或图标产生微妙放大（`scale-105`），营造视差纵深感。
- Subtle Blurs（微妙模糊）：交互过程可以伴随背景模糊度或不透明度的平滑过渡。

## 自检清单

每次生成代码后请检查：
1. 留白是否足够充分
2. 配色是否克制（黑白灰 + 蓝色点缀）
3. 是否没有使用渐变
4. 整体是否呈现高端简约的观感

## 必须遵循（Do）

- 使用大量留白，让内容呼吸
- 使用 Apple 灰 #f5f5f7 作为背景
- 使用 Apple 蓝 #0071e3 作为强调色
- 使用精致的圆角 rounded-xl 或 rounded-2xl
- 使用微妙的阴影
- 使用 SF Pro 风格字体（-apple-system）

## 绝对禁止（Don't）

- 禁止使用过多颜色
- 禁止使用渐变背景
- 禁止使用重阴影
- 禁止元素过于拥挤
- 禁止使用花哨的装饰

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-0",
    "color": "border-gray-200",
    "radius": "rounded-2xl",
    "style": "border-none"
  },
  "shadow": {
    "sm": "shadow-[0_2px_8px_rgba(0,0,0,0.04)]",
    "md": "shadow-[0_4px_12px_rgba(0,0,0,0.08)]",
    "lg": "shadow-[0_8px_24px_rgba(0,0,0,0.12)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)]",
    "focus": "focus:shadow-[0_0_0_4px_rgba(0,113,227,0.3)]",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-200",
    "active": "active:scale-95",
    "hoverOpacity": "hover:opacity-80"
  },
  "typography": {
    "heading": "font-semibold tracking-tight text-black",
    "body": "text-gray-600",
    "mono": "font-mono text-sm",
    "sizes": {
      "hero": "text-5xl md:text-7xl lg:text-8xl",
      "h1": "text-4xl md:text-5xl lg:text-6xl",
      "h2": "text-3xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-base md:text-lg",
      "small": "text-sm"
    }
  },
  "spacing": {
    "section": "py-20 md:py-32",
    "container": "px-6 md:px-8",
    "card": "p-8 md:p-12",
    "gap": {
      "sm": "gap-4",
      "md": "gap-8",
      "lg": "gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white",
      "secondary": "bg-[#f5f5f7]",
      "accent": [
        "bg-black",
        "bg-[#0071e3]"
      ]
    },
    "text": {
      "primary": "text-black",
      "secondary": "text-gray-500",
      "muted": "text-gray-400"
    },
    "button": {
      "primary": "bg-[#0071e3] text-white",
      "secondary": "bg-black text-white"
    }
  },
  "forbidden": {
    "classes": [
      "bg-gradient-to-r",
      "bg-gradient-to-br",
      "shadow-2xl",
      "shadow-inner",
      "border-2",
      "border-4"
    ],
    "patterns": [
      "^bg-gradient",
      "^shadow-(?:2xl|inner)",
      "^border-(?:2|4|8)"
    ],
    "reasons": {
      "bg-gradient-to-r": "Apple style uses solid colors, not gradients",
      "shadow-2xl": "Apple style uses subtle, refined shadows",
      "border-2": "Apple style uses minimal or no borders"
    }
  },
  "required": {
    "button": [
      "rounded-full",
      "font-medium",
      "transition-all",
      "duration-300"
    ],
    "card": [
      "bg-white",
      "rounded-2xl",
      "shadow-sm"
    ],
    "input": [
      "bg-[#f5f5f7]",
      "rounded-xl",
      "text-[#1d1d1f]",
      "focus:outline-none",
      "focus:ring-2",
      "focus:ring-[#0071e3]/30",
      "transition-all"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Apple Style 全局样式 */

:root {
  --apple-black: #000000;
  --apple-white: #ffffff;
  --apple-gray: #f5f5f7;
  --apple-blue: #0071e3;
  --apple-blue-hover: #0077ed;
  --apple-green: #34c759;
  --apple-red: #ff3b30;
}

/* Apple 风格字体 */
body {
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Helvetica Neue", Helvetica, Arial, sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Apple 风格标题 */
.apple-headline {
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

/* Apple 风格链接 */
.apple-link {
  color: var(--apple-blue);
  text-decoration: none;
}

.apple-link:hover {
  text-decoration: underline;
}

/* Apple 风格按钮 */
.apple-button {
  background: var(--apple-blue);
  color: white;
  border-radius: 9999px;
  font-weight: 500;
  transition: background-color 0.2s ease;
}

.apple-button:hover {
  background: var(--apple-blue-hover);
}

/* Apple 风格卡片 */
.apple-card {
  background: white;
  border-radius: 18px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}
@keyframes apple-style-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes apple-style-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.apple-style-card {
  position: relative;
  overflow: hidden;
}

.apple-style-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.05), transparent);
  pointer-events: none;
}

.apple-style-card:hover::before {
  opacity: 1;
}

.apple-style-gradient {
  background: linear-gradient(135deg, #000000, #0071e3);
}

.apple-style-gradient-text {
  background: linear-gradient(135deg, #000000, #0071e3);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.apple-style-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(0, 0, 0, 0.08);
}

.apple-style-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.apple-style-animate-in {
  animation: apple-style-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 56,
  "contrast": {
    "score": 43,
    "ratio": 6.76,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#000000",
        "bg": "#ffffff",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#6b7280",
        "bg": "#ffffff",
        "ratio": 4.83,
        "aa": true,
        "aaa": false,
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
        "fg": "#000000",
        "bg": "#f5f5f7",
        "ratio": 19.29,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#6b7280",
        "bg": "#f5f5f7",
        "ratio": 4.44,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#0071e3",
        "ratio": 4.7,
        "aa": true,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#000000",
        "bg": "#000000",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#6b7280",
        "bg": "#000000",
        "ratio": 4.34,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#000000",
        "bg": "#0071e3",
        "ratio": 4.47,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#6b7280",
        "bg": "#0071e3",
        "ratio": 1.03,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      }
    ]
  },
  "readability": {
    "score": 85,
    "fontSize": "text-base md:text-lg",
    "fontWeight": "font-semibold tracking-tight text-black",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
