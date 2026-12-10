# Masonry Flow（瀑布流布局）

- **Slug**: `masonry-flow`
- **类型**: layout · **分类**: modern
- **关键词**: 瀑布流、Pinterest、不等高、图片墙、作品集、gallery
- **在线 Demo**: https://www.stylekit.top/zh/styles/masonry-flow

## 定位与设计哲学

Pinterest 风格的不等高卡片瀑布流布局，通过 CSS columns 或 masonry grid 实现自然流动的视觉效果，适合图片展示、作品集、社交媒体。

> Pinterest-style masonry layout with variable-height cards, achieved through CSS columns or masonry grid for a naturally flowing visual effect. Ideal for image galleries, portfolios, and social media.

Masonry Flow（瀑布流布局）是一种模仿砖墙砌筑方式的布局，卡片按列排列，高度不一，形成自然流动的视觉效果。

核心理念：
- 自然流动：内容高度由内容本身决定，无需强制等高
- 空间利用：最大化利用可视区域，减少留白浪费
- 视觉节奏：不规则高度创造有趣的视觉韵律
- 无限滚动：天然适合加载更多内容的交互模式

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

You are a frontend expert specializing in Masonry Flow layout. All generated code must strictly follow these constraints:

## 必须遵守

- 使用 CSS columns 实现简单瀑布流 columns-2 md:columns-3 lg:columns-4
- 或使用 CSS Grid masonry（需浏览器支持）grid-rows-[masonry]
- 卡片添加 break-inside-avoid 防止内容断裂
- 统一卡片宽度，高度自适应内容
- 保持列间距一致 gap-4 或 gap-6
- 添加加载动画和懒加载图片
- 响应式调整列数 columns-1 sm:columns-2 lg:columns-3
- 卡片使用 group 类，图片在 overflow-hidden 内 group-hover:scale-105 duration-700 ease-out（Confined Zoom，永不突破容器）
- 卡片悬浮：hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,0,0,0.08)]（Subtle Elevation，轻盈不打断瀑布流视觉连贯性）
- 操作按钮 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300（Overlay Reveal，遮罩抽屉浮现）
- filter 筛选按钮 duration-200 确保即时响应（Action Snappiness）

## 绝对禁止

- 禁止强制所有卡片等高（失去瀑布流特色）
- 禁止卡片宽度不一致
- 禁止间距不统一
- 禁止忽略图片加载状态
- 禁止在小屏幕使用过多列数
- 禁止图片放大突破 overflow-hidden 容器（Confined Zoom 必须保持边界）
- 禁止卡片使用生硬的深色边框作为 hover 反馈（用阴影和位移代替）
- 禁止 hover 位移超过 -translate-y-1（过大的浮起会打断瀑布流视觉连贯性）

## Absolute Prohibitions

- Do NOT make all cards the same height (defeats masonry purpose)
- Do NOT use inconsistent card widths
- Do NOT use inconsistent gaps
- Do NOT ignore image loading states
- Do NOT use too many columns on mobile

## Layout Structure

Container:
- columns-1 sm:columns-2 lg:columns-3 xl:columns-4
- gap-4 (use column-gap and margin-bottom)

Card:
- break-inside-avoid
- mb-4 (margin bottom for spacing)
- rounded-xl overflow-hidden
- Full width within column

## Image Handling

- Always use aspect-ratio or height constraints
- Add loading="lazy" for performance
- Show placeholder during load
- Use object-cover for consistent fit

## Responsive

Mobile (< 640px): columns-1
Tablet (640px - 1024px): columns-2
Desktop (1024px+): columns-3 or columns-4

## Animation & Interaction Rules

- Confined Zoom: 图片缩放必须发生在 overflow-hidden 容器内，推荐 group-hover:scale-105 + duration-700。
- Subtle Elevation: hover 位移控制在 -translate-y-1，并用弥散阴影而非硬边框表达聚焦。
- Overlay Reveal: 图片覆盖层和操作按钮使用 opacity + translate 的组合渐显，不改变卡片主尺寸。
- Action Snappiness: 顶部筛选和分类按钮使用 duration-200，确保快速切换反馈。

## Self-Check

## 必须遵循（Do）

- 使用 CSS columns 实现简单瀑布流 columns-2 md:columns-3 lg:columns-4
- 或使用 CSS Grid masonry（需浏览器支持）grid-rows-[masonry]
- 卡片添加 break-inside-avoid 防止内容断裂
- 统一卡片宽度，高度自适应内容
- 保持列间距一致 gap-4 或 gap-6
- 添加加载动画和懒加载图片
- 响应式调整列数 columns-1 sm:columns-2 lg:columns-3
- 卡片使用 group 类，图片在 overflow-hidden 内 group-hover:scale-105 duration-700 ease-out（Confined Zoom，永不突破容器）
- 卡片悬浮：hover:-translate-y-1 hover:shadow-[0_15px_30px_rgba(0,0,0,0.08)]（Subtle Elevation，轻盈不打断瀑布流视觉连贯性）
- 操作按钮 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300（Overlay Reveal，遮罩抽屉浮现）
- filter 筛选按钮 duration-200 确保即时响应（Action Snappiness）

