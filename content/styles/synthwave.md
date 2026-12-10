# Synthwave（合成波）

- **Slug**: `synthwave`
- **类型**: visual · **分类**: retro
- **关键词**: 合成波、80年代、霓虹、复古未来、网格、日落
- **在线 Demo**: https://www.stylekit.top/zh/styles/synthwave

## 定位与设计哲学

80年代复古未来主义音乐美学，霓虹粉紫配色、网格地平线、日落渐变和复古科技感，充满怀旧的未来想象。

> 80s retro-futuristic music aesthetic with neon pink-purple palette, grid horizon, sunset gradients, and vintage tech feel -- brimming with nostalgic visions of the future.

Synthwave（合成波）是一种源于2000年代中期的电子音乐流派和视觉美学，致敬80年代的科幻电影、电子游戏和合成器音乐。

核心理念：
- 复古未来：对80年代未来想象的怀旧
- 霓虹美学：粉色、紫色、青色的霓虹灯效果
- 网格地平线：透视网格延伸至地平线
- 日落渐变：橙粉紫的日落天空

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Synthwave 设计风格的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止使用明亮的白色背景
- 禁止使用现代简约的设计
- 禁止省略霓虹发光效果
- 禁止使用过于正式的字体
- 禁止使用单向霓虹光（Multidimensional Neon 要求 inset + outer 双向同时发光）
- 禁止 Virtual Grid 在非 group-hover 时变化（网格只在玩家接近时才激活）

## 必须遵守

- 使用粉紫青霓虹配色
- 添加透视网格背景
- 使用日落渐变（橙→粉→紫）
- 添加霓虹发光效果
- 使用复古风格字体
- 添加太阳/山脉剪影元素
- Arcade Pulse: neon border and glow elements use `hover:animate-pulse` or flicker on hover — the arcade machine's CRT screen energizes when touched
- Multidimensional Neon: button uses simultaneous inset cyan + outer pink shadows `shadow-[0_0_15px_rgba(255,0,255,0.4),inset_0_0_10px_rgba(0,255,255,0.2)]` — two neon tubes glow from opposite directions, intensify together on hover
- Virtual Grid Shift: background pixel grid uses `group-hover:opacity-30 group-hover:scale-110 transition-all duration-500` — the virtual space expands as the player approaches
- Overvoltage Press: active state causes power surge `active:scale-90 active:bg-white active:text-black active:shadow-[0_0_50px_#ffffff]` — all neon goes white as the circuit overloads at the moment of contact

## 配色

主色调：
- 粉色: #ff00ff, from-pink-500
- 青色: #00ffff, from-cyan-500
- 紫色: #7b68ee, from-purple-500
- 橙色: #ff6ec7

## 特殊元素

- 透视网格地板
- 日落太阳
- 山脉剪影
- 扫描线效果

## Animation & Interaction Rules

- Arcade Pulse: Neon border elements use `hover:animate-pulse` — the arcade machine's CRT screen flickers to life when touched. Only trigger on hover, never on load.
- Multidimensional Neon: Button uses simultaneous inset cyan + outer pink: `shadow-[0_0_15px_rgba(255,0,255,0.4),inset_0_0_10px_rgba(0,255,255,0.2)]` at rest. On hover BOTH intensify together: `hover:shadow-[0_0_30px_rgba(0,255,255,0.8),inset_0_0_20px_rgba(255,0,255,0.6)]`. Never single-direction neon — two tubes always glow from opposite directions.
- Virtual Grid Shift: Background pixel grid uses `group-hover:opacity-30 group-hover:scale-110 transition-all duration-500` — the virtual space expands as the player approaches, creating depth through the monitor glass.
- Overvoltage Press: Active state causes a power surge: `active:scale-90 active:bg-white active:text-black active:shadow-[0_0_50px_#ffffff]` — all neon color drains to white as the circuit overloads at the moment of contact. The entire color system collapses to pure electricity.

