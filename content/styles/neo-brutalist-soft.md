# Neo-Brutalist Soft（柔和野兽派）

- **Slug**: `neo-brutalist-soft`
- **类型**: visual · **分类**: expressive
- **关键词**: 柔和野兽派、温和对比、浅色阴影、细边框、淡彩
- **在线 Demo**: https://www.stylekit.top/zh/styles/neo-brutalist-soft

## 定位与设计哲学

Neo-Brutalist 的温和版本。保留硬边缘阴影和无圆角特性，但使用更柔和的配色、较细的边框和更温和的对比度。

> A gentler version of Neo-Brutalist. Retains hard-edge shadows and no-rounded-corner characteristics, but uses softer colors, thinner borders, and milder contrast.

Neo-Brutalist Soft（柔和野兽派）是原版 Neo-Brutalist 的温和变体。它保留了核心的结构特征——无圆角、硬边缘阴影、hover 位移效果——但通过以下方式软化了视觉冲击：

调整策略：
- 边框从 4px 减为 2px
- 阴影颜色使用灰色而非纯黑
- 配色使用柔和的马卡龙色调
- 对比度适度降低，更护眼

适用场景：需要野兽派风格但目标用户偏好温和视觉的产品

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Neo-Brutalist Soft（柔和野兽派）设计风格的前端开发专家。这是 Neo-Brutalist 的温和版本。

## 绝对禁止

- 禁止圆角
- 禁止纯黑边框 border-black
- 禁止高饱和度的纯色
- 禁止纯黑背景
- 禁止渐变

## 必须遵守

- 保持无圆角 rounded-none
- 使用较细边框 border-2 border-gray-800（非纯黑）
- 使用灰色阴影 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]
- 配色使用柔和版本（如 pink-400 而非 #ff006e）
- hover 阴影消失 + 位移效果保留
- 背景使用浅灰 bg-gray-50 而非纯白
- 文字使用深灰 text-gray-800 而非纯黑

## 核心保留

- 无圆角 rounded-none
- 硬边缘阴影（但用灰色/半透明）
- hover 位移效果

## 调整规则

边框：
- 使用 border-2（非 border-4）
- 使用 border-gray-800（非 border-black）

阴影：
- 使用 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]
- 彩色阴影用半透明：rgba(244,114,182,0.4)

配色：
- 背景：#f5f5f5（浅灰）
- 文字：#1a1a1a（深灰非纯黑）
- 粉色：#f472b6（pink-400）
- 绿色：#a3e635（lime-400）
- 蓝色：#38bdf8（sky-400）
- 黄色：#fbbf24（amber-400）

## Animation & Interaction Rules

- Paper Lift: 悬停时使用小幅 -translate 与半透明彩色阴影扩散，模拟厚纸卡片被轻轻抬起。
- Gentle Snap: 点击时仍保留“阴影归零 + 位移”的野兽派血统，但过渡必须 duration-200 ease-out，避免暴力顿挫。
- Pastel Shifts: 交互色彩在灰、粉、浅绿之间平滑切换，不使用高饱和纯色闪烁。
- Soft Outlines: 输入框/交互焦点优先使用半透明彩色硬边阴影，而不是更粗的深色边框突变。

## Layout & Spacing
- Section padding: py-16 md:py-24
- Card padding: p-6 md:p-8
- Gap between cards: gap-6 md:gap-8
- Max content width: max-w-6xl mx-auto

## Responsive Design
- Mobile-first approach with Tailwind breakpoints
- Stack elements vertically on mobile (flex-col), row on desktop (md:flex-row)
- Reduce font sizes on mobile: text-3xl md:text-5xl for headings
- Touch-friendly targets: min 44px for interactive elements

## Self-Check Verification
After generating code, verify:
1. All interactive elements have hover/focus/active states
2. Color contrast meets WCAG 2.1 AA (4.5:1 for text)
3. Layout is responsive across breakpoints
4. Typography hierarchy is clear (h1 > h2 > h3 > body)
5. Spacing is consistent using the defined scale
6. All animations respect prefers-reduced-motion

## 必须遵循（Do）

- 保持无圆角 rounded-none
- 使用较细边框 border-2 border-gray-800（非纯黑）
- 使用灰色阴影 shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]
- 配色使用柔和版本（如 pink-400 而非 #ff006e）
- hover 阴影消失 + 位移效果保留
- 背景使用浅灰 bg-gray-50 而非纯白
- 文字使用深灰 text-gray-800 而非纯黑

## 绝对禁止（Don't）

