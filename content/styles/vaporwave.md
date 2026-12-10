# Neon Retro（霓虹复古）

- **Slug**: `vaporwave`
- **类型**: visual · **分类**: retro
- **关键词**: 蒸汽波、复古未来、霓虹、80年代、故障艺术、赛博、合成波、赛博朋克、vaporwave、synthwave、cyberpunk
- **在线 Demo**: https://www.stylekit.top/zh/styles/vaporwave

## 定位与设计哲学

80-90年代复古未来主义美学，粉紫渐变、霓虹色彩、故障艺术效果。包含蒸汽波、合成波、赛博朋克三种变体。

> 80s-90s retro-futuristic aesthetics with pink-purple gradients, neon colors, and glitch art effects. Includes Vaporwave, Synthwave, and Cyberpunk variants.

Vaporwave（蒸汽波）是一种源于2010年代初的网络亚文化美学，融合了80-90年代的消费主义符号、日本文化元素和早期互联网美学。

核心理念：
- 怀旧感：对80-90年代商业美学的戏仿和致敬
- 超现实：希腊雕塑、棕榈树、日落等超现实元素组合
- 霓虹色彩：粉色、青色、紫色的渐变组合
- 故障美学：VHS 故障、扫描线、色差效果

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

# Vaporwave / 霓虹复古 设计系统

你是一个专精 Vaporwave（蒸汽波）美学的前端开发专家。生成的所有代码必须严格遵循以下规范。

## 绝对禁止

- 禁止使用单调的灰色配色
- 禁止使用过于现代简约的设计
- 禁止省略霓虹发光效果
- 禁止使用过于正式的字体
- 禁止仅用单色 glow，必须体现粉青双色发光重影
- 禁止所有交互都过快，hover 需保留漂浮式慢节奏

## 必须遵守

- 使用粉紫青渐变 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500
- 添加霓虹发光效果 shadow-[0_0_20px_rgba(255,113,206,0.5)]
- 使用故障/扫描线效果作为装饰
- 融入日文文字或希腊雕塑元素
- 使用网格线背景营造复古感
- 字体使用粗体或像素风格
- hover 引入迷幻扭曲：轻微旋转、位移与渐变流动
- 点击使用错误弹窗式错位位移，营造旧系统 glitch 反馈
- 霓虹光晕强调粉+青双色散射，形成 Aesthetic 重影效果

## 风格身份
- **名称**：Vaporwave / 霓虹复古 / Synthwave（合成波）
- **类别**：复古、表现力强、高对比度
- **本质**：80-90 年代复古未来主义、消费主义怀旧、数字腐朽感、审美反讽
- **情绪基调**：梦幻、怀旧、超现实，忧郁中带着张扬的活力
- **灵感来源**：80 年代商场、VHS 录像带、早期互联网、希腊雕塑、日本 City Pop

---

## 核心视觉原则

### 1. 背景基础
```
REQUIRED: Deep purple/pink gradient or solid dark colors
- bg-purple-900, bg-pink-900, bg-indigo-900
- bg-gradient-to-b from-purple-900 via-pink-900 to-indigo-900

Add grid overlay for depth:
bg-[linear-gradient(rgba(255,113,206,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,113,206,0.1)_1px,transparent_1px)]
bg-[size:50px_50px]
```

### 2. 霓虹发光系统（双色）
```
REQUIRED: Pink + Cyan dual glow (NOT single color)

TEXT GLOW:
style={{ textShadow: '2px 2px 0px rgba(185,103,255,0.5)' }}

ELEMENT GLOW:
shadow-[0_0_20px_rgba(255,113,206,0.5)]  // Pink
shadow-[0_0_20px_rgba(1,205,254,0.5)]    // Cyan
shadow-[4px_4px_0_rgba(1,205,254,0.6)]   // Hard offset shadow

DUAL IRRADIATION (ghosting effect):
shadow-[0_10px_30px_rgba(255,113,206,0.2)]
hover:shadow-[0_0_50px_rgba(1,205,254,0.4)]
```

### 3. 渐变文字
```jsx
<h1 className="text-transparent bg-clip-text 
  bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400">
  VAPORWAVE
</h1>
```

