# Ghibli Style（吉卜力风格）

- **Slug**: `ghibli-style`
- **类型**: visual · **分类**: expressive
- **关键词**: 吉卜力、宫崎骏、手绘、治愈、自然、梦幻、动画
- **在线 Demo**: https://www.stylekit.top/zh/styles/ghibli-style

## 定位与设计哲学

灵感源自吉卜力工作室动画的设计风格，温暖柔和的色调、手绘质感、自然元素和梦幻氛围，传递治愈与诗意。

> A design style inspired by Studio Ghibli animations, featuring warm soft tones, hand-drawn textures, natural elements, and a dreamy atmosphere that conveys healing and poetry.

Ghibli Style（吉卜力风格）受日本吉卜力工作室动画影响，以温暖、治愈、富有诗意的视觉语言著称。

核心理念：
- 手绘质感：保留手工绘制的温度和不完美
- 自然主题：云朵、森林、天空等自然元素
- 柔和色调：温暖的大地色系和天空色
- 梦幻氛围：创造宁静治愈的视觉体验

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Ghibli Style 设计风格的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止使用过于锐利的边缘
- 禁止使用高对比的刺眼配色
- 禁止使用冰冷的科技感元素
- 禁止过于复杂的动效
- 禁止快速硬切与突兀的高频动效

## 必须遵守

- 使用柔和温暖的色调
- 添加手绘风格的插图或边框
- 融入自然元素（云、树、花）
- 使用圆润柔和的形状
- 添加微妙的纹理效果
- 创造梦幻般的渐变背景
- 交互动效保持微风感（duration-500 到 700，轻微浮动和小角度旋转）

## 配色

主色调：
- 鼠尾草绿: #7cb9a8
- 奶油色: #f4e4bc
- 珊瑚橙: #e8a87c
- 天空蓝: #85cdca
- 玫瑰粉: #c38d94
- 深棕色: #5a4a3a (文字)

## 装饰元素

- 云朵形状
- 柔和的圆形
- 自然图案
- 渐变背景

## Animation & Interaction Rules

- Gentle Breeze: 悬停动画需轻柔克制，可使用微小浮动与低角度旋转（约 1deg 内）模拟自然风感。
- Watercolor Glow: 阴影应使用本体色的柔和扩散（如鼠尾草绿系），避免厚重黑影破坏水彩质地。
- Soft Cushion: 点击反馈使用温和按压（如 `active:scale-[0.98]`），避免机械式快速收缩。
- Magic Longing: 交互节奏建议 `duration-500` 到 `duration-700`，搭配 `ease-in-out` 保持童话般从容。

## Layout & Spacing
- Section padding: py-16 md:py-24
- Card padding: p-6 md:p-8
- Gap between cards: gap-6 md:gap-8
- Max content width: max-w-6xl mx-auto

## Responsive Design
- Mobile-first approach with Tailwind breakpoints
- Stack elements vertically on mobile (flex-col), row on desktop (md:flex-row)
- Reduce font sizes on mobile: text-3xl md:text-5xl for headings
- Touch-friendly targets: min 44px for interactive elements

## Self-Check Verification
After generating code, verify:
1. All interactive elements have hover/focus/active states
2. Color contrast meets WCAG 2.1 AA (4.5:1 for text)
3. Layout is responsive across breakpoints
4. Typography hierarchy is clear (h1 > h2 > h3 > body)
5. Spacing is consistent using the defined scale
6. All animations respect prefers-reduced-motion

## 必须遵循（Do）

- 使用柔和温暖的色调
- 添加手绘风格的插图或边框
- 融入自然元素（云、树、花）
- 使用圆润柔和的形状
- 添加微妙的纹理效果
- 创造梦幻般的渐变背景
- 交互动效保持微风感（duration-500 到 700，轻微浮动和小角度旋转）

## 绝对禁止（Don't）

