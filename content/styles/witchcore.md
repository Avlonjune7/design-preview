# Witchcore（巫术核心）

- **Slug**: `witchcore`
- **类型**: visual · **分类**: expressive
- **关键词**: 巫术、神秘、塔罗、月相、水晶、符文、暗黑
- **在线 Demo**: https://www.stylekit.top/zh/styles/witchcore

## 定位与设计哲学

神秘学美学风格，塔罗牌、月相符号、水晶与草药元素。深紫色调搭配金色神秘符文，暗色背景上闪烁的星尘效果。

> Occult aesthetic style with tarot cards, moon phase symbols, crystals, and herbal elements. Deep purple tones paired with golden mystical runes and shimmering stardust effects on dark backgrounds.

Witchcore（巫术核心）设计灵感源自神秘学、塔罗牌与自然魔法传统，通过深邃的暗紫色调与闪烁的金色符文，构建一个充满仪式感与神秘力量的视觉世界。

核心理念：
- 神秘氛围：以深紫与午夜黑为基底，营造幽暗而深邃的空间感
- 符文装饰：金色符文与月相符号作为核心装饰元素，赋予界面仪式感
- 星尘质感：背景中散布微光粒子效果，如同星空中的尘埃闪烁
- 自然魔法：草药绿与紫水晶色作为辅助色，连接自然与超自然的桥梁

设计语言融合了中世纪炼金术手稿、维多利亚时期占卜美学与现代暗色界面设计。每一个交互元素都应如同施展咒语般具有仪式感——按钮如同激活符文，卡片如同翻开塔罗牌，输入框如同铭刻预言。

适合场景：神秘学应用、塔罗占卜平台、水晶疗愈商店、暗黑美学博客、独立游戏界面。

## 官方设计系统完整规范（aiRules）

风格：Witchcore
类型：神秘学氛围的界面

## 必须遵守

