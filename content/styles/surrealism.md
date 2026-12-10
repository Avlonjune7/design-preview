# Surrealism（超现实主义风）

- **Slug**: `surrealism`
- **类型**: visual · **分类**: expressive
- **关键词**: 超现实、梦境、潜意识、达利、马格里特、奇幻
- **在线 Demo**: https://www.stylekit.top/zh/styles/surrealism

## 定位与设计哲学

灵感源自Dali等超现实主义大师，梦境般的场景构成、不合逻辑的空间关系、融化变形的形态和意想不到的色彩组合，营造神秘而引人入胜的视觉体验。

> Inspired by surrealist masters like Dali -- dreamlike scene compositions, illogical spatial relationships, melting and morphing forms, and unexpected color combinations create a mysterious and captivating visual experience.

Surrealism（超现实主义）是20世纪初的艺术运动，致力于释放潜意识的创造力，打破理性与非理性的界限。

核心理念：
- 梦境逻辑：超越现实的视觉叙事
- 意外并置：不相关元素的奇妙组合
- 变形流动：融化、扭曲的形态
- 潜意识探索：深层心理的视觉表达

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Surrealism 设计风格的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止使用过于明亮的纯色
- 禁止使用严格对称的网格布局
- 禁止使用现代简约的无装饰设计
- 禁止使用刺眼的霓虹色彩
- 禁止使用 `hover:scale-105`（超现实主义使用 `skew` 和 `rotate` 扭曲现实，不是放大）
- 禁止使用黑色投影（Abyssal Glow 使用玫瑰/金色漫射光晕，黑色阴影会破坏梦境感）
- 禁止使用 `duration-200` 或更短的过渡（Timeless Easing 要求 `duration-700` 以上——梦境时间是弹性的）
- 禁止在卡片装饰光球上使用 `transition-none`（Color Melting 需要缓慢的 `duration-[2000ms]` 扩散）

## 必须遵守

- 使用午夜蓝和沙漠金的配色
- 创造梦境般的柔和渐变
- 使用意想不到的元素组合
- 添加柔和的阴影营造深度
- 使用衬线字体和斜体
- 保持神秘而优雅的氛围
- Dream-like Distortion: hover applies subtle geometric reality-bending `hover:skew-x-2 hover:-rotate-1` — as if the element is being pulled through a dream portal
- Timeless Easing: all transitions use `duration-700 ease-in-out` or `duration-1000 ease-in-out` — surrealist time is elastic, never hurried
- Abyssal Glow: hover shadow uses large diffuse rose/gold `hover:shadow-[0_0_50px_rgba(195,141,148,0.3)]` — light emerges from deep within, never black drop shadows
- Color Melting: blurred orb decorations expand on hover `group-hover:scale-150 transition-transform duration-[2000ms]` — colors slowly bleed and melt across the canvas

## 配色

主色调：
- 午夜蓝: #1a1a3e
- 沙漠金: #d4a574
- 玫瑰粉: #c38d94
- 奶油白: #f0ece4

## 特殊元素

- 模糊光晕背景装饰
- 非对称布局和有机形状
- 柔和的过渡动画 (duration-500)
- 意想不到的颜色渐变组合

## Animation & Interaction Rules

- Dream-like Distortion: Hover applies geometric reality-bending `hover:skew-x-2 hover:-rotate-1` — as if the element is being pulled through a dream portal. Never use `hover:scale-105` alone; distortion (skew/rotate) is how surrealism deforms reality.
- Timeless Easing: All transitions use `duration-700 ease-in-out` minimum, preferring `duration-1000 ease-in-out` — surrealist time is elastic. Never use `duration-200` or faster; urgency is a rational concept.
- Abyssal Glow: Hover shadow uses large diffuse rose/gold `hover:shadow-[0_0_50px_rgba(195,141,148,0.3)]` — light wells up from within the dream. Never use black drop shadows; they belong to the rational world.
- Color Melting: Blurred orb decorations slowly expand `group-hover:scale-150 transition-transform duration-[2000ms] ease-in-out` — colors bleed across the canvas over 2 full seconds. The expanding underline `group-hover:w-full transition-all duration-1000` and heading `group-hover:tracking-widest transition-all duration-1000` melt together.

## 必须遵循（Do）

- 使用午夜蓝和沙漠金的配色
- 创造梦境般的柔和渐变
- 使用意想不到的元素组合
- 添加柔和的阴影营造深度
- 使用衬线字体和斜体
- 保持神秘而优雅的氛围
- Dream-like Distortion: hover applies subtle geometric reality-bending `hover:skew-x-2 hover:-rotate-1` — as if the element is being pulled through a dream portal
- Timeless Easing: all transitions use `duration-700 ease-in-out` or `duration-1000 ease-in-out` — surrealist time is elastic, never hurried
- Abyssal Glow: hover shadow uses large diffuse rose/gold `hover:shadow-[0_0_50px_rgba(195,141,148,0.3)]` — light emerges from deep within, never black drop shadows
- Color Melting: blurred orb decorations expand on hover `group-hover:scale-150 transition-transform duration-[2000ms]` — colors slowly bleed and melt across the canvas

## 绝对禁止（Don't）

