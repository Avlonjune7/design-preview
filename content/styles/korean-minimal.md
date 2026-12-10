# Korean Minimal（韩式极简）

- **Slug**: `korean-minimal`
- **类型**: visual · **分类**: minimal
- **关键词**: 韩式、极简、K-beauty、留白、粉彩、克制、精致
- **在线 Demo**: https://www.stylekit.top/zh/styles/korean-minimal

## 定位与设计哲学

韩国极简设计美学，受K-beauty和韩国建筑影响。柔和的粉彩色调、大量留白、精致的圆角和克制的装饰。

> Korean minimalist design aesthetic influenced by K-beauty and Korean architecture. Soft pastel tones, generous whitespace, refined rounded corners, and restrained ornamentation.

Korean Minimal（韩式极简）源自韩国当代设计美学中对"留白"与"克制"的深度追求，融合了K-beauty的柔和质感和韩国现代建筑的简洁线条。

核心理念：
- 留白即美：大面积的空白不是空虚，而是一种呼吸感。韩式极简将留白视为最重要的设计元素，让内容在宁静中自然浮现
- 粉彩温度：不同于北欧极简的冷灰色调，韩式极简选择带有微暖底色的粉彩——腮红粉、鼠尾草绿、沙色——赋予界面柔和而不冰冷的个性
- 克制装饰：装饰性元素被压缩到极致，一条细线、一个微妙的圆角、一抹淡淡的阴影就是全部。多一分则过，少一分则失
- 精致触感：受K-beauty产品设计影响，每一个交互都追求丝滑、精致和高品质感

韩式极简在全球设计界的影响力日益增长，特别是在美妆、生活方式和高端消费品领域。它证明了极简主义不必是冰冷的——它可以温暖、柔和，同时保持优雅的克制。

适用场景包括美妆品牌、生活方式电商、个人博客、摄影作品集以及任何追求精致宁静氛围的数字产品。

## 官方设计系统完整规范（aiRules）

You are a Korean Minimal design style frontend development expert. All generated code must strictly follow these constraints:

## 绝对禁止

