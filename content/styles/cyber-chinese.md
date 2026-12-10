# Cyber Chinese（赛博中华风）

- **Slug**: `cyber-chinese`
- **类型**: visual · **分类**: expressive
- **关键词**: 赛博中华、霓虹灯笼、数字山水、东方未来、国潮、科技国风
- **在线 Demo**: https://www.stylekit.top/zh/styles/cyber-chinese

## 定位与设计哲学

传统中华美学与赛博朋克科幻的碰撞融合，朱红金黄搭配霓虹蓝紫，龙凤印章与霓虹灯笼交织的未来东方幻想。

> A collision and fusion of traditional Chinese aesthetics with cyberpunk sci-fi -- vermilion and gold paired with neon blue-purple, dragon-phoenix seals intertwined with neon lanterns in a futuristic Eastern fantasy.

Cyber Chinese（赛博中华）是传统中国美学与赛博朋克科幻风格的融合，在暗色基底上用霓虹光效重新演绎东方经典元素。

核心理念：
- 古今碰撞：传统朱红金黄与霓虹蓝紫并存
- 东方未来：龙凤图腾、印章纹样被赛博化重构
- 霓虹灯笼：传统灯笼造型发出赛博光芒
- 锐利线条：直角硬朗造型体现科技感

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Cyber Chinese 设计风格的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止使用明亮白色背景
- 禁止使用柔和圆润的造型
- 禁止省略霓虹发光效果
- 禁止使用过于西式的装饰元素
- 禁止使用弹簧回弹、俏皮抖动或大幅缩放动画
- 禁止控制类组件使用超过 400ms 的缓慢过渡

## 必须遵守

- 使用朱红 #d4553a 和金黄 #c9a227 为主色调
- 搭配霓虹蓝 #00d4ff 和霓虹紫 #a020f0
- 使用直角无圆角的锐利造型
- 添加霓虹发光效果
- 融入中国传统纹样元素（如印章、云纹）
- 深色背景为主基调
- 交互动效保持仪式感：hover 提亮金边与霓虹，active 下压 1-2px
- 可在 hover/focus 使用短时扫描光带或云纹流光，强化东方赛博反馈

## Animation & Interaction Rules

- 交互节奏应短促克制：控制在 180-300ms，优先使用 transform、box-shadow、border-color 的组合过渡
- Hover 重点是“霓虹升温”：边框与发光增强，允许 1-2px 轻微上浮，不做大幅位移
- Active 必须体现“按印”反馈：下压 1-3px 或轻微缩放到 0.98，并同步收紧光晕
- 扫描光带/云纹流光应为触发式短动画（hover/focus），避免无限循环造成噪音
- 禁止弹簧回弹、可爱抖动、慢速淡入淡出等与硬朗赛博调性冲突的交互

## 配色

主色调：
- 朱红: #d4553a
- 金黄: #c9a227
- 深黑: #0a0a0a
- 霓虹蓝: #00d4ff
- 霓虹紫: #a020f0

## 特殊元素

- 印章纹样
- 龙凤图腾
- 云纹装饰
- 灯笼造型
- 赛博网格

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

- 使用朱红 #d4553a 和金黄 #c9a227 为主色调
- 搭配霓虹蓝 #00d4ff 和霓虹紫 #a020f0
- 使用直角无圆角的锐利造型
- 添加霓虹发光效果
- 融入中国传统纹样元素（如印章、云纹）
- 深色背景为主基调
- 交互动效保持仪式感：hover 提亮金边与霓虹，active 下压 1-2px
- 可在 hover/focus 使用短时扫描光带或云纹流光，强化东方赛博反馈

## 绝对禁止（Don't）

