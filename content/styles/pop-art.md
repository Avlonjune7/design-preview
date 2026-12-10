# Pop Art（波普艺术）

- **Slug**: `pop-art`
- **类型**: visual · **分类**: expressive
- **关键词**: 波普艺术、半调网点、大胆色彩、流行文化、漫画风格、沃霍尔
- **在线 Demo**: https://www.stylekit.top/zh/styles/pop-art

## 定位与设计哲学

大胆鲜明的波普艺术风格，灵感来自 Andy Warhol 和 Roy Lichtenstein。粗黑轮廓、半色调网点、漫画式对话泡泡、高饱和度色块。适合创意品牌、潮流文化、艺术展示。

> Bold and vivid Pop Art style inspired by Andy Warhol and Roy Lichtenstein. Thick black outlines, halftone Ben-Day dots, comic-style speech bubbles, and highly saturated color blocks. Ideal for creative brands, pop culture, and art showcases.

Pop Art 风格来源于 20 世纪 60 年代的波普艺术运动，以 Andy Warhol 和 Roy Lichtenstein 为代表，通过大胆色块、粗黑轮廓和半色调网点创造视觉冲击。

核心理念：
- 粗黑轮廓：所有元素使用粗黑边框强调形状
- 高饱和色块：使用黄、粉、蓝等纯色平涂填充
- 半色调网点：Ben-Day dots 是波普艺术的标志性纹理
- 漫画风格：对话泡泡、动作线条等漫画元素融入界面

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

风格：波普艺术（Pop Art）
类型：大胆的漫画风格界面

