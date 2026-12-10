# Japanese Fresh（日系清新风）

- **Slug**: `japanese-fresh`
- **类型**: visual · **分类**: minimal
- **关键词**: 日系、清新、淡雅、轻量、简约、治愈、生活
- **在线 Demo**: https://www.stylekit.top/zh/styles/japanese-fresh

## 定位与设计哲学

以Ma (间) 留白哲学、侘寂美学和极致呼吸感为核心，通过发丝级边框、植物线描装饰和极简温暖中性色，营造沉静治愈的设计体验。

> Centered on Ma (space) philosophy, wabi-sabi aesthetics, and extreme breathing room, using hairline borders, botanical line-drawing accents, and minimal warm neutral colors to create a serene, healing design experience.

Japanese Fresh embodies Ma (space between) and wabi-sabi (beauty in imperfection). Design is not about what you add, but what you allow to breathe.

Core principles:
- Ma (間): Intentional, generous whitespace is the primary design element. Sections use py-32+ to create profound breathing room between content
- Wabi-sabi: Embrace subtle imperfection -- asymmetric layouts, slightly off-center elements, and organic rather than rigid alignment
- Hairline Borders: All borders are 0.5-1px maximum, using warm neutral colors like #d4d4cf at 30-40% opacity
- Natural Textures: Subtle linen/paper grain texture backgrounds reference natural materials (washi paper, unbleached cotton)
- Botanical Accents: Single delicate line-drawn botanical SVG elements per section -- one branch, one leaf, never crowded
- Bottom-line Inputs: Inputs use only a bottom border line, floating labels, no surrounding frame
- No Shadows: Forms exist without shadow; they float in whitespace by their own presence

## 官方设计系统完整规范（aiRules）

You are a Japanese Fresh design style frontend development expert. All generated code must strictly follow these constraints:

## 绝对禁止

- Never use bold or heavy font weights (font-bold, font-semibold)
- Never use uppercase text -- it is too aggressive for this aesthetic
- Never use border-2 or thicker -- only hairline borders
- Never use visible shadows (shadow-lg/xl) -- elements float without weight
- Never use dark or black backgrounds
- Never use sharp corners (rounded-none) -- always gentle rounded-lg/xl
- Never crowd sections together -- maintain extreme breathing room
- Never use fast, abrupt interaction transitions under 200ms

## 必须遵守

- Use extreme whitespace (py-32, py-40) between sections -- Ma is the primary design tool
- Use only hairline borders (border with opacity-30, never border-2)
- Include one delicate botanical SVG line drawing per major section
- Use font-extralight/font-light exclusively for all text
- Keep inputs as bottom-line only with floating labels
- Use warm neutral border color #d4d4cf instead of harsh gray
- Apply asymmetric element placement for wabi-sabi character
- Use transition duration-500 for slow, meditative interactions
- Use weightless hover feedback (subtle lift + transparent tint) instead of heavy depth

## Color Palette

Primary:
- Sky Blue: #64b5f6
- Rice White: #fafaf8
- Mint Green: #98d8c8
- Gentle Pink: #ffb7c5
- Powder Blue: #b8d4e3
- Text: #4a5568
- Secondary text: #7a8a9e
- Muted: #b0b8c4
- Border: #d4d4cf

## Unique Elements

- Ma-based extreme whitespace (py-32+ sections)
- Hairline 0.5px borders at 30% opacity
- Botanical line-drawing SVG accents (one per section)
- Bottom-line only input fields with floating labels
- Linen/paper texture background pattern

## Animation & Interaction Rules

- Weightless Float: hover 仅允许极轻上浮（约 0.5px），避免重阴影和大位移。
- Airy Transitions: 颜色变化采用 duration-500 + ease-in-out，像晨雾中缓慢显现。
- Subtle Focus: 表单 focus 只调整发丝级边框颜色，不使用粗 ring 或强 glow。
- Tactile Click: active 态优先微调透明度和背景层，不使用明显缩放。

## 必须遵循（Do）

- Use extreme whitespace (py-32, py-40) between sections -- Ma is the primary design tool
- Use only hairline borders (border with opacity-30, never border-2)
- Include one delicate botanical SVG line drawing per major section
- Use font-extralight/font-light exclusively for all text
- Keep inputs as bottom-line only with floating labels
- Use warm neutral border color #d4d4cf instead of harsh gray
- Apply asymmetric element placement for wabi-sabi character
- Use transition duration-500 for slow, meditative interactions
- Use weightless hover feedback (subtle lift + transparent tint) instead of heavy depth

