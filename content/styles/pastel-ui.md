# Pastel App UI（粉彩应用风）

- **Slug**: `pastel-ui`
- **类型**: visual · **分类**: modern
- **关键词**: 粉彩、手机应用、社区、柔和、高可读性、圆角卡片、快捷反馈
- **在线 Demo**: https://www.stylekit.top/zh/styles/pastel-ui

## 定位与设计哲学

为手机应用设计的温柔粉彩界面，以暖奶油底色、淡紫、薄荷绿和珊瑚色建立轻松但清晰的社区与内容体验。

> A mobile-first pastel interface for community and content apps, using warm cream, lilac, mint, butter yellow, and coral to create a friendly but legible experience.

Pastel App UI 不追求把所有元素都染成浅色，而是用暖奶油色托住内容，用少量粉彩色提示状态与情绪。它适合风格发现、生活方式、收藏和社区类手机应用。

核心原则：
- 颜色表达情绪，深色文字表达结构
- 卡片适合触摸，按钮拥有明确主次
- 评分、收藏和快捷反馈在首屏附近可见
- 移动端优先，底部导航保持稳定
- 柔和不等于低对比，正文和控件保持可读

## 官方设计系统完整规范（aiRules）

风格：Pastel App UI

## 必须遵守

- 使用暖奶油色作为主背景，粉彩色只承担分组和状态提示
- 使用 rounded-2xl 到 rounded-3xl 的卡片与触控控件
- 移动端优先设计底部导航、单列信息流和拇指可达操作
- 将收藏、使用、评分和快捷反馈放在内容决策点附近
- 使用深灰或深紫文字保证正文对比度
- 用细边框和柔和阴影区分层级，避免大面积玻璃效果

## 绝对禁止

- 不要让浅色文字放在浅色背景上
- 不要使用荧光色或高饱和渐变覆盖整个页面
- 不要把所有卡片做成同一颜色和同一层级
- 不要把关键操作藏在页面最底部
- 不要使用过小的触控目标或密集的横向表格

## 交互
- 使用 200-300ms 过渡，悬停时轻微抬起，按下时应用 scale-[0.98]
- 尊重 prefers-reduced-motion 设置
- 确保主要操作在拇指可触及范围内

## 颜色角色
- 背景：#fff8f0
- 主操作：#66508f
- 柔和表面：#d9c7ff 和 #cbefdf
- 情绪强调色：#ffe49a 和 #ffb5a7
- 文字：#332d3d

## 必须遵循（Do）

- 使用暖奶油色作为主背景，粉彩色只承担分组和状态提示
- 使用 rounded-2xl 到 rounded-3xl 的卡片与触控控件
- 移动端优先设计底部导航、单列信息流和拇指可达操作
- 将收藏、使用、评分和快捷反馈放在内容决策点附近
- 使用深灰或深紫文字保证正文对比度
- 用细边框和柔和阴影区分层级，避免大面积玻璃效果

## 绝对禁止（Don't）

- 不要让浅色文字放在浅色背景上
- 不要使用荧光色或高饱和渐变覆盖整个页面
- 不要把所有卡片做成同一颜色和同一层级
- 不要把关键操作藏在页面最底部
- 不要使用过小的触控目标或密集的横向表格

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#66508f]",
    "radius": "rounded-lg",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-sm",
    "md": "shadow-md",
    "lg": "shadow-lg",
    "none": "shadow-none",
    "hover": "hover:shadow-md",
    "focus": "focus:shadow-md"
  },
  "interaction": {
    "transition": "transition-all duration-200",
    "hoverOpacity": "hover:opacity-90",
    "active": "active:scale-[0.98]"
  },
  "typography": {
    "heading": "font-semibold tracking-tight",
    "body": "font-sans",
    "sizes": {
      "hero": "text-4xl md:text-6xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-10 md:py-20",
    "container": "px-4 md:px-8",
    "card": "p-5 md:p-6",
    "gap": {
      "sm": "gap-2 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#fff8f0]",
      "secondary": "bg-[#66508f]",
      "accent": [
        "bg-[#d9c7ff]",
        "bg-[#cbefdf]",
        "bg-[#ffe49a]",
        "bg-[#ffb5a7]"
      ]
    },
    "text": {
      "primary": "text-[#66508f]",
      "secondary": "text-[#d9c7ff]",
      "muted": "text-zinc-500"
    },
    "button": {
      "primary": "bg-[#66508f] text-white",
      "secondary": "bg-[#fff8f0] text-[#66508f]",
      "danger": "bg-red-500 text-white"
    }
  },
  "forbidden": {
    "classes": [],
    "patterns": [],
    "reasons": {}
  },
  "required": {
    "button": [
      "rounded-lg",
      "border",
      "font-medium"
    ],
    "card": [
      "rounded-lg",
      "border",
      "bg-[#fff8f0]"
    ],
    "input": [
      "rounded-lg",
      "border",
      "bg-[#fff8f0]",
      "focus:outline-none",
      "focus:border-[#66508f]",
      "focus:ring-1",
      "focus:ring-[#66508f]/30"
    ]
  }
}
```

## 完整全局 CSS

```css
:root { --pastel-cream: #fff8f0; --pastel-lilac: #d9c7ff; --pastel-mint: #cbefdf; --pastel-butter: #ffe49a; --pastel-coral: #ffb5a7; --pastel-ink: #332d3d; }
.pastel-surface { background: var(--pastel-cream); color: var(--pastel-ink); }
.pastel-bottom-nav { padding-bottom: max(0.75rem, env(safe-area-inset-bottom)); }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 43,
  "contrast": {
    "score": 26,
    "ratio": 3.37,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#66508f",
        "bg": "#fff8f0",
        "ratio": 6.41,
        "aa": true,
        "aaa": false,
        "context": "Text on background"
      },
      {
        "fg": "#d9c7ff",
        "bg": "#fff8f0",
        "ratio": 1.47,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#66508f",
        "bg": "#66508f",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#d9c7ff",
        "bg": "#66508f",
        "ratio": 4.36,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#66508f",
        "ratio": 6.75,
        "aa": true,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#66508f",
        "bg": "#d9c7ff",
        "ratio": 4.36,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#d9c7ff",
        "bg": "#d9c7ff",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#66508f",
        "bg": "#cbefdf",
        "ratio": 5.45,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#d9c7ff",
        "bg": "#cbefdf",
        "ratio": 1.25,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#66508f",
        "bg": "#ffe49a",
        "ratio": 5.41,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#d9c7ff",
        "bg": "#ffe49a",
        "ratio": 1.24,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#66508f",
        "bg": "#ffb5a7",
        "ratio": 3.99,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#d9c7ff",
        "bg": "#ffb5a7",
        "ratio": 1.09,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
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