必须使用：
- 粗黑边框：border-4 border-black
- 硬偏移阴影：shadow-[4px_4px_0_#000]
- 大胆的纯色平涂：bg-[#ffdd00]、bg-[#ff69b4]、bg-[#00bfff]
- 厚重的字体：font-black uppercase tracking-wider
- 用本戴网点（Ben-Day dots）图案作为背景纹理
- 白色或高亮度色彩背景
- 漫画风格元素（对话泡泡、拟声词）

必须避免：
- 渐变（只能使用纯色平涂）
- 低饱和度/浊色
- 细边框（边框必须 border-2 及以上）
- 柔和阴影（shadow-md、shadow-lg）
- 全圆角 rounded-full 形状
- 极简/干净的设计语言

配色规则：
- 主色：黄色（#ffdd00）
- 辅色：亮粉（#ff69b4）
- 强调色：电光蓝（#00bfff）
- 边框：黑色（#000000）
- 背景：白色（#ffffff）或高亮度色彩
- 文字：浅色背景用黑字，深色背景用白字

特殊效果：
- hover 时硬阴影偏移量增大
- hover 时产生位移，形成纵深感
- 叠加本戴网点营造波普质感
- active 状态阴影向内收缩

## 绝对禁止

- 禁止使用渐变色（必须是纯色平涂）
- 禁止使用低饱和度/灰色系颜色
- 禁止使用细线条 border（必须 border-2 以上）
- 禁止使用圆角过大 rounded-full（保持 rounded-none 或 rounded-lg）
- 禁止使用极简/无装饰的设计语言
- 禁止使用 `duration-200` 或更长的 hover/active 过渡（波普艺术要求 `duration-100 ease-out` 的冲击速度）
- 禁止 Ben-Day 纹理只用单层（必须双层叠加才有颜色变换的网点效果）
- 禁止 hover 只使用 `translate-y` 而不配合 `scale` 和 `rotate`（Comic Pow! 三者缺一不可）

## 必须遵守

- 背景使用高饱和纯色 bg-[#ffdd00] 或 bg-white
- 所有元素使用粗黑边框 border-4 border-black
- 使用 Ben-Day 半色调网点作为背景纹理
- 文字使用粗体 font-black uppercase
- 按钮和卡片使用硬阴影 shadow-[4px_4px_0_#000]
- 使用高对比度配色：黄 #ffdd00、粉 #ff69b4、蓝 #00bfff
- hover 状态增大阴影偏移 hover:shadow-[6px_6px_0_#000]
- Comic Pow!: `hover:scale-110 hover:-rotate-3` — exaggerated tilt + scale like a comic SFX panel bursting out of the frame
- Ben-Day Dynamics: use dual dot layers — base black dots deepen `opacity-10 → opacity-30`, and a second red dot layer `opacity-0 → opacity-20` appears offset by half a grid on hover
- Punchy Motion: `duration-100 ease-out` — rubber-stamp speed, snappy but not instantaneous
- Active Snap: `active:scale-95 active:rotate-2 active:translate-x-[4px] active:translate-y-[4px] active:shadow-[2px_2px_0_#000]` — inward press pushes shadow back toward zero

## 动效与交互规则

- 漫画 Pow!（Comic Pow!）：hover 时施加夸张的放大与倾斜：`hover:scale-110 hover:-rotate-3`——就像漫画拟声框猛地从画格里炸出来。禁止只用 `hover:translate-y` 而不搭配 `scale` 和 `rotate`。
- 本戴网点动态（Ben-Day Dynamics）：使用双层网点。底层黑色网点：`opacity-10 group-hover:opacity-30`；第二层红色网点错开半格：`opacity-0 group-hover:opacity-20`。两层叠加模拟出 Lichtenstein 版画标志性的网点变色效果。
- 冲击式动效（Punchy Motion）：所有过渡都使用 `duration-100 ease-out`——像盖章一样快，而不是平滑柔和。hover/active 状态禁止使用 `duration-200` 或更慢的时长。
- 回压回弹（Active Snap）：`active:scale-95 active:rotate-2 active:translate-x-[4px] active:translate-y-[4px] active:shadow-[2px_2px_0_#000]`——向内按压把阴影推回接近零，制造出干脆有力的点击手感。

## 必须遵循（Do）

- 背景使用高饱和纯色 bg-[#ffdd00] 或 bg-white
- 所有元素使用粗黑边框 border-4 border-black
- 使用 Ben-Day 半色调网点作为背景纹理
- 文字使用粗体 font-black uppercase
- 按钮和卡片使用硬阴影 shadow-[4px_4px_0_#000]
- 使用高对比度配色：黄 #ffdd00、粉 #ff69b4、蓝 #00bfff
- hover 状态增大阴影偏移 hover:shadow-[6px_6px_0_#000]
- Comic Pow!: `hover:scale-110 hover:-rotate-3` — exaggerated tilt + scale like a comic SFX panel bursting out of the frame
- Ben-Day Dynamics: use dual dot layers — base black dots deepen `opacity-10 → opacity-30`, and a second red dot layer `opacity-0 → opacity-20` appears offset by half a grid on hover
- Punchy Motion: `duration-100 ease-out` — rubber-stamp speed, snappy but not instantaneous
- Active Snap: `active:scale-95 active:rotate-2 active:translate-x-[4px] active:translate-y-[4px] active:shadow-[2px_2px_0_#000]` — inward press pushes shadow back toward zero

## 绝对禁止（Don't）

- 禁止使用渐变色（必须是纯色平涂）
- 禁止使用低饱和度/灰色系颜色
- 禁止使用细线条 border（必须 border-2 以上）
- 禁止使用圆角过大 rounded-full（保持 rounded-none 或 rounded-lg）
- 禁止使用极简/无装饰的设计语言
- 禁止使用 `duration-200` 或更长的 hover/active 过渡（波普艺术要求 `duration-100 ease-out` 的冲击速度）
- 禁止 Ben-Day 纹理只用单层（必须双层叠加才有颜色变换的网点效果）
- 禁止 hover 只使用 `translate-y` 而不配合 `scale` 和 `rotate`（Comic Pow! 三者缺一不可）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-4",
    "color": "border-black",
    "radius": "rounded-lg",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[2px_2px_0_#000]",
    "md": "shadow-[4px_4px_0_#000]",
    "lg": "shadow-[6px_6px_0_#000]",
    "none": "shadow-none",
    "hover": "shadow-[6px_6px_0_#000]",
    "focus": "shadow-[4px_4px_0_#ff69b4]",
    "colored": {
      "yellow": "shadow-[4px_4px_0_#ffdd00]",
      "pink": "shadow-[4px_4px_0_#ff69b4]",
      "blue": "shadow-[4px_4px_0_#00bfff]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-150",
    "active": "active:scale-95",
    "hoverScale": "hover:-translate-x-0.5 hover:-translate-y-0.5"
  },
  "typography": {
    "heading": "font-black uppercase",
    "body": "font-bold",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-5xl md:text-7xl lg:text-9xl",
      "h1": "text-4xl md:text-6xl",
      "h2": "text-3xl md:text-4xl",
      "h3": "text-2xl md:text-3xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-16 md:py-24",
    "container": "px-4 md:px-8",
    "card": "p-6",
    "gap": {
      "sm": "gap-4",
      "md": "gap-6",
      "lg": "gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white",
      "secondary": "bg-[#ffdd00]",
      "accent": [
        "bg-[#ff69b4]",
        "bg-[#00bfff]",
        "bg-black"
      ]
    },
    "text": {
      "primary": "text-black",
      "secondary": "text-gray-800",
      "muted": "text-gray-500"
    },
    "button": {
      "primary": "bg-[#ffdd00] text-black border-4 border-black",
      "secondary": "bg-[#ff69b4] text-white border-4 border-black",
      "danger": "bg-red-600 text-white border-4 border-black shadow-[4px_4px_0_#000]"
    }
  },
  "forbidden": {
    "classes": [
      "bg-gradient-to-r",
      "bg-gradient-to-l",
      "bg-gradient-to-b",
      "bg-gradient-to-t",
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "text-gray-300",
      "text-gray-200",
      "rounded-full",
      "border"
    ],
    "patterns": [
      "^bg-gradient",
      "^shadow-(?!\\[)",
      "^rounded-full",
      "^border$",
      "^text-gray-[1-3]"
    ],
    "reasons": {
      "bg-gradient-to-r": "Pop Art uses flat color fills, not gradients",
      "shadow-md": "Use hard offset shadows: shadow-[4px_4px_0_#000]",
      "rounded-full": "Keep shapes angular (rounded-lg max)",
      "border": "Borders must be thick: border-2 or border-4"
    }
  },
  "required": {
    "button": [
      "border-4",
      "border-black",
      "rounded-lg",
      "font-black",
      "uppercase",
      "tracking-wider",
      "shadow-[4px_4px_0_#000]",
      "transition-all",
      "duration-150"
    ],
    "card": [
      "bg-white",
      "border-4",
      "border-black",
      "rounded-lg",
      "shadow-[6px_6px_0_#000]"
    ],
    "input": [
      "bg-white",
      "border-4",
      "border-black",
      "rounded-lg",
      "text-black",
      "font-bold",
      "focus:border-[#ff69b4]",
      "focus:shadow-[4px_4px_0_#ff69b4]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Pop Art Global Styles */
@layer base {
  body {
    @apply bg-white text-black antialiased;
  }

  h1, h2, h3 {
    @apply font-black uppercase tracking-wider;
  }

  ::selection {
    @apply bg-[#ffdd00] text-black;
  }
}

/* Ben-Day dots pattern utility */
.pop-art-dots {
  background-image: radial-gradient(circle, #000 1px, transparent 1px);
  background-size: 8px 8px;
}
/* Pop Art Design Tokens */
:root {
  --pop-art-primary: #ffdd00;
  --pop-art-secondary: #ff69b4;
  --pop-art-accent: #00bfff;
  --pop-art-glow: rgba(255, 221, 0, 0.3);
}

@keyframes pop-art-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes pop-art-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.pop-art-card {
  position: relative;
  overflow: hidden;
}

.pop-art-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(255, 221, 0, 0.05), transparent);
  pointer-events: none;
}

.pop-art-card:hover::before {
  opacity: 1;
}

.pop-art-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(255, 221, 0, 0.08);
}

.pop-art-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.pop-art-animate-in {
  animation: pop-art-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 86,
  "contrast": {
    "score": 84,
    "ratio": 10.83,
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
        "bg": "#ffdd00",
        "ratio": 15.59,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#000000",
        "bg": "#ffdd00",
        "ratio": 15.59,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#000000",
        "bg": "#ff69b4",
        "ratio": 7.93,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 1"
      },
      {
        "fg": "#000000",
        "bg": "#00bfff",
        "ratio": 9.9,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 2"
      },
      {
        "fg": "#000000",
        "bg": "#000000",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 90,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-black uppercase",
    "lineHeight": "not-evaluated"
  },
  "grade": "B"
}
```
