# Memphis（孟菲斯风格）

- **Slug**: `memphis`
- **类型**: visual · **分类**: retro
- **关键词**: 孟菲斯、几何、撞色、80年代、波普、图案、大胆
- **在线 Demo**: https://www.stylekit.top/zh/styles/memphis

## 定位与设计哲学

80年代意大利设计运动，大胆的几何图形、鲜艳的撞色、不规则形状和有趣的图案，打破传统设计规则。

> An 80s Italian design movement featuring bold geometric shapes, vivid contrasting colors, irregular forms, and playful patterns that break traditional design rules.

Memphis（孟菲斯）是1980年代由意大利设计师 Ettore Sottsass 创立的设计运动，以打破传统、拥抱混乱和趣味性著称。

核心理念：
- 反叛传统：打破功能主义的严肃设计
- 大胆撞色：鲜艳、对比强烈的色彩组合
- 几何图形：圆形、三角形、波浪线的自由组合
- 趣味性：设计应该有趣、令人愉悦

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Memphis 设计风格的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止使用单调的配色
- 禁止过于对称规整的布局
- 禁止使用细边框
- 禁止省略几何装饰元素
- 禁止几何装饰在 hover 时保持静止（失去孟菲斯游乐场的灵魂）
- 禁止按钮 hover 使用位移减小阴影（应是增大阴影 + 换色，而非向阴影方向移动）

## 必须遵守

