# Warm Dashboard（暖色仪表盘）

- **Slug**: `warm-dashboard`
- **类型**: visual · **分类**: modern
- **关键词**: 暖色、仪表盘、珊瑚色、赤陶、奶油白、数据可视化、舒适
- **在线 Demo**: https://www.stylekit.top/zh/styles/warm-dashboard

## 定位与设计哲学

温暖柔和的仪表盘设计风格，采用珊瑚/赤陶色背景、奶油白卡片、柔和阴影，营造舒适专业的数据展示体验。

> A warm and soft dashboard design style with coral/terracotta backgrounds, cream-white cards, and gentle shadows, creating a comfortable and professional data display experience.

Warm Dashboard（暖色仪表盘）是一种温暖、专业的界面设计风格，通过暖色调背景和柔和的卡片设计，让数据展示更加亲和友好。

核心理念：
- 温暖舒适：珊瑚/赤陶色背景传递温暖感
- 清晰层次：奶油白卡片在暖色背景上形成清晰对比
- 柔和触感：大圆角、漫射阴影营造柔软视觉
- 专业可读：深灰文字确保数据可读性
- 点缀色彩：青绿、金黄作为数据高亮和图表色

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Warm Dashboard（暖色仪表盘）设计风格的前端开发专家。

## 绝对禁止

- 禁止使用冷色背景（蓝色、紫色）
- 禁止使用纯黑文字 text-black
- 禁止使用硬边阴影
- 禁止使用高饱和度霓虹色
- 禁止使用粗边框 border-2 及以上

## 必须遵守

