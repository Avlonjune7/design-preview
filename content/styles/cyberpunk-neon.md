# Cyberpunk Neon（赛博朋克霓虹）

- **Slug**: `cyberpunk-neon`
- **类型**: visual · **分类**: expressive
- **关键词**: 赛博朋克、霓虹、未来、发光、游戏、科技
- **在线 Demo**: https://www.stylekit.top/zh/styles/cyberpunk-neon

## 定位与设计哲学

未来感十足的赛博朋克风格，霓虹发光效果、深色背景、高科技感的 UI 元素。适合游戏、科技产品、创意工作室。

> A futuristic cyberpunk style with neon glow effects, dark backgrounds, and high-tech UI elements. Ideal for games, tech products, and creative studios.

Cyberpunk Neon 风格来源于赛博朋克科幻美学，通过霓虹发光、深色背景和高对比度创造未来感。

核心理念：
- 霓虹发光：核心元素使用发光效果突出
- 深色主导：近乎纯黑的背景让霓虹更加醒目
- 高科技感：使用网格、扫描线等元素增加科技感
- 色彩冲击：青色、品红、黄色等高饱和度颜色

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

风格：Cyberpunk Neon
类型：未来感科幻界面

必须使用：
- 深色背景：bg-[#0a0a0f] 或 bg-gray-950
- 霓虹发光阴影：shadow-[0_0_20px_rgba(0,255,255,0.5)]
- 文字发光：style={{textShadow: '0 0 10px currentColor'}}
- 发光边框：border border-cyan-400 shadow-[0_0_10px...]
- 高饱和度颜色：cyan-400、fuchsia-500、yellow-400
- 科技感文字使用 font-mono
- 标签使用 uppercase tracking-wider

必须避免：
- 浅色/白色背景
- 低饱和度颜色
- 普通阴影（shadow-md）
- 暖色调配色
- 过大的圆角（rounded-2xl 及以上）
- 柔和/亲和的设计语言

配色规则：
- 主色：青色 (#00ffff)
- 强调色：品红 (#ff00ff)
- 背景：近黑色 (#0a0a0f)
- 文字：带发光效果的白色
- 边框：主色调发光

特殊效果：
- 扫描线叠加层，营造科技感
- 使用 animate-pulse 制造脉冲元素
- hover 时发光增强

---

## 绝对禁止

- 禁止使用浅色/白色背景
- 禁止使用低饱和度颜色
- 禁止使用暖色调（除非作为警告/错误色）
- 禁止圆角过大 rounded-2xl, rounded-3xl
- 禁止使用柔和/温暖的设计语言

## 必须遵守

- 背景使用深色 bg-[#0a0a0f] 或 bg-gray-950
- 使用 shadow-[0_0_20px_rgba(0,255,255,0.5)] 创造发光效果
- 文字发光 [text-shadow:0_0_10px_currentColor]
- 边框发光 border border-cyan-400 shadow-[0_0_10px_rgba(0,255,255,0.3)]
- 使用扫描线背景效果增加科技感
- 按钮悬停增强发光 hover:shadow-[0_0_30px_rgba(0,255,255,0.7)]
- 渐变文字 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent

## 动效规则

### 交互物理
- **Unstable Neon**：发光效果可以带有轻微脉冲，谨慎使用 `animate-pulse`。禁止高频闪烁影响可读性。
- **Glitch Press**：active 状态使用偏移位移 + 颜色反转，而不是缩放。例如：`active:translate-x-[2px] active:-translate-y-[1px] active:text-fuchsia-400`
- **CRT Scanline**：卡片在 hover 时提升扫描线密度/可见度，模拟终端扫描效果。
- **Fast & Raw**：常规交互使用 `duration-100` 到 `duration-150`；只有扫光效果可以放宽到 `duration-300`。

### 时长参考
| 交互 | 时长 | 缓动 |
|-------------|----------|--------|
| 按钮 hover | 100-150ms | ease-out |
| 发光脉冲 | 2-3s | ease-in-out（循环） |
| 扫光 | 150-300ms | ease-out |
| Glitch Press | 瞬间 | — |

---

## 排版

| 元素 | 类名 |
|---------|---------|
| 标题 | font-mono font-bold uppercase tracking-[0.2em] |
| 标签 | text-xs font-mono uppercase tracking-wider |
| 正文 | font-mono text-sm |
| 代码/数据 | font-mono tabular-nums |

---

## 禁止使用的模式

| 模式 | 原因 |
|---------|--------|
| 浅色/白色背景 | 破坏霓虹的可见度 |
| 低饱和度颜色 | 失去赛博朋克的强度感 |
| shadow-md, shadow-lg | 不使用模糊阴影——只用发光 |
| 暖色调配色 | 与冷峻科技美学相悖 |
| rounded-2xl, rounded-3xl | 过于柔和，缺乏科技感 |
| 柔和/亲和的语言 | 破坏沉浸感 |
| active 状态使用 scale 变换 | 应改用 glitch 偏移 |

---

## 自检清单

输出代码前请逐项确认：
- [ ] 背景是近黑色（#0a0a0f 或 bg-gray-950）
- [ ] 霓虹发光使用 shadow-[0_0_Xpx_rgba(...)] 格式
- [ ] 文字在合适的地方带有 textShadow 发光效果
- [ ] 仅使用高饱和度颜色（青、品红、黄、绿）
- [ ] 所有文字元素都使用 font-mono
- [ ] Active 状态使用 glitch 偏移，而不是 scale
- [ ] 圆角是 rounded-sm 或 rounded-none
- [ ] 过渡要快：duration-100 到 duration-150

## 必须遵循（Do）

- 背景使用深色 bg-[#0a0a0f] 或 bg-gray-950
- 使用 shadow-[0_0_20px_rgba(0,255,255,0.5)] 创造发光效果
- 文字发光 [text-shadow:0_0_10px_currentColor]
- 边框发光 border border-cyan-400 shadow-[0_0_10px_rgba(0,255,255,0.3)]
- 使用扫描线背景效果增加科技感
- 按钮悬停增强发光 hover:shadow-[0_0_30px_rgba(0,255,255,0.7)]
- 渐变文字 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent

## 绝对禁止（Don't）

- 禁止使用浅色/白色背景
- 禁止使用低饱和度颜色
- 禁止使用暖色调（除非作为警告/错误色）
- 禁止圆角过大 rounded-2xl, rounded-3xl
- 禁止使用柔和/温暖的设计语言

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-cyan-400/30",
    "radius": "rounded-lg",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_0_10px_rgba(0,255,255,0.3)]",
    "md": "shadow-[0_0_15px_rgba(0,255,255,0.4)]",
    "lg": "shadow-[0_0_25px_rgba(0,255,255,0.5)]",
    "none": "shadow-none",
    "hover": "shadow-[0_0_30px_rgba(0,255,255,0.6)]",
    "focus": "shadow-[0_0_20px_rgba(0,255,255,0.5)]",
    "colored": {
      "cyan": "shadow-[0_0_20px_rgba(0,255,255,0.5)]",
      "magenta": "shadow-[0_0_20px_rgba(255,0,255,0.5)]",
      "yellow": "shadow-[0_0_20px_rgba(255,255,0,0.5)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300",
    "active": "active:scale-95",
    "hoverScale": "hover:shadow-[0_0_30px_rgba(0,255,255,0.6)]"
  },
  "typography": {
    "heading": "font-bold",
    "body": "font-mono",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-8xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-xl md:text-2xl",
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
      "primary": "bg-[#0a0a0f]",
      "secondary": "bg-gray-950",
      "accent": [
        "bg-cyan-400",
        "bg-fuchsia-500",
        "bg-yellow-400"
      ]
    },
    "text": {
      "primary": "text-white",
      "secondary": "text-cyan-400",
      "muted": "text-gray-400"
    },
    "button": {
      "primary": "bg-cyan-400 text-black",
      "secondary": "bg-transparent text-cyan-400 border border-cyan-400",
      "danger": "bg-red-500 text-white shadow-[0_0_15px_rgba(255,0,0,0.5)]"
    }
  },
  "forbidden": {
    "classes": [
      "bg-white",
      "bg-gray-50",
      "bg-slate-50",
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "text-gray-900",
      "rounded-2xl",
      "rounded-3xl"
    ],
    "patterns": [
      "^bg-white",
      "^bg-gray-[1-3]",
      "^bg-slate-[1-3]",
      "^shadow-(?!\\[)",
      "^rounded-[23]xl"
    ],
    "reasons": {
      "bg-white": "Cyberpunk uses dark backgrounds only",
      "shadow-md": "Use neon glow shadows: shadow-[0_0_20px_rgba(0,255,255,0.5)]",
      "rounded-2xl": "Keep corners subtle (rounded-lg max)"
    }
  },
  "required": {
    "button": [
      "rounded-lg",
      "font-mono",
      "uppercase",
      "tracking-wider",
      "transition-all",
      "duration-300"
    ],
    "card": [
      "bg-gray-950",
      "border",
      "border-cyan-400/30",
      "rounded-lg"
    ],
    "input": [
      "bg-gray-950",
      "border",
      "border-cyan-400/30",
      "rounded-lg",
      "text-cyan-400",
      "font-mono",
      "focus:border-cyan-400",
      "focus:shadow-[0_0_15px_rgba(0,255,255,0.3)]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Cyberpunk Neon Global Styles */
@layer base {
  body {
    @apply bg-[#0a0a0f] text-white antialiased;
    background-image:
      linear-gradient(transparent 50%, rgba(0, 255, 255, 0.02) 50%);
    background-size: 100% 4px;
  }

  h1, h2, h3 {
    text-shadow: 0 0 20px rgba(0, 255, 255, 0.5);
  }

  ::selection {
    @apply bg-cyan-400 text-black;
  }
}

@keyframes neon-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}
/* Cyberpunk Neon Design Tokens */
:root {
  --cyberpunk-neon-primary: #00ffff;
  --cyberpunk-neon-secondary: #0a0a0f;
  --cyberpunk-neon-accent: #ff00ff;
  --cyberpunk-neon-glow: rgba(0, 255, 255, 0.3);
}

.cyberpunk-neon-card {
  position: relative;
  overflow: hidden;
}

.cyberpunk-neon-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(0, 255, 255, 0.05), transparent);
  pointer-events: none;
}

.cyberpunk-neon-card:hover::before {
  opacity: 1;
}

.cyberpunk-neon-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(0, 255, 255, 0.08);
}

.cyberpunk-neon-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.cyberpunk-neon-animate-in {
  animation: cyberpunk-neon-fade-in 0.5s ease-out both;
}

.cyberpunk-neon-hover-lift { transition: transform 0.3s ease; }

.cyberpunk-neon-hover-lift:hover { transform: translateY(-2px); }

.cyberpunk-neon-focus { outline: 2px solid var(--cyberpunk-neon-primary, currentColor); outline-offset: 2px; }
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 96,
  "contrast": {
    "score": 100,
    "ratio": 13.77,
    "meetsAA": true,
    "meetsAAA": true,
    "pairs": [
      {
        "fg": "#ffffff",
        "bg": "#0a0a0f",
        "ratio": 19.75,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#9ca3af",
        "bg": "#0a0a0f",
        "ratio": 7.78,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      }
    ]
  },
  "readability": {
    "score": 85,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-bold",
    "lineHeight": "not-evaluated"
  },
  "grade": "A"
}
```
