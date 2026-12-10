# Fixed Sidebar（固定侧边栏布局）

- **Slug**: `sidebar-fixed`
- **类型**: layout · **分类**: modern
- **关键词**: 侧边栏、后台、管理、导航、仪表盘、应用
- **在线 Demo**: https://www.stylekit.top/zh/styles/sidebar-fixed

## 定位与设计哲学

固定位置的侧边导航栏与可滚动主内容区的应用布局，适合后台管理、文档站点、仪表盘、SaaS 应用。

> Application layout with a fixed sidebar navigation and scrollable main content area. Ideal for admin dashboards, documentation sites, dashboards, and SaaS applications.

Fixed Sidebar（固定侧边栏布局）是应用型界面的经典布局，提供持久可见的导航同时最大化内容展示空间。

核心理念：
- 导航常驻：重要入口始终可及
- 内容优先：主区域最大化利用
- 层级清晰：侧边栏体现信息架构
- 响应适配：小屏幕优雅收起

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

You are a frontend expert specializing in Fixed Sidebar layout. All generated code must strictly follow these constraints:

## 必须遵守

- 侧边栏使用 fixed 或 sticky 定位
- 主内容区设置左边距 ml-64 或 pl-64
- 移动端侧边栏可收起为抽屉或汉堡菜单
- 提供展开/收起侧边栏的控制
- 侧边栏宽度统一 w-64 (256px) 或 w-72 (288px)
- 当前页面在侧边栏中高亮显示
- 侧边栏可以包含品牌 logo、导航、用户信息
- 导航项交互保持快速克制（duration-150），优先颜色和轻微图标位移反馈
- 当前激活项使用稳定锚点（如左侧强调线）而非浮动动画
- 主内容卡片 hover 仅允许微弱抬升和轻量阴影扩散

## 绝对禁止

- 禁止侧边栏过宽影响主内容区
- 禁止移动端仍保持展开侧边栏
- 禁止忽略当前页面状态指示
- 禁止导航层级过深难以操作
- 禁止侧边栏内容溢出无滚动
- 禁止侧边栏菜单使用弹跳、旋转等花哨动画
- 禁止激活项缺少清晰视觉锚点

## Absolute Prohibitions

- Do NOT make sidebar too wide (max 280px)
- Do NOT keep sidebar expanded on mobile
- Do NOT forget current page indicator
- Do NOT create overly deep navigation
- Do NOT ignore sidebar overflow scroll

## Structure

Sidebar (top to bottom):
1. Logo/Brand area
2. Search (optional)
3. Main navigation (scrollable)
4. Secondary nav or settings
5. User profile/account

Main content:
- Left margin matches sidebar width
- Own scrolling context
- Header area for page title
- Content area below

## Responsive

Desktop (1024px+):
- Full sidebar visible
- Main content with left margin

Tablet/Mobile (< 1024px):
- Sidebar as off-canvas drawer
- Hamburger menu button
- Overlay when sidebar open
- Main content full width

## Navigation

- Group related items
- Use icons + labels
- Highlight active item
- Support nested items (accordion)
- Tooltips when collapsed

## Self-Check

After generating code, verify:
1. Sidebar is fixed position
2. Main content has correct margin
3. Mobile has hamburger menu
4. Current page is highlighted
5. Sidebar scrolls if content overflows

## Animation & Interaction Rules

- Frictionless Utility: 高交互区统一使用 duration-150，避免花哨动效打断效率。
- Magnetic Icon Shift: hover 时 icon 轻微右移（translate-x-0.5），引导视线进入主内容区。
- Solid Active State: 当前项保持稳定锚点（左侧强调线或加粗边界），避免漂浮感。
- Content Lift: 主区卡片 hover 仅允许 -translate-y-0.5 和轻量阴影，保证阅读稳定。

## 必须遵循（Do）

- 侧边栏使用 fixed 或 sticky 定位
- 主内容区设置左边距 ml-64 或 pl-64
- 移动端侧边栏可收起为抽屉或汉堡菜单
- 提供展开/收起侧边栏的控制
- 侧边栏宽度统一 w-64 (256px) 或 w-72 (288px)
- 当前页面在侧边栏中高亮显示
- 侧边栏可以包含品牌 logo、导航、用户信息
- 导航项交互保持快速克制（duration-150），优先颜色和轻微图标位移反馈
- 当前激活项使用稳定锚点（如左侧强调线）而非浮动动画
- 主内容卡片 hover 仅允许微弱抬升和轻量阴影扩散

