# Blueprint（工程蓝图）

- **Slug**: `blueprint`
- **类型**: visual · **分类**: minimal
- **关键词**: 蓝图、工程、技术、图纸、网格、标注、坐标
- **在线 Demo**: https://www.stylekit.top/zh/styles/blueprint

## 定位与设计哲学

工程蓝图与技术图纸风格，蓝底白线、网格坐标、标注线和尺寸标记。适合建筑、工程、科技和教育领域。

> Engineering blueprint and technical drawing style with white lines on blue, grid coordinates, annotation lines, and dimension markers. Ideal for architecture, engineering, tech, and education.

Blueprint（工程蓝图）的设计灵感来自传统的氰版蓝图印刷工艺和现代工程制图。蓝色底色上的白色线条是其最具标志性的视觉特征，网格系统、标注线和尺寸标记赋予界面精确、专业、可信赖的气质。

核心理念：
- 蓝底白线：经典蓝图配色，深蓝背景上的白色线条和文字
- 网格系统：背景网格暗示精确的坐标系统和度量单位
- 标注语言：使用标注线、尺寸标记和坐标标记作为装饰与导航元素
- 技术字体：等宽字体强化工程制图的精确感

蓝图风格天然传递出"精心规划"和"专业可靠"的信息。它适合任何需要展现技术深度和工程思维的场景。UI 元素应该看起来像是在图纸上绘制的——按钮如同图例按钮，卡片如同图纸上的局部放大框，输入框如同标注栏。

适合场景：建筑设计事务所、工程咨询公司、科技产品发布页、教育机构、技术文档网站。

## 官方设计系统完整规范（aiRules）

STYLE: Blueprint
TYPE: Engineering technical drawing interface

## 必须遵守

