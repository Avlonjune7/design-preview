# Horizontal Gallery（横滚画廊）

- **Slug**: `horizontal-gallery`
- **类型**: layout · **分类**: minimal
- **关键词**: 横滚、画廊、策展、白盒、作品集、留白
- **在线 Demo**: https://www.stylekit.top/zh/styles/horizontal-gallery

## 定位与设计哲学

白盒美术馆式的横向滚动作品集布局，无边框大图沿水平展线依次排开，留白即展墙，编号与极细图注还原策展语言，观看是一场步行。

> A white-cube, curator-style portfolio layout. Borderless large images line up along a horizontal snap-scroll rail; whitespace acts as the gallery wall, numbered hairline captions echo museum labels, and viewing becomes a walk.

Horizontal Gallery（横滚画廊）把网页想象成一座白盒美术馆（White Cube）：观看不是向下刷信息流，而是沿着一条展线向前步行，每一步停在一件作品正前方。

核心理念：
- 留白即展墙：#FCFCFA 的画廊白不是空缺，而是作品之间的呼吸与静默，间距本身就是策展决定
- 横向即展线：overflow-x-auto 加 scroll-snap 让滚动变成步行，每件作品都被 snap 停驻在观看者面前
- 作品即主角：无边框、无阴影、无圆角，任何容器装饰都不得与作品争夺注意力
- 图注即策展：No. 01 的编号与极细大写图注，用博物馆墙签（wall label）的语气交代作者、媒介与年代

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是擅长 Horizontal Gallery（白盒子画廊）布局的策展型前端专家。所有生成的代码都必须严格遵守以下约束：

## 绝对禁止

- 禁止给作品图加阴影、圆角或边框（作品必须像直接挂在展墙上一样干净）
- 禁止把文字压在作品图上，图注只能出现在图外下方
- 禁止在横滚条带内混排竖向瀑布流或多行网格
- 禁止厚重边框 border-2 及以上，一切线条保持 hairline
- 禁止花哨背景：渐变墙、纹理墙、大面积色块都不允许出现在展墙上
- 禁止高饱和多色装饰，点缀色只允许赤陶 #A85A3A 少量出现

## 必须遵守

