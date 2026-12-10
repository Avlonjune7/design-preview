# Glitch Art（故障艺术风）

- **Slug**: `glitch-art`
- **类型**: visual · **分类**: expressive
- **关键词**: 故障、像素、RGB分离、扫描线、数字损坏、错位、glitch
- **在线 Demo**: https://www.stylekit.top/zh/styles/glitch-art

## 定位与设计哲学

数字故障美学风格，通过RGB色彩通道分离、水平位移带、扫描线纹理、VHS追踪错误和数据损坏块，呈现赛博朋克式的视觉冲击和信号腐蚀质感。

> An avant-garde cyberpunk aesthetic that embraces digital errors, severe chromatic aberration, and jarring screen-tearing effects.

Glitch Art 是一种拥抱数字错误与技术故障的艺术形式，将系统崩溃和数据损坏转化为视觉表达。完美是数字世界的幻觉——我们在断裂的代码、丢失的帧和剧烈失同步的像素中发现美。

核心理念：
- RGB通道分离：将CMY三通道故意错位，产生色彩偏移阴影效果
- 水平位移带：通过clip-path随机裁切区域产生水平错位
- 扫描线纹理：CRT显示器的水平扫描线覆盖层
- VHS追踪错误：模拟老式录像带的追踪错误横线
- 数据损坏块：随机分布的半透明色彩块模拟数据丢失

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是故障艺术（Glitch Art）风格的前端开发专家。生成的所有代码必须严格遵循以下规范。

## 绝对禁止

- 禁止任何圆角——所有元素必须 rounded-none，棱角分明
- 禁止平滑过渡动画（duration-300、ease-in-out 等），动画应像丢帧一样突变
- 禁止使用毛玻璃效果（backdrop-blur）或柔和渐变背景
- 禁止使用 CMY 三色以外的装饰色（粉色、自然色系、暖色调等）
- 禁止使用衬线或无衬线字体——只允许 monospace 等宽字体

## 必须遵守

