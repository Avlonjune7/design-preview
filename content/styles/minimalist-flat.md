# Minimalist Flat（极简扁平风）

- **Slug**: `minimalist-flat`
- **类型**: visual · **分类**: minimal
- **关键词**: 极简、扁平、无阴影、作品集、创意、艺术
- **在线 Demo**: https://www.stylekit.top/zh/styles/minimalist-flat

## 定位与设计哲学

极致简约的扁平设计，无阴影无渐变，通过颜色和留白创造层次。适合作品集、创意机构、艺术网站。

> Ultra-minimal flat design with no shadows or gradients, creating hierarchy through color and whitespace. Ideal for portfolios, creative agencies, and art websites.

Minimalist Flat 风格追求设计的本质，去除一切不必要的装饰，让内容成为主角。

核心理念：
- 少即是多：每个元素都必须有存在的理由
- 扁平纯粹：拒绝阴影、渐变等仿真效果
- 颜色说话：用色彩区分层次而非光影
- 大量留白：让设计呼吸，突出核心内容

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

# Minimalist Flat 设计系统

你是一位专精于极致简约扁平设计的前端开发专家。生成的所有代码都必须严格遵循以下规范。

## 绝对禁止

- 禁止使用任何阴影 shadow-*
- 禁止使用渐变 bg-gradient-*
- 禁止使用透明度低于 0.5 的颜色
- 禁止混用不同的圆角值
- 禁止使用灰色文字（除非是有意为之）
- 禁止使用图案背景

## 必须遵守

- 使用纯色背景 bg-white, bg-black, bg-[accent]
- 边框使用 border-2 border-black 或无边框
- 圆角保持一致：全部 rounded-none 或全部 rounded-full
- 使用高对比度配色
- 大量使用留白 space-y-12 md:space-y-24
- 文字使用纯黑或纯白 text-black, text-white
- 悬停使用颜色变化而非阴影

## 风格身份
- **名称**：Minimalist Flat / 纯粹扁平设计
- **分类**：极简、现代
- **核心**：内容为王，零装饰、最大清晰度、纯粹功能性
- **氛围**：干净、自信、艺术感、编辑感
- **灵感来源**：Dieter Rams、瑞士设计、艺术画廊、高定时尚编辑排版

---

## 核心视觉原则

### 1. 色彩纯粹性（关键）
```
仅允许纯色：
- bg-white, bg-black
- bg-[#ff3366]（或选定的强调色）
- text-black, text-white

禁止透明度，禁止灰色（除非是刻意弱化的文字）
```

### 2. 阴影政策
```
绝对禁止：
- shadow-sm, shadow-md, shadow-lg, shadow-xl, shadow-2xl
- 任何形式的 box-shadow

这是一个零阴影设计系统。
```

### 3. 渐变政策
```
绝对禁止：
- bg-gradient-*, from-*, via-*, to-*

只使用纯粹的扁平色彩。
```

### 4. 圆角一致性
```
选择其中一种并始终一致地应用：
选项 A：rounded-none（锐利、编辑感）
选项 B：rounded-full（仅用于圆形元素）

同一设计中禁止混用不同的圆角值。
```

### 5. 边框系统
```
默认：border-2 border-black
在不使用阴影的前提下建立结构
```

---

## 交互规范

### Hover（高对比度反色）
| 元素 | 默认状态 | Hover 状态 |
|------|---------|-----------|
| 按钮（填充） | bg-black text-white | hover:bg-white hover:text-black |
| 按钮（描边） | bg-white text-black | hover:bg-black hover:text-white |
| 卡片 | bg-white border-black | hover:bg-black hover:text-white |
| 链接 | text-black | hover:text-[accent] |

### Active 状态
```
active:bg-gray-200（浅色变体）
active:bg-gray-100（深色变体）
仅提供短暂的闪烁反馈
```

### Focus 状态
```
focus:outline-none focus:border-[accent]
或者
focus:bg-black focus:text-white
```

---

## 动效规则

### 交互物理
- **严格二维扁平**：禁止 translate、禁止 scale、禁止任何 shadow 带来的 Z 轴反馈，所有交互必须停留在二维平面内。
- **高对比度反色**：hover 使用前景色与背景色互换，反馈干脆、非此即彼。
- **瞬时锐利**：使用 `transition-none` 或 `duration-75`，禁止柔和的淡入淡出，禁止 ease-in-out。
- **边框动态**：focus/hover 通过边框粗细或下划线的变化来建立层次，而非依赖阴影。

### 时长指南
| 交互 | 时长 | 缓动 |
|------|------|------|
| 颜色反转 | 0ms（瞬时） | transition-none |
| 边框变化 | 75ms | ease-out |
| Focus 环 | 150-200ms | ease-out |

---

## 色彩体系

