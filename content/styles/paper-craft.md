# Paper Craft（纸艺手作）

- **Slug**: `paper-craft`
- **类型**: visual · **分类**: expressive
- **关键词**: 纸艺、剪纸、手作、层叠、阴影、创意、质感
- **在线 Demo**: https://www.stylekit.top/zh/styles/paper-craft

## 定位与设计哲学

纸艺与剪纸风格，层叠纸张效果、柔和阴影暗示深度、手作质感边缘。适合儿童品牌、教育产品、创意工作室。

> Paper craft and paper-cut style with layered paper effects, soft shadows suggesting depth, and handmade textured edges. Ideal for children's brands, educational products, and creative studios.

Paper Craft（纸艺手作）的设计灵感来自剪纸艺术、折纸和手工拼贴。通过层叠的纸张效果、柔和的投影和不规则的手作边缘，创造出温暖、有触感的视觉体验。

核心理念：
- 纸张层叠：通过多层阴影和微妙的偏移创造出真实的纸张堆叠感
- 手作质感：边缘略带不规则感，避免过于数字化的精确
- 柔和色彩：使用纸张般温暖的底色搭配明快但不刺眼的彩色纸片
- 深度暗示：通过阴影方向和强度传达前后层次关系

这个风格刻意回避数字世界的冷硬精确感，转而拥抱手工制作的温度。每一个 UI 元素都应该看起来像是用彩色纸张裁剪、折叠和粘贴而成的——按钮是一张凸起的纸片，卡片是堆叠的纸层，输入框是在纸上裁切出的凹槽。

适合场景：儿童教育应用、手工创意商店、幼儿园网站、创意工作室作品集、DIY 教程平台。

## 官方设计系统完整规范（aiRules）

STYLE: Paper Craft
TYPE: Handmade paper art interface

## 必须遵守

