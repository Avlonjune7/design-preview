# Risograph（Risograph 印刷风）

- **Slug**: `risograph`
- **类型**: visual · **分类**: expressive
- **关键词**: Risograph、孔版印刷、专色、叠印、半色调、网点
- **在线 Demo**: https://www.stylekit.top/zh/styles/risograph

## 定位与设计哲学

Risograph 印刷机的独特美学，2-3色套印效果、半调网点、套印错位和有限色彩，呈现独特的印刷质感和手工批量感。

> The distinctive aesthetics of Risograph printing -- 2-3 color overprint effects, halftone dots, registration misalignment, and limited palette, presenting a unique print texture and handmade batch feel.

Risograph 是一种源于日本的快速印刷技术，因其独特的视觉效果而被艺术家和设计师广泛采用。

核心理念：
- 有限色彩：通常只使用2-3种墨色叠加
- 套印错位：颜色层之间故意的微妙偏移
- 半调网点：可见的网点纹理和颗粒感
- 印刷美学：拥抱印刷的不完美和独特性

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一位专精于 Risograph 印刷风格的前端开发专家。生成的所有代码都必须严格遵守以下约束。

## 绝对禁止

- 禁止使用复杂的渐变效果
- 禁止使用太多颜色（最多3-4种）
- 禁止使用写实阴影或光照效果
- 禁止使用圆滑的圆角设计
- 禁止使用单方向阴影（Riso 总是两个墨版，阴影必须双向）
- 禁止使用 `ease-in-out` 或 `ease`（印刷机是机械的，必须 `ease-linear`）
- 禁止在阴影中使用 blur（所有偏移必须是零模糊的硬边）
- 禁止用 opacity 过渡实现 hover 颜色变化（必须是印刷机瞬间切换）

## 必须遵守

- 限制使用2-3种主色调
- 添加套印错位效果（offset shadow）
- 使用粗体等宽或无衬线字体
- 保持扁平色块无渐变
- 添加颗粒/网点纹理感
- 使用米白/奶白色纸张背景
- Misregistration Offset: hover must use dual-direction shadows simulating two Riso ink plates out of register: `hover:shadow-[6px_6px_0_#2563eb,-4px_-4px_0_#ff8a00]` — one shadow goes bottom-right (blue plate), the other top-left (orange plate)
- Instant Print: all transitions use `duration-100 ease-linear` — mechanical printing press speed, not organic motion
- Overprint Illusion: active state switches background to the secondary ink color `active:bg-[#2563eb]`, simulating two Riso ink layers fully overlapping at the press point
- Registration Shift: green corner element uses `translate-x-2 -translate-y-2` at rest and `group-hover:translate-x-0 group-hover:translate-y-0` on hover — the registration mark locks into place as the press completes its cycle

## 配色方案

主色：
- 荧光粉：#ff6b9d
- 蓝色：#2563eb
- 荧光橙：#ff8a00
- 绿色：#22c55e
- 纸白：#fffbf0

## 特殊元素

- 套印错位效果
- 颗粒/噪点纹理叠加
- 半调网点图案
- 用套印规线作为装饰

## 动效与交互规则

- 套印错位：hover 时必须使用双向阴影，模拟两块油墨版套印错位：`hover:shadow-[6px_6px_0_#2563eb,-4px_-4px_0_#ff8a00]`。一个阴影偏向右下（蓝色版），另一个偏向左上（橙色版）。单方向阴影会破坏印刷错觉。
- 瞬时印刷：所有过渡都使用 `duration-100 ease-linear`——机械印刷机的速度感。禁止使用 `ease-in-out` 等有机曲线缓动。
- 套印错觉：active 状态下背景切换为第二种油墨色 `active:bg-[#2563eb]`，模拟两层 Riso 油墨在接触点完全重叠的瞬间。
- 定位归位：绿色角标静止时使用 `translate-x-2 -translate-y-2`，hover 时使用 `group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-100 ease-linear`——仿佛印刷机完成一次循环后，套印规线归位对齐。

## 必须遵循（Do）

- 限制使用2-3种主色调
- 添加套印错位效果（offset shadow）
- 使用粗体等宽或无衬线字体
- 保持扁平色块无渐变
- 添加颗粒/网点纹理感
- 使用米白/奶白色纸张背景
- Misregistration Offset: hover must use dual-direction shadows simulating two Riso ink plates out of register: `hover:shadow-[6px_6px_0_#2563eb,-4px_-4px_0_#ff8a00]` — one shadow goes bottom-right (blue plate), the other top-left (orange plate)
- Instant Print: all transitions use `duration-100 ease-linear` — mechanical printing press speed, not organic motion
- Overprint Illusion: active state switches background to the secondary ink color `active:bg-[#2563eb]`, simulating two Riso ink layers fully overlapping at the press point
- Registration Shift: green corner element uses `translate-x-2 -translate-y-2` at rest and `group-hover:translate-x-0 group-hover:translate-y-0` on hover — the registration mark locks into place as the press completes its cycle

## 绝对禁止（Don't）

