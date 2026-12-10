# Vertical Timeline（垂直时间线布局）

- **Slug**: `timeline-vertical`
- **类型**: layout · **分类**: minimal
- **关键词**: 时间线、历程、里程碑、流程、步骤、进度
- **在线 Demo**: https://www.stylekit.top/zh/styles/timeline-vertical

## 定位与设计哲学

垂直时间轴布局，通过连接线串联时间节点，适合展示历史进程、项目里程碑、工作经历、流程步骤。

> Vertical timeline layout connecting time nodes through a connecting line. Ideal for displaying historical progress, project milestones, work experience, and process steps.

Vertical Timeline（垂直时间线布局）是一种用于展示时间序列或流程步骤的布局方式，通过视觉连接线引导阅读。

核心理念：
- 线性叙事：清晰的时间或流程顺序
- 节点突出：每个重要时刻都有明确标记
- 连接关系：视觉线条串联所有事件
- 渐进展示：支持滚动触发动画

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

You are a frontend expert specializing in Vertical Timeline layout. All generated code must strictly follow these constraints:

## 必须遵守

- 使用伪元素或 div 创建中央连接线
- 节点圆点与连接线对齐
- 左右交替布局增加视觉变化
- 移动端改为单侧布局
- 添加滚动触发的入场动画
- 节点使用统一的时间/序号格式
- 连接线使用柔和颜色不喧宾夺主
- 卡片 hover 时节点需同步高亮或放大，建立轴线联动感
- 卡片 hover 可轻微沿水平轴外移，表达历史节点被拉出审视
- 交互过渡使用 duration-200 ease-out，保障快速时间浏览

## 绝对禁止

- 禁止连接线断裂或不对齐
- 禁止节点大小不一致
- 禁止移动端保持双侧布局
- 禁止忽略时间/序号标识
- 禁止内容过长导致连接线过长
- 禁止节点与卡片交互脱节（仅卡片变化）
- 禁止使用迟缓或拖泥带水的过渡时序

## Absolute Prohibitions

- Do NOT break the connecting line
- Do NOT use inconsistent node sizes
- Do NOT keep alternating layout on mobile
- Do NOT omit time/date labels
- Do NOT make content too long per node

## Structure

Container:
- relative positioning
- padding-left for line space (mobile)
- centered line (desktop alternating)

Central Line:
- Pseudo-element or div
- Absolute positioned
- 2px width, subtle color

Node:
- Circular dot (w-4 h-4)
- Aligned with line center
- Different colors for status
- White border for contrast

Content Card:
- Connected visually to node
- Date/time label
- Title and description
- Optional action button

## Responsive

Mobile:
- All items on one side
- Line on left
- Full-width cards

Desktop:
- Optional alternating sides
- Line in center
- Cards 50% width

## Animation

Scroll-triggered:
- Items fade in on scroll
- Stagger animation
- Node pulse on current

## Animation & Interaction Rules

- Node Synchronization: hover 某卡片时，时间轴节点必须同步高亮、放大或发光，建立强连接。
- Pull-out Effect: 卡片 hover 可轻微上浮并沿水平轴外移（translate-x），模拟节点被拉出审视。
- Sequential Smoothness: 过渡使用 duration-200 ease-out，支持快速滑动浏览时的稳定反馈。
- Connected Focus: 聚焦卡片边框颜色需和时间轴主线一致，确保叙事连贯性。

## Self-Check

## 必须遵循（Do）

- 使用伪元素或 div 创建中央连接线
- 节点圆点与连接线对齐
- 左右交替布局增加视觉变化
- 移动端改为单侧布局
- 添加滚动触发的入场动画
- 节点使用统一的时间/序号格式
- 连接线使用柔和颜色不喧宾夺主
- 卡片 hover 时节点需同步高亮或放大，建立轴线联动感
- 卡片 hover 可轻微沿水平轴外移，表达历史节点被拉出审视
- 交互过渡使用 duration-200 ease-out，保障快速时间浏览

## 绝对禁止（Don't）

