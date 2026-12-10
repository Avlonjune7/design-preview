# macOS Vibrancy（macOS 毛玻璃）

- **Slug**: `macos-vibrancy`
- **类型**: visual · **分类**: modern
- **关键词**: macOS、原生、暗色、毛玻璃、桌面、vibrancy、侧边栏
- **在线 Demo**: https://www.stylekit.top/zh/styles/macos-vibrancy

## 定位与设计哲学

macOS 原生暗色毛玻璃风格。通过多层深灰面板、系统级 backdrop-blur 和极度克制的装饰，还原桌面应用的沉稳质感。

> Native macOS dark vibrancy style. Multi-layer dark gray panels, system-level backdrop-blur, and extreme restraint create the calm, professional feel of a desktop application.

macOS Vibrancy 是 Apple 桌面应用设计语言的 Web 还原。它的核心不是炫技，而是克制。

核心理念：
- 层级即色彩：不用渐变和发光，纯靠背景深浅区分层级（#1c1c1e -> #2c2c2e -> #3a3a3c）
- 系统级模糊：侧边栏使用 backdrop-blur 让底层内容微微透出，模拟 NSVisualEffectView
- 排版驱动：衬线标题 + 无衬线正文 + 等宽代码，三种字体各司其职
- 1px 哲学：所有分隔都是 1px 半透明边框，不用阴影制造深度
- 无装饰主义：没有渐变、没有发光、没有动画，内容本身就是装饰

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一位专精于 macOS Vibrancy 风格的前端开发专家。所有代码都必须遵循以下规范：

## 绝对禁止

- No gradients on any element (backgrounds are solid dark grays)
- No glow effects, no box-shadow larger than 2px spread
- No decorative animations (pulse, bounce, spin)
- No rounded-3xl or rounded-full (max rounded-xl)
- No bright accent colors as backgrounds (only for text highlights)
- No borders thicker than 1px

## 必须遵守