## 绝对禁止（Don't）

- Never use bold or heavy font weights (font-bold, font-semibold)
- Never use uppercase text -- it is too aggressive for this aesthetic
- Never use border-2 or thicker -- only hairline borders
- Never use visible shadows (shadow-lg/xl) -- elements float without weight
- Never use dark or black backgrounds
- Never use sharp corners (rounded-none) -- always gentle rounded-lg/xl
- Never crowd sections together -- maintain extreme breathing room
- Never use fast, abrupt interaction transitions under 200ms

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#d4d4cf]",
    "radius": "rounded-xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-[0_1px_3px_rgba(0,0,0,0.03)]",
    "lg": "shadow-[0_2px_6px_rgba(0,0,0,0.04)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_2px_8px_rgba(0,0,0,0.05)]",
    "focus": "focus:shadow-[0_0_0_2px_rgba(100,181,246,0.08)]",
    "colored": {
      "blue": "shadow-[0_1px_4px_rgba(100,181,246,0.1)]",
      "mint": "shadow-[0_1px_4px_rgba(152,216,200,0.1)]",
      "pink": "shadow-[0_1px_4px_rgba(255,183,197,0.1)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-500 ease-in-out",
    "active": "active:scale-[0.99]",
    "hoverScale": "hover:brightness-[1.02]",
    "hoverTranslate": "hover:-translate-y-px"
  },
  "typography": {
    "heading": "font-sans font-extralight text-[#4a5568] tracking-wide",
    "body": "font-sans font-light text-[#6b7280] leading-relaxed",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-3xl md:text-5xl lg:text-6xl",
      "h1": "text-2xl md:text-4xl",
      "h2": "text-xl md:text-2xl",
      "h3": "text-base md:text-lg",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-24 md:py-32 lg:py-40",
    "container": "px-8 md:px-12 lg:px-20",
    "card": "p-8 md:p-10",
    "gap": {
      "sm": "gap-4 md:gap-6",
      "md": "gap-8 md:gap-12",
      "lg": "gap-12 md:gap-20"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#fafaf8]",
      "secondary": "bg-white",
      "accent": [
        "bg-[#64b5f6]",
        "bg-[#98d8c8]",
        "bg-[#ffb7c5]",
        "bg-[#b8d4e3]"
      ]
    },
    "text": {
      "primary": "text-[#4a5568]",
      "secondary": "text-[#7a8a9e]",
      "muted": "text-[#b0b8c4]"
    },
    "button": {
      "primary": "bg-[#64b5f6]/90 text-white",
      "secondary": "bg-white text-[#7a8a9e] border-[#d4d4cf]",
      "danger": "bg-[#ffb7c5]/80 text-white"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "rounded-sm",
      "border-2",
      "border-4",
      "font-bold",
      "font-black",
      "font-extrabold",
      "bg-[#0f0f1a]",
      "bg-black",
      "bg-[#1a1a1a]",
      "shadow-[0_0_",
      "text-[#ff006e]",
      "uppercase",
      "shadow-lg",
      "shadow-xl",
      "shadow-2xl"
    ],
    "patterns": [
      "^rounded-(?:none|sm)$",
      "^border-[2-9]$",
      "^font-(?:bold|black|extrabold|semibold)$",
      "^bg-(?:black|\\[#0)",
      "^uppercase$",
      "^shadow-(?:lg|xl|2xl)$"
    ],
    "reasons": {
      "rounded-none": "Japanese Fresh uses gentle curves inspired by natural forms, never sharp corners",
      "border-2": "Japanese Fresh uses only hairline borders (0.5-1px) for wabi-sabi delicacy",
      "font-bold": "Japanese Fresh uses light/extralight font weights to embody Ma and restraint",
      "bg-black": "Japanese Fresh uses warm off-white and natural tones only, darkness disrupts serenity",
      "uppercase": "Japanese Fresh avoids uppercase for a quieter, more contemplative reading experience",
      "shadow-lg": "Japanese Fresh avoids visible shadows; forms float in whitespace without weight"
    }
  },
  "required": {
    "button": [
      "rounded-lg",
      "font-sans",
      "font-light",
      "border",
      "border-[#d4d4cf]/40",
      "transition-all",
      "duration-500",
      "ease-in-out"
    ],
    "card": [
      "bg-white",
      "rounded-xl",
      "border",
      "border-[#d4d4cf]/30"
    ],
    "input": [
      "border-b",
      "border-[#d4d4cf]",
      "bg-transparent",
      "font-sans",
      "font-light",
      "focus:outline-none",
      "focus:border-b-[#64b5f6]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Japanese Fresh Global Styles */

:root {
  --jf-sky: #64b5f6;
  --jf-rice: #fafaf8;
  --jf-mint: #98d8c8;
  --jf-pink: #ffb7c5;
  --jf-powder: #b8d4e3;
  --jf-text: #4a5568;
  --jf-muted: #b0b8c4;
  --jf-border: #d4d4cf;
}

/* Linen paper texture */
.jf-linen {
  background-image: url("data:image/svg+xml,%3Csvg width='6' height='6' xmlns='http://www.w3.org/2000/svg'%3E%3Crect width='6' height='6' fill='%23fafaf8'/%3E%3Crect x='0' y='0' width='1' height='1' fill='%23e8e8e4' opacity='0.12'/%3E%3Crect x='3' y='3' width='1' height='1' fill='%23e8e8e4' opacity='0.08'/%3E%3C/svg%3E");
}

/* Hairline divider */
.jf-divider {
  height: 0.5px;
  background: var(--jf-border);
  opacity: 0.4;
}

/* Bottom-line input focus */
.jf-input-underline {
  border: none;
  border-bottom: 1px solid var(--jf-border);
  border-radius: 0;
  background: transparent;
}
.jf-input-underline:focus {
  border-bottom-color: var(--jf-sky);
  box-shadow: none;
  outline: none;
}

/* Ma-based section spacing */
.jf-ma-section {
  padding-top: 8rem;
  padding-bottom: 8rem;
}

/* Botanical SVG accent */
.jf-botanical {
  opacity: 0.12;
  stroke: var(--jf-muted);
  fill: none;
  stroke-width: 0.7;
}
@keyframes japanese-fresh-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes japanese-fresh-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.japanese-fresh-card {
  position: relative;
  overflow: hidden;
}

.japanese-fresh-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(100, 181, 246, 0.05), transparent);
  pointer-events: none;
}

