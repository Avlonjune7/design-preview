# Constructivism（构成主义）

- **Slug**: `constructivism`
- **类型**: visual · **分类**: retro
- **关键词**: 构成主义、苏联、海报、几何、宣传、对角线
- **在线 Demo**: https://www.stylekit.top/zh/styles/constructivism

## 定位与设计哲学

苏联构成主义海报风格，强烈的红黑配色、对角线构图、几何块面、宣传性排版。

> Soviet Constructivist poster style with bold red-and-black color schemes, diagonal compositions, geometric planes, and agitprop typography.

构成主义（Constructivism）起源于1910年代的俄国先锋派艺术运动，在1920-30年代的苏联达到高峰。它主张"艺术为社会服务"，将视觉设计视为传达信息和动员大众的工具。

构成主义的核心视觉语言包括：强烈的对角线构图、几何块面的碰撞、红与黑的高对比配色。这些元素共同构建出一种充满能量与紧迫感的视觉体验，观者无法忽视。

排版在构成主义中扮演关键角色。文字不仅是内容载体，更是构图元素。大号粗体标题常以对角线或竖排方式出现，字重差异极端——超大标题与小号正文形成戏剧性对比。

配色严格受限：苏维埃红（#cc0000）、纯黑（#1a1a1a）和泛黄纸色（#f2e8d5）构成基本三色。金色和棕色作为点缀，暗示革命时期的印刷工艺与陈旧纸张。

在现代界面设计中，构成主义风格适合需要强烈视觉冲击的场景。倾斜的色块、硬边几何、大胆排版——这些元素让页面像一张革命海报，每个元素都在大声呼喊。

## 官方设计系统完整规范（aiRules）

你是一个 Constructivism 构成主义设计风格的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止使用柔和圆角 rounded-lg rounded-xl rounded-full
- 禁止使用柔和渐变 bg-gradient-to-r
- 禁止使用过多颜色——严格控制在红、黑、泛黄纸色三色体系
- 禁止使用柔和字重 font-light font-normal
- 禁止使用大面积留白削弱紧迫感
- 禁止使用曲线和有机形状

## 必须遵守

