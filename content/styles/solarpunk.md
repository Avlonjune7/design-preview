# Solarpunk（太阳朋克）

- **Slug**: `solarpunk`
- **类型**: visual · **分类**: modern
- **关键词**: 太阳朋克、生态未来、可持续、绿色科技、乌托邦、自然
- **在线 Demo**: https://www.stylekit.top/zh/styles/solarpunk

## 定位与设计哲学

乐观的生态未来主义风格，融合自然与科技的和谐美学。有机曲线、植物元素、温暖渐变、柔和圆角。适合环保、可持续发展、绿色科技产品。

> An optimistic eco-futurism style blending nature and technology in harmonious aesthetics. Organic curves, plant elements, warm gradients, and soft rounded corners. Ideal for eco-friendly, sustainable development, and green tech products.

Solarpunk 风格源自对未来的乐观想象，描绘人与自然和谐共存的世界。通过有机曲线、植物元素和温暖色调传递希望与生机。

核心理念：
- 自然融合：将植物与科技元素有机结合
- 温暖色调：叶绿、金黄、天蓝构成温暖调色板
- 有机曲线：使用柔和圆角和流动线条
- 乐观情感：明亮、清新、充满生命力的视觉语言

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

STYLE: Solarpunk
TYPE: Eco-futurism organic interface

## 必须遵守

