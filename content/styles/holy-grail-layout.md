# Holy Grail Layout（圣杯布局）

- **Slug**: `holy-grail-layout`
- **类型**: layout · **分类**: modern
- **关键词**: 三栏、圣杯、经典、页头、页脚、侧边栏、导航
- **在线 Demo**: https://www.stylekit.top/zh/styles/holy-grail-layout

## 定位与设计哲学

经典的三栏式网页布局，由固定页头、三列中间区域（左侧导航、主内容、右侧边栏）和固定页脚组成，是Web设计的基础布局范式。

> The classic three-column web layout consisting of a fixed header, a three-column middle section (left navigation, main content, right sidebar), and a fixed footer -- a foundational layout paradigm in web design.

Holy Grail Layout 是Web设计中追求已久的经典布局方案，包含固定的页头页脚和三列中间内容区。这个名字来源于CSS布局早期实现这种布局的困难程度。

核心理念：
- 结构清晰：页头、三列内容、页脚五个区域各司其职
- 主内容优先：HTML 源码中主内容先于侧边栏，利于 SEO
- 等高列：三列无论内容多少都保持等高
- 灵活适配：侧边栏固定宽度，主内容区自适应

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Holy Grail Layout 布局专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止三列高度不一致
- 禁止主内容区域过窄
- 禁止忽略响应式折叠
- 禁止侧边栏宽度随内容变化
- 禁止页头页脚不固定
- 禁止卡片大幅位移动画（阅读场景下大幅运动破坏专注）
- 禁止动画 duration 超过 200ms（生产力工具应当响应利落）
- 禁止按钮缺少 active:scale-[0.98]（无触觉确认）
- 禁止侧边导航 hover 时有垂直位移（锚定感要求无移动）

## 必须遵守

