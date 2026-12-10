# Watercolor Art（水彩艺术风）

- **Slug**: `watercolor-art`
- **类型**: visual · **分类**: expressive
- **关键词**: 水彩、晕染、透明、纸张、艺术、笔触、留白
- **在线 Demo**: https://www.stylekit.top/zh/styles/watercolor-art

## 定位与设计哲学

真实水彩画美学，有机的晕染边缘、颜料池化效果、纸张纹理叠加和植物水彩装饰，营造如同手绘水彩画般的自然有机视觉体验。

> Authentic watercolor aesthetics with organic bleeding edges, pigment pooling effects, paper texture overlays, and botanical watercolor accents, creating a natural and organic visual experience reminiscent of hand-painted watercolors.

水彩艺术风格追求真实水彩画的自然有机美学，强调颜料在湿纸上的流动、渗透和池化效果。

核心理念：
- 有机边缘：使用 SVG feTurbulence + feDisplacementMap 模拟真实的水彩渗透边缘
- 颜料池化：颜色在边缘处浓缩变深，中心区域保持透明层叠
- 纸张纹理：温暖的手工纸底色带有微妙的纤维纹理
- 植物装饰：叶片和花朵形态的水彩点缀增添自然气息
- 湿染技法：色彩在湿润表面自然扩散、融合、产生意外之美

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一位专精于水彩艺术风（Watercolor Art）的前端开发专家。生成的所有代码都必须严格遵循以下规范：

## 绝对禁止

- 禁止使用硬边偏移阴影（shadow-[Npx_Npx_0px]）
- 禁止使用粗边框（border-2 以上）
- 禁止使用纯黑背景或高饱和度霓虹色
- 禁止使用等宽字体（font-mono）
- 禁止使用大写文字（uppercase）

## 必须遵守

- 使用超柔和的阴影和极低透明度（0.08-0.18）的边框
- 背景使用纸张纹理叠加（feTurbulence grain overlay）
- 按钮使用 radial-gradient 模拟颜料从中心向边缘池化
- 卡片使用有机边角 rounded-3xl 和极淡的边框
- 采用衬线字体（font-serif）配合宽松字距
- 大量留白，让水彩元素有呼吸空间
- 色彩始终保持透明感，避免实色填充

## 配色方案

主色：
- 玫瑰晕染：#d4a0a0
- 暖调纸张：#faf6f0
- 天蓝：#7bb8d4
- 鼠尾草绿：#8cc5a8
- 薰衣草紫：#c3a0d4
- 赭石金：#e8c87a
- 文字色：#5a3e3e

## 独特元素

- 纸张颗粒纹理叠加（feTurbulence SVG 滤镜）
- 使用 radial-gradient 按钮模拟颜料池化
- 水彩晕染区块背景（多个 radial-gradient 叠加）
- 植物水彩点缀装饰（叶片/花朵形态）
- 有机团状的 border-radius 取值

## 动效与交互规则

- 颜料晕染（Pigment Bloom）：hover 时放弃生硬的 3D translate。核心交互要模拟"水彩渗透"效果——使用与色板同色系、大而柔和的阴影在 hover 时向外扩散（例如 `hover:shadow-[0_10px_40px_rgba(212,160,160,0.5)]`），如同颜料在湿纸上溶解开来。禁止使用 `hover:scale` 或 `hover:-translate-y`。
- 湿纸效果（Damp Paper Effect）：卡片 hover 时轻微改变背景透明度或色调（例如 `bg-[#faf6f0]/80` → `bg-[#faf6f0]/95`），模拟纸张吸收水分的过程。
- 液态迟缓（Liquid Slowness）：水彩流动缓慢，过渡必须足够长：使用 `duration-500` 或 `duration-700` 配合 `ease-in-out`。
- 轻柔按压（Soft Press）：`:active` 状态下不要使用激进的缩小效果，改为添加细微的内阴影（`active:shadow-[inset_0_2px_4px_rgba(90,62,62,0.1)]`），模拟画笔轻轻压在湿润纸面上的触感。

## 必须遵循（Do）

- 使用超柔和的阴影和极低透明度（0.08-0.18）的边框
- 背景使用纸张纹理叠加（feTurbulence grain overlay）
- 按钮使用 radial-gradient 模拟颜料从中心向边缘池化
- 卡片使用有机边角 rounded-3xl 和极淡的边框
- 采用衬线字体（font-serif）配合宽松字距
- 大量留白，让水彩元素有呼吸空间
- 色彩始终保持透明感，避免实色填充

## 绝对禁止（Don't）

