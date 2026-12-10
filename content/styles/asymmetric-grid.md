# Asymmetric Grid（非对称网格）

- **Slug**: `asymmetric-grid`
- **类型**: layout · **分类**: modern
- **关键词**: 非对称、网格、不规则、动态、张力、重叠、创意
- **在线 Demo**: https://www.stylekit.top/zh/styles/asymmetric-grid

## 定位与设计哲学

打破传统对称网格的布局方式，通过不规则的列宽、重叠元素和视觉张力创造动态有趣的页面结构，适合创意作品集、艺术展览和品牌展示。

> A layout approach that breaks traditional symmetric grids, creating dynamic and engaging page structures through irregular column widths, overlapping elements, and visual tension. Ideal for creative portfolios, art exhibitions, and brand showcases.

Asymmetric Grid 打破传统网格的均匀分布，通过不等宽列、元素重叠和留白对比创造视觉张力。

核心理念：
- 打破对称：故意使用不等宽的列和行
- 视觉张力：通过大小对比和位置偏移创造动感
- 留白即内容：大面积留白与密集区域形成对比
- 层次重叠：允许元素相互重叠产生深度感
- 空间突围：交互时元素从杂乱网格中"跳"到最前面

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是 Asymmetric Grid 布局专家。生成代码必须遵守：

## 绝对禁止

- 禁止所有列宽完全相等
- 禁止元素整齐对齐毫无变化
- 禁止忽略移动端的响应式调整
- 禁止过度杂乱失去可读性
- 禁止所有元素大小相近
- 禁止使用过长的 duration（不超过 300ms）

## 必须遵守

- 使用 CSS Grid 的 grid-template-columns 定义不等宽列
- 允许元素跨越多列多行 col-span-2 row-span-3
- 使用 -translate 和 z-index 创造重叠效果
- 保持足够的留白与密集区域对比
- 使用大小差异明显的字体层级
- 让图片和内容块突破网格边界
- 悬停时大幅提升 z-index 和 scale，让元素从网格中弹出
- 使用硬边阴影（shadow-[Xpx_Ypx_0px_color]）强化物理剥离感
- 卡片内部标题/标签以不同 delay 位移，创造视差错位

## 布局规则
- 使用 CSS Grid 12列系统，但列宽必须不相等
- 允许元素重叠，使用 z-index 控制层级
- 使用 -translate 创造偏移效果
- 保持视觉张力：大面积留白与密集区域对比

## Animation & Interaction Rules
- Spatial Tension: 悬停时大幅提升 z-index（z-50）并使用 scale-105，让元素从杂乱网格中"跳"到最前面。
- Hard Popping: 使用干脆的 ease-out 配合 duration-200 到 duration-300，配合高对比度硬阴影（shadow-[8px_8px_0px_color]）。
- Parallax Content: 卡片内部的标题、标签和描述在悬停时以不同的 delay（delay-75, delay-100）和 translate 距离位移，造成排版错位。
- Physical Feedback: active 状态归零 translate 和 shadow，模拟按压弹回。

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

- 使用 CSS Grid 的 grid-template-columns 定义不等宽列
- 允许元素跨越多列多行 col-span-2 row-span-3
- 使用 -translate 和 z-index 创造重叠效果
- 保持足够的留白与密集区域对比
- 使用大小差异明显的字体层级
- 让图片和内容块突破网格边界
- 悬停时大幅提升 z-index 和 scale，让元素从网格中弹出
- 使用硬边阴影（shadow-[Xpx_Ypx_0px_color]）强化物理剥离感
- 卡片内部标题/标签以不同 delay 位移，创造视差错位

## 绝对禁止（Don't）

