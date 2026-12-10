# Kawaii Minimal（可爱极简）

- **Slug**: `kawaii-minimal`
- **类型**: visual · **分类**: minimal
- **关键词**: 可爱、极简、粉彩、圆润、温柔、日系、卡哇伊
- **在线 Demo**: https://www.stylekit.top/zh/styles/kawaii-minimal

## 定位与设计哲学

融合日系可爱文化与极简设计的温柔风格。柔和的粉彩色系、圆润形状、轻盈留白和细腻的微交互，适合生活方式应用、儿童产品和创意工具。

> A gentle style blending Japanese kawaii culture with minimalist design. Soft pastel palettes, rounded shapes, airy whitespace, and delicate micro-interactions, ideal for lifestyle apps, children's products, and creative tools.

Kawaii Minimal 风格融合日本可爱文化的温暖感与北欧极简主义的克制感。

核心理念：
- 柔和粉彩：使用低饱和度的粉、紫、蓝、黄色系，营造温柔氛围
- 圆润形状：大圆角、圆形元素、避免尖锐边角
- 轻盈留白：充足的呼吸空间让界面感觉轻松舒适
- 微交互：细腻的弹跳、摇摆动效增加趣味性
- 功能优先：可爱但不杂乱，保持信息清晰

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

STYLE: Kawaii Minimal
TYPE: Cute minimalist pastel interface

## 必须遵守

