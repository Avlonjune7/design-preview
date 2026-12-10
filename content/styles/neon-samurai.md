# Neon Samurai（霓虹武士风）

- **Slug**: `neon-samurai`
- **类型**: visual · **分类**: expressive
- **关键词**: 霓虹武士、赛博武士、日本、霓虹、传统融合、动作
- **在线 Demo**: https://www.stylekit.top/zh/styles/neon-samurai

## 定位与设计哲学

日本传统武士美学与霓虹赛博朋克的碰撞融合，刀锋斜切线条、朱红的鸟居门框架、书法笔触与双色霓虹光效交织，浮世绘遇见霓虹灯的未来都市武道。

> A collision of traditional Japanese samurai aesthetics with neon cyberpunk, weaving katana slash lines, vermillion torii gate frames, calligraphy brushstrokes, and dual-color neon glow effects -- ukiyo-e meets neon lights in a futuristic urban bushido.

Neon Samurai fuses Japanese bushido aesthetics with cyberpunk neon luminance, forging a style of relentless tension and kinetic energy.

Core principles:
- Katana slash geometry: diagonal tapered strokes cut across layouts as decorative dividers
- Torii gate framing: section containers shaped like sacred gate structures
- Dual-color glow: stroke color differs from its glow halo (purple stroke, blue glow)
- Armor-plate panels: angular card shapes inspired by samurai yoroi plate segments
- Ink splatter accents: burst particles on hover and interaction states
- Calligraphy brush strokes: neon-lit brush-stroke underlines and dividers
- Smoke/mist overlays: atmospheric depth through translucent background wisps

## 官方设计系统完整规范（aiRules）

你是一位专精于 Neon Samurai（霓虹武士风）风格的前端开发专家。所有生成的代码都必须严格遵守以下规范：

## 绝对禁止

- No soft pastel colors or light backgrounds
- No rounded-full or large border radius
- No organic/irregular rounded shapes
- No serif fonts
- No standard drop shadows (use neon glow only)

## 必须遵守

