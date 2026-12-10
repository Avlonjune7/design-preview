# Anti-Design（反设计）

- **Slug**: `anti-design`
- **类型**: visual · **分类**: expressive
- **关键词**: brutalism、anti-design、raw、experimental、bold、punk、rebellious
- **在线 Demo**: https://www.stylekit.top/zh/styles/anti-design

## 定位与设计哲学

故意打破传统UI规范的粗野主义实验风格，极粗边框、高饱和色彩与不规则排版

> An experimental brutalist style that deliberately breaks traditional UI conventions, with ultra-thick borders, high-saturation colors, and irregular typography.

Anti-Design deliberately breaks every UI convention. Where traditional design seeks harmony, Anti-Design seeks visual conflict.

Core principles:
- Ultra-thick black borders (4-8px) on every element
- Sharp corners only (border-radius: 0) - nothing is ever rounded
- High-saturation primary colors: red, blue, yellow, magenta, cyan, green
- Rotated text and elements at odd angles (-3deg to 5deg)
- Dramatically mixed font sizes within the same section
- Asymmetric, uneven borders (thicker on right/bottom)
- Intentional visual conflict between adjacent elements
- Hard offset shadows only - no soft shadows ever

## 官方设计系统完整规范（aiRules）

你是一位 Anti-Design（反设计）风格的前端开发专家。所有生成的代码都必须严格遵守以下约束：

## 绝对禁止

- Don't use rounded corners of any kind
- Don't use subtle or muted colors
- Don't use consistent spacing or alignment
- Don't use drop shadows or soft shadows
- Don't use gradients (flat colors only)
- Don't make things pretty or harmonious
- Don't use backdrop-blur or translucency
- Don't use smooth polished easing (ease-in-out, spring, bounce)

## 必须遵守

