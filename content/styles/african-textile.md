# African Textile（非洲纺织）

- **Slug**: `african-textile`
- **类型**: visual · **分类**: expressive
- **关键词**: 非洲、Kente、编织、扎染、纺织、大地、手工
- **在线 Demo**: https://www.stylekit.top/zh/styles/african-textile

## 定位与设计哲学

西非Kente布和Adire扎染为灵感的设计风格，大胆的几何编织图案、大地色与鲜明色彩的碰撞、手工质感。

> Design style inspired by West African Kente cloth and Adire tie-dye, featuring bold geometric weave patterns, earth tones clashing with vivid colors, and handcrafted textures.

African Textile（非洲纺织）以西非的Kente编织布和Adire靛蓝扎染为灵感源泉，将数百年的纺织工艺传统转化为充满生命力的数字设计语言。

核心理念：
- 大胆几何：Kente布的经纬编织产生强烈的几何条纹与色块，每种图案都承载着特定的文化含义和社会地位象征
- 大地色调：深木色、赤陶橙、沙金色构成温暖而厚重的色彩基底，呼应非洲大陆的红土与草原
- 手工质感：粗糙的织物纹理、不完美的手工边缘，赋予界面独特的人文温度
- 色彩碰撞：大地暖调与森林绿的鲜明对比，模拟Kente布中亮色条纹穿插于深色背景的视觉冲击

Kente布在阿坎族文化中被称为"国王之布"（nwentoma），其编织技法已被联合国教科文组织列为非物质文化遗产。每一种颜色和图案组合都代表不同的格言、历史事件或哲学理念。

适用场景包括文化品牌、手工艺品电商、教育平台以及任何希望传达力量、传统与大地联结感的项目。

## 官方设计系统完整规范（aiRules）

你是一位 African Textile（非洲纺织）设计风格的前端开发专家。所有生成的代码都必须严格遵守以下约束：

## 绝对禁止

