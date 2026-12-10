# Mobile Editorial（移动编辑风）

- **Slug**: `mobile-editorial`
- **类型**: visual · **分类**: minimal
- **关键词**: 移动编辑、手机应用、杂志排版、内容社区、衬线标题、暖纸张
- **在线 Demo**: https://www.stylekit.top/zh/styles/mobile-editorial

## 定位与设计哲学

把杂志排版的节奏压缩进手机屏幕，用衬线标题、暖纸张背景和模块化内容卡片打造有内容感的 App。

> A mobile editorial style that compresses magazine rhythm into a phone screen with serif headlines, warm paper surfaces, and modular content cards.

Mobile Editorial 把手机 App 当作一本可以被滑动阅读的袖珍杂志。内容不是堆在卡片里，而是通过标题、图片、摘要和留白建立节奏。

核心原则：
- 标题负责个性，正文负责阅读
- 一屏只突出一个主要故事或行动
- 颜色克制，珊瑚色只用于动作和强调
- 评论与收藏作为内容旁注出现
- 用稳定的底部导航保持方向感

## 官方设计系统完整规范（aiRules）

风格：Mobile Editorial

必须使用：
- 暖纸白背景 #fffdf8 搭配墨色文字 #24211f
- 有辨识度的衬线展示大标题，搭配易读的无衬线正文
- 单列的移动端阅读流，标题、摘要、元信息与操作顺序清晰
- 细线分隔、宽裕的垂直节奏，以及唯一的珊瑚色行动色
- 评论、作者与收藏操作以内容旁注的形式呈现
- 稳定的底部导航，保持方向感

必须避免：
- 多种强调色相互竞争
- 把桌面端的多列布局硬塞进手机
- 过小的正文字号或过紧的行高
- 用装饰性渐变取代编辑层级

交互：
- 链接使用克制的过渡效果，通过下划线或颜色变化表达
- 展开评论或详情时保留原有的阅读位置
- 触屏设备上的操作区域至少保持 44px 高

配色角色：
- 纸色：#fffdf8
- 墨色：#24211f
- 行动色：#e97b61
- 辅助强调色：#c5d8c1, #e9d7a9, #d7c4e8

绝对禁止：

- 不要使用过多强调色破坏编辑节奏
- 不要让标题、按钮和标签争夺同一视觉焦点
- 不要用大面积渐变替代内容层级
- 不要在手机端强行塞入桌面多列布局
- 不要让正文小于 15px 或行高过紧

必须遵守：

- 使用有性格的衬线标题与清晰的无衬线正文搭配
- 采用暖白纸张背景和细线分割内容层级
- 移动端使用单列流、横向专题卡和底部导航
- 使用珊瑚色作为唯一强行动色
- 让评论、作者和发布时间成为内容旁注
- 为长内容提供清晰的阅读进度和折叠层级

## 必须遵循（Do）

- 使用有性格的衬线标题与清晰的无衬线正文搭配
- 采用暖白纸张背景和细线分割内容层级
- 移动端使用单列流、横向专题卡和底部导航
- 使用珊瑚色作为唯一强行动色
- 让评论、作者和发布时间成为内容旁注
- 为长内容提供清晰的阅读进度和折叠层级

## 绝对禁止（Don't）

- 不要使用过多强调色破坏编辑节奏
- 不要让标题、按钮和标签争夺同一视觉焦点
- 不要用大面积渐变替代内容层级
- 不要在手机端强行塞入桌面多列布局
- 不要让正文小于 15px 或行高过紧

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#24211f]",
    "radius": "rounded-md",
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
      "primary": "bg-[#fffdf8]",
      "secondary": "bg-[#24211f]",
      "accent": [
        "bg-[#e97b61]",
        "bg-[#c5d8c1]",
        "bg-[#e9d7a9]",
        "bg-[#d7c4e8]"
      ]
    },
    "text": {
      "primary": "text-[#24211f]",
      "secondary": "text-[#e97b61]",
      "muted": "text-zinc-500"
    },
    "button": {
      "primary": "bg-[#24211f] text-white",
      "secondary": "bg-[#fffdf8] text-[#24211f]",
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
      "bg-[#fffdf8]"
    ],
    "input": [
      "rounded-lg",
      "border",
      "bg-[#fffdf8]",
      "focus:outline-none",
      "focus:border-[#24211f]",
      "focus:ring-1",
      "focus:ring-[#24211f]/30"
    ]
  }
}
```

## 完整全局 CSS

```css
:root { --editorial-paper: #fffdf8; --editorial-ink: #24211f; --editorial-coral: #e97b61; --editorial-line: rgba(36,33,31,0.16); }
.editorial-reading { text-wrap: balance; }
.editorial-bottom-nav { padding-bottom: max(0.75rem, env(safe-area-inset-bottom)); border-top: 1px solid var(--editorial-line); }
@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 64,
  "contrast": {
    "score": 56,
    "ratio": 6.56,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#24211f",
        "bg": "#fffdf8",
        "ratio": 15.74,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#e97b61",
        "bg": "#fffdf8",
        "ratio": 2.77,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#24211f",
        "bg": "#24211f",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#e97b61",
        "bg": "#24211f",
        "ratio": 5.69,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#24211f",
        "ratio": 16,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#24211f",
        "bg": "#e97b61",
        "ratio": 5.69,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#e97b61",
        "bg": "#e97b61",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#24211f",
        "bg": "#c5d8c1",
        "ratio": 10.64,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 2"
      },
      {
        "fg": "#e97b61",
        "bg": "#c5d8c1",
        "ratio": 1.87,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#24211f",
        "bg": "#e9d7a9",
        "ratio": 11.25,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#e97b61",
        "bg": "#e9d7a9",
        "ratio": 1.98,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#24211f",
        "bg": "#d7c4e8",
        "ratio": 9.87,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 4"
      },
      {
        "fg": "#e97b61",
        "bg": "#d7c4e8",
        "ratio": 1.73,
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
  "grade": "C"
}
```