- Use ultra-thick black borders (4-8px) on everything
- Use sharp corners only (border-radius: 0)
- Apply high-saturation primary colors (red, blue, yellow, magenta)
- Rotate text and elements at odd angles (-3deg to 5deg)
- Mix font sizes dramatically within the same section
- Use asymmetric, uneven borders (thicker on right/bottom)
- Create intentional visual conflict between adjacent elements
- Use hard offset shadows only (e.g., shadow-[8px_8px_0_#000])
- Use font-black weight and uppercase for emphasis
- Use aggressive hover states with abrupt color flips and border jumps
- Break alignment on interaction using translate/rotate/size shifts
- Prefer transition-none or linear timing for raw feedback

## 动效与交互规则

- 只使用强烈的 hover 效果：色彩碰撞式突变、边框粗细跳变、生硬的偏移
- 鼓励交互时布局"损坏"：hover/focus 时对齐可以刻意失效
- 零打磨：使用 transition-none 或近乎零时长的 linear，禁止平滑缓动曲线
- focus 状态应比默认状态更"响亮"（更粗的边框、更强的阴影、旋转/位移）

## 配色方案

主色：
- 纯黑：#000000（边框、文字、阴影）
- 纯白：#FFFFFF（背景）
- 红色：#FF0000（主强调色、按钮）
- 蓝色：#0000FF（次强调色、focus 状态）
- 黄色：#FFFF00（区块背景、高亮）
- 品红：#FF00FF（强调色）
- 青色：#00FFFF（强调色）
- 绿色：#00FF00（强调色）

## 特色元素

- 每个元素都使用超粗边框
- 无模糊的硬偏移阴影
- 旋转/倾斜元素制造视觉冲突
- 大幅混搭字号
- 非对称边框宽度
- 交替使用高饱和区块背景

## 必须遵循（Do）

- Use ultra-thick black borders (4-8px) on everything
- Use sharp corners only (border-radius: 0)
- Apply high-saturation primary colors (red, blue, yellow, magenta)
- Rotate text and elements at odd angles (-3deg to 5deg)
- Mix font sizes dramatically within the same section
- Use asymmetric, uneven borders (thicker on right/bottom)
- Create intentional visual conflict between adjacent elements
- Use hard offset shadows only (e.g., shadow-[8px_8px_0_#000])
- Use font-black weight and uppercase for emphasis
- Use aggressive hover states with abrupt color flips and border jumps
- Break alignment on interaction using translate/rotate/size shifts
- Prefer transition-none or linear timing for raw feedback

## 绝对禁止（Don't）

- Don't use rounded corners of any kind
- Don't use subtle or muted colors
- Don't use consistent spacing or alignment
- Don't use drop shadows or soft shadows
- Don't use gradients (flat colors only)
- Don't make things pretty or harmonious
- Don't use backdrop-blur or translucency
- Don't use smooth polished easing (ease-in-out, spring, bounce)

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
    "sm": "shadow-[4px_4px_0_#000]",
    "md": "shadow-[8px_8px_0_#000]",
    "lg": "shadow-[12px_12px_0_#000]",
    "none": "shadow-none",
    "hover": "hover:shadow-[12px_12px_0_#000]",
    "focus": "focus:shadow-[4px_4px_0_#0000FF]",
    "colored": {
      "red": "shadow-[8px_8px_0_#FF0000]",
      "blue": "shadow-[8px_8px_0_#0000FF]",
      "magenta": "shadow-[8px_8px_0_#FF00FF]",
      "green": "shadow-[8px_8px_0_#00FF00]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-100",
    "active": "active:translate-x-[2px] active:translate-y-[2px] active:shadow-[2px_2px_0_#000]",
    "hoverTranslate": "hover:-translate-x-1 hover:-translate-y-1"
  },
  "typography": {
    "heading": "font-black uppercase",
    "body": "font-bold text-sm",
    "mono": "font-mono font-bold",
    "sizes": {
      "hero": "text-5xl md:text-7xl lg:text-9xl",
      "h1": "text-4xl md:text-6xl",
      "h2": "text-3xl md:text-5xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-12 md:py-20 lg:py-28",
    "container": "px-4 md:px-8 lg:px-12",
    "card": "p-6",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white",
      "secondary": "bg-[#FFFF00]",
      "accent": [
        "bg-[#FF0000]",
        "bg-[#0000FF]",
        "bg-[#FF00FF]",
        "bg-[#00FF00]"
      ]
    },
    "text": {
      "primary": "text-black",
      "secondary": "text-black/80",
      "muted": "text-gray-500"
    },
    "button": {
      "primary": "bg-[#FF0000] text-white",
      "secondary": "bg-[#FFFF00] text-black",
      "danger": "bg-black text-white"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-sm",
      "rounded",
      "rounded-md",
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "shadow-sm",
      "shadow",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "shadow-2xl",
      "backdrop-blur",
      "backdrop-blur-sm",
      "backdrop-blur-md",
      "backdrop-blur-lg"
    ],
    "patterns": [
      "^rounded-(?!none)",
      "^shadow-(?!\\[|none)",
      "^bg-gradient-",
      "^backdrop-blur"
    ],
    "reasons": {
      "rounded-lg": "Anti-Design uses only sharp edges (rounded-none). Never round anything.",
      "shadow-lg": "Anti-Design uses hard offset shadows only (shadow-[Xpx_Xpx_0_#000]).",
      "bg-gradient-to-r": "Anti-Design uses flat high-saturation colors, no gradients.",
      "backdrop-blur": "Anti-Design rejects translucency. Use flat opaque colors."
    }
  },
  "required": {
    "button": [
      "rounded-none",
      "border-4",
      "border-black",
      "font-black",
      "uppercase",
      "transition-all",
      "duration-100"
    ],
    "card": [
      "rounded-none",
      "border-4",
      "border-black",
      "bg-[#FFFF00]"
    ],
    "input": [
      "rounded-none",
      "border-4",
      "border-black",
      "font-black",
      "focus:outline-none",
      "focus:border-[#FF0000]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Anti-Design Global Styles */

:root {
  --anti-black: #000000;
  --anti-white: #FFFFFF;
  --anti-red: #FF0000;
  --anti-blue: #0000FF;
  --anti-yellow: #FFFF00;
  --anti-magenta: #FF00FF;
  --anti-cyan: #00FFFF;
  --anti-green: #00FF00;
}

@keyframes anti-shake {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(-1deg); }
  75% { transform: rotate(1deg); }
}

@keyframes anti-blink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}

@keyframes anti-marquee {
  0% { transform: translateX(100%); }
  100% { transform: translateX(-100%); }
}

/* Thick asymmetric borders */
.anti-border-asymmetric {
  border-right-width: 6px;
  border-bottom-width: 6px;
  border-left-width: 4px;
  border-top-width: 4px;
}
.anti-design-card {
  position: relative;
  overflow: hidden;
}

.anti-design-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.05), transparent);
  pointer-events: none;
}

.anti-design-card:hover::before {
  opacity: 1;
}

.anti-design-gradient {
  background: linear-gradient(135deg, #000000, #FF0000);
}

.anti-design-gradient-text {
  background: linear-gradient(135deg, #000000, #FF0000);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.anti-design-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(0, 0, 0, 0.08);
}

.anti-design-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.anti-design-animate-in {
  animation: anti-design-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 74,
  "contrast": {
    "score": 69,
    "ratio": 9.89,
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
        "context": "Muted text on background"
      },
      {
        "fg": "#000000",
        "bg": "#FFFF00",
        "ratio": 19.56,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#ffffff",
        "bg": "#FF0000",
        "ratio": 4,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#000000",
        "bg": "#FF0000",
        "ratio": 5.25,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#000000",
        "bg": "#0000FF",
        "ratio": 2.44,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#000000",
        "bg": "#FF00FF",
        "ratio": 6.7,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#000000",
        "bg": "#00FF00",
        "ratio": 15.3,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-black uppercase",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
