# Geometric Bold（几何大胆风）

- **Slug**: `geometric-bold`
- **类型**: visual · **分类**: expressive
- **关键词**: 几何、大胆、色块、艺术、创意、设计、先锋
- **在线 Demo**: https://www.stylekit.top/zh/styles/geometric-bold

## 定位与设计哲学

大胆的几何图形设计，强烈的形状对比、鲜明的色块、动态的构图。适合艺术展览、设计机构、创意品牌。

> Bold geometric design with strong shape contrasts, vivid color blocks, and dynamic compositions. Ideal for art exhibitions, design agencies, and creative brands.

Geometric Bold 风格受包豪斯和构成主义艺术的影响，通过简单但强烈的几何形状创造视觉冲击。

核心理念：
- 形状优先：几何形状是设计的核心语言
- 大胆对比：强烈的颜色和形状对比
- 动态平衡：通过不对称创造视觉张力
- 艺术表达：每个页面都是一件艺术品

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

STYLE: Geometric Bold
TYPE: Bold artistic design with strong shapes

## 必须遵守

- 使用纯色色块 bg-black, bg-white, bg-red-500, bg-blue-600
- 使用规则几何形状 circle, square, triangle
- 大胆使用超大字体 text-6xl, text-8xl, text-[10rem]
- 使用 absolute 定位创造重叠效果
- 边角使用 rounded-none 或 rounded-full
- 使用 rotate-* 旋转元素增加动态感
- 黑白为主，一到两种强调色

## 绝对禁止

- 禁止使用渐变色
- 禁止使用柔和/低对比度的颜色
- 禁止使用阴影效果
- 禁止过多颜色（最多3-4种）
- 禁止对称/常规的布局

COLOR RULES:
- Base: Black and White
- Accents: Primary colors (red, blue, yellow)
- Maximum 3-4 colors per design

TYPOGRAPHY:
- Headings: font-black uppercase
- Labels: text-xs tracking-[0.3em]
- Numbers: Often used as design elements

## Animation & Interaction Rules

- Blocky Impact: 交互使用纯色硬切与短位移反馈，避免柔和透明度过渡。
- Shape Snapping: 几何装饰在 hover 时可瞬时旋转/放大，形成结构突变感。
- Heavy Press: active 状态优先用位移与层级回弹表达按压，不依赖柔和缩放。
- Linear & Fast: 统一使用 duration-100 + ease-linear，拒绝弹簧感和慢速拖尾。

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

- 使用纯色色块 bg-black, bg-white, bg-red-500, bg-blue-600
- 使用规则几何形状 circle, square, triangle
- 大胆使用超大字体 text-6xl, text-8xl, text-[10rem]
- 使用 absolute 定位创造重叠效果
- 边角使用 rounded-none 或 rounded-full
- 使用 rotate-* 旋转元素增加动态感
- 黑白为主，一到两种强调色

## 绝对禁止（Don't）

