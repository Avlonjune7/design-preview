# VHS Aesthetic（VHS美学）

- **Slug**: `vhs-aesthetic`
- **类型**: visual · **分类**: retro
- **关键词**: vhs、retro、glitch、scanlines、nostalgia、80s、cassette、analog
- **在线 Demo**: https://www.stylekit.top/zh/styles/vhs-aesthetic

## 定位与设计哲学

80-90年代VHS录像带视觉美学，色彩失真、扫描线噪点与信号故障效果。适合怀旧、复古科技、创意影像项目。

> 80-90s VHS tape visual aesthetics with color distortion, scanline noise, and signal glitch effects. Ideal for nostalgia, retro tech, and creative video projects.

VHS Aesthetic 再现了80-90年代VHS磁带的模拟温暖感与美丽缺陷。

核心理念：
- 扫描线叠加：所有内容区域使用 repeating-linear-gradient 水平扫描线
- RGB色差：文字使用品红和青色偏移的 text-shadow 模拟色彩分离
- 噪点纹理：低透明度的噪点/颗粒叠加层
- 信号故障：hover 时出现水平位移的 tracking 干扰效果
- VHS标记：REC指示灯、时间戳、计数器等录像带UI元素
- 单色字体：所有文字使用 monospace 字体，大写优先
- 极暗背景：黑色或深紫色背景最大化霓虹对比度

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

STYLE: VHS Aesthetic
TYPE: 80-90s VHS tape visual aesthetic

## 必须遵守

