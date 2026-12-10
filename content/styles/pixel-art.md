# Pixel Art（像素艺术风）

- **Slug**: `pixel-art`
- **类型**: visual · **分类**: retro
- **关键词**: 像素、8-bit、复古、游戏、怀旧、独立、retro
- **在线 Demo**: https://www.stylekit.top/zh/styles/pixel-art

## 定位与设计哲学

复古 8-bit 像素游戏风格，无圆角、像素化边框、硬边阴影和鲜明的 8-bit 配色，适合游戏、复古应用和独立开发者项目。

> A retro 8-bit pixel game style with no border radii, pixelated borders, hard-edge shadows, and vivid 8-bit color palettes, ideal for games, retro apps, and indie developer projects.

Pixel Art 是一种源于早期电子游戏的复古设计风格，通过像素化的视觉元素、硬边阴影和鲜明的 8-bit 配色，唤起对经典游戏的怀旧情感。

核心理念：
- 像素感：所有元素都呈现像素化的锐利边缘
- 硬边阴影：使用纯色偏移阴影模拟像素效果
- 8-bit 配色：使用经典游戏机的调色板
- 怀旧情感：唤起对经典游戏的美好回忆

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Pixel Art 设计风格的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止使用任何圆角
- 禁止使用渐变
- 禁止使用柔和阴影
- 禁止使用过于复杂的颜色
- 禁止使用细边框
- 禁止使用任何 transition-* 除 transition-none（像素游戏是状态机，不是动画引擎）
- 禁止在 Palette Swap 中使用 opacity 过渡或中间状态（颜色切换必须是硬切）

## 必须遵守

- 使用无圆角 rounded-none
- 使用粗边框 border-4
- 使用硬边阴影 shadow-[4px_4px_0_color]
- 使用 8-bit 调色板配色
- 使用像素字体或等宽字体
- 按钮按下时阴影消失并位移
- Absolute Zero: use `transition-none` throughout — pixel games run on a state machine, all visual state changes are instantaneous hard cuts
- Palette Swap: hover directly replaces the primary palette color with another 8-bit color (e.g., `hover:bg-[#29adff]` replacing red with blue), no gradients or opacity fades
- Pixel Perfect Drop: active state must be `active:translate-x-[4px] active:translate-y-[4px] active:shadow-none` — displacement amount MUST exactly equal the shadow offset size

## 配色（PICO-8 调色板）

主色调：
- 深蓝黑: #1a1c2c
- 浅灰: #f4f4f4

强调色：
- 红色: #ff004d
- 绿色: #00e436
- 蓝色: #29adff
- 黄色: #ffec27
- 橙色: #ffa300
- 粉色: #ff77a8
- 紫色: #7e2553

## 阴影