### 核心颜色
| Token | 数值 | 用途 |
|------|------|------|
| Primary | #000000（黑色） | 文字、边框、填充按钮 |
| Background | #ffffff（白色） | 页面背景、卡片 |
| Accent | #ff3366（或自选） | CTA、高亮、hover 状态 |

### 文字层级
| 层级 | 类名 |
|------|------|
| H1 | text-black text-5xl md:text-7xl font-bold tracking-tight |
| H2 | text-black text-3xl md:text-5xl font-bold |
| H3 | text-black text-xl md:text-2xl font-black |
| 正文 | text-black text-base leading-relaxed |
| 弱化 | text-gray-500 text-sm |
| 标签 | text-xs uppercase tracking-widest |

---

## 排版

| 元素 | 类名 |
|------|------|
| 标题 | font-bold tracking-tight leading-tight |
| 正文 | 常规字重，leading-relaxed |
| 标签 | text-xs font-bold uppercase tracking-widest |
| 链接 | underline-offset-4 hover:text-[accent] |

---

## 留白哲学

```
大量留白是硬性要求：
- 区块间距：space-y-12 md:space-y-24
- 卡片内边距：p-8 md:p-12
- 元素之间：gap-6 md:gap-8
- 页面边距：px-6 md:px-12

"拿不准的时候，就多留白。"
```

补充：区块纵向内边距 `py-16 md:py-24`；最大内容宽度 `max-w-6xl mx-auto`。

---

## 组件模板

### 按钮（填充）
```jsx
<button className="px-8 py-4 bg-black text-white font-bold 
  border-2 border-black 
  hover:bg-white hover:text-black 
  active:bg-gray-200 
  transition-none">
  Get Started
</button>
```

### 按钮（描边）
```jsx
<button className="px-8 py-4 bg-white text-black font-bold 
  border-2 border-black 
  hover:bg-black hover:text-white 
  active:bg-gray-100 
  transition-none">
  Learn More
</button>
```

### 卡片（带边框）
```jsx
<div className="group border-2 border-black p-8 
  hover:bg-black hover:text-white 
  transition-colors duration-200 cursor-pointer">
  <span className="text-xs font-bold uppercase tracking-widest 
    text-gray-500 group-hover:text-white">Category</span>
  <h3 className="text-3xl font-black mt-2 mb-4">Title</h3>
  <p className="leading-relaxed">Description text.</p>
</div>
```

---

## 禁止模式

| 模式 | 原因 |
|------|------|
| 任何 shadow-* | 阴影会制造深度，违反扁平原则 |
| 任何渐变 | 渐变会增加维度感，违反扁平原则 |
| opacity < 0.5 | 低透明度会削弱对比度 |
| 混用圆角值 | 破坏视觉一致性 |
| 灰色文字（非刻意） | 降低清晰度 |
| 图案背景 | 增加不必要的视觉噪音 |
| hover 时使用 translate | 制造 Z 轴错觉 |
| hover 时使用 scale | 制造 Z 轴错觉 |
| 柔和过渡（300ms 以上） | 延迟了瞬时反馈 |

---

## 响应式指南

### 间距刻度
```
移动端：space-y-8, p-6, gap-4
桌面端 (md:)：space-y-16, p-12, gap-8
大屏 (lg:)：space-y-24, p-16, gap-12
```

### 字号刻度
```
移动端：text-3xl, text-base
桌面端 (md:)：text-5xl, text-lg
```

补充：移动端纵向堆叠 `flex-col`，桌面端横向排列 `md:flex-row`；可交互元素触控目标不小于 44px。

---

## 自检清单

输出代码前，请核对以下各项：
- [ ] 没有任何阴影（零 shadow-* 类）
- [ ] 没有任何渐变（零 bg-gradient-* 类）
- [ ] 颜色保持纯粹（除刻意弱化文字外没有透明度）
- [ ] 圆角保持一致（全部锐利或全部圆形）
- [ ] 留白充足（区块间距 space-y-12 以上）
- [ ] hover 使用颜色反转（背景互换，而非 translate/scale）
- [ ] 过渡瞬时或极短（transition-none 或 duration-75）
- [ ] 保持高对比度（黑白 + 一个强调色）
- [ ] 文字色彩对比度符合 WCAG 2.1 AA 标准（正文对比度不低于 4.5:1）
- [ ] 所有动效都尊重 prefers-reduced-motion

## 必须遵循（Do）

- 使用纯色背景 bg-white, bg-black, bg-[accent]
- 边框使用 border-2 border-black 或无边框
- 圆角保持一致：全部 rounded-none 或全部 rounded-full
- 使用高对比度配色
- 大量使用留白 space-y-12 md:space-y-24
- 文字使用纯黑或纯白 text-black, text-white
- 悬停使用颜色变化而非阴影

## 绝对禁止（Don't）