- 背景使用温暖浅色 bg-[#fef3c7] 或 bg-green-50
- 主色调使用叶绿 text-green-400 或 bg-green-400
- 强调色使用金黄 text-amber-400 或 bg-amber-400
- 使用大圆角 rounded-2xl 或 rounded-3xl 体现有机感
- 使用温暖渐变 bg-gradient-to-br from-green-400 to-amber-400
- 卡片添加植物主题装饰元素
- 使用柔和阴影 shadow-lg shadow-green-200/50

## 绝对禁止

- 禁止使用纯黑背景或暗色主题
- 禁止使用尖锐直角 rounded-none
- 禁止使用冷酷工业风元素
- 禁止使用高对比度霓虹发光效果
- 禁止使用反乌托邦、废土元素
- 禁止使用灰暗压抑的配色方案

COLOR RULES:
- Primary: Leaf Green (#4ade80)
- Secondary: Solar Gold (#fbbf24)
- Accent: Sky Blue (#38bdf8)
- Background: Warm cream (#fef3c7) or green-50
- Text: Dark green or gray-800
- Borders: Green-200 with subtle tint

SPECIAL EFFECTS:
- Organic gradient decorations
- Subtle backdrop blur for depth
- Hover lift with shadow enhancement
- Smooth transitions duration-300

## Animation & Interaction Rules

- Phototropic Lift: 元素悬停时以上浮加微倾斜模拟向光生长，幅度保持轻微避免失稳。
- Solar Flare: 主按钮 hover 时从绿色向暖金提亮，并释放更大暖色光晕。
- Organic Unfolding: 装饰斑块和叶形元素用较长时长展开，推荐 duration-700 与 ease-in-out。
- Soft Glass Resonance: active 状态优先通过透明度和阴影密度变化反馈，不使用机械硬压感。

## 必须遵循（Do）

- 背景使用温暖浅色 bg-[#fef3c7] 或 bg-green-50
- 主色调使用叶绿 text-green-400 或 bg-green-400
- 强调色使用金黄 text-amber-400 或 bg-amber-400
- 使用大圆角 rounded-2xl 或 rounded-3xl 体现有机感
- 使用温暖渐变 bg-gradient-to-br from-green-400 to-amber-400
- 卡片添加植物主题装饰元素
- 使用柔和阴影 shadow-lg shadow-green-200/50

## 绝对禁止（Don't）

- 禁止使用纯黑背景或暗色主题
- 禁止使用尖锐直角 rounded-none
- 禁止使用冷酷工业风元素
- 禁止使用高对比度霓虹发光效果
- 禁止使用反乌托邦、废土元素
- 禁止使用灰暗压抑的配色方案

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-green-200",
    "radius": "rounded-2xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-md shadow-green-100/40",
    "md": "shadow-lg shadow-green-200/40",
    "lg": "shadow-xl shadow-green-200/50",
    "none": "shadow-none",
    "hover": "shadow-xl shadow-green-300/50",
    "focus": "shadow-lg shadow-green-200/40",
    "colored": {
      "green": "shadow-lg shadow-green-300/50",
      "amber": "shadow-lg shadow-amber-300/50",
      "sky": "shadow-lg shadow-sky-300/50"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-105"
  },
  "typography": {
    "heading": "font-bold",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-8xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-16 md:py-24",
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
      "primary": "bg-[#f0fdf4]",
      "secondary": "bg-[#fef3c7]",
      "accent": [
        "bg-green-400",
        "bg-amber-400",
        "bg-sky-400"
      ]
    },
    "text": {
      "primary": "text-gray-800",
      "secondary": "text-green-700",
      "muted": "text-gray-500"
    },
    "button": {
      "primary": "bg-gradient-to-r from-green-400 to-emerald-500 text-white",
      "secondary": "bg-transparent text-green-600 border-2 border-green-400",
      "danger": "bg-red-400 text-white shadow-lg shadow-red-200/50"
    }
  },
  "forbidden": {
    "classes": [
      "bg-black",
      "bg-gray-950",
      "bg-gray-900",
      "bg-[#0a0a0f]",
      "rounded-none",
      "rounded-sm",
      "text-cyan-400",
      "shadow-[0_0_20px"
    ],
    "patterns": [
      "^bg-gray-9",
      "^bg-black",
      "^rounded-none",
      "^rounded-sm$",
      "shadow-\\[0_0_\\d+px_rgba"
    ],
    "reasons": {
      "bg-black": "Solarpunk uses warm, light backgrounds only",
      "bg-gray-950": "Dark backgrounds violate the optimistic eco aesthetic",
      "rounded-none": "Use organic rounded corners (rounded-2xl or rounded-3xl)",
      "rounded-sm": "Corners too sharp for organic Solarpunk style"
    }
  },
  "required": {
    "button": [
      "rounded-2xl",
      "font-medium",
      "transition-all",
      "duration-300"
    ],
    "card": [
      "bg-white/80",
      "border",
      "border-green-200",
      "rounded-3xl"
    ],
    "input": [
      "bg-white/80",
      "border",
      "border-green-200",
      "rounded-2xl",
      "text-gray-800",
      "focus:border-green-400",
      "focus:shadow-lg",
      "focus:shadow-green-200/40"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Solarpunk Global Styles */
@layer base {
  body {
    @apply bg-[#f0fdf4] text-gray-800 antialiased;
    background-image:
      radial-gradient(circle at 20% 80%, rgba(74, 222, 128, 0.08) 0%, transparent 50%),
      radial-gradient(circle at 80% 20%, rgba(251, 191, 36, 0.06) 0%, transparent 50%);
  }

  h1, h2, h3 {
    @apply text-green-800;
  }

  ::selection {
    @apply bg-green-200 text-green-900;
  }
}

@keyframes sway {
  0%, 100% { transform: rotate(-1deg); }
  50% { transform: rotate(1deg); }
}
/* Solarpunk Design Tokens */
:root {
  --solarpunk-primary: #4ade80;
  --solarpunk-secondary: #fbbf24;
  --solarpunk-accent: #38bdf8;
  --solarpunk-glow: rgba(74, 222, 128, 0.3);
}

.solarpunk-card {
  position: relative;
  overflow: hidden;
}

.solarpunk-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(74, 222, 128, 0.05), transparent);
  pointer-events: none;
}

.solarpunk-card:hover::before {
  opacity: 1;
}

.solarpunk-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(74, 222, 128, 0.08);
}

.solarpunk-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.solarpunk-animate-in {
  animation: solarpunk-fade-in 0.5s ease-out both;
}

.solarpunk-focus { outline: 2px solid var(--solarpunk-primary, currentColor); outline-offset: 2px; }
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 76,
  "contrast": {
    "score": 70,
    "ratio": 4.62,
    "meetsAA": true,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#6b7280",
        "bg": "#f0fdf4",
        "ratio": 4.62,
        "aa": true,
        "aaa": false,
        "context": "Muted text on background"
      }
    ]
  },
  "readability": {
    "score": 90,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-bold",
    "lineHeight": "not-evaluated"
  },
  "grade": "B"
}
```
