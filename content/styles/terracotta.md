# Terracotta（赤陶暖调）

- **Slug**: `terracotta`
- **类型**: visual · **分类**: minimal
- **关键词**: 赤陶、大地色、地中海、暖调、手工、陶土、自然、温暖
- **在线 Demo**: https://www.stylekit.top/zh/styles/terracotta

## 定位与设计哲学

地中海赤陶与暖色大地的设计风格，温暖的陶土色调、粗糙手工质感和自然纹理。适合生活方式品牌、餐饮、旅行和手工艺品展示。

> A Mediterranean terracotta and warm earth design style with warm clay tones, rough handcrafted textures, and natural patterns. Ideal for lifestyle brands, dining, travel, and artisan product showcases.

赤陶暖调（Terracotta）源自地中海沿岸数千年的陶艺传统，将烧制泥土的温暖色泽融入数字设计。

核心理念：
- 大地之温：以赤陶色（#b5654a）为主色调，传递泥土经火焰淬炼后的温暖
- 手工质感：圆润的边角与柔和的阴影模拟手工制品的触感
- 自然调和：奶油白底色搭配大地色系点缀，如同阳光洒落在陶器上
- 生命气息：橄榄绿（#8b9d77）作为植物色彩点缀，赋予设计生机
- 朴素之美：拒绝过度装饰，让材质与色彩本身说话

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

You are designing in Terracotta style inspired by Mediterranean clay craftsmanship.
- Use warm earth tones: cream #faf5ef, terracotta #b5654a, sand #d4a373, earth #7a6350
- Accent with olive green #8b9d77 for natural vitality
- Rounded corners (rounded-lg, rounded-xl) to evoke handcrafted ceramics
- Warm, soft shadows using terracotta-tinted shadow colors
- Generous spacing for a relaxed, inviting feel
- No cool blues, purples, or neon colors
- No sharp corners or heavy black elements
- Font weights: medium and semibold for headings, regular for body
- Think sun-baked clay, olive groves, and warm Mediterranean light

## 绝对禁止

- 禁止使用冷色调如蓝色、紫色 bg-blue-* bg-purple-*
- 禁止使用霓虹色或高饱和度荧光色
- 禁止使用厚重的纯黑色 text-black bg-black
- 禁止使用 bounce/spring 等轻飘弹性动画
- 禁止使用刺眼的冷色 focus ring

## 必须遵守

