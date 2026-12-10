# Impressionist Oil（油画印象派风）

- **Slug**: `impressionist-oil`
- **类型**: visual · **分类**: retro
- **关键词**: 油画、印象派、笔触、光影、莫奈、色彩、画布
- **在线 Demo**: https://www.stylekit.top/zh/styles/impressionist-oil

## 定位与设计哲学

受莫奈、雷诺阿等印象派大师启发，大胆的笔触纹理、斑驳光影、点彩色彩和温暖的画布质感，呈现如油画般的浓郁视觉体验。

> Inspired by Impressionist masters like Monet and Renoir, featuring bold brushstroke textures, dappled light effects, pointillist colors, and warm canvas textures for a rich, oil-painting visual experience.

油画印象派风格汲取19世纪法国印象派绘画的精髓，强调光影变化和色彩的即兴表达。

核心理念：
- 斑驳光影：使用 multiple radial-gradient 叠加模拟阳光穿过树叶的斑驳效果
- 笔触纹理：通过 repeating-linear-gradient 以不同角度叠加创造画布上可见的笔触
- 厚涂堆叠：layered box-shadow（0_3px_0 色块 + blur shadow）模拟颜料的厚实体积感
- 画布质感：温暖的米白底色 #f5f0e1 配以 feTurbulence 织纹滤镜
- 色彩调和：暖橙 #e8a87c、朱红 #c0392b、深蓝 #2c3e50、青绿 #1abc9c、金光 #f5d88a

## 官方设计系统完整规范（aiRules）

你是一位专精于油画印象派风格（Impressionist Oil）的前端开发专家。生成的所有代码都必须严格遵循以下规范：

## 绝对禁止