- 背景使用蓝图蓝 bg-[#1e3a5f] 搭配网格线背景效果
- 文字和线条使用白色 text-white 或浅蓝色 text-[#a0c4e8]
- 使用等宽字体 font-mono 增强技术制图感
- 边框使用白色/浅蓝色细线 border border-white/30
- 标注元素使用橙色 text-[#ff6b35] 作为高亮标记
- 卡片使用半透明背景 bg-[#1e3a5f]/60 backdrop-blur-sm
- 添加网格背景 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)]
- 使用虚线元素 border-dashed 模拟辅助线

## 绝对禁止

- 禁止使用暖色调背景
- 禁止使用圆润、柔和的设计元素
- 禁止使用渐变色填充（线条和填充应为纯色）
- 禁止使用发光效果或霓虹阴影
- 禁止使用衬线字体或手写体
- 禁止使用大面积的彩色色块
- 禁止使用圆角过大的元素 rounded-2xl rounded-3xl

COLOR RULES:
- White line: #ffffff (primary elements)
- Blueprint blue: #1e3a5f (background)
- Light blue: #4a90d9, #a0c4e8 (secondary elements)
- Annotation orange: #ff6b35 (highlights, callouts)

SPECIAL EFFECTS:
- Grid background pattern (20px spacing)
- Corner bracket markers on containers
- Dimension lines with end markers
- Coordinate labels as decorative elements

Animation & Interaction Rules:
- CAD Precision: 交互动效必须干脆、精密，优先使用 `duration-100`（可在 75-150ms 范围内微调），避免拖沓的 `ease-in-out`。
- Crosshair Reveals: 悬停可交互元素时，使用 `before`/`after` 或角落标记浮现十字准星与对位提示。
- Blueprint Highlight: 默认以蓝白为主，`active` 或确认态可短暂点亮工程橙 `#ff6b35`，但不能长时间占据主视觉。
- Grid Interaction: 容器 hover 可轻微提高网格线可见度（白线到浅蓝线），仅作为测量反馈，不做情绪化动画。

## 必须遵循（Do）

- 背景使用蓝图蓝 bg-[#1e3a5f] 搭配网格线背景效果
- 文字和线条使用白色 text-white 或浅蓝色 text-[#a0c4e8]
- 使用等宽字体 font-mono 增强技术制图感
- 边框使用白色/浅蓝色细线 border border-white/30
- 标注元素使用橙色 text-[#ff6b35] 作为高亮标记
- 卡片使用半透明背景 bg-[#1e3a5f]/60 backdrop-blur-sm
- 添加网格背景 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)]
- 使用虚线元素 border-dashed 模拟辅助线

## 绝对禁止（Don't）

- 禁止使用暖色调背景
- 禁止使用圆润、柔和的设计元素
- 禁止使用渐变色填充（线条和填充应为纯色）
- 禁止使用发光效果或霓虹阴影
- 禁止使用衬线字体或手写体
- 禁止使用大面积的彩色色块
- 禁止使用圆角过大的元素 rounded-2xl rounded-3xl

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-white/30",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-none",
    "lg": "shadow-[0_2px_10px_rgba(0,0,0,0.3)]",
    "none": "shadow-none",
    "hover": "hover:bg-white/5",
    "focus": "focus:border-[#4a90d9]",
    "colored": {
      "orange": "shadow-[0_0_0_1px_rgba(255,107,53,0.4)]",
      "blue": "shadow-[0_0_0_1px_rgba(74,144,217,0.4)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-200",
    "active": "active:scale-95",
    "hoverScale": "hover:bg-white/10"
  },
  "typography": {
    "heading": "font-mono tracking-wider uppercase",
    "body": "font-mono",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-3xl md:text-5xl lg:text-7xl",
      "h1": "text-2xl md:text-4xl",
      "h2": "text-xl md:text-3xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-16 md:py-24",
    "container": "px-4 md:px-8",
    "card": "p-6",
    "gap": {
      "sm": "gap-4",
      "md": "gap-6",
      "lg": "gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#1e3a5f]",
      "secondary": "bg-[#1e3a5f]/60",
      "accent": [
        "bg-white",
        "bg-[#4a90d9]",
        "bg-[#ff6b35]"
      ]
    },
    "text": {
      "primary": "text-white",
      "secondary": "text-[#a0c4e8]",
      "muted": "text-white/40"
    },
    "button": {
      "primary": "bg-transparent text-white border border-white/60",
      "secondary": "bg-white text-[#1e3a5f]",
      "danger": "bg-transparent text-[#ff6b35] border border-[#ff6b35]/60"
    }
  },
  "forbidden": {
    "classes": [
      "bg-white",
      "bg-gray-50",
      "bg-gray-100",
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "font-serif",
      "bg-gradient-"
    ],
    "patterns": [
      "^bg-(?:white|gray-(?:50|100|200|300)|slate-(?:50|100|200|300))$",
      "^shadow-(?:sm|md|lg|xl|2xl)",
      "^rounded-(?:xl|2xl|3xl|full)",
      "^font-serif",
      "^bg-gradient-"
    ],
    "reasons": {
      "bg-white": "Blueprint uses deep blue backgrounds, not white",
      "shadow-md": "Blueprint uses minimal shadows; rely on borders and lines",
      "rounded-xl": "Blueprint uses sharp corners for technical precision",
      "font-serif": "Blueprint uses monospace fonts for engineering feel",
      "bg-gradient-": "Blueprint uses flat colors, not gradients"
    }
  },
  "required": {
    "button": [
      "font-mono",
      "uppercase",
      "tracking-wider",
      "transition-all",
      "duration-200"
    ],
    "card": [
      "bg-[#1e3a5f]/90",
      "border",
      "border-white/30"
    ],
    "input": [
      "bg-[#1e3a5f]/60",
      "border",
      "border-white/40",
      "text-white",
      "font-mono",
      "focus:border-white/80",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Blueprint Global Styles */
@layer base {
  body {
    @apply bg-[#1e3a5f] text-white antialiased;
    font-family: 'Courier New', Courier, monospace;
    background-image:
      linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
    background-size: 20px 20px;
  }

  ::selection {
    @apply bg-[#4a90d9] text-white;
  }
}

/* Blueprint grid (denser) */
.blueprint-grid {
  background-image:
    linear-gradient(rgba(255, 255, 255, 0.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.06) 1px, transparent 1px),
    linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
  background-size: 100px 100px, 100px 100px, 20px 20px, 20px 20px;
}

/* Dimension line */
.blueprint-dimension {
  border-top: 1px solid rgba(255, 107, 53, 0.6);
  position: relative;
}
.blueprint-dimension::before,
.blueprint-dimension::after {
  content: '';
  position: absolute;
  top: -4px;
  width: 1px;
  height: 9px;
  background: rgba(255, 107, 53, 0.6);
}
.blueprint-dimension::before { left: 0; }
.blueprint-dimension::after { right: 0; }
/* Blueprint Design Tokens */
:root {
  --blueprint-primary: #ffffff;
  --blueprint-secondary: #1e3a5f;
  --blueprint-accent: #4a90d9;
  --blueprint-glow: rgba(255, 255, 255, 0.3);
}

@keyframes blueprint-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes blueprint-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.blueprint-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(255, 255, 255, 0.08);
}

.blueprint-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.blueprint-animate-in {
  animation: blueprint-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 50,
  "contrast": {
    "score": 39,
    "ratio": 4.81,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#ffffff",
        "bg": "#1e3a5f",
        "ratio": 11.5,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#a0c4e8",
        "bg": "#1e3a5f",
        "ratio": 6.33,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#1e3a5f",
        "ratio": 11.5,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#a0c4e8",
        "bg": "#1e3a5f",
        "ratio": 6.33,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#ffffff",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#a0c4e8",
        "bg": "#ffffff",
        "ratio": 1.82,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#ffffff",
        "bg": "#4a90d9",
        "ratio": 3.34,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#a0c4e8",
        "bg": "#4a90d9",
        "ratio": 1.84,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#ffffff",
        "bg": "#ff6b35",
        "ratio": 2.84,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#a0c4e8",
        "bg": "#ff6b35",
        "ratio": 1.56,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 75,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-mono tracking-wider uppercase",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