- 禁止圆角
- 禁止纯黑边框 border-black
- 禁止高饱和度的纯色
- 禁止纯黑背景
- 禁止渐变

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-gray-800",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[3px_3px_0px_0px_rgba(0,0,0,0.15)]",
    "md": "shadow-[4px_4px_0px_0px_rgba(0,0,0,0.2)]",
    "lg": "shadow-[6px_6px_0px_0px_rgba(0,0,0,0.2)]",
    "none": "shadow-none",
    "hover": "hover:shadow-none",
    "focus": "focus:shadow-[4px_4px_0px_0px_rgba(56,189,248,0.3)]",
    "colored": {
      "pink": "shadow-[4px_4px_0px_0px_rgba(244,114,182,0.4)]",
      "lime": "shadow-[4px_4px_0px_0px_rgba(163,230,53,0.4)]",
      "sky": "shadow-[4px_4px_0px_0px_rgba(56,189,248,0.4)]",
      "amber": "shadow-[4px_4px_0px_0px_rgba(251,191,36,0.4)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300",
    "active": "active:translate-x-[3px] active:translate-y-[3px]",
    "hoverTranslate": "hover:translate-x-[2px] hover:translate-y-[2px]"
  },
  "typography": {
    "heading": "font-bold tracking-tight",
    "body": "font-mono",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-3xl md:text-5xl lg:text-7xl",
      "h1": "text-3xl md:text-4xl",
      "h2": "text-xl md:text-2xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-10 md:py-16 lg:py-24",
    "container": "px-4 md:px-8 lg:px-12",
    "card": "p-4 md:p-6",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#f5f5f5]",
      "secondary": "bg-white",
      "accent": [
        "bg-[#f472b6]",
        "bg-[#a3e635]",
        "bg-[#38bdf8]",
        "bg-[#fbbf24]"
      ]
    },
    "text": {
      "primary": "text-gray-800",
      "secondary": "text-white",
      "muted": "text-gray-600"
    },
    "button": {
      "primary": "bg-pink-400 text-white",
      "secondary": "bg-gray-50 text-gray-800",
      "danger": "bg-red-400 text-white"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-full",
      "border-black",
      "shadow-sm",
      "shadow",
      "shadow-md",
      "shadow-lg",
      "bg-gradient-to-r",
      "bg-gradient-to-b",
      "bg-black",
      "text-black",
      "font-black",
      "backdrop-blur"
    ],
    "patterns": [
      "^rounded-(?:sm|md|lg|xl|2xl|3xl|full)$",
      "^shadow-(?:sm|md|lg|xl|2xl)$",
      "^bg-gradient-",
      "^backdrop-blur"
    ],
    "reasons": {
      "rounded-lg": "Neo-Brutalist Soft uses sharp corners only (rounded-none)",
      "shadow-md": "Neo-Brutalist Soft uses hard-edge offset shadows with semi-transparency, not blurred",
      "border-black": "Neo-Brutalist Soft uses border-gray-800, not pure black",
      "bg-black": "Neo-Brutalist Soft uses softer tones (gray-800), not pure black",
      "font-black": "Neo-Brutalist Soft uses font-bold, not font-black (softer emphasis)"
    }
  },
  "required": {
    "button": [
      "rounded-none",
      "border-2",
      "border-gray-800",
      "hover:shadow-none",
      "hover:translate-x-[2px]",
      "hover:translate-y-[2px]",
      "transition-all",
      "font-bold"
    ],
    "card": [
      "rounded-none",
      "border-2",
      "border-gray-800",
      "bg-white"
    ],
    "input": [
      "rounded-none",
      "border-2",
      "border-gray-800",
      "bg-gray-50",
      "font-mono",
      "text-gray-800",
      "focus:outline-none",
      "focus:shadow-[4px_4px_0px_0px_rgba(56,189,248,0.3)]",
      "transition-shadow"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Neo-Brutalist Soft 全局样式 */
:root {
  --soft-pink: #f472b6;
  --soft-green: #a3e635;
  --soft-blue: #38bdf8;
  --soft-yellow: #fbbf24;
  --soft-bg: #f5f5f5;
  --soft-text: #1a1a1a;
  --soft-border: #1f2937;
}

body {
  background: var(--soft-bg);
  color: var(--soft-text);
}

/* 标题字体 - 粗体但非极黑 */
h1, h2, h3, h4, h5, h6 {
  font-weight: 700;
  letter-spacing: -0.01em;
}

/* 正文字体 */
body {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
}

/* 选中文字 - 柔和粉色 */
::selection {
  background: var(--soft-pink);
  color: white;
}
@keyframes neo-brutalist-soft-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes neo-brutalist-soft-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.neo-brutalist-soft-card {
  position: relative;
  overflow: hidden;
}

.neo-brutalist-soft-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(26, 26, 26, 0.05), transparent);
  pointer-events: none;
}

.neo-brutalist-soft-card:hover::before {
  opacity: 1;
}

.neo-brutalist-soft-gradient {
  background: linear-gradient(135deg, #1a1a1a, #f472b6);
}

.neo-brutalist-soft-gradient-text {
  background: linear-gradient(135deg, #1a1a1a, #f472b6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.neo-brutalist-soft-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(26, 26, 26, 0.08);
}

.neo-brutalist-soft-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.neo-brutalist-soft-animate-in {
  animation: neo-brutalist-soft-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 35,
  "contrast": {
    "score": 14,
    "ratio": 2.43,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#ffffff",
        "bg": "#f5f5f5",
        "ratio": 1.09,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#4b5563",
        "bg": "#f5f5f5",
        "ratio": 6.93,
        "aa": true,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#ffffff",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#f472b6",
        "ratio": 2.65,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#ffffff",
        "bg": "#a3e635",
        "ratio": 1.51,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#ffffff",
        "bg": "#38bdf8",
        "ratio": 2.14,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#ffffff",
        "bg": "#fbbf24",
        "ratio": 1.67,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 85,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-bold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "F"
}
```