- 禁止使用明亮白色背景
- 禁止使用柔和圆润的造型
- 禁止省略霓虹发光效果
- 禁止使用过于西式的装饰元素
- 禁止使用弹簧回弹、俏皮抖动或大幅缩放动画
- 禁止控制类组件使用超过 400ms 的缓慢过渡

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#d4553a]/40",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_0_8px_rgba(212,85,58,0.3)] md:shadow-[0_0_12px_rgba(212,85,58,0.3)]",
    "md": "shadow-[0_0_16px_rgba(212,85,58,0.4)] md:shadow-[0_0_20px_rgba(212,85,58,0.4)]",
    "lg": "shadow-[0_0_24px_rgba(212,85,58,0.5)] md:shadow-[0_0_36px_rgba(212,85,58,0.5)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_0_24px_rgba(201,162,39,0.6)]",
    "focus": "focus:shadow-[0_0_16px_rgba(0,212,255,0.5)]",
    "colored": {
      "vermilion": "shadow-[0_0_20px_rgba(212,85,58,0.5)]",
      "gold": "shadow-[0_0_20px_rgba(201,162,39,0.5)]",
      "neonBlue": "shadow-[0_0_20px_rgba(0,212,255,0.5)]",
      "neonPurple": "shadow-[0_0_20px_rgba(160,32,240,0.5)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-in-out",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-105"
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
      "primary": "bg-[#0a0a0a]",
      "secondary": "bg-[#0a0a0a]/90",
      "accent": [
        "bg-[#d4553a]",
        "bg-[#c9a227]",
        "bg-[#00d4ff]",
        "bg-[#a020f0]"
      ]
    },
    "text": {
      "primary": "text-[#c9a227]",
      "secondary": "text-[#00d4ff]",
      "muted": "text-[#d4553a]/70"
    },
    "button": {
      "primary": "bg-[#d4553a] text-white border border-[#c9a227]",
      "secondary": "bg-[#0a0a0a] text-[#00d4ff] border border-[#00d4ff]/50",
      "danger": "bg-[#a020f0] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "bg-white",
      "bg-gray-50",
      "bg-gray-100",
      "text-black",
      "bg-pink-",
      "bg-green-",
      "bg-amber-",
      "shadow-[2px_2px_0px",
      "shadow-[4px_4px_0px"
    ],
    "patterns": [
      "^rounded-(?:lg|xl|2xl|3xl|full)$",
      "^bg-(?:white|gray-[1-3]|pink-|green-|amber-)",
      "^text-(?:black|gray-(?:[7-9]))",
      "^shadow-\\[\\d+px_\\d+px_0px"
    ],
    "reasons": {
      "rounded-lg": "Cyber Chinese uses sharp angular corners (rounded-none) for a futuristic feel",
      "rounded-full": "Cyber Chinese avoids soft round shapes in favor of angular design",
      "bg-white": "Cyber Chinese uses dark backgrounds with neon and vermilion accents",
      "text-black": "Cyber Chinese uses colored neon text on dark backgrounds"
    }
  },
  "required": {
    "button": [
      "rounded-none",
      "border",
      "transition-all",
      "duration-300",
      "ease-in-out",
      "font-bold"
    ],
    "card": [
      "rounded-none",
      "bg-[#0a0a0a]/90",
      "border",
      "border-[#d4553a]/40",
      "shadow-[0_0_16px_rgba(212,85,58,0.3)]"
    ],
    "input": [
      "rounded-none",
      "border",
      "border-[#c9a227]/40",
      "bg-[#0a0a0a]/80",
      "text-[#00d4ff]",
      "focus:shadow-[0_0_16px_rgba(0,212,255,0.5)]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Cyber Chinese 全局样式 */

:root {
  --cc-vermilion: #d4553a;
  --cc-gold: #c9a227;
  --cc-black: #0a0a0a;
  --cc-neon-blue: #00d4ff;
  --cc-neon-purple: #a020f0;
}

/* 霓虹发光 */
.cc-neon-glow {
  text-shadow:
    0 0 10px var(--cc-neon-blue),
    0 0 20px var(--cc-neon-blue),
    0 0 40px var(--cc-neon-blue);
}

/* 朱红霓虹 */
.cc-vermilion-glow {
  text-shadow:
    0 0 10px var(--cc-vermilion),
    0 0 20px var(--cc-vermilion);
}

/* 印章样式 */
.cc-seal {
  border: 2px solid var(--cc-vermilion);
  padding: 0.5em;
  transform: rotate(5deg);
  color: var(--cc-vermilion);
  font-weight: bold;
}

/* 赛博网格 */
.cc-grid {
  background-image:
    linear-gradient(90deg, rgba(212, 85, 58, 0.1) 1px, transparent 1px),
    linear-gradient(rgba(201, 162, 39, 0.1) 1px, transparent 1px);
  background-size: 60px 60px;
}

/* 灯笼阴影 */
.cc-lantern-glow {
  box-shadow:
    0 0 20px rgba(212, 85, 58, 0.4),
    0 0 40px rgba(201, 162, 39, 0.2);
}
@keyframes cyber-chinese-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes cyber-chinese-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.cyber-chinese-card {
  position: relative;
  overflow: hidden;
}

.cyber-chinese-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(212, 85, 58, 0.05), transparent);
  pointer-events: none;
}

.cyber-chinese-card:hover::before {
  opacity: 1;
}

.cyber-chinese-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(212, 85, 58, 0.08);
}

.cyber-chinese-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.cyber-chinese-animate-in {
  animation: cyber-chinese-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 53,
  "contrast": {
    "score": 38,
    "ratio": 4.4,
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
        "fg": "#00d4ff",
        "bg": "#0a0a0a",
        "ratio": 11.18,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#d4553a",
        "bg": "#0a0a0a",
        "ratio": 4.86,
        "aa": true,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#c9a227",
        "bg": "#0a0a0a",
        "ratio": 8.18,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#00d4ff",
        "bg": "#0a0a0a",
        "ratio": 11.18,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#d4553a",
        "ratio": 4.07,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#c9a227",
        "bg": "#d4553a",
        "ratio": 1.68,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#00d4ff",
        "bg": "#d4553a",
        "ratio": 2.3,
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
        "fg": "#00d4ff",
        "bg": "#c9a227",
        "ratio": 1.37,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#c9a227",
        "bg": "#00d4ff",
        "ratio": 1.37,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#00d4ff",
        "bg": "#00d4ff",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#c9a227",
        "bg": "#a020f0",
        "ratio": 2.19,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#00d4ff",
        "bg": "#a020f0",
        "ratio": 3,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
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