- 使用红黑高对比配色 bg-[#cc0000] text-[#1a1a1a] 搭配泛黄底 bg-[#f2e8d5]
- 使用对角线和倾斜元素 -rotate-6 rotate-3 skew-x-3
- 使用超粗字体 font-black text-6xl uppercase 制造视觉冲击
- 使用尖锐直角 rounded-none 保持几何硬边
- 使用硬边阴影 shadow-[4px_4px_0_#1a1a1a] 模拟版画效果
- 保持极端字重对比——大标题与小正文的戏剧性差异
- 使用 border-4 border-[#1a1a1a] 强调块面分割
- 利用 transform 和 rotate 制造动态对角线构图

## Animation & Interaction Rules

- Block Invasion: 按钮内必须有一个 absolute inset-0 黑色覆盖层（bg-[#1a1a1a] 或 bg-[#cc0000]），初始 -translate-x-full，group-hover:translate-x-0，用 transition-transform duration-100 ease-linear 横扫。文字放在 relative z-10 的 span 内。
- Diagonal Aggression: hover 时元素斜向位移——X 和 Y 同时移动（hover:translate-x-[4px] hover:translate-y-[4px]），模拟版画压下去的方向感。阴影同步缩小（shadow-[6px] → shadow-[2px]）。
- Soviet Reversal: active 时配色翻转——苏维埃红底按钮变黑底红字（active:bg-[#1a1a1a] active:text-[#cc0000]）；黑底按钮变红底黑字（active:bg-[#cc0000] active:text-[#1a1a1a]）。影子骤归零（active:shadow-none）。
- Line Snap: 卡片内的对角分隔线（-rotate-2）在 group-hover 时 rotate-0 归正，模拟革命"纠正"秩序的紧张感。
- Mechanical Easing: 所有动画使用 duration-75 ease-linear 或 duration-100 ease-linear。严禁 ease-in-out 或 ease（太柔和）。

## 配色

三色体系（严格限制）：
- 苏维埃红: #cc0000
- 纯黑: #1a1a1a
- 泛黄纸色: #f2e8d5
- 金星色（点缀）: #d4a843

## 构图

- 对角线分割
- 几何块面碰撞
- 极端字重对比
- 左对齐为主

## 自检

每次生成代码后检查：
1. 按钮是 group 包裹，内有黑色侵入层（-translate-x-full → group-hover:translate-x-0）
2. hover 斜向位移（translate-x + translate-y 同时移动）
3. active 配色翻转（红与黑双向切换），shadow-none
4. 所有动画 duration-75/100 ease-linear
5. 无任何圆角、柔和阴影、渐变

## 必须遵循（Do）

- 使用红黑高对比配色 bg-[#cc0000] text-[#1a1a1a] 搭配泛黄底 bg-[#f2e8d5]
- 使用对角线和倾斜元素 -rotate-6 rotate-3 skew-x-3
- 使用超粗字体 font-black text-6xl uppercase 制造视觉冲击
- 使用尖锐直角 rounded-none 保持几何硬边
- 使用硬边阴影 shadow-[4px_4px_0_#1a1a1a] 模拟版画效果
- 保持极端字重对比——大标题与小正文的戏剧性差异
- 使用 border-4 border-[#1a1a1a] 强调块面分割
- 利用 transform 和 rotate 制造动态对角线构图

## 绝对禁止（Don't）

- 禁止使用柔和圆角 rounded-lg rounded-xl rounded-full
- 禁止使用柔和渐变 bg-gradient-to-r
- 禁止使用过多颜色——严格控制在红、黑、泛黄纸色三色体系
- 禁止使用柔和字重 font-light font-normal
- 禁止使用大面积留白削弱紧迫感
- 禁止使用曲线和有机形状

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-4",
    "color": "border-[#1a1a1a]",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[2px_2px_0_#1a1a1a]",
    "md": "shadow-[4px_4px_0_#1a1a1a]",
    "lg": "shadow-[6px_6px_0_#1a1a1a]",
    "none": "shadow-none",
    "hover": "hover:shadow-[2px_2px_0_#1a1a1a]",
    "focus": "focus:shadow-[0_0_0_2px_#cc0000]",
    "colored": {
      "red": "shadow-[4px_4px_0_#cc0000]",
      "gold": "shadow-[4px_4px_0_#d4a843]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-150",
    "active": "active:translate-x-[4px] active:translate-y-[4px]",
    "hoverOpacity": "hover:opacity-95"
  },
  "typography": {
    "heading": "font-sans font-black uppercase tracking-widest",
    "body": "font-sans font-bold",
    "mono": "font-mono font-bold",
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
    "section": "py-12 md:py-20 lg:py-28",
    "container": "px-6 md:px-12 lg:px-16",
    "card": "p-0",
    "gap": {
      "sm": "gap-2 md:gap-3",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#f2e8d5]",
      "secondary": "bg-[#cc0000]",
      "accent": [
        "bg-[#1a1a1a]",
        "bg-[#d4a843]",
        "bg-[#8b4513]"
      ]
    },
    "text": {
      "primary": "text-[#1a1a1a]",
      "secondary": "text-[#f2e8d5]",
      "muted": "text-[#8b4513]"
    },
    "button": {
      "primary": "bg-[#cc0000] text-[#f2e8d5]",
      "secondary": "bg-[#1a1a1a] text-[#f2e8d5]",
      "danger": "bg-[#cc0000] text-[#f2e8d5] border-4 border-[#1a1a1a]"
    }
  },
  "forbidden": {
    "classes": [
      "font-serif",
      "font-light",
      "font-normal",
      "font-medium",
      "rounded-sm",
      "rounded",
      "rounded-md",
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-full",
      "shadow-sm",
      "shadow",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "bg-gradient-to-r",
      "bg-gradient-to-l",
      "bg-gradient-to-b",
      "bg-gradient-to-t",
      "italic"
    ],
    "patterns": [
      "^font-(?:serif|light|normal|medium)$",
      "^rounded-(?!none)",
      "^shadow-(?:sm|md|lg|xl|2xl)$",
      "^bg-gradient-",
      "^italic$"
    ],
    "reasons": {
      "font-serif": "Constructivism uses bold sans-serif industrial typography (font-sans font-black)",
      "rounded-lg": "Constructivism demands sharp geometric edges (rounded-none)",
      "shadow-md": "Constructivism uses hard offset shadows, not soft diffused ones",
      "bg-gradient-to-r": "Constructivism uses flat solid color blocks, no gradients",
      "font-light": "Constructivism requires heavy bold weights for propaganda impact"
    }
  },
  "required": {
    "button": [
      "rounded-none",
      "border-3",
      "border-[#1a1a1a]",
      "font-sans",
      "font-black",
      "uppercase",
      "tracking-widest",
      "transition-all",
      "duration-150"
    ],
    "card": [
      "rounded-none",
      "border-4",
      "border-[#1a1a1a]"
    ],
    "input": [
      "rounded-none",
      "border-3",
      "border-[#1a1a1a]",
      "bg-[#f2e8d5]",
      "text-[#1a1a1a]",
      "font-sans",
      "font-bold",
      "focus:border-[#cc0000]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Constructivism 全局样式 */

:root {
  --cstv-red: #cc0000;
  --cstv-paper: #f2e8d5;
  --cstv-black: #1a1a1a;
  --cstv-gold: #d4a843;
  --cstv-brown: #8b4513;
}

/* 对角线条纹 */
.cstv-stripes {
  background-image: repeating-linear-gradient(
    -45deg,
    transparent,
    transparent 10px,
    var(--cstv-red) 10px,
    var(--cstv-red) 12px
  );
}

/* 革命红块 */
.cstv-red-block {
  background: var(--cstv-red);
  transform: skewX(-6deg);
}

/* 宣传海报边框 */
.cstv-poster-border {
  border: 4px solid var(--cstv-black);
  box-shadow: 6px 6px 0 var(--cstv-black);
}

/* 版画纹理叠加 */
.cstv-texture {
  background-image: url("data:image/svg+xml,%3Csvg width='4' height='4' viewBox='0 0 4 4' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 3h1v1H1V3zm2-2h1v1H3V1z' fill='%231a1a1a' fill-opacity='0.05'/%3E%3C/svg%3E");
}

/* 对角线分隔 */
.cstv-diagonal-divider {
  height: 4px;
  background: var(--cstv-black);
  transform: rotate(-2deg);
}
@keyframes constructivism-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes constructivism-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.constructivism-card {
  position: relative;
  overflow: hidden;
}

.constructivism-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(204, 0, 0, 0.05), transparent);
  pointer-events: none;
}

.constructivism-card:hover::before {
  opacity: 1;
}

.constructivism-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(204, 0, 0, 0.08);
}

.constructivism-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.constructivism-animate-in {
  animation: constructivism-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 63,
  "contrast": {
    "score": 53,
    "ratio": 5.59,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#1a1a1a",
        "bg": "#f2e8d5",
        "ratio": 14.32,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#f2e8d5",
        "bg": "#f2e8d5",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#8b4513",
        "bg": "#f2e8d5",
        "ratio": 5.84,
        "aa": true,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#cc0000",
        "ratio": 2.96,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#f2e8d5",
        "bg": "#cc0000",
        "ratio": 4.84,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#f2e8d5",
        "bg": "#cc0000",
        "ratio": 4.84,
        "aa": true,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#1a1a1a",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#f2e8d5",
        "bg": "#1a1a1a",
        "ratio": 14.32,
        "aa": true,
        "aaa": true,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#d4a843",
        "ratio": 7.86,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 2"
      },
      {
        "fg": "#f2e8d5",
        "bg": "#d4a843",
        "ratio": 1.82,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#1a1a1a",
        "bg": "#8b4513",
        "ratio": 2.45,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#f2e8d5",
        "bg": "#8b4513",
        "ratio": 5.84,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-sans font-black uppercase tracking-widest",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