- 背景使用暖白 bg-[#FFF7ED] 或 bg-orange-50
- 使用大圆角 rounded-2xl rounded-3xl rounded-full
- 使用柔和阴影 shadow-sm shadow-md（避免深色强阴影）
- 文字使用圆润无衬线字体 font-sans font-medium
- 按钮使用粉彩渐变或柔和纯色
- 卡片使用浅色边框 border-pink-200 或无边框
- 交互使用弹跳缩放 hover:scale-105 active:scale-95
- 间距宽松 p-6 p-8 gap-6 gap-8
- 交互加入果冻式挤压回弹（squash and stretch）增强软糯触感

## 绝对禁止

- 禁止使用深色/黑色背景
- 禁止使用发光/霓虹效果
- 禁止使用高饱和度荧光色
- 禁止使用粗体黑色边框
- 禁止信息过密，保持留白
- 禁止生硬线性过渡，优先使用带回弹感的缓动曲线

COLOR SYSTEM:
- Background: #FFF7ED (warm white)
- Card: white
- Primary: #F9A8D4 (soft pink)
- Secondary: #A78BFA (soft purple)
- Tertiary: #67E8F9 (soft cyan)
- Accent: #FDE68A (soft yellow)
- Text primary: gray-800
- Text secondary: gray-500

SPECIAL EFFECTS:
- Bounce animation on hover (scale + shadow increase)
- Wiggle animation for attention elements
- Float animation for decorative elements
- Smooth transitions (200-300ms)

Animation & Interaction Rules:
- Jelly Bounce: hover 使用 squash-and-stretch（scale-x 与 scale-y 非等比变化）制造软糖弹性。
- Cloud Lift: 卡片可轻微上浮并增强粉彩阴影，保持轻盈愉悦的漂浮感。
- Squishy Press: active 使用更明显按压（0.90-0.95）并收紧阴影，模拟软糯触感。
- Spring Easing: 优先使用 cubic-bezier(0.34,1.56,0.64,1) 的回弹节奏，避免僵硬线性过渡。

## 必须遵循（Do）

- 背景使用暖白 bg-[#FFF7ED] 或 bg-orange-50
- 使用大圆角 rounded-2xl rounded-3xl rounded-full
- 使用柔和阴影 shadow-sm shadow-md（避免深色强阴影）
- 文字使用圆润无衬线字体 font-sans font-medium
- 按钮使用粉彩渐变或柔和纯色
- 卡片使用浅色边框 border-pink-200 或无边框
- 交互使用弹跳缩放 hover:scale-105 active:scale-95
- 间距宽松 p-6 p-8 gap-6 gap-8
- 交互加入果冻式挤压回弹（squash and stretch）增强软糯触感

## 绝对禁止（Don't）

- 禁止使用深色/黑色背景
- 禁止使用发光/霓虹效果
- 禁止使用高饱和度荧光色
- 禁止使用粗体黑色边框
- 禁止信息过密，保持留白
- 禁止生硬线性过渡，优先使用带回弹感的缓动曲线

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-pink-200",
    "radius": "rounded-2xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-sm",
    "md": "shadow-md",
    "lg": "shadow-lg",
    "none": "shadow-none",
    "hover": "shadow-lg",
    "focus": "ring-4 ring-pink-100",
    "colored": {
      "pink": "shadow-[0_4px_14px_rgba(249,168,212,0.3)]",
      "purple": "shadow-[0_4px_14px_rgba(167,139,250,0.3)]",
      "cyan": "shadow-[0_4px_14px_rgba(103,232,249,0.3)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-200",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-105 hover:shadow-lg"
  },
  "typography": {
    "heading": "font-semibold",
    "body": "font-medium",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-5xl lg:text-6xl",
      "h1": "text-3xl md:text-4xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-lg md:text-xl",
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
      "primary": "bg-[#FFF7ED]",
      "secondary": "bg-white",
      "accent": [
        "bg-pink-100",
        "bg-purple-100",
        "bg-cyan-100"
      ]
    },
    "text": {
      "primary": "text-gray-800",
      "secondary": "text-gray-500",
      "muted": "text-gray-400"
    },
    "button": {
      "primary": "bg-pink-300 text-white",
      "secondary": "bg-white border-2 border-pink-200 text-pink-400",
      "danger": "bg-red-300 text-white"
    }
  },
  "forbidden": {
    "classes": [
      "bg-gray-900",
      "bg-gray-950",
      "bg-black",
      "bg-slate-900",
      "rounded-none",
      "rounded-sm",
      "shadow-[0_0_",
      "text-shadow",
      "border-black",
      "border-gray-900",
      "font-mono"
    ],
    "patterns": [
      "^bg-(?:gray-9|black|slate-9)",
      "^rounded-(?:none|sm)$",
      "^shadow-\\[0_0_.*(?:rgba|#)",
      "^border-(?:black|gray-9)"
    ],
    "reasons": {
      "bg-black": "Kawaii style requires light warm backgrounds",
      "rounded-none": "Must use large rounded corners for cute aesthetic",
      "shadow-[0_0_": "Glow effects are forbidden; use soft standard shadows",
      "border-black": "Use pastel-colored light borders only"
    }
  },
  "required": {
    "button": [
      "rounded-full",
      "transition-all",
      "font-medium"
    ],
    "card": [
      "rounded-2xl",
      "shadow-sm"
    ],
    "input": [
      "rounded-full",
      "border",
      "focus:outline-none",
      "focus:border-pink-300",
      "focus:ring-2",
      "focus:ring-pink-200"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Kawaii Minimal Global Styles */
@layer base {
  body {
    @apply bg-[#FFF7ED] text-gray-700 antialiased;
  }

  ::selection {
    @apply bg-pink-200 text-pink-800;
  }
}

@keyframes kawaii-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}

@keyframes kawaii-wiggle {
  0%, 100% { transform: rotate(0deg); }
  25% { transform: rotate(-3deg); }
  75% { transform: rotate(3deg); }
}

@keyframes kawaii-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-8px); }
}
/* Kawaii Minimal Design Tokens */
:root {
  --kawaii-minimal-primary: #F9A8D4;
  --kawaii-minimal-secondary: #FFF7ED;
  --kawaii-minimal-accent: #A78BFA;
  --kawaii-minimal-glow: rgba(249, 168, 212, 0.3);
}

.kawaii-minimal-card {
  position: relative;
  overflow: hidden;
}

.kawaii-minimal-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(249, 168, 212, 0.05), transparent);
  pointer-events: none;
}

.kawaii-minimal-card:hover::before {
  opacity: 1;
}

.kawaii-minimal-gradient {
  background: linear-gradient(135deg, #F9A8D4, #A78BFA);
}

.kawaii-minimal-gradient-text {
  background: linear-gradient(135deg, #F9A8D4, #A78BFA);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.kawaii-minimal-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(249, 168, 212, 0.08);
}

.kawaii-minimal-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.kawaii-minimal-animate-in {
  animation: kawaii-minimal-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 59,
  "contrast": {
    "score": 48,
    "ratio": 3.92,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#6b7280",
        "bg": "#FFF7ED",
        "ratio": 4.55,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#9ca3af",
        "bg": "#FFF7ED",
        "ratio": 2.39,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#6b7280",
        "bg": "#ffffff",
        "ratio": 4.83,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      }
    ]
  },
  "readability": {
    "score": 85,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-semibold",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
