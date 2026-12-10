# Editorial（编辑杂志风）

- **Slug**: `editorial`
- **类型**: visual · **分类**: minimal
- **关键词**: 杂志排版、衬线字体、优雅留白、网格系统、极简主义
- **在线 Demo**: https://www.stylekit.top/zh/styles/editorial

## 定位与设计哲学

优雅的杂志排版风格，衬线标题、无衬线正文、精致的留白和网格系统。灵感来自高端时尚杂志和报纸排版。暖米色背景、柔和黑文字、精细的透明度层次和动画下划线交互。

> Elegant magazine typography style with serif headings, sans-serif body text, refined whitespace and grid systems. Inspired by high-end fashion magazines and newspaper layouts. Warm cream background, soft black text, fine opacity hierarchy and animated underline interactions.

Editorial（编辑杂志风）设计风格源于传统印刷媒体的排版美学，特别是高端时尚杂志和报纸的设计语言。这种风格强调内容的层次结构、精致的字体搭配和大量留白。

核心理念：
- 内容为王：设计服务于内容，不喧宾夺主。UI 是低声细语，不是大声喊叫
- 字体层次：衬线标题与无衬线正文形成对比，标签使用 uppercase tracking 增加呼吸感
- 留白即美：适当的负空间让内容呼吸，section 间距 py-24 md:py-40 起步
- 单色克制：以 #1C1C1C 与暖米纸为主；唯一例外为陈玫色 #816d70，只用于引文标记和选中态，面积不超过一屏的 2%，禁止其它彩色装饰
- 微妙动效：hover-underline 动画、clip-path reveal、group-hover:italic 等克制而精致的交互

## 官方设计系统完整规范（aiRules）

You are an Editorial design style frontend development expert. All generated code must strictly follow these constraints:

## 绝对禁止

- 以墨黑和暖米纸为主；仅允许陈玫色 #816d70 用于引文标记和选中态，面积不超过一屏的 2%；禁止其它彩色强调
- 禁止使用粗边框或阴影（shadow-*）
- 禁止使用 #0a0a0a 纯黑或 #fafafa 冷白作为主色
- 禁止标题使用无衬线字体
- 禁止过小的行高，正文至少 leading-relaxed
- 禁止元素堆积，保持呼吸感
- 禁止使用渐变、背景图案或装饰性几何元素
- 禁止使用大圆角 rounded-xl 以上

## 必须遵守

