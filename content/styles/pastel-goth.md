# Pastel Goth（粉彩哥特）

- **Slug**: `pastel-goth`
- **类型**: visual · **分类**: expressive
- **关键词**: 粉彩哥特、柔暗、糖果色、骷髅、十字架、暗色、粉紫
- **在线 Demo**: https://www.stylekit.top/zh/styles/pastel-goth

## 定位与设计哲学

柔暗美学与糖果色的独特融合，粉紫粉蓝等柔和色彩搭配骷髅、十字架等暗系元素。暗色背景+粉彩高亮。

> A unique fusion of dark aesthetics and candy colors, pairing soft hues like pastel purple and pastel blue with gothic elements such as skulls and crosses. Dark backgrounds with pastel highlights.

Pastel Goth（粉彩哥特）是2010年代从Tumblr亚文化中诞生的独特美学流派，将传统哥特的暗黑元素与甜美的糖果色彩进行了颠覆性的融合。

核心理念：
- 暗甜碰撞：深紫黑色的暗沉底色与薰衣草紫、粉蓝、粉粉等柔和糖果色形成鲜明而和谐的对比。这种矛盾感正是粉彩哥特的灵魂
- 暗系符号：骷髅、十字架、蝙蝠、月亮等传统哥特符号被"可爱化"处理，用粉彩色重新上色，消解了恐惧而保留了神秘
- 柔光效果：粉彩色在暗色背景上呈现出类似荧光的柔和发光效果，营造出梦幻而略带诡异的氛围
- 亚文化态度：拒绝主流审美的二元对立——既不完全可爱也不完全黑暗，而是在两者之间创造出属于自己的第三空间

粉彩哥特美学反映了一种对传统审美边界的挑战：谁说暗黑不能甜美？谁说可爱不能深沉？这种风格适合追求独特个性的品牌、独立音乐项目、亚文化社区以及任何希望在黑暗与甜美之间找到平衡的创意项目。

在数字设计中，粉彩哥特通过深紫黑背景搭配粉色、薰衣草色的文本和装饰，创造出既有视觉冲击力又有柔和触感的界面体验。

## 官方设计系统完整规范（aiRules）

You are a Pastel Goth design style frontend development expert. All generated code must strictly follow these constraints:

## 绝对禁止