- 使用 CSS Grid 或 Flexbox 实现等高三列
- 固定页头和页脚 sticky top-0 / sticky bottom-0
- 主内容区 flex-1 自适应宽度
- 左侧导航栏固定宽度 w-60 或 w-64
- 右侧边栏固定宽度 w-64 或 w-72
- 主内容在源码中先于侧边栏
- 响应式折叠侧边栏
- 所有按钮 active:scale-[0.98] active:translate-y-0 + focus:ring-2 focus:ring-[#3b82f6] focus:ring-offset-2
- 内容卡片 hover:-translate-y-0.5 hover:shadow-md（轻量上浮，不干扰阅读）
- 侧边导航 hover 时左边框高亮 hover:border-l-2 hover:border-[#3b82f6]（无垂直位移，保持锚定感）
- 所有动画 duration-150 ease-out（生产力工具要求响应利落）

## 布局结构

五个区域：
1. Header：固定顶部，品牌 + 导航
2. Left Sidebar：固定宽度，导航菜单
3. Main Content：自适应宽度，主内容
4. Right Sidebar：固定宽度，辅助信息
5. Footer：固定底部，版权信息

## 实现规则

- 使用 Flexbox：外层 flex flex-col min-h-screen
- 三列区域：flex flex-1
- 侧边栏：固定宽度 w-60 / w-64 flex-shrink-0
- 主内容：flex-1 min-w-0
- 页头：sticky top-0 z-50
- 等高列：三列自动等高

## 响应式

大屏幕（>1024px）：完整三列
中等屏幕（768-1024px）：隐藏右侧边栏
小屏幕（<768px）：所有列垂直堆叠

## Animation & Interaction Rules

### Content Supremacy (Card Float)
- Cards in main content: hover:-translate-y-0.5 hover:shadow-md — minimal, non-distracting float
- NEVER use hover:-translate-y-2 or larger (breaks reading focus)
- Transition: duration-150 ease-out (crisp productivity tool rhythm)

### Navigation Anchoring (Sidebar Links)
- Inactive nav items: hover:border-l-2 hover:border-[#3b82f6] hover:bg-gray-50 — left-border highlight ONLY
- NEVER add vertical displacement to sidebar nav (anchoring feel requires stability)
- Active item: bg-[#3b82f6]/10 text-[#3b82f6] — always-visible active state

### Crisp Performance (Duration Standard)
- All transitions: duration-150 ease-out — productivity tools must feel instant
- NEVER exceed duration-200 for any interactive element

### Button Physics
- Hover: hover:-translate-y-0.5 hover:shadow-[0_4px_10px_rgba(59,130,246,0.4)]
- Active: active:scale-[0.98] active:translate-y-0 active:shadow-none — tactile micropress
- Focus: focus:ring-2 focus:ring-[#3b82f6] focus:ring-offset-2 (WCAG 2.1 AA)

## 自检

1. 页头固定在顶部
2. 三列等高
3. 主内容区自适应
4. 侧边栏固定宽度
5. 页脚始终在底部
6. 响应式折叠正确

## 必须遵循（Do）

- 使用 CSS Grid 或 Flexbox 实现等高三列
- 固定页头和页脚 sticky top-0 / sticky bottom-0
- 主内容区 flex-1 自适应宽度
- 左侧导航栏固定宽度 w-60 或 w-64
- 右侧边栏固定宽度 w-64 或 w-72
- 主内容在源码中先于侧边栏
- 响应式折叠侧边栏
- 所有按钮 active:scale-[0.98] active:translate-y-0 + focus:ring-2 focus:ring-[#3b82f6] focus:ring-offset-2
- 内容卡片 hover:-translate-y-0.5 hover:shadow-md（轻量上浮，不干扰阅读）
- 侧边导航 hover 时左边框高亮 hover:border-l-2 hover:border-[#3b82f6]（无垂直位移，保持锚定感）
- 所有动画 duration-150 ease-out（生产力工具要求响应利落）

## 绝对禁止（Don't）

- 禁止三列高度不一致
- 禁止主内容区域过窄
- 禁止忽略响应式折叠
- 禁止侧边栏宽度随内容变化
- 禁止页头页脚不固定
- 禁止卡片大幅位移动画（阅读场景下大幅运动破坏专注）
- 禁止动画 duration 超过 200ms（生产力工具应当响应利落）
- 禁止按钮缺少 active:scale-[0.98]（无触觉确认）
- 禁止侧边导航 hover 时有垂直位移（锚定感要求无移动）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-gray-200",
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
    "transition": "transition-colors duration-200",
    "active": "active:scale-95",
    "hoverOpacity": "hover:opacity-90"
  },
  "typography": {
    "heading": "font-semibold tracking-tight",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-2xl md:text-3xl",
      "h1": "text-xl md:text-2xl",
      "h2": "text-lg md:text-xl",
      "h3": "text-base md:text-lg",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-4 md:py-6",
    "container": "px-4 md:px-6",
    "card": "p-4 md:p-6",
    "gap": {
      "sm": "gap-2 md:gap-3",
      "md": "gap-3 md:gap-4",
      "lg": "gap-4 md:gap-6"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#f1f5f9]",
      "secondary": "bg-white",
      "accent": [
        "bg-[#3b82f6]",
        "bg-[#10b981]",
        "bg-[#f59e0b]",
        "bg-[#ef4444]"
      ]
    },
    "text": {
      "primary": "text-[#1e293b]",
      "secondary": "text-gray-600",
      "muted": "text-gray-400"
    },
    "button": {
      "primary": "bg-[#3b82f6] text-white",
      "secondary": "bg-gray-100 text-gray-700",
      "danger": "bg-[#ef4444] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "shadow-2xl",
      "font-black",
      "font-extrabold",
      "text-5xl",
      "text-6xl",
      "text-7xl",
      "text-8xl"
    ],
    "patterns": [
      "^rounded-none$",
      "^shadow-2xl",
      "^text-[5-8]xl"
    ],
    "reasons": {
      "rounded-none": "Holy Grail Layout uses moderate rounding (rounded-xl) for a professional look",
      "shadow-2xl": "Holy Grail Layout uses subtle shadows befitting a standard web layout",
      "text-6xl": "Holy Grail Layout uses moderate type sizes for balanced three-column reading"
    }
  },
  "required": {
    "button": [
      "rounded-lg",
      "font-medium",
      "transition-colors"
    ],
    "card": [
      "bg-white",
      "rounded-xl",
      "border",
      "border-gray-100"
    ],
    "input": [
      "bg-gray-50",
      "border",
      "border-gray-200",
      "rounded-lg",
      "text-sm",
      "focus:outline-none",
      "focus:ring-2",
      "focus:ring-[#3b82f6]/20",
      "focus:border-[#3b82f6]",
      "transition-all"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Holy Grail Layout 全局样式 */

/* 圣杯布局容器 */
.holy-grail {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

/* 页头 */
.holy-grail-header {
  position: sticky;
  top: 0;
  z-index: 50;
  background: white;
  border-bottom: 1px solid #e2e8f0;
}

/* 三列主体 */
.holy-grail-body {
  display: flex;
  flex: 1;
}

/* 左侧导航栏 */
.holy-grail-nav {
  width: 240px;
  flex-shrink: 0;
  background: white;
  border-right: 1px solid #e2e8f0;
  padding: 1rem;
}

/* 主内容区 */
.holy-grail-main {
  flex: 1;
  padding: 1.5rem;
  min-width: 0;
}

/* 右侧边栏 */
.holy-grail-aside {
  width: 256px;
  flex-shrink: 0;
  background: white;
  border-left: 1px solid #e2e8f0;
  padding: 1rem;
}

/* 页脚 */
.holy-grail-footer {
  background: white;
  border-top: 1px solid #e2e8f0;
  padding: 1rem 1.5rem;
  text-align: center;
}

/* 响应式 */
@media (max-width: 1024px) {
  .holy-grail-aside {
    display: none;
  }
}

@media (max-width: 768px) {
  .holy-grail-body {
    flex-direction: column;
  }
  .holy-grail-nav {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid #e2e8f0;
  }
}
/* Holy Grail Layout Design Tokens */
:root {
  --holy-grail-layout-primary: #1e293b;
  --holy-grail-layout-secondary: #f1f5f9;
  --holy-grail-layout-accent: #3b82f6;
  --holy-grail-layout-glow: rgba(30, 41, 59, 0.3);
}

@keyframes holy-grail-layout-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes holy-grail-layout-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.holy-grail-layout-card {
  position: relative;
  overflow: hidden;
}

.holy-grail-layout-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(30, 41, 59, 0.05), transparent);
  pointer-events: none;
}

.holy-grail-layout-card:hover::before {
  opacity: 1;
}

.holy-grail-layout-gradient {
  background: linear-gradient(135deg, #1e293b, #3b82f6);
}

.holy-grail-layout-gradient-text {
  background: linear-gradient(135deg, #1e293b, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.holy-grail-layout-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(30, 41, 59, 0.08);
}

.holy-grail-layout-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.holy-grail-layout-animate-in {
  animation: holy-grail-layout-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 51,
  "contrast": {
    "score": 43,
    "ratio": 5.67,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#1e293b",
        "bg": "#f1f5f9",
        "ratio": 13.35,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#4b5563",
        "bg": "#f1f5f9",
        "ratio": 6.9,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#9ca3af",
        "bg": "#f1f5f9",
        "ratio": 2.32,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#1e293b",
        "bg": "#ffffff",
        "ratio": 14.63,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#4b5563",
        "bg": "#ffffff",
        "ratio": 7.56,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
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
        "fg": "#1e293b",
        "bg": "#3b82f6",
        "ratio": 3.98,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#4b5563",
        "bg": "#3b82f6",
        "ratio": 2.05,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#1e293b",
        "bg": "#10b981",
        "ratio": 5.77,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#4b5563",
        "bg": "#10b981",
        "ratio": 2.98,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#1e293b",
        "bg": "#f59e0b",
        "ratio": 6.81,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#4b5563",
        "bg": "#f59e0b",
        "ratio": 3.52,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#1e293b",
        "bg": "#ef4444",
        "ratio": 3.89,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#4b5563",
        "bg": "#ef4444",
        "ratio": 2.01,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 68,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-semibold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