- 禁止使用过于锐利的边缘
- 禁止使用高对比的刺眼配色
- 禁止使用冰冷的科技感元素
- 禁止过于复杂的动效
- 禁止快速硬切与突兀的高频动效

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#7cb9a8]/40",
    "radius": "rounded-2xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_2px_8px_rgba(124,185,168,0.15)]",
    "md": "shadow-[0_4px_16px_rgba(124,185,168,0.2)]",
    "lg": "shadow-[0_8px_32px_rgba(124,185,168,0.25)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_8px_24px_rgba(124,185,168,0.3)]",
    "focus": "focus:shadow-[0_4px_16px_rgba(124,185,168,0.25)]",
    "colored": {
      "sage": "shadow-[0_4px_16px_rgba(124,185,168,0.25)]",
      "cream": "shadow-[0_4px_16px_rgba(244,228,188,0.3)]",
      "brown": "shadow-[0_4px_16px_rgba(139,115,85,0.2)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-out",
    "active": "active:scale-[0.98]",
    "hoverScale": "hover:scale-[1.02]"
  },
  "typography": {
    "heading": "font-sans font-semibold tracking-normal",
    "body": "font-sans",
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
    "section": "py-12 md:py-20 lg:py-28",
    "container": "px-4 md:px-8 lg:px-12",
    "card": "p-5 md:p-8",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#f4e4bc]",
      "secondary": "bg-[#7cb9a8]",
      "accent": [
        "bg-[#7cb9a8]",
        "bg-[#e8c07a]",
        "bg-[#d4a574]",
        "bg-[#8fb996]"
      ]
    },
    "text": {
      "primary": "text-[#3a3226]",
      "secondary": "text-[#5a4f42]",
      "muted": "text-[#8a7a6a]"
    },
    "button": {
      "primary": "bg-[#7cb9a8] text-white",
      "secondary": "bg-[#f4e4bc] text-[#3a3226] border border-[#7cb9a8]/40",
      "danger": "bg-[#c75050] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "border-black",
      "border-4",
      "shadow-[2px_2px_0px",
      "shadow-[4px_4px_0px",
      "shadow-[8px_8px_0px",
      "bg-[#ff006e]",
      "bg-[#ff71ce]",
      "bg-[#01cdfe]",
      "bg-[#00ff00]",
      "text-[#ff006e]",
      "text-[#ff71ce]",
      "font-black",
      "bg-black",
      "bg-[#1a1a2e]"
    ],
    "patterns": [
      "^rounded-none$",
      "^shadow-\\[\\d+px_\\d+px_0px",
      "^bg-(?:black|\\[#(?:ff006e|ff71ce|01cdfe|00ff00)\\])",
      "^border-(?:black|4)$"
    ],
    "reasons": {
      "rounded-none": "Ghibli style uses soft rounded shapes (rounded-2xl) for a warm feel",
      "border-black": "Ghibli style uses subtle earth-toned borders, not harsh black",
      "shadow-[4px_4px_0px": "Ghibli style uses soft diffused shadows, not hard-edge",
      "bg-[#ff71ce]": "Ghibli style uses warm earth tones (sage, cream), not neon colors"
    }
  },
  "required": {
    "button": [
      "rounded-2xl",
      "transition-all",
      "duration-300",
      "font-medium"
    ],
    "card": [
      "rounded-3xl",
      "bg-[#faf5eb]"
    ],
    "input": [
      "rounded-xl",
      "border-2",
      "border-[#8B7355]/30",
      "bg-[#faf5eb]",
      "text-[#5a4a3a]",
      "focus:shadow-[0_0_12px_rgba(139,115,85,0.2)]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Ghibli Style 全局样式 */

:root {
  --ghibli-sage: #7cb9a8;
  --ghibli-cream: #f4e4bc;
  --ghibli-coral: #e8a87c;
  --ghibli-sky: #85cdca;
  --ghibli-rose: #c38d94;
  --ghibli-brown: #5a4a3a;
}

/* 柔和渐变背景 */
.ghibli-sky-gradient {
  background: linear-gradient(180deg, #87ceeb 0%, #b4e4f5 50%, #f4e4bc 100%);
}

/* 手绘风格边框 */
.ghibli-border {
  border: 2px solid rgba(212, 196, 154, 0.5);
  border-radius: 1.5rem;
}

/* 云朵样式 */
.ghibli-cloud {
  background: rgba(255, 255, 255, 0.5);
  border-radius: 9999px;
  filter: blur(4px);
}

/* 柔和阴影 */
.ghibli-shadow {
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
}
@keyframes ghibli-style-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes ghibli-style-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.ghibli-style-card {
  position: relative;
  overflow: hidden;
}

.ghibli-style-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(124, 185, 168, 0.05), transparent);
  pointer-events: none;
}

.ghibli-style-card:hover::before {
  opacity: 1;
}

.ghibli-style-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(124, 185, 168, 0.08);
}

.ghibli-style-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.ghibli-style-animate-in {
  animation: ghibli-style-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 59,
  "contrast": {
    "score": 49,
    "ratio": 5.06,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#3a3226",
        "bg": "#f4e4bc",
        "ratio": 10.02,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#5a4f42",
        "bg": "#f4e4bc",
        "ratio": 6.33,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#8a7a6a",
        "bg": "#f4e4bc",
        "ratio": 3.29,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#3a3226",
        "bg": "#7cb9a8",
        "ratio": 5.63,
        "aa": true,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#5a4f42",
        "bg": "#7cb9a8",
        "ratio": 3.56,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#7cb9a8",
        "ratio": 2.24,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#3a3226",
        "bg": "#7cb9a8",
        "ratio": 5.63,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#5a4f42",
        "bg": "#7cb9a8",
        "ratio": 3.56,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#3a3226",
        "bg": "#e8c07a",
        "ratio": 7.36,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 2"
      },
      {
        "fg": "#5a4f42",
        "bg": "#e8c07a",
        "ratio": 4.66,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#3a3226",
        "bg": "#d4a574",
        "ratio": 5.67,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#5a4f42",
        "bg": "#d4a574",
        "ratio": 3.58,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#3a3226",
        "bg": "#8fb996",
        "ratio": 5.74,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#5a4f42",
        "bg": "#8fb996",
        "ratio": 3.63,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 82,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-sans font-semibold tracking-normal",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
