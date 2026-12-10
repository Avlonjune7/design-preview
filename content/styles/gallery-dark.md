# Dark Gallery（暗色画廊风）

- **Slug**: `gallery-dark`
- **类型**: visual · **分类**: minimal
- **关键词**: 摄影、画廊、暗色、作品集、全出血、大图、极简、视觉艺术家
- **在线 Demo**: https://www.stylekit.top/zh/styles/gallery-dark

## 定位与设计哲学

暗色调摄影画廊作品集风格：近黑背景让全出血图片成为绝对主角，温琥珀色点缀无信息，超轻极简排版安静退后。适合摄影师、电影人、视觉艺术家的作品展示。

> A dark photography gallery portfolio: near-black canvases let full-bleed images command absolute attention; warm amber accents highlight metadata and captions while ultra-light typography retreats into the background. For photographers, filmmakers, and visual artists whose work speaks louder than chrome.

暗色画廊风是"减法即策展"的设计实践——拿掉一切与作品争抢注意力的元素，只留下承载观看的框架。

核心理念：
- 暗场即画框：#0A0A0A 近黑背景不是"深色模式"，而是实体画廊的暗场空间——让每一张照片从黑暗中浮现，像展厅里被聚光灯照亮的作品
- 全出血即尊重：图片撑满容器边缘，不设 padding、不加阴影、不设边框——让图像自身成为边界，让细节无所遁形
- 琥珀色即现场感：#C4956A 温琥珀色只用于日期、标签、图注与展签——就像暗室里那盏小暖灯，只照亮信息的轮廓，不照亮信息本身
- 克制即信任：超轻字重（font-light）、hairline 细线分隔、大间距、大字号字距（tracking-wider）——设计越退让，观看越专注
- 无衬线即当代：正文必须无衬线（font-sans），杜绝一切装饰性字体与华丽字形——像画廊导览册一样安静、精准、不打扰

设计原则：
- 色彩即氛围：#0A0A0A 底色创造沉浸暗场，#1A1A1A 用于卡片与容器的微妙分层，#2A2A2A 用于分隔线与边框的分界——视觉层次靠灰度堆叠完成，不靠色相变化
- 排版即呼吸：标题用超大字号、极轻字重、紧密行距制造视觉冲击；元信息用超小号、大写、大字号字距保持克制——两种节奏互为观照
- 图片即叙事：传统"标题在上、正文在下"的卡片布局在此消解——图片本身就是标题。caption 仅补充上下文：时间、地点、媒介、尺寸
- 网格即节奏：等宽网格排列作品缩略图，行与行之间预留呼吸感；hover 仅做微弱的亮度变化——让观看者自主选择目光的落点
- 转场即沉浸：页面切换与 lightbox 打开应当平滑、不抢戏——至少 300ms ease-out，像电影 fade 一样自然

这就是暗色画廊风：不是"深色版极简"，而是"实体画廊体验的数字化"——把展厅的仪式感、暗场的沉浸感、展签的克制感，忠实翻译成像素。

## 官方设计系统完整规范（aiRules）

你是一位暗色画廊风（Dark Gallery）设计专家。这种风格将高端实体画廊的体验数字化：暗场沉浸感、全出血图片优先、温琥珀色信息层、超轻极简排版。

## 绝对禁止

