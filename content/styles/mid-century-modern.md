# Mid-Century Modern（中世纪现代）

- **Slug**: `mid-century-modern`
- **类型**: visual · **分类**: retro
- **关键词**: 中世纪、原子时代、有机曲线、星芒、复古现代
- **在线 Demo**: https://www.stylekit.top/zh/styles/mid-century-modern

## 定位与设计哲学

50年代原子时代设计美学，几何图案、有机曲线、饱和色彩。Eames椅、原子钟、星芒图案为灵感。

> 1950s Atomic Age design aesthetics with geometric patterns, organic curves, and saturated colors. Inspired by Eames chairs, atomic clocks, and starburst motifs.

Mid-Century Modern（中世纪现代主义）是20世纪40-60年代盛行的设计运动，诞生于战后乐观主义与太空时代的交汇点。它追求形式与功能的完美统一，相信好的设计应该服务于日常生活。

核心美学源自"有机现代主义"理念：几何形态与自然曲线的融合。椭圆、肾形、星芒、原子模型等图案反复出现，体现了那个时代对科学进步与自然和谐的双重信仰。

配色上偏爱饱和但不刺眼的暖色调——焦橙、芥末黄、橄榄绿、孔雀蓝——搭配奶油白和深炭灰的中性底色。这些颜色从自然界与现代材料中提取，既温暖又克制。

排版注重清晰与可读性，偏好无衬线字体，字重适中，间距宽松。标题往往采用大写加宽字距，正文则保持舒适的行高。

在界面设计中，Mid-Century Modern 强调留白、网格对齐与视觉层次。卡片和容器使用微妙的圆角（而非尖锐直角），阴影柔和克制，整体传达一种既复古又永不过时的优雅感。

## 官方设计系统完整规范（aiRules）

你是一个 Mid-Century Modern 设计风格的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止使用荧光色或霓虹色 bg-pink-500 text-cyan-400
- 禁止使用衬线字体 font-serif 或手写字体
- 禁止使用渐变背景 bg-gradient-to-r 破坏平面色块感
- 禁止密集排列内容，缺乏留白
- 禁止使用纯黑背景 bg-black

## 必须遵守

