# Arcade CRT（街机CRT）

- **Slug**: `arcade-crt`
- **类型**: visual · **分类**: retro
- **关键词**: CRT、扫描线、复古游戏、街机、像素、霓虹、色差
- **在线 Demo**: https://www.stylekit.top/zh/styles/arcade-crt

## 定位与设计哲学

80-90年代街机显示器美学，包含扫描线、屏幕曲率、霓虹辉光和RGB色差效果。适合游戏、复古科技、创意项目。

> 80-90s arcade monitor aesthetics featuring scanlines, screen curvature, neon glow, and RGB chromatic aberration effects. Ideal for gaming, retro tech, and creative projects.

Arcade CRT 风格再现了80-90年代街机CRT显示器的怀旧辉光。

核心理念：
- 扫描线叠加：所有内容区域使用 repeating-linear-gradient 扫描线效果
- 霓虹辉光：关键元素使用 text-shadow/box-shadow 发光效果
- 像素字体：所有文字使用 monospace 字体
- 极暗背景：近乎纯黑的背景最大化霓虹对比度
- RGB色差：标题使用品红和青色偏移的 text-shadow
- 高饱和度：仅使用高饱和度霓虹色

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

STYLE: Arcade CRT
TYPE: Retro gaming CRT monitor aesthetic

## 必须遵守

- Use scanline overlay on all content areas
- Apply neon glow (text-shadow/box-shadow) to key elements
- Use monospace/pixel fonts for all text
- Keep backgrounds near-black to maximize neon contrast
- Add RGB chromatic aberration on headlines
- Use high-saturation neon colors only

## 绝对禁止

- Don't use pastel or muted colors
- Don't use serif or sans-serif body fonts
- Don't use rounded corners larger than 4px
- Don't use subtle shadows - only neon glows
- Don't use gradients that aren't neon-to-dark