- Apply horizontal scanline overlay on all content areas
- Use RGB color separation on text (magenta + cyan offset shadows)
- Add noise/grain texture overlay with low opacity
- Include VHS-style timestamps and REC indicators
- Use monospace fonts throughout
- Keep backgrounds dark (black or deep purple #1a0a2e)
- Add tracking distortion effects on hover
- Use uppercase text with wide letter-spacing for labels

## 绝对禁止

- Don't use clean, crisp typography
- Don't use light backgrounds
- Don't use modern sans-serif fonts
- Don't use smooth gradients
- Don't use rounded corners larger than 2px
- Don't use subtle, refined effects

COLOR RULES:
- Primary: Magenta (#ff00ff)
- Accent 1: Cyan (#00ffff)
- Accent 2: Yellow (#ffff00)
- Accent 3: Green (#00ff00)
- Background: Black (#000000) or Deep Purple (#1a0a2e)

SPECIAL EFFECTS:
- Scanline overlay via CSS repeating-linear-gradient
- RGB chromatic aberration on headings (magenta left, cyan right)
- VHS tracking distortion animation
- Noise/grain texture overlay
- Blinking REC indicator
- VHS timestamp badges

## Animation & Interaction Rules
- Tape Tracking Jitter: 彻底抛弃丝滑动画。悬停时，必须通过极短时间的 `duration-75` 产生干脆甚至有些生硬的画面反馈（例如瞬间的 `skew-x-2` 或 `translate-x-1`），模拟老式录像带播放时的画面跳动（Tracking error）。
- Chroma Split Glow: 霓虹阴影不能只是发光，必须是"错位"的。悬停时，洋红（Magenta）和青色（Cyan）的 `text-shadow` 或 `box-shadow` 必须向相反方向剧烈拉开距离，模拟磁带色散。
- Scanline Distortion: 卡片上覆盖的扫描线（Scanline）在容器被悬停时，应加快垂直滚动的速度，或者瞬间改变不透明度（如从 `opacity-10` 变为 `opacity-30`）。
- Playback Snap: 点击 (`:active`) 状态应该模拟按下了沉重的录像机物理按键。消除所有光晕，并产生生硬的下沉（`active:scale-95 active:shadow-none`）。

## 必须遵循（Do）

- Apply horizontal scanline overlay on all content areas
- Use RGB color separation on text (magenta + cyan offset shadows)
- Add noise/grain texture overlay with low opacity
- Include VHS-style timestamps and REC indicators
- Use monospace fonts throughout
- Keep backgrounds dark (black or deep purple #1a0a2e)
- Add tracking distortion effects on hover
- Use uppercase text with wide letter-spacing for labels

## 绝对禁止（Don't）

- Don't use clean, crisp typography
- Don't use light backgrounds
- Don't use modern sans-serif fonts
- Don't use smooth gradients
- Don't use rounded corners larger than 2px
- Don't use subtle, refined effects

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#ff00ff]/20",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_0_10px_rgba(255,0,255,0.2)]",
    "md": "shadow-[0_0_20px_rgba(255,0,255,0.4)]",
    "lg": "shadow-[0_0_40px_rgba(255,0,255,0.6)]",
    "none": "shadow-none",
    "hover": "shadow-[0_0_20px_rgba(255,0,255,0.3)]",
    "focus": "shadow-[0_0_15px_rgba(0,255,255,0.4)]",
    "colored": {
      "green": "shadow-[0_0_20px_rgba(0,255,0,0.5)]",
      "magenta": "shadow-[0_0_20px_rgba(255,0,255,0.5)]",
      "cyan": "shadow-[0_0_20px_rgba(0,255,255,0.5)]",
      "red": "shadow-[0_0_20px_rgba(255,0,0,0.5)]",
      "yellow": "shadow-[0_0_20px_rgba(255,255,0,0.5)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-200",
    "active": "active:scale-[0.98]",
    "hoverScale": "hover:shadow-[0_0_20px_rgba(255,0,255,0.3)] hover:border-[#ff00ff]/40"
  },
  "typography": {
    "heading": "font-mono font-bold uppercase tracking-wider",
    "body": "font-mono text-sm",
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
    "container": "px-6 md:px-8",
    "card": "p-6",
    "gap": {
      "sm": "gap-4",
      "md": "gap-6",
      "lg": "gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-black",
      "secondary": "bg-[#1a0a2e]",
      "accent": [
        "bg-[#ff00ff]/10",
        "bg-[#00ffff]/10",
        "bg-[#ffff00]/10"
      ]
    },
    "text": {
      "primary": "text-white",
      "secondary": "text-[#00ffff]",
      "muted": "text-white/40"
    },
    "button": {
      "primary": "bg-[#ff00ff]/20 text-[#ff00ff] border border-[#ff00ff]",
      "secondary": "bg-[#00ffff]/10 text-[#00ffff] border border-[#00ffff]/50",
      "danger": "bg-red-600/30 text-red-400 border border-red-500"
    }
  },
  "forbidden": {
    "classes": [
      "bg-white",
      "bg-gray-50",
      "bg-gray-100",
      "rounded-xl",
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "font-sans",
      "font-serif",
      "text-gray-900",
      "text-gray-800"
    ],
    "patterns": [
      "^bg-gray-[1-3]",
      "^shadow-(?!none$|\\[)",
      "^rounded-[23]xl",
      "^rounded-full",
      "^font-serif",
      "^font-sans"
    ],
    "reasons": {
      "bg-white": "VHS aesthetic requires dark backgrounds (black or deep purple)",
      "shadow-md": "Use neon glow shadows: shadow-[0_0_20px_rgba(255,0,255,0.4)]",
      "rounded-2xl": "VHS aesthetic uses sharp edges (rounded-none)",
      "font-sans": "Use monospace fonts only for VHS terminal/tape aesthetic",
      "font-serif": "Use monospace fonts only for VHS terminal/tape aesthetic"
    }
  },
  "required": {
    "button": [
      "font-mono",
      "uppercase",
      "tracking-widest",
      "border",
      "transition-all",
      "duration-200"
    ],
    "card": [
      "bg-black",
      "border"
    ],
    "input": [
      "bg-black",
      "border",
      "text-white",
      "font-mono",
      "focus:border-[#ff00ff]",
      "focus:shadow-[0_0_10px_rgba(255,0,255,0.3)]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* VHS Aesthetic Global Styles */
@layer base {
  body {
    @apply bg-black text-white antialiased;
    background-image:
      repeating-linear-gradient(
        0deg,
        transparent,
        transparent 2px,
        rgba(255, 0, 255, 0.02) 2px,
        rgba(255, 0, 255, 0.02) 4px
      );
  }

  h1, h2, h3 {
    text-shadow: -2px 0 #ff00ff, 2px 0 #00ffff;
  }

  ::selection {
    @apply bg-[#ff00ff] text-black;
  }
}

@keyframes vhs-tracking {
  0% { transform: translateX(0); }
  10% { transform: translateX(-2px); }
  20% { transform: translateX(3px); }
  30% { transform: translateX(0); }
  100% { transform: translateX(0); }
}
@keyframes vhs-noise {
  0%, 100% { opacity: 0.03; }
  50% { opacity: 0.08; }
}
@keyframes vhs-blink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}
@keyframes vhs-color-shift {
  0%, 100% { text-shadow: -2px 0 #ff00ff, 2px 0 #00ffff; }
  33% { text-shadow: -3px 0 #ff00ff, 1px 0 #00ffff; }
  66% { text-shadow: -1px 0 #ff00ff, 3px 0 #00ffff; }
}
/* VHS Aesthetic Design Tokens */
:root {
  --vhs-aesthetic-primary: #ff00ff;
  --vhs-aesthetic-secondary: #000000;
  --vhs-aesthetic-accent: #00ffff;
  --vhs-aesthetic-glow: rgba(255, 0, 255, 0.3);
}

.vhs-aesthetic-card {
  position: relative;
  overflow: hidden;
}

.vhs-aesthetic-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(255, 0, 255, 0.05), transparent);
  pointer-events: none;
}

.vhs-aesthetic-card:hover::before {
  opacity: 1;
}

.vhs-aesthetic-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(255, 0, 255, 0.08);
}

.vhs-aesthetic-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.vhs-aesthetic-animate-in {
  animation: vhs-aesthetic-fade-in 0.5s ease-out both;
}

.vhs-aesthetic-focus { outline: 2px solid var(--vhs-aesthetic-primary, currentColor); outline-offset: 2px; }
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 58,
  "contrast": {
    "score": 46,
    "ratio": 7.49,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#ffffff",
        "bg": "#000000",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#00ffff",
        "bg": "#000000",
        "ratio": 16.75,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#1a0a2e",
        "ratio": 18.64,
        "aa": true,
        "aaa": true,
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
        "context": "Button primary"
      },
      {
        "fg": "#ffffff",
        "bg": "#ff00ff",
        "ratio": 3.14,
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
        "fg": "#ffffff",
        "bg": "#00ffff",
        "ratio": 1.25,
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
        "fg": "#ffffff",
        "bg": "#ffff00",
        "ratio": 1.07,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#00ffff",
        "bg": "#ffff00",
        "ratio": 1.17,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 85,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-mono font-bold uppercase tracking-wider",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
