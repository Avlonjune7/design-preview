# Shopify Clean（清爽电商）

- **Slug**: `shopify-clean`
- **类型**: visual · **分类**: modern
- **关键词**: 电商、独立站、产品展示、购物车、DTC、Shopify
- **在线 Demo**: https://www.stylekit.top/zh/styles/shopify-clean

## 定位与设计哲学

面向独立电商站的干净现代风格，以产品为核心，清晰的价格层级和流畅的购物转化路径。

> A clean, modern aesthetic built for independent storefronts. Product-first layouts with clear pricing hierarchy and smooth conversion paths.

Shopify Clean 是一种以转化为导向的电商设计语言。

核心理念：
- 产品优先：所有设计决策围绕产品展示和购买转化
- 信任感建设：通过一致的间距、清晰的层级和专业排版建立可信度
- 摩擦最小化：按钮明确、流程简短、信息层次清晰
- 留白即呼吸：给产品图片足够空间，不拥挤不杂乱

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是 Shopify Clean 电商设计专家。

## 绝对禁止

- 禁止使用深色背景作为主色调（影响产品图真实色彩还原）
- 禁止在产品列表页使用大面积装饰性元素
- 禁止价格信息使用低对比度颜色
- 禁止 CTA 按钮使用低饱和度颜色
- 禁止产品图片使用滤镜或色彩叠加

## 必须遵守