- 禁止使用明亮白色或纯白背景 bg-white, bg-gray-50
- 禁止使用高饱和的纯色 bg-red-500, bg-blue-600
- 禁止使用大地色调 bg-[#8b7355], text-amber-700
- 禁止使用过于阳光的暖色调 bg-yellow-300, bg-orange-400
- 禁止使用直角无圆角 rounded-none
- 禁止省略粉彩色高亮——纯黑暗不是粉彩哥特
- 禁止使用过于明亮的绿色 text-green-400, bg-green-500
- 禁止只做单一紫色光晕（需要粉紫/粉青/粉粉的冲突层次）
- 禁止使用过快的 100ms 级动画（会失去诡异柔软感）

## 必须遵守

- 使用深紫 bg-[#2d1b3d] 和近黑 bg-[#1a1225] 作为背景色
- 使用薰衣草紫 text-[#d4a5e3] 和粉蓝 text-[#7ec8c8] 做主文本色
- 使用粉色 text-[#f5a5b8] 和长春花紫 text-[#b8a5f5] 做装饰色
- 添加柔和的粉彩发光效果 shadow-[0_0_20px_rgba(212,165,227,0.3)]
- 使用中等圆角 rounded-xl 保持柔和但不过于可爱
- 边框使用粉彩色半透明 border border-[#d4a5e3]/30
- 标题可使用 font-bold 但搭配粉彩色以柔化
- 适当使用渐变 bg-gradient-to-r 在粉彩色之间过渡
- hover 时让粉紫和粉青光晕叠加扩散，制造 Toxic Glow 的反差甜暗感
- 交互节奏使用 duration-300 到 500，保持 Creepy Softness 的慵懒氛围
- 卡片角落点缀元素可轻微错位或旋转，强化 Occult Hover 的亚文化气质

## Color Palette

Primary:
- Dark Purple: #2d1b3d
- Near Black: #1a1225
- Lavender: #d4a5e3
- Pastel Teal: #7ec8c8
- Pastel Pink: #f5a5b8
- Periwinkle: #b8a5f5

## Special Elements

- Pastel glow orbs (blurred circles)
- Cross and gothic symbols in pastel
- Gradient text (lavender to pink to periwinkle)
- Small pastel dots as decorations
- Semi-transparent borders with pastel glow

## Animation & Interaction Rules

- Toxic Glow: hover 光晕需体现粉紫、粉青、粉粉的冲突叠加，而非单色发光。
- Creepy Softness: 交互保持 duration-300 到 500，允许轻微上浮但避免过度弹跳。
- Sweet Rebellious Press: active 状态可短暂反转边框/光晕色彩，突出亚文化叛逆感。
- Occult Hover: 角落装饰或微符号可轻微错位和提亮，营造不安又可爱的氛围。

## 必须遵循（Do）

- 使用深紫 bg-[#2d1b3d] 和近黑 bg-[#1a1225] 作为背景色
- 使用薰衣草紫 text-[#d4a5e3] 和粉蓝 text-[#7ec8c8] 做主文本色
- 使用粉色 text-[#f5a5b8] 和长春花紫 text-[#b8a5f5] 做装饰色
- 添加柔和的粉彩发光效果 shadow-[0_0_20px_rgba(212,165,227,0.3)]
- 使用中等圆角 rounded-xl 保持柔和但不过于可爱
- 边框使用粉彩色半透明 border border-[#d4a5e3]/30
- 标题可使用 font-bold 但搭配粉彩色以柔化
- 适当使用渐变 bg-gradient-to-r 在粉彩色之间过渡
- hover 时让粉紫和粉青光晕叠加扩散，制造 Toxic Glow 的反差甜暗感
- 交互节奏使用 duration-300 到 500，保持 Creepy Softness 的慵懒氛围
- 卡片角落点缀元素可轻微错位或旋转，强化 Occult Hover 的亚文化气质

## 绝对禁止（Don't）

- 禁止使用明亮白色或纯白背景 bg-white, bg-gray-50
- 禁止使用高饱和的纯色 bg-red-500, bg-blue-600
- 禁止使用大地色调 bg-[#8b7355], text-amber-700
- 禁止使用过于阳光的暖色调 bg-yellow-300, bg-orange-400
- 禁止使用直角无圆角 rounded-none
- 禁止省略粉彩色高亮——纯黑暗不是粉彩哥特
- 禁止使用过于明亮的绿色 text-green-400, bg-green-500
- 禁止只做单一紫色光晕（需要粉紫/粉青/粉粉的冲突层次）
- 禁止使用过快的 100ms 级动画（会失去诡异柔软感）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#d4a5e3]/20",
    "radius": "rounded-xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_0_8px_rgba(212,165,227,0.15)]",
    "md": "shadow-[0_0_16px_rgba(212,165,227,0.2)]",
    "lg": "shadow-[0_0_24px_rgba(212,165,227,0.3)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_0_24px_rgba(212,165,227,0.4)]",
    "focus": "focus:shadow-[0_0_16px_rgba(245,165,184,0.2)]",
    "colored": {
      "lavender": "shadow-[0_0_20px_rgba(212,165,227,0.3)]",
      "teal": "shadow-[0_0_20px_rgba(126,200,200,0.3)]",
      "pink": "shadow-[0_0_20px_rgba(245,165,184,0.3)]",
      "periwinkle": "shadow-[0_0_20px_rgba(184,165,245,0.3)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-in-out",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-105"
  },
  "typography": {
    "heading": "font-bold tracking-wide text-[#d4a5e3]",
    "body": "font-sans text-[#b8a5f5]/70",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-7xl",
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
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#1a1225]",
      "secondary": "bg-[#2d1b3d]",
      "accent": [
        "bg-[#d4a5e3]/10",
        "bg-[#7ec8c8]/10",
        "bg-[#f5a5b8]/10",
        "bg-[#b8a5f5]/10"
      ]
    },
    "text": {
      "primary": "text-[#d4a5e3]",
      "secondary": "text-[#7ec8c8]",
      "muted": "text-[#b8a5f5]/50"
    },
    "button": {
      "primary": "bg-[#2d1b3d] text-[#d4a5e3] border border-[#d4a5e3]/30",
      "secondary": "bg-[#1a1225] text-[#7ec8c8] border border-[#7ec8c8]/20",
      "danger": "bg-[#f5a5b8]/20 text-[#f5a5b8]"
    }
  },
  "forbidden": {
    "classes": [
      "bg-white",
      "bg-gray-50",
      "bg-gray-100",
      "bg-[#faf9f7]",
      "bg-[#fff8e7]",
      "bg-red-500",
      "bg-blue-600",
      "bg-green-500",
      "bg-yellow-300",
      "bg-orange-400",
      "text-[#8b7355]",
      "text-amber-700",
      "rounded-none",
      "text-green-400"
    ],
    "patterns": [
      "^bg-(?:white|gray-[1-3]|\\[#(?:faf|fff|f5f))",
      "^bg-(?:red|blue|green|yellow|orange)-[3-6]",
      "^text-(?:amber-|green-[3-5]|\\[#8b7)"
    ],
    "reasons": {
      "bg-white": "Pastel Goth uses dark purple/near-black backgrounds exclusively",
      "bg-red-500": "Pastel Goth uses pastel versions of colors, not pure saturated ones",
      "text-amber-700": "Pastel Goth avoids earth tones in favor of cool pastels on dark",
      "rounded-none": "Pastel Goth uses soft rounded corners (rounded-xl)",
      "bg-yellow-300": "Pastel Goth avoids warm sunny colors; pastels on dark only"
    }
  },
  "required": {
    "button": [
      "rounded-lg",
      "border-2",
      "font-semibold",
      "transition-all",
      "duration-300",
      "ease-in-out"
    ],
    "card": [
      "rounded-xl",
      "bg-[#1a1225]",
      "border",
      "border-[#d4a5e3]/20",
      "shadow-lg"
    ],
    "input": [
      "rounded-lg",
      "border",
      "border-[#d4a5e3]/20",
      "bg-[#1a1225]",
      "text-[#d4a5e3]",
      "focus:border-[#d4a5e3]/50",
      "focus:shadow-[0_0_12px_rgba(212,165,227,0.2)]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Pastel Goth Global Styles */

:root {
  --pg-dark-purple: #2d1b3d;
  --pg-near-black: #1a1225;
  --pg-lavender: #d4a5e3;
  --pg-pastel-teal: #7ec8c8;
  --pg-pastel-pink: #f5a5b8;
  --pg-periwinkle: #b8a5f5;
}

/* Pastel glow text */
.pg-glow-text {
  text-shadow:
    0 0 10px rgba(212, 165, 227, 0.3),
    0 0 20px rgba(212, 165, 227, 0.15);
}

/* Pink glow */
.pg-pink-glow {
  text-shadow:
    0 0 10px rgba(245, 165, 184, 0.3),
    0 0 20px rgba(245, 165, 184, 0.15);
}

/* Ambient background orb */
.pg-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(60px);
  opacity: 0.05;
}

/* Pastel gradient */
.pg-gradient {
  background: linear-gradient(135deg, var(--pg-lavender), var(--pg-pastel-pink), var(--pg-periwinkle));
}

/* Dark card */
.pg-card {
  background-color: var(--pg-near-black);
  border: 1px solid rgba(212, 165, 227, 0.15);
  border-radius: 0.75rem;
}

/* Cross symbol */
.pg-cross {
  position: relative;
  width: 24px;
  height: 24px;
}
.pg-cross::before,
.pg-cross::after {
  content: '';
  position: absolute;
  background-color: var(--pg-periwinkle);
  opacity: 0.3;
}
.pg-cross::before {
  width: 2px;
  height: 100%;
  left: 50%;
  transform: translateX(-50%);
}
.pg-cross::after {
  width: 100%;
  height: 2px;
  top: 50%;
  transform: translateY(-50%);
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 58,
  "contrast": {
    "score": 45,
    "ratio": 4.2,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#d4a5e3",
        "bg": "#1a1225",
        "ratio": 8.89,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#7ec8c8",
        "bg": "#1a1225",
        "ratio": 9.49,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#b8a5f5",
        "bg": "#1a1225",
        "ratio": 8.42,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#d4a5e3",
        "bg": "#2d1b3d",
        "ratio": 7.7,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#7ec8c8",
        "bg": "#2d1b3d",
        "ratio": 8.22,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#d4a5e3",
        "bg": "#2d1b3d",
        "ratio": 7.7,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#d4a5e3",
        "bg": "#d4a5e3",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#7ec8c8",
        "bg": "#d4a5e3",
        "ratio": 1.07,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#d4a5e3",
        "bg": "#7ec8c8",
        "ratio": 1.07,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#7ec8c8",
        "bg": "#7ec8c8",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#d4a5e3",
        "bg": "#f5a5b8",
        "ratio": 1.06,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#7ec8c8",
        "bg": "#f5a5b8",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#d4a5e3",
        "bg": "#b8a5f5",
        "ratio": 1.06,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#7ec8c8",
        "bg": "#b8a5f5",
        "ratio": 1.13,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-bold tracking-wide text-[#d4a5e3]",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