- 使用温暖的奶油色背景 bg-[#faf5ef]
- 用赤陶色作为主要强调色 text-[#b5654a]
- 圆润的边角营造手工质感 rounded-lg rounded-xl
- 温暖柔和的阴影 shadow-md shadow-[#b5654a]/10
- 自然舒适的间距 py-20 px-6
- 使用大地色系的渐变层次 #d4a373 #7a6350
- 交互加入暖色光晕和稳重过渡，模拟日晒陶土的温热触感
- 点击反馈使用下沉压印（active:translate-y）而非弹性缩放
- 表单焦点边框使用赤陶或橄榄绿，避免冷色高亮外圈

## Animation & Interaction Rules

- Sun-Baked Glow: 悬停时使用暖色光晕与背景加深，模拟陶土被阳光加热后的温润光感。
- Clay Press: active 禁止弹性缩放，使用 translate-y 与 inset shadow 呈现坚硬材质下压阻力。
- Handcrafted Slowness: 交互使用 duration-300 ease-out，避免现代感过强的弹跳反馈。
- Earthy Focus: 表单 focus 以赤陶或橄榄绿边框强化状态，避免刺眼蓝色外圈。

## 必须遵循（Do）

- 使用温暖的奶油色背景 bg-[#faf5ef]
- 用赤陶色作为主要强调色 text-[#b5654a]
- 圆润的边角营造手工质感 rounded-lg rounded-xl
- 温暖柔和的阴影 shadow-md shadow-[#b5654a]/10
- 自然舒适的间距 py-20 px-6
- 使用大地色系的渐变层次 #d4a373 #7a6350
- 交互加入暖色光晕和稳重过渡，模拟日晒陶土的温热触感
- 点击反馈使用下沉压印（active:translate-y）而非弹性缩放
- 表单焦点边框使用赤陶或橄榄绿，避免冷色高亮外圈

## 绝对禁止（Don't）

- 禁止使用冷色调如蓝色、紫色 bg-blue-* bg-purple-*
- 禁止使用霓虹色或高饱和度荧光色
- 禁止使用厚重的纯黑色 text-black bg-black
- 禁止使用 bounce/spring 等轻飘弹性动画
- 禁止使用刺眼的冷色 focus ring

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#d4a373]/30",
    "radius": "rounded-lg",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-sm shadow-[#b5654a]/5",
    "md": "shadow-md shadow-[#b5654a]/10",
    "lg": "shadow-lg shadow-[#b5654a]/12",
    "none": "shadow-none",
    "hover": "hover:shadow-lg hover:shadow-[#b5654a]/15",
    "focus": "ring-2 ring-[#b5654a]/20",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-300",
    "active": "active:scale-95",
    "hoverOpacity": "hover:bg-[#d4a373]/10"
  },
  "typography": {
    "heading": "font-semibold",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-5xl lg:text-6xl",
      "h1": "text-3xl md:text-4xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-16 md:py-24",
    "container": "px-6 md:px-12",
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-4",
      "md": "gap-6 md:gap-8",
      "lg": "gap-8 md:gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#faf5ef]",
      "secondary": "bg-white",
      "accent": [
        "bg-[#b5654a]",
        "bg-[#d4a373]",
        "bg-[#8b9d77]"
      ]
    },
    "text": {
      "primary": "text-[#7a6350]",
      "secondary": "text-[#7a6350]/75",
      "muted": "text-[#d4a373]"
    },
    "button": {
      "primary": "bg-[#b5654a] text-[#faf5ef]",
      "secondary": "bg-transparent text-[#b5654a] border border-[#b5654a]/40",
      "danger": "bg-red-700 text-white"
    }
  },
  "forbidden": {
    "classes": [
      "bg-blue-500",
      "bg-purple-500",
      "bg-cyan-500",
      "bg-indigo-500",
      "text-black",
      "bg-black",
      "rounded-none",
      "rounded-sm",
      "shadow-2xl",
      "bg-gradient-to-r",
      "border-black",
      "bg-neon-green"
    ],
    "patterns": [
      "^bg-blue-",
      "^bg-purple-",
      "^bg-cyan-",
      "^bg-indigo-",
      "^bg-violet-",
      "^bg-gradient-",
      "^text-blue-",
      "^text-purple-",
      "^text-cyan-",
      "^neon-"
    ],
    "reasons": {
      "bg-blue-500": "Terracotta uses warm earth tones, not cool colors",
      "bg-purple-500": "Terracotta avoids cool tones; use warm earth palette instead",
      "rounded-none": "Terracotta uses rounded corners (rounded-lg) to evoke handcrafted ceramics",
      "text-black": "Terracotta uses warm dark tones (#7a6350) instead of pure black",
      "bg-gradient-to-r": "Terracotta uses solid, natural earth colors",
      "shadow-2xl": "Terracotta uses soft warm shadows, not heavy ones"
    }
  },
  "required": {
    "button": [
      "rounded-xl",
      "font-medium",
      "transition-all",
      "duration-200"
    ],
    "card": [
      "bg-[#faf5ef]",
      "rounded-2xl",
      "border",
      "border-[#d4a373]/30"
    ],
    "input": [
      "bg-[#faf5ef]",
      "border",
      "border-[#d4a373]/50",
      "rounded-xl",
      "text-[#5a3425]",
      "focus:border-[#b5654a]",
      "focus:ring-2",
      "focus:ring-[#b5654a]/20",
      "transition-all",
      "duration-200"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Terracotta Warmth */
:root {
  --terracotta-bg: #faf5ef;
  --terracotta-primary: #b5654a;
  --terracotta-sand: #d4a373;
  --terracotta-earth: #7a6350;
  --terracotta-olive: #8b9d77;
  --terracotta-border: #d4a373;
}
@keyframes terracotta-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes terracotta-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.terracotta-card {
  position: relative;
  overflow: hidden;
}

.terracotta-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(181, 101, 74, 0.05), transparent);
  pointer-events: none;
}

.terracotta-card:hover::before {
  opacity: 1;
}

.terracotta-gradient {
  background: linear-gradient(135deg, #b5654a, #d4a373);
}

.terracotta-gradient-text {
  background: linear-gradient(135deg, #b5654a, #d4a373);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.terracotta-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(181, 101, 74, 0.08);
}

.terracotta-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.terracotta-animate-in {
  animation: terracotta-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 44,
  "contrast": {
    "score": 27,
    "ratio": 3.26,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#7a6350",
        "bg": "#faf5ef",
        "ratio": 5.2,
        "aa": true,
        "aaa": false,
        "context": "Text on background"
      },
      {
        "fg": "#7a6350",
        "bg": "#faf5ef",
        "ratio": 5.2,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#d4a373",
        "bg": "#faf5ef",
        "ratio": 2.09,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#7a6350",
        "bg": "#ffffff",
        "ratio": 5.63,
        "aa": true,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#7a6350",
        "bg": "#ffffff",
        "ratio": 5.63,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#faf5ef",
        "bg": "#b5654a",
        "ratio": 3.93,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#7a6350",
        "bg": "#b5654a",
        "ratio": 1.32,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#7a6350",
        "bg": "#b5654a",
        "ratio": 1.32,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#7a6350",
        "bg": "#d4a373",
        "ratio": 2.49,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#7a6350",
        "bg": "#d4a373",
        "ratio": 2.49,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#7a6350",
        "bg": "#8b9d77",
        "ratio": 1.93,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#7a6350",
        "bg": "#8b9d77",
        "ratio": 1.93,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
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
