# Swiss Poster（瑞士海报风）

- **Slug**: `swiss-poster`
- **类型**: visual · **分类**: modern
- **关键词**: 海报、大字体、网格、实验排版、国际主义、平面设计
- **在线 Demo**: https://www.stylekit.top/zh/styles/swiss-poster

## 定位与设计哲学

大胆排版、网格对齐、原色色块和实验性布局。源于瑞士国际主义海报设计传统，以超大字体和强烈的视觉层次构建信息传达。与 swiss-style 的区别在于更注重海报级别的实验性大排版。

> Bold typography, grid alignment, primary color blocks, and experimental layouts. Rooted in the Swiss International Style poster design tradition, building information delivery through oversized type and strong visual hierarchy. Differs from swiss-style by focusing more on poster-level experimental large-scale typography.

Swiss Poster 风格源于瑞士国际主义设计运动的海报传统，追求极致的排版表现力。

核心理念：
- 超大排版：使用极端大小的字体创造视觉冲击（160px 标题 vs 10px 标签）
- 12列网格系统：所有内容严格对齐到 grid-cols-12，使用非对称分栏
- 原色色块：黑白为主，红蓝黄作为大面积色块强调
- 边框分隔：使用 border-2 border-[#000000] 分隔区域，不使用阴影或间距
- 零间距：gap-0 让元素边缘紧贴，以边框线作为视觉分隔
- 无装饰：没有圆角、阴影、渐变、模糊，只有纯色和线条

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一位专精于瑞士海报风格（Swiss Poster）的前端开发专家。生成的所有代码都必须严格遵循以下规范：

## 绝对禁止

- 禁止使用装饰性字体或等宽字体
- 禁止使用超过 rounded-sm 的圆角
- 禁止使用渐变
- 禁止使用虚线边框（border-dashed）
- 禁止使用元素间距（gap-4 等），用 gap-0 + 边框
- 禁止使用任何 `translate`、`scale` 或 `rotate` 动画（Absolute Objectivity — Swiss Poster 用色彩和排版传达，不用运动）
- 禁止使用 `active:scale-[0.98]` 或任何 scale（海报不会因为被触碰而缩放）
- 禁止使用 `transition-all duration-*` 中任何非零延迟（必须 `transition-none` — 印刷颜色切换是瞬时的）
- 禁止 hover 只改变文字颜色而不改变背景（Color Block Invasion 要求整块颜色翻转，不只是文字变色）

## 必须遵守

- 使用超大号无衬线粗体字（font-sans font-black）
- 严格遵循 12 列网格对齐（grid-cols-12）
- 使用黑白为主色调
- 使用原色（红 #ff0000、蓝 #0057b8、黄 #ffcc00）作为色块强调
- 保持直角边缘（rounded-none）
- 文字全部大写（uppercase tracking-widest）
- 使用 border-2 border-[#000000] 分隔区域
- 使用 gap-0 让元素紧贴
- 使用非对称布局（如 3/9、8/4 分栏）
- Absolute Objectivity: zero translate, scale, or shadow on any element — Swiss Poster communicates through color and typography alone, motion is noise
- Snap Transitions: all interactions use `transition-none` — color changes are instantaneous hard cuts, like ink stamped onto paper
- Color Block Invasion: hover replaces background with solid black `hover:bg-[#000000]` and text inverts to white `hover:text-[#ffffff]` — the color block takes over the entire element
- Typographic Highlighting: year/label element switches to `group-hover:text-[#ff0000] transition-none` on hover — the red typographic accent activates like a stamp

## 配色方案

主色：
- 黑色：#000000（文字、边框、背景）
- 白色：#ffffff（背景）
- 红色：#ff0000（色块、hover 状态）
- 蓝色：#0057b8（色块）
- 黄色：#ffcc00（色块）

## 特色元素

- 带可见结构线的 12 列网格系统
- 非对称分栏（不用 6/6，改用 3/9、8/4 等）
- 整块色块背景（整个区块使用红/蓝/黄）
- 可见的网格列标记
- 极端的字号对比（160px vs 10px）
- 边对边的按钮组（gap-0、border-l-0）
- 使用 writing-mode: vertical-lr 的竖排文字
- 用区块边框代替间距作视觉分隔

## 动效与交互规则

- 绝对客观（Absolute Objectivity）：任何可交互元素上都不允许出现 `translate`、`scale` 或 `shadow` 的变化。Swiss Poster 只靠色彩和排版传达信息——运动效果是干扰噪声，会削弱网格本身的权威感。
- 瞬切过渡（Snap Transitions）：所有状态变化都使用 `transition-none`——颜色翻转是瞬间完成的，就像油墨一次性盖印到纸上。禁止使用 `duration-100` 或任何带时长的过渡。
- 色块入侵（Color Block Invasion）：hover 时整个背景替换为纯黑 `hover:bg-[#000000]`，文字反转为 `hover:text-[#ffffff] transition-none`。色块必须完全接管元素——不允许局部填充，也不允许渐变。
- 字体高亮（Typographic Highlighting）：年份/分类标签在 hover 时切换为 `group-hover:text-[#ff0000] transition-none`——红色的排印强调像盖章一样瞬间激活，是黑白构图中唯一的色彩音符。

## 必须遵循（Do）

- 使用超大号无衬线粗体字（font-sans font-black）
- 严格遵循 12 列网格对齐（grid-cols-12）
- 使用黑白为主色调
- 使用原色（红 #ff0000、蓝 #0057b8、黄 #ffcc00）作为色块强调
- 保持直角边缘（rounded-none）
- 文字全部大写（uppercase tracking-widest）
- 使用 border-2 border-[#000000] 分隔区域
- 使用 gap-0 让元素紧贴
- 使用非对称布局（如 3/9、8/4 分栏）
- Absolute Objectivity: zero translate, scale, or shadow on any element — Swiss Poster communicates through color and typography alone, motion is noise
- Snap Transitions: all interactions use `transition-none` — color changes are instantaneous hard cuts, like ink stamped onto paper
- Color Block Invasion: hover replaces background with solid black `hover:bg-[#000000]` and text inverts to white `hover:text-[#ffffff]` — the color block takes over the entire element
- Typographic Highlighting: year/label element switches to `group-hover:text-[#ff0000] transition-none` on hover — the red typographic accent activates like a stamp

## 绝对禁止（Don't）

- 禁止使用装饰性字体或等宽字体
- 禁止使用超过 rounded-sm 的圆角
- 禁止使用渐变
- 禁止使用虚线边框（border-dashed）
- 禁止使用元素间距（gap-4 等），用 gap-0 + 边框
- 禁止使用任何 `translate`、`scale` 或 `rotate` 动画（Absolute Objectivity — Swiss Poster 用色彩和排版传达，不用运动）
- 禁止使用 `active:scale-[0.98]` 或任何 scale（海报不会因为被触碰而缩放）
- 禁止使用 `transition-all duration-*` 中任何非零延迟（必须 `transition-none` — 印刷颜色切换是瞬时的）
- 禁止 hover 只改变文字颜色而不改变背景（Color Block Invasion 要求整块颜色翻转，不只是文字变色）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#000000]",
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
    "transition": "transition-all duration-100 ease-out",
    "active": "active:scale-[0.98]",
    "hoverTranslate": "hover:-translate-y-0.5"
  },
  "typography": {
    "heading": "font-sans font-black uppercase tracking-tighter",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-6xl md:text-[10rem] lg:text-[12rem]",
      "h1": "text-5xl md:text-7xl lg:text-8xl",
      "h2": "text-3xl md:text-5xl lg:text-6xl",
      "h3": "text-xl md:text-2xl lg:text-3xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-0",
    "container": "px-0",
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-0",
      "md": "gap-0",
      "lg": "gap-0"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#ffffff]",
      "secondary": "bg-[#f5f5f5]",
      "accent": [
        "bg-[#ff0000]",
        "bg-[#0057b8]",
        "bg-[#ffcc00]"
      ]
    },
    "text": {
      "primary": "text-[#000000]",
      "secondary": "text-[#000000]/70",
      "muted": "text-[#000000]/30"
    },
    "button": {
      "primary": "bg-[#000000] text-[#ffffff]",
      "secondary": "bg-[#ff0000] text-[#ffffff]",
      "danger": "bg-[#ff0000] text-[#ffffff]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-md",
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-full",
      "bg-gradient-to-r",
      "bg-gradient-to-b",
      "bg-gradient-to-br",
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "backdrop-blur",
      "backdrop-blur-sm",
      "font-serif",
      "font-mono",
      "border-dashed",
      "gap-4",
      "gap-6",
      "gap-8"
    ],
    "patterns": [
      "^rounded-(?:md|lg|xl|2xl|full)$",
      "^bg-gradient-",
      "^shadow-(?:sm|md|lg|xl|2xl)$",
      "^backdrop-blur",
      "^font-serif$",
      "^font-mono$"
    ],
    "reasons": {
      "rounded-lg": "Swiss Poster uses sharp edges only (rounded-none) - geometric precision",
      "bg-gradient-to-r": "Swiss Poster uses flat solid color blocks only, no gradients",
      "shadow-md": "Swiss Poster does not use shadows at all - relies on borders and color blocks for hierarchy",
      "backdrop-blur": "Swiss Poster is clean and opaque, no blur or glass effects",
      "font-serif": "Swiss Poster uses sans-serif only (Helvetica/Akzidenz-Grotesk tradition)",
      "font-mono": "Swiss Poster uses sans-serif only - monospace breaks the typographic tradition",
      "border-dashed": "Swiss Poster uses solid borders only - dashed lines break the clean grid aesthetic",
      "gap-4": "Swiss Poster uses gap-0 - elements butt against each other with borders as separators"
    }
  },
  "required": {
    "button": [
      "rounded-none",
      "font-sans",
      "font-black",
      "uppercase",
      "tracking-widest",
      "border-2",
      "transition-all",
      "duration-100",
      "ease-out"
    ],
    "card": [
      "rounded-none",
      "bg-[#ffffff]",
      "border-2",
      "border-[#000000]"
    ],
    "input": [
      "rounded-none",
      "border-0",
      "border-b-2",
      "border-[#000000]",
      "bg-transparent",
      "font-sans",
      "font-bold",
      "focus:outline-none",
      "focus:border-[#ff0000]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Swiss Poster Global Styles */

:root {
  --sp-black: #000000;
  --sp-white: #ffffff;
  --sp-red: #ff0000;
  --sp-blue: #0057b8;
  --sp-yellow: #ffcc00;
}

/* Structural grid overlay for development */
.sp-grid-overlay {
  background-image:
    linear-gradient(rgba(0, 0, 0, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(0, 0, 0, 0.03) 1px, transparent 1px);
  background-size: calc(100% / 12) 100px;
}

/* Color block accents */
.sp-block-red { background-color: var(--sp-red); }
.sp-block-blue { background-color: var(--sp-blue); }
.sp-block-yellow { background-color: var(--sp-yellow); }

/* Tight tracking for poster headings */
.sp-tight { letter-spacing: -0.05em; }

/* Structural divider line */
.sp-divider {
  border-top: 2px solid var(--sp-black);
}

/* Vertical text for sidebar labels */
.sp-vertical-text {
  writing-mode: vertical-lr;
  transform: rotate(180deg);
  letter-spacing: 0.5em;
}

/* Asymmetric grid helper - 3/9 split */
.sp-grid-3-9 {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
}
.sp-grid-3-9 > :first-child { grid-column: span 3; }
.sp-grid-3-9 > :last-child { grid-column: span 9; }

/* Edge-to-edge buttons */
.sp-button-group {
  display: flex;
  gap: 0;
}
.sp-button-group > * + * {
  border-left: 0;
}
@keyframes swiss-poster-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes swiss-poster-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.swiss-poster-card {
  position: relative;
  overflow: hidden;
}

.swiss-poster-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.05), transparent);
  pointer-events: none;
}

.swiss-poster-card:hover::before {
  opacity: 1;
}

.swiss-poster-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(0, 0, 0, 0.08);
}

.swiss-poster-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.swiss-poster-animate-in {
  animation: swiss-poster-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 82,
  "contrast": {
    "score": 82,
    "ratio": 13.91,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#000000",
        "bg": "#ffffff",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#000000",
        "bg": "#ffffff",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#000000",
        "bg": "#ffffff",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#000000",
        "bg": "#f5f5f5",
        "ratio": 19.26,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#000000",
        "bg": "#f5f5f5",
        "ratio": 19.26,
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
        "fg": "#000000",
        "bg": "#ff0000",
        "ratio": 5.25,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#000000",
        "bg": "#ff0000",
        "ratio": 5.25,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#000000",
        "bg": "#0057b8",
        "ratio": 3.06,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#000000",
        "bg": "#0057b8",
        "ratio": 3.06,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#000000",
        "bg": "#ffcc00",
        "ratio": 13.89,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#000000",
        "bg": "#ffcc00",
        "ratio": 13.89,
        "aa": true,
        "aaa": true,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 83,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-sans font-black uppercase tracking-tighter",
    "lineHeight": "not-evaluated"
  },
  "grade": "B"
}
```