- 禁止使用渐变色
- 禁止使用柔和/低对比度的颜色
- 禁止使用阴影效果
- 禁止过多颜色（最多3-4种）
- 禁止对称/常规的布局

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-4",
    "color": "border-black",
    "radius": "rounded-none",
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
    "transition": "transition-colors duration-200",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-105"
  },
  "typography": {
    "heading": "font-black uppercase tracking-tight",
    "body": "font-sans font-medium",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-6xl md:text-8xl lg:text-[10rem]",
      "h1": "text-4xl md:text-6xl",
      "h2": "text-3xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-12 md:py-24 lg:py-32",
    "container": "px-4 md:px-8 lg:px-12",
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-2 md:gap-4",
      "md": "gap-4 md:gap-8",
      "lg": "gap-8 md:gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white",
      "secondary": "bg-black",
      "accent": [
        "bg-red-500",
        "bg-blue-600",
        "bg-yellow-400"
      ]
    },
    "text": {
      "primary": "text-black",
      "secondary": "text-white",
      "muted": "text-gray-600"
    },
    "button": {
      "primary": "bg-black text-white",
      "secondary": "bg-white text-black border-4 border-black",
      "danger": "bg-red-500 text-white"
    }
  },
  "forbidden": {
    "classes": [
      "shadow-sm",
      "shadow",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "bg-gradient-to-r",
      "bg-gradient-to-b",
      "bg-gradient-to-l",
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "text-gray-300",
      "text-gray-400",
      "bg-gray-100",
      "bg-gray-200",
      "opacity-50",
      "opacity-60",
      "opacity-70",
      "font-light",
      "font-normal",
      "font-thin"
    ],
    "patterns": [
      "^shadow-(?!none)",
      "^bg-gradient-",
      "^rounded-(?:sm|md|lg|xl|2xl|3xl)$",
      "^opacity-(?:[1-6]0)$",
      "^font-(?:light|thin|normal)$"
    ],
    "reasons": {
      "shadow-md": "Geometric Bold uses no shadows - pure flat shapes only",
      "bg-gradient-to-r": "Geometric Bold uses solid color blocks, no gradients",
      "rounded-lg": "Geometric Bold uses sharp corners (rounded-none) or full circles (rounded-full)",
      "opacity-50": "Geometric Bold uses full-opacity bold colors for maximum contrast",
      "font-light": "Geometric Bold uses heavy font weights (font-bold, font-black)"
    }
  },
  "required": {
    "button": [
      "font-bold",
      "uppercase",
      "tracking-widest",
      "transition-colors",
      "duration-200"
    ],
    "card": [
      "border-4",
      "border-black",
      "bg-white"
    ],
    "input": [
      "border-4",
      "border-black",
      "bg-white",
      "font-medium",
      "focus:outline-none",
      "focus:bg-yellow-300",
      "transition-colors",
      "duration-200",
      "focus:border-black"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Geometric Bold Global Styles */
@layer base {
  body {
    @apply bg-white text-black antialiased;
  }

  h1, h2, h3 {
    @apply font-black uppercase tracking-tight;
  }

  ::selection {
    @apply bg-black text-white;
  }
}

/* Geometric shape utilities */
.shape-circle {
  @apply rounded-full;
}

.shape-square {
  @apply rounded-none aspect-square;
}
/* Geometric Bold Design Tokens */
:root {
  --geometric-bold-primary: #000000;
  --geometric-bold-secondary: #ffffff;
  --geometric-bold-accent: #ff0000;
  --geometric-bold-glow: rgba(0, 0, 0, 0.3);
}

@keyframes geometric-bold-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes geometric-bold-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.geometric-bold-card {
  position: relative;
  overflow: hidden;
}

.geometric-bold-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.05), transparent);
  pointer-events: none;
}

.geometric-bold-card:hover::before {
  opacity: 1;
}

.geometric-bold-gradient {
  background: linear-gradient(135deg, #000000, #ff0000);
}

.geometric-bold-gradient-text {
  background: linear-gradient(135deg, #000000, #ff0000);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.geometric-bold-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(0, 0, 0, 0.08);
}

.geometric-bold-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.geometric-bold-animate-in {
  animation: geometric-bold-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 70,
  "contrast": {
    "score": 61,
    "ratio": 9.11,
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
        "fg": "#ffffff",
        "bg": "#ffffff",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#4b5563",
        "bg": "#ffffff",
        "ratio": 7.56,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#000000",
        "bg": "#000000",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#ffffff",
        "bg": "#000000",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#000000",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#000000",
        "bg": "#ef4444",
        "ratio": 5.58,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#ffffff",
        "bg": "#ef4444",
        "ratio": 3.76,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#000000",
        "bg": "#2563eb",
        "ratio": 4.06,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#ffffff",
        "bg": "#2563eb",
        "ratio": 5.17,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 2"
      }
    ]
  },
  "readability": {
    "score": 90,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-black uppercase tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
