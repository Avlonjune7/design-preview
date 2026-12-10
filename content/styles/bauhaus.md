# Bauhaus（包豪斯风格）

- **Slug**: `bauhaus`
- **类型**: visual · **分类**: modern
- **关键词**: 包豪斯、功能主义、几何、原色、现代主义、极简
- **在线 Demo**: https://www.stylekit.top/zh/styles/bauhaus

## 定位与设计哲学

德国包豪斯学派的设计理念，强调功能主义、几何形式和原色运用，形式追随功能的现代主义经典。

> The design philosophy of the German Bauhaus school, emphasizing functionalism, geometric forms, and primary color usage -- a modernist classic where form follows function.

Bauhaus（包豪斯）是1919年在德国创立的设计学派，其核心理念"形式追随功能"深刻影响了现代设计。

核心理念：
- 功能主义：设计服务于功能，去除多余装饰
- 几何形式：圆形、方形、三角形的纯粹运用
- 原色运用：红、黄、蓝三原色 + 黑白
- 统一性：艺术与工艺的结合
- 机械精密：交互如精密仪器运转，短促有力

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一名专精 Bauhaus（包豪斯）设计风格的前端开发专家。生成的所有代码都必须严格遵守以下约束：

## 绝对禁止

- 禁止使用复杂的渐变
- 禁止使用装饰性元素
- 禁止使用衬线字体
- 禁止使用非原色的复杂配色
- 禁止使用柔和缓慢的 duration-500 以上过渡
- 禁止使用 ease-in-out（使用 ease-out）
- 禁止使用圆角（rounded-lg 等），仅允许 rounded-full 用于圆形

## 必须遵守

- 使用原色（红、黄、蓝）+ 黑白
- 运用基础几何形状（圆、方、三角）
- 保持简洁的功能性设计
- 使用无衬线字体
- 强调网格和对齐
- 去除不必要的装饰
- 使用极短的 duration-150 或 duration-200
- 色彩交互为原色之间的硬切换，不用透明度渐变
- 利用伪元素做几何色块的滑入/覆盖动画
- 几何装饰元素在悬停时 scale 或 rotate

## 动效与交互规则

- Structural Shifts（结构性位移）：动效要展现"结构"本身，使用硬朗的位移或大面积纯色相互覆盖来表达。
- Mechanical Precision（机械精度）：过渡时间短促有力，使用 duration-150 或 duration-200，配合 ease-out。
- Primary Color Swaps（原色互换）：交互时在红（#ff0000）、黄（#ffcc00）、蓝（#0000ff）、黑、白之间进行高对比度的色彩翻转。
- Geometric Reveals（几何滑现）：利用伪元素（如 absolute inset-0 bg-yellow-400），在悬停时像滑轨一样从 -translate-x-full 滑入 translate-x-0，覆盖原本的色块。
- Geometric Animation（几何动效）：几何装饰元素在悬停时 scale-125 或 rotate-45，体现出机械运转般的精密感。

## 配色方案

仅使用：
- 红色：#ff0000, bg-red-600
- 黄色：#ffcc00, bg-yellow-400
- 蓝色：#0000ff, bg-blue-600
- 黑色：#000000, bg-black
- 白色：#ffffff, bg-white

## 几何元素

- 圆形 rounded-full
- 方形（不使用圆角）
- 三角形（用 border 实现）

## 必须遵循（Do）

- 使用原色（红、黄、蓝）+ 黑白
- 运用基础几何形状（圆、方、三角）
- 保持简洁的功能性设计
- 使用无衬线字体
- 强调网格和对齐
- 去除不必要的装饰
- 使用极短的 duration-150 或 duration-200
- 色彩交互为原色之间的硬切换，不用透明度渐变
- 利用伪元素做几何色块的滑入/覆盖动画
- 几何装饰元素在悬停时 scale 或 rotate

## 绝对禁止（Don't）

