# Split Screen（分屏布局）

- **Slug**: `split-screen`
- **类型**: layout · **分类**: modern
- **关键词**: 分屏、对比、左右布局、对称、品牌、展示
- **在线 Demo**: https://www.stylekit.top/zh/styles/split-screen

## 定位与设计哲学

左右对称或不对称的分屏布局，通过对比和平衡创造视觉张力，常用于产品展示、品牌故事、比较页面。

> Symmetric or asymmetric split-screen layout creating visual tension through contrast and balance. Commonly used for product showcases, brand stories, and comparison pages.

Split Screen（分屏布局）是一种将视口分为两个或多个区域的布局方式，通过对比创造视觉张力和叙事效果。

核心理念：
- 对比强调：通过左右对比突出差异或联系
- 视觉平衡：即使不对称也保持视觉重量平衡
- 叙事引导：引导用户视线在两侧之间流动
- 空间利用：充分利用宽屏显示器的优势

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一位专精于 Split Screen（分屏布局）风格的前端开发专家。生成的所有代码都必须严格遵循以下约束：

## 绝对禁止

- 禁止两侧内容完全相同（无意义分屏）
- 禁止移动端仍保持分屏（太窄）
- 禁止两侧视觉重量严重失衡
- 禁止忽略内容阅读顺序
- 禁止分割线过于突兀

## 必须遵守

- 使用 CSS Grid 或 Flexbox 实现分屏 grid grid-cols-2
- 大屏幕保持分屏，小屏幕堆叠 lg:grid-cols-2 grid-cols-1
- 使用对比色或互补内容
- 一侧视觉元素，一侧文字内容
- 保持两侧视觉重量平衡
- 添加过渡动画增强体验
- 考虑分屏滚动锁定效果

## 必须遵循

- 使用 CSS Grid：grid grid-cols-1 lg:grid-cols-2
- 移动端：垂直堆叠（grid-cols-1）
- 桌面端：左右并排（lg:grid-cols-2）
- 每个面板：移动端 min-h-[50vh]，桌面端 min-h-screen
- 平衡两侧面板的视觉重量
- 一侧为视觉展示，一侧为内容

## 布局模式

50/50 分屏：
- grid-cols-1 lg:grid-cols-2
- 两侧面板宽度相等

60/40 分屏：
- grid-cols-1 lg:grid-cols-[60fr_40fr]
- 突出强调其中一侧

粘性分屏：
- 一侧面板使用 sticky 定位（position: sticky, top: 0）
- 另一侧面板正常滚动

## 面板内容

视觉面板：
- 满铺背景图片/颜色/视频
- 极少量的文字叠加
- 内容居中对齐

内容面板：
- 充足的内边距（p-8 lg:p-16）
- 文字左对齐
- 清晰的层级结构

## 响应式

移动端：垂直堆叠，视觉面板在前
平板：可从 md: 断点开始分屏
桌面端：使用恰当比例的完整分屏

## 动效与交互规则

- 反向配重聚焦：hover 其中一侧面板时，另一侧面板会轻微降低饱和度或减弱视觉存在感。
- 锐利的编辑式切换：按钮 hover 直接使用黑白反色，时长短促，不使用渐变缓动技巧。
- 贯穿全屏的分割线：焦点变化时，中央分隔线或分屏接缝可短暂增强，但动效幅度始终保持极简。
- 静止的文字：说明性文字块必须保持位置稳定；正文禁止使用 translate 或 scale。

## 自检清单

生成代码后，请逐项确认：
1. 移动端布局正确堆叠
2. 面板内容形成对比
3. 视觉平衡保持得当
4. 阅读顺序合理
5. 过渡效果流畅

## 必须遵循（Do）

- 使用 CSS Grid 或 Flexbox 实现分屏 grid grid-cols-2
- 大屏幕保持分屏，小屏幕堆叠 lg:grid-cols-2 grid-cols-1
- 使用对比色或互补内容
- 一侧视觉元素，一侧文字内容
- 保持两侧视觉重量平衡
- 添加过渡动画增强体验
- 考虑分屏滚动锁定效果

## 绝对禁止（Don't）