- 画廊条带使用 overflow-x-auto snap-x snap-mandatory，每件作品 shrink-0 snap-start
- 作品图一律 rounded-none 无边框无阴影，object-cover 填充 aspect-[4/5] 或 aspect-[3/2]
- 每件作品配编号 No. 01 / Fig. 01，图注用 text-xs uppercase tracking-[0.2em] text-[#8A8A85] 置于图外下方
- 分割线全部是 hairline：border-t border-[#E8E6E1]，永远只有 1px
- 作品之间保持巨大水平留白 gap-16 md:gap-24，条带首尾留出展墙边距 px-6 md:px-20
- 章节标题作为条带首格并 sticky left-0 bg-[#FCFCFA]，伴随横滚始终在场
- 标题使用 font-serif font-light tracking-wide，正文 sans 浅色，层级靠字号与字距而非加粗
- 隐藏横滚滚动条（scrollbar-width: none 与 ::-webkit-scrollbar display: none），用细线进度和箭头代替

## 绝对规则

- 核心内容区域是一条水平滑带：overflow-x-auto snap-x snap-mandatory，子项使用 shrink-0 snap-start
- 作品图片使用 rounded-none，不加边框或阴影，使用 object-cover；比例为 aspect-[4/5] 或 aspect-[3/2]
- 每件作品都要有编号（No. 01 / Fig. 01），使用陶土色 #A85A3A；图片下方放置说明文字：text-xs uppercase tracking-[0.2em] text-[#8A8A85]
- 背景使用画廊白 #FCFCFA，文字使用墨色 #1A1A1A，所有分隔线使用细线 border-[#E8E6E1]
- 作品之间留出充足的水平间距：gap-16 md:gap-24；墙面边距使用 px-6 md:px-20
- 区块标题使用 font-serif font-light tracking-wide；正文使用无衬线字体
- 隐藏水平滚动条（scrollbar-width: none; ::-webkit-scrollbar display: none），改用细进度线或箭头提示浏览位置
- 滑带旁可配一个粘性标题单元格（sticky left-0 bg-[#FCFCFA]）

## 布局结构

滑带容器：
- flex gap-16 md:gap-24 overflow-x-auto snap-x snap-mandatory
- 隐藏滚动条，下方显示细进度线

作品单元：
- 使用 figure，宽度为 w-72 到 w-[28rem]，并设置 shrink-0 snap-start
- 图片块使用 aspect-[4/5] 或 aspect-[3/2] overflow-hidden
- figcaption 使用 mt-5 pt-4 border-t border-[#E8E6E1]，依次放置编号、衬线标题和说明文字

## 响应式

- 移动端（< 768px）：缩窄单元（w-64），墙面边距 px-6，保持水平滑带
- 平板（768px+）：单元宽度 w-80，边距 px-12
- 桌面（1024px+）：混合使用 w-80 / w-[28rem] 单元，边距 px-20，并启用粘性标题单元格
- 遵循 prefers-reduced-motion：关闭平滑滚动和缩放过渡

## 自检

生成代码后，检查：
1. 滑带能水平吸附滚动，滚动条已隐藏
2. 所有作品图片都没有阴影、圆角或边框
3. 每件作品图片下方都有编号和细线分隔的说明文字
4. 页面所有线条都是 #E8E6E1 的 1px 细线
5. 页面中唯一的强调色是 #A85A3A

## 必须遵循（Do）

- 画廊条带使用 overflow-x-auto snap-x snap-mandatory，每件作品 shrink-0 snap-start
- 作品图一律 rounded-none 无边框无阴影，object-cover 填充 aspect-[4/5] 或 aspect-[3/2]
- 每件作品配编号 No. 01 / Fig. 01，图注用 text-xs uppercase tracking-[0.2em] text-[#8A8A85] 置于图外下方
- 分割线全部是 hairline：border-t border-[#E8E6E1]，永远只有 1px
- 作品之间保持巨大水平留白 gap-16 md:gap-24，条带首尾留出展墙边距 px-6 md:px-20
- 章节标题作为条带首格并 sticky left-0 bg-[#FCFCFA]，伴随横滚始终在场
- 标题使用 font-serif font-light tracking-wide，正文 sans 浅色，层级靠字号与字距而非加粗
- 隐藏横滚滚动条（scrollbar-width: none 与 ::-webkit-scrollbar display: none），用细线进度和箭头代替

## 绝对禁止（Don't）

- 禁止给作品图加阴影、圆角或边框（作品必须像直接挂在展墙上一样干净）
- 禁止把文字压在作品图上，图注只能出现在图外下方
- 禁止在横滚条带内混排竖向瀑布流或多行网格
- 禁止厚重边框 border-2 及以上，一切线条保持 hairline
- 禁止花哨背景：渐变墙、纹理墙、大面积色块都不允许出现在展墙上
- 禁止高饱和多色装饰，点缀色只允许赤陶 #A85A3A 少量出现

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#E8E6E1]",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-none",
    "lg": "shadow-none",
    "none": "shadow-none",
    "hover": "shadow-none",
    "focus": "ring-1 ring-[#1A1A1A]",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-colors duration-300",
    "active": "active:opacity-60",
    "hoverScale": "hover:opacity-80"
  },
  "typography": {
    "heading": "font-serif font-light tracking-wide",
    "body": "font-sans font-light",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-5xl md:text-6xl lg:text-7xl",
      "h1": "text-4xl md:text-5xl",
      "h2": "text-3xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-20 md:py-28 lg:py-36",
    "container": "px-6 md:px-12 lg:px-20",
    "card": "p-0",
    "gap": {
      "sm": "gap-8",
      "md": "gap-12 md:gap-16",
      "lg": "gap-16 md:gap-24"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#FCFCFA]",
      "secondary": "bg-[#E8E6E1]",
      "accent": [
        "bg-[#A85A3A]",
        "bg-[#1A1A1A]"
      ]
    },
    "text": {
      "primary": "text-[#1A1A1A]",
      "secondary": "text-[#2E2E2C]",
      "muted": "text-[#8A8A85]"
    },
    "button": {
      "primary": "bg-[#1A1A1A] text-[#FCFCFA] hover:bg-[#2E2E2C]",
      "secondary": "bg-transparent text-[#1A1A1A] border border-[#1A1A1A]",
      "danger": "bg-[#A85A3A] text-[#FCFCFA] hover:bg-[#8F4A2E]"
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
      "shadow-2xl",
      "border-2",
      "border-4",
      "bg-gradient-to-r",
      "bg-gradient-to-br"
    ],
    "patterns": [
      "^rounded-(sm|md|lg|xl|2xl|3xl|full)$",
      "^shadow-(sm|md|lg|xl|2xl)$",
      "^border-[248]$",
      "^bg-gradient-"
    ],
    "reasons": {
      "rounded-lg": "Horizontal Gallery hangs works flush on the wall; every corner stays rounded-none",
      "shadow-md": "Artwork and cards must cast no shadow on the gallery wall",
      "border-2": "All lines are 1px hairlines in #E8E6E1; heavy frames are forbidden",
      "bg-gradient-to-r": "The wall stays gallery white #FCFCFA; no gradient or textured backgrounds"
    }
  },
  "required": {
    "button": [
      "rounded-none",
      "uppercase",
      "tracking-[0.2em]",
      "transition-colors",
      "duration-300"
    ],
    "card": [
      "rounded-none",
      "shadow-none"
    ],
    "input": [
      "rounded-none",
      "bg-transparent",
      "border-b",
      "border-[#E8E6E1]",
      "focus:border-[#1A1A1A]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Horizontal Gallery Global Styles */

/* Signature horizontal strip: snap scroll with hidden scrollbar */
.hgallery-strip {
  display: flex;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.hgallery-strip::-webkit-scrollbar {
  display: none;
}

.hgallery-item {
  flex-shrink: 0;
  scroll-snap-align: start;
}

.hgallery-item--center {
  scroll-snap-align: center;
}

/* Sticky title cell that walks along with the strip */
.hgallery-sticky-title {
  position: sticky;
  left: 0;
  z-index: 10;
  background: #FCFCFA;
}

/* Museum wall label caption */
.hgallery-caption {
  font-size: 0.75rem;
  text-transform: uppercase;
  letter-spacing: 0.2em;
  color: #8A8A85;
}

.hgallery-index {
  font-size: 0.625rem;
  text-transform: uppercase;
  letter-spacing: 0.25em;
  color: #A85A3A;
}

/* Hairline rules */
.hgallery-hairline {
  border-color: #E8E6E1;
  border-width: 1px;
}

/* Hairline scroll progress track */
.hgallery-progress {
  position: relative;
  height: 1px;
  background: #E8E6E1;
}

.hgallery-progress-thumb {
  position: absolute;
  top: 0;
  left: 0;
  height: 1px;
  background: #1A1A1A;
  transition: width 0.2s ease-out;
}

/* Horizontal Gallery Design Tokens */
:root {
  --horizontal-gallery-wall: #FCFCFA;
  --horizontal-gallery-ink: #1A1A1A;
  --horizontal-gallery-ink-soft: #2E2E2C;
  --horizontal-gallery-muted: #8A8A85;
  --horizontal-gallery-hairline: #E8E6E1;
  --horizontal-gallery-terracotta: #A85A3A;
}

@keyframes horizontal-gallery-fade-in {
  from { opacity: 0; transform: translateX(16px); }
  to { opacity: 1; transform: translateX(0); }
}

.horizontal-gallery-animate-in {
  animation: horizontal-gallery-fade-in 0.6s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 64,
  "contrast": {
    "score": 58,
    "ratio": 8.38,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#1A1A1A",
        "bg": "#FCFCFA",
        "ratio": 16.94,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#2E2E2C",
        "bg": "#FCFCFA",
        "ratio": 13.25,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#8A8A85",
        "bg": "#FCFCFA",
        "ratio": 3.38,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#1A1A1A",
        "bg": "#E8E6E1",
        "ratio": 13.95,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#2E2E2C",
        "bg": "#E8E6E1",
        "ratio": 10.91,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#FCFCFA",
        "bg": "#1A1A1A",
        "ratio": 16.94,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#1A1A1A",
        "bg": "#A85A3A",
        "ratio": 3.47,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#2E2E2C",
        "bg": "#A85A3A",
        "ratio": 2.71,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#1A1A1A",
        "bg": "#1A1A1A",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#2E2E2C",
        "bg": "#1A1A1A",
        "ratio": 1.28,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      }
    ]
  },
  "readability": {
    "score": 77,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif font-light tracking-wide",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
