# Magazine Grid（杂志网格布局）

- **Slug**: `magazine-grid`
- **类型**: layout · **分类**: modern
- **关键词**: 杂志、多栏、新闻、博客、内容、网格
- **在线 Demo**: https://www.stylekit.top/zh/styles/magazine-grid

## 定位与设计哲学

灵感来自印刷杂志的多栏网格布局，通过不同大小的内容块创造丰富的视觉层次，适合新闻、博客、内容聚合。

> Multi-column grid layout inspired by print magazines, creating rich visual hierarchy through varied content block sizes. Ideal for news, blogs, and content aggregation.

Magazine Grid（杂志网格布局）借鉴传统印刷杂志的排版智慧，通过多栏和混合尺寸内容块创造专业的编辑效果。

核心理念：
- 视觉层级：大图抓眼球，小块填充细节
- 扫描友好：读者可快速浏览找到感兴趣的内容
- 空间节奏：大小交替创造阅读节奏
- 专业感：传递权威性和可信度

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

You are a frontend expert specializing in Magazine Grid layout. All generated code must strictly follow these constraints:

## 必须遵守

- 使用 CSS Grid 创建复杂网格 grid-template-areas
- 特色内容使用更大的网格区域 col-span-2 row-span-2
- 保持基线对齐和一致的间距
- 使用不同大小的内容块创造层次
- 移动端转为单列或简化网格
- 添加清晰的分类标签和时间戳
- 考虑广告位的预留空间
- 所有文章卡片使用 group 类触发子元素联动
- 图片默认 grayscale-[20%]，group-hover:grayscale-0 group-hover:scale-105（Color Awakening，瞬间全彩抓眼球）
- 分类标签后加装饰线：w-4 h-px group-hover:w-12 transition-all duration-300 ease-out（Editorial Stretch，排版骨架延伸）
- 标题 group-hover:text-red-600 transition-colors duration-200 ease-out（Crisp Typographic Shift，干脆切色）

## 绝对禁止

- 禁止所有内容块大小相同
- 禁止忽略移动端布局适配
- 禁止内容过于拥挤无留白
- 禁止分类标签不一致
- 禁止忽略图片裁切比例
- 禁止对正文段落施加任何位移动画（阅读稳定性优先）
- 禁止标题 hover 使用发光或阴影效果（应直接切换颜色，干脆利落）

## Absolute Prohibitions

- Do NOT make all content blocks same size
- Do NOT ignore mobile responsive layout
- Do NOT overcrowd content without whitespace
- Do NOT use inconsistent category styling
- Do NOT ignore image aspect ratios

## Grid Structure

Desktop (4 columns):
- Featured: 2x2 grid area
- Regular: 1x1 grid cells
- Mix large and small for variety

Tablet (2 columns):
- Featured: 2x1 or 1x2
- Regular: 1x1

Mobile (1 column):
- All items full width
- Stack vertically

## Article Card

Required elements:
1. Image with aspect ratio
2. Category label (colored)
3. Title (clamped)
4. Excerpt (optional, clamped)
5. Meta (author, date, read time)

## Category Colors

Use distinct colors per category:
- Tech: blue
- Business: green
- Culture: amber
- Opinion: purple
- Featured: red

## Animation & Interaction Rules

- Color Awakening: 默认图片可轻微灰度（例如 grayscale-[20%]），hover 时恢复全彩并 scale-105。
- Editorial Stretch: 分类标签旁装饰线可由 w-4 平滑延展到 w-12，强调排版骨架。
- Crisp Typographic Shift: 标题 hover 直接切主色（如 red-600），使用 duration-200 ease-out。
- Readability First: 段落正文禁止位移动画，保证阅读稳定与扫描效率。

## Self-Check

## 必须遵循（Do）

- 使用 CSS Grid 创建复杂网格 grid-template-areas
- 特色内容使用更大的网格区域 col-span-2 row-span-2
- 保持基线对齐和一致的间距
- 使用不同大小的内容块创造层次
- 移动端转为单列或简化网格
- 添加清晰的分类标签和时间戳
- 考虑广告位的预留空间
- 所有文章卡片使用 group 类触发子元素联动
- 图片默认 grayscale-[20%]，group-hover:grayscale-0 group-hover:scale-105（Color Awakening，瞬间全彩抓眼球）
- 分类标签后加装饰线：w-4 h-px group-hover:w-12 transition-all duration-300 ease-out（Editorial Stretch，排版骨架延伸）
- 标题 group-hover:text-red-600 transition-colors duration-200 ease-out（Crisp Typographic Shift，干脆切色）

## 绝对禁止（Don't）