- 禁止使用过于明亮的纯色
- 禁止使用严格对称的网格布局
- 禁止使用现代简约的无装饰设计
- 禁止使用刺眼的霓虹色彩
- 禁止使用 `hover:scale-105`（超现实主义使用 `skew` 和 `rotate` 扭曲现实，不是放大）
- 禁止使用黑色投影（Abyssal Glow 使用玫瑰/金色漫射光晕，黑色阴影会破坏梦境感）
- 禁止使用 `duration-200` 或更短的过渡（Timeless Easing 要求 `duration-700` 以上——梦境时间是弹性的）
- 禁止在卡片装饰光球上使用 `transition-none`（Color Melting 需要缓慢的 `duration-[2000ms]` 扩散）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#d4a574]/30",
    "radius": "rounded-2xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-md",
    "md": "shadow-lg",
    "lg": "shadow-xl",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_12px_40px_rgba(26,26,62,0.2)]",
    "focus": "focus:shadow-[0_0_16px_rgba(195,141,148,0.3)]",
    "colored": {
      "midnight": "shadow-[0_8px_30px_rgba(26,26,62,0.3)]",
      "rose": "shadow-[0_8px_30px_rgba(195,141,148,0.3)]",
      "gold": "shadow-[0_8px_30px_rgba(212,165,116,0.3)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-500 ease-in-out",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-105",
    "hoverTranslate": "hover:-translate-y-1"
  },
  "typography": {
    "heading": "font-serif italic",
    "body": "font-serif",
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
      "primary": "bg-[#f0ece4]",
      "secondary": "bg-[#1a1a3e]",
      "accent": [
        "bg-[#d4a574]",
        "bg-[#c38d94]",
        "bg-[#4a3f6b]"
      ]
    },
    "text": {
      "primary": "text-[#1a1a3e]",
      "secondary": "text-[#d4a574]",
      "muted": "text-[#1a1a3e]/60"
    },
    "button": {
      "primary": "bg-gradient-to-r from-[#1a1a3e] to-[#c38d94] text-[#f0ece4]",
      "secondary": "bg-[#d4a574]/20 text-[#1a1a3e] border border-[#1a1a3e]/30"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "bg-white",
      "bg-gray-50",
      "shadow-[0_0_16px_rgba(255,0,255",
      "text-[#ff00ff]",
      "text-[#00ffff]",
      "border-[#ff00ff]",
      "uppercase tracking-widest",
      "font-bold"
    ],
    "patterns": [
      "^bg-(?:white|gray-5)",
      "^text-\\[#(?:ff00ff|00ffff|00ff00)",
      "^shadow-\\[0_0_\\d+px_rgba\\((?:255,0,255|0,255,255)"
    ],
    "reasons": {
      "bg-white": "Surrealism uses warm cream tones, not pure white",
      "text-[#ff00ff]": "Surrealism uses muted, dreamlike tones, not neon",
      "rounded-none": "Surrealism uses soft, organic shapes",
      "font-bold": "Surrealism prefers elegant serif italic over bold text"
    }
  },
  "required": {
    "button": [
      "rounded-lg",
      "font-serif",
      "italic",
      "transition-all",
      "duration-500",
      "ease-in-out"
    ],
    "card": [
      "rounded-2xl",
      "bg-gradient-to-br",
      "from-[#f0ece4]",
      "to-[#f0ece4]/80",
      "border",
      "border-[#d4a574]/30",
      "shadow-lg"
    ],
    "input": [
      "rounded-lg",
      "border",
      "border-[#d4a574]/40",
      "bg-[#f0ece4]",
      "text-[#1a1a3e]",
      "focus:border-[#c38d94]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Surrealism 全局样式 */

:root {
  --sr-midnight: #1a1a3e;
  --sr-gold: #d4a574;
  --sr-rose: #c38d94;
  --sr-cream: #f0ece4;
}

/* 梦境模糊光晕 */
.sr-dream-glow {
  box-shadow:
    0 0 40px rgba(212, 165, 116, 0.2),
    0 0 80px rgba(195, 141, 148, 0.1);
}

/* 超现实渐变 */
.sr-gradient {
  background: linear-gradient(
    135deg,
    var(--sr-midnight) 0%,
    #2a2a5e 40%,
    var(--sr-rose) 70%,
    var(--sr-gold) 100%
  );
}

/* 融化效果 */
.sr-melt {
  border-radius: 30% 70% 70% 30% / 30% 30% 70% 70%;
}

/* 飘浮阴影 */
.sr-float-shadow {
  box-shadow:
    0 20px 60px rgba(26, 26, 62, 0.3),
    0 0 40px rgba(195, 141, 148, 0.15);
}
@keyframes surrealism-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes surrealism-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.surrealism-card {
  position: relative;
  overflow: hidden;
}

.surrealism-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(26, 26, 62, 0.05), transparent);
  pointer-events: none;
}

.surrealism-card:hover::before {
  opacity: 1;
}

.surrealism-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(26, 26, 62, 0.08);
}

.surrealism-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.surrealism-animate-in {
  animation: surrealism-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 57,
  "contrast": {
    "score": 48,
    "ratio": 5.49,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#1a1a3e",
        "bg": "#f0ece4",
        "ratio": 14.13,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#d4a574",
        "bg": "#f0ece4",
        "ratio": 1.89,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#1a1a3e",
        "bg": "#f0ece4",
        "ratio": 14.13,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#1a1a3e",
        "bg": "#1a1a3e",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#d4a574",
        "bg": "#1a1a3e",
        "ratio": 7.48,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#1a1a3e",
        "bg": "#d4a574",
        "ratio": 7.48,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 1"
      },
      {
        "fg": "#d4a574",
        "bg": "#d4a574",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#1a1a3e",
        "bg": "#c38d94",
        "ratio": 5.99,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#d4a574",
        "bg": "#c38d94",
        "ratio": 1.25,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#1a1a3e",
        "bg": "#4a3f6b",
        "ratio": 1.76,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#d4a574",
        "bg": "#4a3f6b",
        "ratio": 4.26,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 77,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif italic",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