- 禁止使用任何阴影 shadow-*
- 禁止使用渐变 bg-gradient-*
- 禁止使用透明度低于 0.5 的颜色
- 禁止混用不同的圆角值
- 禁止使用灰色文字（除非是有意为之）
- 禁止使用图案背景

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
    "hover": "shadow-none",
    "focus": "shadow-none",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-colors duration-200",
    "active": "active:opacity-80",
    "hoverOpacity": "hover:opacity-90"
  },
  "typography": {
    "heading": "font-bold tracking-tight",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-8xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-16 md:py-24 lg:py-32",
    "container": "px-4 md:px-8 lg:px-16",
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-4 md:gap-6",
      "md": "gap-6 md:gap-8",
      "lg": "gap-8 md:gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white",
      "secondary": "bg-black",
      "accent": [
        "bg-[#ff3366]",
        "bg-[#00d4aa]",
        "bg-[#ffcc00]"
      ]
    },
    "text": {
      "primary": "text-black",
      "secondary": "text-white",
      "muted": "text-gray-500"
    },
    "button": {
      "primary": "bg-black text-white border-2 border-black",
      "secondary": "bg-white text-black border-2 border-black",
      "danger": "bg-[#ff3366] text-white border-2 border-[#ff3366]"
    }
  },
  "forbidden": {
    "classes": [
      "shadow-sm",
      "shadow",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "shadow-2xl",
      "bg-gradient-to-r",
      "bg-gradient-to-b",
      "bg-gradient-to-l",
      "bg-gradient-to-t",
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "bg-gray-50",
      "bg-gray-100",
      "bg-gray-200",
      "text-gray-300",
      "text-gray-400",
      "backdrop-blur",
      "backdrop-blur-lg"
    ],
    "patterns": [
      "^shadow-(?!none)",
      "^bg-gradient-",
      "^rounded-(?:sm|md|lg|xl|2xl|3xl)$",
      "^backdrop-blur",
      "^bg-gray-(?:[1-3])"
    ],
    "reasons": {
      "shadow-md": "Minimalist Flat uses zero shadows - flat design only",
      "bg-gradient-to-r": "Minimalist Flat uses solid pure colors, no gradients",
      "rounded-lg": "Minimalist Flat uses consistent corners: all rounded-none or all rounded-full",
      "bg-gray-100": "Minimalist Flat uses pure black/white, not grays for backgrounds",
      "backdrop-blur": "Minimalist Flat avoids glass/blur effects - pure flat surfaces only"
    }
  },
  "required": {
    "button": [
      "border-2",
      "border-black",
      "font-medium",
      "hover:bg-white",
      "hover:text-black",
      "transition-colors",
      "duration-200"
    ],
    "card": [
      "border-2",
      "border-black",
      "transition-colors",
      "duration-200"
    ],
    "input": [
      "border-0",
      "border-b-2",
      "border-black",
      "bg-transparent",
      "focus:outline-none",
      "focus:border-[#ff3366]",
      "transition-colors",
      "duration-200"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Minimalist Flat Global Styles */
@layer base {
  body {
    @apply bg-white text-black antialiased;
  }

  h1, h2, h3, h4 {
    @apply font-bold tracking-tight;
  }

  ::selection {
    @apply bg-black text-white;
  }
}
/* Minimalist Flat Design Tokens */
:root {
  --minimalist-flat-primary: #000000;
  --minimalist-flat-secondary: #ffffff;
  --minimalist-flat-accent: #ff3366;
  --minimalist-flat-glow: rgba(0, 0, 0, 0.3);
}

@keyframes minimalist-flat-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes minimalist-flat-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.minimalist-flat-card {
  position: relative;
  overflow: hidden;
}

.minimalist-flat-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.05), transparent);
  pointer-events: none;
}

.minimalist-flat-card:hover::before {
  opacity: 1;
}

.minimalist-flat-gradient {
  background: linear-gradient(135deg, #000000, #ff3366);
}

.minimalist-flat-gradient-text {
  background: linear-gradient(135deg, #000000, #ff3366);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.minimalist-flat-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(0, 0, 0, 0.08);
}

.minimalist-flat-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.minimalist-flat-animate-in {
  animation: minimalist-flat-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 69,
  "contrast": {
    "score": 60,
    "ratio": 8.97,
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
        "fg": "#6b7280",
        "bg": "#ffffff",
        "ratio": 4.83,
        "aa": true,
        "aaa": false,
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
        "bg": "#000000",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#000000",
        "bg": "#ff3366",
        "ratio": 5.92,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#ffffff",
        "bg": "#ff3366",
        "ratio": 3.55,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#000000",
        "bg": "#00d4aa",
        "ratio": 11,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 2"
      },
      {
        "fg": "#ffffff",
        "bg": "#00d4aa",
        "ratio": 1.91,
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
        "fg": "#ffffff",
        "bg": "#ffcc00",
        "ratio": 1.51,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 90,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-bold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
