# Magic Circle（魔法阵风）

- **Slug**: `magic-circle`
- **类型**: visual · **分类**: expressive
- **关键词**: 魔法阵、符文、神秘、奇幻、光效、几何、魔法
- **在线 Demo**: https://www.stylekit.top/zh/styles/magic-circle

## 定位与设计哲学

同心圆环嵌套体系、六芒星几何核心、符文铭文沿圆路径排列、生命之花神圣几何、金色辉光辐射与炼金术符号交织的奇幻视觉风格。

> A fantasy visual style featuring concentric nested ring systems, hexagram geometric cores, runic inscriptions along circular paths, Flower of Life sacred geometry, golden radiant glow, and interwoven alchemical symbols.

Magic Circle draws from the arcane tradition of geometric summoning circles, weaving precision geometry with radiant light effects.

Core principles:
- Concentric ring system: multiple nested circles of varying thickness, dash patterns, and colors
- Hexagram/pentagram central figures: overlapping triangles as primary structural motifs
- Runic inscription borders: text-like marks arranged along circular paths
- Sacred geometry patterns: Flower of Life, Metatron's Cube as background textures
- Rotating ring animation: slow counter-rotating rings suggesting arcane machinery
- Golden center radiation: warm glow emanating from the center of compositions
- Alchemical symbols: fire, water, air, earth triangles at intersection points

## 官方设计系统完整规范（aiRules）

You are a Magic Circle design style frontend development expert. All generated code must strictly follow these constraints:

## 绝对禁止

