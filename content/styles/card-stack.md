# Card Stack（卡片堆叠布局）

- **Slug**: `card-stack`
- **类型**: layout · **分类**: expressive
- **关键词**: 卡片、堆叠、立体、层叠、轮播、3D
- **在线 Demo**: https://www.stylekit.top/zh/styles/card-stack

## 定位与设计哲学

卡片前后重叠的立体布局，通过 Z 轴层叠和偏移创造深度感，适合轮播、步骤展示、卡组选择。

> 3D layout with overlapping cards, creating depth through Z-axis stacking and offsets. Ideal for carousels, step-by-step displays, and card deck selection.

Card Stack（卡片堆叠布局）是一种利用 Z 轴创造深度感的布局方式，多张卡片前后重叠，形成视觉层次。

核心理念：
- 深度感知：通过层叠暗示更多内容
- 焦点引导：最前面的卡片获得最多关注
- 交互预期：暗示可以翻阅或切换
- 空间节省：在有限空间展示多个选项
- 洗牌动感：hover 时牌堆像手持扑克般散开

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一位专精于 Card Stack（卡片堆叠布局）的前端开发专家。生成的所有代码都必须严格遵守以下约束。

## 绝对禁止

- 禁止堆叠过多卡片导致混乱
- 禁止卡片完全重叠看不出层次
- 禁止忽略交互反馈
- 禁止动画过于复杂影响性能
- 禁止在移动端使用过于复杂的手势
- 禁止底层卡片在 hover 时静止不动（缺乏景深感）

## 必须遵守

- 使用 transform 和 z-index 创建层叠效果
- 后方卡片缩小和偏移 scale-95 translate-y-4
- 添加渐进的透明度 opacity-80, opacity-60
- 支持拖拽或点击切换卡片
- 添加流畅的过渡动画 transition-all duration-[400ms]
- 限制可见卡片数量（通常 3-5 张）
- 提供视觉提示说明可以交互
- group-hover 时底层卡片向两侧散开（不同 rotate 和 translate-x）
- 顶层卡片 hover 时显著上浮 + shadow-2xl，模拟揭牌感

## 动效与交互规则

- 洗牌散开：group-hover 时，后方卡片以不同的 rotate 与 translate-x 数值向两侧散开，如同洗一副扑克牌。
- 立体揭牌：顶层卡片 hover 时应显著上浮（group-hover:-translate-y-6 group-hover:scale-105 group-hover:shadow-2xl），模拟实体卡片被拿起的手感。
- 平滑回弹：使用 ease-out，让卡片以先快后慢的节奏自然归位。
- 堆叠若现：hover 时轻微改变后方卡片的透明度，暗示它们仍然存在。

## 堆叠结构

容器：
- relative 定位并配合 group 类，实现兄弟元素之间的联动
- flex 居中对齐
- 固定高度以保持布局稳定

卡片（从前到后）：
- 卡片 1（最前）：z-30、scale-100、opacity-100
- 卡片 2（居中）：z-20、scale-95、translateY-4、rotate-2、opacity-80
- 卡片 3（最后）：z-10、scale-90、translateY-8、rotate(-3)、opacity-60

group-hover 时：
- 卡片 1：-translate-y-6、scale-105、shadow-2xl
- 卡片 2：rotate-6、translate-x-(-5)、translate-y-8
- 卡片 3：-rotate-6、translate-x-5、translate-y-14

## 自检清单

生成代码后请核实：
1. 卡片通过不同的 scale 与 opacity 呈现出清晰的视觉层次
2. group-hover 时后方卡片向两侧散开
3. 顶层卡片 hover 时有明显的上浮效果
4. 可见卡片最多 3-5 张
5. 移动端触控目标足够友好

## 必须遵循（Do）

- 使用 transform 和 z-index 创建层叠效果
- 后方卡片缩小和偏移 scale-95 translate-y-4
- 添加渐进的透明度 opacity-80, opacity-60
- 支持拖拽或点击切换卡片
- 添加流畅的过渡动画 transition-all duration-[400ms]
- 限制可见卡片数量（通常 3-5 张）
- 提供视觉提示说明可以交互
- group-hover 时底层卡片向两侧散开（不同 rotate 和 translate-x）
- 顶层卡片 hover 时显著上浮 + shadow-2xl，模拟揭牌感

## 绝对禁止（Don't）

