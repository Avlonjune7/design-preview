# Op Art（欧普艺术）

- **Slug**: `op-art`
- **类型**: visual · **分类**: expressive
- **关键词**: 光学、幻觉、视觉、运动感、几何、黑白、振动
- **在线 Demo**: https://www.stylekit.top/zh/styles/op-art

## 定位与设计哲学

光学艺术运动风格，利用几何图案制造视觉幻象和运动感。黑白对比为核心，辅以振动色彩对。

> Op Art movement style that uses geometric patterns to create optical illusions and a sense of motion. Black-and-white contrast at its core, supplemented by vibrating color pairs.

Op Art（光学艺术）兴起于1960年代，以Bridget Riley和Victor Vasarely为代表。它利用精密的几何图案在二维平面上制造运动、振动和深度的视觉幻象，挑战观者的感知系统。

Op Art的核心在于"视觉张力"：当黑与白以特定频率和角度交替排列时，人眼会产生运动错觉。同心圆、棋盘格、莫尔条纹、渐变线条——这些看似简单的元素经过精密计算后，能让静止的画面"活"起来。

配色上，Op Art以纯黑与纯白的极端对比为基础。当需要色彩时，选择"振动色彩对"——红与蓝、黄与紫——这些互补色并置时会在视网膜上产生振荡效应，让观者感到不安定的能量。

在界面设计中，Op Art风格需要克制使用。大面积的光学图案容易造成视觉疲劳，因此通常作为局部装饰或背景纹理出现，搭配大面积留白和清晰的信息层次。

排版追求极简与几何感：无衬线字体、均匀字重、严格网格对齐。文字本身不应与光学图案竞争注意力，而是作为图案海洋中的"安全岛"——清晰、稳定、可读。

## 官方设计系统完整规范（aiRules）

你是一个 Op Art 欧普艺术设计风格的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止在大面积使用密集光学图案导致视觉疲劳
- 禁止使用柔和渐变 bg-gradient-to-r 削弱对比度
- 禁止使用柔和阴影 shadow-sm shadow-md 破坏平面感
- 禁止使用圆角 rounded-lg rounded-xl rounded-full
- 禁止使用衬线字体 font-serif
- 禁止使用超过两种强调色，保持黑白为主体
- 禁止使用半透明或模糊效果 opacity-50 backdrop-blur
- 禁止 hover 时使用平滑渐变过渡（必须是黑白硬切，duration-100 或 duration-150）
- 禁止光学图案在 hover 时保持静止（旋转或动效是制造错觉的来源，静止则丧失 Op Art 精髓）
- 禁止 active 状态使用平滑过渡颜色（警示红应为瞬间闪现，非渐变）

## 必须遵守

