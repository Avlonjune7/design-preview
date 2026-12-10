# Retro Vintage（复古怀旧风）

- **Slug**: `retro-vintage`
- **类型**: visual · **分类**: retro
- **关键词**: 复古、怀旧、老式、手工、咖啡馆、独立、文艺
- **在线 Demo**: https://www.stylekit.top/zh/styles/retro-vintage

## 定位与设计哲学

怀旧复古的设计风格，老式排版、复古色调、手工质感元素。适合咖啡馆、复古品牌、独立杂志、音乐厂牌。

> Nostalgic retro design style with vintage typography, retro color tones, and handcrafted texture elements. Ideal for cafes, vintage brands, indie magazines, and music labels.

Retro Vintage 风格从20世纪中期的设计美学中汲取灵感，通过复古排版、做旧纹理和怀旧色调创造温暖的时光感。

核心理念：
- 时光沉淀：设计带有岁月的温度和故事
- 手工温度：避免过于数字化的冷感
- 经典永恒：使用经过时间检验的设计元素
- 文化底蕴：传达历史感和文化认同

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

风格：Retro Vintage（复古怀旧风）
类型：怀旧经典的设计美学

必须使用：
- 复古配色：棕褐色、琥珀色、棕色调
- 背景使用纸张纹理或做旧效果
- 衬线字体或复古无衬线字体
- 粗边框：border-2 或 border-4
- 装饰性元素（角部装饰、分隔线）
- 旧式排版：大写字母、tracking-widest
- 图片滤镜：sepia、brightness-90

必须避免：
- 现代渐变
- 霓虹色/高饱和度色彩
- 极简/扁平化的现代设计
- 过大的圆角
- 玻璃拟态效果
- 厚重的动画

配色方案：
- 主色：鞍棕色（#8b4513）
- 背景：奶油色/羊皮纸色（#f5e6d3）
- 强调色：铁锈红（#c94c4c）、森林绿（#2e4a3f）

字体排版：
- 标题：font-serif，可选大写
- 标签：text-xs uppercase tracking-[0.2em]
- 正文：font-serif，宽松行距

## 绝对禁止

- 禁止使用现代渐变效果
- 禁止使用霓虹/高饱和度颜色
- 禁止使用极简/扁平的现代设计语言
- 禁止使用过于圆润的圆角
- 禁止使用玻璃态效果
- 禁止使用动效过多的交互
- 禁止使用任何 `scale` 或 `translate-y` 动画（Antique Stillness — 旧纸张不会浮起或弹跳）
- 禁止使用 `duration-150` 或更快的过渡（Slow Passage — 氧化是地质过程，不是点击事件）
- 禁止 hover 时引入新的饱和颜色（只能加深现有的复古色调，不能替换为现代色）

## 必须遵守

- 使用复古色调 sepia, amber, brown 系列
- 背景添加纸张纹理或做旧效果
- 使用 serif 字体或复古无衬线字体
- 边框使用 border-2 或 border-4 的粗边框
- 添加装饰性边框元素（角花、分隔线）
- 使用老式排版风格（大写标题、字间距）
- 图片添加做旧滤镜 sepia brightness-90
- Antique Stillness: zero `scale` or `translate-y` — old paper lies flat, it does not float or bounce
- Ink & Oxidation: hover slightly darkens background (`hover:bg-[#eedbc2]`) and deepens text (`group-hover:text-[#5c2e0a]`) — simulating paper yellowing and ink settling over decades
- Slow Passage of Time: all transitions use `duration-700 ease-in-out` — historical materials change slowly, never use `duration-150` or faster
- Corner Reveal: decorative corner ornaments use `opacity-30 group-hover:opacity-100 transition-opacity duration-700` — historical details emerge slowly as readers lean in

## 动效与交互规则

- 古董般的静止：绝对不使用任何 `scale` 或 `translate-y` 动效。陈旧的羊皮纸平铺在桌面上——它不会漂浮、上升，也不会弹跳。禁止使用：`hover:-translate-y-*`、`hover:scale-*`。
- 墨迹与氧化：hover 时背景微妙地变暗（`hover:bg-[#eedbc2]`），文字颜色随之加深（`group-hover:text-[#5c2e0a]`）。这模拟的是纸张随时间泛黄、墨迹随时间加深的过程，而不是现代式的色彩切换。
- 缓慢的时间流逝：所有过渡效果必须使用 `duration-700 ease-in-out` 或更长时长。历史材质的变化是缓慢的，切勿使用 `duration-150` 或更快的时长。
- 边角显现：装饰性边角元素使用 `opacity-30 group-hover:opacity-100 transition-opacity duration-700`——仿佛读者需要凑近细看，才能发现隐藏的细节。

