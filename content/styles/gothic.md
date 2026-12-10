# Gothic（哥特式风）

- **Slug**: `gothic`
- **类型**: visual · **分类**: retro
- **关键词**: 哥特、暗黑、尖拱、华丽、神秘、中世纪
- **在线 Demo**: https://www.stylekit.top/zh/styles/gothic

## 定位与设计哲学

中世纪哥特建筑美学，尖拱、玫瑰窗、手抄本装饰、大教堂氛围。深紫与血红配色，金色装饰线条，充满黑暗而庄严的神秘气息。

> Medieval Gothic architectural aesthetics -- pointed arches, rose windows, manuscript decorations, and cathedral atmosphere. Deep purple and blood red palette with gold ornamental lines, filled with dark and solemn mystery.

Gothic（哥特式）设计灵感源自中世纪晚期的大教堂建筑和手抄本装饰艺术，强调垂直线条、尖拱结构和精致的装饰纹样。

核心理念：
- 大教堂美学：尖拱、飞扶壁和玫瑰窗的结构之美
- 黑暗庄严：深色调营造神秘而肃穆的氛围
- 金色点缀：以金色装饰线条和细节突出奢华感
- 手抄本风格：繁复的装饰边框和花体字

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Gothic 哥特式设计风格的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止使用明亮欢快的配色
- 禁止使用圆润可爱的元素
- 禁止使用现代无衬线字体作为主标题
- 禁止使用过于简约的设计
- 禁止快速抖动、弹性跳动等轻浮动效

## 必须遵守

- 使用深紫、血红、黑色为主色调
- 添加金色装饰线条和边框
- 使用衬线字体传达古典感
- 营造黑暗、神秘的氛围
- 使用尖拱形状和哥特式图案
- 添加精致的装饰纹样
- 交互以缓慢光影增强为主，保持庄严厚重感

## 配色

主色调：
- 深紫: #2d1b4e
- 血红: #8b1a1a
- 纯黑: #0a0a0a
- 金色: #c9a227

## 特殊元素

- 尖拱形状
- 金色装饰线
- 精致边框
- 玫瑰窗图案

## Animation & Interaction Rules

- Cathedral Weight: 禁止轻浮弹跳或快速位移，交互应以光影与色阶的缓慢变化为主。
- Divine Illumination: 金色边框与文字在 hover 时缓慢增强发光，模拟烛火与神圣光晕。
- Stone Mechanism: `:active` 通过深色内阴影增强按压阻尼感，而非常规缩放反馈。
- Eternal Slowness: 动画建议 `duration-500` 到 `duration-700` 搭配 `ease-in-out`，维持庄严厚重气质。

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

- 使用深紫、血红、黑色为主色调
- 添加金色装饰线条和边框
- 使用衬线字体传达古典感
- 营造黑暗、神秘的氛围
- 使用尖拱形状和哥特式图案
- 添加精致的装饰纹样
- 交互以缓慢光影增强为主，保持庄严厚重感

## 绝对禁止（Don't）

