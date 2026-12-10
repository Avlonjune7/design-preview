# Cyber Anime（赛博动漫风）

- **Slug**: `cyber-anime`
- **类型**: visual · **分类**: expressive
- **关键词**: 赛博动漫、科幻UI、全息、霓虹、动漫、未来
- **在线 Demo**: https://www.stylekit.top/zh/styles/cyber-anime

## 定位与设计哲学

融合赛博朋克科幻UI与动漫美学，以HUD抬头显示、全息投影面板、机甲边框和多层霓虹光效，打造未来感十足的动漫界面风格。

> Fusing cyberpunk sci-fi UI with anime aesthetics, featuring HUD overlays, holographic projection panels, mecha-frame borders, and multi-layer neon glow effects for a futuristic anime interface style.

Cyber Anime fuses cyberpunk HUD interfaces with anime's expressive power. Every panel is a data terminal, every border a mecha frame.

Core principles:
- HUD Overlay: Corner frame decorations, targeting brackets, and data readout overlays create the feel of piloting a mecha cockpit
- Holographic Panels: Vertical scan line textures layered over glassmorphic surfaces simulate flickering holographic displays
- Mecha Borders: Angled clip-path corners on panels reference mechanical armor plating and cockpit instrument frames
- Multi-layer Neon: Purple, cyan, and pink neon glows stack in multiple layers for depth - never a single flat glow
- Neural Data Streams: Monospace text readouts, status indicators, and data visualization patterns fill negative space
- Hexagonal Grid: The background grid uses hexagons, not squares, referencing sci-fi energy field patterns

## 官方设计系统完整规范（aiRules）

你是一位专精于 Cyber Anime（赛博动漫风）风格的前端开发专家。所有生成的代码都必须严格遵守以下规范：

## 绝对禁止

- Never use soft pastel colors or natural organic tones
- Never use serif fonts - only geometric sans-serif or monospace
- Never use rounded-full - all shapes must be angular/geometric
- Never use light or white backgrounds as primary surfaces
- Never use bouncy spring animations or playful elastic motion
- Never use slow cinematic transitions over 400ms for controls

## 必须遵守

