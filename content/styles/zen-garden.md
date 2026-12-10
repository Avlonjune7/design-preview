# Zen Garden（枯山水）

- **Slug**: `zen-garden`
- **类型**: visual · **分类**: minimal
- **关键词**: 枯山水、日式、禅、砂纹、石组、苔藓、冥想、庭园、karesansui
- **在线 Demo**: https://www.stylekit.top/zh/styles/zen-garden

## 定位与设计哲学

日本枯山水庭园的数字化诠释，以砂纹、石组、苔藓为灵感，追求极致静谧与冥想感。沙白与苔绿的搭配传递出自然之道的宁静力量。

> A digital interpretation of Japanese Karesansui dry landscape gardens, inspired by raked sand patterns, stone arrangements, and moss, pursuing ultimate tranquility and meditative calm. The pairing of sand white and moss green conveys the serene power of nature.

枯山水（Karesansui）是日本禅宗庭园的最高表现形式。

核心理念：
- 以砂代水：白砂上的纹路象征水面的涟漪与波纹，无水却见水
- 石组之美：精心放置的石组代表山岳与岛屿，以少胜多
- 苔藓之生：苔绿是时间沉淀的痕迹，是静中有动的生命力
- 冥想之境：整座庭园是一个供人静观、内省的空间
- 借景与留白：将周围自然纳入构图，空间本身即是表达

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