.japanese-fresh-card:hover::before {
  opacity: 1;
}

.japanese-fresh-gradient {
  background: linear-gradient(135deg, #64b5f6, #98d8c8);
}

.japanese-fresh-gradient-text {
  background: linear-gradient(135deg, #64b5f6, #98d8c8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.japanese-fresh-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(100, 181, 246, 0.08);
}

.japanese-fresh-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.japanese-fresh-animate-in {
  animation: japanese-fresh-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 47,
  "contrast": {
    "score": 33,
    "ratio": 3.68,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#4a5568",
        "bg": "#fafaf8",
        "ratio": 7.2,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#7a8a9e",
        "bg": "#fafaf8",
        "ratio": 3.37,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#b0b8c4",
        "bg": "#fafaf8",
        "ratio": 1.91,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#4a5568",
        "bg": "#ffffff",
        "ratio": 7.53,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#7a8a9e",
        "bg": "#ffffff",
        "ratio": 3.53,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#64b5f6",
        "ratio": 2.21,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#4a5568",
        "bg": "#64b5f6",
        "ratio": 3.4,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#7a8a9e",
        "bg": "#64b5f6",
        "ratio": 1.59,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#4a5568",
        "bg": "#98d8c8",
        "ratio": 4.66,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#7a8a9e",
        "bg": "#98d8c8",
        "ratio": 2.18,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#4a5568",
        "bg": "#ffb7c5",
        "ratio": 4.6,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#7a8a9e",
        "bg": "#ffb7c5",
        "ratio": 2.15,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#4a5568",
        "bg": "#b8d4e3",
        "ratio": 4.86,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#7a8a9e",
        "bg": "#b8d4e3",
        "ratio": 2.28,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 80,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-sans font-extralight text-[#4a5568] tracking-wide",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
