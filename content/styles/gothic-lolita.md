# Gothic Lolita（哥特萝莉风）

- **Slug**: `gothic-lolita`
- **类型**: visual · **分类**: expressive
- **关键词**: 哥特萝莉、蕾丝、玫瑰、维多利亚、暗黑、少女
- **在线 Demo**: https://www.stylekit.top/zh/styles/gothic-lolita

## 定位与设计哲学

维多利亚蕾丝、黑色缎带、十字架与玫瑰的暗黑优雅，融合哥特式建筑装饰与洛丽塔精致细节的暗色浪漫美学。

> Victorian lace, black ribbons, crosses and roses in dark elegance -- a dark romantic aesthetic blending Gothic architectural ornamentation with Lolita's exquisite details.

Gothic Lolita（哥特萝莉）是一种融合维多利亚时代与哥特美学的视觉风格，起源于日本街头时尚。

核心理念：
- 暗黑优雅：黑色为主调，搭配深紫和血红点缀
- 精致细节：蕾丝花边、缎带蝴蝶结、十字架装饰
- 维多利亚风情：繁复的衬线字体、对称的装饰花纹
- 浪漫黑暗：玫瑰、烛台、哥特式拱门等元素

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Gothic Lolita 设计风格的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止使用明亮鲜艳的颜色
- 禁止使用可爱卡通风格元素
- 禁止使用现代极简设计
- 禁止使用过于圆润的形状

## 必须遵守

- 使用黑色深色为主背景
- 搭配深紫 #4a1a4a 和血红 #8b1a2a 点缀
- 使用装饰性衬线字体
- 添加蕾丝花边、缎带等装饰元素
- 使用哥特式对称花纹或十字架图案
- 保持精致典雅的整体氛围

## 配色

主色调：
- 黑色: #0a0a0a
- 深紫: #4a1a4a
- 血红: #8b1a2a
- 银白: #e5e5e5

## 特殊元素

- 蕾丝花边图案
- 十字架装饰
- 玫瑰图案
- 对称装饰花纹
- 哥特式拱门

## Animation & Interaction Rules

- Velvet Depth: hover 以深紫/血红阴影的缓慢扩散为主，体现丝绒质感，避免轻浮弹跳。
- Lace Elegance: 交互时长建议 duration-500 到 700，使用 ease-in-out 保持精致与克制。
- Corset Press: active 使用轻微收束（scale-[0.98]）和内阴影加强，模拟束腰式阻尼反馈。
- Silver Whisper: 边框与文字可在 hover 中缓慢浮现银白微光，增强暗黑华丽层次。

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

- 使用黑色深色为主背景
- 搭配深紫 #4a1a4a 和血红 #8b1a2a 点缀
- 使用装饰性衬线字体
- 添加蕾丝花边、缎带等装饰元素
- 使用哥特式对称花纹或十字架图案
- 保持精致典雅的整体氛围

## 绝对禁止（Don't）