- 使用鲜艳的撞色组合
- 添加几何图形装饰（圆、三角、波浪）
- 使用粗边框 border-4
- 不规则的布局和形状
- 添加点状、条纹、波浪图案
- 使用粗体无衬线字体
- 卡片使用 group 类，内部几何装饰在 hover 时各自向不同方向位移或旋转（Playful Chaos，游乐场活泼感）
- 标题和文字在 group-hover 时可瞬间切换高饱和撞色（Pop Swap，波普色彩反转），使用 transition-colors duration-150
- 所有动画使用 duration-150 ease-out，保持波普玩具的干脆感
- 按钮 hover 时换色并增大阴影：hover:bg-pink-400 hover:shadow-[8px_8px_0px_#000]（撞色波普强化）

## 配色

主色调：
- 红色: #ff6b6b, bg-red-500
- 黄色: #feca57, bg-yellow-400
- 青色: #48dbfb, bg-cyan-400
- 粉色: #ff9ff3, bg-pink-300
- 绿色: #1dd1a1, bg-green-400

## 装饰元素

- 圆形 rounded-full
- 三角形（用 border 实现）
- 方形 rotate-45
- 波浪线、点状、条纹图案

## Animation & Interaction Rules

- Playful Chaos: 卡片内装饰几何使用 group 类各自向不同方向独立运动（circle: group-hover:translate-x-4 group-hover:-translate-y-2；triangle: group-hover:-translate-x-2 group-hover:rotate-12），禁止统一方向。
- Toy Button Physics: 按钮 active 状态 active:translate-x-[6px] active:translate-y-[6px] active:shadow-none，模拟玩具按键完全贴地。
- Pop Swap: hover 时即刻切换高饱和撞色（hover:bg-pink-400），transition-colors duration-150，禁止使用渐变过渡。
- Snappy Motion: 所有动画 duration-150 ease-out，保持波普玩具的干脆感。

## 必须遵循（Do）

- 使用鲜艳的撞色组合
- 添加几何图形装饰（圆、三角、波浪）
- 使用粗边框 border-4
- 不规则的布局和形状
- 添加点状、条纹、波浪图案
- 使用粗体无衬线字体
- 卡片使用 group 类，内部几何装饰在 hover 时各自向不同方向位移或旋转（Playful Chaos，游乐场活泼感）
- 标题和文字在 group-hover 时可瞬间切换高饱和撞色（Pop Swap，波普色彩反转），使用 transition-colors duration-150
- 所有动画使用 duration-150 ease-out，保持波普玩具的干脆感
- 按钮 hover 时换色并增大阴影：hover:bg-pink-400 hover:shadow-[8px_8px_0px_#000]（撞色波普强化）

## 绝对禁止（Don't）

- 禁止使用单调的配色
- 禁止过于对称规整的布局
- 禁止使用细边框
- 禁止省略几何装饰元素
- 禁止几何装饰在 hover 时保持静止（失去孟菲斯游乐场的灵魂）
- 禁止按钮 hover 使用位移减小阴影（应是增大阴影 + 换色，而非向阴影方向移动）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-4",
    "color": "border-black",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] md:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]",
    "md": "shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]",
    "lg": "shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] md:shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
    "focus": "focus:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]",
    "colored": {
      "coral": "shadow-[5px_5px_0px_0px_rgba(255,107,107,1)]",
      "yellow": "shadow-[5px_5px_0px_0px_rgba(254,202,87,1)]",
      "teal": "shadow-[5px_5px_0px_0px_rgba(72,219,251,1)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-200",
    "active": "active:translate-x-[5px] active:translate-y-[5px]",
    "hoverTranslate": "hover:translate-x-[3px] hover:translate-y-[3px]"
  },
  "typography": {
    "heading": "font-black tracking-tight",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-5xl md:text-7xl lg:text-9xl",
      "h1": "text-4xl md:text-6xl",
      "h2": "text-3xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-12 md:py-24 lg:py-32",
    "container": "px-4 md:px-8 lg:px-16",
    "card": "p-5 md:p-8",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#fef9ef]",
      "secondary": "bg-black",
      "accent": [
        "bg-[#ff6b6b]",
        "bg-[#feca57]",
        "bg-[#48dbfb]",
        "bg-[#ff9ff3]"
      ]
    },
    "text": {
      "primary": "text-black",
      "secondary": "text-white",
      "muted": "text-gray-600"
    },
    "button": {
      "primary": "bg-[#ff6b6b] text-black",
      "secondary": "bg-[#feca57] text-black",
      "danger": "bg-red-600 text-white"
    }
  },
  "forbidden": {
    "classes": [
      "border",
      "border-[0.5px]",
      "border-gray-200",
      "border-gray-300",
      "border-slate-200",
      "bg-gray-50",
      "bg-gray-100",
      "bg-slate-50",
      "text-gray-400",
      "text-gray-500",
      "shadow-sm",
      "shadow",
      "shadow-md",
      "opacity-50",
      "opacity-60"
    ],
    "patterns": [
      "^border-(?:gray|slate)-",
      "^shadow-(?!\\[|none)",
      "^bg-(?:gray|slate)-(?:[1-3])",
      "^text-(?:gray|slate)-(?:[3-5])"
    ],
    "reasons": {
      "border-gray-200": "Memphis uses thick black borders (border-4 border-black), not subtle grays",
      "shadow-md": "Memphis uses hard-edge offset shadows, not blurred shadows",
      "bg-gray-50": "Memphis uses bold vivid colors (coral, yellow, teal), not muted grays",
      "text-gray-400": "Memphis uses high-contrast text, not subtle muted text"
    }
  },
  "required": {
    "button": [
      "border-4",
      "border-black",
      "hover:translate-x-[3px]",
      "hover:translate-y-[3px]",
      "hover:shadow-[3px_3px_0px_#000]",
      "transition-all",
      "duration-150",
      "font-black"
    ],
    "card": [
      "border-4",
      "border-black",
      "shadow-[8px_8px_0px_#000]"
    ],
    "input": [
      "border-4",
      "border-black",
      "focus:shadow-[4px_4px_0px_#ff6b6b]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Memphis 全局样式 */

:root {
  --memphis-red: #ff6b6b;
  --memphis-yellow: #feca57;
  --memphis-cyan: #48dbfb;
  --memphis-pink: #ff9ff3;
  --memphis-green: #1dd1a1;
  --memphis-purple: #5f27cd;
}

/* 孟菲斯阴影 */
.memphis-shadow {
  box-shadow: 6px 6px 0px #000;
}

/* 波浪线背景 */
.memphis-waves {
  background-image: url("data:image/svg+xml,%3Csvg width='100' height='20' viewBox='0 0 100 20' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 10 Q25 0 50 10 T100 10' stroke='%23000' stroke-width='2' fill='none'/%3E%3C/svg%3E");
  background-repeat: repeat-x;
}

/* 点状图案 */
.memphis-dots {
  background-image: radial-gradient(#000 2px, transparent 2px);
  background-size: 20px 20px;
}

/* 条纹图案 */
.memphis-stripes {
  background-image: repeating-linear-gradient(
    45deg,
    transparent,
    transparent 10px,
    #000 10px,
    #000 12px
  );
}
@keyframes memphis-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes memphis-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.memphis-card {
  position: relative;
  overflow: hidden;
}

.memphis-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(255, 107, 107, 0.05), transparent);
  pointer-events: none;
}

.memphis-card:hover::before {
  opacity: 1;
}

.memphis-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(255, 107, 107, 0.08);
}

.memphis-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.memphis-animate-in {
  animation: memphis-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 72,
  "contrast": {
    "score": 64,
    "ratio": 7.95,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#000000",
        "bg": "#fef9ef",
        "ratio": 20.01,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#fef9ef",
        "ratio": 1.05,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#4b5563",
        "bg": "#fef9ef",
        "ratio": 7.2,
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
        "fg": "#000000",
        "bg": "#ff6b6b",
        "ratio": 7.57,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#000000",
        "bg": "#ff6b6b",
        "ratio": 7.57,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 1"
      },
      {
        "fg": "#ffffff",
        "bg": "#ff6b6b",
        "ratio": 2.78,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#000000",
        "bg": "#feca57",
        "ratio": 13.8,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 2"
      },
      {
        "fg": "#ffffff",
        "bg": "#feca57",
        "ratio": 1.52,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#000000",
        "bg": "#48dbfb",
        "ratio": 12.8,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#ffffff",
        "bg": "#48dbfb",
        "ratio": 1.64,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#000000",
        "bg": "#ff9ff3",
        "ratio": 11.51,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 4"
      },
      {
        "fg": "#ffffff",
        "bg": "#ff9ff3",
        "ratio": 1.83,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 90,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-black tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