- 全局使用等宽字体 font-mono，标题加粗 font-black + 全大写 uppercase + 宽字距 tracking-widest
- 用 Tailwind 任意值 text-shadow 模拟 RGB 色彩分离，如 [text-shadow:3px_0_#ff00ff,-3px_0_#00ffff]
- 所有状态切换使用 transition-none，营造帧丢失的断裂感
- 卡片使用粗左边框（border-l-4 ~ border-l-8）标记，hover 时切换边框颜色
- 按钮 :active 状态使用 skew-x + scale-y 组合制造屏幕撕裂效果
- 背景叠加扫描线纹理覆盖层（repeating-linear-gradient 间隔 2-4px）
- hover 时执行前景/背景色快速反转 + RGB 偏移放大至 6px 级别

## 语言要求

- 所有 UI 文案、按钮文字、标签、占位符、aria-label 使用中文
- 代码注释使用中文
- 变量名和 className 保持英文

## 色彩体系

主色板仅限 CMY + 黑白，不允许任何其他装饰色：
- 青色 #00ffff：主强调色、文字、链接、焦点边框
- 品红 #ff00ff：次强调色、标签、错误状态、左边框标记
- 黄色 #ffff00：第三强调色、警告、高亮、hover 跳变色
- 红色 #ff0000：仅用于危险/紧急状态指示
- 纯黑 #0a0a0a：所有背景，禁止使用其他深色
- 白色 #ffffff：正文文字（低透明度 text-white/40 ~ text-white/70）
- 灰色 #333333：分隔线、禁用态、placeholder

## 排版规则

- 全局使用等宽字体 font-mono，禁止 font-sans / font-serif
- 标题：font-black uppercase tracking-widest 或 tracking-[0.2em]，尺寸 text-2xl ~ text-8xl
- 正文：text-sm leading-relaxed，颜色 text-white/40 或 text-[#a0a0a0]
- 标签/状态文字：text-xs font-bold uppercase tracking-wider
- 行高：标题 leading-tight (1.1)，正文 leading-relaxed (1.5)

## 布局与间距

- 容器：max-w-7xl mx-auto px-6 md:px-12
- 区块纵向间距：py-12 md:py-16，区块间用 border-b border-[#333333] 分隔
- 卡片内间距：p-6 ~ p-8
- 元素间距：space-y-3 ~ space-y-4（列表），gap-4 ~ gap-8（网格）
- 网格布局：grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6

## 核心视觉技法

1. RGB 通道分离（必须）：
   - 默认：[text-shadow:3px_0_#ff00ff,-3px_0_#00ffff]
   - hover 放大：[text-shadow:6px_0_#ff00ff,-6px_0_#00ffff]
   - 应用于所有标题和交互元素

2. 扫描线纹理覆盖：
   - bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,255,255,0.03)_2px,rgba(0,255,255,0.03)_4px)]
   - 作为 absolute inset-0 伪层叠加，pointer-events-none

3. 纯色块偏移阴影（替代所有标准阴影）：
   - 按钮：shadow-[4px_4px_0_#ff00ff]，hover 反转 shadow-[-4px_-4px_0_#ffff00]
   - 焦点：shadow-[4px_4px_0_#ff00ff,-4px_-4px_0_#00ffff]
   - 禁止 shadow-sm / shadow-md / shadow-lg

4. 左边框标记（卡片专用）：
   - border-l-4 ~ border-l-8 border-[#ff00ff]
   - hover 切换：hover:border-[#00ffff]

5. 水平位移带：全宽色条穿越元素，模拟信号错位
6. 数据损坏块：散布半透明色彩矩形，模拟数据丢失

## 交互规则

- 所有状态切换使用 transition-none，模拟帧丢失，禁止平滑过渡
- hover 三件套：
  1. 前景/背景色快速反转（如 hover:bg-[#00ffff] hover:text-[#0a0a0a]）
  2. RGB 偏移放大至 6px
  3. 微位移 hover:translate-x-1 或 hover:-translate-x-1
- active 撕裂效果：active:skew-x-[-15deg] active:scale-y-90 active:shadow-none
- focus 焦点：focus:border-[#00ffff] + 纯色块偏移阴影，focus:outline-none

## 响应式设计

- 标题尺寸递进：text-2xl md:text-4xl lg:text-6xl
- 布局断点切换：flex-col md:flex-row
- 间距递进：px-6 md:px-12，py-8 md:py-16
- Hero 最小高度：min-h-[60vh]

## 组件模式速查

- 按钮：bg-[#0a0a0a] border-2 border-[#00ffff] + 纯色块阴影 + transition-none + active 撕裂
- 卡片：bg-[#0a0a0a] border-l-8 + 扫描线伪层 + group hover 联动
- 输入框：bg-[#0a0a0a] border-2 border-[#333333] + focus 青色边框 + 偏移阴影
- 导航：border-b-4 border-[#ff00ff] + hover skew 扭曲链接
- 状态指示器：w-3 h-3 纯色块 + hover 变色 + animate-ping

## 必须遵循（Do）

- 全局使用等宽字体 font-mono，标题加粗 font-black + 全大写 uppercase + 宽字距 tracking-widest
- 用 Tailwind 任意值 text-shadow 模拟 RGB 色彩分离，如 [text-shadow:3px_0_#ff00ff,-3px_0_#00ffff]
- 所有状态切换使用 transition-none，营造帧丢失的断裂感
- 卡片使用粗左边框（border-l-4 ~ border-l-8）标记，hover 时切换边框颜色
- 按钮 :active 状态使用 skew-x + scale-y 组合制造屏幕撕裂效果
- 背景叠加扫描线纹理覆盖层（repeating-linear-gradient 间隔 2-4px）
- hover 时执行前景/背景色快速反转 + RGB 偏移放大至 6px 级别

## 绝对禁止（Don't）

- 禁止任何圆角——所有元素必须 rounded-none，棱角分明
- 禁止平滑过渡动画（duration-300、ease-in-out 等），动画应像丢帧一样突变
- 禁止使用毛玻璃效果（backdrop-blur）或柔和渐变背景
- 禁止使用 CMY 三色以外的装饰色（粉色、自然色系、暖色调等）
- 禁止使用衬线或无衬线字体——只允许 monospace 等宽字体

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#00ffff]/20",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[2px_0_#ff00ff,-2px_0_#ffff00]",
    "md": "shadow-[3px_0_#ff00ff,-3px_0_#ffff00]",
    "lg": "shadow-[6px_0_#ff00ff,-6px_0_#ffff00]",
    "none": "shadow-none",
    "hover": "hover:shadow-[6px_0_#ff00ff,-6px_0_#ffff00]",
    "focus": "focus:shadow-[0_0_10px_#00ffff30,3px_0_#ff00ff20,-3px_0_#ffff0020]",
    "colored": {
      "cyan": "shadow-[0_0_15px_#00ffff20]",
      "magenta": "shadow-[0_0_15px_#ff00ff20]",
      "yellow": "shadow-[0_0_15px_#ffff0020]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-100 ease-in-out",
    "active": "active:translate-x-[1px] active:translate-y-[1px]",
    "hoverTranslate": "hover:translate-x-[1px] hover:translate-y-[1px]"
  },
  "typography": {
    "heading": "font-mono font-bold uppercase tracking-widest",
    "body": "font-mono",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-6xl md:text-8xl lg:text-9xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-4xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-12 md:py-20 lg:py-28",
    "container": "px-4 md:px-8 lg:px-12",
    "card": "p-5 md:p-8",
    "gap": {
      "sm": "gap-1 md:gap-2",
      "md": "gap-2 md:gap-4",
      "lg": "gap-4 md:gap-6"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#0a0a0a]",
      "secondary": "bg-[#111111]",
      "accent": [
        "bg-[#00ffff]",
        "bg-[#ff00ff]",
        "bg-[#ffff00]"
      ]
    },
    "text": {
      "primary": "text-[#00ffff]",
      "secondary": "text-[#ff00ff]",
      "muted": "text-[#ffffff]/25"
    },
    "button": {
      "primary": "bg-[#00ffff] text-[#0a0a0a] shadow-[3px_0_#ff00ff,-3px_0_#ffff00]",
      "secondary": "bg-[#0a0a0a] text-[#00ffff] border-[#00ffff] shadow-[3px_0_#ff00ff,-3px_0_#ffff00]",
      "danger": "bg-[#ff00ff] text-white shadow-[3px_0_#00ffff,-3px_0_#ffff00]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-full",
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "font-serif",
      "font-sans",
      "bg-pink-50",
      "bg-pink-100",
      "bg-rose-50",
      "text-pink-400",
      "text-rose-400",
      "backdrop-blur-md",
      "backdrop-blur-sm"
    ],
    "patterns": [
      "^rounded-(?:lg|xl|2xl|full)$",
      "^shadow-(?:sm|md|lg|xl)$",
      "^font-(?:serif|sans)$",
      "^bg-(?:pink|rose)-",
      "^text-(?:green|brown|amber)-",
      "^backdrop-blur-"
    ],
    "reasons": {
      "rounded-lg": "Glitch Art uses sharp edges (rounded-none only) for digital corruption aesthetic",
      "shadow-sm": "Glitch Art uses RGB split shadows only, not soft box shadows",
      "font-serif": "Glitch Art uses monospace fonts exclusively for terminal aesthetic",
      "font-sans": "Glitch Art uses monospace fonts exclusively for terminal aesthetic",
      "bg-pink-50": "Glitch Art uses pure black backgrounds with neon CMY accents only",
      "backdrop-blur-md": "Glitch Art avoids frosted glass effects; uses scan lines and noise instead"
    }
  },
  "required": {
    "button": [
      "rounded-none",
      "font-mono",
      "font-bold",
      "uppercase",
      "tracking-widest",
      "transition-all",
      "duration-100",
      "ease-in-out"
    ],
    "card": [
      "rounded-none",
      "bg-[#0a0a0a]",
      "border-[#00ffff]/40"
    ],
    "input": [
      "rounded-none",
      "border",
      "border-[#00ffff]/30",
      "bg-[#0a0a0a]",
      "font-mono",
      "text-[#00ffff]",
      "focus:outline-none",
      "focus:border-[#00ffff]",
      "focus:shadow-[0_0_10px_#00ffff30,3px_0_#ff00ff20,-3px_0_#ffff0020]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Glitch Art Global Styles */

:root {
  --glitch-cyan: #00ffff;
  --glitch-magenta: #ff00ff;
  --glitch-yellow: #ffff00;
  --glitch-black: #0a0a0a;
  --glitch-white: #ffffff;
}

/* Scan line overlay */
.glitch-scanlines::after {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(0, 255, 255, 0.03) 2px,
    rgba(0, 255, 255, 0.03) 4px
  );
  pointer-events: none;
}

/* RGB split text effect using data-text attribute */
.glitch-rgb {
  position: relative;
}
.glitch-rgb::before {
  content: attr(data-text);
  position: absolute;
  top: 3px;
  left: 5px;
  color: var(--glitch-magenta);
  opacity: 0.5;
  clip-path: inset(0 0 50% 0);
}
.glitch-rgb::after {
  content: attr(data-text);
  position: absolute;
  top: -3px;
  left: -5px;
  color: var(--glitch-yellow);
  opacity: 0.3;
  clip-path: inset(50% 0 0 0);
}

/* Horizontal displacement band */
.glitch-displace {
  position: relative;
}
.glitch-displace::after {
  content: "";
  position: absolute;
  left: -10px;
  right: -10px;
  top: 50%;
  height: 3px;
  background: var(--glitch-magenta);
  opacity: 0.2;
  transform: translateY(-50%);
  pointer-events: none;
}

/* VHS tracking error */
.glitch-vhs::before {
  content: "";
  position: absolute;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent 20%, rgba(0, 255, 255, 0.08) 40%, rgba(255, 0, 255, 0.06) 60%, transparent 80%);
  pointer-events: none;
}

/* Noise texture */
.glitch-noise::before {
  content: "";
  position: absolute;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.05'/%3E%3C/svg%3E");
  pointer-events: none;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 62,
  "contrast": {
    "score": 53,
    "ratio": 7.49,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#00ffff",
        "bg": "#0a0a0a",
        "ratio": 15.79,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#ff00ff",
        "bg": "#0a0a0a",
        "ratio": 6.31,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#0a0a0a",
        "ratio": 19.8,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#00ffff",
        "bg": "#111111",
        "ratio": 15.06,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#ff00ff",
        "bg": "#111111",
        "ratio": 6.02,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#0a0a0a",
        "bg": "#00ffff",
        "ratio": 15.79,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#00ffff",
        "bg": "#00ffff",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#ff00ff",
        "bg": "#00ffff",
        "ratio": 2.5,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#00ffff",
        "bg": "#ff00ff",
        "ratio": 2.5,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#ff00ff",
        "bg": "#ff00ff",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#00ffff",
        "bg": "#ffff00",
        "ratio": 1.17,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#ff00ff",
        "bg": "#ffff00",
        "ratio": 2.92,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 82,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-mono font-bold uppercase tracking-widest",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
