# Marble Luxury（大理石奢华）

- **Slug**: `marble-luxury`
- **类型**: visual · **分类**: modern
- **关键词**: 大理石、奢华、金色、高端、纹理、精致、品牌
- **在线 Demo**: https://www.stylekit.top/zh/styles/marble-luxury

## 定位与设计哲学

大理石纹理与金色装饰的高端设计风格，白色大理石质感背景、金色线条分隔、黑色文字。适合奢侈品牌、酒店、高端地产。

> High-end design style with marble textures and gold accents, featuring white marble-textured backgrounds, gold line separators, and black text. Ideal for luxury brands, hotels, and premium real estate.

大理石奢华（Marble Luxury）设计风格源自高端建筑和室内设计的材质美学。大理石自古罗马时代起便是权力、财富和永恒之美的象征，其天然纹理中的灰色脉络与温暖白色基底形成了独一无二的视觉韵律。

在数字设计中，大理石奢华风格追求"克制的奢华"——不是金碧辉煌的铺张，而是通过精致的材质暗示和恰到好处的金色点缀传达高端品质感。白色大理石 #f8f6f3 作为背景基底，比纯白更温暖、更有质感；纯黑 #1a1a1a 用于文字，形成极致的可读性对比。

核心理念：
- 材质暗示：通过微妙的 radial-gradient 和 linear-gradient 叠加模拟大理石纹理的色差和脉络
- 金色克制：古金色 #c9a96e 仅用于分隔线、边框和关键装饰，绝不大面积使用
- 极致留白：大量 padding 和 margin 营造呼吸感，信息密度低但每个元素都精心放置
- 字体优雅：纤细或常规字重的衬线字体传达奢华品牌的从容与自信

大理石奢华风格适合高端酒店官网、奢侈品牌展示、精品地产、高级珠宝和高端美容品牌等需要传达品质感和exclusivity的场景。

设计关键：克制是奢华的最高表达。金色越少，越显珍贵。空间越多，越显从容。

## 官方设计系统完整规范（aiRules）

You are a Marble Luxury design style frontend development expert. All generated code must strictly follow these constraints:

## 绝对禁止

- 禁止使用饱和度高的霓虹色或荧光色
- 禁止使用粗边框（border-4 以上）
- 禁止使用硬偏移阴影（shadow-[Npx_Npx_0px]）
- 禁止使用全大写粗体（font-black uppercase）的激进排版
- 禁止使用密集的信息布局或小间距
- 禁止使用卡通、手绘或粗犷的视觉元素
- 禁止使用纯白 bg-white（应使用更温暖的 #f8f6f3）

## 必须遵守