- 禁止使用霓虹色或高饱和荧光色 text-[#00ffff]
- 禁止使用柔和粉彩色调 bg-pink-100, bg-purple-100
- 禁止使用纯白背景 bg-white
- 禁止使用玻璃拟态或模糊效果 backdrop-blur
- 禁止省略几何装饰元素
- 禁止使用轻飘快速交互（duration-75 + 大幅位移）

## 必须遵守

- 使用Kente橙 bg-[#c4501f] 和金色 bg-[#f0c75e] 做强调元素
- 使用深木色 bg-[#2c1810] 做主背景传达厚重感
- 使用沙色 bg-[#e8d5b5] 做辅助背景和卡片底色
- 使用森林绿 text-[#1a5632] 做文本和装饰色
- 采用几何条纹、色块等装饰模拟编织图案
- 使用粗边框 border-2 或 border-4 传达织物的结构感
- 组件使用小圆角 rounded-lg 保持手工但不粗糙
- 标题使用 font-bold uppercase tracking-widest 传达庄重感
- 交互节奏保持沉稳，优先使用 duration-300
- 点击态加入按压阻尼（active:scale-[0.98] + active:brightness-90）
- 悬停时允许局部织纹块轻微错位，模拟织物拉扯

## 动画与交互规则

- 厚重的触感：交互应显得稳重、手工感强，而不是轻飘漂浮
- 主要悬停/按下反馈采用克制的 duration-300 时长
- 深按反馈：点击时使用 active:scale-[0.98]、active:brightness-90，并让阴影收拢
- 编织般的位移：悬停时，几何强调色块可移动 1-2px，模拟织物的张力
- 避免故障或抖动动画；移动应保持沉稳、贴近物理质感

## 配色

主色：
- 肯特布橙：#c4501f
- 深木色：#2c1810
- 金色：#f0c75e
- 森林绿：#1a5632
- 沙色：#e8d5b5

## 特殊元素

- 肯特布条纹图案（重复的色块）
- 几何方形与矩形装饰
- 编织质感叠层
- 醒目的色块分隔带
- 大地色渐变

## 必须遵循（Do）

- 使用Kente橙 bg-[#c4501f] 和金色 bg-[#f0c75e] 做强调元素
- 使用深木色 bg-[#2c1810] 做主背景传达厚重感
- 使用沙色 bg-[#e8d5b5] 做辅助背景和卡片底色
- 使用森林绿 text-[#1a5632] 做文本和装饰色
- 采用几何条纹、色块等装饰模拟编织图案
- 使用粗边框 border-2 或 border-4 传达织物的结构感
- 组件使用小圆角 rounded-lg 保持手工但不粗糙
- 标题使用 font-bold uppercase tracking-widest 传达庄重感
- 交互节奏保持沉稳，优先使用 duration-300
- 点击态加入按压阻尼（active:scale-[0.98] + active:brightness-90）
- 悬停时允许局部织纹块轻微错位，模拟织物拉扯

## 绝对禁止（Don't）

- 禁止使用霓虹色或高饱和荧光色 text-[#00ffff]
- 禁止使用柔和粉彩色调 bg-pink-100, bg-purple-100
- 禁止使用纯白背景 bg-white
- 禁止使用玻璃拟态或模糊效果 backdrop-blur
- 禁止省略几何装饰元素
- 禁止使用轻飘快速交互（duration-75 + 大幅位移）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#2c1810]",
    "radius": "rounded-lg",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[2px_2px_0px_#2c1810]",
    "md": "shadow-[4px_4px_0px_#2c1810]",
    "lg": "shadow-[6px_6px_0px_#2c1810]",
    "none": "shadow-none",
    "hover": "hover:shadow-[6px_6px_0px_#2c1810]",
    "focus": "focus:shadow-[0_0_0_3px_rgba(196,80,31,0.2)]",
    "colored": {
      "gold": "shadow-[4px_4px_0px_#f0c75e]",
      "orange": "shadow-[4px_4px_0px_#c4501f]",
      "green": "shadow-[4px_4px_0px_#1a5632]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-200 ease-in-out",
    "active": "active:translate-x-0 active:translate-y-0",
    "hoverScale": "hover:translate-x-[-2px] hover:translate-y-[-2px]"
  },
  "typography": {
    "heading": "font-bold uppercase tracking-widest text-[#2c1810]",
    "body": "font-sans tracking-wide",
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
      "primary": "bg-[#2c1810]",
      "secondary": "bg-[#e8d5b5]",
      "accent": [
        "bg-[#c4501f]",
        "bg-[#f0c75e]",
        "bg-[#1a5632]"
      ]
    },
    "text": {
      "primary": "text-[#2c1810]",
      "secondary": "text-[#e8d5b5]",
      "muted": "text-[#2c1810]/60"
    },
    "button": {
      "primary": "bg-[#c4501f] text-[#e8d5b5] border-2 border-[#f0c75e]",
      "secondary": "bg-[#e8d5b5] text-[#2c1810] border-2 border-[#2c1810]",
      "danger": "bg-[#1a5632] text-[#e8d5b5]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-full",
      "rounded-3xl",
      "bg-white",
      "bg-pink-100",
      "bg-purple-100",
      "text-[#00ffff]",
      "text-[#ff00ff]",
      "backdrop-blur",
      "backdrop-blur-md",
      "backdrop-blur-lg",
      "bg-white/50",
      "bg-white/80"
    ],
    "patterns": [
      "^rounded-(?:full|3xl)$",
      "^bg-(?:white|pink-[1-3]|purple-[1-3])",
      "^text-\\[#(?:00ffff|ff00ff)\\]",
      "^backdrop-blur"
    ],
    "reasons": {
      "rounded-full": "African Textile uses angular geometric shapes (rounded-lg), not soft circles",
      "bg-white": "African Textile uses earth tones (sand, dark wood), not pure white",
      "backdrop-blur": "African Textile emphasizes solid, handcrafted textures over glass effects",
      "text-[#00ffff]": "African Textile uses earth and jewel tones, not neon colors"
    }
  },
  "required": {
    "button": [
      "rounded-none",
      "border-3",
      "font-bold",
      "uppercase",
      "tracking-wider",
      "transition-all",
      "duration-300",
      "ease-in-out"
    ],
    "card": [
      "rounded-none",
      "bg-[#2c1810]",
      "border-4",
      "border-[#c4501f]",
      "shadow-lg"
    ],
    "input": [
      "rounded-none",
      "border-2",
      "border-[#c4501f]/50",
      "bg-[#2c1810]",
      "text-[#f0c75e]",
      "focus:border-[#f0c75e]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* African Textile Global Styles */

:root {
  --at-kente-orange: #c4501f;
  --at-dark-wood: #2c1810;
  --at-gold: #f0c75e;
  --at-forest-green: #1a5632;
  --at-sand: #e8d5b5;
}

/* Kente stripe pattern */
.at-kente-stripe {
  background: repeating-linear-gradient(
    90deg,
    var(--at-kente-orange) 0px,
    var(--at-kente-orange) 20px,
    var(--at-gold) 20px,
    var(--at-gold) 40px,
    var(--at-forest-green) 40px,
    var(--at-forest-green) 60px
  );
}

/* Woven texture overlay */
.at-woven-texture {
  background-image:
    linear-gradient(0deg, rgba(44, 24, 16, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(44, 24, 16, 0.03) 1px, transparent 1px);
  background-size: 8px 8px;
}

/* Geometric block accent */
.at-geo-block {
  border: 2px solid var(--at-dark-wood);
  box-shadow: 4px 4px 0px var(--at-dark-wood);
}

/* Earth tone card */
.at-earth-card {
  background-color: var(--at-sand);
  border: 2px solid var(--at-dark-wood);
  border-radius: 0.5rem;
}

/* Gold accent line */
.at-gold-line {
  height: 3px;
  background: linear-gradient(90deg, var(--at-kente-orange), var(--at-gold), var(--at-forest-green));
}
@keyframes african-textile-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes african-textile-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.african-textile-card {
  position: relative;
  overflow: hidden;
}

.african-textile-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(196, 80, 31, 0.05), transparent);
  pointer-events: none;
}

.african-textile-card:hover::before {
  opacity: 1;
}

.african-textile-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(196, 80, 31, 0.08);
}

.african-textile-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.african-textile-animate-in {
  animation: african-textile-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 51,
  "contrast": {
    "score": 36,
    "ratio": 4.68,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#2c1810",
        "bg": "#2c1810",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on background"
      },
      {
        "fg": "#e8d5b5",
        "bg": "#2c1810",
        "ratio": 11.74,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#2c1810",
        "bg": "#2c1810",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#2c1810",
        "bg": "#e8d5b5",
        "ratio": 11.74,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#e8d5b5",
        "bg": "#e8d5b5",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#e8d5b5",
        "bg": "#c4501f",
        "ratio": 3.24,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#2c1810",
        "bg": "#c4501f",
        "ratio": 3.63,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#e8d5b5",
        "bg": "#c4501f",
        "ratio": 3.24,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#2c1810",
        "bg": "#f0c75e",
        "ratio": 10.47,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 2"
      },
      {
        "fg": "#e8d5b5",
        "bg": "#f0c75e",
        "ratio": 1.12,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#2c1810",
        "bg": "#1a5632",
        "ratio": 1.94,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#e8d5b5",
        "bg": "#1a5632",
        "ratio": 6.04,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-bold uppercase tracking-widest text-[#2c1810]",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
