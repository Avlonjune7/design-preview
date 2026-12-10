# Film Noir（黑色电影）

- **Slug**: `film-noir`
- **类型**: visual · **分类**: retro
- **关键词**: 黑色电影、明暗对比、光影、戏剧、复古、神秘、高对比
- **在线 Demo**: https://www.stylekit.top/zh/styles/film-noir

## 定位与设计哲学

源自 1940-50 年代经典黑色电影的戏剧性视觉风格。极致的明暗对比、深沉的灰阶层次、斜线光影和神秘氛围，适合故事驱动的产品、摄影作品集和高端品牌。

> A dramatic visual style drawn from classic 1940-50s film noir. Extreme light-dark contrast, deep grayscale layers, diagonal shadows, and a mysterious atmosphere, suited for story-driven products, photography portfolios, and premium brands.

Film Noir 风格取自 1940-50 年代好莱坞黑色电影的视觉语言。

核心理念：
- 极致对比：深黑与亮白之间几乎没有中间地带，制造戏剧张力
- 光影叙事：斜线阴影、窗棂光影、聚光灯效果讲述故事
- 灰阶主导：以黑白灰为主色调，仅用极少量点缀色（猩红、金色）
- 排版古典：使用衬线标题 + 无衬线正文，呼应老式报刊美学
- 神秘氛围：信息隐约可见，吸引用户深入探索

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

风格：Film Noir
类型：戏剧化的高对比度黑白界面

## 必须遵守

