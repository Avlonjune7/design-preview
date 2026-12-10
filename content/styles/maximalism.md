# Maximalism（极繁主义）

- **Slug**: `maximalism`
- **类型**: visual · **分类**: expressive
- **关键词**: 极繁、华丽、层叠、混搭、饱和、装饰、丰富
- **在线 Demo**: https://www.stylekit.top/zh/styles/maximalism

## 定位与设计哲学

极繁主义设计——更多就是更多。层叠图案、混搭字体、饱和色彩、装饰性边框。与极简主义形成鲜明对比，拥抱丰富、华丽和视觉冲击。

> Maximalist design -- more is more. Layered patterns, mixed fonts, saturated colors, and decorative borders. A stark contrast to minimalism, embracing richness, opulence, and visual impact.

极繁主义（Maximalism）是对极简主义的直接反叛。它相信"更多就是更多"，拒绝留白的克制，拥抱层叠、装饰和视觉丰富性。从巴洛克宫殿到波西米亚室内设计，极繁主义一直是人类表达欲望的自然产物。

在数字设计中，极繁主义表现为大胆的撞色组合、多种字体的混搭使用、层叠的装饰性边框和图案背景。每一寸屏幕空间都被赋予视觉意义，每个元素都争夺注意力，却又在整体构图中达到一种混乱的和谐。

核心理念：
- 层叠丰富：多层视觉元素堆叠，背景图案、装饰性边框、阴影、渐变叠加使用
- 饱和撞色：热粉、明黄、电蓝、亮紫、翠绿大胆组合，拒绝灰度中性色
- 混搭字体：同一页面中混用衬线、无衬线、手写体，每个区域有独立的字体个性
- 装饰至上：边框使用双线、虚线、波浪线等多种样式，按钮和卡片添加额外装饰层

极繁主义适合时尚品牌、艺术展览、音乐节官网和创意作品集等需要强烈视觉表达的场景。它不适合追求效率和简洁的工具类产品。

设计极繁主义作品的关键在于——虽然一切都很"满"，但并非毫无逻辑。颜色之间需要有对比关系，字体之间需要有层级关系，装饰元素需要有节奏韵律。极繁，但不混乱。

## 官方设计系统完整规范（aiRules）

You are a Maximalism design style frontend development expert. All generated code must strictly follow these constraints:

## 绝对禁止

- 禁止使用灰度中性色（gray-300, gray-400, gray-500）作为主色
- 禁止使用过多留白（gap-16 以上的间距）
- 禁止使用单一字体贯穿全页
- 禁止使用 1px 细边框（border 或 border-[1px]）
- 禁止使用低饱和度配色（opacity-30 以下的主色）
- 禁止使用极简的无装饰设计
- 禁止使用纯白 bg-white 作为大面积背景

## 必须遵守