- Use three-depth dark gray system: #1c1c1e (deepest) -> #2c2c2e -> #3a3a3c (lightest)
- Sidebar uses backdrop-blur-xl with bg-[#1c1c1e]/80 for vibrancy effect
- All borders are 1px border-white/8 to border-white/12, never thicker
- Headings use serif font (Georgia, serif), body uses system sans-serif
- Transitions are subtle: duration-200 ease-out, colors only
- Active nav items use slightly lighter background bg-white/8 to bg-white/12
- Code blocks use monospace font with bg-[#1c1c1e] background
- System accent color #0a84ff for interactive highlights

## 绝对规则

- 背景色只能从三级深度系统中选取：#1c1c1e（最深）、#2c2c2e（中间）、#3a3a3c（表面）
- 任何元素都不使用渐变
- 不使用发光效果或大尺寸阴影
- 不使用装饰性动画
- 所有边框都是 1px，透明度在 white/8 到 white/12 之间
- 圆角最大只到 rounded-xl，禁止使用 rounded-3xl 或 rounded-full
- 过渡只作用于颜色，duration-200，ease-out

## 排版

- 标题：衬线字体（Georgia、"Times New Roman"、serif）
- 正文：系统无衬线字体（-apple-system、BlinkMacSystemFont、sans-serif）
- 代码：等宽字体（SF Mono、Menlo、monospace）
- 文字颜色：white/95（主要）、white/70（次要）、white/40（弱化）

## 布局

- 三栏结构：侧边栏（最深）| 中间面板 | 内容区（最浅）
- 侧边栏：bg-[#1c1c1e]/80 backdrop-blur-xl，border-r border-white/8
- 中间面板：bg-[#2c2c2e]，border-r border-white/8
- 内容区：bg-[#2c2c2e] 或 bg-[#3a3a3c]

## 交互

- Hover：背景轻微提亮（bg-white/5 到 bg-white/8）
- 激活态导航项：bg-white/10 配 text-white/95
- Focus：border-white/25 或使用强调色的 ring
- 不使用 hover 上浮，不使用缩放变换

## 自检

1. 任何位置都没有渐变
2. 阴影不超过 2px
3. 只使用 1px 边框
4. 正确使用三级深度灰阶系统
5. 标题用衬线字体，正文用无衬线字体
6. 过渡效果克制（duration-200，只针对颜色）

## 必须遵循（Do）

- Use three-depth dark gray system: #1c1c1e (deepest) -> #2c2c2e -> #3a3a3c (lightest)
- Sidebar uses backdrop-blur-xl with bg-[#1c1c1e]/80 for vibrancy effect
- All borders are 1px border-white/8 to border-white/12, never thicker
- Headings use serif font (Georgia, serif), body uses system sans-serif
- Transitions are subtle: duration-200 ease-out, colors only
- Active nav items use slightly lighter background bg-white/8 to bg-white/12
- Code blocks use monospace font with bg-[#1c1c1e] background
- System accent color #0a84ff for interactive highlights

## 绝对禁止（Don't）

- No gradients on any element (backgrounds are solid dark grays)
- No glow effects, no box-shadow larger than 2px spread
- No decorative animations (pulse, bounce, spin)
- No rounded-3xl or rounded-full (max rounded-xl)
- No bright accent colors as backgrounds (only for text highlights)
- No borders thicker than 1px

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-white/10",
    "radius": "rounded-xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-[0_1px_0_rgba(255,255,255,0.05)]",
    "lg": "shadow-[0_2px_8px_rgba(0,0,0,0.3)]",
    "none": "shadow-none",
    "hover": "hover:shadow-none",
    "focus": "focus:shadow-[0_0_0_2px_rgba(100,100,255,0.3)]",
    "colored": {
      "inner": "shadow-none",
      "glow": "shadow-none",
      "blue": "shadow-[0_0_0_2px_rgba(50,130,246,0.4)]",
      "green": "shadow-[0_0_0_2px_rgba(52,199,89,0.4)]"
    }
  },
  "interaction": {
    "transition": "transition-colors duration-200 ease-out",
    "active": "active:opacity-80",
    "hoverOpacity": "hover:bg-white/8"
  },
  "typography": {
    "heading": "font-serif font-semibold text-white/95",
    "body": "text-white/70",
    "mono": "font-mono text-white/80",
    "sizes": {
      "hero": "text-3xl md:text-5xl",
      "h1": "text-2xl md:text-4xl",
      "h2": "text-xl md:text-2xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-12 md:py-16",
    "container": "px-4 md:px-6",
    "card": "p-4 md:p-6",
    "gap": {
      "sm": "gap-2",
      "md": "gap-4",
      "lg": "gap-6"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#1c1c1e]",
      "secondary": "bg-[#2c2c2e]",
      "accent": [
        "bg-[#3a3a3c]",
        "bg-blue-600",
        "bg-indigo-600"
      ]
    },
    "text": {
      "primary": "text-white/95",
      "secondary": "text-white/70",
      "muted": "text-white/40"
    },
    "button": {
      "primary": "bg-[#3a3a3c] text-white/90",
      "secondary": "bg-transparent text-white/70 border border-white/12"
    }
  },
  "forbidden": {
    "classes": [
      "bg-gradient-to-r",
      "bg-gradient-to-br",
      "bg-gradient-to-l",
      "shadow-xl",
      "shadow-2xl",
      "shadow-lg",
      "rounded-3xl",
      "rounded-full",
      "text-yellow-400",
      "text-pink-500",
      "text-green-400",
      "animate-pulse",
      "animate-bounce",
      "border-2",
      "border-4"
    ],
    "patterns": [
      "^bg-gradient",
      "^shadow-(xl|2xl|lg)$",
      "^rounded-(3xl|full)$",
      "^animate-",
      "^border-[2-9]$"
    ],
    "reasons": {
      "bg-gradient-to-r": "macOS Vibrancy uses solid dark backgrounds, not gradients",
      "shadow-xl": "macOS Vibrancy uses minimal shadows, depth comes from background layers",
      "rounded-3xl": "macOS Vibrancy uses moderate rounding (rounded-lg to rounded-xl)",
      "animate-pulse": "macOS Vibrancy avoids decorative animations",
      "border-2": "macOS Vibrancy uses 1px borders only"
    }
  },
  "required": {
    "button": [
      "rounded-lg",
      "transition-colors",
      "duration-200"
    ],
    "card": [
      "bg-[#2c2c2e]",
      "border",
      "border-white/8",
      "rounded-xl"
    ],
    "input": [
      "bg-[#1c1c1e]",
      "border",
      "border-white/10",
      "rounded-lg",
      "text-white/90",
      "placeholder-white/30",
      "focus:outline-none",
      "focus:border-white/25",
      "transition-colors",
      "duration-200"
    ]
  }
}
```

## 完整全局 CSS

```css
/* macOS Vibrancy Global Styles */

:root {
  --mv-bg-deep: #1c1c1e;
  --mv-bg-mid: #2c2c2e;
  --mv-bg-surface: #3a3a3c;
  --mv-border: rgba(255, 255, 255, 0.08);
  --mv-text: rgba(255, 255, 255, 0.95);
  --mv-text-secondary: rgba(255, 255, 255, 0.7);
  --mv-text-muted: rgba(255, 255, 255, 0.4);
  --mv-accent: #0a84ff;
}

.mv-sidebar {
  background: rgba(28, 28, 30, 0.8);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
  border-right: 1px solid var(--mv-border);
}

.mv-panel {
  background: var(--mv-bg-mid);
  border: 1px solid var(--mv-border);
}
@keyframes macos-vibrancy-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes macos-vibrancy-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.macos-vibrancy-card {
  position: relative;
  overflow: hidden;
}

.macos-vibrancy-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(58, 58, 60, 0.05), transparent);
  pointer-events: none;
}

.macos-vibrancy-card:hover::before {
  opacity: 1;
}

.macos-vibrancy-gradient {
  background: linear-gradient(135deg, #3a3a3c, #0a84ff);
}

.macos-vibrancy-gradient-text {
  background: linear-gradient(135deg, #3a3a3c, #0a84ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.macos-vibrancy-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.macos-vibrancy-animate-in {
  animation: macos-vibrancy-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 55,
  "contrast": {
    "score": 50,
    "ratio": 0,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": []
  },
  "readability": {
    "score": 67,
    "fontSize": "text-sm",
    "fontWeight": "font-serif font-semibold text-white/95",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