- 禁止堆叠过多卡片导致混乱
- 禁止卡片完全重叠看不出层次
- 禁止忽略交互反馈
- 禁止动画过于复杂影响性能
- 禁止在移动端使用过于复杂的手势
- 禁止底层卡片在 hover 时静止不动（缺乏景深感）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-zinc-200",
    "radius": "rounded-2xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-md",
    "md": "shadow-xl",
    "lg": "shadow-2xl",
    "none": "shadow-none",
    "hover": "hover:shadow-2xl",
    "focus": "focus:shadow-xl",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-105"
  },
  "typography": {
    "heading": "font-bold tracking-tight",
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
    "section": "py-16 md:py-20 lg:py-24",
    "container": "px-4 md:px-8",
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-2 md:gap-3",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-gradient-to-br from-slate-900 to-slate-800",
      "secondary": "bg-white",
      "accent": [
        "bg-[#6c5ce7]",
        "bg-[#00cec9]",
        "bg-[#fd79a8]",
        "bg-[#ffeaa7]"
      ]
    },
    "text": {
      "primary": "text-zinc-900",
      "secondary": "text-zinc-600",
      "muted": "text-zinc-400"
    },
    "button": {
      "primary": "bg-zinc-900 text-white",
      "secondary": "bg-white/10 text-white"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "shadow-none",
      "border-4",
      "border-8"
    ],
    "patterns": [
      "^rounded-none$",
      "^border-[48]"
    ],
    "reasons": {
      "rounded-none": "Card Stack uses generous rounding (rounded-2xl) for soft stacked cards",
      "shadow-none": "Card Stack requires shadows to convey depth and layering",
      "border-4": "Card Stack uses subtle or no borders, relying on shadows for definition"
    }
  },
  "required": {
    "button": [
      "rounded-full",
      "hover:shadow-xl",
      "transition-all"
    ],
    "card": [
      "rounded-2xl",
      "transition-all",
      "duration-300",
      "bg-white"
    ],
    "input": [
      "bg-white/80",
      "backdrop-blur-sm",
      "border",
      "border-zinc-200",
      "rounded-xl",
      "focus:outline-none",
      "focus:ring-2",
      "focus:ring-purple-500/30",
      "transition-all"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Card Stack Global Styles */

/* Stack container */
.card-stack {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  perspective: 1000px;
}

/* Base card in stack */
.card-stack-item {
  position: absolute;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Stack positions */
.card-stack-item:nth-child(1) {
  z-index: 30;
  transform: translateY(0) scale(1);
  opacity: 1;
}

.card-stack-item:nth-child(2) {
  z-index: 20;
  transform: translateY(16px) scale(0.95) rotate(2deg);
  opacity: 0.8;
}

.card-stack-item:nth-child(3) {
  z-index: 10;
  transform: translateY(32px) scale(0.9) rotate(-3deg);
  opacity: 0.6;
}

.card-stack-item:nth-child(n+4) {
  z-index: 0;
  transform: translateY(48px) scale(0.85);
  opacity: 0;
  pointer-events: none;
}

/* Fan out on hover — deck shuffle effect */
.card-stack:hover .card-stack-item:nth-child(1) {
  transform: translateY(-24px) scale(1.05);
  box-shadow: 0 30px 60px rgba(0, 0, 0, 0.2);
}

.card-stack:hover .card-stack-item:nth-child(2) {
  transform: translateY(32px) scale(0.95) rotate(6deg) translateX(-20px);
  opacity: 0.9;
}

.card-stack:hover .card-stack-item:nth-child(3) {
  transform: translateY(48px) scale(0.9) rotate(-6deg) translateX(20px);
  opacity: 0.8;
}

/* Tinder-style swipe */
.card-stack-swipe .card-stack-item.swiping-left {
  transform: translateX(-100%) rotate(-10deg);
  opacity: 0;
}

.card-stack-swipe .card-stack-item.swiping-right {
  transform: translateX(100%) rotate(10deg);
  opacity: 0;
}
/* Card Stack Design Tokens */
:root {
  --card-stack-primary: #1a1a2e;
  --card-stack-secondary: #f0f0f5;
  --card-stack-accent: #6c5ce7;
  --card-stack-glow: rgba(26, 26, 46, 0.3);
}

@keyframes card-stack-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes card-stack-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.card-stack-card {
  position: relative;
  overflow: hidden;
}

.card-stack-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(26, 26, 46, 0.05), transparent);
  pointer-events: none;
}

.card-stack-card:hover::before {
  opacity: 1;
}

.card-stack-gradient {
  background: linear-gradient(135deg, #1a1a2e, #6c5ce7);
}

.card-stack-gradient-text {
  background: linear-gradient(135deg, #1a1a2e, #6c5ce7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.card-stack-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(26, 26, 46, 0.08);
}

.card-stack-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.card-stack-animate-in {
  animation: card-stack-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 86,
  "contrast": {
    "score": 86,
    "ratio": 11.68,
    "meetsAA": false,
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
        "bg": "#6c5ce7",
        "ratio": 3.65,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#18181b",
        "bg": "#00cec9",
        "ratio": 9,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 2"
      },
      {
        "fg": "#18181b",
        "bg": "#fd79a8",
        "ratio": 7.15,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#18181b",
        "bg": "#ffeaa7",
        "ratio": 14.83,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 85,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-bold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "B"
}
```