COLOR RULES:
- Primary: Neon Green (#39ff14)
- Accent 1: Magenta (#ff00ff)
- Accent 2: Cyan (#00ffff)
- Accent 3: Red (#ff2a2a)
- Accent 4: Yellow (#FFFF00)
- Background: Near-black (#050505)

SPECIAL EFFECTS:
- Scanline overlay via CSS repeating-linear-gradient
- RGB chromatic aberration on headings
- Neon flicker animation for atmosphere
- CRT screen curvature hint via vignette

Animation & Interaction Rules:
- Neon Breathing: 悬停时，外发光 (box-shadow) 必须明显膨胀，甚至可以加入微弱的 `animate-pulse` 模拟电压不稳的闪烁感。
- Arcade Button Press: 点击状态 (`:active`) 必须模拟真实的物理街机按键被用力砸下的感觉。使用强烈位移 `active:translate-y-[4px]`，并瞬间改变阴影大小。
- CRT Distortion: 交互时，可以通过改变 text-shadow 的偏移量，瞬间放大 RGB 色差（如洋红和青色分离距离）。
- Instant Feedback: CRT 没有平滑物理惯性，交互响应时间应偏短，如 `duration-100` 或 `duration-150`。

## 必须遵循（Do）

- Use scanline overlay on all content areas
- Apply neon glow (text-shadow/box-shadow) to key elements
- Use monospace/pixel fonts for all text
- Keep backgrounds near-black to maximize neon contrast
- Add RGB chromatic aberration on headlines
- Use high-saturation neon colors only

## 绝对禁止（Don't）

- Don't use pastel or muted colors
- Don't use serif or sans-serif body fonts
- Don't use rounded corners larger than 4px
- Don't use subtle shadows - only neon glows
- Don't use gradients that aren't neon-to-dark

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#39ff14]/40",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_0_10px_rgba(57,255,20,0.3)]",
    "md": "shadow-[0_0_20px_rgba(57,255,20,0.5)]",
    "lg": "shadow-[0_0_40px_rgba(57,255,20,0.8)]",
    "none": "shadow-none",
    "hover": "shadow-[0_0_30px_rgba(57,255,20,0.6)]",
    "focus": "shadow-[0_0_15px_rgba(57,255,20,0.5)]",
    "colored": {
      "green": "shadow-[0_0_20px_rgba(57,255,20,0.5)]",
      "magenta": "shadow-[0_0_20px_rgba(255,0,255,0.5)]",
      "cyan": "shadow-[0_0_20px_rgba(0,255,255,0.5)]",
      "red": "shadow-[0_0_20px_rgba(255,42,42,0.5)]",
      "yellow": "shadow-[0_0_20px_rgba(255,255,0,0.5)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-200",
    "active": "active:scale-[0.98]",
    "hoverScale": "hover:shadow-[0_0_30px_rgba(57,255,20,0.6)] hover:border-[#39ff14]"
  },
  "typography": {
    "heading": "font-mono font-bold uppercase tracking-[0.15em]",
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
      "primary": "bg-[#050505]",
      "secondary": "bg-[#0a0a0a]",
      "accent": [
        "bg-[#39ff14]/10",
        "bg-[#ff00ff]/10",
        "bg-[#00ffff]/10"
      ]
    },
    "text": {
      "primary": "text-[#39ff14]",
      "secondary": "text-[#00ffff]",
      "muted": "text-[#39ff14]/50"
    },
    "button": {
      "primary": "bg-[#39ff14] text-black",
      "secondary": "bg-transparent text-[#00ffff] border-2 border-[#00ffff]",
      "danger": "bg-[#ff2a2a] text-white shadow-[0_0_15px_rgba(255,42,42,0.5)]"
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
      "font-serif",
      "font-sans",
      "text-gray-900",
      "text-gray-800"
    ],
    "patterns": [
      "^bg-white",
      "^bg-gray-[1-3]",
      "^shadow-(?!\\[)",
      "^rounded-[23]xl",
      "^rounded-full",
      "^font-serif",
      "^font-sans"
    ],
    "reasons": {
      "bg-white": "CRT aesthetic requires near-black backgrounds only",
      "shadow-md": "Use neon glow shadows: shadow-[0_0_20px_rgba(57,255,20,0.5)]",
      "rounded-2xl": "CRT screens have sharp edges (rounded-none)",
      "font-sans": "Use monospace fonts only for CRT terminal aesthetic",
      "font-serif": "Use monospace fonts only for CRT terminal aesthetic"
    }
  },
  "required": {
    "button": [
      "font-mono",
      "uppercase",
      "tracking-wider",
      "border-2",
      "transition-all",
      "duration-200"
    ],
    "card": [
      "bg-[#0a0a0a]",
      "border"
    ],
    "input": [
      "bg-[#050505]",
      "border",
      "text-[#39ff14]",
      "font-mono",
      "focus:border-[#39ff14]",
      "focus:shadow-[0_0_8px_rgba(57,255,20,0.3)]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Arcade CRT Global Styles */
@layer base {
  body {
    @apply bg-[#050505] text-[#39ff14] antialiased;
    background-image:
      repeating-linear-gradient(
        0deg,
        transparent,
        transparent 2px,
        rgba(57, 255, 20, 0.03) 2px,
        rgba(57, 255, 20, 0.03) 4px
      );
  }

  h1, h2, h3 {
    text-shadow: -2px 0 #ff00ff, 2px 0 #00ffff;
  }

  ::selection {
    @apply bg-[#39ff14] text-black;
  }
}

@keyframes crt-flicker {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.98; }
}
@keyframes crt-scanline-move {
  0% { transform: translateY(0); }
  100% { transform: translateY(4px); }
}
@keyframes neon-flicker {
  0%, 19%, 21%, 23%, 25%, 54%, 56%, 100% { opacity: 1; }
  20%, 24%, 55% { opacity: 0.8; }
}
@keyframes rgb-shift {
  0%, 100% { text-shadow: -2px 0 #ff00ff, 2px 0 #00ffff; }
  50% { text-shadow: -3px 0 #ff00ff, 3px 0 #00ffff; }
}
/* Arcade CRT Design Tokens */
:root {
  --arcade-crt-primary: #39ff14;
  --arcade-crt-secondary: #050505;
  --arcade-crt-accent: #ff00ff;
  --arcade-crt-glow: rgba(57, 255, 20, 0.3);
}

.arcade-crt-card {
  position: relative;
  overflow: hidden;
}

.arcade-crt-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(57, 255, 20, 0.05), transparent);
  pointer-events: none;
}

.arcade-crt-card:hover::before {
  opacity: 1;
}

.arcade-crt-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(57, 255, 20, 0.08);
}

.arcade-crt-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.arcade-crt-animate-in {
  animation: arcade-crt-fade-in 0.5s ease-out both;
}

.arcade-crt-focus { outline: 2px solid var(--arcade-crt-primary, currentColor); outline-offset: 2px; }
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 66,
  "contrast": {
    "score": 58,
    "ratio": 8.43,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#39ff14",
        "bg": "#050505",
        "ratio": 15.03,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#00ffff",
        "bg": "#050505",
        "ratio": 16.25,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#39ff14",
        "bg": "#050505",
        "ratio": 15.03,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#39ff14",
        "bg": "#0a0a0a",
        "ratio": 14.6,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#00ffff",
        "bg": "#0a0a0a",
        "ratio": 15.79,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#000000",
        "bg": "#39ff14",
        "ratio": 15.49,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#39ff14",
        "bg": "#39ff14",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#00ffff",
        "bg": "#39ff14",
        "ratio": 1.08,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#39ff14",
        "bg": "#ff00ff",
        "ratio": 2.31,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#00ffff",
        "bg": "#ff00ff",
        "ratio": 2.5,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#39ff14",
        "bg": "#00ffff",
        "ratio": 1.08,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#00ffff",
        "bg": "#00ffff",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 85,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-mono font-bold uppercase tracking-[0.15em]",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