- Use dark navy backgrounds (bg-[#080818])
- Add katana diagonal slash-stroke decorations
- Use torii gate shapes as section frames
- Apply dual-color glow (stroke != glow color)
- Use armor-plate angular card shapes
- Add ink splatter burst accents on hover
- Use calligraphy brush-stroke dividers with neon glow

## 必须遵循

- 深藏青背景：bg-[#080818] 或类似的近黑色
- 霓虹红主色：#dc2626，配发光效果
- 双色发光：描边色与发光色不同（例如紫色文字配蓝色光晕）
- 用刀锋斜切对角线作为装饰元素
- 用鸟居造型作为区块外框
- 卡片使用铠甲板式的多角 clip-path
- 输入框使用笔触式下划线（而非实心方框边框）
- hover 时触发墨溅爆裂点缀

## 配色方案

主色：
- 霓虹红：#dc2626
- 深藏青：#080818
- 电紫色：#a020f0
- 霓虹蓝：#38bdf8
- 金色：#fbbf24

## 独特元素

- 刀锋斜切装饰线（收窄的 SVG 路径）
- 鸟居造型边框（双梁顶部边框）
- 双色发光效果（描边色 != 发光色）
- 铠甲板式多角卡片 clip-path
- 书法笔触霓虹分隔线

## 动效与交互规则

- 居合斩（Katana Slash）：交互必须在 75ms 到 100ms 内完成，斜线扫光要有一刀入鞘般的干脆感。
- 目标锁定（Target Lock）：hover 时边角标记应变亮并收拢，模拟锁定反馈。
- 致命光晕（Lethal Glow）：发光要保持浓缩和高饱和（红/紫），避免大面积柔光雾化。
- 瞬间格挡（Instant Parry）：active 状态要以轻微的 X 轴抖动或即时反色来给出反馈，绝不使用柔和缩放。

## 必须遵循（Do）

- Use dark navy backgrounds (bg-[#080818])
- Add katana diagonal slash-stroke decorations
- Use torii gate shapes as section frames
- Apply dual-color glow (stroke != glow color)
- Use armor-plate angular card shapes
- Add ink splatter burst accents on hover
- Use calligraphy brush-stroke dividers with neon glow

## 绝对禁止（Don't）

- No soft pastel colors or light backgrounds
- No rounded-full or large border radius
- No organic/irregular rounded shapes
- No serif fonts
- No standard drop shadows (use neon glow only)

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#dc2626]/30",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_0_8px_rgba(220,38,38,0.3)]",
    "md": "shadow-[0_0_15px_rgba(220,38,38,0.4)]",
    "lg": "shadow-[0_0_25px_rgba(220,38,38,0.5)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_0_25px_rgba(220,38,38,0.7)]",
    "focus": "focus:shadow-[0_0_15px_rgba(220,38,38,0.4)]",
    "colored": {
      "red": "shadow-[0_0_15px_rgba(220,38,38,0.4)]",
      "purple": "shadow-[0_0_15px_rgba(160,32,240,0.4)]",
      "blue": "shadow-[0_0_15px_rgba(56,189,248,0.4)]",
      "dualPurpleBlue": "shadow-[0_0_20px_rgba(56,189,248,0.5)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-in-out",
    "active": "active:scale-95",
    "hoverTranslate": "hover:-translate-y-1"
  },
  "typography": {
    "heading": "font-sans font-bold uppercase tracking-widest",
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
      "primary": "bg-[#080818]",
      "secondary": "bg-[#111122]",
      "accent": [
        "bg-[#dc2626]",
        "bg-[#a020f0]",
        "bg-[#38bdf8]",
        "bg-[#fbbf24]"
      ]
    },
    "text": {
      "primary": "text-white",
      "secondary": "text-[#dc2626]",
      "muted": "text-white/40"
    },
    "button": {
      "primary": "bg-[#dc2626] text-white shadow-[0_0_15px_rgba(220,38,38,0.5)]",
      "secondary": "bg-[#080818] text-[#dc2626] border-[#dc2626] shadow-[0_0_10px_rgba(220,38,38,0.3)]",
      "danger": "bg-[#a020f0] text-white shadow-[0_0_15px_rgba(160,32,240,0.5)]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-full",
      "rounded-2xl",
      "rounded-xl",
      "rounded-lg",
      "bg-white",
      "bg-gray-50",
      "bg-gray-100",
      "text-gray-900",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "font-serif",
      "bg-pink-100",
      "bg-pink-50",
      "bg-rose-50"
    ],
    "patterns": [
      "^rounded-(?:full|2xl|xl|lg)$",
      "^bg-(?:white|gray-(?:50|100))$",
      "^bg-(?:pink|rose|sky|teal)-(?:50|100|200)$",
      "^font-serif$",
      "^shadow-(?:md|lg|xl)$"
    ],
    "reasons": {
      "rounded-full": "Neon Samurai uses sharp angular geometry, no rounded shapes",
      "bg-white": "Neon Samurai requires dark navy/black backgrounds only",
      "shadow-md": "Use neon glow shadows with dual-color effects instead",
      "font-serif": "Neon Samurai uses bold geometric sans-serif only"
    }
  },
  "required": {
    "button": [
      "font-sans",
      "font-bold",
      "uppercase",
      "tracking-widest",
      "border",
      "border-[#dc2626]/60",
      "transition-all",
      "duration-300",
      "ease-in-out"
    ],
    "card": [
      "bg-[#080818]",
      "border",
      "border-[#dc2626]/30",
      "transition-all",
      "duration-300",
      "ease-in-out"
    ],
    "input": [
      "bg-transparent",
      "border-b-2",
      "border-[#dc2626]/30",
      "text-white",
      "font-sans",
      "focus:outline-none",
      "focus:border-[#dc2626]",
      "focus:shadow-[0_2px_15px_rgba(56,189,248,0.4)]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Neon Samurai Global Styles */

:root {
  --ns-red: #dc2626;
  --ns-dark: #080818;
  --ns-purple: #a020f0;
  --ns-blue: #38bdf8;
  --ns-gold: #fbbf24;
}

/* Dual-color neon text glow (red text, blue glow) */
.ns-dual-glow {
  text-shadow: 0 0 20px var(--ns-blue), 0 0 40px rgba(56, 189, 248, 0.3);
  color: var(--ns-red);
}

/* Katana slash diagonal line */
.ns-slash-line {
  position: relative;
}
.ns-slash-line::after {
  content: "";
  position: absolute;
  top: 50%;
  left: -10%;
  right: -10%;
  height: 2px;
  background: linear-gradient(135deg, transparent 10%, var(--ns-red) 30%, var(--ns-red) 70%, transparent 90%);
  box-shadow: 0 0 12px var(--ns-blue);
  transform: rotate(-15deg);
  pointer-events: none;
}

/* Torii gate frame */
.ns-torii-frame {
  border-top: 3px solid var(--ns-red);
  border-left: 2px solid var(--ns-red);
  border-right: 2px solid var(--ns-red);
  box-shadow: 0 -4px 15px rgba(220, 38, 38, 0.3);
  position: relative;
}
.ns-torii-frame::before {
  content: "";
  position: absolute;
  top: 8px;
  left: 0;
  right: 0;
  height: 2px;
  background: var(--ns-red);
  opacity: 0.5;
}

/* Armor-plate clip path */
.ns-armor-clip {
  clip-path: polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px));
}

/* Smoke overlay */
.ns-smoke::before {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at 50% 80%, rgba(220, 38, 38, 0.04) 0%, transparent 70%);
  pointer-events: none;
}

/* Scan line overlay */
.ns-scanlines::before {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0, 0, 0, 0.08) 2px,
    rgba(0, 0, 0, 0.08) 4px
  );
  pointer-events: none;
}

.neon-samurai-filter { filter: brightness(1.05) contrast(1.02); }

.neon-samurai-focus { outline: 2px solid var(--neon-samurai-primary, currentColor); outline-offset: 2px; }

/* Additional techniques */
@keyframes neon-samurai-shimmer { from { background-position: -200% 0; } to { background-position: 200% 0; } }

.neon-samurai-glass { backdrop-filter: blur(8px) saturate(150%); -webkit-backdrop-filter: blur(8px) saturate(150%); }
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 53,
  "contrast": {
    "score": 39,
    "ratio": 5.57,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#ffffff",
        "bg": "#080818",
        "ratio": 19.84,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#dc2626",
        "bg": "#080818",
        "ratio": 4.11,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#111122",
        "ratio": 18.63,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#dc2626",
        "bg": "#111122",
        "ratio": 3.86,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#dc2626",
        "ratio": 4.83,
        "aa": true,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#ffffff",
        "bg": "#dc2626",
        "ratio": 4.83,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#dc2626",
        "bg": "#dc2626",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#ffffff",
        "bg": "#a020f0",
        "ratio": 5.3,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#dc2626",
        "bg": "#a020f0",
        "ratio": 1.1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#ffffff",
        "bg": "#38bdf8",
        "ratio": 2.14,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#dc2626",
        "bg": "#38bdf8",
        "ratio": 2.25,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#ffffff",
        "bg": "#fbbf24",
        "ratio": 1.67,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#dc2626",
        "bg": "#fbbf24",
        "ratio": 2.89,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-sans font-bold uppercase tracking-widest",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