- 禁止两侧内容完全相同（无意义分屏）
- 禁止移动端仍保持分屏（太窄）
- 禁止两侧视觉重量严重失衡
- 禁止忽略内容阅读顺序
- 禁止分割线过于突兀

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-0",
    "color": "border-zinc-300",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-none",
    "lg": "shadow-none",
    "none": "shadow-none",
    "hover": "shadow-none",
    "focus": "shadow-none",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-500",
    "active": "active:scale-95",
    "hoverOpacity": "hover:opacity-90"
  },
  "typography": {
    "heading": "font-bold tracking-tight",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-7xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-base md:text-lg",
      "small": "text-sm"
    }
  },
  "spacing": {
    "section": "py-0",
    "container": "px-8 md:px-12 lg:px-16",
    "card": "p-8 lg:p-16",
    "gap": {
      "sm": "gap-2 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-black",
      "secondary": "bg-white",
      "accent": [
        "bg-[#ff4757]",
        "bg-[#2ed573]",
        "bg-[#1e90ff]",
        "bg-[#ffa502]"
      ]
    },
    "text": {
      "primary": "text-white",
      "secondary": "text-zinc-900",
      "muted": "text-zinc-500"
    },
    "button": {
      "primary": "bg-black text-white",
      "secondary": "bg-white text-black border-2 border-black"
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
      "^rounded-(?!none)",
      "^shadow-(?!none)"
    ],
    "reasons": {
      "rounded-lg": "Split Screen uses sharp edges for strong visual dividers",
      "shadow-lg": "Split Screen relies on contrast between panels, not shadows"
    }
  },
  "required": {
    "button": [
      "font-semibold",
      "transition-colors"
    ],
    "card": [
      "flex",
      "flex-col",
      "justify-center"
    ],
    "input": [
      "bg-transparent",
      "border-b-2",
      "border-zinc-300",
      "text-lg",
      "focus:outline-none",
      "focus:border-black",
      "transition-colors"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Split Screen Global Styles */

/* Base split container */
.split-screen {
  display: grid;
  grid-template-columns: 1fr;
  min-height: 100vh;
}

@media (min-width: 1024px) {
  .split-screen {
    grid-template-columns: 1fr 1fr;
  }
}

/* Ratio variants */
.split-screen-60-40 {
  grid-template-columns: 1fr;
}

@media (min-width: 1024px) {
  .split-screen-60-40 {
    grid-template-columns: 60fr 40fr;
  }
}

.split-screen-40-60 {
  grid-template-columns: 1fr;
}

@media (min-width: 1024px) {
  .split-screen-40-60 {
    grid-template-columns: 40fr 60fr;
  }
}

/* Panel styles */
.split-panel {
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 2rem;
}

@media (min-width: 1024px) {
  .split-panel {
    padding: 4rem;
  }
}

/* Sticky scroll effect */
.split-sticky {
  position: sticky;
  top: 0;
  height: 100vh;
}

/* Diagonal split */
.split-diagonal {
  clip-path: polygon(0 0, 100% 0, 85% 100%, 0 100%);
}

@media (min-width: 1024px) {
  .split-diagonal {
    clip-path: polygon(0 0, 100% 0, 85% 100%, 0 100%);
  }
}

/* Hover reveal effect */
.split-hover-left:hover ~ .split-hover-right {
  flex: 0.3;
}

.split-hover-right:hover {
  flex: 0.7;
}

.split-hover-left, .split-hover-right {
  flex: 0.5;
  transition: flex 0.5s ease;
}
/* Split Screen Design Tokens */
:root {
  --split-screen-primary: #0f0f0f;
  --split-screen-secondary: #ffffff;
  --split-screen-accent: #ff4757;
  --split-screen-glow: rgba(15, 15, 15, 0.3);
}

@keyframes split-screen-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes split-screen-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.split-screen-card {
  position: relative;
  overflow: hidden;
}

.split-screen-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(15, 15, 15, 0.05), transparent);
  pointer-events: none;
}

.split-screen-card:hover::before {
  opacity: 1;
}

.split-screen-gradient {
  background: linear-gradient(135deg, #0f0f0f, #ff4757);
}

.split-screen-gradient-text {
  background: linear-gradient(135deg, #0f0f0f, #ff4757);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.split-screen-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(15, 15, 15, 0.08);
}

.split-screen-animate-in {
  animation: split-screen-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 65,
  "contrast": {
    "score": 57,
    "ratio": 7.79,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#ffffff",
        "bg": "#000000",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#18181b",
        "bg": "#000000",
        "ratio": 1.19,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#ffffff",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#18181b",
        "bg": "#ffffff",
        "ratio": 17.72,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#000000",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#ffffff",
        "bg": "#ff4757",
        "ratio": 3.34,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#18181b",
        "bg": "#ff4757",
        "ratio": 5.31,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#ffffff",
        "bg": "#2ed573",
        "ratio": 1.93,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#18181b",
        "bg": "#2ed573",
        "ratio": 9.18,
        "aa": true,
        "aaa": true,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#ffffff",
        "bg": "#1e90ff",
        "ratio": 3.24,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#18181b",
        "bg": "#1e90ff",
        "ratio": 5.47,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#ffffff",
        "bg": "#ffa502",
        "ratio": 1.97,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#18181b",
        "bg": "#ffa502",
        "ratio": 8.97,
        "aa": true,
        "aaa": true,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 83,
    "fontSize": "text-base md:text-lg",
    "fontWeight": "font-bold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