- 禁止使用纯平色块（应有纹理感和渐变）
- 禁止使用霓虹色或荧光色
- 禁止使用等宽字体（font-mono）
- 禁止使用大写文字（uppercase）
- 禁止按钮缺少 active:translate-y-[3px]（实色阴影不做陷入感 = 按钮失真）
- 禁止 focus:ring 缺少 focus:ring-offset-[#f5f0e1]（画布色背景下焦点环需与元素分离）
- 禁止动画 duration 低于 300ms（印象派节奏是缓慢流动的）

## 必须遵守

- 使用温暖的画布色 bg-[#f5f0e1] 作为背景
- 按钮使用 linear-gradient 模拟颜料管挤出的渐变质感
- 使用 layered box-shadow（实色底部 + 模糊扩散）模拟厚涂阴影
- 卡片使用 repeating-linear-gradient 作为背景纹理模拟笔触方向
- 添加 radial-gradient 光斑叠加模拟斑驳光影
- 采用粗体衬线字体 font-serif font-bold 表达艺术感
- 边角使用 rounded-lg 保持柔和的画布边缘
- 按钮 hover:brightness-110 hover:contrast-125（颜料在阳光下闪耀）
- 按钮 active:translate-y-[3px]（与 4px 实色阴影配合产生按压陷入感）
- 卡片使用 group 类，笔触底划线从 w-16 扩展至 group-hover:w-24（duration-500）
- focus:ring-2 focus:ring-[#e8a87c] focus:ring-offset-2 focus:ring-offset-[#f5f0e1]

## 配色方案

主色：
- 暖橙：#e8a87c
- 画布米白：#f5f0e1
- 朱红：#c0392b
- 深蓝：#2c3e50
- 青绿：#1abc9c
- 金光：#f5d88a

## 独特元素（印象派专属）

1. 笔触纹理：repeating-linear-gradient 使用 25-40deg 角度，配 0.02 透明度的色标
2. 斑驳光影：多个 radial-gradient(circle Npx at X% Y%, rgba(...,0.05-0.08)) 散布在画面各处
3. 厚涂阴影：box-shadow 叠层，由实色底层 + 模糊扩散层组成

## 动效与交互规则

### 光影舞动（按钮 Hover）
- hover:brightness-110 hover:contrast-125 —— 模拟阳光照亮颜料的效果
- 搭配 hover:-translate-y-0.5 产生轻微上浮
- 禁止使用纯色 hover（会破坏印象派光影游戏的理念）

### 厚涂陷落（Active 按压）
- active:translate-y-[3px] —— 按钮陷入 4px 实色朱红阴影层
- 禁止单独使用 active:scale-*（缩放无法模拟厚涂颜料的物理深度）
- translate 位移必须与实色阴影的偏移量相符或接近（目前为 4px）

### 笔触显现（卡片下划线）
- 卡片标题下划线：w-16 h-[3px] bg-[#e8a87c] rounded-full
- group-hover 时：group-hover:w-24 —— 笔触像颜料扩散一样延展
- 过渡：duration-500 ease-out（缓慢、富有画意的节奏）
- 卡片容器上必须使用 group 类

### 缓速缓动标准
- 最短时长：300ms（印象派的节奏是缓慢流动的）
- 按钮过渡：duration-300 ease-out
- 下划线展开：duration-500 ease-out
- 禁止使用小于 300ms 的时长

### 焦点环
- focus:ring-2 focus:ring-[#e8a87c] focus:ring-offset-2 focus:ring-offset-[#f5f0e1]
- 必须包含 ring-offset-[#f5f0e1] —— 画布米白背景需要匹配的焦点环偏移

## 必须遵循（Do）

- 使用温暖的画布色 bg-[#f5f0e1] 作为背景
- 按钮使用 linear-gradient 模拟颜料管挤出的渐变质感
- 使用 layered box-shadow（实色底部 + 模糊扩散）模拟厚涂阴影
- 卡片使用 repeating-linear-gradient 作为背景纹理模拟笔触方向
- 添加 radial-gradient 光斑叠加模拟斑驳光影
- 采用粗体衬线字体 font-serif font-bold 表达艺术感
- 边角使用 rounded-lg 保持柔和的画布边缘
- 按钮 hover:brightness-110 hover:contrast-125（颜料在阳光下闪耀）
- 按钮 active:translate-y-[3px]（与 4px 实色阴影配合产生按压陷入感）
- 卡片使用 group 类，笔触底划线从 w-16 扩展至 group-hover:w-24（duration-500）
- focus:ring-2 focus:ring-[#e8a87c] focus:ring-offset-2 focus:ring-offset-[#f5f0e1]

## 绝对禁止（Don't）

- 禁止使用纯平色块（应有纹理感和渐变）
- 禁止使用霓虹色或荧光色
- 禁止使用等宽字体（font-mono）
- 禁止使用大写文字（uppercase）
- 禁止按钮缺少 active:translate-y-[3px]（实色阴影不做陷入感 = 按钮失真）
- 禁止 focus:ring 缺少 focus:ring-offset-[#f5f0e1]（画布色背景下焦点环需与元素分离）
- 禁止动画 duration 低于 300ms（印象派节奏是缓慢流动的）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#e8a87c]/25",
    "radius": "rounded-lg",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_2px_0_rgba(192,57,43,0.10),0_3px_8px_rgba(232,168,124,0.15)]",
    "md": "shadow-[0_3px_0_rgba(192,57,43,0.12),0_5px_16px_rgba(232,168,124,0.20)]",
    "lg": "shadow-[0_4px_0_rgba(192,57,43,0.15),0_8px_24px_rgba(44,62,80,0.12)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_4px_0_rgba(192,57,43,0.15),0_10px_28px_rgba(44,62,80,0.12)]",
    "focus": "focus:shadow-[0_0_0_3px_rgba(232,168,124,0.12)]",
    "colored": {
      "orange": "shadow-[0_4px_0_#c0392b,0_6px_16px_rgba(232,168,124,0.30)]",
      "vermillion": "shadow-[0_4px_0_#2c3e50,0_6px_16px_rgba(192,57,43,0.30)]",
      "blue": "shadow-[0_4px_0_#1abc9c,0_6px_16px_rgba(44,62,80,0.30)]",
      "turquoise": "shadow-[0_3px_0_rgba(26,188,156,0.15),0_6px_16px_rgba(26,188,156,0.10)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-in-out",
    "active": "active:translate-y-[2px]",
    "hoverScale": "hover:brightness-110"
  },
  "typography": {
    "heading": "font-serif font-bold tracking-wide",
    "body": "font-serif",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-5xl md:text-7xl lg:text-8xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-14 md:py-20 lg:py-28",
    "container": "px-6 md:px-10 lg:px-14",
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-4 md:gap-5",
      "md": "gap-5 md:gap-6",
      "lg": "gap-6 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#f5f0e1]",
      "secondary": "bg-[#ede5d0]",
      "accent": [
        "bg-[#e8a87c]/15",
        "bg-[#c0392b]/10",
        "bg-[#1abc9c]/10",
        "bg-[#f5d88a]/10"
      ]
    },
    "text": {
      "primary": "text-[#2c3e50]",
      "secondary": "text-[#e8a87c]",
      "muted": "text-[#2c3e50]/45"
    },
    "button": {
      "primary": "text-[#2c3e50] shadow-[0_4px_0_#c0392b,0_6px_16px_rgba(232,168,124,0.30)]",
      "secondary": "text-[#f5f0e1] shadow-[0_4px_0_#1abc9c,0_6px_16px_rgba(44,62,80,0.30)]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "rounded-sm",
      "shadow-[2px_2px_0px",
      "shadow-[3px_3px_0px",
      "shadow-[4px_4px_0px",
      "font-mono",
      "bg-black",
      "bg-[#0a0a1a]",
      "uppercase",
      "rounded-full"
    ],
    "patterns": [
      "^shadow-\\[\\d+px_\\d+px_0px",
      "^font-mono$",
      "^bg-black$",
      "^uppercase$",
      "^rounded-full$"
    ],
    "reasons": {
      "font-mono": "Impressionist Oil uses serif fonts for artistic painterly feel",
      "bg-black": "Impressionist Oil uses warm canvas backgrounds (#f5f0e1), never dark",
      "rounded-none": "Impressionist Oil uses rounded-lg for soft painterly edges",
      "uppercase": "Impressionist Oil uses elegant mixed-case serif, never aggressive uppercase",
      "rounded-full": "Impressionist Oil uses rounded-lg, not fully circular shapes"
    }
  },
  "required": {
    "button": [
      "rounded-lg",
      "font-serif",
      "font-bold",
      "transition-all",
      "duration-300",
      "ease-in-out"
    ],
    "card": [
      "rounded-lg",
      "bg-[#f5f0e1]",
      "border",
      "border-[#e8a87c]/25"
    ],
    "input": [
      "rounded-lg",
      "border-2",
      "border-[#e8a87c]/25",
      "bg-[#f5f0e1]",
      "font-serif",
      "focus:outline-none",
      "focus:border-[#e8a87c]",
      "focus:shadow-[0_0_0_3px_rgba(232,168,124,0.12)]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Impressionist Oil Global Styles */

:root {
  --imp-orange: #e8a87c;
  --imp-canvas: #f5f0e1;
  --imp-vermillion: #c0392b;
  --imp-blue: #2c3e50;
  --imp-turquoise: #1abc9c;
  --imp-gold: #f5d88a;
}

/* Canvas weave texture overlay */
.imp-canvas::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    repeating-linear-gradient(0deg, transparent, transparent 3px, rgba(44,62,80,0.03) 3px, transparent 4px),
    repeating-linear-gradient(90deg, transparent, transparent 3px, rgba(44,62,80,0.02) 3px, transparent 4px);
  opacity: 0.04;
  pointer-events: none;
}

/* Dappled light overlay - scattered radial gradient spots */
.imp-dapple::before {
  content: "";
  position: absolute;
  inset: 0;
  background:
    radial-gradient(circle 80px at 20% 15%, rgba(245,216,138,0.08) 0%, transparent 100%),
    radial-gradient(circle 100px at 45% 10%, rgba(232,168,124,0.06) 0%, transparent 100%),
    radial-gradient(circle 70px at 75% 20%, rgba(245,216,138,0.07) 0%, transparent 100%),
    radial-gradient(circle 90px at 90% 60%, rgba(232,168,124,0.05) 0%, transparent 100%);
  pointer-events: none;
}

/* Brushstroke texture as repeating-linear-gradient */
.imp-brushstroke {
  background-image: repeating-linear-gradient(
    25deg,
    transparent,
    transparent 15px,
    rgba(232,168,124,0.02) 15px,
    transparent 16px
  );
}

/* Brushstroke underline decoration */
.imp-stroke {
  position: relative;
  display: inline-block;
}
.imp-stroke::after {
  content: "";
  position: absolute;
  bottom: -4px;
  left: -5%;
  width: 110%;
  height: 6px;
  background: var(--imp-orange);
  opacity: 0.5;
  border-radius: 50%;
  transform: rotate(-1deg);
}

/* Pointillism dot background */
.imp-dots {
  background-image:
    radial-gradient(circle, var(--imp-orange) 0.8px, transparent 0.8px),
    radial-gradient(circle, var(--imp-vermillion) 0.6px, transparent 0.6px);
  background-size: 12px 12px, 8px 8px;
  background-position: 0 0, 4px 4px;
  opacity: 0.06;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 56,
  "contrast": {
    "score": 42,
    "ratio": 4.19,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#2c3e50",
        "bg": "#f5f0e1",
        "ratio": 9.64,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#e8a87c",
        "bg": "#f5f0e1",
        "ratio": 1.79,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#2c3e50",
        "bg": "#f5f0e1",
        "ratio": 9.64,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#2c3e50",
        "bg": "#ede5d0",
        "ratio": 8.74,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#e8a87c",
        "bg": "#ede5d0",
        "ratio": 1.62,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#2c3e50",
        "bg": "#2c3e50",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#2c3e50",
        "bg": "#e8a87c",
        "ratio": 5.4,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#e8a87c",
        "bg": "#e8a87c",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#2c3e50",
        "bg": "#c0392b",
        "ratio": 2.02,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#e8a87c",
        "bg": "#c0392b",
        "ratio": 2.67,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#2c3e50",
        "bg": "#1abc9c",
        "ratio": 4.56,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#e8a87c",
        "bg": "#1abc9c",
        "ratio": 1.18,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#2c3e50",
        "bg": "#f5d88a",
        "ratio": 7.88,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 4"
      },
      {
        "fg": "#e8a87c",
        "bg": "#f5d88a",
        "ratio": 1.46,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif font-bold tracking-wide",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
