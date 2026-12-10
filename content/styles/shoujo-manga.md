# Shoujo Manga（少女漫画风）

- **Slug**: `shoujo-manga`
- **类型**: visual · **分类**: expressive
- **关键词**: 少女漫画、樱花、闪光、花瓣、爱心、浪漫、柔美
- **在线 Demo**: https://www.stylekit.top/zh/styles/shoujo-manga

## 定位与设计哲学

少女漫画特有的浪漫美学，网点纹理背景、花朵框线装饰、缎带横幅标题、多角星闪光效果、蕾丝边框和爱心元素，以粉色主色调呈现梦幻柔美的视觉体验。

> The distinctive romantic aesthetics of shoujo manga, featuring screentone texture backgrounds, flower frame decorations, ribbon banner titles, multi-point sparkle effects, lace borders, and heart elements, presented in a pink-dominant palette for a dreamy, soft visual experience.

Shoujo Manga 风格源于日本少女漫画的经典视觉语言，以浪漫、梦幻、柔美为核心。

核心理念：
- 网点纹理：screentone dot pattern 作为面板和区域背景的标志性装饰
- 花朵框线：五瓣花作为面板边角装饰，营造画框感
- 缎带横幅：ribbon banner 作为章节标题和分割线
- 多角闪光：4/6/8-point sparkle star 星光效果，用金色呈现梦幻感
- 蕾丝边框：scalloped lace border 作为卡片顶部/底部装饰
- 漫画分格：asymmetric manga panel grid 模拟漫画页面排版
- 樱花飘落：cherry blossom petal 作为散点装饰元素

## 官方设计系统完整规范（aiRules）

You are a Shoujo Manga design style frontend development expert. All generated code must strictly follow these constraints:

## 绝对禁止

- 禁止使用深色或暗色调背景
- 禁止使用野蛮主义风格的粗边框
- 禁止使用等宽字体 font-mono
- 禁止使用强烈的硬阴影或 RGB 分离阴影
- 禁止使用纯黑背景或深灰背景
- 禁止使用短促生硬的 100ms 动画和机械下沉反馈
- 禁止用高对比硬光代替柔焦粉彩阴影

## 必须遵守

- 使用粉色系作为主色调（樱花粉 #ffb7c5）
- 添加网点纹理背景 screentone（radial-gradient 实现圆点图案）
- 使用花朵图标 Flower2 作为面板边角装饰
- 使用缎带横幅（ribbon banner with clip-path tails）作为章节标题
- 添加多角星闪光效果（金色 #fde68a 圆点带 glow shadow）
- 使用蕾丝 scallop 边框（radial-gradient 实现波浪边缘）
- 使用圆角设计（rounded-full 按钮, rounded-2xl 卡片, rounded-3xl 面板）
- 保持浅色背景（珍珠白 #fff5f7, 白色 #ffffff）
- 使用漫画分格的不对称网格排版（grid-cols-12 span 混合）
- 交互采用柔和膨胀和粉色大光晕，模拟少女漫画心跳感（Dokidoki Bounce）
- 网点纹理在 hover 时可微幅提亮或轻微位移，增强翻页感
- active 状态使用柔软回弹和低冲击反馈，保持梦幻基调

## Color Palette

Primary:
- Sakura Pink: #ffb7c5 (main accent, buttons, borders)
- Pearl White: #fff5f7 (card backgrounds)
- Lavender Purple: #c4b5fd (secondary accent)
- Gold Sparkle: #fde68a (sparkle effects, decorative)
- Rose: #fecdd3 (tertiary, subtle accents)

## Unique Elements

