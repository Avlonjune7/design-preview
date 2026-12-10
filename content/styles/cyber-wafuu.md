# Cyber Wafuu（赛博和风）

- **Slug**: `cyber-wafuu`
- **类型**: visual · **分类**: expressive
- **关键词**: 赛博和风、数字和风、折纸、日式科技、传统纹样、未来
- **在线 Demo**: https://www.stylekit.top/zh/styles/cyber-wafuu

## 定位与设计哲学

青海波纹样与电路走线融合、鸟居门导航框架、麻叶纹网格、金继ぎ金色修复线、障子屏风格栅面板、传统纹样被科技'侵入'的日式赛博美学。

> A Japanese cyber aesthetic where seigaiha wave patterns merge with circuit traces, torii gate navigation frames, asanoha hemp leaf grids, kintsugi gold repair lines, and shoji screen grid panels -- traditional patterns 'hacked' by technology.

Cyber Wafuu reimagines traditional Japanese visual culture through digital disruption, creating a sophisticated fusion where heritage patterns are "hacked" by technology.

Core principles:
- Seigaiha digital waves: the classic wave pattern overlaid with circuit board traces
- Torii gate navigation: sacred gate structure reborn as navigation frames
- Asanoha grid: hemp leaf geometric grid as layout scaffolding
- Kintsugi gold repair: golden crack lines as decorative borders and accents
- Shoji screen panels: traditional sliding door grids as card frame systems
- Cherry blossom + neon: organic sakura forms outlined in electric light
- Pattern collision: traditional repeating patterns visibly intersecting with digital traces

## 官方设计系统完整规范（aiRules）

你是一位专精于 Cyber Wafuu（赛博和风）风格的前端开发专家。所有生成的代码都必须严格遵守以下规范：

## 绝对禁止

- No soft pastel colors
- No organic irregular rounded shapes
- No Western serif fonts
- No rounded-full borders
- No light backgrounds (bg-white, bg-gray-50)
- No bouncy spring motion or large scale transforms
- No slow dreamy transitions beyond 320ms on interactive controls

## 必须遵守

