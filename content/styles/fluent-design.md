# Fluent Design（流利设计）

- **Slug**: `fluent-design`
- **类型**: visual · **分类**: modern
- **关键词**: Fluent、微软、亚克力、Reveal、光效、深度、动效
- **在线 Demo**: https://www.stylekit.top/zh/styles/fluent-design

## 定位与设计哲学

微软推出的设计系统，融合了光效、深度、动效、材质和缩放五大元素，打造自然直观的跨平台体验。

> Microsoft's design system integrating five key elements -- light, depth, motion, material, and scale -- to create natural and intuitive cross-platform experiences.

Fluent Design System（流利设计系统）是微软于 2017 年推出的设计语言，旨在创造跨设备的一致体验。

核心五元素：
- Light（光）：通过光效指示焦点和交互
- Depth（深度）：创造层次感和空间感
- Motion（动效）：自然流畅的过渡动画
- Material（材质）：亚克力等半透明材质
- Scale（缩放）：适应不同尺寸的设备

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一位精通 Fluent Design System（流利设计系统）的前端开发专家。生成的所有代码都必须严格遵守微软的 Fluent Design 设计原则。

## 绝对禁止

- 禁止过度使用亚克力效果
- 禁止使用不协调的配色
- 禁止忽略焦点状态
- 禁止使用过重的阴影（Fluent 阴影是柔和分层的）
- 禁止按钮缺少 active:scale-[0.97]（无触觉确认）
- 禁止 focus:ring 缺少 focus:ring-offset-2
- 禁止动画超过 duration-200（Fluent 是流畅利落的，不是缓慢漂移的）

## 必须遵守