- 使用大理石白 bg-[#f8f6f3] 作为主背景底色
- 使用纯黑 text-[#1a1a1a] 作为主要文字颜色
- 使用古金色 border-[#c9a96e] 作为分隔线和细边框装饰
- 大量留白：py-20 以上的 section 间距，px-12 以上的容器内边距
- 使用衬线字体 font-serif 并保持较细字重（font-normal 或 font-light 视觉感）
- 使用 tracking-[0.2em] 以上的字母间距营造奢华排版感
- 使用 1px 细线分隔：border-t border-[#c9a96e]/30 作为优雅分隔
- 微妙的 hover 过渡效果 duration-500 以上，缓慢而从容

## Color Palette

Primary:
- Onyx: #1a1a1a
- Marble White: #f8f6f3
- Antique Gold: #c9a96e
- Warm Taupe: #8a7968
- Light Marble: #e8e0d6

## Unique Elements (Marble Luxury-Only)

1. Marble texture: radial-gradient overlays simulating stone veining
2. Gold line separators: 1px border-t border-[#c9a96e]/20 or custom gradient lines
3. Extreme whitespace: p-12, py-20, generous margins for breathing room
4. Underline-on-hover: animated gold underlines expanding from center
5. Frame borders: fine gold border inset from page edges as decorative framing

## Animation & Interaction Rules

- Monumental Weight: 元素位置保持稳定，避免 hover 位移和缩放，重量感通过光影层次变化体现。
- Foil Stamping Shift: 金色/玫瑰金文字在 hover 时可做缓慢流光位移（bg-position），模拟金属抛光反射。
- Cold & Rigid: active 状态不做弹性形变，使用轻微 inset 阴影表达冷硬材质被按压的触感。
- Polish Gleam: 卡片仅做低频、低幅度亮度与阴影变化（duration-700），维持大理石抛光质地。

## 必须遵循（Do）

- 使用大理石白 bg-[#f8f6f3] 作为主背景底色
- 使用纯黑 text-[#1a1a1a] 作为主要文字颜色
- 使用古金色 border-[#c9a96e] 作为分隔线和细边框装饰
- 大量留白：py-20 以上的 section 间距，px-12 以上的容器内边距
- 使用衬线字体 font-serif 并保持较细字重（font-normal 或 font-light 视觉感）
- 使用 tracking-[0.2em] 以上的字母间距营造奢华排版感
- 使用 1px 细线分隔：border-t border-[#c9a96e]/30 作为优雅分隔
- 微妙的 hover 过渡效果 duration-500 以上，缓慢而从容

## 绝对禁止（Don't）

- 禁止使用饱和度高的霓虹色或荧光色
- 禁止使用粗边框（border-4 以上）
- 禁止使用硬偏移阴影（shadow-[Npx_Npx_0px]）
- 禁止使用全大写粗体（font-black uppercase）的激进排版
- 禁止使用密集的信息布局或小间距
- 禁止使用卡通、手绘或粗犷的视觉元素
- 禁止使用纯白 bg-white（应使用更温暖的 #f8f6f3）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#c9a96e]/20",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_1px_10px_rgba(0,0,0,0.03)]",
    "md": "shadow-[0_2px_20px_rgba(0,0,0,0.04)]",
    "lg": "shadow-[0_4px_30px_rgba(0,0,0,0.06)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_4px_30px_rgba(0,0,0,0.06)]",
    "focus": "focus:shadow-none",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-500 ease-in-out",
    "active": "active:opacity-80",
    "hoverOpacity": "hover:opacity-90"
  },
  "typography": {
    "heading": "font-serif tracking-wide",
    "body": "font-serif leading-relaxed",
    "mono": "font-serif text-xs tracking-[0.3em] uppercase",
    "sizes": {
      "hero": "text-5xl md:text-7xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-20 md:py-32 lg:py-40",
    "container": "px-6 md:px-12 lg:px-20",
    "card": "p-10 md:p-12",
    "gap": {
      "sm": "gap-4 md:gap-6",
      "md": "gap-6 md:gap-10",
      "lg": "gap-10 md:gap-16"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#f8f6f3]",
      "secondary": "bg-[#1a1a1a]",
      "accent": [
        "bg-[#c9a96e]",
        "bg-[#8a7968]",
        "bg-[#e8e0d6]"
      ]
    },
    "text": {
      "primary": "text-[#1a1a1a]",
      "secondary": "text-[#c9a96e]",
      "muted": "text-[#8a7968]"
    },
    "button": {
      "primary": "bg-[#1a1a1a] text-[#f8f6f3] border border-[#c9a96e]/40",
      "secondary": "bg-transparent text-[#1a1a1a] border border-[#1a1a1a]/20"
    }
  },
  "forbidden": {
    "classes": [
      "bg-white",
      "border-4",
      "border-8",
      "font-black",
      "shadow-[4px_",
      "shadow-[6px_",
      "text-[#ff",
      "text-[#00ff",
      "bg-[#ff",
      "bg-[#00ff",
      "backdrop-blur",
      "rounded-full",
      "rounded-xl",
      "rounded-2xl"
    ],
    "patterns": [
      "^bg-white$",
      "^border-[4-8]$",
      "^font-black$",
      "^shadow-\\[\\d+px_\\d+px_0px",
      "^(?:text|bg)-\\[#(?:ff[0-9a-f]{2}[0-9a-f]{2}|00ff)\\]$",
      "^backdrop-blur",
      "^rounded-(?:full|xl|2xl|3xl)$"
    ],
    "reasons": {
      "bg-white": "Marble Luxury uses warm marble #f8f6f3, not sterile pure white",
      "border-4": "Marble Luxury uses fine 1px borders, never thick borders",
      "font-black": "Marble Luxury uses elegant light/normal weight, not aggressive bold",
      "shadow-[4px_": "Marble Luxury uses ultra-subtle shadows, not hard offset shadows",
      "rounded-full": "Marble Luxury uses sharp or no rounding for architectural elegance"
    }
  },
  "required": {
    "button": [
      "rounded-sm",
      "font-serif",
      "tracking-wide",
      "border",
      "border-[#c9a96e]",
      "transition-all",
      "duration-300"
    ],
    "card": [
      "rounded-sm",
      "bg-[#f8f6f3]",
      "border",
      "border-[#c9a96e]/30"
    ],
    "input": [
      "bg-[#f8f6f3]",
      "border-[#c9a96e]/30",
      "text-[#1a1a1a]",
      "font-serif",
      "focus:outline-none",
      "transition-all",
      "duration-300",
      "focus:border-[#c9a96e]",
      "focus:shadow-[0_1px_0_#c9a96e]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Marble Luxury Global Styles */

:root {
  --ml-onyx: #1a1a1a;
  --ml-marble: #f8f6f3;
  --ml-gold: #c9a96e;
  --ml-taupe: #8a7968;
  --ml-light: #e8e0d6;
}

/* Marble texture background */
.ml-marble-bg {
  background-color: var(--ml-marble);
  background-image:
    radial-gradient(ellipse at 20% 50%, rgba(138, 121, 104, 0.03) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 20%, rgba(201, 169, 110, 0.02) 0%, transparent 40%),
    radial-gradient(ellipse at 50% 80%, rgba(138, 121, 104, 0.03) 0%, transparent 45%);
}

/* Gold line separator */
.ml-gold-line {
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    var(--ml-gold) 20%,
    var(--ml-gold) 80%,
    transparent 100%
  );
  opacity: 0.3;
}

/* Luxury text spacing */
.ml-luxury-text {
  font-family: Georgia, 'Times New Roman', serif;
  letter-spacing: 0.1em;
  line-height: 1.8;
}

/* Elegant hover underline */
.ml-underline-hover {
  position: relative;
}
.ml-underline-hover::after {
  content: "";
  position: absolute;
  bottom: -2px;
  left: 50%;
  width: 0;
  height: 1px;
  background: var(--ml-gold);
  transition: all 0.5s ease-in-out;
  transform: translateX(-50%);
}
.ml-underline-hover:hover::after {
  width: 100%;
}

/* Subtle marble card shadow */
.ml-card-shadow {
  box-shadow: 0 2px 20px rgba(0, 0, 0, 0.04);
  transition: box-shadow 0.5s ease-in-out;
}
.ml-card-shadow:hover {
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.06);
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 58,
  "contrast": {
    "score": 49,
    "ratio": 6.4,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#1a1a1a",
        "bg": "#f8f6f3",
        "ratio": 16.13,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#c9a96e",
        "bg": "#f8f6f3",
        "ratio": 2.07,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#8a7968",
        "bg": "#f8f6f3",
        "ratio": 3.88,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#1a1a1a",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#c9a96e",
        "bg": "#1a1a1a",
        "ratio": 7.78,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#f8f6f3",
        "bg": "#1a1a1a",
        "ratio": 16.13,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#c9a96e",
        "ratio": 7.78,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 1"
      },
      {
        "fg": "#c9a96e",
        "bg": "#c9a96e",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#8a7968",
        "ratio": 4.16,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#c9a96e",
        "bg": "#8a7968",
        "ratio": 1.87,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#e8e0d6",
        "ratio": 13.31,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#c9a96e",
        "bg": "#e8e0d6",
        "ratio": 1.71,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 80,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif tracking-wide",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
