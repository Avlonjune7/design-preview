# Holographic（全息渐变）

- **Slug**: `holographic`
- **类型**: visual · **分类**: expressive
- **关键词**: holographic、iridescent、rainbow、prismatic、gradient、spectrum、foil、全息、虹彩、棱镜
- **在线 Demo**: https://www.stylekit.top/zh/styles/holographic

## 定位与设计哲学

彩虹光谱虹彩渐变美学，模拟全息投影的棱镜折射与动态光效，营造超凡脱俗的虹彩体验。

> Rainbow spectrum iridescent gradient aesthetics simulating holographic prismatic refraction and dynamic light effects for an otherworldly iridescent experience.

Holographic（全息渐变）模拟全息箔片的棱镜之美——彩虹光谱渐变随视角变化而流转，营造超凡脱俗的虹彩体验。

核心理念：
- 棱镜折射：多色光谱渐变，3个以上色停
- 宇宙深空：深色背景让全息元素跃然而出
- 动态光效：渐变位移动画模拟全息箔片的角度变化
- 半透明层叠：玻璃质感卡片配合背景模糊

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

## 绝对禁止

- Don't use flat solid colors without gradient
- Don't use light/white backgrounds (kills the holographic effect)
- Don't use muted or desaturated colors
- Don't use sharp corners without any glow
- Don't use more than 2 non-gradient elements in a row
- Don't omit active:scale-95 from buttons (no tactile confirmation)
- Don't use focus:ring without focus:ring-offset-[#0a0a1f] (ring invisible on dark cosmic background)

## 必须遵守