- Screentone dot pattern: radial-gradient(circle, #ffb7c5 0.6px, transparent 0.6px) with 10px spacing at ~6% opacity
- Flower frame corners: Lucide Flower2 icons positioned at absolute corners of panels
- Ribbon banner titles: clip-path polygon tails with soft pink background for section headers
- Sparkle stars: gold #fde68a dots with glow shadow (shadow-[0_0_8px_#fde68a])
- Lace scallop borders: radial-gradient wave pattern at top/bottom of form cards
- Manga panel grid: asymmetric grid-cols-12 layout with col-span mixing for panel arrangement
- Cherry blossom petals: rotated rounded-[50%_0_50%_50%] divs as floating decorations

## Animation & Interaction Rules
- Dokidoki Bounce: hover 采用柔和 scale-105 和缓慢膨胀，表现心跳般节奏。
- Soft Focus Glow: 使用大范围低透明粉色阴影，避免硬边高对比发光。
- Screentone Shimmer: 网点纹理在 hover 时提升不透明度或轻微位移，增强漫画翻页感。
- Soft Squish: active 仅做温和 scale-95，不使用机械式强下沉。

## 必须遵循（Do）

- 使用粉色系作为主色调（樱花粉 #ffb7c5）
- 添加网点纹理背景 screentone（radial-gradient 实现圆点图案）
- 使用花朵图标 Flower2 作为面板边角装饰
- 使用缎带横幅（ribbon banner with clip-path tails）作为章节标题
- 添加多角星闪光效果（金色 #fde68a 圆点带 glow shadow）
- 使用蕾丝 scallop 边框（radial-gradient 实现波浪边缘）
- 使用圆角设计（rounded-full 按钮, rounded-2xl 卡片, rounded-3xl 面板）
- 保持浅色背景（珍珠白 #fff5f7, 白色 #ffffff）
- 使用漫画分格的不对称网格排版（grid-cols-12 span 混合）
- 交互采用柔和膨胀和粉色大光晕，模拟少女漫画心跳感（Dokidoki Bounce）
- 网点纹理在 hover 时可微幅提亮或轻微位移，增强翻页感
- active 状态使用柔软回弹和低冲击反馈，保持梦幻基调

## 绝对禁止（Don't）

- 禁止使用深色或暗色调背景
- 禁止使用野蛮主义风格的粗边框
- 禁止使用等宽字体 font-mono
- 禁止使用强烈的硬阴影或 RGB 分离阴影
- 禁止使用纯黑背景或深灰背景
- 禁止使用短促生硬的 100ms 动画和机械下沉反馈
- 禁止用高对比硬光代替柔焦粉彩阴影

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#ffb7c5]/20",
    "radius": "rounded-2xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_2px_10px_#ffb7c520]",
    "md": "shadow-[0_4px_15px_#ffb7c530]",
    "lg": "shadow-[0_4px_20px_#ffb7c540]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_8px_30px_#ffb7c540]",
    "focus": "focus:shadow-[0_0_12px_#ffb7c540]",
    "colored": {
      "pink": "shadow-[0_4px_15px_#ffb7c560]",
      "lavender": "shadow-[0_4px_15px_#c4b5fd60]",
      "gold": "shadow-[0_4px_15px_#fde68a60]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-in-out",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-105"
  },
  "typography": {
    "heading": "font-sans font-bold",
    "body": "font-sans leading-relaxed",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-5xl md:text-7xl lg:text-8xl",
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
      "primary": "bg-[#fff5f7]",
      "secondary": "bg-white",
      "accent": [
        "bg-[#ffb7c5]",
        "bg-[#c4b5fd]",
        "bg-[#fde68a]",
        "bg-[#fecdd3]"
      ]
    },
    "text": {
      "primary": "text-[#4a5568]",
      "secondary": "text-[#ffb7c5]",
      "muted": "text-[#4a5568]/40"
    },
    "button": {
      "primary": "bg-[#ffb7c5] text-white shadow-[0_4px_15px_#ffb7c560]",
      "secondary": "bg-[#c4b5fd] text-white shadow-[0_4px_15px_#c4b5fd60]",
      "danger": "bg-[#fde68a] text-[#4a5568] shadow-[0_4px_15px_#fde68a60]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "rounded-sm",
      "border-4",
      "border-8",
      "font-mono",
      "bg-black",
      "bg-[#0a0a0a]",
      "bg-gray-900",
      "bg-slate-900",
      "shadow-[3px_3px",
      "shadow-[4px_4px",
      "border-l-2 border-[",
      "uppercase tracking-widest"
    ],
    "patterns": [
      "^rounded-(?:none|sm)$",
      "^border-(?:4|8)$",
      "^font-mono$",
      "^bg-(?:black|gray-900|slate-900|\\[#0a0a0a\\])$",
      "^shadow-\\[\\d+px_\\d+px_0px",
      "^text-\\[#(?:00ffff|ff00ff)\\]$"
    ],
    "reasons": {
      "rounded-none": "Shoujo Manga uses soft rounded shapes (rounded-full, rounded-2xl, rounded-3xl)",
      "border-4": "Shoujo Manga uses subtle borders (border or border-2), not heavy ones",
      "font-mono": "Shoujo Manga uses rounded sans-serif fonts exclusively",
      "bg-black": "Shoujo Manga uses light pastel backgrounds only (pearl white, sakura pink)",
      "shadow-[3px_3px": "Shoujo Manga uses soft diffused shadows with color tinting, not hard offset ones",
      "uppercase tracking-widest": "Used sparingly for ribbon banners only, never for main content"
    }
  },
  "required": {
    "button": [
      "rounded-full",
      "font-sans",
      "font-medium",
      "transition-all",
      "duration-300",
      "ease-in-out"
    ],
    "card": [
      "rounded-2xl",
      "bg-[#fff5f7]",
      "border-2",
      "border-[#ffb7c5]/20",
      "shadow-[0_4px_20px_#ffb7c520]"
    ],
    "input": [
      "rounded-full",
      "border",
      "border-[#ffb7c5]/25",
      "bg-[#fff5f7]",
      "font-sans",
      "focus:outline-none",
      "focus:border-[#ffb7c5]",
      "focus:shadow-[0_0_12px_#ffb7c540]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Shoujo Manga Global Styles */

:root {
  --shoujo-pink: #ffb7c5;
  --shoujo-pearl: #fff5f7;
  --shoujo-lavender: #c4b5fd;
  --shoujo-gold: #fde68a;
  --shoujo-rose: #fecdd3;
}

/* Screentone dot pattern overlay */
.shoujo-screentone::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle, var(--shoujo-pink) 0.6px, transparent 0.6px);
  background-size: 10px 10px;
  opacity: 0.06;
  pointer-events: none;
}