- 禁止所有内容块大小相同
- 禁止忽略移动端布局适配
- 禁止内容过于拥挤无留白
- 禁止分类标签不一致
- 禁止忽略图片裁切比例
- 禁止对正文段落施加任何位移动画（阅读稳定性优先）
- 禁止标题 hover 使用发光或阴影效果（应直接切换颜色，干脆利落）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-zinc-200",
    "radius": "rounded-lg",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-sm",
    "md": "shadow-sm",
    "lg": "shadow-md",
    "none": "shadow-none",
    "hover": "hover:shadow-md",
    "focus": "focus:shadow-sm",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-300",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-105"
  },
  "typography": {
    "heading": "font-bold tracking-tight",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-3xl md:text-4xl lg:text-5xl",
      "h1": "text-2xl md:text-3xl lg:text-4xl",
      "h2": "text-xl md:text-2xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-8 md:py-12 lg:py-16",
    "container": "px-4 md:px-6 lg:px-8",
    "card": "p-4 md:p-6",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white",
      "secondary": "bg-zinc-50",
      "accent": [
        "bg-[#e63946]",
        "bg-[#2a9d8f]",
        "bg-[#e9c46a]",
        "bg-[#264653]"
      ]
    },
    "text": {
      "primary": "text-zinc-900",
      "secondary": "text-zinc-600",
      "muted": "text-zinc-500"
    },
    "button": {
      "primary": "bg-[#e63946] text-white",
      "secondary": "bg-zinc-100 text-zinc-700"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "border-4",
      "border-8",
      "shadow-2xl",
      "font-black"
    ],
    "patterns": [
      "^border-[48]",
      "^shadow-2xl"
    ],
    "reasons": {
      "rounded-none": "Magazine Grid uses soft rounded corners for a polished editorial feel",
      "border-4": "Magazine Grid uses thin subtle borders for elegant separation",
      "shadow-2xl": "Magazine Grid uses subtle shadows, relying on layout for visual hierarchy"
    }
  },
  "required": {
    "button": [
      "text-xs",
      "font-semibold",
      "uppercase",
      "tracking-wider",
      "rounded"
    ],
    "card": [
      "group",
      "bg-white"
    ],
    "input": [
      "bg-zinc-100",
      "border-0",
      "rounded-lg",
      "focus:outline-none",
      "focus:ring-2",
      "focus:ring-[#e63946]/20"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Magazine Grid Global Styles */

/* Base magazine grid */
.magazine-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
}

@media (min-width: 768px) {
  .magazine-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (min-width: 1024px) {
  .magazine-grid {
    grid-template-columns: repeat(4, 1fr);
  }
}

/* Featured item spans */
.magazine-featured {
  grid-column: span 2;
  grid-row: span 2;
}

@media (max-width: 767px) {
  .magazine-featured {
    grid-column: span 1;
    grid-row: span 1;
  }
}

/* Article card styles */
.magazine-article {
  position: relative;
}

.magazine-article img {
  transition: transform 0.3s ease;
}

.magazine-article:hover img {
  transform: scale(1.05);
}

/* Category tags */
.magazine-category {
  display: inline-block;
  padding: 0.25rem 0.75rem;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-radius: 0.25rem;
}

/* Category colors */
.magazine-category-tech { color: #3b82f6; background: #eff6ff; }
.magazine-category-business { color: #10b981; background: #ecfdf5; }
.magazine-category-culture { color: #f59e0b; background: #fffbeb; }
.magazine-category-opinion { color: #8b5cf6; background: #f5f3ff; }
.magazine-category-featured { color: white; background: #dc2626; }

/* Line clamp for excerpts */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
/* Magazine Grid Design Tokens */
:root {
  --magazine-grid-primary: #1a1a1a;
  --magazine-grid-secondary: #fafafa;
  --magazine-grid-accent: #e63946;
  --magazine-grid-glow: rgba(26, 26, 26, 0.3);
}

@keyframes magazine-grid-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes magazine-grid-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.magazine-grid-card {
  position: relative;
  overflow: hidden;
}

.magazine-grid-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(26, 26, 26, 0.05), transparent);
  pointer-events: none;
}

.magazine-grid-card:hover::before {
  opacity: 1;
}

.magazine-grid-gradient {
  background: linear-gradient(135deg, #1a1a1a, #e63946);
}

.magazine-grid-gradient-text {
  background: linear-gradient(135deg, #1a1a1a, #e63946);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.magazine-grid-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(26, 26, 26, 0.08);
}

.magazine-grid-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.magazine-grid-animate-in {
  animation: magazine-grid-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 62,
  "contrast": {
    "score": 53,
    "ratio": 7.31,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#18181b",
        "bg": "#ffffff",
        "ratio": 17.72,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#e63946",
        "ratio": 4.17,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#18181b",
        "bg": "#e63946",
        "ratio": 4.25,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#18181b",
        "bg": "#2a9d8f",
        "ratio": 5.33,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#18181b",
        "bg": "#e9c46a",
        "ratio": 10.6,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#18181b",
        "bg": "#264653",
        "ratio": 1.76,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 82,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-bold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