- 禁止使用复杂的渐变效果
- 禁止使用太多颜色（最多3-4种）
- 禁止使用写实阴影或光照效果
- 禁止使用圆滑的圆角设计
- 禁止使用单方向阴影（Riso 总是两个墨版，阴影必须双向）
- 禁止使用 `ease-in-out` 或 `ease`（印刷机是机械的，必须 `ease-linear`）
- 禁止在阴影中使用 blur（所有偏移必须是零模糊的硬边）
- 禁止用 opacity 过渡实现 hover 颜色变化（必须是印刷机瞬间切换）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#1a1a1a]",
    "radius": "rounded-sm",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[2px_2px_0px_#ff6b9d]",
    "md": "shadow-[3px_3px_0px_#ff6b9d]",
    "lg": "shadow-[4px_4px_0px_#ff6b9d]",
    "none": "shadow-none",
    "hover": "hover:shadow-[6px_6px_0px_#ff6b9d]",
    "focus": "focus:shadow-[2px_2px_0px_#ff6b9d]",
    "colored": {
      "pink": "shadow-[4px_4px_0px_#ff6b9d]",
      "blue": "shadow-[4px_4px_0px_#2563eb]",
      "orange": "shadow-[4px_4px_0px_#ff8a00]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-200 ease-in-out",
    "active": "active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
    "hoverTranslate": "hover:translate-x-[2px] hover:translate-y-[2px]"
  },
  "typography": {
    "heading": "font-mono font-bold uppercase tracking-wider",
    "body": "font-mono",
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
      "primary": "bg-[#fffbf0]",
      "secondary": "bg-[#f5f0e6]",
      "accent": [
        "bg-[#ff6b9d]",
        "bg-[#2563eb]",
        "bg-[#ff8a00]",
        "bg-[#22c55e]"
      ]
    },
    "text": {
      "primary": "text-[#1a1a1a]",
      "secondary": "text-[#2563eb]",
      "muted": "text-[#1a1a1a]/60"
    },
    "button": {
      "primary": "bg-[#ff6b9d] text-white shadow-[3px_3px_0px_#2563eb]",
      "secondary": "bg-[#2563eb] text-white shadow-[3px_3px_0px_#ff6b9d]",
      "danger": "bg-[#ff8a00] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-full",
      "bg-gradient-to-r",
      "bg-gradient-to-b",
      "bg-gradient-to-br",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "backdrop-blur",
      "bg-[#0a0a1a]",
      "bg-black"
    ],
    "patterns": [
      "^rounded-(?:lg|xl|2xl|full)$",
      "^bg-gradient-",
      "^shadow-(?:md|lg|xl)$",
      "^backdrop-blur"
    ],
    "reasons": {
      "rounded-lg": "Risograph uses minimal rounding (rounded-sm only) for a print-like feel",
      "bg-gradient-to-r": "Risograph uses flat solid colors, no gradients",
      "shadow-md": "Risograph uses hard offset shadows, not soft ones",
      "backdrop-blur": "Risograph style is flat and opaque, no blur/glass effects"
    }
  },
  "required": {
    "button": [
      "rounded-sm",
      "font-mono",
      "font-bold",
      "uppercase",
      "transition-all",
      "duration-200",
      "ease-in-out"
    ],
    "card": [
      "rounded-sm",
      "bg-[#fffbf0]",
      "border-2",
      "border-[#1a1a1a]",
      "shadow-[4px_4px_0px_#ff6b9d]"
    ],
    "input": [
      "rounded-sm",
      "border-2",
      "border-[#1a1a1a]",
      "bg-[#fffbf0]",
      "font-mono",
      "focus:outline-none",
      "focus:border-[#2563eb]",
      "focus:shadow-[2px_2px_0px_#ff6b9d]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Risograph Global Styles */

:root {
  --riso-pink: #ff6b9d;
  --riso-blue: #2563eb;
  --riso-orange: #ff8a00;
  --riso-green: #22c55e;
  --riso-paper: #fffbf0;
}

/* Grain texture overlay */
.riso-grain::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.08'/%3E%3C/svg%3E");
  pointer-events: none;
  mix-blend-mode: multiply;
}

/* Overprint offset */
.riso-offset {
  position: relative;
}
.riso-offset::after {
  content: attr(data-text);
  position: absolute;
  top: 2px;
  left: 3px;
  color: var(--riso-blue);
  opacity: 0.6;
  mix-blend-mode: multiply;
}

/* Halftone pattern */
.riso-halftone {
  background-image: radial-gradient(circle, currentColor 1px, transparent 1px);
  background-size: 4px 4px;
}
@keyframes risograph-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes risograph-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.risograph-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(255, 107, 157, 0.08);
}

.risograph-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.risograph-animate-in {
  animation: risograph-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 65,
  "contrast": {
    "score": 58,
    "ratio": 6.68,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#1a1a1a",
        "bg": "#fffbf0",
        "ratio": 16.83,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#2563eb",
        "bg": "#fffbf0",
        "ratio": 5,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#fffbf0",
        "ratio": 16.83,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#f5f0e6",
        "ratio": 15.32,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#2563eb",
        "bg": "#f5f0e6",
        "ratio": 4.55,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#ff6b9d",
        "ratio": 2.68,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#ff6b9d",
        "ratio": 6.5,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#2563eb",
        "bg": "#ff6b9d",
        "ratio": 1.93,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#2563eb",
        "ratio": 3.37,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#2563eb",
        "bg": "#2563eb",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#ff8a00",
        "ratio": 7.37,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#2563eb",
        "bg": "#ff8a00",
        "ratio": 2.19,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#22c55e",
        "ratio": 7.64,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 4"
      },
      {
        "fg": "#2563eb",
        "bg": "#22c55e",
        "ratio": 2.27,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 82,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-mono font-bold uppercase tracking-wider",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
