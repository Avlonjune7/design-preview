# Sci-Fi HUD（科幻HUD）

- **Slug**: `sci-fi-hud`
- **类型**: visual · **分类**: modern
- **关键词**: 科幻、HUD、全息、雷达、指挥中心、太空、发光边框、数据流
- **在线 Demo**: https://www.stylekit.top/zh/styles/sci-fi-hud

## 定位与设计哲学

源自星际飞船驾驶舱和战术指挥中心的全息显示界面。深空背景、青色发光边框、半透明玻璃面板、雷达扫描动效，营造'正在操作高科技设备'的沉浸体验。

> A holographic display interface inspired by starship cockpits and tactical command centers. Deep space backgrounds, cyan glowing borders, translucent glass panels, and radar sweep animations create an immersive experience of operating high-tech equipment.

Sci-Fi HUD 风格源自电影、游戏中的未来科技界面，核心在于"信息即界面"。

设计原则：
- 深空背景：极深的蓝灰色背景模拟太空指挥室
- 发光几何：所有元素使用青色/蓝绿色发光边框，创造全息投影感
- 信息密集：通过分层和模块化保持大量实时数据的可读性
- 实时动态：雷达扫描、数据流滚动、状态脉冲传递"系统运行中"的感觉
- 半透明材质：面板使用玻璃态效果 + 模糊背景

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

STYLE: Sci-Fi HUD
TYPE: Futuristic command center interface

## 必须遵守