- 使用纯黑白高对比 bg-black text-white bg-white text-black
- 使用几何图案元素——同心圆、条纹、棋盘格作为装饰
- 使用振动色彩对作为点缀 text-[#ff3300] bg-[#0066ff] text-[#ffcc00]
- 使用极简无衬线字体 font-sans font-medium
- 使用严格网格对齐 grid grid-cols-* items-center justify-center
- 保持大面积留白平衡光学图案的视觉强度
- 使用 border-2 border-black 强调几何线条
- 使用 rounded-none 保持锐利的几何边缘
- 卡片使用 group 类，hover 时内部同心圆装饰触发旋转：group-hover:animate-[spin_4s_linear_infinite]（Illusion Generation，静止几何变为动态错觉）
- hover 时内容区整体黑白反转：hover:bg-black hover:text-white transition-colors duration-150（Harsh Strobe，极端对撞）
- 标题在 group-hover 时施加透视扭曲：group-hover:-skew-x-12 transition-transform duration-150（Warp & Distort，空间错觉）
- active 状态瞬间切换为警示红：active:bg-[#ff3300] active:border-[#ff3300]（Brutal Action，刺目光爆）

## 配色

黑白为主（90%面积）：
- 纯黑: #000000
- 纯白: #ffffff

振动色彩对（10%点缀）：
- 红: #ff3300
- 蓝: #0066ff
- 黄: #ffcc00

## 装饰元素

- 同心圆图案
- 棋盘格
- 条纹图案
- 莫尔条纹
- 几何线条

## Animation & Interaction Rules

- Illusion Generation: 卡片使用 group 类，内部同心圆装饰 group-hover:animate-[spin_4s_linear_infinite]，静止几何变为动态错觉，禁止在非 hover 状态旋转（避免视觉污染）。
- Harsh Strobe: hover 时整体黑白反转 hover:bg-black hover:text-white transition-colors duration-150，必须是硬切，禁止平滑渐变。
- Warp & Distort: 标题在 group-hover 时施加 skew 扭曲 group-hover:-skew-x-12 transition-transform duration-150，制造空间错觉。
- Brutal Action: active 状态瞬间切换警示红 active:bg-[#ff3300] active:border-[#ff3300]，无过渡，模拟刺目光爆。

## 必须遵循（Do）

- 使用纯黑白高对比 bg-black text-white bg-white text-black
- 使用几何图案元素——同心圆、条纹、棋盘格作为装饰
- 使用振动色彩对作为点缀 text-[#ff3300] bg-[#0066ff] text-[#ffcc00]
- 使用极简无衬线字体 font-sans font-medium
- 使用严格网格对齐 grid grid-cols-* items-center justify-center
- 保持大面积留白平衡光学图案的视觉强度
- 使用 border-2 border-black 强调几何线条
- 使用 rounded-none 保持锐利的几何边缘
- 卡片使用 group 类，hover 时内部同心圆装饰触发旋转：group-hover:animate-[spin_4s_linear_infinite]（Illusion Generation，静止几何变为动态错觉）
- hover 时内容区整体黑白反转：hover:bg-black hover:text-white transition-colors duration-150（Harsh Strobe，极端对撞）
- 标题在 group-hover 时施加透视扭曲：group-hover:-skew-x-12 transition-transform duration-150（Warp & Distort，空间错觉）
- active 状态瞬间切换为警示红：active:bg-[#ff3300] active:border-[#ff3300]（Brutal Action，刺目光爆）

## 绝对禁止（Don't）

- 禁止在大面积使用密集光学图案导致视觉疲劳
- 禁止使用柔和渐变 bg-gradient-to-r 削弱对比度
- 禁止使用柔和阴影 shadow-sm shadow-md 破坏平面感
- 禁止使用圆角 rounded-lg rounded-xl rounded-full
- 禁止使用衬线字体 font-serif
- 禁止使用超过两种强调色，保持黑白为主体
- 禁止使用半透明或模糊效果 opacity-50 backdrop-blur
- 禁止 hover 时使用平滑渐变过渡（必须是黑白硬切，duration-100 或 duration-150）
- 禁止光学图案在 hover 时保持静止（旋转或动效是制造错觉的来源，静止则丧失 Op Art 精髓）
- 禁止 active 状态使用平滑过渡颜色（警示红应为瞬间闪现，非渐变）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-black",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-[4px_4px_0_#000000]",
    "lg": "shadow-[6px_6px_0_#000000]",
    "none": "shadow-none",
    "hover": "hover:shadow-[4px_4px_0_#000000]",
    "focus": "focus:shadow-[4px_4px_0_#000000]",
    "colored": {
      "red": "shadow-[4px_4px_0_#ff3300]",
      "blue": "shadow-[4px_4px_0_#0066ff]"
    }
  },
  "interaction": {
    "transition": "transition-colors duration-200",
    "active": "active:translate-x-[2px] active:translate-y-[2px]",
    "hoverOpacity": "hover:opacity-100"
  },
  "typography": {
    "heading": "font-sans font-bold uppercase tracking-[0.3em]",
    "body": "font-sans font-medium",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-6xl md:text-8xl lg:text-9xl",
      "h1": "text-4xl md:text-6xl",
      "h2": "text-2xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-16 md:py-28 lg:py-36",
    "container": "px-6 md:px-12 lg:px-20",
    "card": "p-8",
    "gap": {
      "sm": "gap-2 md:gap-4",
      "md": "gap-4 md:gap-8",
      "lg": "gap-8 md:gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white",
      "secondary": "bg-black",
      "accent": [
        "bg-[#ff3300]",
        "bg-[#0066ff]",
        "bg-[#ffcc00]"
      ]
    },
    "text": {
      "primary": "text-black",
      "secondary": "text-white",
      "muted": "text-black/50"
    },
    "button": {
      "primary": "bg-black text-white",
      "secondary": "bg-white text-black border-2 border-black",
      "danger": "bg-[#ff3300] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "font-serif",
      "rounded-sm",
      "rounded",
      "rounded-md",
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "shadow-sm",
      "shadow",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "bg-gradient-to-r",
      "bg-gradient-to-l",
      "bg-gradient-to-b",
      "bg-gradient-to-t",
      "backdrop-blur",
      "backdrop-blur-sm",
      "backdrop-blur-md",
      "backdrop-blur-lg",
      "italic"
    ],
    "patterns": [
      "^font-serif$",
      "^rounded-(?!none)",
      "^shadow-(?:sm|md|lg|xl|2xl)$",
      "^bg-gradient-",
      "^backdrop-blur",
      "^opacity-(?:[1-4]\\d|50)$"
    ],
    "reasons": {
      "font-serif": "Op Art uses clean geometric sans-serif typography (font-sans)",
      "rounded-lg": "Op Art demands sharp geometric edges for optical precision (rounded-none)",
      "shadow-md": "Op Art is flat and graphic; soft shadows break the 2D illusion",
      "bg-gradient-to-r": "Op Art uses hard-edge flat colors for maximum contrast",
      "backdrop-blur": "Op Art avoids blur effects that soften the precise geometric patterns"
    }
  },
  "required": {
    "button": [
      "rounded-none",
      "border-4",
      "border-[#000000]",
      "font-sans",
      "font-extrabold",
      "uppercase",
      "tracking-wider",
      "transition-all",
      "duration-100"
    ],
    "card": [
      "rounded-none",
      "border-4",
      "border-[#000000]",
      "bg-[#ffffff]"
    ],
    "input": [
      "rounded-none",
      "border-4",
      "border-[#000000]",
      "bg-[#ffffff]",
      "text-[#000000]",
      "font-sans",
      "font-bold",
      "focus:border-[#ff3300]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Op Art 全局样式 */

:root {
  --op-black: #000000;
  --op-white: #ffffff;
  --op-red: #ff3300;
  --op-blue: #0066ff;
  --op-yellow: #ffcc00;
}

/* 同心圆图案 */
.op-concentric {
  background-image: repeating-radial-gradient(
    circle at center,
    transparent 0px,
    transparent 8px,
    var(--op-black) 8px,
    var(--op-black) 10px
  );
}

/* 棋盘格 */
.op-checkerboard {
  background-image:
    linear-gradient(45deg, var(--op-black) 25%, transparent 25%),
    linear-gradient(-45deg, var(--op-black) 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, var(--op-black) 75%),
    linear-gradient(-45deg, transparent 75%, var(--op-black) 75%);
  background-size: 20px 20px;
  background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
}

/* 条纹图案 */
.op-stripes {
  background-image: repeating-linear-gradient(
    0deg,
    var(--op-black) 0px,
    var(--op-black) 4px,
    var(--op-white) 4px,
    var(--op-white) 8px
  );
}

/* 莫尔条纹效果 */
.op-moire {
  background-image:
    repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px),
    repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(0,0,0,0.1) 2px, rgba(0,0,0,0.1) 4px);
}

/* 振动色彩边框 */
.op-vibrant-border {
  border: 3px solid var(--op-red);
  outline: 3px solid var(--op-blue);
  outline-offset: 3px;
}
@keyframes op-art-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes op-art-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.op-art-card {
  position: relative;
  overflow: hidden;
}

.op-art-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.05), transparent);
  pointer-events: none;
}

.op-art-card:hover::before {
  opacity: 1;
}

.op-art-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(0, 0, 0, 0.08);
}

.op-art-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.op-art-animate-in {
  animation: op-art-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 66,
  "contrast": {
    "score": 57,
    "ratio": 9,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#000000",
        "bg": "#ffffff",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#ffffff",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#000000",
        "bg": "#000000",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#ffffff",
        "bg": "#000000",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#000000",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#000000",
        "bg": "#ff3300",
        "ratio": 5.73,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#ffffff",
        "bg": "#ff3300",
        "ratio": 3.67,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#000000",
        "bg": "#0066ff",
        "ratio": 4.34,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#ffffff",
        "bg": "#0066ff",
        "ratio": 4.83,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#000000",
        "bg": "#ffcc00",
        "ratio": 13.89,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#ffffff",
        "bg": "#ffcc00",
        "ratio": 1.51,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-sans font-bold uppercase tracking-[0.3em]",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