## 绝对禁止（Don't）

- 禁止侧边栏过宽影响主内容区
- 禁止移动端仍保持展开侧边栏
- 禁止忽略当前页面状态指示
- 禁止导航层级过深难以操作
- 禁止侧边栏内容溢出无滚动
- 禁止侧边栏菜单使用弹跳、旋转等花哨动画
- 禁止激活项缺少清晰视觉锚点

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
      "body": "text-sm",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-6 md:py-8",
    "container": "px-4 md:px-6 lg:px-8",
    "card": "p-4 md:p-6",
    "gap": {
      "sm": "gap-2 md:gap-3",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-zinc-50",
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
      "secondary": "bg-zinc-100 text-zinc-700",
      "danger": "bg-red-500 text-white"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "shadow-2xl",
      "font-black",
      "font-extrabold",
      "text-4xl",
      "text-5xl",
      "text-6xl"
    ],
    "patterns": [
      "^rounded-(?:2xl|3xl|full)",
      "^shadow-2xl",
      "^text-[456]xl"
    ],
    "reasons": {
      "rounded-2xl": "Sidebar Fixed uses compact rounded-lg for functional UI elements",
      "shadow-2xl": "Sidebar Fixed uses subtle shadows for a clean dashboard feel",
      "text-5xl": "Sidebar Fixed uses compact typography appropriate for data-dense layouts"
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
      "border-zinc-200"
    ],
    "input": [
      "bg-zinc-100",
      "border-0",
      "rounded-lg",
      "text-sm",
      "focus:outline-none",
      "focus:ring-2",
      "focus:ring-blue-500/30"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Fixed Sidebar Global Styles */

/* Sidebar base */
.sidebar {
  position: fixed;
  top: 0;
  left: 0;
  width: 16rem; /* 256px */
  height: 100vh;
  background: white;
  border-right: 1px solid #e2e8f0;
  display: flex;
  flex-direction: column;
  z-index: 40;
  transition: transform 0.3s ease;
}

/* Main content offset */
.main-content {
  margin-left: 16rem;
  min-height: 100vh;
}

/* Mobile sidebar hidden by default */
@media (max-width: 1024px) {
  .sidebar {
    transform: translateX(-100%);
  }

  .sidebar.open {
    transform: translateX(0);
  }

  .main-content {
    margin-left: 0;
  }
}

/* Sidebar overlay for mobile */
.sidebar-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  z-index: 30;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.3s, visibility 0.3s;
}

.sidebar-overlay.visible {
  opacity: 1;
  visibility: visible;
}

/* Collapsed sidebar variant */
.sidebar-collapsed {
  width: 4rem; /* 64px */
}

.sidebar-collapsed .sidebar-label {
  display: none;
}

.sidebar-collapsed + .main-content {
  margin-left: 4rem;
}

/* Navigation item active state */
.nav-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: 0.5rem;
  color: #64748b;
  transition: all 0.2s;
}

.nav-item:hover {
  background: #f1f5f9;
  color: #0f172a;
}

.nav-item.active {
  background: #eff6ff;
  color: #2563eb;
  font-weight: 500;
}
/* Fixed Sidebar Design Tokens */
:root {
  --sidebar-fixed-primary: #1e293b;
  --sidebar-fixed-secondary: #f8fafc;
  --sidebar-fixed-accent: #3b82f6;
  --sidebar-fixed-glow: rgba(30, 41, 59, 0.3);
}

@keyframes sidebar-fixed-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes sidebar-fixed-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.sidebar-fixed-card {
  position: relative;
  overflow: hidden;
}

.sidebar-fixed-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(30, 41, 59, 0.05), transparent);
  pointer-events: none;
}

.sidebar-fixed-card:hover::before {
  opacity: 1;
}

.sidebar-fixed-gradient {
  background: linear-gradient(135deg, #1e293b, #3b82f6);
}

.sidebar-fixed-gradient-text {
  background: linear-gradient(135deg, #1e293b, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.sidebar-fixed-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(30, 41, 59, 0.08);
}

.sidebar-fixed-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.sidebar-fixed-animate-in {
  animation: sidebar-fixed-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 69,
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
    "score": 58,
    "fontSize": "text-sm",
    "fontWeight": "font-semibold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