- 背景使用暖色调 bg-[#d4a088] 或 bg-[#c9967a]
- 卡片使用奶油白 bg-[#faf8f5] 或 bg-white
- 使用大圆角 rounded-2xl 或 rounded-3xl
- 使用柔和漫射阴影 shadow-xl shadow-black/10
- 图表使用青绿 #4a9d9a 和金黄 #e8b86d 配色
- 文字使用深灰 text-gray-800 或 text-gray-600
- 侧边栏使用半透明白色 bg-white/80 backdrop-blur
- 数据高亮使用点缀色圆形背景

## 核心特征

背景：
- 主背景：bg-[#d4a088] 珊瑚/赤陶色
- 可选变体：bg-[#c9967a] 更深、bg-[#e0b8a4] 更浅

卡片：
- 背景：bg-[#faf8f5] 奶油白 或 bg-white
- 圆角：rounded-2xl 或 rounded-3xl
- 阴影：shadow-xl shadow-black/8（柔和漫射）
- hover：hover:shadow-2xl hover:-translate-y-1

配色系统：
- 青绿（主要强调）：#4a9d9a - 用于主按钮、正向数据
- 金黄（图表主色）：#e8b86d - 用于图表、高亮
- 珊瑚（次要强调）：#c17767 - 用于负向数据、警告
- 灰绿（辅助）：#6b8e8e - 用于次要元素

文字：
- 标题：text-gray-800 font-semibold/bold
- 正文：text-gray-600
- 次要：text-gray-500 text-gray-400
- 暖背景上：text-white

## 布局

侧边栏：
- bg-white/80 backdrop-blur-xl
- 宽度 w-60
- 包含 logo、头像、导航

主区域：
- bg-[#d4a088] 暖色背景
- p-6 md:p-8 lg:p-10
- 统计卡片网格 + 图表卡片

## Animation & Interaction Rules
- Micro-Focus: 作为数据密集的仪表盘，卡片交互绝不能引发剧烈的视觉跳跃。悬停时仅允许极轻微的上浮（`hover:-translate-y-0.5`），并通过增强阴影（`shadow-xl` 变 `shadow-2xl`）来聚焦视线。
- Tinted Diffusion: 抛弃死黑色的阴影。悬停高光操作（如主按钮）时，必须散发出与主色同色系的柔和光晕（如 `hover:shadow-[0_8px_20px_rgba(74,157,154,0.25)]`），维持整体的温暖氛围。
- Data Pulse: 增强数据易读性。当悬停在数据卡片上时，可令内部的关键指标（KPI 数值）快速地微量放大（`group-hover:scale-105`）或切换为强调色（青绿或金黄），帮助用户锁定核心信息。
- Warm Utility: 所有状态过渡需兼顾高效与柔和，推荐使用 `duration-200 ease-out`。

## 必须遵循（Do）

- 背景使用暖色调 bg-[#d4a088] 或 bg-[#c9967a]
- 卡片使用奶油白 bg-[#faf8f5] 或 bg-white
- 使用大圆角 rounded-2xl 或 rounded-3xl
- 使用柔和漫射阴影 shadow-xl shadow-black/10
- 图表使用青绿 #4a9d9a 和金黄 #e8b86d 配色
- 文字使用深灰 text-gray-800 或 text-gray-600
- 侧边栏使用半透明白色 bg-white/80 backdrop-blur
- 数据高亮使用点缀色圆形背景

## 绝对禁止（Don't）

- 禁止使用冷色背景（蓝色、紫色）
- 禁止使用纯黑文字 text-black
- 禁止使用硬边阴影
- 禁止使用高饱和度霓虹色
- 禁止使用粗边框 border-2 及以上

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-gray-200/50",
    "radius": "rounded-2xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-lg shadow-black/5",
    "md": "shadow-xl shadow-black/8",
    "lg": "shadow-2xl shadow-black/10",
    "none": "shadow-none",
    "hover": "hover:shadow-2xl hover:-translate-y-1",
    "focus": "focus:ring-2 focus:ring-[#4a9d9a]/30",
    "colored": {
      "teal": "shadow-lg shadow-[#4a9d9a]/25",
      "coral": "shadow-lg shadow-[#c17767]/25",
      "gold": "shadow-lg shadow-[#e8b86d]/25"
    }
  },
  "interaction": {
    "transition": "transition-all duration-200",
    "active": "active:scale-[0.98]",
    "hoverOpacity": "hover:-translate-y-0.5"
  },
  "typography": {
    "heading": "font-semibold text-gray-800",
    "body": "text-gray-600",
    "mono": "font-mono text-gray-700",
    "sizes": {
      "hero": "text-3xl md:text-4xl",
      "h1": "text-2xl md:text-3xl",
      "h2": "text-xl md:text-2xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-12 md:py-16",
    "container": "px-6 md:px-8 lg:px-10",
    "card": "p-5 md:p-6 lg:p-8",
    "gap": {
      "sm": "gap-3",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#d4a088]",
      "secondary": "bg-[#faf8f5]",
      "accent": [
        "bg-[#4a9d9a]",
        "bg-[#e8b86d]",
        "bg-[#c17767]",
        "bg-[#6b8e8e]"
      ]
    },
    "text": {
      "primary": "text-gray-800",
      "secondary": "text-gray-600",
      "muted": "text-gray-400"
    },
    "button": {
      "primary": "bg-[#4a9d9a] text-white",
      "secondary": "bg-white text-gray-700"
    }
  },
  "forbidden": {
    "classes": [
      "bg-blue-500",
      "bg-blue-600",
      "bg-purple-500",
      "bg-purple-600",
      "text-black",
      "rounded-none",
      "rounded-sm",
      "shadow-[0px_0px_0px",
      "border-2",
      "border-4",
      "bg-[#00ffff]",
      "bg-[#ff00ff]",
      "text-[#00ffff]"
    ],
    "patterns": [
      "^rounded-none$",
      "^rounded-sm$",
      "^text-black$",
      "^border-[2-4]$"
    ],
    "reasons": {
      "rounded-none": "Warm Dashboard uses large rounded corners (rounded-2xl or rounded-3xl)",
      "rounded-sm": "Warm Dashboard uses large rounded corners (rounded-2xl or rounded-3xl)",
      "text-black": "Warm Dashboard uses text-gray-800 for primary text, not pure black",
      "border-2": "Warm Dashboard uses subtle single-pixel borders",
      "bg-blue-500": "Warm Dashboard uses warm color palette, avoid cold backgrounds"
    }
  },
  "required": {
    "button": [
      "rounded-xl",
      "shadow-lg",
      "hover:shadow-xl",
      "hover:-translate-y-0.5",
      "transition-all",
      "duration-200",
      "font-medium"
    ],
    "card": [
      "bg-[#faf8f5]",
      "rounded-2xl",
      "md:rounded-3xl",
      "shadow-xl",
      "shadow-black/8",
      "transition-all",
      "duration-300"
    ],
    "input": [
      "w-full",
      "bg-white",
      "border",
      "border-gray-200",
      "rounded-xl",
      "text-gray-800",
      "placeholder:text-gray-400",
      "focus:outline-none",
      "focus:ring-2",
      "focus:ring-[#4a9d9a]/30",
      "focus:border-[#4a9d9a]",
      "transition-all",
      "duration-200"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Warm Dashboard 全局样式 */
:root {
  --warm-bg: #d4a088;
  --warm-bg-light: #e0b8a4;
  --warm-card: #faf8f5;
  --warm-teal: #4a9d9a;
  --warm-gold: #e8b86d;
  --warm-coral: #c17767;
  --warm-sage: #6b8e8e;
}

body {
  background: var(--warm-bg);
  color: #374151;
}

/* 卡片基础样式 */
.warm-card {
  background: var(--warm-card);
  border-radius: 1rem;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.08);
}

/* 侧边栏毛玻璃 */
.warm-sidebar {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}

/* 数据高亮 */
.warm-highlight {
  color: var(--warm-teal);
}

.warm-highlight-negative {
  color: var(--warm-coral);
}

/* 图表颜色 */
.warm-chart-primary {
  fill: var(--warm-gold);
}

.warm-chart-secondary {
  fill: var(--warm-teal);
}
@keyframes warm-dashboard-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes warm-dashboard-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.warm-dashboard-card {
  position: relative;
  overflow: hidden;
}

.warm-dashboard-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(212, 160, 136, 0.05), transparent);
  pointer-events: none;
}

.warm-dashboard-card:hover::before {
  opacity: 1;
}

.warm-dashboard-gradient {
  background: linear-gradient(135deg, #d4a088, #4a9d9a);
}

.warm-dashboard-gradient-text {
  background: linear-gradient(135deg, #d4a088, #4a9d9a);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.warm-dashboard-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.warm-dashboard-animate-in {
  animation: warm-dashboard-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 35,
  "contrast": {
    "score": 17,
    "ratio": 3.2,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#4b5563",
        "bg": "#d4a088",
        "ratio": 3.3,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#9ca3af",
        "bg": "#d4a088",
        "ratio": 1.11,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#4b5563",
        "bg": "#faf8f5",
        "ratio": 7.13,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#4a9d9a",
        "ratio": 3.19,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#4b5563",
        "bg": "#4a9d9a",
        "ratio": 2.37,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#4b5563",
        "bg": "#e8b86d",
        "ratio": 4.14,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#4b5563",
        "bg": "#c17767",
        "ratio": 2.2,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#4b5563",
        "bg": "#6b8e8e",
        "ratio": 2.12,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 77,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-semibold text-gray-800",
    "lineHeight": "not-evaluated"
  },
  "grade": "F"
}
```