- 禁止使用硬边偏移阴影（shadow-[Npx_Npx_0px]）
- 禁止使用粗边框（border-2 以上）
- 禁止使用纯黑背景或高饱和度霓虹色
- 禁止使用等宽字体（font-mono）
- 禁止使用大写文字（uppercase）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#d4a0a0]/15",
    "radius": "rounded-2xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_2px_12px_rgba(212,160,160,0.08)]",
    "md": "shadow-[0_4px_20px_rgba(212,160,160,0.12)]",
    "lg": "shadow-[0_8px_32px_rgba(212,160,160,0.18)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_8px_32px_rgba(212,160,160,0.18)]",
    "focus": "focus:shadow-[0_0_0_3px_rgba(212,160,160,0.10)]",
    "colored": {
      "rose": "shadow-[0_4px_20px_rgba(212,160,160,0.15)]",
      "cerulean": "shadow-[0_4px_20px_rgba(123,184,212,0.15)]",
      "sage": "shadow-[0_4px_20px_rgba(140,197,168,0.15)]",
      "lavender": "shadow-[0_4px_20px_rgba(195,160,212,0.15)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-500 ease-in-out",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-[1.02]",
    "hoverOpacity": "hover:opacity-90"
  },
  "typography": {
    "heading": "font-serif font-semibold tracking-wide",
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
    "section": "py-16 md:py-24 lg:py-32",
    "container": "px-6 md:px-12 lg:px-16",
    "card": "p-6 md:p-8 lg:p-10",
    "gap": {
      "sm": "gap-4 md:gap-5",
      "md": "gap-6 md:gap-8",
      "lg": "gap-8 md:gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#faf6f0]",
      "secondary": "bg-[#f3ede4]",
      "accent": [
        "bg-[#d4a0a0]/15",
        "bg-[#7bb8d4]/15",
        "bg-[#8cc5a8]/15",
        "bg-[#c3a0d4]/15"
      ]
    },
    "text": {
      "primary": "text-[#5a3e3e]",
      "secondary": "text-[#d4a0a0]",
      "muted": "text-[#5a3e3e]/40"
    },
    "button": {
      "primary": "bg-[#d4a0a0] text-[#5a3e3e] shadow-[0_4px_20px_rgba(212,160,160,0.25)]",
      "secondary": "bg-[#7bb8d4]/70 text-[#2a4a5a] shadow-[0_4px_20px_rgba(123,184,212,0.20)]"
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
      "border-2",
      "border-4",
      "uppercase"
    ],
    "patterns": [
      "^shadow-\\[\\d+px_\\d+px_0px",
      "^font-mono$",
      "^bg-black$",
      "^border-[2-4]$",
      "^uppercase$"
    ],
    "reasons": {
      "font-mono": "Watercolor Art uses serif fonts for elegance, not monospace",
      "bg-black": "Watercolor Art uses warm paper backgrounds (#faf6f0), never dark",
      "rounded-none": "Watercolor Art uses soft organic corners (2xl/3xl), never sharp edges",
      "uppercase": "Watercolor Art uses elegant mixed-case, never aggressive uppercase",
      "border-2": "Watercolor Art uses delicate single-pixel borders with low opacity"
    }
  },
  "required": {
    "button": [
      "rounded-2xl",
      "font-serif",
      "transition-all",
      "duration-500",
      "ease-in-out"
    ],
    "card": [
      "rounded-3xl",
      "bg-[#faf6f0]/80",
      "border",
      "border-[#d4a0a0]/15"
    ],
    "input": [
      "rounded-2xl",
      "border",
      "border-[#d4a0a0]/20",
      "bg-[#faf6f0]",
      "font-serif",
      "focus:outline-none",
      "focus:border-[#d4a0a0]/35",
      "focus:shadow-[0_0_0_3px_rgba(212,160,160,0.10)]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Watercolor Art Global Styles */

:root {
  --wc-rose: #d4a0a0;
  --wc-paper: #faf6f0;
  --wc-cerulean: #7bb8d4;
  --wc-sage: #8cc5a8;
  --wc-lavender: #c3a0d4;
  --wc-ochre: #e8c87a;
  --wc-text: #5a3e3e;
}

/* Paper grain texture overlay */
.wc-paper::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='paper'%3E%3CfeTurbulence baseFrequency='0.5' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23paper)' opacity='0.03'/%3E%3C/svg%3E");
  pointer-events: none;
}

/* Watercolor wash section background */
.wc-wash {
  position: relative;
  overflow: hidden;
}
.wc-wash::before {
  content: "";
  position: absolute;
  inset: -20%;
  background: radial-gradient(ellipse at 30% 50%, var(--wc-rose) 0%, transparent 60%),
              radial-gradient(ellipse at 70% 30%, var(--wc-cerulean) 0%, transparent 50%);
  opacity: 0.06;
  pointer-events: none;
}

/* Organic bleeding edge border radius */
.wc-bleed {
  border-radius: 40% 60% 50% 50% / 50% 40% 60% 50%;
}

/* Botanical accent decoration */
.wc-botanical::before {
  content: "";
  position: absolute;
  width: 40px;
  height: 40px;
  background: var(--wc-sage);
  opacity: 0.12;
  border-radius: 0 100% 0 100%;
  filter: blur(4px);
}
@keyframes watercolor-art-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes watercolor-art-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.watercolor-art-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(212, 160, 160, 0.08);
}

.watercolor-art-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.watercolor-art-animate-in {
  animation: watercolor-art-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 47,
  "contrast": {
    "score": 31,
    "ratio": 4.02,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#5a3e3e",
        "bg": "#faf6f0",
        "ratio": 8.89,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#d4a0a0",
        "bg": "#faf6f0",
        "ratio": 2.09,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#5a3e3e",
        "bg": "#faf6f0",
        "ratio": 8.89,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#5a3e3e",
        "bg": "#f3ede4",
        "ratio": 8.23,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#d4a0a0",
        "bg": "#f3ede4",
        "ratio": 1.93,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#5a3e3e",
        "bg": "#d4a0a0",
        "ratio": 4.26,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#5a3e3e",
        "bg": "#d4a0a0",
        "ratio": 4.26,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#d4a0a0",
        "bg": "#d4a0a0",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#5a3e3e",
        "bg": "#7bb8d4",
        "ratio": 4.4,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#d4a0a0",
        "bg": "#7bb8d4",
        "ratio": 1.03,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#5a3e3e",
        "bg": "#8cc5a8",
        "ratio": 4.86,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#d4a0a0",
        "bg": "#8cc5a8",
        "ratio": 1.14,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#5a3e3e",
        "bg": "#c3a0d4",
        "ratio": 4.24,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#d4a0a0",
        "bg": "#c3a0d4",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 85,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif font-semibold tracking-wide",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