- Use dark indigo backgrounds (bg-[#080814])
- Add seigaiha wave pattern backgrounds with CSS repeating-radial-gradient
- Use shoji screen grid as card frame structure
- Apply kintsugi gold crack line borders and accents
- Use torii gate shape for navigation framing
- Add circuit trace connecting lines between elements
- Layer traditional patterns with digital overlay effects
- Use restrained interaction motion: subtle hover lift (1-2px) with circuit-glow amplification
- Trigger directional circuit sweeps or shoji-line brightening on hover/focus for ritual feedback

## 必须遵循

- 深靛蓝背景：bg-[#080814] 或 bg-[#1e3a5f]
- 用青海波纹样作为背景纹理（repeating-radial-gradient）
- 卡片使用障子屏格栅结构
- 用金继ぎ金色裂纹线作为边框点缀
- 用鸟居造型作为导航外框
- 元素之间用电路走线连接
- 电光蓝强调色：#38bdf8，配发光效果
- 朱红 #c41e3a 与金色 #c9a227 用于传统点缀

## 动效与交互规则

- 动效要有仪式感、克制而精准，不能跳脱：过渡时长保持在 200-320ms，配 ease-out
- Hover 时使用轻微上浮（1-2px）、电路发光扩散和障子线条提亮
- Active 状态应轻柔压缩（下压 1px 或缩放到 0.98-0.99），同时收紧发光
- 优先使用由 hover 或 focus 触发的方向性扫光（电路走线 / 波纹微光），触发后即停止
- 避免在核心控件上使用无限装饰性循环、弹性回弹或过大的变换，以免打破这份沉静自持

## 配色方案

主色：
- 靛蓝：#1e3a5f
- 深色背景：#080814
- 朱红：#c41e3a
- 金箔：#c9a227
- 电光蓝：#38bdf8

## 独特元素

- 青海波纹样（CSS repeating-radial-gradient）
- 金继ぎ金色裂纹线点缀（渐变边框装饰）
- 障子屏格栅卡片边框（CSS 网格叠加）
- 鸟居导航外框
- 麻叶纹背景图案

## 必须遵循（Do）

- Use dark indigo backgrounds (bg-[#080814])
- Add seigaiha wave pattern backgrounds with CSS repeating-radial-gradient
- Use shoji screen grid as card frame structure
- Apply kintsugi gold crack line borders and accents
- Use torii gate shape for navigation framing
- Add circuit trace connecting lines between elements
- Layer traditional patterns with digital overlay effects
- Use restrained interaction motion: subtle hover lift (1-2px) with circuit-glow amplification
- Trigger directional circuit sweeps or shoji-line brightening on hover/focus for ritual feedback

## 绝对禁止（Don't）

- No soft pastel colors
- No organic irregular rounded shapes
- No Western serif fonts
- No rounded-full borders
- No light backgrounds (bg-white, bg-gray-50)
- No bouncy spring motion or large scale transforms
- No slow dreamy transitions beyond 320ms on interactive controls

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#1e3a5f]/30",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_0_8px_rgba(56,189,248,0.2)]",
    "md": "shadow-[0_0_15px_rgba(56,189,248,0.3)]",
    "lg": "shadow-[0_0_20px_rgba(56,189,248,0.4)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_0_20px_rgba(56,189,248,0.4)]",
    "focus": "focus:shadow-[0_0_12px_rgba(56,189,248,0.3)]",
    "colored": {
      "blue": "shadow-[0_0_15px_rgba(56,189,248,0.3)]",
      "vermillion": "shadow-[0_0_15px_rgba(196,30,58,0.3)]",
      "gold": "shadow-[0_0_15px_rgba(201,162,39,0.3)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-in-out",
    "active": "active:scale-95",
    "hoverTranslate": "hover:-translate-y-1"
  },
  "typography": {
    "heading": "font-sans font-bold tracking-wider",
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
    "section": "py-14 md:py-24 lg:py-32",
    "container": "px-6 md:px-10 lg:px-16",
    "card": "p-5 md:p-8",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-5 md:gap-8",
      "lg": "gap-8 md:gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#080814]",
      "secondary": "bg-[#1e3a5f]",
      "accent": [
        "bg-[#c41e3a]",
        "bg-[#c9a227]",
        "bg-[#38bdf8]"
      ]
    },
    "text": {
      "primary": "text-[#e2e8f0]",
      "secondary": "text-[#38bdf8]",
      "muted": "text-[#e2e8f0]/35"
    },
    "button": {
      "primary": "bg-[#1e3a5f] text-[#e2e8f0] shadow-[0_0_12px_rgba(30,58,95,0.4)]",
      "secondary": "bg-[#080814] text-[#38bdf8] border-[#38bdf8]/40 shadow-[0_0_10px_rgba(56,189,248,0.2)]",
      "danger": "bg-[#c41e3a] text-white shadow-[0_0_12px_rgba(196,30,58,0.4)]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-full",
      "rounded-2xl",
      "rounded-xl",
      "rounded-lg",
      "bg-white",
      "bg-gray-50",
      "bg-gray-100",
      "font-serif",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "bg-pink-100",
      "bg-pink-50",
      "bg-rose-50"
    ],
    "patterns": [
      "^rounded-(?:full|2xl|xl|lg)$",
      "^bg-(?:white|gray-(?:50|100))$",
      "^bg-(?:pink|rose)-(?:50|100|200)$",
      "^font-serif$",
      "^shadow-(?:md|lg|xl)$"
    ],
    "reasons": {
      "rounded-full": "Cyber Wafuu uses sharp shoji-grid geometry, no rounded shapes",
      "bg-white": "Cyber Wafuu requires dark indigo backgrounds",
      "font-serif": "Cyber Wafuu uses clean geometric sans-serif fonts",
      "shadow-md": "Use seigaiha-pattern glow shadows instead of soft shadows"
    }
  },
  "required": {
    "button": [
      "font-sans",
      "font-semibold",
      "tracking-wider",
      "border",
      "border-[#1e3a5f]/60",
      "transition-all",
      "duration-300",
      "ease-in-out"
    ],
    "card": [
      "bg-[#080814]",
      "border",
      "border-[#1e3a5f]/30",
      "transition-all",
      "duration-300",
      "ease-in-out"
    ],
    "input": [
      "bg-[#080814]",
      "border",
      "border-[#1e3a5f]/30",
      "text-[#e2e8f0]",
      "font-sans",
      "focus:outline-none",
      "focus:border-[#38bdf8]/60",
      "focus:shadow-[0_0_12px_rgba(56,189,248,0.3)]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Cyber Wafuu Global Styles */

:root {
  --cw-indigo: #1e3a5f;
  --cw-dark: #080814;
  --cw-vermillion: #c41e3a;
  --cw-gold: #c9a227;
  --cw-blue: #38bdf8;
}

/* Seigaiha wave pattern (digital version) */
.cw-seigaiha {
  background-image:
    radial-gradient(circle at 50% 100%, transparent 60%, rgba(56, 189, 248, 0.04) 60%, rgba(56, 189, 248, 0.04) 62%, transparent 62%),
    radial-gradient(circle at 0% 100%, transparent 60%, rgba(56, 189, 248, 0.04) 60%, rgba(56, 189, 248, 0.04) 62%, transparent 62%);
  background-size: 60px 30px;
}

/* Kintsugi gold crack line */
.cw-kintsugi {
  position: relative;
}
.cw-kintsugi::after {
  content: "";
  position: absolute;
  top: 4px;
  left: 8px;
  right: 8px;
  height: 1px;
  background: linear-gradient(90deg,
    transparent 0%,
    var(--cw-gold) 15%,
    transparent 30%,
    var(--cw-gold) 50%,
    transparent 65%,
    var(--cw-gold) 80%,
    transparent 100%
  );
  opacity: 0.3;
  box-shadow: 0 0 6px rgba(201, 162, 39, 0.3);
}

/* Shoji screen grid */
.cw-shoji-grid {
  position: relative;
}
.cw-shoji-grid::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    linear-gradient(to right, rgba(30, 58, 95, 0.12) 1px, transparent 1px),
    linear-gradient(to bottom, rgba(30, 58, 95, 0.12) 1px, transparent 1px);
  background-size: 33.33% 50%;
  pointer-events: none;
}

/* Circuit trace decoration */
.cw-circuit::after {
  content: "";
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 1px;
  background: linear-gradient(90deg,
    transparent 0%,
    var(--cw-blue) 15%,
    transparent 35%,
    var(--cw-blue) 55%,
    transparent 75%,
    var(--cw-blue) 90%,
    transparent 100%
  );
  opacity: 0.2;
}

/* Asanoha hemp leaf pattern overlay */
.cw-asanoha {
  background-image:
    linear-gradient(30deg, rgba(30, 58, 95, 0.06) 12%, transparent 12.5%, transparent 87%, rgba(30, 58, 95, 0.06) 87.5%),
    linear-gradient(150deg, rgba(30, 58, 95, 0.06) 12%, transparent 12.5%, transparent 87%, rgba(30, 58, 95, 0.06) 87.5%),
    linear-gradient(30deg, rgba(30, 58, 95, 0.06) 12%, transparent 12.5%, transparent 87%, rgba(30, 58, 95, 0.06) 87.5%),
    linear-gradient(150deg, rgba(30, 58, 95, 0.06) 12%, transparent 12.5%, transparent 87%, rgba(30, 58, 95, 0.06) 87.5%);
  background-size: 40px 70px;
  background-position: 0 0, 0 0, 20px 35px, 20px 35px;
}

/* Gold foil shimmer */
.cw-gold-foil {
  background: linear-gradient(
    135deg,
    rgba(201, 162, 39, 0.08) 0%,
    rgba(201, 162, 39, 0.03) 50%,
    rgba(201, 162, 39, 0.12) 100%
  );
}

.cyber-wafuu-filter { filter: brightness(1.05) contrast(1.02); }

.cyber-wafuu-hover-lift { transition: transform 0.3s ease; }

.cyber-wafuu-hover-lift:hover { transform: translateY(-2px); }

.cyber-wafuu-focus { outline: 2px solid var(--cyber-wafuu-primary, currentColor); outline-offset: 2px; }
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 69,
  "contrast": {
    "score": 60,
    "ratio": 6.57,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#e2e8f0",
        "bg": "#080814",
        "ratio": 16.14,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#38bdf8",
        "bg": "#080814",
        "ratio": 9.29,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#e2e8f0",
        "bg": "#080814",
        "ratio": 16.14,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#e2e8f0",
        "bg": "#1e3a5f",
        "ratio": 9.33,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#38bdf8",
        "bg": "#1e3a5f",
        "ratio": 5.37,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#e2e8f0",
        "bg": "#1e3a5f",
        "ratio": 9.33,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#e2e8f0",
        "bg": "#c41e3a",
        "ratio": 4.74,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#38bdf8",
        "bg": "#c41e3a",
        "ratio": 2.73,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#e2e8f0",
        "bg": "#c9a227",
        "ratio": 1.96,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#38bdf8",
        "bg": "#c9a227",
        "ratio": 1.13,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#e2e8f0",
        "bg": "#38bdf8",
        "ratio": 1.74,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#38bdf8",
        "bg": "#38bdf8",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 90,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-sans font-bold tracking-wider",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