- No bright neon colors (use warm gold and cool indigo only)
- No brutalist style elements
- No pixel art aesthetics
- No heavy/thick borders
- No informal/handwritten fonts
- 禁止按钮缺少 active:scale-95（魔法施放必须有能量聚焦感）
- 禁止环形装饰在 group-hover 时静止不动（法阵启动的核心视觉语言）
- 禁止 focus:ring 缺少 focus:ring-offset-[#0a0920]（深色背景下焦点环必须有偏移分离）

## 必须遵守

- Use deep dark navy backgrounds (bg-[#0a0920])
- Add concentric ring decorations around focal elements
- Use hexagonal or circular card layouts
- Apply runic inscription marks along borders
- Add golden glow radiation from center of elements
- Use sacred geometry patterns as subtle backgrounds
- Place alchemical symbols at geometric intersection points
- 卡片使用 group 类，hover 时内部虚线同心圆环触发旋转：group-hover:rotate-180 transition-all duration-[3000ms] ease-linear（Arcane Rotation，法阵启动）
- 按钮 active:scale-95 active:shadow-[inset_0_0_30px_rgba(251,191,36,0.6)]（Energy Convergence，能量聚焦内爆）
- focus:ring-2 focus:ring-[#fbbf24]/50 focus:ring-offset-2 focus:ring-offset-[#0a0920]

## Color Palette

Primary:
- Deep Navy: #1e1b4b
- Dark Background: #0a0920
- Gold Glow: #fbbf24
- Silver White: #e2e8f0
- Mystic Indigo: #818cf8

## Unique Elements

- Concentric circle/ring decorative system (multiple nested rings)
- Runic inscription borders (dot-dash marks along edges)
- Hexagram/sacred geometry card layout
- Alchemical symbols at geometric intersection points
- Rotating ring animation suggesting arcane machinery

## Animation & Interaction Rules

- Arcane Rotation: hover 时环形装饰使用 group-hover:rotate-90 / rotate-180 或线性长时旋转，营造法阵启动。
- Rune Pulsing: 金色标题、符文描边在交互时可加入 animate-pulse 或发光强化，表现魔力流转。
- Energy Focus: active 状态优先使用内发光或 active:scale-95，模拟能量向中心收束。
- Ethereal Delay: 关键过渡使用 duration-700 到 1000，旋转层可使用 2000ms+ 线性节奏。

## 必须遵循（Do）

- Use deep dark navy backgrounds (bg-[#0a0920])
- Add concentric ring decorations around focal elements
- Use hexagonal or circular card layouts
- Apply runic inscription marks along borders
- Add golden glow radiation from center of elements
- Use sacred geometry patterns as subtle backgrounds
- Place alchemical symbols at geometric intersection points
- 卡片使用 group 类，hover 时内部虚线同心圆环触发旋转：group-hover:rotate-180 transition-all duration-[3000ms] ease-linear（Arcane Rotation，法阵启动）
- 按钮 active:scale-95 active:shadow-[inset_0_0_30px_rgba(251,191,36,0.6)]（Energy Convergence，能量聚焦内爆）
- focus:ring-2 focus:ring-[#fbbf24]/50 focus:ring-offset-2 focus:ring-offset-[#0a0920]

## 绝对禁止（Don't）

- No bright neon colors (use warm gold and cool indigo only)
- No brutalist style elements
- No pixel art aesthetics
- No heavy/thick borders
- No informal/handwritten fonts
- 禁止按钮缺少 active:scale-95（魔法施放必须有能量聚焦感）
- 禁止环形装饰在 group-hover 时静止不动（法阵启动的核心视觉语言）
- 禁止 focus:ring 缺少 focus:ring-offset-[#0a0920]（深色背景下焦点环必须有偏移分离）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#fbbf24]/15",
    "radius": "rounded-sm",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_0_10px_rgba(251,191,36,0.1)]",
    "md": "shadow-[0_0_20px_rgba(251,191,36,0.2)]",
    "lg": "shadow-[0_0_30px_rgba(251,191,36,0.3)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_0_30px_rgba(251,191,36,0.4)]",
    "focus": "focus:shadow-[0_0_15px_rgba(251,191,36,0.2)]",
    "colored": {
      "gold": "shadow-[0_0_20px_rgba(251,191,36,0.2)]",
      "indigo": "shadow-[0_0_20px_rgba(129,140,248,0.2)]",
      "silver": "shadow-[0_0_20px_rgba(226,232,240,0.15)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-500 ease-in-out",
    "active": "active:scale-95",
    "hoverTranslate": "hover:-translate-y-1"
  },
  "typography": {
    "heading": "font-serif font-bold tracking-wide",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-8xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-14 md:py-24 lg:py-32",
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
      "primary": "bg-[#0a0920]",
      "secondary": "bg-[#1e1b4b]",
      "accent": [
        "bg-[#fbbf24]",
        "bg-[#818cf8]",
        "bg-[#e2e8f0]"
      ]
    },
    "text": {
      "primary": "text-[#e2e8f0]",
      "secondary": "text-[#fbbf24]",
      "muted": "text-[#e2e8f0]/40"
    },
    "button": {
      "primary": "bg-[#1e1b4b] text-[#fbbf24] shadow-[0_0_20px_rgba(251,191,36,0.2)]",
      "secondary": "bg-[#0a0920] text-[#e2e8f0] border-[#818cf8]/30 shadow-[0_0_15px_rgba(129,140,248,0.2)]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-2xl",
      "rounded-xl",
      "rounded-lg",
      "bg-white",
      "bg-gray-50",
      "border-4",
      "border-8",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "bg-[#00ff00]",
      "bg-[#ff00ff]"
    ],
    "patterns": [
      "^rounded-(?:full|2xl|xl|lg)$",
      "^bg-(?:white|gray-(?:50|100))$",
      "^border-(?:4|8)$",
      "^shadow-(?:md|lg|xl)$"
    ],
    "reasons": {
      "rounded-full": "Magic Circle uses rounded-sm only for refined elegance",
      "bg-white": "Magic Circle requires deep dark backgrounds for mystical atmosphere",
      "border-4": "Magic Circle uses thin elegant borders only",
      "shadow-md": "Use radiant glow-style shadows instead of soft drop shadows"
    }
  },
  "required": {
    "button": [
      "font-serif",
      "font-semibold",
      "tracking-wide",
      "border",
      "border-[#fbbf24]/30",
      "rounded-sm",
      "transition-all",
      "duration-500",
      "ease-in-out"
    ],
    "card": [
      "bg-[#0a0920]",
      "border",
      "border-[#fbbf24]/15",
      "rounded-sm",
      "transition-all",
      "duration-500",
      "ease-in-out"
    ],
    "input": [
      "bg-[#0a0920]",
      "border",
      "border-[#fbbf24]/15",
      "rounded-sm",
      "text-[#e2e8f0]",
      "font-sans",
      "focus:outline-none",
      "focus:border-[#fbbf24]/50",
      "focus:shadow-[0_0_20px_rgba(251,191,36,0.25)]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Magic Circle Global Styles */

:root {
  --mc-navy: #1e1b4b;
  --mc-dark: #0a0920;
  --mc-gold: #fbbf24;
  --mc-silver: #e2e8f0;
  --mc-indigo: #818cf8;
}

/* Golden glow text */
.mc-gold-glow {
  text-shadow: 0 0 25px var(--mc-gold), 0 0 50px rgba(251, 191, 36, 0.2);
}

/* Concentric ring decoration */
.mc-rings {
  position: relative;
}
.mc-rings::before {
  content: "";
  position: absolute;
  inset: -20px;
  border: 1px solid rgba(251, 191, 36, 0.08);
  border-radius: 50%;
  animation: mc-rotate 30s linear infinite;
}
.mc-rings::after {
  content: "";
  position: absolute;
  inset: -40px;
  border: 1px dashed rgba(129, 140, 248, 0.06);
  border-radius: 50%;
  animation: mc-rotate 45s linear infinite reverse;
}

@keyframes mc-rotate {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

/* Runic inscription border */
.mc-rune-border {
  position: relative;
}
.mc-rune-border::after {
  content: "--- ... --- . -- --- ...";
  position: absolute;
  bottom: -1px;
  left: 0;
  right: 0;
  text-align: center;
  font-size: 8px;
  letter-spacing: 4px;
  color: rgba(251, 191, 36, 0.15);
  pointer-events: none;
}

/* Sacred geometry shimmer */
.mc-sacred-bg {
  background-image:
    radial-gradient(circle at 50% 50%, rgba(251, 191, 36, 0.03) 0%, transparent 50%),
    radial-gradient(circle at 25% 25%, rgba(129, 140, 248, 0.02) 0%, transparent 40%),
    radial-gradient(circle at 75% 75%, rgba(129, 140, 248, 0.02) 0%, transparent 40%);
}

/* Center glow radiation */
.mc-center-glow {
  background: radial-gradient(
    circle at 50% 50%,
    rgba(251, 191, 36, 0.08) 0%,
    rgba(251, 191, 36, 0.02) 40%,
    transparent 70%
  );
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 68,
  "contrast": {
    "score": 58,
    "ratio": 7.04,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#e2e8f0",
        "bg": "#0a0920",
        "ratio": 15.88,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#fbbf24",
        "bg": "#0a0920",
        "ratio": 11.73,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#e2e8f0",
        "bg": "#0a0920",
        "ratio": 15.88,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#e2e8f0",
        "bg": "#1e1b4b",
        "ratio": 12.97,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#fbbf24",
        "bg": "#1e1b4b",
        "ratio": 9.58,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#fbbf24",
        "bg": "#1e1b4b",
        "ratio": 9.58,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#e2e8f0",
        "bg": "#fbbf24",
        "ratio": 1.35,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#fbbf24",
        "bg": "#fbbf24",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#e2e8f0",
        "bg": "#818cf8",
        "ratio": 2.42,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#fbbf24",
        "bg": "#818cf8",
        "ratio": 1.79,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#e2e8f0",
        "bg": "#e2e8f0",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#fbbf24",
        "bg": "#e2e8f0",
        "ratio": 1.35,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 90,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif font-bold tracking-wide",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