## 必须遵循（Do）

- 使用粉紫青霓虹配色
- 添加透视网格背景
- 使用日落渐变（橙→粉→紫）
- 添加霓虹发光效果
- 使用复古风格字体
- 添加太阳/山脉剪影元素
- Arcade Pulse: neon border and glow elements use `hover:animate-pulse` or flicker on hover — the arcade machine's CRT screen energizes when touched
- Multidimensional Neon: button uses simultaneous inset cyan + outer pink shadows `shadow-[0_0_15px_rgba(255,0,255,0.4),inset_0_0_10px_rgba(0,255,255,0.2)]` — two neon tubes glow from opposite directions, intensify together on hover
- Virtual Grid Shift: background pixel grid uses `group-hover:opacity-30 group-hover:scale-110 transition-all duration-500` — the virtual space expands as the player approaches
- Overvoltage Press: active state causes power surge `active:scale-90 active:bg-white active:text-black active:shadow-[0_0_50px_#ffffff]` — all neon goes white as the circuit overloads at the moment of contact

## 绝对禁止（Don't）

- 禁止使用明亮的白色背景
- 禁止使用现代简约的设计
- 禁止省略霓虹发光效果
- 禁止使用过于正式的字体
- 禁止使用单向霓虹光（Multidimensional Neon 要求 inset + outer 双向同时发光）
- 禁止 Virtual Grid 在非 group-hover 时变化（网格只在玩家接近时才激活）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#ff00ff]/50",
    "radius": "rounded-lg",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_0_8px_rgba(255,0,255,0.4)] md:shadow-[0_0_12px_rgba(255,0,255,0.4)]",
    "md": "shadow-[0_0_16px_rgba(255,0,255,0.5)] md:shadow-[0_0_24px_rgba(255,0,255,0.5)]",
    "lg": "shadow-[0_0_24px_rgba(255,0,255,0.6)] md:shadow-[0_0_40px_rgba(255,0,255,0.6)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_0_32px_rgba(0,255,255,0.7)]",
    "focus": "focus:shadow-[0_0_20px_rgba(0,255,255,0.6)]",
    "colored": {
      "magenta": "shadow-[0_0_20px_rgba(255,0,255,0.6)]",
      "cyan": "shadow-[0_0_20px_rgba(0,255,255,0.6)]",
      "purple": "shadow-[0_0_20px_rgba(160,32,240,0.6)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-in-out",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-105"
  },
  "typography": {
    "heading": "font-bold tracking-widest uppercase",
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
      "primary": "bg-[#0a0a1a]",
      "secondary": "bg-[#1a0a2e]",
      "accent": [
        "bg-[#ff00ff]",
        "bg-[#00ffff]",
        "bg-[#a020f0]",
        "bg-[#ff1493]"
      ]
    },
    "text": {
      "primary": "text-[#ff00ff]",
      "secondary": "text-[#00ffff]",
      "muted": "text-[#a020f0]/70"
    },
    "button": {
      "primary": "bg-gradient-to-r from-[#ff00ff] to-[#a020f0] text-white",
      "secondary": "bg-[#00ffff]/10 text-[#00ffff] border border-[#00ffff]/50",
      "danger": "bg-[#ff1493] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "bg-white",
      "bg-gray-50",
      "bg-gray-100",
      "bg-[#f5f0e8]",
      "text-black",
      "text-gray-900",
      "text-[#3a3226]",
      "border-black",
      "shadow-[2px_2px_0px",
      "shadow-[4px_4px_0px",
      "bg-amber-",
      "bg-stone-",
      "bg-yellow-",
      "text-amber-",
      "text-stone-"
    ],
    "patterns": [
      "^rounded-none$",
      "^shadow-\\[\\d+px_\\d+px_0px",
      "^bg-(?:white|gray-|stone-|amber-|yellow-)",
      "^text-(?:black|gray-(?:[7-9])|stone-|amber-)"
    ],
    "reasons": {
      "rounded-none": "Synthwave uses rounded shapes (rounded-lg) for a retro-futuristic feel",
      "bg-white": "Synthwave uses dark backgrounds with neon accents, not light colors",
      "shadow-[4px_4px_0px": "Synthwave uses neon glow shadows (0_0_Xpx_rgba), not hard-edge",
      "text-black": "Synthwave uses neon-colored text on dark backgrounds"
    }
  },
  "required": {
    "button": [
      "rounded-lg",
      "hover:shadow-[0_0_32px_rgba(0,255,255,0.7)]",
      "transition-all",
      "duration-300",
      "ease-in-out",
      "font-bold",
      "uppercase"
    ],
    "card": [
      "rounded-lg",
      "bg-[#0a0a1a]/80",
      "border",
      "border-[#ff00ff]/50",
      "shadow-[0_0_16px_rgba(255,0,255,0.5)]"
    ],
    "input": [
      "rounded-lg",
      "border",
      "border-[#a020f0]/50",
      "bg-[#0a0a1a]/60",
      "text-[#00ffff]",
      "focus:shadow-[0_0_20px_rgba(0,255,255,0.6)]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Synthwave 全局样式 */

:root {
  --synth-pink: #ff00ff;
  --synth-cyan: #00ffff;
  --synth-purple: #7b68ee;
  --synth-orange: #ff6ec7;
}

/* 霓虹发光 */
.synth-glow {
  text-shadow:
    0 0 10px var(--synth-pink),
    0 0 20px var(--synth-pink),
    0 0 40px var(--synth-pink);
}

/* 网格地板 */
.synth-grid {
  background-image:
    linear-gradient(90deg, rgba(255, 0, 255, 0.3) 1px, transparent 1px),
    linear-gradient(rgba(255, 0, 255, 0.3) 1px, transparent 1px);
  background-size: 60px 30px;
  transform: perspective(500px) rotateX(60deg);
  transform-origin: bottom;
}

/* 日落渐变 */
.synth-sunset {
  background: linear-gradient(
    to bottom,
    #1a0533 0%,
    #4a1942 30%,
    #ff6b6b 60%,
    #feca57 100%
  );
}

/* 扫描线 */
.synth-scanlines::after {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    rgba(0, 0, 0, 0.15) 0px,
    rgba(0, 0, 0, 0.15) 1px,
    transparent 1px,
    transparent 2px
  );
  pointer-events: none;
}
@keyframes synthwave-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes synthwave-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.synthwave-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(255, 0, 255, 0.08);
}

