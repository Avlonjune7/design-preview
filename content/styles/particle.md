# Particle System（粒子系统）

- **Slug**: `particle`
- **类型**: visual · **分类**: modern
- **关键词**: particles、network、connections、floating、tech、nodes、constellation
- **在线 Demo**: https://www.stylekit.top/zh/styles/particle

## 定位与设计哲学

深色科技背景上漂浮的粒子网络，以连线、脉冲和轨迹营造数据流动感。适合科技公司、数据可视化、创意作品集。

> A floating particle network on deep dark tech backgrounds, using connection lines, pulses, and trails to create a sense of data flow. Ideal for tech companies, data visualization, and creative portfolios.

A living network of floating particles and connection lines creates a sense of data flowing through space — tech-forward yet organic and mesmerizing.

Core principles:
- Deep dark backgrounds provide the canvas for luminous particle effects
- Particles drift slowly and randomly, forming organic constellations
- Connection lines appear between nearby particles at low opacity
- Foreground content stays clean, readable, and unobstructed
- Cool-toned accents (blue, teal, violet) reinforce the tech atmosphere

## 官方设计系统完整规范（aiRules）

STYLE: Particle System
TYPE: Deep dark tech aesthetic with floating particle network

## 必须遵守

- Use deep dark backgrounds (blue-black #0a0e1a or #0f1419)
- Add floating particle elements as background decoration
- Show connection lines between nearby particles at low opacity
- Keep foreground content clean and highly readable
- Use cool-toned accent colors (blue, teal, violet)
- Apply subtle glow effects to particles and key UI elements
- Use backdrop-blur for glass-like card surfaces
- Hover 时强化节点激活感（角落亮点、细边框高光、局部电流光）
- 阴影保持低不透明度大范围扩散，营造星云式幽灵光晕
- 前景组件响应要快（duration-150~200），与背景慢速粒子形成反差

## 绝对禁止

- Don't let particles obscure content readability
- Don't use warm or earthy colors for primary palette
- Don't use heavy borders or thick outlines
- Don't use patterns that compete with particle animation
- Don't use light backgrounds
- Don't use conventional box shadows (use glow effects instead)
- Don't let hover glow become solid opaque blocks (must stay airy and translucent)
- Don't apply long bouncy easing to controls (particle UI should feel precise)

COLOR HIERARCHY:
- Background: #0a0e1a (deepest)
- Surface: #0f1419/80 with backdrop-blur
- Border: white/5 or white/10
- Text primary: #e0e8ff
- Text secondary: white/50
- Accent: blue-500, teal-500, violet-500

PARTICLE LAYER:
- Purely decorative, never blocks content
- 50-150 particles, 1-6px size
- Slow random drift animation
- Connection lines at very low opacity

## Animation & Interaction Rules
- Node Excitation: hover 时用细边框高光和角落微亮点表现节点激活与能量注入。
- Nebula Glow: 阴影采用低不透明度大范围蓝青扩散，避免厚重实体阴影。
- Quantum Snap: 前景控件交互用 duration-150~200，保持精确快速反馈。
- Text Illumination: 卡片 hover 时次要文本可从 white/50 提升到 white/70 或亮蓝色。

## 必须遵循（Do）

- Use deep dark backgrounds (blue-black #0a0e1a or #0f1419)
- Add floating particle elements as background decoration
- Show connection lines between nearby particles at low opacity
- Keep foreground content clean and highly readable
- Use cool-toned accent colors (blue, teal, violet)
- Apply subtle glow effects to particles and key UI elements
- Use backdrop-blur for glass-like card surfaces
- Hover 时强化节点激活感（角落亮点、细边框高光、局部电流光）
- 阴影保持低不透明度大范围扩散，营造星云式幽灵光晕
- 前景组件响应要快（duration-150~200），与背景慢速粒子形成反差

## 绝对禁止（Don't）

- Don't let particles obscure content readability
- Don't use warm or earthy colors for primary palette
- Don't use heavy borders or thick outlines
- Don't use patterns that compete with particle animation
- Don't use light backgrounds
- Don't use conventional box shadows (use glow effects instead)
- Don't let hover glow become solid opaque blocks (must stay airy and translucent)
- Don't apply long bouncy easing to controls (particle UI should feel precise)

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-white/5",
    "radius": "rounded-xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_0_10px_rgba(59,130,246,0.1)]",
    "md": "shadow-[0_0_20px_rgba(59,130,246,0.2)]",
    "lg": "shadow-[0_0_40px_rgba(59,130,246,0.3)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]",
    "focus": "focus:shadow-[0_0_15px_rgba(59,130,246,0.25)]",
    "colored": {
      "blue": "shadow-[0_0_20px_rgba(59,130,246,0.3)]",
      "teal": "shadow-[0_0_20px_rgba(20,184,166,0.3)]",
      "violet": "shadow-[0_0_20px_rgba(167,139,250,0.3)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300",
    "active": "active:scale-[0.98]",
    "hoverScale": "hover:scale-[1.02]",
    "hoverOpacity": "hover:border-blue-500/20"
  },
  "typography": {
    "heading": "font-sans font-semibold",
    "body": "font-sans text-sm",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-7xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-16 md:py-24 lg:py-32",
    "container": "px-6 md:px-8 lg:px-12",
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#0a0e1a]",
      "secondary": "bg-[#0f1419]",
      "accent": [
        "bg-blue-500/5",
        "bg-teal-500/5",
        "bg-violet-500/5"
      ]
    },
    "text": {
      "primary": "text-[#e0e8ff]",
      "secondary": "text-white/50",
      "muted": "text-white/25"
    },
    "button": {
      "primary": "bg-blue-600 text-white hover:bg-blue-500",
      "secondary": "bg-white/5 text-white/80 border border-white/10 hover:bg-white/10",
      "danger": "bg-red-600/20 text-red-400 border border-red-500/30"
    }
  },
  "forbidden": {
    "classes": [
      "bg-white",
      "bg-gray-50",
      "bg-gray-100",
      "border-black",
      "border-gray-900",
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "text-gray-900",
      "text-black"
    ],
    "patterns": [
      "^bg-gray-[1-3]00",
      "^shadow-(sm|md|lg|xl)$",
      "^text-gray-[8-9]00",
      "^text-black"
    ],
    "reasons": {
      "bg-white": "Particle system uses deep dark backgrounds only",
      "bg-gray-50": "Light backgrounds break the particle aesthetic",
      "shadow-sm": "Use glow effects (shadow-[...]) instead of conventional shadows",
      "text-gray-900": "Use light text (#e0e8ff or white/50) on dark backgrounds",
      "text-black": "Dark text is unreadable on dark particle backgrounds"
    }
  },
  "required": {
    "button": [
      "transition-all",
      "duration-200"
    ],
    "card": [
      "rounded-lg",
      "border",
      "border-cyan-500/25"
    ],
    "input": [
      "bg-[#020617]/90",
      "border",
      "border-cyan-500/35",
      "rounded-md",
      "text-cyan-100",
      "focus:border-cyan-300"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Particle System Global Styles */
@keyframes particle-float {
  0%, 100% { transform: translate(0, 0); }
  25% { transform: translate(10px, -15px); }
  50% { transform: translate(-5px, 10px); }
  75% { transform: translate(-10px, -5px); }
}
@keyframes particle-pulse {
  0%, 100% { opacity: 0.3; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(1.5); }
}
@keyframes particle-connect {
  0%, 100% { opacity: 0.1; }
  50% { opacity: 0.3; }
}
/* Particle System Design Tokens */
:root {
  --particle-primary: #0a0e1a;
  --particle-secondary: #0f1419;
  --particle-accent: #e0e8ff;
  --particle-glow: rgba(10, 14, 26, 0.3);
}

.particle-card {
  position: relative;
  overflow: hidden;
}

.particle-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(10, 14, 26, 0.05), transparent);
  pointer-events: none;
}

.particle-card:hover::before {
  opacity: 1;
}

.particle-gradient {
  background: linear-gradient(135deg, #0a0e1a, #e0e8ff);
}

.particle-gradient-text {
  background: linear-gradient(135deg, #0a0e1a, #e0e8ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.particle-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(10, 14, 26, 0.08);
}

.particle-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.particle-animate-in {
  animation: particle-fade-in 0.5s ease-out both;
}

.particle-focus { outline: 2px solid var(--particle-primary, currentColor); outline-offset: 2px; }

/* Responsive utilities */
@media (prefers-reduced-motion: reduce) {
  .particle-animate-in {
    animation: none;
  }
}

@media (min-width: 768px) {
  .particle-card {
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
}

/* Print styles */
@media print {
  .particle-gradient,
  .particle-frosted {
    background: none;
    backdrop-filter: none;
  }
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 90,
  "contrast": {
    "score": 92,
    "ratio": 12.01,
    "meetsAA": true,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#e0e8ff",
        "bg": "#0a0e1a",
        "ratio": 15.73,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#e0e8ff",
        "bg": "#0f1419",
        "ratio": 15.12,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#ffffff",
        "bg": "#2563eb",
        "ratio": 5.17,
        "aa": true,
        "aaa": false,
        "context": "Button primary"
      }
    ]
  },
  "readability": {
    "score": 85,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-sans font-semibold",
    "lineHeight": "not-evaluated"
  },
  "grade": "A"
}
```
