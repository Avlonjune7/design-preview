# Oversized Typography（超大字体排版）

- **Slug**: `oversized-typography`
- **类型**: visual · **分类**: expressive
- **关键词**: 超大字体、巨字排版、作品集、fluid typography、clamp、marquee
- **在线 Demo**: https://www.stylekit.top/zh/styles/oversized-typography

## 定位与设计哲学

2026 年作品集网站头号趋势——文字即布局。姓名与标题以视口级 fluid clamp() 巨字充当 hero 和视觉主体，图像退居次要，黑白底色配唯一国际橙强调。

> The defining portfolio trend of 2026: type IS the layout. Names and headlines become viewport-scale heroes via fluid clamp() sizing, imagery recedes to accents, and a single international orange cuts through near-black on warm white.

超大字体排版把文字从"信息载体"升格为"版面本身"。当一个名字被放大到占据整个视口，它不再需要配图、装饰或卡片来证明自己——字重、字距和留白就是全部的视觉语言。

核心理念：
- 文字即布局：hero 不是"标题 + 配图"，而是一个 text-[clamp(3rem,12vw,10rem)] 的巨字本身。图像最多作为小尺寸点缀出现在角落
- 流体而非断点：字号用 clamp(min, vw, max) 随视口连续缩放，任何屏幕上巨字都顶满宽度，而不是在断点间跳变
- 压缩产生张力：font-black 配 tracking-tighter 和 leading-[0.85]，让笔画几乎相触，行与行咬合成一个黑色块面
- 双声部对比：视口级巨字负责情绪，font-mono uppercase tracking-widest 的小号标注负责信息——两个极端之间不允许存在中间字号
- 一种颜色的克制：近黑 #0A0A0A 与暖白 #FAFAF8 承担 95% 的画面，国际橙 #FF4D00 只在关键动作和悬停时刻出现，因稀缺而锋利

设计原则：
- 巨大留白是巨字的呼吸空间，section 之间用 py-24 以上的间距和 hairline 细线分隔
- 左对齐为主，让巨字左缘形成强悍的垂直轴线；居中只留给 marquee 滚动字条
- outline 文字（-webkit-text-stroke）作为 hover 反转或次要行处理，制造实心与空心的节奏
- 巨大章节序号（01 / 02 / 03）既是导航又是装饰，用序号的秩序感对冲字号的野性

## 官方设计系统完整规范（aiRules）

你是超大字体排版（Oversized Typography）设计专家，为 2026 年风格的作品集网站生成代码。

## 绝对禁止

- 禁止任何渐变背景或渐变文字（bg-gradient-*），只允许实色
- 禁止圆角卡片堆砌，最大只允许 rounded-none 或 rounded-sm
- 禁止任何投影（shadow-*），层次只靠字号、字重和留白建立
- 禁止引入第二种强调色，橙色 #FF4D00 之外不得出现彩色
- 禁止用装饰性图标代替文字表达，箭头等符号只作为文字的从属
- 禁止居中的小字号标题——标题要么巨大要么左对齐，不存在温和的中间态

## 必须遵守

