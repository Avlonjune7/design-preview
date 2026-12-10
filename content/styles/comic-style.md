# Comic Style（漫画风格）

- **Slug**: `comic-style`
- **类型**: visual · **分类**: expressive
- **关键词**: 漫画、manga、网点、对话气泡、分镜、动作线、墨线
- **在线 Demo**: https://www.stylekit.top/zh/styles/comic-style

## 定位与设计哲学

灵感源自漫画书和日式漫画的设计风格，浓重的墨线边框、网点填充、对话气泡、动作线和分镜面板布局，充满故事感和视觉冲击力。

> A design style inspired by comic books and manga, featuring heavy ink-line borders, halftone fills, speech bubbles, action lines, and panel layouts, full of narrative and visual impact.

Comic Style 是一种源自漫画书和日式漫画的设计风格，通过浓重的墨线边框、半调网点、对话气泡和动态线条，将界面变成生动的漫画面板。

核心理念：
- 墨线感：使用粗重的黑色边框勾勒元素轮廓
- 网点效果：使用 halftone dots 模拟漫画印刷质感
- 动态感：通过速度线和动作线表达能量与运动
- 叙事性：每个区块都像漫画的一帧，讲述故事
- 情绪爆发：交互要像 POW! BAM! 一样夸张有力

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Comic Style 设计风格的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止使用过细的边框 border
- 禁止使用渐变作为主要视觉效果
- 禁止使用过于正式的排版
- 禁止缺少动态感和能量感
- 禁止使用圆角（rounded-lg, rounded-xl），对话气泡除外
- 禁止使用过长的 duration（最长 duration-100）

## 必须遵守