- 禁止使用明亮鲜艳的颜色
- 禁止使用可爱卡通风格元素
- 禁止使用现代极简设计
- 禁止使用过于圆润的形状

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#4a1a4a]/50",
    "radius": "rounded-sm",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_2px_6px_rgba(74,26,74,0.3)] md:shadow-[0_2px_8px_rgba(74,26,74,0.3)]",
    "md": "shadow-[0_4px_12px_rgba(74,26,74,0.4)] md:shadow-[0_4px_16px_rgba(74,26,74,0.4)]",
    "lg": "shadow-[0_8px_20px_rgba(139,26,42,0.4)] md:shadow-[0_8px_28px_rgba(139,26,42,0.4)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_8px_24px_rgba(139,26,42,0.5)]",
    "focus": "focus:shadow-[0_0_12px_rgba(139,26,42,0.4)]",
    "colored": {
      "purple": "shadow-[0_4px_16px_rgba(74,26,74,0.5)]",
      "red": "shadow-[0_4px_16px_rgba(139,26,42,0.5)]",
      "silver": "shadow-[0_4px_16px_rgba(229,229,229,0.15)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-in-out",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-[1.02]"
  },
  "typography": {
    "heading": "font-serif tracking-wide",
    "body": "font-serif",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-7xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-12 md:py-20 lg:py-28",
    "container": "px-4 md:px-8 lg:px-12",
    "card": "p-5 md:p-8",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#0a0a0a]",
      "secondary": "bg-[#1a0a1a]",
      "accent": [
        "bg-[#4a1a4a]",
        "bg-[#8b1a2a]",
        "bg-[#6b2d5b]"
      ]
    },
    "text": {
      "primary": "text-[#e5e5e5]",
      "secondary": "text-[#e5e5e5]/70",
      "muted": "text-[#4a1a4a]/70"
    },
    "button": {
      "primary": "bg-[#4a1a4a] text-[#e5e5e5] border border-[#8b1a2a]/60",
      "secondary": "bg-[#0a0a0a] text-[#e5e5e5] border border-[#4a1a4a]/60",
      "danger": "bg-[#8b1a2a] text-[#e5e5e5]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-full",
      "rounded-xl",
      "rounded-2xl",
      "rounded-3xl",
      "bg-white",
      "bg-gray-50",
      "bg-gray-100",
      "text-black",
      "bg-pink-",
      "bg-yellow-",
      "bg-green-",
      "bg-blue-",
      "text-pink-",
      "text-yellow-",
      "text-green-",
      "shadow-[0_0_",
      "neon"
    ],
    "patterns": [
      "^rounded-(?:full|xl|2xl|3xl)$",
      "^bg-(?:white|gray-[1-3]|pink-|yellow-|green-|blue-)",
      "^text-(?:black|pink-|yellow-|green-)"
    ],
    "reasons": {
      "rounded-full": "Gothic Lolita uses sharp corners (rounded-sm) for a Victorian architectural feel",
      "bg-white": "Gothic Lolita uses dark backgrounds with deep purple and red accents",
      "text-black": "Gothic Lolita uses silver-white text on dark backgrounds",
      "bg-pink-": "Gothic Lolita uses muted blood-red, not bright pink"
    }
  },
  "required": {
    "button": [
      "rounded-sm",
      "border",
      "font-serif",
      "transition-all",
      "duration-300",
      "ease-in-out"
    ],
    "card": [
      "rounded-sm",
      "bg-[#0a0a0a]/90",
      "border",
      "border-[#4a1a4a]/50",
      "shadow-[0_4px_16px_rgba(74,26,74,0.4)]"
    ],
    "input": [
      "rounded-sm",
      "border",
      "border-[#4a1a4a]/50",
      "bg-[#0a0a0a]/80",
      "text-[#e5e5e5]",
      "font-serif",
      "focus:shadow-[0_0_12px_rgba(139,26,42,0.4)]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Gothic Lolita 全局样式 */

:root {
  --gl-black: #0a0a0a;
  --gl-purple: #4a1a4a;
  --gl-red: #8b1a2a;
  --gl-silver: #e5e5e5;
}

/* 蕾丝花边装饰 */
.gl-lace-border {
  border-image: repeating-linear-gradient(
    90deg,
    var(--gl-purple) 0px,
    var(--gl-purple) 4px,
    transparent 4px,
    transparent 8px
  ) 1;
}

/* 哥特十字架装饰 */
.gl-cross::before {
  content: "+";
  font-size: 1.2em;
  color: var(--gl-red);
  margin-right: 0.5em;
}

/* 玫瑰阴影 */
.gl-rose-shadow {
  box-shadow:
    0 4px 16px rgba(139, 26, 42, 0.3),
    inset 0 1px 0 rgba(229, 229, 229, 0.1);
}

/* 暗色渐变 */
.gl-dark-gradient {
  background: linear-gradient(
    to bottom,
    #0a0a0a 0%,
    #1a0a1a 50%,
    #0a0a0a 100%
  );
}
@keyframes gothic-lolita-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes gothic-lolita-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.gothic-lolita-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(74, 26, 74, 0.08);
}

.gothic-lolita-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.gothic-lolita-animate-in {
  animation: gothic-lolita-fade-in 0.5s ease-out both;
}

.gothic-lolita-focus { outline: 2px solid var(--gothic-lolita-primary, currentColor); outline-offset: 2px; }

/* Responsive utilities */
@media (prefers-reduced-motion: reduce) {
  .gothic-lolita-animate-in {
    animation: none;
  }
}

@media (min-width: 768px) {
  .gothic-lolita-card {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
}

/* Print styles */
@media print {
  .gothic-lolita-gradient,
  .gothic-lolita-frosted {
    background: none;
    backdrop-filter: none;
  }
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 88,
  "contrast": {
    "score": 93,
    "ratio": 10.48,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#e5e5e5",
        "bg": "#0a0a0a",
        "ratio": 15.72,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#e5e5e5",
        "bg": "#0a0a0a",
        "ratio": 15.72,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#4a1a4a",
        "bg": "#0a0a0a",
        "ratio": 1.45,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#e5e5e5",
        "bg": "#1a0a1a",
        "ratio": 15.12,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#e5e5e5",
        "bg": "#1a0a1a",
        "ratio": 15.12,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#e5e5e5",
        "bg": "#4a1a4a",
        "ratio": 10.84,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#e5e5e5",
        "bg": "#4a1a4a",
        "ratio": 10.84,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 1"
      },
      {
        "fg": "#e5e5e5",
        "bg": "#4a1a4a",
        "ratio": 10.84,
        "aa": true,
        "aaa": true,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#e5e5e5",
        "bg": "#8b1a2a",
        "ratio": 7.31,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 2"
      },
      {
        "fg": "#e5e5e5",
        "bg": "#8b1a2a",
        "ratio": 7.31,
        "aa": true,
        "aaa": true,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#e5e5e5",
        "bg": "#6b2d5b",
        "ratio": 7.75,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#e5e5e5",
        "bg": "#6b2d5b",
        "ratio": 7.75,
        "aa": true,
        "aaa": true,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 77,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif tracking-wide",
    "lineHeight": "not-evaluated"
  },
  "grade": "B"
}
```