### 4. 边框系统
```
Asymmetric neon borders:
border-t-2 border-l-2 border-[#ff71ce]/50 
border-b-4 border-r-4 border-[#01cdfe]/50
```

---

## 交互规范

### Hover 效果（Aesthetic Warp）
| 元素 | 效果 | 实现 |
|---------|--------|----------------|
| 按钮 | 渐变流动 + 上浮 | bg-[length:200%_auto] hover:bg-right hover:-translate-y-1 |
| 卡片 | 旋转 + 阴影偏移 | hover:-translate-y-2 hover:rotate-1 hover:shadow-[0_0_50px_...] |
| 文字 | 字距扩展 | group-hover:tracking-[0.4em] |

### Active 状态（Glitch/Error Snap）
```
active:rotate-0 
active:translate-x-[6px] active:translate-y-[6px] 
active:shadow-none
```
模拟旧系统错误弹窗式反馈：突兀的错位位移。

### 高光扫光（Specular Sweep）
```jsx
<span className="absolute inset-0 
  bg-gradient-to-r from-transparent via-white/30 to-transparent 
  -translate-x-full 
  group-hover:translate-x-full 
  transition-transform duration-700" />
```

---

## 动画规则

### 交互物理特性
- **Aesthetic Warp**: Hover 引入轻微旋转、位移与渐变流动。使用 `bg-[length:200%_auto] hover:bg-right`。
- **Glitch/Error Snap**: Active 使用突兀的偏移（translate-x + translate-y），模拟错误弹窗式反馈。
- **Dual-Color Irradiation**: 发光必须同时呈现粉色 #ff71ce 与青色 #01cdfe 的双重重影。
- **Floating Slowness**: 非点击动画使用 `duration-500` 到 `duration-700`，营造数字废墟中缓慢漂浮的感觉。

### 时序指南
| 交互 | 时长 | 缓动 |
|-------------|----------|--------|
| Hover 上浮 | 300-500ms | ease-out |
| 渐变流动 | 500ms | ease-out |
| Active 按下 | instant | — |
| 网格缩放 | 700ms | ease-in-out |

---

## 配色

### 主霓虹色
| Token | Hex | Tailwind | Usage |
|-------|-----|----------|-------|
| 霓虹粉 | #ff71ce | pink-400 | 主色、标题 |
| 霓虹青 | #01cdfe | cyan-400 | 链接、强调色 |
| 霓虹紫 | #b967ff | purple-400 | 次要色 |
| 霓虹绿 | #05ffa1 | — | 高亮 |
| 霓虹黄 | #fffb96 | — | 特殊元素 |