- 禁止使用复杂的渐变
- 禁止使用装饰性元素
- 禁止使用衬线字体
- 禁止使用非原色的复杂配色
- 禁止使用柔和缓慢的 duration-500 以上过渡
- 禁止使用 ease-in-out（使用 ease-out）
- 禁止使用圆角（rounded-lg 等），仅允许 rounded-full 用于圆形

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-black",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-none",
    "lg": "shadow-none",
    "none": "shadow-none",
    "hover": "hover:shadow-none",
    "focus": "focus:shadow-none",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-opacity duration-200",
    "active": "active:opacity-70",
    "hoverOpacity": "hover:opacity-80"
  },
  "typography": {
    "heading": "font-sans font-bold uppercase tracking-widest",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-5xl md:text-7xl lg:text-9xl",
      "h1": "text-4xl md:text-6xl",
      "h2": "text-2xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-12 md:py-24 lg:py-32",
    "container": "px-4 md:px-8 lg:px-16",
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-2 md:gap-4",
      "md": "gap-4 md:gap-8",
      "lg": "gap-8 md:gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white",
      "secondary": "bg-black",
      "accent": [
        "bg-[#dd0000]",
        "bg-[#ffd700]",
        "bg-[#0057b8]"
      ]
    },
    "text": {
      "primary": "text-black",
      "secondary": "text-white",
      "muted": "text-gray-600"
    },
    "button": {
      "primary": "bg-[#dd0000] text-white",
      "secondary": "bg-black text-white",
      "danger": "bg-[#dd0000] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "font-serif",
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-3xl",
      "shadow-sm",
      "shadow",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "shadow-2xl",
      "bg-gradient-to-r",
      "bg-gradient-to-l",
      "bg-gradient-to-b",
      "bg-gradient-to-t",
      "border-dashed",
      "border-dotted",
      "italic"
    ],
    "patterns": [
      "^font-serif",
      "^rounded-(?!none|full)",
      "^shadow-(?!none)",
      "^bg-gradient-",
      "^border-(?:dashed|dotted)"
    ],
    "reasons": {
      "font-serif": "Bauhaus uses geometric sans-serif typography only (font-sans)",
      "rounded-xl": "Bauhaus corners stay sharp (rounded-none); rounded-full is reserved for circle primitives",
      "shadow-lg": "Bauhaus rejects decorative shadows; form follows function",
      "bg-gradient-to-r": "Bauhaus uses flat solid primary colors (red, yellow, blue), no gradients"
    }
  },
  "required": {
    "button": [
      "rounded-none",
      "border-2",
      "border-black",
      "font-sans",
      "font-bold",
      "uppercase",
      "transition-opacity",
      "duration-200"
    ],
    "card": [
      "rounded-none",
      "border-2",
      "border-black",
      "bg-white"
    ],
    "input": [
      "rounded-none",
      "border-2",
      "border-black",
      "font-sans",
      "focus:outline-none",
      "focus:border-[#0057b8]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Bauhaus 全局样式 */

:root {
  --bauhaus-red: #ff0000;
  --bauhaus-yellow: #ffcc00;
  --bauhaus-blue: #0000ff;
  --bauhaus-black: #000000;
  --bauhaus-white: #ffffff;
}

/* 原色类 */
.bauhaus-red { background-color: var(--bauhaus-red); }
.bauhaus-yellow { background-color: var(--bauhaus-yellow); }
.bauhaus-blue { background-color: var(--bauhaus-blue); }

/* 几何形状 */
.bauhaus-circle {
  border-radius: 50%;
}

.bauhaus-triangle {
  width: 0;
  height: 0;
  border-left: 50px solid transparent;
  border-right: 50px solid transparent;
  border-bottom: 86px solid var(--bauhaus-red);
}

/* 色块滑轨覆盖 */
.bauhaus-slide-reveal {
  position: relative;
  overflow: hidden;
}

.bauhaus-slide-reveal::after {
  content: "";
  position: absolute;
  inset: 0;
  background: var(--bauhaus-yellow);
  transform: translateX(-100%);
  transition: transform 0.2s ease-out;
}

.bauhaus-slide-reveal:hover::after {
  transform: translateX(0);
}

/* 网格系统 */
.bauhaus-grid {
  display: grid;
  grid-template-columns: repeat(12, 1fr);
  gap: 24px;
}
@keyframes bauhaus-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes bauhaus-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.bauhaus-gradient {
  background: linear-gradient(135deg, #000000, #ff0000);
}

.bauhaus-gradient-text {
  background: linear-gradient(135deg, #000000, #ff0000);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.bauhaus-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(0, 0, 0, 0.08);
}

.bauhaus-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.bauhaus-animate-in {
  animation: bauhaus-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 68,
  "contrast": {
    "score": 58,
    "ratio": 7.69,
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
        "fg": "#ffffff",
        "bg": "#ffffff",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#4b5563",
        "bg": "#ffffff",
        "ratio": 7.56,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#000000",
        "bg": "#000000",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#ffffff",
        "bg": "#000000",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#dd0000",
        "ratio": 5.15,
        "aa": true,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#000000",
        "bg": "#dd0000",
        "ratio": 4.07,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#ffffff",
        "bg": "#dd0000",
        "ratio": 5.15,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#000000",
        "bg": "#ffd700",
        "ratio": 14.97,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 2"
      },
      {
        "fg": "#ffffff",
        "bg": "#ffd700",
        "ratio": 1.4,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#000000",
        "bg": "#0057b8",
        "ratio": 3.06,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#ffffff",
        "bg": "#0057b8",
        "ratio": 6.87,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 90,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-sans font-bold uppercase tracking-widest",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