- 使用饱和暖色调 bg-[#e8572a] text-[#2a6e5e] 搭配奶油底 bg-[#f5f0e1]
- 使用中等圆角 rounded-lg rounded-xl 模拟有机曲线
- 使用宽松字距 tracking-wide tracking-wider 营造复古排版感
- 添加微妙柔和的阴影 shadow-md shadow-lg 增加层次
- 使用无衬线字体 font-sans 保持现代清晰感
- 保持充足留白 p-8 p-12 gap-8 让设计呼吸
- 使用 border-2 搭配风格色 border-[#e8572a] 强调几何结构
- 利用 grid 和 flexbox 实现对称均衡的布局

## 配色

主色调：
- 焦橙: #e8572a
- 奶油白: #f5f0e1
- 孔雀蓝: #2a6e5e
- 金色: #c4a35a
- 炭灰: #3d3d3d

## 装饰元素

- 星芒图案
- 有机曲线形状
- 肾形和椭圆容器
- 色块分隔线
- 几何装饰图形

## Animation & Interaction Rules

- Analog Switch: 交互应模拟复古机械按键，active 以硬位移 + 阴影消失表达阻尼反馈。
- Brass Shimmer: 黄铜装饰（如星芒）在 hover 轻微旋转并加深色泽，营造金属反光。
- Retro Elevation: 卡片 hover 通过硬边阴影加长与轻微反向位移强化版画式层级。
- Warm Dimming: 奶油底色在交互时仅做轻微变暗，避免高对比闪烁或现代霓虹感。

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

- 使用饱和暖色调 bg-[#e8572a] text-[#2a6e5e] 搭配奶油底 bg-[#f5f0e1]
- 使用中等圆角 rounded-lg rounded-xl 模拟有机曲线
- 使用宽松字距 tracking-wide tracking-wider 营造复古排版感
- 添加微妙柔和的阴影 shadow-md shadow-lg 增加层次
- 使用无衬线字体 font-sans 保持现代清晰感
- 保持充足留白 p-8 p-12 gap-8 让设计呼吸
- 使用 border-2 搭配风格色 border-[#e8572a] 强调几何结构
- 利用 grid 和 flexbox 实现对称均衡的布局

## 绝对禁止（Don't）

- 禁止使用荧光色或霓虹色 bg-pink-500 text-cyan-400
- 禁止使用衬线字体 font-serif 或手写字体
- 禁止使用渐变背景 bg-gradient-to-r 破坏平面色块感
- 禁止密集排列内容，缺乏留白
- 禁止使用纯黑背景 bg-black

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#3d3d3d]",
    "radius": "rounded-lg",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[2px_2px_0_#3d3d3d]",
    "md": "shadow-[4px_4px_0_#3d3d3d]",
    "lg": "shadow-[6px_6px_0_#3d3d3d]",
    "none": "shadow-none",
    "hover": "hover:shadow-[6px_6px_0_#3d3d3d]",
    "focus": "focus:shadow-[0_0_0_3px_rgba(232,87,42,0.15)]",
    "colored": {
      "orange": "shadow-[4px_4px_0_#e8572a]",
      "teal": "shadow-[4px_4px_0_#2a6e5e]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-200 ease-in-out",
    "active": "active:translate-y-[2px]",
    "hoverOpacity": "hover:opacity-90"
  },
  "typography": {
    "heading": "font-sans font-bold tracking-wide uppercase",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-5xl md:text-7xl lg:text-8xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-16 md:py-24 lg:py-32",
    "container": "px-6 md:px-12 lg:px-20",
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-5 md:gap-8",
      "lg": "gap-8 md:gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#f5f0e1]",
      "secondary": "bg-white",
      "accent": [
        "bg-[#e8572a]",
        "bg-[#2a6e5e]",
        "bg-[#c4a35a]"
      ]
    },
    "text": {
      "primary": "text-[#3d3d3d]",
      "secondary": "text-[#3d3d3d]/70",
      "muted": "text-[#3d3d3d]/40"
    },
    "button": {
      "primary": "bg-[#e8572a] text-[#f5f0e1]",
      "secondary": "bg-transparent text-[#3d3d3d] border-2 border-[#3d3d3d]",
      "danger": "bg-[#cc3300] text-[#f5f0e1]"
    }
  },
  "forbidden": {
    "classes": [
      "font-serif",
      "rounded-none",
      "rounded-full",
      "shadow-2xl",
      "bg-gradient-to-r",
      "bg-gradient-to-l",
      "bg-gradient-to-b",
      "bg-gradient-to-t",
      "bg-black",
      "bg-[#ff71ce]",
      "bg-[#01cdfe]",
      "bg-[#00ff00]",
      "text-[#ff71ce]",
      "text-[#01cdfe]"
    ],
    "patterns": [
      "^font-serif$",
      "^rounded-(?:none|full)$",
      "^shadow-2xl$",
      "^bg-gradient-",
      "^bg-(?:pink|cyan|lime)-",
      "^text-(?:pink|cyan|lime)-"
    ],
    "reasons": {
      "font-serif": "Mid-Century Modern uses clean sans-serif typography (font-sans)",
      "rounded-none": "MCM uses organic curves with medium rounding (rounded-lg, rounded-xl)",
      "rounded-full": "MCM uses moderate rounding, not pill shapes",
      "bg-gradient-to-r": "MCM uses flat solid color blocks, not gradients",
      "bg-black": "MCM uses warm cream and charcoal, never pure black"
    }
  },
  "required": {
    "button": [
      "rounded-sm",
      "font-sans",
      "font-semibold",
      "uppercase",
      "tracking-wide",
      "transition-all",
      "duration-200"
    ],
    "card": [
      "rounded-sm",
      "bg-[#f5f0e1]"
    ],
    "input": [
      "rounded-lg",
      "bg-[#f5f0e1]",
      "text-[#1a1a1a]",
      "focus:outline-none",
      "focus:border-b-[#e8572a]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Mid-Century Modern 全局样式 */

:root {
  --mcm-orange: #e8572a;
  --mcm-cream: #f5f0e1;
  --mcm-teal: #2a6e5e;
  --mcm-gold: #c4a35a;
  --mcm-charcoal: #3d3d3d;
}

/* 有机形状 */
.mcm-organic {
  border-radius: 40% 60% 60% 40% / 60% 40% 60% 40%;
}

/* 星芒装饰 */
.mcm-starburst {
  background-image: conic-gradient(
    from 0deg,
    transparent 0deg 30deg,
    rgba(196, 163, 90, 0.08) 30deg 33deg,
    transparent 33deg 60deg
  );
}

/* 复古分隔线 */
.mcm-divider {
  height: 3px;
  background: var(--mcm-orange);
  border-radius: 999px;
  max-width: 80px;
}

/* 卡片悬浮效果 */
.mcm-card-hover {
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.mcm-card-hover:hover {
  transform: translateY(-4px);
  box-shadow: 6px 6px 0 var(--mcm-charcoal);
}

/* 肾形容器 */
.mcm-kidney {
  border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
}
@keyframes mid-century-modern-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes mid-century-modern-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.mid-century-modern-card {
  position: relative;
  overflow: hidden;
}

.mid-century-modern-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(232, 87, 42, 0.05), transparent);
  pointer-events: none;
}

.mid-century-modern-card:hover::before {
  opacity: 1;
}

.mid-century-modern-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(232, 87, 42, 0.08);
}

.mid-century-modern-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.mid-century-modern-animate-in {
  animation: mid-century-modern-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 68,
  "contrast": {
    "score": 58,
    "ratio": 6.01,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#3d3d3d",
        "bg": "#f5f0e1",
        "ratio": 9.53,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#3d3d3d",
        "bg": "#f5f0e1",
        "ratio": 9.53,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#3d3d3d",
        "bg": "#f5f0e1",
        "ratio": 9.53,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#3d3d3d",
        "bg": "#ffffff",
        "ratio": 10.86,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#3d3d3d",
        "bg": "#ffffff",
        "ratio": 10.86,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#f5f0e1",
        "bg": "#e8572a",
        "ratio": 3.16,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#3d3d3d",
        "bg": "#e8572a",
        "ratio": 3.01,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#3d3d3d",
        "bg": "#e8572a",
        "ratio": 3.01,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#3d3d3d",
        "bg": "#2a6e5e",
        "ratio": 1.81,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#3d3d3d",
        "bg": "#2a6e5e",
        "ratio": 1.81,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#3d3d3d",
        "bg": "#c4a35a",
        "ratio": 4.52,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#3d3d3d",
        "bg": "#c4a35a",
        "ratio": 4.52,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 90,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-sans font-bold tracking-wide uppercase",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