- 背景使用纸白色 bg-[#fdf6ee] 或柔和暖白
- 卡片使用纸张阴影 shadow-[4px_4px_0px_rgba(0,0,0,0.08)] 模拟凸起效果
- 按钮使用偏移阴影 shadow-[3px_3px_0px_rgba(0,0,0,0.1)] 模拟纸片凸起
- 使用圆润但不完美的圆角 rounded-xl 搭配微旋转 rotate-[1deg]
- 色块使用明快的纸艺色 bg-[#e85d75]、bg-[#5cb8a5]、bg-[#f5c040]
- 文字使用深色 text-[#2d2d2d] 搭配手写感字体或圆润无衬线字体
- 层叠效果使用多个 div 带 absolute 定位和不同阴影深度
- 悬停时微微抬起 hover:-translate-y-1 hover:shadow-[5px_5px_0px_rgba(0,0,0,0.12)]
- 多层卡片在 hover 时让底层纸片向不同角度散开（Layer Separation）
- 按钮和卡片位移时，阴影偏移距离同步增大，强调纸片离开桌面的厚度
- 输入框 focus 使用更深 inset 阴影模拟纸板切口（Cutout Depth）

## 绝对禁止

- 禁止使用深色/黑色背景
- 禁止使用发光效果或霓虹阴影
- 禁止使用金属质感或玻璃拟态
- 禁止使用过于精确的直角边缘（看起来太数字化）
- 禁止使用高饱和度的荧光色
- 禁止使用渐变发光效果
- 禁止使用弹簧回弹曲线（纸片轻但不橡胶）
- 禁止层叠纸片在 hover 时完全同向运动（会丢失手工剥离感）

COLOR RULES:
- Craft Red: #e85d75 (primary)
- Paper White: #fdf6ee (background)
- Paper Teal: #5cb8a5
- Paper Yellow: #f5c040
- Paper Blue: #6b7fb5
- Text: #2d2d2d

SPECIAL EFFECTS:
- Multi-layer paper stacking with rotation offsets
- Inset shadows for cut-out/embossed feel
- Active press-down: active:translate-y-0.5
- Paper texture overlay for authenticity

## Animation & Interaction Rules

- Layer Separation: 多层纸片 hover 时需向不同方向轻微散开，并放大层间阴影偏移。
- Crisp Cutouts: input focus 或 active 反馈可加深 inset 阴影，模拟纸板切口深度。
- Stiff Paper Feel: 交互用 duration-200/300 + ease-out，避免 spring 弹性。
- Offset Lift: 元素位移时阴影偏移应同步增加，保持纸片离面物理一致性。

## 必须遵循（Do）

- 背景使用纸白色 bg-[#fdf6ee] 或柔和暖白
- 卡片使用纸张阴影 shadow-[4px_4px_0px_rgba(0,0,0,0.08)] 模拟凸起效果
- 按钮使用偏移阴影 shadow-[3px_3px_0px_rgba(0,0,0,0.1)] 模拟纸片凸起
- 使用圆润但不完美的圆角 rounded-xl 搭配微旋转 rotate-[1deg]
- 色块使用明快的纸艺色 bg-[#e85d75]、bg-[#5cb8a5]、bg-[#f5c040]
- 文字使用深色 text-[#2d2d2d] 搭配手写感字体或圆润无衬线字体
- 层叠效果使用多个 div 带 absolute 定位和不同阴影深度
- 悬停时微微抬起 hover:-translate-y-1 hover:shadow-[5px_5px_0px_rgba(0,0,0,0.12)]
- 多层卡片在 hover 时让底层纸片向不同角度散开（Layer Separation）
- 按钮和卡片位移时，阴影偏移距离同步增大，强调纸片离开桌面的厚度
- 输入框 focus 使用更深 inset 阴影模拟纸板切口（Cutout Depth）

## 绝对禁止（Don't）

- 禁止使用深色/黑色背景
- 禁止使用发光效果或霓虹阴影
- 禁止使用金属质感或玻璃拟态
- 禁止使用过于精确的直角边缘（看起来太数字化）
- 禁止使用高饱和度的荧光色
- 禁止使用渐变发光效果
- 禁止使用弹簧回弹曲线（纸片轻但不橡胶）
- 禁止层叠纸片在 hover 时完全同向运动（会丢失手工剥离感）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#e0d8cc]",
    "radius": "rounded-xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[2px_2px_0px_rgba(0,0,0,0.06)]",
    "md": "shadow-[4px_4px_0px_rgba(0,0,0,0.08)]",
    "lg": "shadow-[6px_6px_0px_rgba(0,0,0,0.1)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[5px_5px_0px_rgba(0,0,0,0.12)]",
    "focus": "focus:shadow-[0_0_0_3px_rgba(232,93,117,0.15)]",
    "colored": {
      "red": "shadow-[4px_4px_0px_rgba(232,93,117,0.2)]",
      "teal": "shadow-[4px_4px_0px_rgba(92,184,165,0.2)]",
      "yellow": "shadow-[4px_4px_0px_rgba(245,192,64,0.2)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-200",
    "active": "active:translate-y-0.5 active:shadow-[1px_1px_0px_rgba(0,0,0,0.06)]",
    "hoverScale": "hover:-translate-y-0.5"
  },
  "typography": {
    "heading": "font-bold",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-7xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-3xl",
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
      "sm": "gap-4",
      "md": "gap-6",
      "lg": "gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#fdf6ee]",
      "secondary": "bg-white",
      "accent": [
        "bg-[#e85d75]",
        "bg-[#5cb8a5]",
        "bg-[#f5c040]",
        "bg-[#6b7fb5]"
      ]
    },
    "text": {
      "primary": "text-[#2d2d2d]",
      "secondary": "text-[#666666]",
      "muted": "text-[#b0a898]"
    },
    "button": {
      "primary": "bg-[#e85d75] text-white",
      "secondary": "bg-white text-[#2d2d2d] border-2 border-[#2d2d2d]",
      "danger": "bg-red-500 text-white"
    }
  },
  "forbidden": {
    "classes": [
      "bg-black",
      "bg-gray-900",
      "bg-gray-950",
      "shadow-[0_0_",
      "text-cyan-",
      "text-fuchsia-",
      "bg-cyan-",
      "bg-fuchsia-"
    ],
    "patterns": [
      "^bg-(?:black|gray-[89])",
      "^shadow-\\[0_0_.*rgba",
      "^text-(?:cyan|fuchsia)-",
      "^bg-(?:cyan|fuchsia)-"
    ],
    "reasons": {
      "bg-black": "Paper Craft uses warm light backgrounds, never dark",
      "shadow-[0_0_": "Use offset paper shadows (shadow-[4px_4px_...]), not glows",
      "text-cyan-": "Use craft colors (#e85d75, #5cb8a5, #f5c040) not neon"
    }
  },
  "required": {
    "button": [
      "font-semibold",
      "rounded-xl",
      "transition-all",
      "duration-200"
    ],
    "card": [
      "bg-[#fdf6ee]",
      "rounded-xl"
    ],
    "input": [
      "bg-white/80",
      "border-2",
      "border-[#e85d75]/30",
      "rounded-xl",
      "text-[#4a3728]",
      "focus:border-[#5cb8a5]/60",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Paper Craft Global Styles */
@layer base {
  body {
    @apply bg-[#fdf6ee] text-[#2d2d2d] antialiased;
  }

  ::selection {
    @apply bg-[#f5c040] text-[#2d2d2d];
  }
}

/* Paper texture overlay */
.paper-texture {
  background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.02'/%3E%3C/svg%3E");
}

/* Paper fold line */
.paper-fold {
  background-image: linear-gradient(
    to right,
    transparent 49.5%,
    rgba(0, 0, 0, 0.05) 49.5%,
    rgba(0, 0, 0, 0.05) 50.5%,
    transparent 50.5%
  );
}
/* Paper Craft Design Tokens */
:root {
  --paper-craft-primary: #e85d75;
  --paper-craft-secondary: #fdf6ee;
  --paper-craft-accent: #5cb8a5;
  --paper-craft-glow: rgba(232, 93, 117, 0.3);
}

@keyframes paper-craft-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes paper-craft-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.paper-craft-card {
  position: relative;
  overflow: hidden;
}

.paper-craft-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(232, 93, 117, 0.05), transparent);
  pointer-events: none;
}

.paper-craft-card:hover::before {
  opacity: 1;
}

.paper-craft-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(232, 93, 117, 0.08);
}

.paper-craft-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.paper-craft-animate-in {
  animation: paper-craft-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 56,
  "contrast": {
    "score": 42,
    "ratio": 5.28,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#2d2d2d",
        "bg": "#fdf6ee",
        "ratio": 12.85,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#666666",
        "bg": "#fdf6ee",
        "ratio": 5.36,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#b0a898",
        "bg": "#fdf6ee",
        "ratio": 2.2,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#2d2d2d",
        "bg": "#ffffff",
        "ratio": 13.77,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#666666",
        "bg": "#ffffff",
        "ratio": 5.74,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#e85d75",
        "ratio": 3.36,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#2d2d2d",
        "bg": "#e85d75",
        "ratio": 4.1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#666666",
        "bg": "#e85d75",
        "ratio": 1.71,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#2d2d2d",
        "bg": "#5cb8a5",
        "ratio": 5.81,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#666666",
        "bg": "#5cb8a5",
        "ratio": 2.42,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#2d2d2d",
        "bg": "#f5c040",
        "ratio": 8.2,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#666666",
        "bg": "#f5c040",
        "ratio": 3.42,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#2d2d2d",
        "bg": "#6b7fb5",
        "ratio": 3.49,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#666666",
        "bg": "#6b7fb5",
        "ratio": 1.46,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-bold",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