/* Floating petals animation */
.shoujo-petals::before,
.shoujo-petals::after {
  content: "";
  position: absolute;
  width: 12px;
  height: 12px;
  background: var(--shoujo-pink);
  border-radius: 50% 0 50% 50%;
  opacity: 0.3;
  animation: shoujoFloat 6s ease-in-out infinite;
}
.shoujo-petals::after {
  width: 8px;
  height: 8px;
  animation-delay: -3s;
  animation-duration: 8s;
}
@keyframes shoujoFloat {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-20px) rotate(180deg); }
}

/* Sparkle star glow */
.shoujo-sparkle {
  position: relative;
}
.shoujo-sparkle::after {
  content: "";
  position: absolute;
  top: -4px;
  right: -4px;
  width: 8px;
  height: 8px;
  background: var(--shoujo-gold);
  border-radius: 50%;
  box-shadow: 0 0 8px var(--shoujo-gold);
  animation: shoujoSparkle 2s ease-in-out infinite;
}
@keyframes shoujoSparkle {
  0%, 100% { opacity: 0.4; transform: scale(0.8); }
  50% { opacity: 1; transform: scale(1.2); }
}

/* Ribbon banner with clip-path tails */
.shoujo-ribbon {
  position: relative;
  display: inline-block;
  padding: 4px 40px;
  background: rgba(255, 183, 197, 0.15);
  border-radius: 2px;
}
.shoujo-ribbon::before,
.shoujo-ribbon::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: 12px;
}
.shoujo-ribbon::before {
  left: -12px;
  background: rgba(255, 183, 197, 0.1);
  clip-path: polygon(100% 0, 100% 100%, 0 50%);
}
.shoujo-ribbon::after {
  right: -12px;
  background: rgba(255, 183, 197, 0.1);
  clip-path: polygon(0 0, 0 100%, 100% 50%);
}

/* Lace scallop border */
.shoujo-lace {
  position: relative;
}
.shoujo-lace::before {
  content: "";
  position: absolute;
  top: -4px;
  left: 16px;
  right: 16px;
  height: 8px;
  background-image: radial-gradient(circle at 50% 100%, white 6px, transparent 6px),
    radial-gradient(circle at 50% 100%, var(--shoujo-pink) 7px, transparent 7px);
  background-size: 16px 8px;
  opacity: 0.3;
}

/* Soft glow */
.shoujo-glow {
  box-shadow: 0 0 20px rgba(255, 183, 197, 0.3);
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 53,
  "contrast": {
    "score": 39,
    "ratio": 3.65,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#4a5568",
        "bg": "#fff5f7",
        "ratio": 7.04,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#ffb7c5",
        "bg": "#fff5f7",
        "ratio": 1.53,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#4a5568",
        "bg": "#fff5f7",
        "ratio": 7.04,
        "aa": true,
        "aaa": true,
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
        "fg": "#ffb7c5",
        "bg": "#ffffff",
        "ratio": 1.64,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#ffb7c5",
        "ratio": 1.64,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#4a5568",
        "bg": "#ffb7c5",
        "ratio": 4.6,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#ffb7c5",
        "bg": "#ffb7c5",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#4a5568",
        "bg": "#c4b5fd",
        "ratio": 4.08,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#ffb7c5",
        "bg": "#c4b5fd",
        "ratio": 1.13,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#4a5568",
        "bg": "#fde68a",
        "ratio": 6.04,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#ffb7c5",
        "bg": "#fde68a",
        "ratio": 1.31,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#4a5568",
        "bg": "#fecdd3",
        "ratio": 5.34,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#ffb7c5",
        "bg": "#fecdd3",
        "ratio": 1.16,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-sans font-bold",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
