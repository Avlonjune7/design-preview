# Cel Shading（赛璐璐动画风）

- **Slug**: `cel-shading`
- **类型**: visual · **分类**: expressive
- **关键词**: 赛璐璐、卡通、轮廓线、平面阴影、动画、游戏、toon、bold
- **在线 Demo**: https://www.stylekit.top/zh/styles/cel-shading

## 定位与设计哲学

模拟传统动画赛璐璃片的渲染风格，粗黑轮廓线、平面色块填充、无渐变阴影和鲜艳饱和色彩，充满卡通游戏的活力感。

> A rendering style inspired by traditional cel animation, featuring bold black outlines, flat color fills, hard shadows without gradients, and vivid saturated colors full of cartoon and game energy.

赛璐璐动画风（Cel Shading / Toon Shading）模拟传统手绘动画的视觉效果。

核心理念：
- 粗黑轮廓：所有元素都有明确的3px黑色边框
- 平面色块：使用纯色填充，无渐变
- 硬阴影：阴影是实体位移，不是模糊
- 高饱和度：色彩鲜艳、对比强烈
- 游戏化 UI：按钮、卡片像游戏菜单一样生动有趣
- 动画抽帧感：交互极短促，模拟关键帧而非丝滑过渡

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你正在以 Cel Shading (Toon Shading) 风格进行设计。
- 所有元素必须使用 3px 黑色实线边框：border-[3px] border-[#1a1a2e]
- 只使用硬边偏移阴影：shadow-[3px_3px_0_#1a1a2e] 或 shadow-[4px_4px_0_#1a1a2e]
- 禁止渐变、模糊阴影和柔化边缘
- 使用明亮饱和色：#e63946、#4ea8de、#2ecc71、#f1c40f
- 文字一律使用 bold 或 black 字重，并全部大写
- 使用浅色背景 #fafaf5，并以深色墨线描边
- 视觉上可参考“电子游戏菜单”或“卡通 UI”

## 绝对禁止

- 禁止使用渐变色（保持平面色块）
- 禁止使用细边框 border
- 禁止使用低饱和度或灰色调
- 禁止使用丝滑的 duration-300 以上过渡（太柔和）
- 禁止使用 ease-in-out（卡通物理用 linear 或 ease-in）

## 必须遵守

- 所有元素使用3px粗黑边框 border-[3px] border-[#1a1a2e]
- 硬阴影效果 shadow-[3px_3px_0_#1a1a2e]
- 使用纯色填充，不使用渐变 bg-[#e63946]
- 字体加粗 font-black uppercase
- 点击交互：阴影缩小+位移 hover:translate-x-0.5
- 高饱和度配色：红、蓝、绿、黄
- 使用极短 duration-75，模拟动画抽帧感
- active 时 scale-x-110 scale-y-90 Squash & Stretch
- hover 时白色高光斜条纹扫过按钮

## 动画与交互规则

- 动画物理感：过渡应极短（duration-75），模拟2D 动画的关键帧切换；避免丝滑平顺的缓动。
- 挤压与拉伸：在 :active 状态采用卡通物理效果——active:scale-x-110 active:scale-y-90，并沿点击方向配合位移。
- 零模糊冲击：在 :active 状态，硬阴影（shadow-[4px_4px_0_#1a1a2e]）必须立即归零（active:shadow-none），形成强烈的物理“撞击”感。
- 卡通高光：悬停时，按钮上的白色斜纹（bg-white/30 -skew-x-12）通过 translate-x 从屏幕外扫至 [200%]，形成赛璐璐硬边高光效果。
- 悬停抬升：元素可使用 hover:-translate-y-1，并配合扩大的阴影，在点击前营造蓄势感。

## 必须遵循（Do）

- 所有元素使用3px粗黑边框 border-[3px] border-[#1a1a2e]
- 硬阴影效果 shadow-[3px_3px_0_#1a1a2e]
- 使用纯色填充，不使用渐变 bg-[#e63946]
- 字体加粗 font-black uppercase
- 点击交互：阴影缩小+位移 hover:translate-x-0.5
- 高饱和度配色：红、蓝、绿、黄
- 使用极短 duration-75，模拟动画抽帧感
- active 时 scale-x-110 scale-y-90 Squash & Stretch
- hover 时白色高光斜条纹扫过按钮

## 绝对禁止（Don't）

- 禁止使用渐变色（保持平面色块）
- 禁止使用细边框 border
- 禁止使用低饱和度或灰色调
- 禁止使用丝滑的 duration-300 以上过渡（太柔和）
- 禁止使用 ease-in-out（卡通物理用 linear 或 ease-in）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-[3px]",
    "color": "border-[#1a1a2e]",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[2px_2px_0_#1a1a2e]",
    "md": "shadow-[3px_3px_0_#1a1a2e]",
    "lg": "shadow-[4px_4px_0_#1a1a2e]",
    "none": "shadow-none",
    "hover": "hover:shadow-[1px_1px_0_#1a1a2e]",
    "focus": "focus:shadow-[3px_3px_0_#1a1a2e]",
    "colored": {
      "red": "shadow-[3px_3px_0_#e63946]",
      "blue": "shadow-[3px_3px_0_#4ea8de]",
      "green": "shadow-[3px_3px_0_#2ecc71]",
      "yellow": "shadow-[3px_3px_0_#f1c40f]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-150",
    "active": "active:translate-x-1 active:translate-y-1 active:shadow-none",
    "hoverTranslate": "hover:translate-x-0.5 hover:translate-y-0.5"
  },
  "typography": {
    "heading": "font-black uppercase tracking-tight",
    "body": "font-bold",
    "mono": "font-mono font-bold",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-8xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-12 md:py-20",
    "container": "px-4 md:px-8",
    "card": "p-6",
    "gap": {
      "sm": "gap-3",
      "md": "gap-6",
      "lg": "gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#fafaf5]",
      "secondary": "bg-white",
      "accent": [
        "bg-[#e63946]",
        "bg-[#4ea8de]",
        "bg-[#2ecc71]",
        "bg-[#f1c40f]"
      ]
    },
    "text": {
      "primary": "text-[#1a1a2e]",
      "secondary": "text-[#1a1a2e]/60",
      "muted": "text-[#1a1a2e]/40"
    },
    "button": {
      "primary": "bg-[#e63946] text-white",
      "secondary": "bg-[#4ea8de] text-white",
      "danger": "bg-[#1a1a2e] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "bg-gradient-to-r",
      "bg-gradient-to-b",
      "bg-gradient-to-br",
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "border",
      "border-[1px]",
      "font-light",
      "font-extralight",
      "font-thin",
      "opacity-50",
      "opacity-30"
    ],
    "patterns": [
      "^shadow-(?:sm|md|lg|xl|2xl)$",
      "^bg-gradient",
      "^rounded-(?:lg|xl|2xl|3xl|full)$",
      "^font-(?:light|extralight|thin)$"
    ],
    "reasons": {
      "shadow-md": "Only hard offset shadows allowed, no blur shadows",
      "bg-gradient-to-r": "Flat solid colors only, no gradients",
      "rounded-lg": "Sharp corners (rounded-none) for cartoon panel aesthetic",
      "font-light": "Bold and black weights only for impactful text"
    }
  },
  "required": {
    "button": [
      "border-3",
      "border-[#1a1a2e]",
      "font-bold"
    ],
    "card": [
      "border-3",
      "border-[#1a1a2e]"
    ],
    "input": [
      "border-3",
      "border-[#1a1a2e]",
      "focus:outline-none",
      "focus:border-[#4ea8de]",
      "focus:shadow-[3px_3px_0px_0px_#4ea8de]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Cel Shading */
:root {
  --cel-bg: #fafaf5;
  --cel-ink: #1a1a2e;
  --cel-red: #e63946;
  --cel-blue: #4ea8de;
  --cel-green: #2ecc71;
  --cel-yellow: #f1c40f;
  --cel-purple: #9b59b6;
}

/* 高光扫过动画 */
.cel-shine {
  position: relative;
  overflow: hidden;
}

.cel-shine::after {
  content: '';
  position: absolute;
  top: 0;
  left: -2rem;
  width: 2rem;
  height: 100%;
  background: rgba(255, 255, 255, 0.3);
  transform: skewX(-12deg);
  transition: transform 0.3s linear;
}

.cel-shine:hover::after {
  transform: skewX(-12deg) translateX(400%);
}

/* 硬击动画 */
.cel-impact:active {
  transform: scaleX(1.1) scaleY(0.9) translate(2px, 4px);
  box-shadow: none !important;
  transition-duration: 75ms;
}
@keyframes cel-shading-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes cel-shading-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.cel-shading-gradient {
  background: linear-gradient(135deg, #1a1a2e, #e63946);
}

.cel-shading-gradient-text {
  background: linear-gradient(135deg, #1a1a2e, #e63946);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.cel-shading-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(26, 26, 46, 0.08);
}

.cel-shading-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.cel-shading-animate-in {
  animation: cel-shading-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 81,
  "contrast": {
    "score": 78,
    "ratio": 10.36,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#1a1a2e",
        "bg": "#fafaf5",
        "ratio": 16.29,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#1a1a2e",
        "bg": "#fafaf5",
        "ratio": 16.29,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#1a1a2e",
        "bg": "#fafaf5",
        "ratio": 16.29,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#1a1a2e",
        "bg": "#ffffff",
        "ratio": 17.06,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#1a1a2e",
        "bg": "#ffffff",
        "ratio": 17.06,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#e63946",
        "ratio": 4.17,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#1a1a2e",
        "bg": "#e63946",
        "ratio": 4.09,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#1a1a2e",
        "bg": "#e63946",
        "ratio": 4.09,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#1a1a2e",
        "bg": "#4ea8de",
        "ratio": 6.48,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#1a1a2e",
        "bg": "#4ea8de",
        "ratio": 6.48,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#1a1a2e",
        "bg": "#2ecc71",
        "ratio": 8.12,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#1a1a2e",
        "bg": "#2ecc71",
        "ratio": 8.12,
        "aa": true,
        "aaa": true,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#1a1a2e",
        "bg": "#f1c40f",
        "ratio": 10.27,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 4"
      },
      {
        "fg": "#1a1a2e",
        "bg": "#f1c40f",
        "ratio": 10.27,
        "aa": true,
        "aaa": true,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-black uppercase tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "B"
}
```