- 使用粗黑色边框 border-4 border-black 模拟墨线
- 使用硬边阴影 shadow-[4px_4px_0_#000] 模拟印刷偏移
- 使用对话气泡形状展示信息
- 使用半调网点作为背景纹理
- 文字使用大写粗体 uppercase font-black
- 按钮使用夸张的悬停效果
- hover 时 scale-110 + rotate(-3deg)，像漫画音效气泡弹出
- group-hover 时隐藏的 NEW! 标签从 scale-0 弹出 scale-100
- active 时阴影瞬间归零，制造墨水压迫感
- hover 时背景网点（radial-gradient）浮现（group-hover:opacity-20）

## Animation & Interaction Rules

- Pop-Art Explosion: 悬停时元素夸张弹出（hover:scale-110 hover:-rotate-3），像漫画音效气泡 POW! BAM! 一样爆发。同时颜色翻转（如 hover:bg-[#ffcc00] hover:text-black）强化戏剧感。
- Halftone Reveal: 按钮/卡片内有隐藏的半调网点背景（radial-gradient），通过 group-hover:opacity-10 浮现（注意：必须用 group-hover 而非 hover，因为该层有 pointer-events-none）。
- Heavy Ink: 点击时（active）硬阴影瞬间归零（active:shadow-none），配合 active:translate-x-2 active:translate-y-2，产生强烈的墨水压迫感。
- Badge Pop: 卡片 group-hover 时，隐藏的 NEW! 标签从 scale-0 瞬间弹出到 scale-100（transition-transform duration-100）。
- Shadow Amplification: hover 时硬阴影从 8px 扩大到 16px，配合 -translate-y-2，强化漫画"翻页"的物理感。

## 配色

主色调：
- 黑色: #1a1a1a (墨线)
- 白色: #ffffff (面板背景)

强调色：
- 红色: #ff3333 (动作、CTA)
- 黄色: #ffcc00 (标签、高亮)
- 蓝色: #3366ff (信息、链接)
- 绿色: #33cc33 (成功)

## 特殊效果

半调网点：background-image: radial-gradient(circle, #000 1px, transparent 1px) + bg-[size:4px_4px]
对话气泡：border-4 border-black rounded-3xl + 三角尾部伪元素
动作线：repeating-linear-gradient
文字效果：[text-shadow:3px_3px_0_#ff3333,-3px_-3px_0_#3366ff]

## 自检

每次生成代码后检查：
1. 所有元素都有粗黑色边框 border-4
2. 使用硬边阴影而非柔和阴影
3. 文字大写加粗
4. 按钮 hover 有 scale-110 + rotate(-3deg) 爆发感
5. 按钮 active 有 shadow-none 瞬间归零
6. 卡片内有 group-hover 触发的隐藏元素

## 必须遵循（Do）

- 使用粗黑色边框 border-4 border-black 模拟墨线
- 使用硬边阴影 shadow-[4px_4px_0_#000] 模拟印刷偏移
- 使用对话气泡形状展示信息
- 使用半调网点作为背景纹理
- 文字使用大写粗体 uppercase font-black
- 按钮使用夸张的悬停效果
- hover 时 scale-110 + rotate(-3deg)，像漫画音效气泡弹出
- group-hover 时隐藏的 NEW! 标签从 scale-0 弹出 scale-100
- active 时阴影瞬间归零，制造墨水压迫感
- hover 时背景网点（radial-gradient）浮现（group-hover:opacity-20）

## 绝对禁止（Don't）

- 禁止使用过细的边框 border
- 禁止使用渐变作为主要视觉效果
- 禁止使用过于正式的排版
- 禁止缺少动态感和能量感
- 禁止使用圆角（rounded-lg, rounded-xl），对话气泡除外
- 禁止使用过长的 duration（最长 duration-100）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-4",
    "color": "border-[#1a1a1a]",
    "radius": "rounded-lg",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[3px_3px_0px_0px_rgba(26,26,26,1)] md:shadow-[4px_4px_0px_0px_rgba(26,26,26,1)]",
    "md": "shadow-[4px_4px_0px_0px_rgba(26,26,26,1)] md:shadow-[6px_6px_0px_0px_rgba(26,26,26,1)]",
    "lg": "shadow-[6px_6px_0px_0px_rgba(26,26,26,1)] md:shadow-[10px_10px_0px_0px_rgba(26,26,26,1)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]",
    "focus": "focus:shadow-[4px_4px_0px_0px_rgba(26,26,26,1)]",
    "colored": {
      "red": "shadow-[4px_4px_0px_0px_rgba(239,68,68,1)]",
      "blue": "shadow-[4px_4px_0px_0px_rgba(59,130,246,1)]",
      "yellow": "shadow-[4px_4px_0px_0px_rgba(250,204,21,1)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-150",
    "active": "active:translate-x-[4px] active:translate-y-[4px]",
    "hoverTranslate": "hover:translate-x-[2px] hover:translate-y-[2px]"
  },
  "typography": {
    "heading": "font-black uppercase tracking-wide",
    "body": "font-sans font-bold",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-5xl md:text-7xl lg:text-8xl",
      "h1": "text-4xl md:text-5xl",
      "h2": "text-2xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-10 md:py-20 lg:py-28",
    "container": "px-4 md:px-8 lg:px-12",
    "card": "p-4 md:p-6",
    "gap": {
      "sm": "gap-2 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#fffef0]",
      "secondary": "bg-[#1a1a1a]",
      "accent": [
        "bg-[#ef4444]",
        "bg-[#3b82f6]",
        "bg-[#facc15]",
        "bg-[#22c55e]"
      ]
    },
    "text": {
      "primary": "text-[#1a1a1a]",
      "secondary": "text-white",
      "muted": "text-[#4a4a4a]"
    },
    "button": {
      "primary": "bg-[#ef4444] text-white",
      "secondary": "bg-[#3b82f6] text-white",
      "danger": "bg-[#1a1a1a] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "border",
      "border-[0.5px]",
      "border-gray-200",
      "border-gray-300",
      "border-slate-200",
      "shadow-sm",
      "shadow",
      "shadow-md",
      "text-gray-400",
      "text-gray-500",
      "text-gray-300",
      "bg-gray-50",
      "bg-gray-100",
      "bg-slate-50",
      "opacity-50",
      "opacity-60",
      "font-light",
      "font-normal"
    ],
    "patterns": [
      "^border-(?:gray|slate)-",
      "^shadow-(?:sm|md|lg|xl)$",
      "^text-(?:gray|slate)-(?:[3-5])",
      "^bg-(?:gray|slate)-(?:[1-3])",
      "^font-(?:light|thin|normal)$"
    ],
    "reasons": {
      "border-gray-200": "Comic style uses thick black ink borders (border-4 border-[#1a1a1a])",
      "shadow-md": "Comic style uses hard-edge offset shadows, not blurred",
      "text-gray-400": "Comic style uses bold high-contrast text, not subtle muted colors",
      "font-light": "Comic style uses bold/black font weights for impact"
    }
  },
  "required": {
    "button": [
      "rounded-lg",
      "border-4",
      "border-[#1a1a1a]",
      "shadow-[4px_4px_0px_0px_rgba(26,26,26,1)]",
      "hover:translate-x-[2px]",
      "hover:translate-y-[2px]",
      "hover:shadow-[2px_2px_0px_0px_rgba(26,26,26,1)]",
      "transition-all",
      "duration-150",
      "font-black",
      "uppercase"
    ],
    "card": [
      "rounded-lg",
      "border-4",
      "border-[#1a1a1a]",
      "bg-[#fffef0]"
    ],
    "input": [
      "rounded-lg",
      "border-4",
      "border-[#1a1a1a]",
      "font-bold",
      "focus:shadow-[4px_4px_0px_0px_rgba(26,26,26,1)]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Comic Style 全局样式 */

:root {
  --comic-black: #1a1a1a;
  --comic-white: #ffffff;
  --comic-red: #ff3333;
  --comic-yellow: #ffcc00;
  --comic-blue: #3366ff;
  --comic-green: #33cc33;
}

/* 半调网点背景 */
.comic-halftone {
  background-image: radial-gradient(circle, var(--comic-black) 1px, transparent 1px);
  background-size: 6px 6px;
}

/* 对话气泡 */
.comic-bubble {
  position: relative;
  background: white;
  border: 4px solid var(--comic-black);
  border-radius: 24px;
  padding: 16px 20px;
}

.comic-bubble::after {
  content: '';
  position: absolute;
  bottom: -20px;
  left: 30px;
  width: 0;
  height: 0;
  border-left: 12px solid transparent;
  border-right: 12px solid transparent;
  border-top: 20px solid var(--comic-black);
}

/* 动作线 */
.comic-speed-lines {
  background: repeating-linear-gradient(
    90deg,
    transparent,
    transparent 8px,
    rgba(0, 0, 0, 0.05) 8px,
    rgba(0, 0, 0, 0.05) 10px
  );
}

/* 漫画面板边框 */
.comic-panel {
  border: 4px solid var(--comic-black);
  box-shadow: 6px 6px 0 var(--comic-black);
}

/* 漫画文字效果 */
.comic-text {
  font-family: 'Comic Sans MS', 'Bangers', cursive, sans-serif;
  font-weight: 900;
  text-transform: uppercase;
}

/* 爆炸效果标签 — hover 时弹出 */
.comic-burst {
  background: var(--comic-yellow);
  border: 3px solid var(--comic-black);
  font-weight: 900;
  transform: rotate(-3deg) scale(0);
  transition: transform 0.1s ease-out;
}

.group:hover .comic-burst {
  transform: rotate(-3deg) scale(1);
}

/* Pop-art 按钮弹出 */
.comic-pop {
  transition: all 0.1s ease-out;
  cursor: crosshair;
}

.comic-pop:hover {
  transform: scale(1.1) rotate(-3deg);
  box-shadow: 10px 10px 0 var(--comic-black);
}

.comic-pop:active {
  transform: scale(0.95) rotate(2deg) translate(4px, 4px);
  box-shadow: none;
}

.comic-style-filter { filter: brightness(1.05) contrast(1.02); }

.comic-style-focus { outline: 2px solid var(--comic-style-primary, currentColor); outline-offset: 2px; }
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 63,
  "contrast": {
    "score": 52,
    "ratio": 6.33,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#1a1a1a",
        "bg": "#fffef0",
        "ratio": 17.14,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#fffef0",
        "ratio": 1.02,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#4a4a4a",
        "bg": "#fffef0",
        "ratio": 8.73,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#1a1a1a",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#ffffff",
        "bg": "#1a1a1a",
        "ratio": 17.4,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#ef4444",
        "ratio": 3.76,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#ef4444",
        "ratio": 4.62,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#ffffff",
        "bg": "#ef4444",
        "ratio": 3.76,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#3b82f6",
        "ratio": 4.73,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#ffffff",
        "bg": "#3b82f6",
        "ratio": 3.68,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#facc15",
        "ratio": 11.36,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#ffffff",
        "bg": "#facc15",
        "ratio": 1.53,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#22c55e",
        "ratio": 7.64,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 4"
      },
      {
        "fg": "#ffffff",
        "bg": "#22c55e",
        "ratio": 2.28,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-black uppercase tracking-wide",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