- Use multi-color gradient backgrounds (linear-gradient with 3+ color stops)
- Apply background-size animation for moving gradient effects
- Use semi-transparent cards over dark cosmic backgrounds
- Add prismatic box-shadow with multiple colored glows
- Include holographic sticker badges with full spectrum gradients
- Use dark purple/navy backgrounds (#0a0a1f, #1a0b2e) to make holographic elements pop
- Spectrum Shift: use bg-[length:200%_auto] on gradient buttons + hover:bg-right for lateral color flow (simulates angle-dependent holographic foil)
- Prismatic Glow: buttons hover to multi-color shadow hover:shadow-[0_0_40px_rgba(0,212,255,0.6),0_0_20px_rgba(255,0,128,0.4)]
- Buttons must have active:scale-95 + focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-[#0a0a1f]
- Card gradient text uses bg-[length:200%_auto] + group-hover:bg-right for synchronized color shift

## 全息风格规则
- 背景：深邃暗色（#0a0a1f 或 #1a0b2e）— 宇宙深空感
- 主要效果：使用 3 个以上色停的 linear-gradient 制作彩虹光谱渐变
- 渐变色序：#ff0080 -> #ff6b00 -> #ffd700 -> #00ff88 -> #00d4ff -> #6366f1 -> #a855f7
- 卡片：半透明（bg-white/5 到 bg-white/10）配 backdrop-blur
- 文字高亮：标题使用 bg-clip-text 配合渐变
- 边框：柔和的 white/10 到 white/20，hover 时呈现紫色/棱镜光晕
- 渐变动画：使用 background-size: 200% 并对 background-position 做动画
- 全息徽章：使用完整彩虹渐变 + 微光叠加层的小型元素
- 所有可交互元素在 hover 时都应有棱镜 box-shadow
- 禁止使用浅色/白色背景
- 禁止使用未经渐变处理的纯色
- 禁止使用低饱和或去饱和配色

## 动效与交互规则

### 光谱位移（渐变滑动）
- 所有渐变按钮和卡片标题都应用 bg-[length:200%_auto]
- hover 时：hover:bg-right —— 渐变横向滑动，模拟全息箔随角度变化的变色效果
- 过渡：transition-[background-position] duration-500（平滑的光谱扫动）
- 绝不能在没有 bg-[length:200%_auto] 的情况下使用 hover:bg-right（渐变不放大就不会有位移效果）

### 棱镜光晕（多色阴影）
- 按钮 hover：hover:shadow-[0_0_40px_rgba(0,212,255,0.6),0_0_20px_rgba(255,0,128,0.4)] —— 青色 + 品红双色光晕
- 卡片 hover：hover:shadow-[0_0_30px_rgba(147,51,234,0.3)] —— 紫色棱镜光晕
- 静止状态下始终存在的阴影：shadow-[0_0_20px_rgba(147,51,234,0.5)]

### 液态玻璃（卡片浮起）
- 卡片容器始终使用 group 类
- 卡片：hover:-translate-y-2 hover:bg-white/10 hover:border-purple-400/40
- 卡片标题通过 group-hover:bg-right 与卡片 hover 同步实现光谱位移

### 果冻按压（Active 状态）
- 所有按钮：active:scale-95 active:translate-y-0 —— 果冻按压确认交互
- Focus：focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-[#0a0a1f]
- ring-offset-[#0a0a1f] 是必须的 —— 否则焦点环在深色宇宙背景上会不可见

### 时长
- 按钮过渡：duration-500 ease-out（缓慢 = 奢华的全息质感）
- 卡片过渡：duration-300 ease-out

## 必须遵循（Do）

- Use multi-color gradient backgrounds (linear-gradient with 3+ color stops)
- Apply background-size animation for moving gradient effects
- Use semi-transparent cards over dark cosmic backgrounds
- Add prismatic box-shadow with multiple colored glows
- Include holographic sticker badges with full spectrum gradients
- Use dark purple/navy backgrounds (#0a0a1f, #1a0b2e) to make holographic elements pop
- Spectrum Shift: use bg-[length:200%_auto] on gradient buttons + hover:bg-right for lateral color flow (simulates angle-dependent holographic foil)
- Prismatic Glow: buttons hover to multi-color shadow hover:shadow-[0_0_40px_rgba(0,212,255,0.6),0_0_20px_rgba(255,0,128,0.4)]
- Buttons must have active:scale-95 + focus:ring-2 focus:ring-purple-400 focus:ring-offset-2 focus:ring-offset-[#0a0a1f]
- Card gradient text uses bg-[length:200%_auto] + group-hover:bg-right for synchronized color shift

## 绝对禁止（Don't）

- Don't use flat solid colors without gradient
- Don't use light/white backgrounds (kills the holographic effect)
- Don't use muted or desaturated colors
- Don't use sharp corners without any glow
- Don't use more than 2 non-gradient elements in a row
- Don't omit active:scale-95 from buttons (no tactile confirmation)
- Don't use focus:ring without focus:ring-offset-[#0a0a1f] (ring invisible on dark cosmic background)

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-white/10",
    "radius": "rounded-2xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_0_15px_rgba(147,51,234,0.2)]",
    "md": "shadow-[0_0_25px_rgba(147,51,234,0.4)]",
    "lg": "shadow-[0_0_50px_rgba(147,51,234,0.6)]",
    "none": "shadow-none",
    "hover": "shadow-[0_0_30px_rgba(147,51,234,0.4)]",
    "focus": "shadow-[0_0_20px_rgba(147,51,234,0.4)]",
    "colored": {
      "purple": "shadow-[0_0_20px_rgba(147,51,234,0.5)]",
      "pink": "shadow-[0_0_20px_rgba(255,0,128,0.5)]",
      "cyan": "shadow-[0_0_20px_rgba(0,212,255,0.5)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-500",
    "active": "active:scale-95",
    "hoverScale": "hover:shadow-[0_0_30px_rgba(147,51,234,0.4)] hover:border-purple-400/30 hover:scale-[1.02]"
  },
  "typography": {
    "heading": "font-sans font-bold",
    "body": "font-sans text-sm",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-5xl md:text-7xl lg:text-8xl",
      "h1": "text-4xl md:text-6xl",
      "h2": "text-2xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-16 px-6 md:px-8",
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
      "primary": "bg-[#0a0a1f]",
      "secondary": "bg-[#1a0b2e]",
      "accent": [
        "bg-purple-500/10",
        "bg-pink-500/10",
        "bg-cyan-500/10"
      ]
    },
    "text": {
      "primary": "text-white",
      "secondary": "text-white/70",
      "muted": "text-white/40"
    },
    "button": {
      "primary": "bg-gradient-to-r from-[#ff0080] via-[#7928ca] to-[#00d4ff] text-white",
      "secondary": "bg-white/10 text-white border border-white/20",
      "danger": "bg-red-500/80 text-white"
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
      "text-gray-900",
      "text-black",
      "rounded-none",
      "border-black",
      "border-gray-300"
    ],
    "patterns": [
      "^bg-gray-[1-3]",
      "^bg-slate-[1-3]",
      "^shadow-(?!\\[)"
    ],
    "reasons": {
      "bg-white": "Holographic style requires dark backgrounds to make prismatic effects pop",
      "shadow-md": "Use prismatic glow shadows: shadow-[0_0_20px_rgba(147,51,234,0.5)]",
      "text-black": "Use text-white or gradient text on dark backgrounds"
    }
  },
  "required": {
    "button": [
      "transition-all"
    ],
    "card": [
      "border"
    ],
    "input": [
      "focus:border-purple-400"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Holographic 全局样式 */

:root {
  --holo-pink: #ff0080;
  --holo-orange: #ff6b00;
  --holo-gold: #ffd700;
  --holo-green: #00ff88;
  --holo-cyan: #00d4ff;
  --holo-indigo: #6366f1;
  --holo-purple: #a855f7;
}

@keyframes holo-gradient-shift {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}

@keyframes holo-shimmer {
  0% { transform: translateX(-100%) rotate(15deg); }
  100% { transform: translateX(200%) rotate(15deg); }
}

@keyframes holo-rotate {
  0% { filter: hue-rotate(0deg); }
  100% { filter: hue-rotate(360deg); }
}

/* 全息渐变背景 */
.holo-gradient {
  background: linear-gradient(
    135deg,
    var(--holo-pink),
    var(--holo-orange),
    var(--holo-gold),
    var(--holo-green),
    var(--holo-cyan),
    var(--holo-indigo),
    var(--holo-purple)
  );
  background-size: 200% 200%;
  animation: holo-gradient-shift 6s ease infinite;
}

/* 全息微光覆盖 */
.holo-shimmer::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(
    105deg,
    transparent 40%,
    rgba(255, 255, 255, 0.15) 45%,
    rgba(255, 255, 255, 0.05) 55%,
    transparent 60%
  );
  animation: holo-shimmer 3s ease-in-out infinite;
}
.holographic-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(168, 85, 247, 0.08);
}

.holographic-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.holographic-animate-in {
  animation: holographic-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 96,
  "contrast": {
    "score": 100,
    "ratio": 19.04,
    "meetsAA": true,
    "meetsAAA": true,
    "pairs": [
      {
        "fg": "#ffffff",
        "bg": "#0a0a1f",
        "ratio": 19.51,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#1a0b2e",
        "ratio": 18.56,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-sans font-bold",
    "lineHeight": "not-evaluated"
  },
  "grade": "A"
}
```