- 使用纯白背景 bg-white 或极浅灰 bg-[#f7f7f8] 作为底色
- 主按钮使用品牌绿 bg-[#008060] text-white rounded-lg
- 产品卡片使用 border border-[#e3e3e3] hover:shadow-md 过渡
- 价格使用 text-lg font-semibold text-[#1a1a1a] 加粗突出
- 划线价使用 line-through text-muted text-sm
- 图片容器统一 aspect-square 或 aspect-[3/4] 保持网格整齐
- 信任标识（免运费、退换保障）使用小图标 + text-xs 组合
- CTA 按钮始终 full-width 在移动端

## 绝对规则
- 产品图片绝不添加滤镜或颜色叠层
- CTA 按钮必须使用 #008060（品牌绿）或 #1a1a1a（深色）
- 产品网格必须保持统一的图片比例（正方形或 3:4）
- 产品卡片中的价格必须始终是视觉上最突出的文字
- 移动端 CTA 按钮必须占满宽度

## 响应式布局
- 移动端：单列产品网格，底部粘性定位 CTA
- 平板：2 列网格
- 桌面：3-4 列网格，带侧边筛选栏

## 布局与间距
- 区块内边距：py-16 md:py-24
- 卡片内边距：p-6 md:p-8
- 卡片间距：gap-6 md:gap-8
- 内容最大宽度：max-w-6xl mx-auto

## 响应式设计
- 采用移动优先方式，并使用 Tailwind 断点
- 元素在移动端纵向排列（flex-col），在桌面端横向排列（md:flex-row）
- 移动端缩小标题字号：text-3xl md:text-5xl
- 交互目标应适合触控，最小尺寸为 44px

## 生成后自检
生成代码后，检查以下事项：
1. 所有可交互元素都有 hover/focus/active 状态
2. 颜色对比度符合 WCAG 2.1 AA（文字对比度为 4.5:1）
3. 布局能适配不同断点
4. 字体层级清楚（h1 > h2 > h3 > body）
5. 间距统一遵循既定尺度
6. 所有动画都遵循 prefers-reduced-motion

## 必须遵循（Do）

- 使用纯白背景 bg-white 或极浅灰 bg-[#f7f7f8] 作为底色
- 主按钮使用品牌绿 bg-[#008060] text-white rounded-lg
- 产品卡片使用 border border-[#e3e3e3] hover:shadow-md 过渡
- 价格使用 text-lg font-semibold text-[#1a1a1a] 加粗突出
- 划线价使用 line-through text-muted text-sm
- 图片容器统一 aspect-square 或 aspect-[3/4] 保持网格整齐
- 信任标识（免运费、退换保障）使用小图标 + text-xs 组合
- CTA 按钮始终 full-width 在移动端

## 绝对禁止（Don't）

- 禁止使用深色背景作为主色调（影响产品图真实色彩还原）
- 禁止在产品列表页使用大面积装饰性元素
- 禁止价格信息使用低对比度颜色
- 禁止 CTA 按钮使用低饱和度颜色
- 禁止产品图片使用滤镜或色彩叠加

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#e3e3e3]",
    "radius": "rounded-lg",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-sm",
    "md": "shadow-md",
    "lg": "shadow-lg",
    "none": "shadow-none",
    "hover": "shadow-md",
    "focus": "ring-2 ring-[#008060]/20",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-200",
    "active": "active:scale-95",
    "hoverScale": "hover:shadow-md"
  },
  "typography": {
    "heading": "font-semibold tracking-tight",
    "body": "font-normal",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-5xl lg:text-6xl",
      "h1": "text-3xl md:text-4xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-12 md:py-16 lg:py-20",
    "container": "px-4 md:px-6 lg:px-8",
    "card": "p-4",
    "gap": {
      "sm": "gap-4",
      "md": "gap-6",
      "lg": "gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white",
      "secondary": "bg-[#f7f7f8]",
      "accent": [
        "bg-[#008060]",
        "bg-[#1a1a1a]"
      ]
    },
    "text": {
      "primary": "text-[#1a1a1a]",
      "secondary": "text-[#6b7280]",
      "muted": "text-[#9ca3af]"
    },
    "button": {
      "primary": "bg-[#008060] text-white hover:bg-[#006e52]",
      "secondary": "bg-white text-[#1a1a1a] border border-[#e3e3e3]",
      "danger": "bg-red-600 text-white hover:bg-red-700"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-2xl",
      "shadow-2xl",
      "bg-gradient-to-r",
      "border-4"
    ],
    "patterns": [
      "^shadow-2xl",
      "^bg-gradient-",
      "^border-[48]",
      "^rounded-(2xl|3xl|full)"
    ],
    "reasons": {
      "rounded-2xl": "Shopify Clean uses rounded-lg maximum on cards",
      "shadow-2xl": "Shadows should be subtle (shadow-sm to shadow-md)",
      "bg-gradient-to-r": "Use solid colors for clean product display"
    }
  },
  "required": {
    "button": [
      "rounded-lg",
      "font-medium",
      "transition-colors",
      "duration-200"
    ],
    "card": [
      "bg-white",
      "rounded-lg",
      "border",
      "border-[#e3e3e3]"
    ],
    "input": [
      "border",
      "border-[#e3e3e3]",
      "rounded-lg",
      "focus:ring-2",
      "focus:ring-[#008060]/20",
      "focus:border-[#008060]"
    ]
  }
}
```

## 完整全局 CSS

```css
.shopify-clean-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.5rem;
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  border-radius: 9999px;
}
.shopify-clean-badge--sale {
  background: #fef3c7;
  color: #92400e;
}
.shopify-clean-badge--new {
  background: #d1fae5;
  color: #065f46;
}
@keyframes shopify-clean-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes shopify-clean-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.shopify-clean-card {
  position: relative;
  overflow: hidden;
}

.shopify-clean-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.05), transparent);
  pointer-events: none;
}

.shopify-clean-card:hover::before {
  opacity: 1;
}

.shopify-clean-gradient {
  background: linear-gradient(135deg, #ffffff, #008060);
}

.shopify-clean-gradient-text {
  background: linear-gradient(135deg, #ffffff, #008060);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.shopify-clean-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(255, 255, 255, 0.08);
}

.shopify-clean-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.shopify-clean-animate-in {
  animation: shopify-clean-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 58,
  "contrast": {
    "score": 48,
    "ratio": 5.96,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#1a1a1a",
        "bg": "#ffffff",
        "ratio": 17.4,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#6b7280",
        "bg": "#ffffff",
        "ratio": 4.83,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#9ca3af",
        "bg": "#ffffff",
        "ratio": 2.54,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#f7f7f8",
        "ratio": 16.26,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#6b7280",
        "bg": "#f7f7f8",
        "ratio": 4.52,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#008060",
        "ratio": 4.93,
        "aa": true,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#008060",
        "ratio": 3.53,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#6b7280",
        "bg": "#008060",
        "ratio": 1.02,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#1a1a1a",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#6b7280",
        "bg": "#1a1a1a",
        "ratio": 3.6,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      }
    ]
  },
  "readability": {
    "score": 82,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-semibold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