- Use HUD corner frame decorations on major containers (angled bracket corners)
- Layer vertical scan line overlays on holographic panels
- Apply multi-layer neon glow (2-3 shadow layers with decreasing opacity)
- Use mecha-style angled corners via clip-path on panel borders
- Include terminal/data readout style text with monospace font
- Use hexagonal grid background pattern instead of square grid
- Keep all backgrounds dark (#0f0f1a) with semi-transparent overlays
- Use cockpit-like micro interactions: fast hover lift, active press, and glow amplification within 180-280ms

## 必须遵循

- 深色背景：bg-[#0f0f1a] 作为主要表面
- 主紫色：#7c3aed 用于关键元素，并配多层发光
- 青绿强调色：#06d6a0 用于高亮、边框和 HUD 框架
- 亮粉强调色：#ff006e 用于警示和强调
- 在主要容器上添加 HUD 角框装饰
- 在全息面板上叠加纵向扫描线
- 卡片和面板边角使用 clip-path 实现机甲风斜切角
- 数据读数使用等宽字体的终端风格文字
- 使用六边形网格背景图案，而非方形网格
- 多层霓虹发光：shadow-[0_0_Xpx_rgba(...),0_0_Ypx_rgba(...)]

## 动效与交互规则

- 动效要有座舱操控的手感：快速精准，通常 160-280ms，配 ease-out
- Hover 状态应通过轻微上浮（1-2px）、更强的霓虹发光和更亮的边角括号线来放大 HUD 反馈
- Active 状态要有实体按压感：短促下压（1-2px 或缩放到 0.97-0.99），并压缩发光
- 使用由 hover/focus 触发的方向性全息扫光或扫描脉冲；保持短促且与状态绑定
- 避免弹性回弹动效、长时间电影式淡入淡出，或任何会降低数据可读性的装饰性动画

## 配色方案

主色：
- 深紫色：#7c3aed
- 深色背景：#0f0f1a
- 青绿色：#06d6a0
- 亮粉色：#ff006e
- 天蓝色：#38bdf8
- 浅色文字：#e0e0ff

## 独特元素

- HUD 角框装饰（括号式边角）
- 全息纵向扫描线纹理叠加
- 机甲风斜切角 clip-path 面板边框
- 神经网络数据可视化图案
- 终端风格的数据读数文字块

## 必须遵循（Do）

- Use HUD corner frame decorations on major containers (angled bracket corners)
- Layer vertical scan line overlays on holographic panels
- Apply multi-layer neon glow (2-3 shadow layers with decreasing opacity)
- Use mecha-style angled corners via clip-path on panel borders
- Include terminal/data readout style text with monospace font
- Use hexagonal grid background pattern instead of square grid
- Keep all backgrounds dark (#0f0f1a) with semi-transparent overlays
- Use cockpit-like micro interactions: fast hover lift, active press, and glow amplification within 180-280ms

## 绝对禁止（Don't）

- Never use soft pastel colors or natural organic tones
- Never use serif fonts - only geometric sans-serif or monospace
- Never use rounded-full - all shapes must be angular/geometric
- Never use light or white backgrounds as primary surfaces
- Never use bouncy spring animations or playful elastic motion
- Never use slow cinematic transitions over 400ms for controls

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#7c3aed]/30",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_0_10px_rgba(124,58,237,0.3)]",
    "md": "shadow-[0_0_15px_rgba(124,58,237,0.4)]",
    "lg": "shadow-[0_0_25px_rgba(124,58,237,0.5)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_0_30px_rgba(124,58,237,0.6)]",
    "focus": "focus:shadow-[0_0_15px_rgba(6,214,160,0.3)]",
    "colored": {
      "purple": "shadow-[0_0_20px_rgba(124,58,237,0.4)]",
      "cyan": "shadow-[0_0_20px_rgba(6,214,160,0.4)]",
      "pink": "shadow-[0_0_20px_rgba(255,0,110,0.4)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-out",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-[1.02]"
  },
  "typography": {
    "heading": "font-sans font-bold uppercase tracking-widest",
    "body": "font-sans text-[#e0e0ff]/80",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-5xl md:text-7xl lg:text-9xl",
      "h1": "text-4xl md:text-6xl",
      "h2": "text-2xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-16 md:py-24 lg:py-32",
    "container": "px-4 md:px-8 lg:px-12",
    "card": "p-4 md:p-6",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#0f0f1a]",
      "secondary": "bg-[#0f0f1a]/90",
      "accent": [
        "bg-[#7c3aed]",
        "bg-[#06d6a0]",
        "bg-[#ff006e]",
        "bg-[#38bdf8]"
      ]
    },
    "text": {
      "primary": "text-[#e0e0ff]",
      "secondary": "text-[#06d6a0]",
      "muted": "text-[#e0e0ff]/50"
    },
    "button": {
      "primary": "bg-[#7c3aed] text-white shadow-[0_0_15px_rgba(124,58,237,0.5)]",
      "secondary": "bg-transparent text-[#06d6a0] border-[#06d6a0]",
      "danger": "bg-[#ff006e] text-white shadow-[0_0_15px_rgba(255,0,110,0.5)]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-full",
      "bg-white",
      "bg-[#fafaf8]",
      "bg-[#fffbf0]",
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "font-serif",
      "text-[#1a1a1a]",
      "border-2"
    ],
    "patterns": [
      "^rounded-full$",
      "^bg-white$",
      "^bg-\\[#f(?:a|b|c|d|e|[1-9a-f][1-9a-f])",
      "^shadow-(?:sm|md|lg|xl)$",
      "^font-serif$"
    ],
    "reasons": {
      "rounded-full": "Cyber Anime uses sharp geometric shapes with angled mecha corners, not circles",
      "bg-white": "Cyber Anime uses dark backgrounds only, light surfaces break the HUD illusion",
      "shadow-sm": "Cyber Anime uses neon glow shadows only, not soft elevation shadows",
      "font-serif": "Cyber Anime uses geometric sans-serif or monospace fonts for HUD readout feel"
    }
  },
  "required": {
    "button": [
      "font-bold",
      "uppercase",
      "tracking-widest",
      "border",
      "border-[#06d6a0]/50",
      "transition-all",
      "duration-300",
      "ease-out"
    ],
    "card": [
      "bg-[#0f0f1a]/90",
      "border",
      "border-[#7c3aed]/30",
      "backdrop-blur-sm"
    ],
    "input": [
      "bg-[#0f0f1a]/80",
      "border",
      "border-[#7c3aed]/30",
      "text-[#e0e0ff]",
      "font-mono",
      "focus:outline-none",
      "focus:border-[#06d6a0]",
      "focus:shadow-[0_0_15px_rgba(6,214,160,0.3),0_0_30px_rgba(6,214,160,0.1)]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Cyber Anime Global Styles */

:root {
  --ca-purple: #7c3aed;
  --ca-dark: #0f0f1a;
  --ca-cyan: #06d6a0;
  --ca-pink: #ff006e;
  --ca-blue: #38bdf8;
  --ca-text: #e0e0ff;
}

/* Multi-layer neon glow */
.ca-glow {
  box-shadow: 0 0 10px rgba(124, 58, 237, 0.3),
              0 0 20px rgba(124, 58, 237, 0.15),
              0 0 40px rgba(124, 58, 237, 0.05);
}

/* Vertical scan line overlay */
.ca-scanlines::after {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    90deg,
    transparent,
    transparent 2px,
    rgba(255, 255, 255, 0.02) 2px,
    rgba(255, 255, 255, 0.02) 3px
  );
  pointer-events: none;
}

/* Holographic shimmer */
.ca-holo {
  background: linear-gradient(
    135deg,
    rgba(124, 58, 237, 0.1),
    rgba(6, 214, 160, 0.1),
    rgba(56, 189, 248, 0.1)
  );
}

/* Hexagonal grid background */
.ca-hex-grid {
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='52'%3E%3Cpath d='M30 0 L60 15 L60 37 L30 52 L0 37 L0 15 Z' fill='none' stroke='%237c3aed' stroke-width='0.4' opacity='0.08'/%3E%3C/svg%3E");
}

/* HUD corner frame */
.ca-hud-frame {
  position: relative;
}
.ca-hud-frame::before,
.ca-hud-frame::after {
  content: "";
  position: absolute;
  width: 16px;
  height: 16px;
  border-color: rgba(6, 214, 160, 0.5);
}
.ca-hud-frame::before {
  top: 0; left: 0;
  border-left: 2px solid;
  border-top: 2px solid;
}
.ca-hud-frame::after {
  bottom: 0; right: 0;
  border-right: 2px solid;
  border-bottom: 2px solid;
}

/* Mecha angled corners */
.ca-mecha-clip {
  clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px));
}

.cyber-anime-filter { filter: brightness(1.05) contrast(1.02); }

.cyber-anime-hover-lift { transition: transform 0.3s ease; }

.cyber-anime-hover-lift:hover { transform: translateY(-2px); }

.cyber-anime-focus { outline: 2px solid var(--cyber-anime-primary, currentColor); outline-offset: 2px; }

/* Additional techniques */
@keyframes cyber-anime-shimmer { from { background-position: -200% 0; } to { background-position: 200% 0; } }

.cyber-anime-glass { backdrop-filter: blur(8px) saturate(150%); -webkit-backdrop-filter: blur(8px) saturate(150%); }
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 61,
  "contrast": {
    "score": 48,
    "ratio": 6.27,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#e0e0ff",
        "bg": "#0f0f1a",
        "ratio": 14.75,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#06d6a0",
        "bg": "#0f0f1a",
        "ratio": 10.09,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#e0e0ff",
        "bg": "#0f0f1a",
        "ratio": 14.75,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#e0e0ff",
        "bg": "#0f0f1a",
        "ratio": 14.75,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#06d6a0",
        "bg": "#0f0f1a",
        "ratio": 10.09,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#7c3aed",
        "ratio": 5.7,
        "aa": true,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#e0e0ff",
        "bg": "#7c3aed",
        "ratio": 4.42,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#06d6a0",
        "bg": "#7c3aed",
        "ratio": 3.02,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#e0e0ff",
        "bg": "#06d6a0",
        "ratio": 1.46,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#06d6a0",
        "bg": "#06d6a0",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#e0e0ff",
        "bg": "#ff006e",
        "ratio": 2.97,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#06d6a0",
        "bg": "#ff006e",
        "ratio": 2.03,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#e0e0ff",
        "bg": "#38bdf8",
        "ratio": 1.66,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#06d6a0",
        "bg": "#38bdf8",
        "ratio": 1.14,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 90,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-sans font-bold uppercase tracking-widest",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