- 禁止使用明亮欢快的配色
- 禁止使用圆润可爱的元素
- 禁止使用现代无衬线字体作为主标题
- 禁止使用过于简约的设计
- 禁止快速抖动、弹性跳动等轻浮动效

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#c9a227]/40",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_2px_8px_rgba(10,10,10,0.6)]",
    "md": "shadow-[0_4px_16px_rgba(10,10,10,0.7)]",
    "lg": "shadow-[0_8px_30px_rgba(10,10,10,0.8)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_6px_24px_rgba(201,162,39,0.4)]",
    "focus": "focus:shadow-[0_0_16px_rgba(201,162,39,0.3)]",
    "colored": {
      "gold": "shadow-[0_4px_20px_rgba(201,162,39,0.3)]",
      "blood": "shadow-[0_4px_20px_rgba(139,26,26,0.3)]",
      "purple": "shadow-[0_4px_20px_rgba(45,27,78,0.4)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-in-out",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-[1.02]"
  },
  "typography": {
    "heading": "font-serif tracking-wider uppercase",
    "body": "font-serif",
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
      "primary": "bg-[#0a0a0a]",
      "secondary": "bg-[#2d1b4e]",
      "accent": [
        "bg-[#8b1a1a]",
        "bg-[#c9a227]",
        "bg-[#4a2d6e]"
      ]
    },
    "text": {
      "primary": "text-[#c9a227]",
      "secondary": "text-[#8b1a1a]",
      "muted": "text-[#c9a227]/50"
    },
    "button": {
      "primary": "bg-[#2d1b4e] text-[#c9a227] border-2 border-[#c9a227]/60",
      "secondary": "bg-[#0a0a0a] text-[#8b1a1a] border-2 border-[#8b1a1a]/60",
      "danger": "bg-[#8b1a1a] text-[#c9a227]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-full",
      "rounded-xl",
      "rounded-2xl",
      "rounded-3xl",
      "bg-white",
      "bg-gray-50",
      "bg-gray-100",
      "text-pink-",
      "text-green-",
      "text-blue-",
      "bg-pink-",
      "bg-green-",
      "bg-blue-",
      "shadow-[0_0_"
    ],
    "patterns": [
      "^rounded-(?:full|xl|2xl|3xl)$",
      "^bg-(?:white|gray-|pink-|green-|blue-)",
      "^text-(?:pink-|green-|blue-)"
    ],
    "reasons": {
      "rounded-full": "Gothic uses sharp angular edges, not rounded shapes",
      "bg-white": "Gothic uses dark backgrounds, never bright white",
      "text-pink-": "Gothic uses gold, blood red, and deep purple, not pink"
    }
  },
  "required": {
    "button": [
      "border-2",
      "font-serif",
      "transition-all",
      "duration-300",
      "ease-in-out"
    ],
    "card": [
      "bg-[#0a0a0a]/90",
      "border-2",
      "border-[#c9a227]/40",
      "shadow-[0_4px_20px_rgba(10,10,10,0.8)]"
    ],
    "input": [
      "border-2",
      "border-[#c9a227]/30",
      "bg-[#0a0a0a]/80",
      "text-[#c9a227]",
      "font-serif",
      "focus:border-[#c9a227]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Gothic 全局样式 */

:root {
  --gothic-purple: #2d1b4e;
  --gothic-blood: #8b1a1a;
  --gothic-black: #0a0a0a;
  --gothic-gold: #c9a227;
}

/* 金色发光 */
.gothic-glow {
  text-shadow:
    0 0 10px var(--gothic-gold),
    0 0 20px rgba(201, 162, 39, 0.3);
}

/* 尖拱装饰 */
.gothic-arch {
  clip-path: polygon(0 100%, 0 20%, 50% 0, 100% 20%, 100% 100%);
}

/* 装饰边框 */
.gothic-border {
  border: 2px solid rgba(201, 162, 39, 0.4);
  box-shadow: inset 0 0 20px rgba(10, 10, 10, 0.8);
}

/* 玫瑰窗装饰 */
.gothic-rose-window {
  background: radial-gradient(
    circle,
    var(--gothic-purple) 20%,
    var(--gothic-blood) 40%,
    var(--gothic-black) 60%
  );
}
@keyframes gothic-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes gothic-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.gothic-card {
  position: relative;
  overflow: hidden;
}

.gothic-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(45, 27, 78, 0.05), transparent);
  pointer-events: none;
}

.gothic-card:hover::before {
  opacity: 1;
}

.gothic-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(45, 27, 78, 0.08);
}

.gothic-animate-in {
  animation: gothic-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 50,
  "contrast": {
    "score": 38,
    "ratio": 4.02,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#c9a227",
        "bg": "#0a0a0a",
        "ratio": 8.18,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#8b1a1a",
        "bg": "#0a0a0a",
        "ratio": 2.13,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#c9a227",
        "bg": "#0a0a0a",
        "ratio": 8.18,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#c9a227",
        "bg": "#2d1b4e",
        "ratio": 6.3,
        "aa": true,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#8b1a1a",
        "bg": "#2d1b4e",
        "ratio": 1.64,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#c9a227",
        "bg": "#2d1b4e",
        "ratio": 6.3,
        "aa": true,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#c9a227",
        "bg": "#8b1a1a",
        "ratio": 3.84,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#8b1a1a",
        "bg": "#8b1a1a",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#c9a227",
        "bg": "#c9a227",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#8b1a1a",
        "bg": "#c9a227",
        "ratio": 3.84,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#c9a227",
        "bg": "#4a2d6e",
        "ratio": 4.59,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#8b1a1a",
        "bg": "#4a2d6e",
        "ratio": 1.19,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 77,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif tracking-wider uppercase",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