.synthwave-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.synthwave-animate-in {
  animation: synthwave-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 49,
  "contrast": {
    "score": 33,
    "ratio": 4.87,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#ff00ff",
        "bg": "#0a0a1a",
        "ratio": 6.25,
        "aa": true,
        "aaa": false,
        "context": "Text on background"
      },
      {
        "fg": "#00ffff",
        "bg": "#0a0a1a",
        "ratio": 15.63,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#a020f0",
        "bg": "#0a0a1a",
        "ratio": 3.7,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#ff00ff",
        "bg": "#1a0a2e",
        "ratio": 5.94,
        "aa": true,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#00ffff",
        "bg": "#1a0a2e",
        "ratio": 14.86,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ff00ff",
        "bg": "#ff00ff",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#00ffff",
        "bg": "#ff00ff",
        "ratio": 2.5,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#ff00ff",
        "bg": "#00ffff",
        "ratio": 2.5,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#00ffff",
        "bg": "#00ffff",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#ff00ff",
        "bg": "#a020f0",
        "ratio": 1.69,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#00ffff",
        "bg": "#a020f0",
        "ratio": 4.23,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#ff00ff",
        "bg": "#ff1493",
        "ratio": 1.16,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#00ffff",
        "bg": "#ff1493",
        "ratio": 2.9,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-bold tracking-widest uppercase",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