- 标题使用衬线字体 font-serif，正文使用无衬线字体 font-sans
- 背景使用暖米色 bg-[#F9F8F6]，文字使用柔和黑 text-[#1C1C1C]
- 使用透明度层次构建灰度：text-[#1C1C1C]/60（次要）、/40（辅助）、/10（边框）
- 标签样式使用 font-sans text-xs tracking-[0.2em] uppercase
- Section 间距至少 py-24 md:py-40，容器内边距 px-6 md:px-12
- 链接和按钮使用 hover-underline 动画下划线效果
- 标题使用 tracking-tighter 紧凑字间距，hero 标题 text-6xl md:text-8xl 起步
- 斜体用于副标题或装饰性文字：italic text-[#1C1C1C]/60
- 表单使用底线输入框 + 浮动标签（peer-focus 模式）
- hover 交互使用 group-hover:italic 和微妙的 transition-all duration-500

## Core Palette

- Background: #F9F8F6 (warm cream, NOT pure white or #fafafa)
- Foreground: #1C1C1C (soft black, NOT #000 or #0a0a0a)
- Opacity hierarchy: text-[#1C1C1C]/60 (secondary), /40 (tertiary), /10 (borders/dividers)
- Reserve the single warm accent, Mauve (#816d70), for quote marks and selected states under two percent of the viewport; no other chromatic accents.

## Typography

- Headings: font-serif, tracking-tighter, weight 400 (never bold)
- Hero titles: text-6xl md:text-8xl lg:text-[9rem] leading-[0.9]
- Labels: font-sans text-xs tracking-[0.2em] uppercase text-[#1C1C1C]/40
- Body: font-sans text-sm or text-base leading-relaxed text-[#1C1C1C]/80
- Italic for decorative subtitles: italic text-[#1C1C1C]/60

## Layout

- Section spacing: py-24 md:py-40 minimum
- Container: max-w-7xl mx-auto px-6 md:px-12
- Generous gaps: gap-12 lg:gap-24
- Content width: max-w-xs or max-w-md for body text
- Use 12-column grids: grid-cols-12 with col-span-5/col-span-7 splits

## Interactions

- Links: hover-underline animation (scaleX from right-to-left on hover)
- Titles: group-hover:italic transition-all duration-500
- Images: group-hover:scale-105 transition-transform duration-1000
- Arrows: group-hover:translate-x-2 transition-transform
- Borders: border-[#1C1C1C]/10, hover:bg-[#1C1C1C]/[0.02]

## Form Fields

- Bottom-border only: border-b border-[#1C1C1C]/20
- Floating labels with peer-focus pattern
- Input text: font-serif text-xl
- Focus: focus:border-[#1C1C1C] (no outline, no shadow, no ring)

## Navigation

- Fixed: fixed top-0 z-50 bg-[#F9F8F6]/90 backdrop-blur-sm
- Logo: font-serif text-lg tracking-[0.3em] uppercase
- Links: font-sans text-xs tracking-[0.2em] uppercase text-[#1C1C1C]/60

## Animation & Interaction Rules

- Cinematic Image Zoom: 配图区域应使用容器裁切 + 子元素慢速放大（如 `group-hover:scale-105 duration-1000`），保持时装大片式凝视感。
- Brutal Contrast: 交互对比应果断，但仅在既有调色盘中反转（`#1C1C1C` 与 `#F9F8F6`），禁止回退到纯黑纯白。
- Text Restraint: 文字本体不位移；hover 提示优先使用细线延展、字色加深等排版型反馈。
- Layout Lines: 分隔线 hover 时可从 `/10` 加深至 `/40`，用于强调网格骨架，不添加阴影和炫技动画。

## 必须遵循（Do）

- 标题使用衬线字体 font-serif，正文使用无衬线字体 font-sans
- 背景使用暖米色 bg-[#F9F8F6]，文字使用柔和黑 text-[#1C1C1C]
- 使用透明度层次构建灰度：text-[#1C1C1C]/60（次要）、/40（辅助）、/10（边框）
- 标签样式使用 font-sans text-xs tracking-[0.2em] uppercase
- Section 间距至少 py-24 md:py-40，容器内边距 px-6 md:px-12
- 链接和按钮使用 hover-underline 动画下划线效果
- 标题使用 tracking-tighter 紧凑字间距，hero 标题 text-6xl md:text-8xl 起步
- 斜体用于副标题或装饰性文字：italic text-[#1C1C1C]/60
- 表单使用底线输入框 + 浮动标签（peer-focus 模式）
- hover 交互使用 group-hover:italic 和微妙的 transition-all duration-500

## 绝对禁止（Don't）

- 以墨黑和暖米纸为主；仅允许陈玫色 #816d70 用于引文标记和选中态，面积不超过一屏的 2%；禁止其它彩色强调
- 禁止使用粗边框或阴影（shadow-*）
- 禁止使用 #0a0a0a 纯黑或 #fafafa 冷白作为主色
- 禁止标题使用无衬线字体
- 禁止过小的行高，正文至少 leading-relaxed
- 禁止元素堆积，保持呼吸感
- 禁止使用渐变、背景图案或装饰性几何元素
- 禁止使用大圆角 rounded-xl 以上

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-border",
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
    "transition": "transition-colors duration-200",
    "active": "active:scale-95",
    "hoverOpacity": "hover:opacity-90"
  },
  "typography": {
    "heading": "font-serif tracking-tight",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-7xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-16 md:py-24 lg:py-32",
    "container": "px-6 md:px-12",
    "card": "p-6",
    "gap": {
      "sm": "gap-4",
      "md": "gap-6 md:gap-8",
      "lg": "gap-8 md:gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-background",
      "secondary": "bg-foreground",
      "accent": [
        "bg-[#816d70]"
      ]
    },
    "text": {
      "primary": "text-foreground",
      "secondary": "text-background",
      "muted": "text-muted"
    },
    "button": {
      "primary": "bg-foreground text-background",
      "secondary": "bg-transparent text-foreground"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-sm",
      "rounded",
      "rounded-md",
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "shadow-sm",
      "shadow",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "shadow-2xl",
      "border-2",
      "border-4",
      "border-8",
      "bg-blue-500",
      "bg-green-500",
      "bg-yellow-500",
      "bg-purple-500",
      "bg-pink-500",
      "bg-gradient-to-r",
      "bg-gradient-to-l",
      "bg-gradient-to-t",
      "bg-gradient-to-b",
      "font-black",
      "font-extrabold"
    ],
    "patterns": [
      "^rounded-(?!none)",
      "^shadow-(?!none)",
      "^border-[248]",
      "^bg-gradient-"
    ],
    "reasons": {
      "rounded-lg": "Editorial uses sharp corners only (rounded-none)",
      "shadow-lg": "Editorial avoids shadows completely",
      "border-4": "Editorial uses thin borders only (border)",
      "bg-gradient-to-r": "Editorial uses solid colors, no gradients",
      "font-black": "Editorial headings use font-serif with normal weight, not bold"
    }
  },
  "required": {
    "button": [
      "text-xs",
      "tracking-[0.2em]",
      "transition-colors",
      "font-sans"
    ],
    "card": [
      "border-[#1C1C1C]/10",
      "transition-colors",
      "border-b"
    ],
    "input": [
      "border-[#1C1C1C]/20",
      "text-xl",
      "focus:outline-none",
      "focus:border-[#1C1C1C]",
      "transition-colors",
      "border-b"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Editorial 全局样式 */
:root {
  --ed-bg: #F9F8F6;
  --ed-fg: #1C1C1C;
}

body {
  font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
  background: var(--ed-bg);
  color: var(--ed-fg);
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3, h4, h5, h6 {
  font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
  font-weight: 400;
  letter-spacing: -0.02em;
}

::selection {
  background: var(--ed-fg);
  color: var(--ed-bg);
}

/* Hover underline animation */
.hover-underline {
  position: relative;
}
.hover-underline::after {
  content: '';
  position: absolute;
  width: 100%;
  transform: scaleX(0);
  height: 1px;
  bottom: 0;
  left: 0;
  background-color: currentColor;
  transform-origin: bottom right;
  transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.hover-underline:hover::after {
  transform: scaleX(1);
  transform-origin: bottom left;
}

/* Clip-path image reveal */
.clip-reveal {
  clip-path: inset(100% 0 0 0);
  transition: clip-path 1.5s cubic-bezier(0.16, 1, 0.3, 1);
}
.clip-reveal.revealed {
  clip-path: inset(0% 0 0 0);
}
@keyframes editorial-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes editorial-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.editorial-gradient {
  background: linear-gradient(135deg, #1C1C1C, #1C1C1C);
}

.editorial-gradient-text {
  background: linear-gradient(135deg, #1C1C1C, #1C1C1C);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.editorial-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(28, 28, 28, 0.08);
}

.editorial-animate-in {
  animation: editorial-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 59,
  "contrast": {
    "score": 50,
    "ratio": 0,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": []
  },
  "readability": {
    "score": 80,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