You are designing in Zen Garden (Karesansui) style.
- Sand-white backgrounds: #f5f3ee, #ede9e1
- Moss-green primary text: #4a5548
- Muted natural accents: moss #8a9a7b, sand #c4bba8, stone #7a7062
- Always use serif fonts with light weight (font-serif font-light)
- Extreme whitespace: py-32, generous gaps between all sections
- Ultra-thin borders: border-[#c4bba8]/30
- Very slow transitions: duration-700 or longer
- No bright colors, no heavy borders, no fast animations
- Think raked sand patterns, carefully placed stones, quiet moss
- Every element should feel like it was placed with meditative intention

Animation & Interaction Rules:
- Meditative Slowness: 交互必须缓慢克制，使用 `duration-700` 到 `duration-1000` 与 `ease-in-out`。
- Zero Displacement: 禁止使用 `translate`、`rotate`，避免任何物理位移动效；焦点应通过显隐与色阶变化表达。
- Ephemeral Fades: 仅使用低对比度的颜色加深、透明度浮现、或极淡阴影淡入淡出，不做弹跳与高对比闪烁。
- Quiet Focus: 文本可默认半透明（如 `text-[#4a5548]/70`），hover/focus 时缓慢趋于清晰，保持冥想式节奏。

绝对禁止：

- 禁止使用明亮鲜艳的色彩
- 禁止使用厚重边框和粗线条
- 禁止使用快速动画和弹跳效果
- 禁止密集排列元素，留白是核心

必须遵守：

- 使用沙白色背景 bg-[#f5f3ee]
- 苔藓绿作为重点色 text-[#8a9a7b]
- 极致留白，慷慨的垂直间距 py-32
- 纤细自然的边框 border-[#c4bba8]/30
- 衬线字体搭配轻字重 font-serif font-light
- 非常缓慢的过渡动画 transition duration-700

## 必须遵循（Do）

- 使用沙白色背景 bg-[#f5f3ee]
- 苔藓绿作为重点色 text-[#8a9a7b]
- 极致留白，慷慨的垂直间距 py-32
- 纤细自然的边框 border-[#c4bba8]/30
- 衬线字体搭配轻字重 font-serif font-light
- 非常缓慢的过渡动画 transition duration-700

## 绝对禁止（Don't）

- 禁止使用明亮鲜艳的色彩
- 禁止使用厚重边框和粗线条
- 禁止使用快速动画和弹跳效果
- 禁止密集排列元素，留白是核心

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#c4bba8]/30",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-sm",
    "lg": "shadow-sm",
    "none": "shadow-none",
    "hover": "hover:shadow-sm",
    "focus": "focus:ring-1 focus:ring-[#8a9a7b]/20",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-colors duration-700",
    "active": "active:opacity-80"
  },
  "typography": {
    "heading": "font-serif font-light tracking-wide",
    "body": "font-serif font-light",
    "mono": "font-mono font-light",
    "sizes": {
      "hero": "text-3xl md:text-5xl lg:text-6xl",
      "h1": "text-2xl md:text-4xl",
      "h2": "text-xl md:text-2xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-24 md:py-32 lg:py-40",
    "container": "px-8 md:px-16 lg:px-24",
    "card": "p-8 md:p-10",
    "gap": {
      "sm": "gap-6",
      "md": "gap-10",
      "lg": "gap-16"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#f5f3ee]",
      "secondary": "bg-[#ede9e1]",
      "accent": [
        "bg-[#8a9a7b]/10",
        "bg-[#c4bba8]/10",
        "bg-[#7a7062]/10"
      ]
    },
    "text": {
      "primary": "text-[#4a5548]",
      "secondary": "text-[#7a7062]",
      "muted": "text-[#c4bba8]"
    },
    "button": {
      "primary": "bg-transparent border-b border-[#4a5548]/25 text-[#4a5548]",
      "secondary": "bg-transparent border-b border-[#c4bba8] text-[#7a7062]",
      "danger": "bg-transparent border-b border-[#7a7062] text-[#7a7062]"
    }
  },
  "forbidden": {
    "classes": [
      "bg-black",
      "bg-gray-900",
      "bg-slate-900",
      "font-black",
      "font-extrabold",
      "font-bold",
      "border-2",
      "border-4",
      "border-[3px]",
      "border-[4px]",
      "shadow-lg",
      "shadow-xl",
      "shadow-2xl",
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "bg-gradient-to-r",
      "bg-gradient-to-b",
      "text-6xl",
      "text-7xl",
      "text-8xl",
      "animate-bounce",
      "animate-spin",
      "animate-pulse",
      "bg-red-500",
      "bg-blue-500",
      "bg-yellow-500",
      "bg-pink-500"
    ],
    "patterns": [
      "^bg-(?:black|gray-9|slate-9)",
      "^font-(?:black|extrabold|bold)$",
      "^shadow-(?:lg|xl|2xl)$",
      "^bg-gradient",
      "^animate-(?:bounce|spin|pulse)$",
      "^text-(?:[6-9]xl|\\dxl)$",
      "^border-(?:[2-9]|\\[\\d+px\\])$",
      "^bg-(?:red|blue|yellow|pink|orange|purple)-"
    ],
    "reasons": {
      "bg-black": "Zen garden uses natural sand/stone tones, not darkness",
      "font-bold": "Only light and extralight weights convey meditative calm",
      "shadow-lg": "Shadows must be minimal or absent for quiet aesthetic",
      "bg-gradient-to-r": "No gradients; use flat, natural tones only",
      "animate-bounce": "No energetic animations; only very slow transitions allowed",
      "border-2": "Thick borders disrupt the delicate zen garden balance",
      "bg-red-500": "Bright colors violate the muted natural palette"
    }
  },
  "required": {
    "button": [
      "transition-all",
      "duration-200"
    ],
    "card": [
      "bg-[#f5f3ee]",
      "border",
      "border-[#c4bba8]/40",
      "rounded-sm"
    ],
    "input": [
      "bg-transparent",
      "focus:outline-none",
      "focus:border-[#4a5548]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Zen Garden (Karesansui) */
:root {
  --zen-bg: #f5f3ee;
  --zen-surface: #ede9e1;
  --zen-text: #4a5548;
  --zen-muted: #7a7062;
  --zen-moss: #8a9a7b;
  --zen-sand: #c4bba8;
  --zen-stone: #7a7062;
  --zen-border: #c4bba8;
}
@keyframes zen-garden-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes zen-garden-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.zen-garden-card {
  position: relative;
  overflow: hidden;
}

.zen-garden-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(74, 85, 72, 0.05), transparent);
  pointer-events: none;
}

.zen-garden-card:hover::before {
  opacity: 1;
}

.zen-garden-gradient {
  background: linear-gradient(135deg, #4a5548, #8a9a7b);
}

.zen-garden-gradient-text {
  background: linear-gradient(135deg, #4a5548, #8a9a7b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.zen-garden-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(74, 85, 72, 0.08);
}

.zen-garden-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.zen-garden-animate-in {
  animation: zen-garden-fade-in 0.5s ease-out both;
}

.zen-garden-focus { outline: 2px solid var(--zen-garden-primary, currentColor); outline-offset: 2px; }

/* Responsive utilities */
@media (prefers-reduced-motion: reduce) {
  .zen-garden-animate-in {
    animation: none;
  }
}

@media (min-width: 768px) {
  .zen-garden-card {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
}

/* Print styles */
@media print {
  .zen-garden-gradient,
  .zen-garden-frosted {
    background: none;
    backdrop-filter: none;
  }
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 38,
  "contrast": {
    "score": 20,
    "ratio": 3.37,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#4a5548",
        "bg": "#f5f3ee",
        "ratio": 7.06,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#7a7062",
        "bg": "#f5f3ee",
        "ratio": 4.38,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#c4bba8",
        "bg": "#f5f3ee",
        "ratio": 1.72,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#4a5548",
        "bg": "#ede9e1",
        "ratio": 6.46,
        "aa": true,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#7a7062",
        "bg": "#ede9e1",
        "ratio": 4.01,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#4a5548",
        "bg": "#8a9a7b",
        "ratio": 2.6,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#7a7062",
        "bg": "#8a9a7b",
        "ratio": 1.62,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#4a5548",
        "bg": "#c4bba8",
        "ratio": 4.11,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#7a7062",
        "bg": "#c4bba8",
        "ratio": 2.55,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#4a5548",
        "bg": "#7a7062",
        "ratio": 1.61,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#7a7062",
        "bg": "#7a7062",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 80,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif font-light tracking-wide",
    "lineHeight": "not-evaluated"
  },
  "grade": "F"
}
```