- 背景使用深紫至午夜黑渐变 bg-gradient-to-b from-[#4a1942] to-[#0d0b14]
- 金色符文文字 text-[#c9a74e] 搭配微光效果 [text-shadow:0_0_8px_rgba(201,167,78,0.4)]
- 边框使用金色半透明 border border-[#c9a74e]/30 hover:border-[#c9a74e]/60
- 卡片背景使用 bg-[#0d0b14]/80 backdrop-blur-sm 营造朦胧感
- 星尘背景效果使用 radial-gradient 微光点缀
- 使用衬线字体 font-serif 搭配 tracking-wider 增加仪式感
- 交互元素悬停时增强金色光芒 hover:shadow-[0_0_20px_rgba(201,167,78,0.3)]
- 使用紫水晶色 text-[#7b68ae] 作为次要信息色

## 绝对禁止

- 禁止使用明亮白色或浅灰色背景
- 禁止使用高饱和度的霓虹色（如 cyan、lime）
- 禁止使用圆润可爱的设计元素（如 rounded-full 按钮）
- 禁止使用现代无衬线字体作为主标题
- 禁止使用欢快明亮的渐变（如粉蓝、粉紫渐变）
- 禁止使用扁平化设计语言，所有元素需有层次与深度

## 配色规则
- 主色：神秘紫（#4a1942）
- 次色：午夜黑（#0d0b14）
- 金色符文：#c9a74e
- 紫水晶色：#7b68ae
- 草本绿：#3d8b6e

## 特殊效果
- 星尘粒子叠层
- 符文辉光脉冲动画
- 以月相符号作为装饰元素
- 用径向渐变表现神秘光源

## 动画与交互规则
- 仪式悬浮：卡片和主要元素绝不能快速弹跳。使用极缓慢的上浮效果（hover:-translate-y-2），并设置 duration-1000 ease-in-out。营造仪式般的悬浮感，而不是弹簧感。
- 神秘辉光：悬停时，金色符文辉光（text-shadow 或使用 #c9a74e 的 box-shadow）必须扩散并脉动，仿佛注入了魔力。标题应使用 drop-shadow CSS filter 增强文字辉光。
- 暗影吞没：在深色背景（#0d0b14）上，悬停时应扩展深紫色/紫水晶色外部光晕，模拟暗物质或神秘雾气蔓延。
- 护符按压：在 :active 状态取消光晕，加入深邃的内阴影（active:shadow-[inset_0_0_20px_rgba(0,0,0,0.8)])，并轻微向下位移（active:translate-y-1），模拟按压沉重的护符或仪式物件。

## 必须遵循（Do）

- 背景使用深紫至午夜黑渐变 bg-gradient-to-b from-[#4a1942] to-[#0d0b14]
- 金色符文文字 text-[#c9a74e] 搭配微光效果 [text-shadow:0_0_8px_rgba(201,167,78,0.4)]
- 边框使用金色半透明 border border-[#c9a74e]/30 hover:border-[#c9a74e]/60
- 卡片背景使用 bg-[#0d0b14]/80 backdrop-blur-sm 营造朦胧感
- 星尘背景效果使用 radial-gradient 微光点缀
- 使用衬线字体 font-serif 搭配 tracking-wider 增加仪式感
- 交互元素悬停时增强金色光芒 hover:shadow-[0_0_20px_rgba(201,167,78,0.3)]
- 使用紫水晶色 text-[#7b68ae] 作为次要信息色

## 绝对禁止（Don't）

- 禁止使用明亮白色或浅灰色背景
- 禁止使用高饱和度的霓虹色（如 cyan、lime）
- 禁止使用圆润可爱的设计元素（如 rounded-full 按钮）
- 禁止使用现代无衬线字体作为主标题
- 禁止使用欢快明亮的渐变（如粉蓝、粉紫渐变）
- 禁止使用扁平化设计语言，所有元素需有层次与深度

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#c9a74e]/30",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_2px_8px_rgba(13,11,20,0.6)]",
    "md": "shadow-[0_4px_16px_rgba(13,11,20,0.7)]",
    "lg": "shadow-[0_8px_30px_rgba(13,11,20,0.8)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_0_25px_rgba(201,167,78,0.2)]",
    "focus": "focus:shadow-[0_0_15px_rgba(201,167,78,0.15)]",
    "colored": {
      "gold": "shadow-[0_0_20px_rgba(201,167,78,0.3)]",
      "amethyst": "shadow-[0_0_20px_rgba(123,104,174,0.3)]",
      "herb": "shadow-[0_0_20px_rgba(61,139,110,0.3)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-500 ease-in-out",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-[1.01]"
  },
  "typography": {
    "heading": "font-serif tracking-wider uppercase",
    "body": "font-serif",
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
    "card": "p-8",
    "gap": {
      "sm": "gap-4",
      "md": "gap-6",
      "lg": "gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#0d0b14]",
      "secondary": "bg-[#4a1942]",
      "accent": [
        "bg-[#c9a74e]",
        "bg-[#7b68ae]",
        "bg-[#3d8b6e]"
      ]
    },
    "text": {
      "primary": "text-[#c9a74e]",
      "secondary": "text-[#7b68ae]",
      "muted": "text-[#c9a74e]/50"
    },
    "button": {
      "primary": "bg-[#4a1942] text-[#c9a74e] border border-[#c9a74e]/50",
      "secondary": "bg-transparent text-[#7b68ae] border border-[#7b68ae]/50",
      "danger": "bg-[#8b1a1a] text-[#c9a74e]"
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
      "rounded-full",
      "rounded-2xl",
      "rounded-3xl",
      "text-cyan-",
      "text-lime-",
      "text-pink-",
      "bg-cyan-",
      "bg-lime-"
    ],
    "patterns": [
      "^bg-(?:white|gray-[1-3])",
      "^shadow-(?!\\[|none)",
      "^rounded-(?:full|2xl|3xl)",
      "^text-(?:cyan|lime|pink)-",
      "^bg-(?:cyan|lime|pink)-"
    ],
    "reasons": {
      "bg-white": "Witchcore uses dark backgrounds only",
      "shadow-md": "Use glowing shadows: shadow-[0_0_20px_rgba(201,167,78,0.3)]",
      "rounded-full": "Witchcore uses sharp edges, not rounded shapes",
      "text-cyan-": "Use gold (#c9a74e) or amethyst (#7b68ae) instead of neon colors"
    }
  },
  "required": {
    "button": [
      "font-serif",
      "tracking-wide",
      "transition-all",
      "duration-300"
    ],
    "card": [
      "bg-[#0d0b14]",
      "border",
      "border-[#4a1942]/60"
    ],
    "input": [
      "bg-[#0d0b14]",
      "border",
      "border-[#4a1942]/50",
      "text-[#c9a74e]/90",
      "font-serif",
      "focus:border-[#c9a74e]/70",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Witchcore Global Styles */
@layer base {
  body {
    @apply bg-[#0d0b14] text-[#c9a74e]/80 antialiased;
    font-family: Georgia, 'Times New Roman', serif;
  }

  h1, h2, h3 {
    text-shadow: 0 0 12px rgba(201, 167, 78, 0.3);
  }

  ::selection {
    @apply bg-[#4a1942] text-[#c9a74e];
  }
}

/* Stardust background */
.witchcore-stardust {
  background-image:
    radial-gradient(1px 1px at 10% 20%, rgba(201, 167, 78, 0.3), transparent),
    radial-gradient(1px 1px at 30% 60%, rgba(123, 104, 174, 0.2), transparent),
    radial-gradient(1px 1px at 70% 40%, rgba(201, 167, 78, 0.2), transparent),
    radial-gradient(1px 1px at 90% 80%, rgba(61, 139, 110, 0.2), transparent);
}

@keyframes rune-pulse {
  0%, 100% { opacity: 1; text-shadow: 0 0 8px rgba(201, 167, 78, 0.4); }
  50% { opacity: 0.8; text-shadow: 0 0 16px rgba(201, 167, 78, 0.6); }
}
/* Witchcore Design Tokens */
:root {
  --witchcore-primary: #4a1942;
  --witchcore-secondary: #0d0b14;
  --witchcore-accent: #c9a74e;
  --witchcore-glow: rgba(74, 25, 66, 0.3);
}

.witchcore-card {
  position: relative;
  overflow: hidden;
}

.witchcore-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(74, 25, 66, 0.05), transparent);
  pointer-events: none;
}

.witchcore-card:hover::before {
  opacity: 1;
}

.witchcore-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(74, 25, 66, 0.08);
}

.witchcore-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.witchcore-animate-in {
  animation: witchcore-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 46,
  "contrast": {
    "score": 32,
    "ratio": 3.76,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#c9a74e",
        "bg": "#0d0b14",
        "ratio": 8.48,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#7b68ae",
        "bg": "#0d0b14",
        "ratio": 4.12,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#c9a74e",
        "bg": "#0d0b14",
        "ratio": 8.48,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#c9a74e",
        "bg": "#4a1942",
        "ratio": 6.04,
        "aa": true,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#7b68ae",
        "bg": "#4a1942",
        "ratio": 2.94,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#c9a74e",
        "bg": "#4a1942",
        "ratio": 6.04,
        "aa": true,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#c9a74e",
        "bg": "#c9a74e",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#7b68ae",
        "bg": "#c9a74e",
        "ratio": 2.06,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#c9a74e",
        "bg": "#7b68ae",
        "ratio": 2.06,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#7b68ae",
        "bg": "#7b68ae",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#c9a74e",
        "bg": "#3d8b6e",
        "ratio": 1.78,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#7b68ae",
        "bg": "#3d8b6e",
        "ratio": 1.15,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 80,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif tracking-wider uppercase",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
