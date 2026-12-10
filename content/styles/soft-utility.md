# Soft Utility（柔和工具风）

- **Slug**: `soft-utility`
- **类型**: visual · **分类**: modern
- **关键词**: 工具应用、手机应用、效率、状态色、柔和层级、高频使用
- **在线 Demo**: https://www.stylekit.top/zh/styles/soft-utility

## 定位与设计哲学

面向高频使用的手机工具 App，使用浅色背景、清晰状态色和柔和层级，在效率与亲和力之间取得平衡。

> A soft utility style for frequently used mobile tools, balancing efficiency and warmth with calm surfaces, clear state colors, and friendly hierarchy.

Soft Utility 面向每天都会打开的工具型 App。它保留柔和色彩和圆润触感，但让状态、输入、筛选和确认拥有比装饰更高的权重。

核心原则：
- 先让用户完成任务，再表达风格
- 颜色承担状态，不用颜色替代文字
- 控件有明确的默认、聚焦、完成和错误状态
- 主要动作固定在拇指容易到达的位置
- 信息密度适中，避免空洞的装饰

## 官方设计系统完整规范（aiRules）

风格：Soft Utility

## 必须遵守

- 使用深青色作为主行动色，保证按钮和正文可读
- 用薄荷、杏色、蓝色区分状态和模块，而不是装饰性铺色
- 在移动端采用底部操作栏和清晰的返回路径
- 所有输入控件提供 focus、error、success 和 disabled 状态
- 使用 rounded-xl 到 rounded-2xl，保持密度而不过度可爱
- 为常用操作提供一键完成和可撤销反馈

## 绝对禁止

- 不要用低对比度文字承载关键任务信息
- 不要为了柔和而移除边界、分隔和状态反馈
- 不要把工具型页面做成纯展示卡片墙
- 不要使用过度弹跳或影响效率的动画
- 不要让主操作在不同页面随意改变位置

## 交互
- 使用 160-240ms 过渡，并在按下时应用 scale-[0.98]
- 各页面的主要控件应位于一致的位置
- 破坏性操作应提供撤销或确认

## 颜色角色
- 表面：#f4f8f6
- 文字：#203b40
- 主色：#2d5b63
- 成功/辅助色：#a9d8cc
- 提示色：#f3c98b
- 次级状态色：#e6b7b0 和 #b8c9ed

## 必须遵循（Do）

- 使用深青色作为主行动色，保证按钮和正文可读
- 用薄荷、杏色、蓝色区分状态和模块，而不是装饰性铺色
- 在移动端采用底部操作栏和清晰的返回路径
- 所有输入控件提供 focus、error、success 和 disabled 状态
- 使用 rounded-xl 到 rounded-2xl，保持密度而不过度可爱
- 为常用操作提供一键完成和可撤销反馈

## 绝对禁止（Don't）

- 不要用低对比度文字承载关键任务信息
- 不要为了柔和而移除边界、分隔和状态反馈
- 不要把工具型页面做成纯展示卡片墙
- 不要使用过度弹跳或影响效率的动画
- 不要让主操作在不同页面随意改变位置

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#2d5b63]",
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
      "primary": "bg-[#f4f8f6]",
      "secondary": "bg-[#2d5b63]",
      "accent": [
        "bg-[#a9d8cc]",
        "bg-[#f3c98b]",
        "bg-[#e6b7b0]",
        "bg-[#b8c9ed]"
      ]
    },
    "text": {
      "primary": "text-[#2d5b63]",
      "secondary": "text-[#a9d8cc]",
      "muted": "text-zinc-500"
    },
    "button": {
      "primary": "bg-[#2d5b63] text-white",
      "secondary": "bg-[#f4f8f6] text-[#2d5b63]",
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
      "bg-[#f4f8f6]"
    ],
    "input": [
      "rounded-lg",
      "border",
      "bg-[#f4f8f6]",
      "focus:outline-none",
      "focus:border-[#2d5b63]",
      "focus:ring-1",
      "focus:ring-[#2d5b63]/30"
    ]
  }
}
```

## 完整全局 CSS

```css
:root { --utility-surface: #f4f8f6; --utility-ink: #203b40; --utility-primary: #2d5b63; --utility-mint: #a9d8cc; --utility-apricot: #f3c98b; }
.utility-status { min-height: 0.5rem; border-radius: 9999px; }
.utility-bottom-bar { padding-bottom: max(0.75rem, env(safe-area-inset-bottom)); }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 52,
  "contrast": {
    "score": 39,
    "ratio": 3.42,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#2d5b63",
        "bg": "#f4f8f6",
        "ratio": 7.03,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#a9d8cc",
        "bg": "#f4f8f6",
        "ratio": 1.47,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#2d5b63",
        "bg": "#2d5b63",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#a9d8cc",
        "bg": "#2d5b63",
        "ratio": 4.8,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#2d5b63",
        "ratio": 7.53,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#2d5b63",
        "bg": "#a9d8cc",
        "ratio": 4.8,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#a9d8cc",
        "bg": "#a9d8cc",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#2d5b63",
        "bg": "#f3c98b",
        "ratio": 4.86,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#a9d8cc",
        "bg": "#f3c98b",
        "ratio": 1.01,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#2d5b63",
        "bg": "#e6b7b0",
        "ratio": 4.22,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#a9d8cc",
        "bg": "#e6b7b0",
        "ratio": 1.14,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#2d5b63",
        "bg": "#b8c9ed",
        "ratio": 4.52,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#a9d8cc",
        "bg": "#b8c9ed",
        "ratio": 1.06,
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