标准阴影：shadow-[4px_4px_0_#1a1c2c]
悬停阴影：shadow-[2px_2px_0_#1a1c2c]
彩色阴影：shadow-[4px_4px_0_#ff004d]

## 按钮交互

正常：shadow-[4px_4px_0_#1a1c2c]
悬停：translate-x-1 translate-y-1 shadow-[2px_2px_0_#1a1c2c]
按下：translate-x-1 translate-y-1 shadow-none

## 自检

每次生成代码后检查：
1. 没有任何圆角
2. 使用粗边框 border-4
3. 使用硬边阴影
4. 配色来自 8-bit 调色板
5. 整体感觉复古像素化

## Animation & Interaction Rules

- Absolute Zero: Every element must use `transition-none` — pixel games run on a state machine, not an animation engine. All visual changes are instantaneous hard cuts with no easing.
- Palette Swap: Hover replaces the primary palette color with another 8-bit color directly (e.g., `hover:bg-[#29adff]` replacing red with blue). Never use opacity transitions or intermediate states.
- Pixel Perfect Drop: Active state must be `active:translate-x-[4px] active:translate-y-[4px] active:shadow-none` — the pixel displacement amount MUST exactly equal the shadow offset. Mismatched values break the illusion.
- Outline Focus: Focus state uses inner color shadow instead of modern ring glow: `focus:shadow-[inset_0_0_0_3px_#29adff]`.

## 必须遵循（Do）

- 使用无圆角 rounded-none
- 使用粗边框 border-4
- 使用硬边阴影 shadow-[4px_4px_0_color]
- 使用 8-bit 调色板配色
- 使用像素字体或等宽字体
- 按钮按下时阴影消失并位移
- Absolute Zero: use `transition-none` throughout — pixel games run on a state machine, all visual state changes are instantaneous hard cuts
- Palette Swap: hover directly replaces the primary palette color with another 8-bit color (e.g., `hover:bg-[#29adff]` replacing red with blue), no gradients or opacity fades
- Pixel Perfect Drop: active state must be `active:translate-x-[4px] active:translate-y-[4px] active:shadow-none` — displacement amount MUST exactly equal the shadow offset size

## 绝对禁止（Don't）

- 禁止使用任何圆角
- 禁止使用渐变
- 禁止使用柔和阴影
- 禁止使用过于复杂的颜色
- 禁止使用细边框
- 禁止使用任何 transition-* 除 transition-none（像素游戏是状态机，不是动画引擎）
- 禁止在 Palette Swap 中使用 opacity 过渡或中间状态（颜色切换必须是硬切）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-4",
    "color": "border-[#1a1c2c]",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[2px_2px_0_#1a1c2c]",
    "md": "shadow-[4px_4px_0_#1a1c2c]",
    "lg": "shadow-[6px_6px_0_#1a1c2c]",
    "none": "shadow-none",
    "hover": "hover:shadow-[2px_2px_0_#1a1c2c]",
    "focus": "focus:shadow-[4px_4px_0_#1a1c2c]",
    "colored": {
      "red": "shadow-[4px_4px_0_#ff004d]",
      "green": "shadow-[4px_4px_0_#00e436]",
      "blue": "shadow-[4px_4px_0_#29adff]",
      "yellow": "shadow-[4px_4px_0_#ffec27]"
    }
  },
  "interaction": {
    "transition": "transition-transform duration-100",
    "active": "active:translate-x-1 active:translate-y-1 active:shadow-none",
    "hoverTranslate": "hover:translate-x-1 hover:translate-y-1"
  },
  "typography": {
    "heading": "font-bold uppercase tracking-wider text-[#1a1c2c]",
    "body": "text-[#1a1c2c]",
    "mono": "font-mono text-[#1a1c2c]",
    "sizes": {
      "hero": "text-3xl md:text-5xl",
      "h1": "text-2xl md:text-4xl",
      "h2": "text-xl md:text-2xl",
      "h3": "text-lg md:text-xl",
      "body": "text-base",
      "small": "text-sm"
    }
  },
  "spacing": {
    "section": "py-12 md:py-20",
    "container": "px-4 md:px-8",
    "card": "p-4 md:p-6",
    "gap": {
      "sm": "gap-4",
      "md": "gap-6",
      "lg": "gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#f4f4f4]",
      "secondary": "bg-white",
      "accent": [
        "bg-[#ff004d]",
        "bg-[#00e436]",
        "bg-[#29adff]",
        "bg-[#ffec27]"
      ]
    },
    "text": {
      "primary": "text-[#1a1c2c]",
      "secondary": "text-[#5f574f]",
      "muted": "text-[#8b8680]"
    },
    "button": {
      "primary": "bg-[#ff004d] text-white",
      "secondary": "bg-[#29adff] text-white",
      "danger": "bg-[#ff004d] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "shadow-lg",
      "shadow-xl",
      "shadow-2xl",
      "bg-gradient-to-r",
      "bg-gradient-to-br"
    ],
    "patterns": [
      "^rounded-(?:sm|md|lg|xl|2xl|3xl|full)",
      "^shadow-(?:lg|xl|2xl)",
      "^bg-gradient"
    ],
    "reasons": {
      "rounded-lg": "Pixel art style requires sharp corners (rounded-none)",
      "rounded-full": "Pixel art style requires sharp corners (rounded-none)",
      "shadow-lg": "Pixel art style uses hard-edge pixel shadows",
      "bg-gradient-to-r": "Pixel art style uses solid 8-bit colors, not gradients"
    }
  },
  "required": {
    "button": [
      "border-2",
      "border-black",
      "rounded-none",
      "font-bold",
      "uppercase",
      "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
      "hover:translate-x-[4px]",
      "hover:translate-y-[4px]",
      "hover:shadow-none",
      "active:translate-x-[4px]",
      "active:translate-y-[4px]",
      "transition-all",
      "duration-150"
    ],
    "card": [
      "bg-[#e0d8b0]",
      "border-4",
      "border-black",
      "rounded-none",
      "shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]"
    ],
    "input": [
      "bg-[#e0d8b0]",
      "border-2",
      "border-black",
      "rounded-none",
      "text-black",
      "focus:outline-none",
      "focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
      "transition-shadow"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Pixel Art 全局样式 */

:root {
  --pixel-dark: #1a1c2c;
  --pixel-light: #f4f4f4;
  --pixel-red: #ff004d;
  --pixel-green: #00e436;
  --pixel-blue: #29adff;
  --pixel-yellow: #ffec27;
  --pixel-orange: #ffa300;
  --pixel-pink: #ff77a8;
  --pixel-purple: #7e2553;
}

/* 像素化渲染 */
.pixel-render {
  image-rendering: pixelated;
  image-rendering: crisp-edges;
}

/* 像素字体（需要引入 Press Start 2P 字体） */
@import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');

.pixel-font {
  font-family: 'Press Start 2P', monospace;
}

/* 像素边框 */
.pixel-border {
  border: 4px solid var(--pixel-dark);
  border-radius: 0;
}

/* 像素阴影 */
.pixel-shadow {
  box-shadow: 4px 4px 0 var(--pixel-dark);
}

/* 像素按钮效果 */
.pixel-button {
  border: 4px solid var(--pixel-dark);
  border-radius: 0;
  box-shadow: 4px 4px 0 var(--pixel-dark);
  transition: all 0.1s ease;
}

.pixel-button:hover {
  transform: translate(2px, 2px);
  box-shadow: 2px 2px 0 var(--pixel-dark);
}

.pixel-button:active {
  transform: translate(4px, 4px);
  box-shadow: none;
}

/* 像素闪烁动画 */
@keyframes pixel-blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

.pixel-blink {
  animation: pixel-blink 1s step-end infinite;
}
.pixel-art-card {
  position: relative;
  overflow: hidden;
}

.pixel-art-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(26, 28, 44, 0.05), transparent);
  pointer-events: none;
}

.pixel-art-card:hover::before {
  opacity: 1;
}

.pixel-art-gradient {
  background: linear-gradient(135deg, #1a1c2c, #ff004d);
}

.pixel-art-gradient-text {
  background: linear-gradient(135deg, #1a1c2c, #ff004d);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.pixel-art-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(26, 28, 44, 0.08);
}

.pixel-art-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.pixel-art-animate-in {
  animation: pixel-art-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 65,
  "contrast": {
    "score": 58,
    "ratio": 7.3,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#1a1c2c",
        "bg": "#f4f4f4",
        "ratio": 15.32,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#5f574f",
        "bg": "#f4f4f4",
        "ratio": 6.44,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#8b8680",
        "bg": "#f4f4f4",
        "ratio": 3.28,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#1a1c2c",
        "bg": "#ffffff",
        "ratio": 16.85,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#5f574f",
        "bg": "#ffffff",
        "ratio": 7.09,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#ff004d",
        "ratio": 3.92,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#1a1c2c",
        "bg": "#ff004d",
        "ratio": 4.3,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#5f574f",
        "bg": "#ff004d",
        "ratio": 1.81,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#1a1c2c",
        "bg": "#00e436",
        "ratio": 9.75,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 2"
      },
      {
        "fg": "#5f574f",
        "bg": "#00e436",
        "ratio": 4.1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#1a1c2c",
        "bg": "#29adff",
        "ratio": 6.83,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#5f574f",
        "bg": "#29adff",
        "ratio": 2.87,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#1a1c2c",
        "bg": "#ffec27",
        "ratio": 13.86,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 4"
      },
      {
        "fg": "#5f574f",
        "bg": "#ffec27",
        "ratio": 5.83,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 82,
    "fontSize": "text-base",
    "fontWeight": "font-bold uppercase tracking-wider text-[#1a1c2c]",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
