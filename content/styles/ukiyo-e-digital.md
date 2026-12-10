# Ukiyo-e Digital（浮世绘数字风）

- **Slug**: `ukiyo-e-digital`
- **类型**: visual · **分类**: retro
- **关键词**: 浮世绘、版画、日本、扁平色块、线描、葛饰北斋
- **在线 Demo**: https://www.stylekit.top/zh/styles/ukiyo-e-digital

## 定位与设计哲学

灵感源自日本浮世绘木版画，以靛蓝、朱红、金叶为主色调，扁平化设计、强烈的轮廓线、波浪纹样和北斋式构图，将传统东方美学融入现代数字界面。

> Inspired by Japanese ukiyo-e woodblock prints, featuring indigo, vermilion, and gold leaf as primary colors, flat design, bold outlines, wave patterns, and Hokusai-style composition -- blending traditional Eastern aesthetics into modern digital interfaces.

Ukiyo-e Digital（浮世绘数字风）将江户时代的木版画艺术转化为现代数字设计语言，保留其独特的扁平透视和色彩分区技法。

核心理念：
- 扁平透视：无景深的层叠式构图
- 色彩分区：大面积的纯色填充和强烈轮廓
- 自然意象：波浪、山川、花鸟的装饰性表达
- 东方韵味：含蓄、留白与意境的美学追求

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Ukiyo-e Digital 设计风格的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止使用渐变阴影或柔和模糊
- 禁止使用透明度和玻璃效果
- 禁止使用西式圆角和圆形按钮
- 禁止使用霓虹色或高饱和度现代色彩
- 禁止弹簧式回弹和现代 App 的丝滑动效
- 禁止软阴影与 glassmorphism 破坏木版硬朗质感

## 必须遵守

- 使用靛蓝、朱红、金叶为主色调
- 采用扁平设计和强烈的轮廓线
- 使用硬边阴影模拟版画质感
- 添加波浪和自然纹样装饰
- 米白色为背景营造和纸质感
- 使用粗体文字配合宽字距
- hover 采用木版错位：硬边偏移阴影 + 小幅位移，不用任何模糊
- active 模拟印章按压：取消阴影并切换朱红边框/文字反馈
- 交互节奏保持短促硬切（duration-75~100, ease-linear）

## 配色

主色调：
- 靛蓝: #1a3055
- 朱红: #d4553a
- 金叶: #c9a227
- 米白: #f5f0e1

## 特殊元素

- 波浪纹 SVG 装饰
- 硬边阴影模拟版画质感
- 朱印/印章效果装饰
- 大面积扁平色块

## Animation & Interaction Rules

- Woodblock Offset: hover 必须使用硬边偏移阴影（无 blur）+ 轻微位移，模拟木版错位叠印。
- Stamp Press: active 瞬间取消阴影与位移，并切换朱红边框/文字反馈，表现印章压印。
- Zero Fluidity: 使用 duration-75 ease-linear 或 transition-none，拒绝现代丝滑动效。
- Motif Reveal: 波纹/云纹等传统图案可在 hover 进行不透明度硬切，强化版面层次。

## Layout & Spacing
- Section padding: py-16 md:py-24
- Card padding: p-6 md:p-8
- Gap between cards: gap-6 md:gap-8
- Max content width: max-w-6xl mx-auto

## Responsive Design
- Mobile-first approach with Tailwind breakpoints
- Stack elements vertically on mobile (flex-col), row on desktop (md:flex-row)
- Reduce font sizes on mobile: text-3xl md:text-5xl for headings
- Touch-friendly targets: min 44px for interactive elements

## Self-Check Verification
After generating code, verify:
1. All interactive elements have hover/focus/active states
2. Color contrast meets WCAG 2.1 AA (4.5:1 for text)
3. Layout is responsive across breakpoints
4. Typography hierarchy is clear (h1 > h2 > h3 > body)
5. Spacing is consistent using the defined scale
6. All animations respect prefers-reduced-motion

## 必须遵循（Do）

- 使用靛蓝、朱红、金叶为主色调
- 采用扁平设计和强烈的轮廓线
- 使用硬边阴影模拟版画质感
- 添加波浪和自然纹样装饰
- 米白色为背景营造和纸质感
- 使用粗体文字配合宽字距
- hover 采用木版错位：硬边偏移阴影 + 小幅位移，不用任何模糊
- active 模拟印章按压：取消阴影并切换朱红边框/文字反馈
- 交互节奏保持短促硬切（duration-75~100, ease-linear）

## 绝对禁止（Don't）