- 禁止所有列宽完全相等
- 禁止元素整齐对齐毫无变化
- 禁止忽略移动端的响应式调整
- 禁止过度杂乱失去可读性
- 禁止所有元素大小相近
- 禁止使用过长的 duration（不超过 300ms）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#0f0f0f]",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-[4px_4px_0px_#0f0f0f]",
    "lg": "shadow-[8px_8px_0px_#ff3366]",
    "none": "shadow-none",
    "hover": "hover:shadow-[4px_4px_0px_#ff3366]",
    "focus": "focus:shadow-[4px_4px_0px_#00d4ff]",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-200",
    "active": "active:scale-95",
    "hoverOpacity": "hover:opacity-100"
  },
  "typography": {
    "heading": "font-bold tracking-tight",
    "body": "font-sans",
    "mono": "font-mono uppercase tracking-widest",
    "sizes": {
      "hero": "text-7xl md:text-9xl",
      "h1": "text-5xl md:text-7xl",
      "h2": "text-3xl md:text-5xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-base",
      "small": "text-xs uppercase tracking-widest"
    }
  },
  "spacing": {
    "section": "py-16 md:py-24",
    "container": "px-6 md:px-12",
    "card": "p-6 md:p-10",
    "gap": {
      "sm": "gap-2",
      "md": "gap-4",
      "lg": "gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white",
      "secondary": "bg-[#0f0f0f]",
      "accent": [
        "bg-[#ff3366]",
        "bg-[#00d4ff]",
        "bg-[#ffcc00]"
      ]
    },
    "text": {
      "primary": "text-[#0f0f0f]",
      "secondary": "text-white",
      "muted": "text-gray-500"
    },
    "button": {
      "primary": "bg-[#0f0f0f] text-white",
      "secondary": "bg-white text-[#0f0f0f] border-2 border-[#0f0f0f]",
      "danger": "bg-[#ff3366] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-full",
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "shadow-xl"
    ],
    "patterns": [
      "^rounded-(?:lg|xl|2xl|full)",
      "^shadow-(?:sm|md|lg|xl)"
    ],
    "reasons": {
      "rounded-lg": "Asymmetric Grid uses sharp edges only",
      "shadow-sm": "Asymmetric Grid uses offset shadows, not soft shadows"
    }
  },
  "required": {
    "button": [
      "font-bold",
      "uppercase",
      "tracking-widest"
    ],
    "card": [
      "border-2",
      "border-[#0f0f0f]"
    ],
    "input": [
      "border-2",
      "border-[#0f0f0f]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Asymmetric Grid 全局样式 */
.asymmetric-grid {
  --ag-black: #0f0f0f;
  --ag-accent: #ff3366;
  --ag-secondary: #00d4ff;
  --ag-tertiary: #ffcc00;
}

/* 硬边阴影弹出 */
.ag-pop {
  transition: transform 0.2s ease-out, box-shadow 0.2s ease-out;
}

.ag-pop:hover {
  transform: translate(-4px, -4px);
  box-shadow: 8px 8px 0 var(--ag-accent);
}

.ag-pop:active {
  transform: translate(0, 0);
  box-shadow: none;
}
@keyframes asymmetric-grid-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes asymmetric-grid-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.asymmetric-grid-card {
  position: relative;
  overflow: hidden;
}

.asymmetric-grid-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(15, 15, 15, 0.05), transparent);
  pointer-events: none;
}

.asymmetric-grid-card:hover::before {
  opacity: 1;
}

.asymmetric-grid-gradient {
  background: linear-gradient(135deg, #0f0f0f, #ff3366);
}

.asymmetric-grid-gradient-text {
  background: linear-gradient(135deg, #0f0f0f, #ff3366);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.asymmetric-grid-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(15, 15, 15, 0.08);
}

.asymmetric-grid-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.asymmetric-grid-animate-in {
  animation: asymmetric-grid-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 69,
  "contrast": {
    "score": 60,
    "ratio": 8.34,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#0f0f0f",
        "bg": "#ffffff",
        "ratio": 19.17,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#ffffff",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#6b7280",
        "bg": "#ffffff",
        "ratio": 4.83,
        "aa": true,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#0f0f0f",
        "bg": "#0f0f0f",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#ffffff",
        "bg": "#0f0f0f",
        "ratio": 19.17,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#0f0f0f",
        "ratio": 19.17,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#0f0f0f",
        "bg": "#ff3366",
        "ratio": 5.4,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#ffffff",
        "bg": "#ff3366",
        "ratio": 3.55,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#0f0f0f",
        "bg": "#00d4ff",
        "ratio": 10.83,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 2"
      },
      {
        "fg": "#ffffff",
        "bg": "#00d4ff",
        "ratio": 1.77,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#0f0f0f",
        "bg": "#ffcc00",
        "ratio": 12.68,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#ffffff",
        "bg": "#ffcc00",
        "ratio": 1.51,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 90,
    "fontSize": "text-base",
    "fontWeight": "font-bold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