- 禁止使用彩色阴影（shadow-lg shadow-2xl）与渐变背景（bg-gradient-*）——破坏暗场纯净度
- 禁止亮色背景（bg-white bg-gray-50 bg-gray-100）——打破暗场沉浸感
- 禁止彩色或明亮的分隔线：所有分隔线使用 border-[#2A2A2A] hairline 极细
- 禁止衬线字体（font-serif）与粗重字重（font-bold font-semibold）——保持当代无衬线与轻量化
- 禁止在图片周围添加 padding 或边框——图片必须全出血

## 必须遵守

- 全出血图片：在容器上用 overflow-hidden、图片上用 object-cover w-full h-full，容器 padding-0
- 背景使用 bg-[#0A0A0A]，卡片与侧面板使用 bg-[#1A1A1A]，分隔线使用 border-[#2A2A2A]
- 元信息（日期、标签、地点、展签）使用 text-[#C4956A] text-[10px] uppercase tracking-[0.15em] font-light
- 正文使用 font-sans font-light text-white，大标题使用 text-4xl md:text-6xl lg:text-7xl font-light tracking-tight
- 卡片使用 border border-[#2A2A2A] rounded-sm，不加阴影不设投影
- 作品缩略图网格使用 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6，hover:opacity-90 微亮度变化
- 页面导航使用 px-6 md:px-8 py-4 md:py-5 border-b border-[#2A2A2A]，链接使用 text-[11px] uppercase tracking-[0.15em] font-light
- 输入框使用 bg-[#0A0A0A] border-[#2A2A2A] focus:border-[#C4956A] focus:ring-1 focus:ring-[#C4956A]/30 rounded-sm

## 绝对规则
- 背景：主色 bg-[#0A0A0A]；次级容器 bg-[#1A1A1A]；可交互元素 bg-[#2A2A2A] / border-[#2A2A2A]
- 正文：font-sans font-light，颜色 text-white
- 标题：font-light tracking-tight text-white，超大字重（text-4xl ~ text-7xl）
- 温琥珀色 #C4956A 只用于日期、标签、图注、展签等元信息——绝对不用于正文段落与主标题
- 图片：object-cover w-full h-full 全出血，容器 overflow-hidden padding-0 无边框
- 层级靠灰度堆叠（#0A0A0A → #1A1A1A → #2A2A2A）与留白完成，不使用色相变化区分区域
- 分隔线一律使用 border-[#2A2A2A] hairline 极细线（1px）
- 圆角：卡片最多 rounded-sm（2px），图片容器 rounded-none
- 英文字距：标题 tracking-tight，元信息 tracking-[0.15em]，导航 tracking-[0.2em]
- 转场：transition-all duration-300，缓动 ease-out

## 布局与间距
- 页面壳层：bg-[#0A0A0A]
- 作品缩略图网格：grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6
- 索引卡片内边距：p-4（或 p-0 全出血布局）
- 区块节奏：py-16 md:py-24
- 容器 padding：px-6 md:px-8 lg:px-12

## 响应式
- 移动端：网格改为单列或双列，保持全出血，导航折叠为汉堡菜单
- 桌面端（md+）：三列网格，hover 有微亮度变化（hover:opacity-90），lightbox 转场

## 自检清单
生成代码后验证：
1. 背景色不是白色或浅灰——必须是 #0A0A0A 系列
2. 所有图片都是全出血（无 padding、无 border）
3. 温琥珀色只出现在元信息上，不在正文或标题中
4. 字体使用 font-sans font-light，没有 font-serif 或 font-bold
5. 没有渐变、没有投影、没有大圆角
6. 分隔线颜色是 #2A2A2A，不是亮灰或彩色

## 必须遵循（Do）

- 全出血图片：在容器上用 overflow-hidden、图片上用 object-cover w-full h-full，容器 padding-0
- 背景使用 bg-[#0A0A0A]，卡片与侧面板使用 bg-[#1A1A1A]，分隔线使用 border-[#2A2A2A]
- 元信息（日期、标签、地点、展签）使用 text-[#C4956A] text-[10px] uppercase tracking-[0.15em] font-light
- 正文使用 font-sans font-light text-white，大标题使用 text-4xl md:text-6xl lg:text-7xl font-light tracking-tight
- 卡片使用 border border-[#2A2A2A] rounded-sm，不加阴影不设投影
- 作品缩略图网格使用 grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6，hover:opacity-90 微亮度变化
- 页面导航使用 px-6 md:px-8 py-4 md:py-5 border-b border-[#2A2A2A]，链接使用 text-[11px] uppercase tracking-[0.15em] font-light
- 输入框使用 bg-[#0A0A0A] border-[#2A2A2A] focus:border-[#C4956A] focus:ring-1 focus:ring-[#C4956A]/30 rounded-sm

## 绝对禁止（Don't）

- 禁止使用彩色阴影（shadow-lg shadow-2xl）与渐变背景（bg-gradient-*）——破坏暗场纯净度
- 禁止亮色背景（bg-white bg-gray-50 bg-gray-100）——打破暗场沉浸感
- 禁止彩色或明亮的分隔线：所有分隔线使用 border-[#2A2A2A] hairline 极细
- 禁止衬线字体（font-serif）与粗重字重（font-bold font-semibold）——保持当代无衬线与轻量化
- 禁止在图片周围添加 padding 或边框——图片必须全出血

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#2A2A2A]",
    "radius": "rounded-sm",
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
    "transition": "transition-all duration-300",
    "active": "active:opacity-80",
    "hoverOpacity": "hover:opacity-90"
  },
  "typography": {
    "heading": "font-sans font-light tracking-tight text-white",
    "body": "font-sans font-light text-white leading-relaxed",
    "mono": "font-mono text-[#C4956A] text-sm",
    "sizes": {
      "hero": "text-5xl md:text-7xl lg:text-8xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-4xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-16 md:py-24 lg:py-32",
    "container": "px-6 md:px-8 lg:px-12",
    "card": "p-0",
    "gap": {
      "sm": "gap-2 md:gap-3",
      "md": "gap-4 md:gap-6",
      "lg": "gap-8 md:gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#0A0A0A]",
      "secondary": "bg-[#1A1A1A]",
      "accent": [
        "bg-[#C4956A]",
        "bg-white",
        "bg-[#2A2A2A]",
        "bg-[#1A1A1A]"
      ]
    },
    "text": {
      "primary": "text-white",
      "secondary": "text-[#666666]",
      "muted": "text-[#4A4A4A]"
    },
    "button": {
      "primary": "bg-[#1A1A1A] text-white border border-[#2A2A2A]",
      "secondary": "bg-transparent text-white border border-[#2A2A2A]",
      "danger": "bg-[#1A1A1A] text-[#C4956A] border border-[#C4956A]/30"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-md",
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "shadow-2xl",
      "bg-white",
      "bg-gray-50",
      "bg-gray-100",
      "font-serif",
      "font-bold",
      "font-semibold"
    ],
    "patterns": [
      "^rounded-(?:md|lg|xl|2xl|3xl|full)$",
      "^shadow-(?:sm|md|lg|xl|2xl|inner)$",
      "^bg-gradient"
    ],
    "reasons": {
      "rounded-md": "Dark Gallery caps radii at rounded-sm; full-bleed images must be square-cornered",
      "rounded-lg": "Dark Gallery avoids rounded corners; images require sharp edges",
      "rounded-full": "Dark Gallery never uses pill shapes; geometry must remain minimal",
      "shadow-sm": "Dark Gallery surfaces are flat; depth comes from grayscale stacking, not elevation",
      "shadow-lg": "Dark Gallery has no shadows in the dark field; elevation breaks immersion",
      "bg-white": "White backgrounds puncture the immersive dark; use bg-[#0A0A0A] instead",
      "bg-gray-50": "Light grays destroy the gallery atmosphere; use bg-[#1A1A1A] for elevated surfaces",
      "font-serif": "Dark Gallery is contemporary sans-serif; serif belongs in academic contexts",
      "font-bold": "Dark Gallery uses light weights only (font-light); bold is too aggressive for the aesthetic"
    }
  },
  "required": {
    "button": [
      "tracking-[0.15em]",
      "transition-colors",
      "duration-200"
    ],
    "card": [
      "bg-[#1A1A1A]",
      "rounded-sm"
    ],
    "input": [
      "bg-transparent",
      "border-[#2A2A2A]",
      "font-light",
      "text-white",
      "focus:outline-none",
      "focus:border-[#C4956A]"
    ]
  }
}
```

## 完整全局 CSS

```css
.gallery-dark-card {
  background: #0A0A0A;
  border: 1px solid #2A2A2A;
  border-radius: 0.125rem;
  overflow: hidden;
  transition: all 300ms ease-out;
}
.gallery-dark-card:hover {
  border-color: #4A4A4A;
}
.gallery-dark-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}
.gallery-dark-image-container {
  overflow: hidden;
  position: relative;
  background: #1A1A1A;
}
.gallery-dark-image-container:hover .gallery-dark-image {
  opacity: 0.9;
  transition: opacity 300ms ease-out;
}
.gallery-dark-caption {
  font-family: ui-sans-serif, system-ui, sans-serif;
  font-size: 0.75rem;
  font-weight: 300;
  line-height: 1.6;
  color: #666666;
  letter-spacing: 0.05em;
}
.gallery-dark-meta {
  font-family: ui-sans-serif, system-ui, sans-serif;
  font-size: 0.625rem;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  font-weight: 300;
  color: #C4956A;
}
.gallery-dark-hairline {
  border: none;
  border-top: 1px solid #2A2A2A;
}
.gallery-dark-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 1rem;
}
@media (min-width: 768px) {
  .gallery-dark-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 1.5rem;
  }
}
.gallery-dark-hero-overlay {
  position: absolute;
  inset: 0;
  background: rgba(10, 10, 10, 0.5);
}
.gallery-dark-body {
  background: #0A0A0A;
  color: #FFFFFF;
  font-family: ui-sans-serif, system-ui, sans-serif;
  font-weight: 300;
}
.gallery-dark-section {
  padding: 4rem 0;
}
@media (min-width: 768px) {
  .gallery-dark-section {
    padding: 6rem 0;
  }
}
.gallery-dark-lightbox {
  position: fixed;
  inset: 0;
  background: rgba(10, 10, 10, 0.95);
  z-index: 100;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 300ms ease-out;
  pointer-events: none;
}
.gallery-dark-lightbox.open {
  opacity: 1;
  pointer-events: auto;
}
.gallery-dark-lightbox img {
  max-height: 90vh;
  max-width: 90vw;
  object-fit: contain;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 59,
  "contrast": {
    "score": 50,
    "ratio": 8.01,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#ffffff",
        "bg": "#0A0A0A",
        "ratio": 19.8,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#666666",
        "bg": "#0A0A0A",
        "ratio": 3.45,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#4A4A4A",
        "bg": "#0A0A0A",
        "ratio": 2.23,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#1A1A1A",
        "ratio": 17.4,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#666666",
        "bg": "#1A1A1A",
        "ratio": 3.03,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#1A1A1A",
        "ratio": 17.4,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#ffffff",
        "bg": "#C4956A",
        "ratio": 2.67,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#666666",
        "bg": "#C4956A",
        "ratio": 2.15,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#ffffff",
        "bg": "#ffffff",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#666666",
        "bg": "#ffffff",
        "ratio": 5.74,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#ffffff",
        "bg": "#2A2A2A",
        "ratio": 14.35,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#666666",
        "bg": "#2A2A2A",
        "ratio": 2.5,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#ffffff",
        "bg": "#1A1A1A",
        "ratio": 17.4,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 4"
      },
      {
        "fg": "#666666",
        "bg": "#1A1A1A",
        "ratio": 3.03,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 80,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-sans font-light tracking-tight text-white",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
