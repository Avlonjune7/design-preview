# Pixel Anime（像素动漫风）

- **Slug**: `pixel-anime`
- **类型**: visual · **分类**: retro
- **关键词**: 像素动漫、8-bit、复古游戏、Q版、像素、怀旧
- **在线 Demo**: https://www.stylekit.top/zh/styles/pixel-anime

## 定位与设计哲学

将经典JRPG游戏UI与像素动漫美学融合，以RPG对话框、状态条、像素边框和NES色板打造怀旧8-bit游戏界面风格。

> Merging classic JRPG game UI with pixel anime aesthetics, featuring RPG dialogue boxes, status bars, pixel borders, and NES color palette for a nostalgic 8-bit game interface style.

Pixel Anime merges classic JRPG game UI with pixel-art anime aesthetics. Every element feels like it belongs in a 16-bit RPG menu screen.

Core principles:
- RPG Dialogue Boxes: Window frames with chunky borders and corner block decorations, referencing Final Fantasy and Dragon Quest menu systems
- Health/Status Bars: HP, MP, and EXP progress bars with pixel-precise flat fills and bordered containers
- Pixel Borders: All borders are 2px+ solid with hard edges, using image-rendering: pixelated where applicable
- NES/SNES Palette: Limited color palette of bold primary colors (blue, red, gold, green) on deep purple backgrounds
- Step-based Interactions: Hover states use translate-x/y in pixel-aligned steps, not smooth transforms
- Blinking Cursor: Selection arrows and continue prompts use blinking pixel arrows

## 官方设计系统完整规范（aiRules）

你是一位专精于 Pixel Anime（像素动漫风）风格的前端开发专家。所有生成的代码都必须严格遵守以下规范：

## 绝对禁止

- Never use smooth gradients (linear-gradient, radial-gradient)
- Never use rounded corners (rounded-lg/xl/full)
- Never use blur effects (blur, backdrop-blur)
- Never use serif fonts
- Never use `ease-in-out` or `ease` curves — only `ease-linear` or `transition-none` (pixel animations are abrupt, not organic)
- Never use blurred glow shadows for the Blocky Aura effect — zero blur is mandatory for 8-bit authenticity
- Never trigger Corner Blink animation outside of `group-hover` state — idle blinking on load creates visual noise

## 必须遵守

- Use RPG dialogue box frames with 4px borders and corner block decorations
- Include HP/MP/EXP status bar UI elements with flat fills
- Apply hard offset shadows (4px_4px_0px) for pixel depth
- Use monospace font exclusively for all text
- Keep interactions step-based (translate-x/y in 2px increments)
- Use NES-palette colors: blue #4a90d9, red #ff6b6b, gold #ffd93d, green #50c878
- Add pixel corner block decorations on major containers
- Framerate Drop: use `duration-75 ease-linear` for all transitions to simulate 15fps GBA/NDS-era animation cadence
- Blocky Aura: hover glow must be hard-edge multi-directional colored shadows with zero blur: `hover:shadow-[4px_4px_0_#ffd93d,-2px_-2px_0_#ffd93d]`
- Anime Action: button active state applies squash-and-stretch `active:scale-x-110 active:scale-y-90` — classic Japanese animation physics on press
- Corner Blink: card corner pixel squares use `group-hover:animate-pulse` to simulate game UI idle standby animation; never animate in non-hover state

## 必须遵循