- 禁止使用渐变阴影或柔和模糊
- 禁止使用透明度和玻璃效果
- 禁止使用西式圆角和圆形按钮
- 禁止使用霓虹色或高饱和度现代色彩
- 禁止弹簧式回弹和现代 App 的丝滑动效
- 禁止软阴影与 glassmorphism 破坏木版硬朗质感

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#1a3055]",
    "radius": "rounded-sm",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[2px_2px_0px_#1a3055]",
    "md": "shadow-[4px_4px_0px_#1a3055]",
    "lg": "shadow-[6px_6px_0px_#1a3055]",
    "none": "shadow-none",
    "hover": "hover:shadow-[6px_6px_0px_#1a3055]",
    "focus": "focus:shadow-[2px_2px_0px_#d4553a]",
    "colored": {
      "indigo": "shadow-[4px_4px_0px_#1a3055]",
      "vermilion": "shadow-[4px_4px_0px_#d4553a]",
      "gold": "shadow-[4px_4px_0px_#c9a227]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-in-out",
    "active": "active:translate-y-0.5",
    "hoverTranslate": "hover:-translate-y-0.5"
  },
  "typography": {
    "heading": "font-bold tracking-wider",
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
      "primary": "bg-[#f5f0e1]",
      "secondary": "bg-[#1a3055]",
      "accent": [
        "bg-[#d4553a]",
        "bg-[#c9a227]",
        "bg-[#2a5a8c]"
      ]
    },
    "text": {
      "primary": "text-[#1a3055]",
      "secondary": "text-[#d4553a]",
      "muted": "text-[#1a3055]/60"
    },
    "button": {
      "primary": "bg-[#d4553a] text-[#f5f0e1] border-2 border-[#1a3055]",
      "secondary": "bg-[#1a3055] text-[#f5f0e1] border-2 border-[#c9a227]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-full",
      "rounded-2xl",
      "rounded-xl",
      "rounded-lg",
      "bg-gradient-to-r",
      "bg-gradient-to-br",
      "backdrop-blur",
      "backdrop-blur-sm",
      "backdrop-blur-md",
      "shadow-[0_0_16px_rgba",
      "shadow-[0_0_20px_rgba",
      "text-[#ff00ff]",
      "text-[#00ffff]"
    ],
    "patterns": [
      "^rounded-(?:full|2xl|xl|lg)",
      "^bg-gradient",
      "^backdrop-blur",
      "^shadow-\\[0_0_\\d+px_rgba"
    ],
    "reasons": {
      "rounded-full": "Ukiyo-e uses sharp edges (rounded-sm) to emulate woodblock print",
      "bg-gradient-to-r": "Ukiyo-e uses flat solid colors, not gradients",
      "backdrop-blur": "Ukiyo-e uses flat opaque surfaces, not transparency effects",
      "shadow-[0_0_16px_rgba": "Ukiyo-e uses hard-edge block shadows, not soft glow"
    }
  },
  "required": {
    "button": [
      "rounded-sm",
      "border-2",
      "font-bold",
      "tracking-wider",
      "transition-all",
      "duration-300",
      "ease-in-out"
    ],
    "card": [
      "rounded-sm",
      "bg-[#f5f0e1]",
      "border-2",
      "border-[#1a3055]",
      "shadow-[4px_4px_0px_#1a3055]"
    ],
    "input": [
      "rounded-sm",
      "border-2",
      "border-[#1a3055]/60",
      "bg-[#f5f0e1]",
      "text-[#1a3055]",
      "focus:border-[#d4553a]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Ukiyo-e Digital 全局样式 */

:root {
  --ue-indigo: #1a3055;
  --ue-vermilion: #d4553a;
  --ue-gold: #c9a227;
  --ue-rice: #f5f0e1;
}

/* 硬边阴影 */
.ue-shadow {
  box-shadow: 4px 4px 0px var(--ue-indigo);
}

/* 波浪纹装饰 */
.ue-wave-bg {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 50' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0,25 Q50,0 100,25 T200,25' fill='none' stroke='%231a3055' stroke-width='1' opacity='0.1'/%3E%3C/svg%3E");
  background-size: 200px 50px;
  background-repeat: repeat;
}

/* 和纸质感 */
.ue-washi {
  background-color: var(--ue-rice);
  background-image: radial-gradient(
    circle at 50% 50%,
    rgba(26, 48, 85, 0.02) 0%,
    transparent 80%
  );
}

/* 朱印效果 */
.ue-stamp {
  border: 2px solid var(--ue-vermilion);
  padding: 4px 8px;
  color: var(--ue-vermilion);
  font-weight: bold;
}
@keyframes ukiyo-e-digital-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes ukiyo-e-digital-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.ukiyo-e-digital-card {
  position: relative;
  overflow: hidden;
}

.ukiyo-e-digital-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(26, 48, 85, 0.05), transparent);
  pointer-events: none;
}

.ukiyo-e-digital-card:hover::before {
  opacity: 1;
}

.ukiyo-e-digital-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(26, 48, 85, 0.08);
}

.ukiyo-e-digital-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.ukiyo-e-digital-animate-in {
  animation: ukiyo-e-digital-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 46,
  "contrast": {
    "score": 28,
    "ratio": 4.12,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#1a3055",
        "bg": "#f5f0e1",
        "ratio": 11.54,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#d4553a",
        "bg": "#f5f0e1",
        "ratio": 3.57,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#1a3055",
        "bg": "#f5f0e1",
        "ratio": 11.54,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#1a3055",
        "bg": "#1a3055",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#d4553a",
        "bg": "#1a3055",
        "ratio": 3.23,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#f5f0e1",
        "bg": "#d4553a",
        "ratio": 3.57,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#1a3055",
        "bg": "#d4553a",
        "ratio": 3.23,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#d4553a",
        "bg": "#d4553a",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#1a3055",
        "bg": "#c9a227",
        "ratio": 5.43,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#d4553a",
        "bg": "#c9a227",
        "ratio": 1.68,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#1a3055",
        "bg": "#2a5a8c",
        "ratio": 1.84,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#d4553a",
        "bg": "#2a5a8c",
        "ratio": 1.76,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-bold tracking-wider",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
