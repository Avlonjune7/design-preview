# Wabi-Sabi（侘寂风）

- **Slug**: `wabi-sabi`
- **类型**: visual · **分类**: minimal
- **关键词**: 侘寂、日式、禅、不完美、留白、Ma、纸张、自然、东方
- **在线 Demo**: https://www.stylekit.top/zh/styles/wabi-sabi

## 定位与设计哲学

日本侘寂美学的数字化呈现，崇尚不完美之美、自然衰老之雅和极致留白之禅，以墨色、茶色和纸张质感传递东方诗意。

> A digital expression of Japanese Wabi-Sabi aesthetics, celebrating the beauty of imperfection, the elegance of natural aging, and the zen of extreme whitespace, conveyed through ink tones, tea hues, and paper textures.

侘寂（Wabi-Sabi）是日本传统美学中最深层的哲学概念。

核心理念：
- 不完美之美：裂纹、磨损、不规则都是岁月赋予的美
- 间（Ma）：留白不是空无，是有意义的空间
- 自然衰变：万物生长、衰老、消逝的过程本身就是美
- 朴素之深：在极致的简约中发现深邃
- 一期一会：此刻即是唯一，不可再现

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

You are designing in Wabi-Sabi style.
- Warm paper-toned backgrounds: #f7f3ec, #f2ede4
- Ink-like text color: #3a3a3a
- Muted natural accents: moss green #8a9a7b, tea brown #b5a78c
- Always use serif fonts (font-serif)
- Extreme whitespace: py-32, large gaps between sections
- Ultra-thin borders: border-[#d4cdc5]/30
- Slow transitions: duration-500 or longer
- No bold colors, no heavy shadows, no decorative elements
- Embrace asymmetry and imperfection
- Think "zen garden" and "ceramic pottery"

## 绝对禁止

- 禁止使用鲜艳色彩和高饱和度
- 禁止使用厚重阴影和粗边框
- 禁止密集排列元素
- 禁止使用装饰性动画和弹跳效果

## 必须遵守

- 使用温暖的纸张色背景 bg-[#f7f3ec] bg-[#f2ede4]
- 墨色为主要文字色 text-[#3a3a3a]
- 极大的留白和间距 py-32 px-8
- 使用衬线字体 font-serif
- 极细的分隔线 border-[#d4cdc5]/30
- 缓慢的渐入动画 transition-opacity duration-1000

## Animation & Interaction Rules
- Absolute Stillness: 侘寂的核心是静谧。绝对禁止使用任何 `translate`（位移）、`scale`（缩放）或弹簧动画。元素必须像石头一样静静待在原处。
- Shadowless Void: 放弃所有营造现代立体感的 `box-shadow`。界面的层次仅通过大量留白和非常微弱的边框线来表达。
- Dust Breathing: 所有交互必须极其极其缓慢。强制使用 `duration-1000` 甚至更长的过渡时间（如 `duration-[1500ms]`），配合 `ease-in-out`。让背景颜色的加深看起来像自然光线缓慢变暗。
- Ink Fading: 悬停（Hover）时，文本的颜色不要发生突变，而是通过改变透明度（如从 `opacity-60` 缓慢过渡到 `opacity-100`），模拟墨迹在时间中的显现。

## 必须遵循（Do）

- 使用温暖的纸张色背景 bg-[#f7f3ec] bg-[#f2ede4]
- 墨色为主要文字色 text-[#3a3a3a]
- 极大的留白和间距 py-32 px-8
- 使用衬线字体 font-serif
- 极细的分隔线 border-[#d4cdc5]/30
- 缓慢的渐入动画 transition-opacity duration-1000

## 绝对禁止（Don't）

- 禁止使用鲜艳色彩和高饱和度
- 禁止使用厚重阴影和粗边框
- 禁止密集排列元素
- 禁止使用装饰性动画和弹跳效果

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#d4cdc5]/30",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-sm",
    "lg": "shadow-md",
    "none": "shadow-none",
    "hover": "hover:shadow-sm",
    "focus": "focus:ring-1 focus:ring-[#8a9a7b]/20",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-opacity duration-1000",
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
      "primary": "bg-[#f7f3ec]",
      "secondary": "bg-[#f2ede4]",
      "accent": [
        "bg-[#8a9a7b]/10",
        "bg-[#b5a78c]/10",
        "bg-[#8b6f4e]/10"
      ]
    },
    "text": {
      "primary": "text-[#3a3a3a]",
      "secondary": "text-[#8a8278]",
      "muted": "text-[#b5a78c]"
    },
    "button": {
      "primary": "bg-transparent border-b border-[#3a3a3a]/30 text-[#3a3a3a]",
      "secondary": "bg-transparent border-b border-[#d4cdc5] text-[#8a8278]",
      "danger": "bg-transparent border-b border-[#8b6f4e] text-[#8b6f4e]"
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
      "animate-pulse"
    ],
    "patterns": [
      "^bg-(?:black|gray-9|slate-9)",
      "^font-(?:black|extrabold|bold)$",
      "^shadow-(?:lg|xl|2xl)$",
      "^bg-gradient",
      "^animate-(?:bounce|spin|pulse)$",
      "^text-(?:[6-9]xl|\\dxl)$"
    ],
    "reasons": {
      "bg-black": "Wabi-sabi uses warm paper tones, not pure darkness",
      "font-black": "Only light and extralight weights convey wabi-sabi restraint",
      "shadow-lg": "Shadows must be minimal or absent for quiet aesthetic",
      "bg-gradient-to-r": "No gradients; use flat, natural tones",
      "animate-bounce": "No energetic animations; only slow fades allowed"
    }
  },
  "required": {
    "button": [
      "transition-all",
      "duration-300"
    ],
    "card": [
      "transition-all",
      "bg-[#f7f3ec]",
      "border",
      "border-[#e0d8cf]",
      "rounded-[16px_12px_18px_10px]"
    ],
    "input": [
      "bg-[#f7f3ec]",
      "focus:outline-none",
      "focus:border-[#8a9a7b]",
      "focus:ring-1",
      "focus:ring-[#8a9a7b]/15"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Wabi-Sabi */
:root {
  --wabi-bg: #f7f3ec;
  --wabi-surface: #f2ede4;
  --wabi-text: #3a3a3a;
  --wabi-muted: #8a8278;
  --wabi-moss: #8a9a7b;
  --wabi-tea: #b5a78c;
  --wabi-clay: #8b6f4e;
  --wabi-border: #d4cdc5;
}
@keyframes wabi-sabi-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes wabi-sabi-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.wabi-sabi-card {
  position: relative;
  overflow: hidden;
}

.wabi-sabi-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(58, 58, 58, 0.05), transparent);
  pointer-events: none;
}

.wabi-sabi-card:hover::before {
  opacity: 1;
}

.wabi-sabi-gradient {
  background: linear-gradient(135deg, #3a3a3a, #8a9a7b);
}

.wabi-sabi-gradient-text {
  background: linear-gradient(135deg, #3a3a3a, #8a9a7b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.wabi-sabi-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(58, 58, 58, 0.08);
}

.wabi-sabi-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.wabi-sabi-animate-in {
  animation: wabi-sabi-fade-in 0.5s ease-out both;
}

.wabi-sabi-focus { outline: 2px solid var(--wabi-sabi-primary, currentColor); outline-offset: 2px; }

/* Responsive utilities */
@media (prefers-reduced-motion: reduce) {
  .wabi-sabi-animate-in {
    animation: none;
  }
}

@media (min-width: 768px) {
  .wabi-sabi-card {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
}

/* Print styles */
@media print {
  .wabi-sabi-gradient,
  .wabi-sabi-frosted {
    background: none;
    backdrop-filter: none;
  }
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 44,
  "contrast": {
    "score": 29,
    "ratio": 4,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#3a3a3a",
        "bg": "#f7f3ec",
        "ratio": 10.28,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#8a8278",
        "bg": "#f7f3ec",
        "ratio": 3.42,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#b5a78c",
        "bg": "#f7f3ec",
        "ratio": 2.14,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#3a3a3a",
        "bg": "#f2ede4",
        "ratio": 9.75,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#8a8278",
        "bg": "#f2ede4",
        "ratio": 3.25,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#3a3a3a",
        "bg": "#8a9a7b",
        "ratio": 3.79,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#8a8278",
        "bg": "#8a9a7b",
        "ratio": 1.26,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#3a3a3a",
        "bg": "#b5a78c",
        "ratio": 4.8,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#8a8278",
        "bg": "#b5a78c",
        "ratio": 1.6,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#3a3a3a",
        "bg": "#8b6f4e",
        "ratio": 2.43,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#8a8278",
        "bg": "#8b6f4e",
        "ratio": 1.24,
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
  "grade": "D"
}
```