## 必须遵循（Do）

- 使用复古色调 sepia, amber, brown 系列
- 背景添加纸张纹理或做旧效果
- 使用 serif 字体或复古无衬线字体
- 边框使用 border-2 或 border-4 的粗边框
- 添加装饰性边框元素（角花、分隔线）
- 使用老式排版风格（大写标题、字间距）
- 图片添加做旧滤镜 sepia brightness-90
- Antique Stillness: zero `scale` or `translate-y` — old paper lies flat, it does not float or bounce
- Ink & Oxidation: hover slightly darkens background (`hover:bg-[#eedbc2]`) and deepens text (`group-hover:text-[#5c2e0a]`) — simulating paper yellowing and ink settling over decades
- Slow Passage of Time: all transitions use `duration-700 ease-in-out` — historical materials change slowly, never use `duration-150` or faster
- Corner Reveal: decorative corner ornaments use `opacity-30 group-hover:opacity-100 transition-opacity duration-700` — historical details emerge slowly as readers lean in

## 绝对禁止（Don't）

- 禁止使用现代渐变效果
- 禁止使用霓虹/高饱和度颜色
- 禁止使用极简/扁平的现代设计语言
- 禁止使用过于圆润的圆角
- 禁止使用玻璃态效果
- 禁止使用动效过多的交互
- 禁止使用任何 `scale` 或 `translate-y` 动画（Antique Stillness — 旧纸张不会浮起或弹跳）
- 禁止使用 `duration-150` 或更快的过渡（Slow Passage — 氧化是地质过程，不是点击事件）
- 禁止 hover 时引入新的饱和颜色（只能加深现有的复古色调，不能替换为现代色）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#8b4513]",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_2px_4px_rgba(139,69,19,0.1)]",
    "md": "shadow-[0_4px_8px_rgba(139,69,19,0.15)]",
    "lg": "shadow-[0_8px_16px_rgba(139,69,19,0.2)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_4px_12px_rgba(139,69,19,0.2)]",
    "focus": "focus:shadow-[0_2px_8px_rgba(139,69,19,0.15)]",
    "colored": {
      "brown": "shadow-[0_4px_12px_rgba(139,69,19,0.2)]",
      "rust": "shadow-[0_4px_12px_rgba(201,76,76,0.2)]"
    }
  },
  "interaction": {
    "transition": "transition-colors duration-200",
    "active": "active:opacity-75",
    "hoverOpacity": "hover:opacity-85"
  },
  "typography": {
    "heading": "font-serif uppercase tracking-widest",
    "body": "font-serif",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-7xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-14 md:py-24 lg:py-32",
    "container": "px-6 md:px-10 lg:px-16",
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-3 md:gap-5",
      "md": "gap-5 md:gap-8",
      "lg": "gap-8 md:gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#f5e6d3]",
      "secondary": "bg-[#e8d5c0]",
      "accent": [
        "bg-[#c94c4c]",
        "bg-[#2e4a3f]",
        "bg-[#d4a373]"
      ]
    },
    "text": {
      "primary": "text-[#8b4513]",
      "secondary": "text-[#f5e6d3]",
      "muted": "text-[#8b4513]/60"
    },
    "button": {
      "primary": "bg-[#8b4513] text-[#f5e6d3]",
      "secondary": "bg-transparent text-[#8b4513] border-2 border-[#8b4513]",
      "danger": "bg-[#c94c4c] text-[#f5e6d3]"
    }
  },
  "forbidden": {
    "classes": [
      "bg-gradient-to-r",
      "bg-gradient-to-b",
      "bg-gradient-to-l",
      "rounded-xl",
      "rounded-2xl",
      "rounded-full",
      "bg-[#ff00ff]",
      "bg-[#00ffff]",
      "bg-[#ff71ce]",
      "text-[#ff00ff]",
      "text-[#00ffff]",
      "shadow-[0_0_",
      "backdrop-blur",
      "font-sans",
      "bg-white"
    ],
    "patterns": [
      "^bg-gradient-",
      "^rounded-(?:xl|2xl|3xl|full)$",
      "^bg-(?:pink|cyan|violet|fuchsia)-",
      "^text-(?:pink|cyan|violet|fuchsia)-",
      "^shadow-\\[0_0_",
      "^backdrop-blur"
    ],
    "reasons": {
      "bg-gradient-to-r": "Retro Vintage uses solid vintage tones, not modern gradients",
      "rounded-xl": "Retro Vintage uses minimal rounding to maintain classic feel",
      "bg-[#ff00ff]": "Retro Vintage uses warm brown/cream palette, not neon colors",
      "shadow-[0_0_": "Retro Vintage avoids neon glow shadows",
      "font-sans": "Retro Vintage uses serif typography (font-serif)",
      "bg-white": "Retro Vintage uses cream/parchment (#f5e6d3), not pure white"
    }
  },
  "required": {
    "button": [
      "font-serif",
      "uppercase",
      "tracking-widest",
      "transition-colors",
      "duration-200",
      "border-2"
    ],
    "card": [
      "border-2",
      "border-[#8b4513]",
      "bg-[#f5e6d3]"
    ],
    "input": [
      "border-2",
      "border-[#8b4513]",
      "bg-transparent",
      "text-[#8b4513]",
      "font-serif",
      "focus:outline-none",
      "focus:bg-[#8b4513]/5",
      "transition-colors",
      "duration-200",
      "focus:border-[#5c2e0a]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Retro Vintage Global Styles */
@layer base {
  body {
    @apply bg-[#f5e6d3] text-[#8b4513] antialiased;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.08'/%3E%3C/svg%3E");
  }

  h1, h2, h3, h4 {
    @apply font-serif;
  }
}

/* Decorative divider */
.retro-divider {
  @apply flex items-center gap-4;
}
.retro-divider::before,
.retro-divider::after {
  content: '';
  @apply flex-1 h-px bg-[#8b4513]/30;
}
/* Retro Vintage Design Tokens */
:root {
  --retro-vintage-primary: #8b4513;
  --retro-vintage-secondary: #f5e6d3;
  --retro-vintage-accent: #c94c4c;
  --retro-vintage-glow: rgba(139, 69, 19, 0.3);
}

@keyframes retro-vintage-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes retro-vintage-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.retro-vintage-gradient {
  background: linear-gradient(135deg, #8b4513, #c94c4c);
}

.retro-vintage-gradient-text {
  background: linear-gradient(135deg, #8b4513, #c94c4c);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.retro-vintage-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(139, 69, 19, 0.08);
}

.retro-vintage-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.retro-vintage-animate-in {
  animation: retro-vintage-fade-in 0.5s ease-out both;
}

.retro-vintage-focus { outline: 2px solid var(--retro-vintage-primary, currentColor); outline-offset: 2px; }

/* Responsive utilities */
@media (prefers-reduced-motion: reduce) {
  .retro-vintage-animate-in {
    animation: none;
  }
}

@media (min-width: 768px) {
  .retro-vintage-card {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
}

/* Print styles */
@media print {
  .retro-vintage-gradient,
  .retro-vintage-frosted {
    background: none;
    backdrop-filter: none;
  }
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 49,
  "contrast": {
    "score": 35,
    "ratio": 3.67,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#8b4513",
        "bg": "#f5e6d3",
        "ratio": 5.79,
        "aa": true,
        "aaa": false,
        "context": "Text on background"
      },
      {
        "fg": "#f5e6d3",
        "bg": "#f5e6d3",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#8b4513",
        "bg": "#f5e6d3",
        "ratio": 5.79,
        "aa": true,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#8b4513",
        "bg": "#e8d5c0",
        "ratio": 4.97,
        "aa": true,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#f5e6d3",
        "bg": "#e8d5c0",
        "ratio": 1.17,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#f5e6d3",
        "bg": "#8b4513",
        "ratio": 5.79,
        "aa": true,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#8b4513",
        "bg": "#c94c4c",
        "ratio": 1.56,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#f5e6d3",
        "bg": "#c94c4c",
        "ratio": 3.71,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#8b4513",
        "bg": "#2e4a3f",
        "ratio": 1.36,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#f5e6d3",
        "bg": "#2e4a3f",
        "ratio": 7.91,
        "aa": true,
        "aaa": true,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#8b4513",
        "bg": "#d4a373",
        "ratio": 3.14,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#f5e6d3",
        "bg": "#d4a373",
        "ratio": 1.85,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 80,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif uppercase tracking-widest",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