## 绝对禁止（Don't）

- 禁止强制所有卡片等高（失去瀑布流特色）
- 禁止卡片宽度不一致
- 禁止间距不统一
- 禁止忽略图片加载状态
- 禁止在小屏幕使用过多列数
- 禁止图片放大突破 overflow-hidden 容器（Confined Zoom 必须保持边界）
- 禁止卡片使用生硬的深色边框作为 hover 反馈（用阴影和位移代替）
- 禁止 hover 位移超过 -translate-y-1（过大的浮起会打断瀑布流视觉连贯性）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-0",
    "color": "border-zinc-200",
    "radius": "rounded-xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-sm",
    "md": "shadow-md",
    "lg": "shadow-lg",
    "none": "shadow-none",
    "hover": "hover:shadow-lg",
    "focus": "focus:shadow-md",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-300",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-[1.02]",
    "hoverTranslate": "hover:-translate-y-1"
  },
  "typography": {
    "heading": "font-semibold tracking-tight",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-3xl md:text-4xl lg:text-5xl",
      "h1": "text-2xl md:text-3xl",
      "h2": "text-xl md:text-2xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-8 md:py-12 lg:py-16",
    "container": "px-4 md:px-6 lg:px-8",
    "card": "p-4 md:p-5",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-zinc-50",
      "secondary": "bg-white",
      "accent": [
        "bg-[#e94560]",
        "bg-[#16c79a]",
        "bg-[#ffd460]",
        "bg-[#7579e7]"
      ]
    },
    "text": {
      "primary": "text-zinc-900",
      "secondary": "text-zinc-600",
      "muted": "text-zinc-400"
    },
    "button": {
      "primary": "bg-zinc-900 text-white",
      "secondary": "bg-zinc-100 text-zinc-700"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "border-2",
      "border-4",
      "border-8",
      "shadow-[",
      "font-black"
    ],
    "patterns": [
      "^border-[248]",
      "^shadow-\\["
    ],
    "reasons": {
      "rounded-none": "Masonry Flow uses rounded corners (rounded-xl) for soft card aesthetics",
      "border-4": "Masonry Flow uses borderless or very subtle borders",
      "font-black": "Masonry Flow uses semibold weight, not black"
    }
  },
  "required": {
    "button": [
      "rounded-lg",
      "font-medium",
      "transition-colors"
    ],
    "card": [
      "break-inside-avoid",
      "rounded-xl",
      "overflow-hidden",
      "bg-white"
    ],
    "input": [
      "rounded-full",
      "bg-zinc-100",
      "border-0",
      "focus:outline-none",
      "focus:ring-2",
      "focus:ring-zinc-900/10",
      "transition-all"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Masonry Flow Global Styles */

/* CSS Columns based masonry */
.masonry-grid {
  columns: 1;
  column-gap: 1rem;
}

@media (min-width: 640px) {
  .masonry-grid {
    columns: 2;
  }
}

@media (min-width: 1024px) {
  .masonry-grid {
    columns: 3;
  }
}

@media (min-width: 1280px) {
  .masonry-grid {
    columns: 4;
  }
}

/* Prevent card breaking */
.masonry-item {
  break-inside: avoid;
  margin-bottom: 1rem;
}

/* Card hover effects */
.masonry-item {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.masonry-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1);
}

/* Image loading placeholder */
.masonry-item img {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}

@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* Loaded state */
.masonry-item img.loaded {
  background: none;
  animation: none;
}
/* Masonry Flow Design Tokens */
:root {
  --masonry-flow-primary: #1a1a2e;
  --masonry-flow-secondary: #f5f5f5;
  --masonry-flow-accent: #e94560;
  --masonry-flow-glow: rgba(26, 26, 46, 0.3);
}

.masonry-flow-card {
  position: relative;
  overflow: hidden;
}

.masonry-flow-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(26, 26, 46, 0.05), transparent);
  pointer-events: none;
}

.masonry-flow-card:hover::before {
  opacity: 1;
}

.masonry-flow-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(26, 26, 46, 0.08);
}

.masonry-flow-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.masonry-flow-animate-in {
  animation: masonry-flow-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 87,
  "contrast": {
    "score": 92,
    "ratio": 10.92,
    "meetsAA": true,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#18181b",
        "bg": "#ffffff",
        "ratio": 17.72,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#ffffff",
        "bg": "#18181b",
        "ratio": 17.72,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#18181b",
        "bg": "#e94560",
        "ratio": 4.63,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#18181b",
        "bg": "#16c79a",
        "ratio": 8.16,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 2"
      },
      {
        "fg": "#18181b",
        "bg": "#ffd460",
        "ratio": 12.52,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#18181b",
        "bg": "#7579e7",
        "ratio": 4.76,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 77,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-semibold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "B"
}
```