- 背景使用深空色 bg-[#020617] 或 bg-slate-950
- 面板使用半透明 bg-slate-900/85 backdrop-blur-xl
- 边框使用发光效果 border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.5)]
- 文字使用冷色调 text-[#E5F2FF] 或 text-slate-300
- 使用 font-mono uppercase tracking-wider 营造科技感
- 角标装饰使用 L 型边框 border-t-2 border-l-2
- 状态指示器使用发光脉冲动画
- 进度条使用渐变填充 + 发光扫描效果
- 交互时角标做锁定位移（收缩/外扩）以体现 Tactical Lock
- 扫描线在 hover 时提升对比或位移，模拟数据过载
- active 状态使用高亮内发光反馈全息点击而非重力下沉

## 绝对禁止

- 禁止使用浅色/白色背景
- 禁止使用暖色调（橙、粉等暖色仅限警告状态）
- 禁止使用衬线字体
- 禁止使用圆润可爱的设计语言
- 禁止大圆角 rounded-2xl+
- 禁止面板交互只有普通阴影加深（缺少系统激活感）
- 禁止状态灯静止不动（HUD 需持续脉冲或闪烁）

COLOR SYSTEM:
- Background: #020617 (deep navy)
- Panel: rgba(15, 23, 42, 0.85) (translucent slate)
- Primary accent: #06B6D4 (cyan)
- Secondary accent: #0EA5E9 (bright blue)
- Highlight: #22D3EE (neon cyan)
- Success: #22C55E (green)
- Warning: #F97316 (orange)
- Danger: #EF4444 (red)
- Text primary: #E5F2FF
- Text secondary: #94A3B8

SPECIAL EFFECTS:
- Radar sweep rotation animation (6s linear infinite)
- Status pulse glow (2s ease-in-out)
- Data line slide-in animation
- Progress bar shine sweep
- Scanline repeating gradient overlay

## Animation & Interaction Rules
- Tactical Lock: hover 时四角 L 型角标需进行短促锁定位移（duration-150）。
- Data Overload: 悬停时提升扫描线可见度与发光强度，模拟数据过载。
- Holographic Pierce: active 状态优先高亮内发光反馈，不做重力式下沉。
- Terminal Blinking: 状态灯和关键提示保持脉冲或闪烁，维持系统在线感。

## 必须遵循（Do）

- 背景使用深空色 bg-[#020617] 或 bg-slate-950
- 面板使用半透明 bg-slate-900/85 backdrop-blur-xl
- 边框使用发光效果 border-cyan-500/30 shadow-[0_0_20px_rgba(6,182,212,0.5)]
- 文字使用冷色调 text-[#E5F2FF] 或 text-slate-300
- 使用 font-mono uppercase tracking-wider 营造科技感
- 角标装饰使用 L 型边框 border-t-2 border-l-2
- 状态指示器使用发光脉冲动画
- 进度条使用渐变填充 + 发光扫描效果
- 交互时角标做锁定位移（收缩/外扩）以体现 Tactical Lock
- 扫描线在 hover 时提升对比或位移，模拟数据过载
- active 状态使用高亮内发光反馈全息点击而非重力下沉

## 绝对禁止（Don't）

- 禁止使用浅色/白色背景
- 禁止使用暖色调（橙、粉等暖色仅限警告状态）
- 禁止使用衬线字体
- 禁止使用圆润可爱的设计语言
- 禁止大圆角 rounded-2xl+
- 禁止面板交互只有普通阴影加深（缺少系统激活感）
- 禁止状态灯静止不动（HUD 需持续脉冲或闪烁）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-cyan-500/30",
    "radius": "rounded",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_0_10px_rgba(6,182,212,0.2)]",
    "md": "shadow-[0_0_15px_rgba(6,182,212,0.3)]",
    "lg": "shadow-[0_0_25px_rgba(6,182,212,0.5)]",
    "none": "shadow-none",
    "hover": "shadow-[0_0_25px_rgba(6,182,212,0.5)]",
    "focus": "shadow-[0_0_20px_rgba(6,182,212,0.4)]",
    "colored": {
      "cyan": "shadow-[0_0_20px_rgba(6,182,212,0.5)]",
      "green": "shadow-[0_0_20px_rgba(34,197,94,0.5)]",
      "red": "shadow-[0_0_20px_rgba(239,68,68,0.5)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300",
    "active": "active:scale-95",
    "hoverScale": "hover:shadow-[0_0_25px_rgba(6,182,212,0.5)] hover:-translate-y-0.5"
  },
  "typography": {
    "heading": "font-bold font-mono",
    "body": "font-mono",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-7xl",
      "h1": "text-3xl md:text-4xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-12 md:py-20",
    "container": "px-6 md:px-8",
    "card": "p-6",
    "gap": {
      "sm": "gap-3",
      "md": "gap-6",
      "lg": "gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#020617]",
      "secondary": "bg-slate-900/85",
      "accent": [
        "bg-cyan-500/20",
        "bg-sky-500/20",
        "bg-green-500/20"
      ]
    },
    "text": {
      "primary": "text-[#E5F2FF]",
      "secondary": "text-slate-400",
      "muted": "text-slate-500"
    },
    "button": {
      "primary": "bg-slate-900/80 border-cyan-500/40 text-cyan-400",
      "secondary": "bg-transparent border-slate-600 text-slate-300",
      "danger": "bg-red-500/20 border-red-500/40 text-red-400"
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
      "shadow-xl",
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "font-serif",
      "text-pink-",
      "text-rose-",
      "bg-pink-",
      "bg-rose-"
    ],
    "patterns": [
      "^bg-white",
      "^shadow-(?!\\[|none)",
      "^rounded-(?:2xl|3xl|full)",
      "^font-serif"
    ],
    "reasons": {
      "bg-white": "HUD interfaces require deep dark backgrounds",
      "shadow-md": "Must use glow shadows (shadow-[0_0_Xpx_rgba(...)]) not standard shadows",
      "rounded-2xl": "HUD panels use sharp or slightly rounded corners only",
      "font-serif": "HUD interfaces use monospace fonts exclusively"
    }
  },
  "required": {
    "button": [
      "font-mono",
      "uppercase",
      "tracking-widest",
      "border",
      "transition-all"
    ],
    "card": [
      "border",
      "bg-slate-900/85",
      "border-cyan-500/25",
      "rounded-lg"
    ],
    "input": [
      "bg-[#020617]/90",
      "border",
      "font-mono",
      "focus:outline-none",
      "focus:border-cyan-300",
      "focus:shadow-[0_0_12px_rgba(34,211,238,0.25)]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Sci-Fi HUD Global Styles */
@layer base {
  body {
    background-color: #020617;
    color: #E5F2FF;
  }

  ::selection {
    background-color: rgba(6, 182, 212, 0.4);
    color: #E5F2FF;
  }
}

@keyframes hud-radar-sweep {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

@keyframes hud-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.6; transform: scale(1.2); }
}

@keyframes hud-data-slide {
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: translateX(0); }
}

@keyframes hud-bar-shine {
  from { left: -100%; }
  to { left: 100%; }
}
/* Sci-Fi HUD Design Tokens */
:root {
  --sci-fi-hud-primary: #06B6D4;
  --sci-fi-hud-secondary: #020617;
  --sci-fi-hud-accent: #0EA5E9;
  --sci-fi-hud-glow: rgba(6, 182, 212, 0.3);
}

.sci-fi-hud-card {
  position: relative;
  overflow: hidden;
}

.sci-fi-hud-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(6, 182, 212, 0.05), transparent);
  pointer-events: none;
}

.sci-fi-hud-card:hover::before {
  opacity: 1;
}

.sci-fi-hud-gradient {
  background: linear-gradient(135deg, #06B6D4, #0EA5E9);
}

.sci-fi-hud-gradient-text {
  background: linear-gradient(135deg, #06B6D4, #0EA5E9);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.sci-fi-hud-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(6, 182, 212, 0.08);
}

.sci-fi-hud-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.sci-fi-hud-animate-in {
  animation: sci-fi-hud-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 92,
  "contrast": {
    "score": 100,
    "ratio": 17.75,
    "meetsAA": true,
    "meetsAAA": true,
    "pairs": [
      {
        "fg": "#E5F2FF",
        "bg": "#020617",
        "ratio": 17.75,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      }
    ]
  },
  "readability": {
    "score": 72,
    "fontSize": "text-sm",
    "fontWeight": "font-bold font-mono",
    "lineHeight": "not-evaluated"
  },
  "grade": "A"
}
```