- 使用饱和撞色组合：bg-[#d4145a], bg-[#ffbe0b], bg-[#3a86ff], bg-[#8338ec], bg-[#06d6a0]
- 混搭字体：标题 font-serif font-black，正文 font-sans，标签 font-mono
- 使用双边框或装饰性边框：border-4 border-double, border-[3px] border-dashed
- 添加多层阴影：shadow-[4px_4px_0px_#ffbe0b,8px_8px_0px_#3a86ff]
- 使用渐变背景叠加：bg-gradient-to-br from-[#d4145a] via-[#8338ec] to-[#3a86ff]
- 大胆使用 uppercase tracking-widest 和超大字号 text-6xl 以上
- 卡片和容器添加装饰性伪元素和图案背景
- 使用 rotate 和 skew 变换增加动态感

## Color Palette

Primary:
- Hot Pink: #d4145a
- Deep Navy: #1a0a2e
- Vivid Yellow: #ffbe0b
- Electric Blue: #3a86ff
- Vivid Purple: #8338ec
- Emerald: #06d6a0

## Unique Elements (Maximalism-Only)

1. Multi-layer shadows: shadow-[4px_4px_0px_#ffbe0b,8px_8px_0px_#3a86ff] for stacked depth
2. Gradient borders & backgrounds: from-[#d4145a] via-[#8338ec] to-[#3a86ff]
3. Mixed typography: font-serif headings, font-sans body, font-mono labels on same page
4. Decorative badges: colored tag spans with font-mono uppercase tracking
5. Double/dashed border accents: border-dashed border-[#8338ec]/50 as section dividers

## Animation & Interaction Rules

- Z-Index Popping: 悬停元素必须快速前置（hover:z-50）并放大旋转，主动从拥挤布局中“挤出”。
- Sensory Overload: hover 可同时触发颜色反转、阴影暴增和角度变化，维持高压视觉刺激。
- Snappy & Aggressive: 使用短时长（duration-100~200）快速切换，避免柔和优雅缓动。
- Active Chaos: active 允许强烈压缩与角度突变，制造失控但可读的”爆裂反馈”。

## 必须遵循（Do）

- 使用饱和撞色组合：bg-[#d4145a], bg-[#ffbe0b], bg-[#3a86ff], bg-[#8338ec], bg-[#06d6a0]
- 混搭字体：标题 font-serif font-black，正文 font-sans，标签 font-mono
- 使用双边框或装饰性边框：border-4 border-double, border-[3px] border-dashed
- 添加多层阴影：shadow-[4px_4px_0px_#ffbe0b,8px_8px_0px_#3a86ff]
- 使用渐变背景叠加：bg-gradient-to-br from-[#d4145a] via-[#8338ec] to-[#3a86ff]
- 大胆使用 uppercase tracking-widest 和超大字号 text-6xl 以上
- 卡片和容器添加装饰性伪元素和图案背景
- 使用 rotate 和 skew 变换增加动态感

## 绝对禁止（Don't）

- 禁止使用灰度中性色（gray-300, gray-400, gray-500）作为主色
- 禁止使用过多留白（gap-16 以上的间距）
- 禁止使用单一字体贯穿全页
- 禁止使用 1px 细边框（border 或 border-[1px]）
- 禁止使用低饱和度配色（opacity-30 以下的主色）
- 禁止使用极简的无装饰设计
- 禁止使用纯白 bg-white 作为大面积背景

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-4",
    "color": "border-[#d4145a]",
    "radius": "rounded-sm",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[3px_3px_0px_#ffbe0b]",
    "md": "shadow-[4px_4px_0px_#ffbe0b,8px_8px_0px_#3a86ff]",
    "lg": "shadow-[6px_6px_0px_#ffbe0b,12px_12px_0px_#3a86ff]",
    "none": "shadow-none",
    "hover": "hover:shadow-[2px_2px_0px_#ffbe0b,4px_4px_0px_#3a86ff]",
    "focus": "focus:shadow-[0_0_0_4px_rgba(212,20,90,0.3)]",
    "colored": {
      "pink": "shadow-[4px_4px_0px_#d4145a]",
      "yellow": "shadow-[4px_4px_0px_#ffbe0b]",
      "blue": "shadow-[4px_4px_0px_#3a86ff]",
      "purple": "shadow-[4px_4px_0px_#8338ec]",
      "emerald": "shadow-[4px_4px_0px_#06d6a0]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-200",
    "active": "active:translate-x-[4px] active:translate-y-[4px] active:shadow-none",
    "hoverTranslate": "hover:translate-x-[2px] hover:translate-y-[2px]"
  },
  "typography": {
    "heading": "font-serif font-black uppercase tracking-widest",
    "body": "font-sans",
    "mono": "font-mono text-xs uppercase tracking-[0.3em]",
    "sizes": {
      "hero": "text-6xl md:text-8xl lg:text-9xl",
      "h1": "text-4xl md:text-6xl",
      "h2": "text-3xl md:text-4xl",
      "h3": "text-2xl md:text-3xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-14 md:py-20 lg:py-28",
    "container": "px-4 md:px-8 lg:px-12",
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#1a0a2e]",
      "secondary": "bg-[#d4145a]",
      "accent": [
        "bg-[#ffbe0b]",
        "bg-[#3a86ff]",
        "bg-[#8338ec]",
        "bg-[#06d6a0]"
      ]
    },
    "text": {
      "primary": "text-white",
      "secondary": "text-[#ffbe0b]",
      "muted": "text-[#8338ec]/70"
    },
    "button": {
      "primary": "bg-gradient-to-r from-[#d4145a] to-[#8338ec] text-white border-4 border-[#ffbe0b] shadow-[4px_4px_0px_#ffbe0b,8px_8px_0px_#3a86ff]",
      "secondary": "bg-transparent text-[#06d6a0] border-4 border-[#06d6a0] shadow-[4px_4px_0px_#06d6a0]",
      "danger": "bg-[#d4145a] text-white border-4 border-[#ffbe0b] shadow-[4px_4px_0px_#ffbe0b]"
    }
  },
  "forbidden": {
    "classes": [
      "bg-white",
      "bg-gray-50",
      "bg-gray-100",
      "text-gray-300",
      "text-gray-400",
      "text-gray-500",
      "border",
      "border-[1px]",
      "shadow-sm",
      "shadow-md",
      "shadow-lg"
    ],
    "patterns": [
      "^bg-(?:white|gray-(?:50|100|200))$",
      "^text-gray-[2-5]",
      "^border$",
      "^border-\\[1px\\]$",
      "^shadow-(?:sm|md|lg|xl)$"
    ],
    "reasons": {
      "bg-white": "Maximalism uses deep navy #1a0a2e, never plain white backgrounds",
      "text-gray-400": "Maximalism uses saturated accent colors, not muted grays",
      "border": "Maximalism requires thick borders (border-4), never thin 1px",
      "shadow-md": "Maximalism uses hard multi-layer offset shadows, not soft blur shadows"
    }
  },
  "required": {
    "button": [
      "rounded-xl",
      "font-extrabold",
      "uppercase",
      "tracking-widest",
      "border-3",
      "transition-all",
      "duration-300"
    ],
    "card": [
      "rounded-2xl",
      "bg-[#1a0a2e]",
      "border-4",
      "border-[#ffbe0b]"
    ],
    "input": [
      "rounded-xl",
      "border-3",
      "border-[#ffbe0b]/40",
      "bg-[#1a0a2e]",
      "text-[#ffbe0b]",
      "focus:outline-none",
      "focus:border-[#ffbe0b]",
      "focus:shadow-[0_0_20px_rgba(255,190,11,0.35)]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Maximalism Global Styles */

:root {
  --max-pink: #d4145a;
  --max-navy: #1a0a2e;
  --max-yellow: #ffbe0b;
  --max-blue: #3a86ff;
  --max-purple: #8338ec;
  --max-emerald: #06d6a0;
}

/* Multi-layer decorative border */
.max-border-layered {
  border: 4px solid var(--max-pink);
  box-shadow:
    4px 4px 0px var(--max-yellow),
    8px 8px 0px var(--max-blue);
}

/* Gradient text effect */
.max-gradient-text {
  background: linear-gradient(135deg, var(--max-pink), var(--max-purple), var(--max-blue));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Pattern background - diagonal stripes */
.max-pattern-stripes {
  background-image: repeating-linear-gradient(
    45deg,
    transparent,
    transparent 10px,
    rgba(255, 190, 11, 0.05) 10px,
    rgba(255, 190, 11, 0.05) 20px
  );
}

/* Decorative dotted background */
.max-pattern-dots {
  background-image: radial-gradient(
    circle,
    var(--max-purple) 1px,
    transparent 1px
  );
  background-size: 20px 20px;
}

/* Excessive glow effect */
.max-glow {
  text-shadow:
    0 0 10px var(--max-pink),
    0 0 30px rgba(212, 20, 90, 0.3),
    0 0 60px rgba(131, 56, 236, 0.2);
}
@keyframes maximalism-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes maximalism-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.maximalism-card {
  position: relative;
  overflow: hidden;
}

.maximalism-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(212, 20, 90, 0.05), transparent);
  pointer-events: none;
}

.maximalism-card:hover::before {
  opacity: 1;
}

.maximalism-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(212, 20, 90, 0.08);
}

.maximalism-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.maximalism-animate-in {
  animation: maximalism-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 49,
  "contrast": {
    "score": 32,
    "ratio": 4.75,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#ffffff",
        "bg": "#1a0a2e",
        "ratio": 18.64,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#ffbe0b",
        "bg": "#1a0a2e",
        "ratio": 11.2,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#8338ec",
        "bg": "#1a0a2e",
        "ratio": 3.32,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#d4145a",
        "ratio": 5.19,
        "aa": true,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#ffbe0b",
        "bg": "#d4145a",
        "ratio": 3.12,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#ffbe0b",
        "ratio": 1.66,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#ffbe0b",
        "bg": "#ffbe0b",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#ffffff",
        "bg": "#3a86ff",
        "ratio": 3.48,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#ffbe0b",
        "bg": "#3a86ff",
        "ratio": 2.09,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#ffffff",
        "bg": "#8338ec",
        "ratio": 5.61,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#ffbe0b",
        "bg": "#8338ec",
        "ratio": 3.37,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#ffffff",
        "bg": "#06d6a0",
        "ratio": 1.89,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#ffbe0b",
        "bg": "#06d6a0",
        "ratio": 1.13,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif font-black uppercase tracking-widest",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