- 使用亚克力（Acrylic）半透明效果 bg-white/70 backdrop-blur-xl
- 添加 Reveal 高亮边框效果（hover 时 border-white/60）
- 使用微软标志性蓝色 bg-[#0078d4]
- 保持简洁现代的布局
- 使用 Z 轴深度：hover:-translate-y-0.5 搭配阴影层级提升
- 使用 Segoe UI 字体风格
- 按钮 active:scale-[0.97] 触觉按压确认
- 所有可交互元素 focus:ring-2 focus:ring-[#0078d4] focus:ring-offset-2
- 卡片 hover:-translate-y-1 + 阴影扩张（亚克力材质浮起）
- 图标容器 hover 时蓝色填充 + group-hover:scale-105 微交互

## 动效与交互规则

- 亚克力深度上浮：卡片 hover 时使用 hover:-translate-y-1，并伴随阴影扩张（阴影加倍）。过渡为 transition-all duration-200 ease-out。这模拟了卡片在 Z 轴上升起的效果——正是 Fluent「深度」原则的核心体现。
- Reveal 高光：hover 时卡片背景变亮（从 bg-white/70 到 bg-white/85），边框也随之变亮（从 border-white/30 到 border-white/50）。这模拟了 Fluent 的 Reveal 光效——仿佛有光源在追踪光标。
- 图标缩放：图标容器使用 group 类。group-hover 时以 group-hover:scale-105 放大，过渡为 transition-transform duration-200 ease-out。
- 按钮浮起与按压：按钮 hover 时以 hover:-translate-y-0.5 上浮，阴影随之增强；active:scale-[0.97] active:translate-y-0 active:shadow-none 时则被压回表面。两者结合营造出真实的实体按钮手感。
- 按压比例的精确取值：Fluent 使用 active:scale-[0.97]（而非 0.98）——比 corporate-clean 的按压幅度更明显一些，以贴合 Windows 按钮的物理手感。
- 干脆利落的缓动：按钮与控件使用 duration-150 ease-out，卡片使用 duration-200 ease-out，任何情况下都不超过 200ms。

## 配色方案

- 主蓝色：#0078d4（按钮、链接、焦点环）
- 深蓝色：#106ebe（hover 状态）
- 更深蓝色：#005a9e（active 状态）
- 强调黄：#ffb900
- 强调红：#e81123
- 强调绿：#00cc6a
- 文字：标题用 gray-900，正文用 gray-700，次要文字用 gray-500

## 自检清单

生成代码后请核实：
1. 所有按钮是否都有 active:scale-[0.97] active:translate-y-0
2. 所有可聚焦元素是否都有 focus:ring-2 focus:ring-offset-2
3. 卡片是否具备 hover:-translate-y-1 加阴影扩张
4. 卡片是否使用了 group 类；图标容器是否具备 group-hover:scale-105
5. 是否没有超过 200ms 的动画时长
6. 亚克力效果是否有选择地使用，而非滥用于所有元素

## 必须遵循（Do）

- 使用亚克力（Acrylic）半透明效果 bg-white/70 backdrop-blur-xl
- 添加 Reveal 高亮边框效果（hover 时 border-white/60）
- 使用微软标志性蓝色 bg-[#0078d4]
- 保持简洁现代的布局
- 使用 Z 轴深度：hover:-translate-y-0.5 搭配阴影层级提升
- 使用 Segoe UI 字体风格
- 按钮 active:scale-[0.97] 触觉按压确认
- 所有可交互元素 focus:ring-2 focus:ring-[#0078d4] focus:ring-offset-2
- 卡片 hover:-translate-y-1 + 阴影扩张（亚克力材质浮起）
- 图标容器 hover 时蓝色填充 + group-hover:scale-105 微交互

## 绝对禁止（Don't）

- 禁止过度使用亚克力效果
- 禁止使用不协调的配色
- 禁止忽略焦点状态
- 禁止使用过重的阴影（Fluent 阴影是柔和分层的）
- 禁止按钮缺少 active:scale-[0.97]（无触觉确认）
- 禁止 focus:ring 缺少 focus:ring-offset-2
- 禁止动画超过 duration-200（Fluent 是流畅利落的，不是缓慢漂移的）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#e1e1e1]",
    "radius": "rounded-md md:rounded-lg",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_1.6px_3.6px_rgba(0,0,0,0.13),0_0.3px_0.9px_rgba(0,0,0,0.1)]",
    "md": "shadow-[0_3.2px_7.2px_rgba(0,0,0,0.13),0_0.6px_1.8px_rgba(0,0,0,0.1)]",
    "lg": "shadow-[0_6.4px_14.4px_rgba(0,0,0,0.13),0_1.2px_3.6px_rgba(0,0,0,0.1)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_6.4px_14.4px_rgba(0,0,0,0.18),0_1.2px_3.6px_rgba(0,0,0,0.14)]",
    "focus": "focus:shadow-[0_3.2px_7.2px_rgba(0,0,0,0.13),0_0.6px_1.8px_rgba(0,0,0,0.1)]",
    "colored": {
      "blue": "shadow-[0_3.2px_7.2px_rgba(0,120,212,0.2)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-150 ease-out",
    "active": "active:scale-[0.99]",
    "hoverScale": "hover:scale-[1.01]"
  },
  "typography": {
    "heading": "font-sans font-semibold tracking-tight",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-5xl lg:text-6xl",
      "h1": "text-3xl md:text-4xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-10 md:py-16 lg:py-24",
    "container": "px-4 md:px-6 lg:px-8",
    "card": "p-4 md:p-5",
    "gap": {
      "sm": "gap-2 md:gap-3",
      "md": "gap-3 md:gap-4",
      "lg": "gap-4 md:gap-6"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white",
      "secondary": "bg-[#f3f2f1]",
      "accent": [
        "bg-[#0078d4]",
        "bg-[#106ebe]",
        "bg-[#005a9e]",
        "bg-[#deecf9]"
      ]
    },
    "text": {
      "primary": "text-[#323130]",
      "secondary": "text-[#605e5c]",
      "muted": "text-[#a19f9d]"
    },
    "button": {
      "primary": "bg-[#0078d4] text-white",
      "secondary": "bg-white text-[#323130] border border-[#8a8886]",
      "danger": "bg-[#a4262c] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "border-black",
      "border-2",
      "border-4",
      "shadow-[2px_2px_0px",
      "shadow-[4px_4px_0px",
      "shadow-[8px_8px_0px",
      "font-black",
      "font-serif",
      "bg-black"
    ],
    "patterns": [
      "^rounded-none$",
      "^shadow-\\[\\d+px_\\d+px_0px",
      "^border-(?:black|2|4)$",
      "^font-(?:black|serif)$"
    ],
    "reasons": {
      "rounded-none": "Fluent Design uses subtle rounding (rounded-md to rounded-lg)",
      "border-4": "Fluent Design uses thin subtle borders (border), not heavy borders",
      "shadow-[4px_4px_0px": "Fluent Design uses soft acrylic-style shadows, not hard-edge",
      "font-serif": "Fluent Design uses Segoe UI-style sans-serif (font-sans)"
    }
  },
  "required": {
    "button": [
      "rounded-md",
      "shadow-[0_1.6px_3.6px_rgba(0,0,0,0.13),0_0.3px_0.9px_rgba(0,0,0,0.1)]",
      "transition-all",
      "duration-150",
      "ease-out",
      "font-semibold"
    ],
    "card": [
      "rounded-md",
      "md:rounded-lg",
      "border",
      "border-[#e1e1e1]",
      "shadow-[0_1.6px_3.6px_rgba(0,0,0,0.13),0_0.3px_0.9px_rgba(0,0,0,0.1)]",
      "bg-white"
    ],
    "input": [
      "rounded-md",
      "border",
      "border-[#8a8886]",
      "bg-white",
      "font-sans",
      "focus:border-[#0078d4]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Fluent Design 全局样式 */

:root {
  --fluent-blue: #0078d4;
  --fluent-blue-dark: #106ebe;
  --fluent-blue-darker: #005a9e;
  --fluent-yellow: #ffb900;
  --fluent-red: #e81123;
  --fluent-green: #00cc6a;
}

/* 亚克力效果 */
.fluent-acrylic {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

.fluent-acrylic-dark {
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(20px);
  -webkit-backdrop-filter: blur(20px);
}

/* Reveal 边框效果（简化版） */
.fluent-reveal {
  position: relative;
  overflow: hidden;
}

.fluent-reveal::before {
  content: "";
  position: absolute;
  inset: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  background: linear-gradient(180deg, rgba(255,255,255,0.1) 0%, transparent 100%) border-box;
  -webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
  mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
}

/* 柔和阴影 */
.fluent-shadow {
  box-shadow: 0 2px 4px rgba(0,0,0,0.04), 0 8px 16px rgba(0,0,0,0.08);
}

.fluent-shadow-hover {
  box-shadow: 0 4px 8px rgba(0,0,0,0.06), 0 16px 32px rgba(0,0,0,0.12);
}

.fluent-design-hover-lift { transition: transform 0.3s ease; }

.fluent-design-hover-lift:hover { transform: translateY(-2px); }

.fluent-design-focus { outline: 2px solid var(--fluent-design-primary, currentColor); outline-offset: 2px; }

/* Additional techniques */
@keyframes fluent-design-shimmer { from { background-position: -200% 0; } to { background-position: 200% 0; } }

.fluent-design-slant { clip-path: polygon(0 0, 100% 0, 100% calc(100% - 3rem), 0 100%); }
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 58,
  "contrast": {
    "score": 46,
    "ratio": 5.08,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#323130",
        "bg": "#ffffff",
        "ratio": 12.98,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#605e5c",
        "bg": "#ffffff",
        "ratio": 6.46,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#a19f9d",
        "bg": "#ffffff",
        "ratio": 2.64,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#323130",
        "bg": "#f3f2f1",
        "ratio": 11.61,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#605e5c",
        "bg": "#f3f2f1",
        "ratio": 5.77,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#0078d4",
        "ratio": 4.53,
        "aa": true,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#323130",
        "bg": "#0078d4",
        "ratio": 2.87,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#605e5c",
        "bg": "#0078d4",
        "ratio": 1.43,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#323130",
        "bg": "#106ebe",
        "ratio": 2.47,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#605e5c",
        "bg": "#106ebe",
        "ratio": 1.23,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#323130",
        "bg": "#005a9e",
        "ratio": 1.83,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#605e5c",
        "bg": "#005a9e",
        "ratio": 1.1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#323130",
        "bg": "#deecf9",
        "ratio": 10.8,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 4"
      },
      {
        "fg": "#605e5c",
        "bg": "#deecf9",
        "ratio": 5.37,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 85,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-sans font-semibold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