- 深紫色背景：bg-[#2d1b69] 作为主色，bg-[#1a1040] 作为辅色
- RPG 对话框边框使用 2-4px 边框，并配角块装饰
- HP/MP/EXP 状态条 UI 元素使用纯色平涂
- 硬边偏移像素阴影：shadow-[4px_4px_0px_#1a1040]
- 等宽字体：所有文字都使用 font-mono
- 加粗 2px 边框：border-2 border-[#1a1040]
- 只用纯色，禁止渐变
- 阶梯式 hover：hover:translate-x-[2px] hover:translate-y-[2px]
- 线性缓动：ease-linear，duration-75

## 配色方案（NES 风格）

主色：
- 像素蓝：#4a90d9
- 深紫色：#2d1b69
- 深邃黑：#1a1040
- 像素红：#ff6b6b
- 像素金：#ffd93d
- 像素绿：#50c878
- 浅色文字：#e0e0ff

## 独特元素

- 带角块装饰的 RPG 对话框边框
- HP/MP/EXP 状态条进度指示器
- 像素网格背景图案（8px 网格）
- 闪烁的像素箭头光标/继续提示
- 阶梯式像素对齐的 hover 位移

## 动效与交互规则

- 掉帧感（Framerate Drop）：所有过渡都必须使用 `duration-75 ease-linear`，模拟 15fps 的 GBA/NDS 时代动画节奏。禁止使用 `ease-in-out` 或平滑贝塞尔曲线——像素动画就该是突兀的状态切换。
- 方块光晕（Blocky Aura）：hover 发光必须使用零模糊的多方向硬边彩色阴影：`hover:shadow-[4px_4px_0_#ffd93d,-2px_-2px_0_#ffd93d]`。禁止使用 `blur()` 或 `drop-shadow()`。
- 动漫式演出（Anime Action）：按钮 active 状态使用挤压拉伸：`active:scale-x-110 active:scale-y-90`——这是按下瞬间的日式动画物理效果，不是简单的位移下沉。
- 边角闪烁（Corner Blink）：卡片边角像素方块必须使用 `group-hover:animate-pulse` 来模拟游戏 UI 的待机动画。禁止在非 hover 状态下播放动画——只有玩家光标停留在卡片上时才闪烁。

## 必须遵循（Do）

- Use RPG dialogue box frames with 4px borders and corner block decorations
- Include HP/MP/EXP status bar UI elements with flat fills
- Apply hard offset shadows (4px_4px_0px) for pixel depth
- Use monospace font exclusively for all text
- Keep interactions step-based (translate-x/y in 2px increments)
- Use NES-palette colors: blue #4a90d9, red #ff6b6b, gold #ffd93d, green #50c878
- Add pixel corner block decorations on major containers
- Framerate Drop: use `duration-75 ease-linear` for all transitions to simulate 15fps GBA/NDS-era animation cadence
- Blocky Aura: hover glow must be hard-edge multi-directional colored shadows with zero blur: `hover:shadow-[4px_4px_0_#ffd93d,-2px_-2px_0_#ffd93d]`
- Anime Action: button active state applies squash-and-stretch `active:scale-x-110 active:scale-y-90` — classic Japanese animation physics on press
- Corner Blink: card corner pixel squares use `group-hover:animate-pulse` to simulate game UI idle standby animation; never animate in non-hover state

## 绝对禁止（Don't）

- Never use smooth gradients (linear-gradient, radial-gradient)
- Never use rounded corners (rounded-lg/xl/full)
- Never use blur effects (blur, backdrop-blur)
- Never use serif fonts
- Never use `ease-in-out` or `ease` curves — only `ease-linear` or `transition-none` (pixel animations are abrupt, not organic)
- Never use blurred glow shadows for the Blocky Aura effect — zero blur is mandatory for 8-bit authenticity
- Never trigger Corner Blink animation outside of `group-hover` state — idle blinking on load creates visual noise

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#1a1040]",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[2px_2px_0px_#1a1040]",
    "md": "shadow-[4px_4px_0px_#1a1040]",
    "lg": "shadow-[6px_6px_0px_#1a1040]",
    "none": "shadow-none",
    "hover": "hover:shadow-[6px_6px_0px_#1a1040]",
    "focus": "focus:shadow-[2px_2px_0px_#4a90d9]",
    "colored": {
      "blue": "shadow-[4px_4px_0px_#4a90d9]",
      "red": "shadow-[4px_4px_0px_#ff6b6b]",
      "gold": "shadow-[4px_4px_0px_#ffd93d]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-150 ease-linear",
    "active": "active:translate-x-[4px] active:translate-y-[4px] active:shadow-none",
    "hoverTranslate": "hover:translate-x-[2px] hover:translate-y-[2px]"
  },
  "typography": {
    "heading": "font-mono font-bold uppercase tracking-wider",
    "body": "font-mono text-[#e0e0ff]/80",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-7xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-lg md:text-xl",
      "body": "text-xs md:text-sm",
      "small": "text-[10px] md:text-xs"
    }
  },
  "spacing": {
    "section": "py-12 md:py-20 lg:py-28",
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
      "primary": "bg-[#2d1b69]",
      "secondary": "bg-[#1a1040]",
      "accent": [
        "bg-[#4a90d9]",
        "bg-[#ff6b6b]",
        "bg-[#ffd93d]",
        "bg-[#50c878]"
      ]
    },
    "text": {
      "primary": "text-[#e0e0ff]",
      "secondary": "text-[#ffd93d]",
      "muted": "text-[#e0e0ff]/50"
    },
    "button": {
      "primary": "bg-[#4a90d9] text-white shadow-[4px_4px_0px_#1a1040]",
      "secondary": "bg-[#ff6b6b] text-white shadow-[4px_4px_0px_#1a1040]",
      "danger": "bg-[#ff6b6b] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-full",
      "bg-gradient-to-r",
      "bg-gradient-to-b",
      "bg-gradient-to-br",
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "backdrop-blur",
      "backdrop-blur-sm",
      "backdrop-blur-md",
      "font-serif"
    ],
    "patterns": [
      "^rounded-(?:lg|xl|2xl|full)$",
      "^bg-gradient-",
      "^shadow-(?:sm|md|lg|xl)$",
      "^backdrop-blur",
      "^font-serif$"
    ],
    "reasons": {
      "rounded-lg": "Pixel Anime uses sharp corners only -- pixels cannot be round",
      "bg-gradient-to-r": "Pixel Anime uses flat solid colors, no smooth gradients allowed",
      "shadow-md": "Pixel Anime uses hard offset pixel shadows only, never soft shadows",
      "backdrop-blur": "Pixel Anime avoids all blur effects to maintain crisp pixel aesthetic"
    }
  },
  "required": {
    "button": [
      "font-mono",
      "font-bold",
      "uppercase",
      "border-2",
      "border-[#1a1040]",
      "shadow-[4px_4px_0px_#1a1040]",
      "transition-all",
      "duration-150",
      "ease-linear"
    ],
    "card": [
      "bg-[#1a1040]",
      "border-2",
      "border-[#4a90d9]",
      "shadow-[4px_4px_0px_#1a1040]"
    ],
    "input": [
      "bg-[#1a1040]",
      "border-2",
      "border-[#4a90d9]",
      "font-mono",
      "focus:outline-none",
      "focus:border-[#ffd93d]",
      "focus:shadow-[2px_2px_0px_#4a90d9]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Pixel Anime Global Styles */

:root {
  --pa-blue: #4a90d9;
  --pa-dark: #2d1b69;
  --pa-deep: #1a1040;
  --pa-red: #ff6b6b;
  --pa-gold: #ffd93d;
  --pa-green: #50c878;
  --pa-text: #e0e0ff;
}

/* RPG dialogue box frame with corner blocks */
.pa-dialog-frame {
  position: relative;
  border: 2px solid var(--pa-blue);
  background: var(--pa-deep);
}
.pa-dialog-frame::before,
.pa-dialog-frame::after {
  content: "";
  position: absolute;
  width: 8px;
  height: 8px;
  background: var(--pa-blue);
}
.pa-dialog-frame::before { top: -4px; left: -4px; }
.pa-dialog-frame::after { top: -4px; right: -4px; }

/* Pixel grid overlay */
.pa-pixel-grid::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(26, 16, 64, 0.12) 1px, transparent 1px),
    linear-gradient(90deg, rgba(26, 16, 64, 0.12) 1px, transparent 1px);
  background-size: 8px 8px;
  pointer-events: none;
  image-rendering: pixelated;
}

/* HP/MP/EXP status bar */
.pa-status-bar {
  height: 8px;
  border: 2px solid var(--pa-deep);
  background: var(--pa-deep);
}
.pa-status-bar-fill {
  height: 100%;
  image-rendering: pixelated;
}

/* Pixel hard shadow */
.pa-shadow {
  box-shadow: 4px 4px 0px var(--pa-deep);
}

/* Blinking cursor animation */
@keyframes pa-blink {
  0%, 50% { opacity: 1; }
  51%, 100% { opacity: 0; }
}
.pa-blink {
  animation: pa-blink 1s infinite;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 51,
  "contrast": {
    "score": 42,
    "ratio": 5.48,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#e0e0ff",
        "bg": "#2d1b69",
        "ratio": 11.05,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#ffd93d",
        "bg": "#2d1b69",
        "ratio": 10.35,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#e0e0ff",
        "bg": "#2d1b69",
        "ratio": 11.05,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#e0e0ff",
        "bg": "#1a1040",
        "ratio": 13.65,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#ffd93d",
        "bg": "#1a1040",
        "ratio": 12.79,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#4a90d9",
        "ratio": 3.34,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#e0e0ff",
        "bg": "#4a90d9",
        "ratio": 2.59,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#ffd93d",
        "bg": "#4a90d9",
        "ratio": 2.43,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#e0e0ff",
        "bg": "#ff6b6b",
        "ratio": 2.15,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#ffd93d",
        "bg": "#ff6b6b",
        "ratio": 2.01,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#e0e0ff",
        "bg": "#ffd93d",
        "ratio": 1.07,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#ffd93d",
        "bg": "#ffd93d",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#e0e0ff",
        "bg": "#50c878",
        "ratio": 1.65,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#ffd93d",
        "bg": "#50c878",
        "ratio": 1.54,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 72,
    "fontSize": "text-xs md:text-sm",
    "fontWeight": "font-mono font-bold uppercase tracking-wider",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