- 背景使用深黑 bg-[#0a0a0a] 或 bg-neutral-950
- 文字使用灰白色 text-neutral-100 text-neutral-300
- 使用衬线字体作标题 font-serif italic
- 卡片使用极微妙的灰色区分层次 bg-neutral-900 bg-neutral-800
- 强调元素使用猩红色 text-[#c41e3a]（极少量）
- 使用线性渐变模拟光影效果
- 边框极细或无边框 border-neutral-800
- hover 效果使用亮度变化而非颜色变化
- 按钮使用 group 包裹，内置光束扫射层 (-translate-x-[200%] → group-hover:translate-x-[200%])
- active:scale-[0.98] 触觉按压确认
- focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 focus:ring-offset-neutral-950
- 猩红色血线：w-12 h-[2px] bg-[#c41e3a]，group-hover:w-full 扩展（duration-700）

## 绝对禁止

- 禁止使用彩色背景
- 禁止使用高饱和度颜色（猩红仅作点缀）
- 禁止使用圆角过大 rounded-2xl+
- 禁止使用卡通/可爱元素
- 禁止使用阴影发光效果
- 禁止使用渐变按钮
- 禁止按钮缺少 active:scale-[0.98]（无触觉确认=按钮如同装饰）
- 禁止 focus:ring 缺少 focus:ring-offset-neutral-950（深色背景上焦点环必须与元素分离才可见）
- 禁止动画 duration 低于 300ms（Noir 节奏是慢戏剧性的，不是利落的）

## 色彩系统
- 背景：#0a0a0a（近黑色）
- 卡片：neutral-900
- 卡片边框悬停态：从 neutral-800 变为 neutral-600
- 主文字：neutral-100，悬停时通过 group-hover 变为 white
- 次级文字：neutral-400，悬停时通过 group-hover 变为 neutral-300
- 弱化文字：neutral-500
- 深红色点缀：#c41e3a（极少使用）
- 金色点缀：#d4af37（极少使用）
- 边框：neutral-700 至 neutral-800

## 动画与交互规则

- 光束扫过：所有按钮都必须带有 group 类。按钮内部放置一个绝对定位的 div，并使用 bg-gradient-to-r from-transparent via-white/30 to-transparent；光束从 -translate-x-[200%] skew-x-[-20deg] 开始，在 group-hover 时扫至 translate-x-[200%]。使用 transition-transform duration-700 ease-in-out。倾斜会形成斜向的“手电光束”效果。光束移动要缓慢而克制——这是 Noir 的节奏，不是冲刺。
- 强烈的黑白反转：主按钮悬停时使用 hover:bg-neutral-100 hover:text-neutral-950 hover:border-neutral-100。颜色要从暗到亮彻底反转，而非逐渐变浅；这种突变对应40 年代电影中明暗场景的硬切换。
- 百叶窗纹理：卡片添加绝对定位的遮罩 bg-[repeating-linear-gradient(180deg,transparent,transparent_4px,#fff_4px,#fff_6px)]，初始 opacity-0，悬停后转为 group-hover:opacity-[0.06]。效果应几乎不可察觉，像侦探办公室半掩的百叶窗透进的光。
- 深红渗染：卡片放置一条水平线 w-12 h-[2px] bg-[#c41e3a]，并在悬停时通过 group-hover:w-full 展开，过渡使用 duration-700 ease-out。效果应像血色蔓延，也像电影片名下的深红色线条缓缓展开。
- 文字显影：悬停时通过 group-hover 提亮卡片标题和正文（neutral-100→white、neutral-400→neutral-300），使用 transition-colors duration-500。结合百叶窗纹理，营造光线落在文字上的效果。
- 按压反馈：所有按钮都必须使用 active:scale-[0.98]。
- 深色焦点环：始终使用 focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 focus:ring-offset-neutral-950。
- 慢速缓动：按钮使用 duration-500，卡片使用 duration-700，扫光使用 duration-700 ease-in-out。绝不能使用低于 300ms 的时长——缓慢是 Noir 戏剧张力的一部分。

## 自检清单

生成代码后逐项确认：
1. 所有按钮都包在 group 中，且内部包含扫光 div
2. 所有按钮都有 active:scale-[0.98]
3. 所有可聚焦元素都有 focus:ring-offset-neutral-950
4. 卡片都有百叶窗遮罩（opacity-0 → group-hover:opacity-[0.06]）
5. 卡片都有深红色延展线（w-12 → group-hover:w-full）
6. 没有动画时长低于 300ms
7. 没有使用 rounded-2xl 或更大的圆角

## 必须遵循（Do）

- 背景使用深黑 bg-[#0a0a0a] 或 bg-neutral-950
- 文字使用灰白色 text-neutral-100 text-neutral-300
- 使用衬线字体作标题 font-serif italic
- 卡片使用极微妙的灰色区分层次 bg-neutral-900 bg-neutral-800
- 强调元素使用猩红色 text-[#c41e3a]（极少量）
- 使用线性渐变模拟光影效果
- 边框极细或无边框 border-neutral-800
- hover 效果使用亮度变化而非颜色变化
- 按钮使用 group 包裹，内置光束扫射层 (-translate-x-[200%] → group-hover:translate-x-[200%])
- active:scale-[0.98] 触觉按压确认
- focus:ring-2 focus:ring-neutral-400 focus:ring-offset-2 focus:ring-offset-neutral-950
- 猩红色血线：w-12 h-[2px] bg-[#c41e3a]，group-hover:w-full 扩展（duration-700）

## 绝对禁止（Don't）

- 禁止使用彩色背景
- 禁止使用高饱和度颜色（猩红仅作点缀）
- 禁止使用圆角过大 rounded-2xl+
- 禁止使用卡通/可爱元素
- 禁止使用阴影发光效果
- 禁止使用渐变按钮
- 禁止按钮缺少 active:scale-[0.98]（无触觉确认=按钮如同装饰）
- 禁止 focus:ring 缺少 focus:ring-offset-neutral-950（深色背景上焦点环必须与元素分离才可见）
- 禁止动画 duration 低于 300ms（Noir 节奏是慢戏剧性的，不是利落的）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-b",
    "color": "border-neutral-800",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-sm",
    "md": "shadow-md",
    "lg": "shadow-lg",
    "none": "shadow-none",
    "hover": "shadow-lg",
    "focus": "ring-1 ring-neutral-600",
    "colored": {
      "crimson": "shadow-[0_4px_20px_rgba(196,30,58,0.2)]",
      "gold": "shadow-[0_4px_20px_rgba(212,175,55,0.15)]"
    }
  },
  "interaction": {
    "transition": "transition-colors duration-500",
    "active": "active:scale-95",
    "hoverScale": "hover:bg-neutral-800/80"
  },
  "typography": {
    "heading": "font-serif italic",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-5xl md:text-7xl lg:text-8xl",
      "h1": "text-4xl md:text-5xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-20 md:py-32",
    "container": "px-8 md:px-12",
    "card": "p-8",
    "gap": {
      "sm": "gap-4",
      "md": "gap-6",
      "lg": "gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#0a0a0a]",
      "secondary": "bg-neutral-900",
      "accent": [
        "bg-neutral-800",
        "bg-[#c41e3a]"
      ]
    },
    "text": {
      "primary": "text-neutral-100",
      "secondary": "text-neutral-400",
      "muted": "text-neutral-600"
    },
    "button": {
      "primary": "bg-neutral-100 text-neutral-950",
      "secondary": "bg-transparent border border-neutral-500 text-neutral-300",
      "danger": "bg-[#c41e3a] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "bg-blue-",
      "bg-green-",
      "bg-pink-",
      "bg-purple-",
      "bg-yellow-",
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "shadow-[0_0_",
      "text-shadow",
      "bg-gradient-to-r from-pink",
      "bg-gradient-to-r from-blue",
      "animate-bounce",
      "animate-spin"
    ],
    "patterns": [
      "^bg-(?:blue|green|pink|purple|yellow|cyan|teal|indigo|violet|fuchsia)-",
      "^rounded-(?:2xl|3xl|full)",
      "^shadow-\\[0_0_",
      "^animate-(?:bounce|spin|wiggle)"
    ],
    "reasons": {
      "bg-blue-": "Film Noir uses grayscale only; no colored backgrounds",
      "rounded-2xl": "Film Noir uses sharp corners or minimal rounding",
      "shadow-[0_0_": "No glow effects; use directional shadows for drama",
      "animate-bounce": "Playful animations break the noir atmosphere"
    }
  },
  "required": {
    "button": [
      "font-serif",
      "tracking-wide",
      "transition-all"
    ],
    "card": [
      "bg-neutral-900",
      "overflow-hidden"
    ],
    "input": [
      "bg-[#0a0a0a]",
      "font-serif",
      "focus:outline-none",
      "focus:border-neutral-400"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Film Noir Global Styles */
@layer base {
  body {
    @apply bg-[#0a0a0a] text-neutral-300 antialiased;
  }

  h1, h2, h3 {
    @apply font-serif italic;
  }

  ::selection {
    @apply bg-neutral-300 text-neutral-950;
  }
}

@keyframes noir-spotlight {
  0%, 100% { opacity: 0.05; }
  50% { opacity: 0.1; }
}

@keyframes noir-fade-in {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}
/* Film Noir Design Tokens */
:root {
  --film-noir-primary: #1a1a1a;
  --film-noir-secondary: #f5f5f0;
  --film-noir-accent: #c41e3a;
  --film-noir-glow: rgba(26, 26, 26, 0.3);
}

.film-noir-card {
  position: relative;
  overflow: hidden;
}

.film-noir-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(26, 26, 26, 0.05), transparent);
  pointer-events: none;
}

.film-noir-card:hover::before {
  opacity: 1;
}

.film-noir-gradient {
  background: linear-gradient(135deg, #1a1a1a, #c41e3a);
}

.film-noir-gradient-text {
  background: linear-gradient(135deg, #1a1a1a, #c41e3a);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.film-noir-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(26, 26, 26, 0.08);
}

.film-noir-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.film-noir-animate-in {
  animation: film-noir-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 59,
  "contrast": {
    "score": 50,
    "ratio": 0,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": []
  },
  "readability": {
    "score": 80,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif italic",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