### 背景与表面
| Token | Value | Usage |
|-------|-------|-------|
| 深背景 | bg-purple-900 | 主背景 |
| 面板背景 | bg-[#2b0057]/60 | 卡片背景 |
| 主文字 | text-pink-100 | 正文文字 |
| 发光文字 | text-[#ff71ce] | 强调文字 |

---

## 排版

| 元素 | 类名 |
|---------|---------|
| 标题 | font-black uppercase tracking-[0.2em] text-transparent bg-clip-text bg-gradient-... |
| 正文 | font-medium leading-relaxed drop-shadow-[0_0_5px_rgba(255,113,206,0.5)] |
| 标签 | font-mono font-bold text-xs uppercase |

---

## 特殊元素

### 装饰元素
- 日文文字：アエステティック、新しい、仮想現実
- 希腊雕像/半身像意象
- 棕榈树、日落地平线
- VHS 扫描线与故障效果
- Windows 95/98 界面元素
- 透视网格地面

### 网格背景
```jsx
<div className="absolute inset-0 
  bg-[linear-gradient(rgba(255,113,206,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(1,205,254,0.2)_1px,transparent_1px)] 
  bg-[size:15px_15px] 
  opacity-20 group-hover:opacity-50 group-hover:scale-110 
  transition-all duration-700" 
  style={{ transform: "perspective(200px) rotateX(45deg)" }} />
```

---

## 禁止事项

| 模式 | 原因 |
|---------|--------|
| 单调灰色/黑白配色 | 破坏复古的鲜活感 |
| 现代极简设计 | 与极繁美学相悖 |
| 省略霓虹发光 | 丧失蒸汽波辨识度 |
| 正式衬线字体 | 年代错位、氛围不对 |
| 单色发光 | 必须呈现粉青双色重影 |
| 过快的交互 | 应使用缓慢梦幻的节奏 |

---

## 响应式指南

### 发光缩放
```
Mobile: shadow-[0_0_10px_...]
Desktop (md:): shadow-[0_0_20px_...]
```

### 网格尺寸
```
Mobile: bg-[size:30px_30px]
Desktop: bg-[size:50px_50px]
```

---

## 自检清单

输出代码前，请确认：
- [ ] 背景是紫粉渐变或纯深紫色
- [ ] 霓虹发光同时使用粉色与青色（双色重影）
- [ ] 主要区块上叠加了网格线
- [ ] 主标题使用渐变文字
- [ ] Hover 包含旋转/位移/渐变流动
- [ ] Active 使用突兀偏移（glitch snap）
- [ ] 过渡时长在 duration-500 以上，营造漂浮感
- [ ] 合适位置有日文装饰文字
- [ ] 边框是非对称的（右下更粗）

## 必须遵循（Do）

- 使用粉紫青渐变 bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500
- 添加霓虹发光效果 shadow-[0_0_20px_rgba(255,113,206,0.5)]
- 使用故障/扫描线效果作为装饰
- 融入日文文字或希腊雕塑元素
- 使用网格线背景营造复古感
- 字体使用粗体或像素风格
- hover 引入迷幻扭曲：轻微旋转、位移与渐变流动
- 点击使用错误弹窗式错位位移，营造旧系统 glitch 反馈
- 霓虹光晕强调粉+青双色散射，形成 Aesthetic 重影效果

## 绝对禁止（Don't）

- 禁止使用单调的灰色配色
- 禁止使用过于现代简约的设计
- 禁止省略霓虹发光效果
- 禁止使用过于正式的字体
- 禁止仅用单色 glow，必须体现粉青双色发光重影
- 禁止所有交互都过快，hover 需保留漂浮式慢节奏

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#ff71ce]/50",
    "radius": "rounded-xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_0_8px_rgba(255,113,206,0.4)] md:shadow-[0_0_12px_rgba(255,113,206,0.4)]",
    "md": "shadow-[0_0_16px_rgba(255,113,206,0.5)] md:shadow-[0_0_24px_rgba(255,113,206,0.5)]",
    "lg": "shadow-[0_0_24px_rgba(255,113,206,0.6)] md:shadow-[0_0_40px_rgba(255,113,206,0.6)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_0_32px_rgba(1,205,254,0.7)]",
    "focus": "focus:shadow-[0_0_20px_rgba(1,205,254,0.6)]",
    "colored": {
      "pink": "shadow-[0_0_20px_rgba(255,113,206,0.6)]",
      "cyan": "shadow-[0_0_20px_rgba(1,205,254,0.6)]",
      "purple": "shadow-[0_0_20px_rgba(185,103,255,0.6)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-in-out",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-105"
  },
  "typography": {
    "heading": "font-bold tracking-wide",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-8xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-12 md:py-20 lg:py-28",
    "container": "px-4 md:px-8 lg:px-12",
    "card": "p-5 md:p-8",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#1a0a2e]",
      "secondary": "bg-[#16082a]",
      "accent": [
        "bg-[#ff71ce]",
        "bg-[#01cdfe]",
        "bg-[#b967ff]",
        "bg-[#05ffa1]"
      ]
    },
    "text": {
      "primary": "text-[#ff71ce]",
      "secondary": "text-[#01cdfe]",
      "muted": "text-[#b967ff]/70"
    },
    "button": {
      "primary": "bg-gradient-to-r from-[#ff71ce] to-[#b967ff] text-white",
      "secondary": "bg-[#01cdfe]/20 text-[#01cdfe] border border-[#01cdfe]/50",
      "danger": "bg-red-500/80 text-white"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "border-black",
      "border-4",
      "bg-white",
      "bg-gray-50",
      "bg-gray-100",
      "text-black",
      "text-gray-900",
      "text-gray-800",
      "shadow-[2px_2px_0px",
      "shadow-[4px_4px_0px",
      "shadow-[8px_8px_0px"
    ],
    "patterns": [
      "^rounded-none$",
      "^shadow-\\[\\d+px_\\d+px_0px",
      "^bg-gray-(?:[1-4])",
      "^text-gray-(?:[7-9])"
    ],
    "reasons": {
      "rounded-none": "Vaporwave uses soft rounded shapes (rounded-xl or higher)",
      "border-black": "Vaporwave uses neon-colored translucent borders, not solid black",
      "shadow-[4px_4px_0px_0px": "Vaporwave uses glow shadows (0_0_Xpx_rgba), not hard-edge",
      "bg-white": "Vaporwave uses dark backgrounds with neon accents"
    }
  },
  "required": {
    "button": [
      "rounded-lg",
      "hover:shadow-[0_0_30px_rgba(255,113,206,0.7)]",
      "transition-all",
      "duration-300",
      "font-bold"
    ],
    "card": [
      "rounded-xl",
      "border",
      "border-[#ff71ce]/30"
    ],
    "input": [
      "rounded-lg",
      "border",
      "border-[#ff71ce]/30",
      "bg-white/5",
      "text-white",
      "focus:shadow-[0_0_15px_rgba(255,113,206,0.4)]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Vaporwave 全局样式 */

:root {
  --vapor-pink: #ff71ce;
  --vapor-cyan: #01cdfe;
  --vapor-purple: #b967ff;
  --vapor-green: #05ffa1;
  --vapor-yellow: #fffb96;
}

/* 霓虹发光效果 */
.vapor-glow {
  text-shadow:
    0 0 10px var(--vapor-pink),
    0 0 20px var(--vapor-pink),
    0 0 40px var(--vapor-cyan);
}

/* 网格背景 */
.vapor-grid {
  background-image:
    linear-gradient(rgba(255, 113, 206, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255, 113, 206, 0.1) 1px, transparent 1px);
  background-size: 50px 50px;
}

/* 扫描线效果 */
.vapor-scanlines::after {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    rgba(0, 0, 0, 0.1) 0px,
    rgba(0, 0, 0, 0.1) 1px,
    transparent 1px,
    transparent 2px
  );
  pointer-events: none;
}
@keyframes vaporwave-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes vaporwave-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.vaporwave-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(255, 113, 206, 0.08);
}

.vaporwave-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.vaporwave-animate-in {
  animation: vaporwave-fade-in 0.5s ease-out both;
}

.vaporwave-focus { outline: 2px solid var(--vaporwave-primary, currentColor); outline-offset: 2px; }

/* Responsive utilities */
@media (prefers-reduced-motion: reduce) {
  .vaporwave-animate-in {
    animation: none;
  }
}

@media (min-width: 768px) {
  .vaporwave-card {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
}

/* Print styles */
@media print {
  .vaporwave-gradient,
  .vaporwave-frosted {
    background: none;
    backdrop-filter: none;
  }
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 53,
  "contrast": {
    "score": 39,
    "ratio": 4,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#ff71ce",
        "bg": "#1a0a2e",
        "ratio": 7.55,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#01cdfe",
        "bg": "#1a0a2e",
        "ratio": 9.91,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#b967ff",
        "bg": "#1a0a2e",
        "ratio": 5.72,
        "aa": true,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#ff71ce",
        "bg": "#16082a",
        "ratio": 7.72,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#01cdfe",
        "bg": "#16082a",
        "ratio": 10.13,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ff71ce",
        "bg": "#ff71ce",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#01cdfe",
        "bg": "#ff71ce",
        "ratio": 1.31,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#ff71ce",
        "bg": "#01cdfe",
        "ratio": 1.31,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#01cdfe",
        "bg": "#01cdfe",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#ff71ce",
        "bg": "#b967ff",
        "ratio": 1.32,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#01cdfe",
        "bg": "#b967ff",
        "ratio": 1.73,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#ff71ce",
        "bg": "#05ffa1",
        "ratio": 1.86,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#01cdfe",
        "bg": "#05ffa1",
        "ratio": 1.42,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-bold tracking-wide",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