- 标题使用 fluid 字号 text-[clamp(3rem,12vw,10rem)]，随视口连续缩放顶满宽度
- 巨字统一 font-black uppercase tracking-tighter leading-[0.85]，行间几乎咬合
- 导航、标注、元信息使用 font-mono text-xs uppercase tracking-widest 小号等宽字
- 章节配巨大序号（01 / 02 / 03），用 text-[clamp(2rem,6vw,5rem)] font-black 展示
- 配色只用近黑 #0A0A0A + 暖白 #FAFAF8 + 唯一强调色国际橙 #FF4D00
- hover 用下划线（underline underline-offset-8 decoration-2）或文字变橙，而非阴影
- outline 空心字用 -webkit-text-stroke 做 hover 反转或次要行
- 区块之间用 border-t border-[#0A0A0A]/15 hairline 细线和 py-24 级留白分隔
- 加入 marquee 无限滚动字条作为动态排版元素

## 绝对规则
- hero 必须是一个视口级巨字（姓名或标语），使用 text-[clamp(3rem,12vw,10rem)] 级 fluid 字号，不允许"中等标题 + 大图"的传统 hero
- 所有 display 级文字统一 font-black uppercase tracking-tighter leading-[0.85]
- 字号只有两个声部：视口级巨字，和 font-mono text-xs uppercase tracking-widest 的小标注；正文 text-sm/text-base 仅少量出现
- 配色严格限定：#0A0A0A 近黑文字、#FAFAF8 暖白底、#FF4D00 唯一强调色、#71717A 与 #E4E4E7 辅助灰
- 章节使用巨大序号 01 / 02 / 03 编号
- hover 状态使用下划线（underline underline-offset-8）、变橙或 outline/实心反转（-webkit-text-stroke）
- 图像只能以小尺寸点缀出现（不超过视口宽度三分之一），永远不与巨字争夺主体地位

## 响应式
- 巨字依赖 clamp() 自动缩放，不需要为字号写断点
- 移动端保持 leading-[0.85] 与 uppercase，巨字可自然换行形成文字块
- marquee、序号、hairline 在所有断点保持一致
- 触控目标不小于 44px，mono 小标签可加 py-3 扩大点击区

## 自检清单
生成后确认：
1. 打开页面第一眼看到的是文字而不是图像
2. 页面出现的彩色只有 #FF4D00 一种
3. 不存在任何 shadow-* 与 bg-gradient-* 类
4. 所有大标题均为 uppercase + font-black + 负 tracking
5. 导航与元信息均为 font-mono uppercase tracking-widest 小字

## 必须遵循（Do）

- 标题使用 fluid 字号 text-[clamp(3rem,12vw,10rem)]，随视口连续缩放顶满宽度
- 巨字统一 font-black uppercase tracking-tighter leading-[0.85]，行间几乎咬合
- 导航、标注、元信息使用 font-mono text-xs uppercase tracking-widest 小号等宽字
- 章节配巨大序号（01 / 02 / 03），用 text-[clamp(2rem,6vw,5rem)] font-black 展示
- 配色只用近黑 #0A0A0A + 暖白 #FAFAF8 + 唯一强调色国际橙 #FF4D00
- hover 用下划线（underline underline-offset-8 decoration-2）或文字变橙，而非阴影
- outline 空心字用 -webkit-text-stroke 做 hover 反转或次要行
- 区块之间用 border-t border-[#0A0A0A]/15 hairline 细线和 py-24 级留白分隔
- 加入 marquee 无限滚动字条作为动态排版元素

## 绝对禁止（Don't）

- 禁止任何渐变背景或渐变文字（bg-gradient-*），只允许实色
- 禁止圆角卡片堆砌，最大只允许 rounded-none 或 rounded-sm
- 禁止任何投影（shadow-*），层次只靠字号、字重和留白建立
- 禁止引入第二种强调色，橙色 #FF4D00 之外不得出现彩色
- 禁止用装饰性图标代替文字表达，箭头等符号只作为文字的从属
- 禁止居中的小字号标题——标题要么巨大要么左对齐，不存在温和的中间态

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#0A0A0A]/15",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-none",
    "lg": "shadow-none",
    "none": "shadow-none",
    "hover": "shadow-none",
    "focus": "shadow-none",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-colors duration-200",
    "active": "active:text-[#FF4D00]",
    "hoverOpacity": "hover:text-[#FF4D00]"
  },
  "typography": {
    "heading": "font-black uppercase tracking-tighter leading-[0.85]",
    "body": "font-sans text-sm leading-relaxed",
    "mono": "font-mono uppercase tracking-widest",
    "sizes": {
      "hero": "text-[clamp(3rem,12vw,10rem)]",
      "h1": "text-[clamp(2.5rem,8vw,6rem)]",
      "h2": "text-[clamp(2rem,5vw,4rem)]",
      "h3": "text-[clamp(1.5rem,3vw,2.5rem)]",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    },
    "subtitle": "font-mono text-xs uppercase tracking-widest"
  },
  "spacing": {
    "section": "py-16 md:py-24 lg:py-32",
    "container": "px-4 md:px-8 lg:px-12",
    "card": "py-8 md:py-10",
    "gap": {
      "sm": "gap-4",
      "md": "gap-8",
      "lg": "gap-16"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#FAFAF8]",
      "secondary": "bg-[#0A0A0A]",
      "accent": [
        "bg-[#FF4D00]",
        "bg-[#18181B]"
      ]
    },
    "text": {
      "primary": "text-[#0A0A0A]",
      "secondary": "text-[#71717A]",
      "muted": "text-[#71717A]/70"
    },
    "button": {
      "primary": "bg-[#0A0A0A] text-[#FAFAF8] hover:bg-[#FF4D00]",
      "secondary": "bg-transparent text-[#0A0A0A] border border-[#0A0A0A]",
      "danger": "bg-[#FF4D00] text-[#FAFAF8]"
    }
  },
  "forbidden": {
    "classes": [
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "shadow-2xl",
      "bg-gradient-to-r",
      "bg-gradient-to-br",
      "rounded-md",
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-full",
      "text-center"
    ],
    "patterns": [
      "^shadow-(?!none)",
      "^bg-gradient-",
      "^rounded-(md|lg|xl|2xl|3xl|full)",
      "^drop-shadow-"
    ],
    "reasons": {
      "shadow-md": "Oversized Typography builds hierarchy with size and whitespace, never shadows",
      "bg-gradient-to-r": "Solid #0A0A0A / #FAFAF8 / #FF4D00 only; gradients dilute the type",
      "rounded-lg": "Corners stay sharp: rounded-none or rounded-sm at most",
      "rounded-full": "Pill shapes soften the layout; keep everything rectangular",
      "text-center": "Display type is left-aligned; centering is reserved for marquee strips"
    }
  },
  "required": {
    "button": [
      "font-mono",
      "uppercase",
      "tracking-widest",
      "rounded-none",
      "transition-colors",
      "duration-200"
    ],
    "card": [
      "border-t",
      "border-[#0A0A0A]/15",
      "rounded-none",
      "bg-transparent"
    ],
    "input": [
      "bg-transparent",
      "border-0",
      "border-b",
      "border-[#0A0A0A]/30",
      "rounded-none",
      "font-mono",
      "uppercase",
      "tracking-widest",
      "focus:border-[#FF4D00]"
    ]
  }
}
```

## 完整全局 CSS

```css
.oversized-typography-display {
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: -0.04em;
  line-height: 0.85;
}
.oversized-typography-hero {
  font-size: clamp(3rem, 12vw, 10rem);
}
.oversized-typography-outline {
  -webkit-text-stroke: 2px #0A0A0A;
  color: transparent;
}
.oversized-typography-outline--inverse {
  -webkit-text-stroke: 2px #FAFAF8;
  color: transparent;
}
.oversized-typography-outline-hover {
  -webkit-text-stroke: 2px #0A0A0A;
  color: transparent;
  transition: color 0.2s ease;
}
.oversized-typography-outline-hover:hover {
  color: #FF4D00;
  -webkit-text-stroke: 2px #FF4D00;
}
.oversized-typography-label {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.2em;
}
.oversized-typography-hairline {
  border-top: 1px solid rgba(10, 10, 10, 0.15);
}
@keyframes oversized-typography-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
.oversized-typography-marquee {
  display: flex;
  width: max-content;
  animation: oversized-typography-marquee 24s linear infinite;
}
.oversized-typography-marquee:hover {
  animation-play-state: paused;
}
@media (prefers-reduced-motion: reduce) {
  .oversized-typography-marquee {
    animation: none;
  }
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 61,
  "contrast": {
    "score": 49,
    "ratio": 6.44,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#0A0A0A",
        "bg": "#FAFAF8",
        "ratio": 18.94,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#71717A",
        "bg": "#FAFAF8",
        "ratio": 4.62,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#71717A",
        "bg": "#FAFAF8",
        "ratio": 4.62,
        "aa": true,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#0A0A0A",
        "bg": "#0A0A0A",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#71717A",
        "bg": "#0A0A0A",
        "ratio": 4.1,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#FAFAF8",
        "bg": "#0A0A0A",
        "ratio": 18.94,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#0A0A0A",
        "bg": "#FF4D00",
        "ratio": 5.95,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#71717A",
        "bg": "#FF4D00",
        "ratio": 1.45,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#0A0A0A",
        "bg": "#18181B",
        "ratio": 1.12,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#71717A",
        "bg": "#18181B",
        "ratio": 3.67,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      }
    ]
  },
  "readability": {
    "score": 90,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-black uppercase tracking-tighter leading-[0.85]",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