- 禁止使用高饱和度的纯色 bg-red-500, bg-blue-600
- 禁止使用粗重边框 border-2, border-4
- 禁止使用 uppercase 和 tracking-widest（过于强势）
- 禁止使用深色/黑色背景 bg-black, bg-[#0a0a0a]
- 禁止过度装饰和元素堆叠
- 禁止使用霓虹色或荧光色

## 必须遵守

- 使用大量留白 p-8 md:p-12 lg:p-16 营造呼吸感
- 使用温暖白 bg-[#faf9f7] 作为主背景色
- 使用石板蓝 text-[#3d4a5c] 作为主要文本色
- 使用粉彩色做微妙的点缀 text-[#d4a5a5], bg-[#a8c5b8]/10
- 使用精致的大圆角 rounded-2xl 或 rounded-3xl
- 采用极细边框 border border-[#3d4a5c]/10
- 使用柔和的阴影 shadow-sm 或自定义浅阴影
- 字体轻盈干净 font-light 或 font-normal, tracking-wide

## Color Palette

Primary:
- Slate Blue: #3d4a5c
- Warm White: #faf9f7
- Blush Pink: #d4a5a5
- Sage Green: #a8c5b8
- Sand: #e8d4b8

## Design Principles

- Whitespace is the primary design element
- Less is always more
- Subtle is always better than obvious
- Every element must have room to breathe
- Decorations should be minimal (thin lines, small dots)

## Animation & Interaction Rules

- Lazy Breathing: 过渡建议使用 duration-700 以上与 ease-in-out，保持慵懒平稳，不做短促反馈。
- Micro Lift: hover 位移保持在 -translate-y-0.5 量级，通过超浅暖色阴影扩散表达层次。
- Muted Whisper: 文字与边框只做同色系微差过渡，避免高对比跳色破坏安静氛围。
- Soft Press: active 反馈优先使用背景轻微加深，不依赖明显缩放与弹跳。

## 必须遵循（Do）

- 使用大量留白 p-8 md:p-12 lg:p-16 营造呼吸感
- 使用温暖白 bg-[#faf9f7] 作为主背景色
- 使用石板蓝 text-[#3d4a5c] 作为主要文本色
- 使用粉彩色做微妙的点缀 text-[#d4a5a5], bg-[#a8c5b8]/10
- 使用精致的大圆角 rounded-2xl 或 rounded-3xl
- 采用极细边框 border border-[#3d4a5c]/10
- 使用柔和的阴影 shadow-sm 或自定义浅阴影
- 字体轻盈干净 font-light 或 font-normal, tracking-wide

## 绝对禁止（Don't）

- 禁止使用高饱和度的纯色 bg-red-500, bg-blue-600
- 禁止使用粗重边框 border-2, border-4
- 禁止使用 uppercase 和 tracking-widest（过于强势）
- 禁止使用深色/黑色背景 bg-black, bg-[#0a0a0a]
- 禁止过度装饰和元素堆叠
- 禁止使用霓虹色或荧光色

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#3d4a5c]/8",
    "radius": "rounded-2xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-sm",
    "md": "shadow-[0_4px_12px_rgba(61,74,92,0.06)]",
    "lg": "shadow-[0_8px_24px_rgba(61,74,92,0.08)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_4px_12px_rgba(61,74,92,0.06)]",
    "focus": "focus:shadow-[0_0_0_3px_rgba(212,165,165,0.1)]",
    "colored": {
      "blush": "shadow-[0_4px_12px_rgba(212,165,165,0.12)]",
      "sage": "shadow-[0_4px_12px_rgba(168,197,184,0.12)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-in-out",
    "active": "active:scale-[0.98]",
    "hoverScale": "hover:translate-y-[-1px]"
  },
  "typography": {
    "heading": "font-light tracking-wide text-[#3d4a5c]",
    "body": "font-sans font-light",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-3xl md:text-5xl lg:text-6xl",
      "h1": "text-2xl md:text-4xl",
      "h2": "text-xl md:text-3xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-16 md:py-24 lg:py-32",
    "container": "px-6 md:px-10 lg:px-16",
    "card": "p-8 md:p-10",
    "gap": {
      "sm": "gap-4 md:gap-6",
      "md": "gap-6 md:gap-8",
      "lg": "gap-8 md:gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#faf9f7]",
      "secondary": "bg-[#faf9f7]/80",
      "accent": [
        "bg-[#d4a5a5]/10",
        "bg-[#a8c5b8]/10",
        "bg-[#e8d4b8]/10"
      ]
    },
    "text": {
      "primary": "text-[#3d4a5c]",
      "secondary": "text-[#3d4a5c]/60",
      "muted": "text-[#3d4a5c]/30"
    },
    "button": {
      "primary": "bg-[#3d4a5c] text-[#faf9f7]",
      "secondary": "bg-transparent text-[#3d4a5c] border border-[#3d4a5c]/15",
      "danger": "bg-[#d4a5a5] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "border-2",
      "border-4",
      "shadow-xl",
      "shadow-2xl",
      "bg-black",
      "bg-[#0a0a0a]",
      "bg-red-500",
      "bg-blue-600",
      "bg-green-500",
      "uppercase",
      "tracking-widest",
      "font-black",
      "font-extrabold",
      "text-[#00ffff]",
      "text-[#ff00ff]",
      "rounded-none"
    ],
    "patterns": [
      "^border-[2-4]$",
      "^shadow-(?:xl|2xl)$",
      "^bg-(?:black|\\[#0[0-9a-f]{5}\\])",
      "^bg-(?:red|blue|green|orange|purple)-[4-9]",
      "^font-(?:black|extrabold)$"
    ],
    "reasons": {
      "border-2": "Korean Minimal uses only thin single-pixel borders for delicacy",
      "shadow-xl": "Korean Minimal uses subtle shadows (shadow-sm) to maintain lightness",
      "bg-black": "Korean Minimal uses warm white backgrounds for a gentle atmosphere",
      "uppercase": "Korean Minimal avoids aggressive typography in favor of natural case",
      "rounded-none": "Korean Minimal uses soft rounded corners (rounded-2xl)",
      "font-extrabold": "Korean Minimal prefers light font weights (font-light, font-normal)"
    }
  },
  "required": {
    "button": [
      "rounded-full",
      "font-light",
      "tracking-wide",
      "transition-all",
      "duration-300",
      "ease-in-out"
    ],
    "card": [
      "rounded-2xl",
      "bg-[#faf9f7]",
      "border",
      "border-[#3d4a5c]/10",
      "shadow-sm"
    ],
    "input": [
      "rounded-xl",
      "border",
      "border-[#3d4a5c]/15",
      "bg-[#faf9f7]",
      "text-[#3d4a5c]",
      "font-light",
      "tracking-wide",
      "focus:border-[#3d4a5c]/30",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Korean Minimal Global Styles */

:root {
  --km-slate-blue: #3d4a5c;
  --km-warm-white: #faf9f7;
  --km-blush: #d4a5a5;
  --km-sage: #a8c5b8;
  --km-sand: #e8d4b8;
}

/* Subtle card hover */
.km-card-hover {
  transition: all 0.3s ease;
}
.km-card-hover:hover {
  box-shadow: 0 4px 12px rgba(61, 74, 92, 0.06);
  transform: translateY(-1px);
}

/* Thin divider */
.km-divider {
  height: 1px;
  background-color: rgba(61, 74, 92, 0.1);
}

/* Blush accent */
.km-blush-accent {
  color: var(--km-blush);
}

/* Breathing spacing */
.km-breathe {
  padding: 3rem 2rem;
}

@media (min-width: 768px) {
  .km-breathe {
    padding: 5rem 3rem;
  }
}

/* Gentle focus ring */
.km-focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(212, 165, 165, 0.15);
}
@keyframes korean-minimal-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes korean-minimal-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.korean-minimal-card {
  position: relative;
  overflow: hidden;
}

.korean-minimal-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(61, 74, 92, 0.05), transparent);
  pointer-events: none;
}

.korean-minimal-card:hover::before {
  opacity: 1;
}

.korean-minimal-gradient {
  background: linear-gradient(135deg, #3d4a5c, #d4a5a5);
}

.korean-minimal-gradient-text {
  background: linear-gradient(135deg, #3d4a5c, #d4a5a5);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.korean-minimal-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(61, 74, 92, 0.08);
}

.korean-minimal-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.korean-minimal-animate-in {
  animation: korean-minimal-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 78,
  "contrast": {
    "score": 77,
    "ratio": 6.82,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#3d4a5c",
        "bg": "#faf9f7",
        "ratio": 8.56,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#3d4a5c",
        "bg": "#faf9f7",
        "ratio": 8.56,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#3d4a5c",
        "bg": "#faf9f7",
        "ratio": 8.56,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#3d4a5c",
        "bg": "#faf9f7",
        "ratio": 8.56,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#3d4a5c",
        "bg": "#faf9f7",
        "ratio": 8.56,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#faf9f7",
        "bg": "#3d4a5c",
        "ratio": 8.56,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#3d4a5c",
        "bg": "#d4a5a5",
        "ratio": 4.17,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#3d4a5c",
        "bg": "#d4a5a5",
        "ratio": 4.17,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#3d4a5c",
        "bg": "#a8c5b8",
        "ratio": 4.86,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#3d4a5c",
        "bg": "#a8c5b8",
        "ratio": 4.86,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#3d4a5c",
        "bg": "#e8d4b8",
        "ratio": 6.23,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#3d4a5c",
        "bg": "#e8d4b8",
        "ratio": 6.23,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 80,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-light tracking-wide text-[#3d4a5c]",
    "lineHeight": "not-evaluated"
  },
  "grade": "B"
}
```