- 禁止连接线断裂或不对齐
- 禁止节点大小不一致
- 禁止移动端保持双侧布局
- 禁止忽略时间/序号标识
- 禁止内容过长导致连接线过长
- 禁止节点与卡片交互脱节（仅卡片变化）
- 禁止使用迟缓或拖泥带水的过渡时序

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-zinc-100",
    "radius": "rounded-xl",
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
    "hoverTranslate": "hover:-translate-y-0.5"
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
    "section": "py-12 md:py-16 lg:py-20",
    "container": "px-4 md:px-6 lg:px-8",
    "card": "p-6",
    "gap": {
      "sm": "gap-4",
      "md": "gap-6 md:gap-8",
      "lg": "gap-8 md:gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-slate-50",
      "secondary": "bg-white",
      "accent": [
        "bg-blue-500",
        "bg-emerald-500",
        "bg-amber-500",
        "bg-red-500"
      ]
    },
    "text": {
      "primary": "text-zinc-900",
      "secondary": "text-zinc-600",
      "muted": "text-zinc-400"
    },
    "button": {
      "primary": "bg-blue-500 text-white",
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
      "rounded-none": "Timeline Vertical uses soft rounded corners (rounded-xl) for cards",
      "border-4": "Timeline Vertical uses subtle thin borders (border)",
      "shadow-2xl": "Timeline Vertical uses subtle shadows, not dramatic ones"
    }
  },
  "required": {
    "button": [
      "inline-flex",
      "items-center",
      "gap-2",
      "font-medium",
      "transition-colors"
    ],
    "card": [
      "bg-white",
      "rounded-xl",
      "border",
      "border-zinc-100"
    ],
    "input": [
      "border",
      "border-zinc-200",
      "rounded-lg",
      "text-slate-900",
      "focus:outline-none",
      "focus:ring-2",
      "focus:ring-blue-500/20",
      "focus:border-blue-500"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Vertical Timeline Global Styles */

/* Timeline container */
.timeline {
  position: relative;
  padding-left: 2rem;
}

/* Central line */
.timeline::before {
  content: '';
  position: absolute;
  left: 0.5rem;
  top: 0;
  bottom: 0;
  width: 2px;
  background: #e2e8f0;
}

/* Timeline item */
.timeline-item {
  position: relative;
  padding-left: 2rem;
  padding-bottom: 2rem;
}

/* Node dot */
.timeline-item::before {
  content: '';
  position: absolute;
  left: -0.5rem;
  top: 0.5rem;
  width: 1rem;
  height: 1rem;
  border-radius: 50%;
  background: #3b82f6;
  border: 4px solid white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

/* Alternating layout for desktop */
@media (min-width: 768px) {
  .timeline-alternating {
    padding-left: 0;
  }

  .timeline-alternating::before {
    left: 50%;
    transform: translateX(-50%);
  }

  .timeline-alternating .timeline-item {
    width: 50%;
    padding-left: 0;
    padding-right: 2rem;
  }

  .timeline-alternating .timeline-item:nth-child(even) {
    margin-left: 50%;
    padding-left: 2rem;
    padding-right: 0;
  }

  .timeline-alternating .timeline-item::before {
    left: auto;
    right: -0.5rem;
  }

  .timeline-alternating .timeline-item:nth-child(even)::before {
    left: -0.5rem;
    right: auto;
  }
}

/* Scroll animation */
.timeline-item {
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.5s ease, transform 0.5s ease;
}

.timeline-item.in-view {
  opacity: 1;
  transform: translateY(0);
}

/* Node color variants */
.timeline-item[data-status="complete"]::before {
  background: #10b981;
}

.timeline-item[data-status="current"]::before {
  background: #3b82f6;
  box-shadow: 0 0 0 4px rgba(59, 130, 246, 0.2);
}

.timeline-item[data-status="upcoming"]::before {
  background: #d1d5db;
}
/* Vertical Timeline Design Tokens */
:root {
  --timeline-vertical-primary: #1e293b;
  --timeline-vertical-secondary: #f8fafc;
  --timeline-vertical-accent: #3b82f6;
  --timeline-vertical-glow: rgba(30, 41, 59, 0.3);
}

@keyframes timeline-vertical-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes timeline-vertical-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.timeline-vertical-gradient {
  background: linear-gradient(135deg, #1e293b, #3b82f6);
}

.timeline-vertical-gradient-text {
  background: linear-gradient(135deg, #1e293b, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.timeline-vertical-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(30, 41, 59, 0.08);
}

.timeline-vertical-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.timeline-vertical-animate-in {
  animation: timeline-vertical-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 74,
  "contrast": {
    "score": 73,
    "ratio": 7.69,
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
        "bg": "#3b82f6",
        "ratio": 3.68,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#18181b",
        "bg": "#3b82f6",
        "ratio": 4.82,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#18181b",
        "bg": "#10b981",
        "ratio": 6.98,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#18181b",
        "bg": "#f59e0b",
        "ratio": 8.25,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#18181b",
        "bg": "#ef4444",
        "ratio": 4.71,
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
  "grade": "C"
}
```
