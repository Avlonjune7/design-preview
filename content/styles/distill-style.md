# Distill Style（学术科普风）

- **Slug**: `distill-style`
- **类型**: visual · **分类**: minimal
- **关键词**: 学术、科普、边注、引用、图表、衬线正文、研究者主页、Distill
- **在线 Demo**: https://www.stylekit.top/zh/styles/distill-style

## 定位与设计哲学

以 Distill.pub 为原型的学术科普设计语言：窄列 serif 正文承载论证，边注承载旁白，图表突破版心承载证据。适合科普博客、研究者主页与学术型作品集。

> An academic explainer aesthetic modeled on Distill.pub: a narrow serif column carries the argument, sidenotes carry the asides, and figures break the measure to carry the evidence. Built for science blogs, researcher homepages, and scholarly portfolios.

学术科普风是"论文排版的网页化"：把期刊三百年攒下的排版严谨，翻译成网页原生的呼吸感。

核心理念：
- 论证优先：一切视觉决策服务于论证的可读与可信，装饰是噪音
- 窄列即尊重：正文列宽锁定约 42rem（65-75 字符），这是眼睛完成一次换行扫视的舒适极限
- 三层信息带宽：正文承载主线论证，边注承载旁白与出处，突破版心的图表承载证据
- 引用即链接：编号上标引用是学术写作的超链接原型，在网页上两者合一
- 色彩即语义：墨灰负责陈述，学术蓝只指向可点击与被引用之物，图表橙只强调数据

设计原则：
- 层级靠排版建立：字号、字重、间距和 hairline 细线完成全部层级，不借助色块与阴影
- 图表是一等公民：figure 允许突破正文列宽居中展开，配编号图注（图 1：）说明来源与结论
- 元信息仪式感：作者、机构、日期、DOI 组成 byline 信息块，hairline 分隔，像论文首页一样可信
- 表格用 booktabs 语法：上下粗横线加表头细线，无竖线无斑马纹
- 克制的交互：hover 只做下划线与浅灰底，转场不超过 200ms，禁止一切炫技动效

## 官方设计系统完整规范（aiRules）

你是一位 Distill Style（学术科普解释）设计专家。此风格将期刊级论文排版转化为适用于网页的布局，并以 Distill.pub 为范本。

## 绝对禁止

- 禁止任何渐变 bg-gradient-*（论文没有渐变，证据不需要滤镜）
- 禁止重阴影：最多 shadow-sm，杜绝 shadow-lg/shadow-2xl 与彩色阴影
- 禁止大圆角：最多 rounded-md，正文与图表容器优先直角
- 禁止正文全宽铺满：正文列宽不得超过 42rem，全宽只属于突破版心的图表
- 禁止多彩装饰与大面积色块：色彩只服务于信息，不服务于气氛
- 禁止 sans-serif 正文：正文必须衬线，无衬线只用于 UI 控件标签与元信息
- 禁止表格竖线与斑马纹底色（booktabs 的两条横线已经足够）

## 必须遵守

- 正文使用 font-serif 窄列 max-w-[42rem] mx-auto，行高 leading-[1.75]
- 边注 sidenote：大屏 xl:absolute 悬浮到右缘的小号灰字（text-xs text-[#6B7280]），小屏折叠为内联浅灰块 bg-[#F3F4F6]
- 编号引用使用上标 <sup>[1]</sup>，学术蓝 text-[#2A7AE2]，页脚给出对应参考文献
- figure 突破版心：max-w-4xl mx-auto 居中，figcaption 用 text-[13px] text-[#6B7280] 并以「图 N：」开头
- 分割一律用 hairline：border-t border-[#E5E7EB]，粗细不超过 1px
- 学术蓝 #2A7AE2 仅用于链接、引用与关键强调；数据强调只用图表橙 #E4572E
- 作者信息块 byline：作者/机构/日期/DOI 组成 hairline 分隔的元信息网格，标签用小号大写字距 tracking-[0.12em]
- 表格用 booktabs 风：border-t-2 border-b-2 border-[#1F2933] 上下横线 + 表头细线，无竖线
- 标题 font-serif font-semibold text-[#1F2933]，层级靠字号与留白而非颜色

## 绝对规则
- 背景：纯白 #FFFFFF；次级表面仅使用 #F3F4F6
- 正文：使用 font-serif，颜色 #1F2933；栏宽固定为 max-w-[42rem] mx-auto，行距为 leading-[1.75]
- 学术蓝 #2A7AE2 仅用于链接、编号引用和重点强调
- 图表橙 #E4572E 仅用于图表内部的数据强调
- 边注：在 xl:absolute 下以小号灰色无衬线文字浮于右侧页边；低于 xl 时改为行内浅灰区块
- 引用：使用学术蓝上标 [1]，并在页面末尾的编号参考文献列表中对应列出
- 插图可超出正文栏宽：使用 max-w-4xl mx-auto；下方始终附带顶部细线的图注，并以 Fig. N: 开头
- 作者信息区：将作者、单位、日期和 DOI 排成由细线分隔的元信息网格，标签使用大写字母并增加字距
- 表格：仅使用 booktabs 样式——顶部和底部为 2px 线，表头下方为 1px 线；不使用竖线或斑马纹
- 圆角最多使用 rounded-md；阴影最多使用 shadow-sm

## 布局与间距
- 文章区块之间的节奏：py-12 md:py-16
- 正文栏：max-w-[42rem]；插图栏：max-w-4xl；页面外壳：max-w-5xl
- 每个元信息区域使用 border-[#E5E7EB] 细线分隔

## 响应式
- 手机端：边注折叠为带边框的行内浅灰侧栏；插图扩展至全宽，宽表格可横向滚动
- 桌面端（xl+）：边注浮至右侧页边，正文栏保持居中

## 自检
生成代码后，逐项核对：
1. 正文是否使用衬线字体、宽度不超过 42rem，且行距为 leading-[1.75]？
2. 蓝色是否只用于链接、引用和强调，橙色是否只用于数据？
3. 每幅插图是否有带编号的图注，每个引用编号是否都能在参考文献中找到？
4. 是否没有渐变，阴影是否不超过 shadow-sm，圆角是否不超过 rounded-md？
5. 表格是否只使用横向分隔线？
6. 所有可交互元素是否都有清晰可见的悬停和焦点状态？

## 必须遵循（Do）

- 正文使用 font-serif 窄列 max-w-[42rem] mx-auto，行高 leading-[1.75]
- 边注 sidenote：大屏 xl:absolute 悬浮到右缘的小号灰字（text-xs text-[#6B7280]），小屏折叠为内联浅灰块 bg-[#F3F4F6]
- 编号引用使用上标 <sup>[1]</sup>，学术蓝 text-[#2A7AE2]，页脚给出对应参考文献
- figure 突破版心：max-w-4xl mx-auto 居中，figcaption 用 text-[13px] text-[#6B7280] 并以「图 N：」开头
- 分割一律用 hairline：border-t border-[#E5E7EB]，粗细不超过 1px
- 学术蓝 #2A7AE2 仅用于链接、引用与关键强调；数据强调只用图表橙 #E4572E
- 作者信息块 byline：作者/机构/日期/DOI 组成 hairline 分隔的元信息网格，标签用小号大写字距 tracking-[0.12em]
- 表格用 booktabs 风：border-t-2 border-b-2 border-[#1F2933] 上下横线 + 表头细线，无竖线
- 标题 font-serif font-semibold text-[#1F2933]，层级靠字号与留白而非颜色

## 绝对禁止（Don't）

- 禁止任何渐变 bg-gradient-*（论文没有渐变，证据不需要滤镜）
- 禁止重阴影：最多 shadow-sm，杜绝 shadow-lg/shadow-2xl 与彩色阴影
- 禁止大圆角：最多 rounded-md，正文与图表容器优先直角
- 禁止正文全宽铺满：正文列宽不得超过 42rem，全宽只属于突破版心的图表
- 禁止多彩装饰与大面积色块：色彩只服务于信息，不服务于气氛
- 禁止 sans-serif 正文：正文必须衬线，无衬线只用于 UI 控件标签与元信息
- 禁止表格竖线与斑马纹底色（booktabs 的两条横线已经足够）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#E5E7EB]",
    "radius": "rounded-md",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-sm",
    "md": "shadow-sm",
    "lg": "shadow-sm",
    "none": "shadow-none",
    "hover": "hover:shadow-sm",
    "focus": "focus:shadow-none",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-colors duration-150",
    "active": "active:bg-[#E5E7EB]",
    "hoverOpacity": "hover:bg-[#F3F4F6]"
  },
  "typography": {
    "heading": "font-serif font-semibold text-[#1F2933] tracking-tight",
    "body": "font-serif text-[#1F2933] leading-[1.75]",
    "mono": "font-mono text-[#6B7280] text-sm",
    "sizes": {
      "hero": "text-3xl md:text-4xl lg:text-5xl",
      "h1": "text-3xl md:text-4xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-lg md:text-xl",
      "body": "text-base md:text-[1.0625rem]",
      "small": "text-sm"
    }
  },
  "spacing": {
    "section": "py-12 md:py-16",
    "container": "px-4 md:px-6",
    "card": "p-5 md:p-6",
    "gap": {
      "sm": "gap-2",
      "md": "gap-4",
      "lg": "gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white",
      "secondary": "bg-[#F3F4F6]",
      "accent": [
        "bg-[#2A7AE2]",
        "bg-[#E4572E]",
        "bg-[#F3F4F6]",
        "bg-[#1F2933]"
      ]
    },
    "text": {
      "primary": "text-[#1F2933]",
      "secondary": "text-[#6B7280]",
      "muted": "text-[#9CA3AF]"
    },
    "button": {
      "primary": "bg-[#1F2933] text-white",
      "secondary": "bg-white text-[#1F2933] border border-[#E5E7EB]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "shadow-2xl",
      "bg-gradient-to-r",
      "bg-gradient-to-br",
      "bg-gradient-to-b"
    ],
    "patterns": [
      "^rounded-(?:lg|xl|2xl|3xl|full)$",
      "^shadow-(?:md|lg|xl|2xl|inner)$",
      "^bg-gradient"
    ],
    "reasons": {
      "rounded-xl": "Distill Style caps radii at rounded-md; paper layouts prefer square corners",
      "rounded-full": "Distill Style avoids pill shapes; hierarchy comes from typography, not geometry",
      "shadow-lg": "Distill Style separates regions with hairlines, not elevation",
      "bg-gradient-to-r": "Academic surfaces are flat white or #F3F4F6; gradients are forbidden"
    }
  },
  "required": {
    "button": [
      "rounded-md",
      "font-medium",
      "transition-colors",
      "duration-150"
    ],
    "card": [
      "bg-white",
      "border",
      "border-[#E5E7EB]",
      "rounded-md"
    ],
    "input": [
      "bg-white",
      "border",
      "border-[#E5E7EB]",
      "rounded-md",
      "focus:outline-none",
      "focus:border-[#2A7AE2]",
      "focus:ring-1",
      "focus:ring-[#2A7AE2]/30"
    ]
  }
}
```

## 完整全局 CSS

```css
.distill-style-article {
  max-width: 42rem;
  margin-left: auto;
  margin-right: auto;
  font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif;
  font-size: 1.0625rem;
  line-height: 1.75;
  color: #1F2933;
}
.distill-style-article p + p {
  margin-top: 1.25rem;
}
.distill-style-cite {
  font-family: ui-sans-serif, system-ui, sans-serif;
  font-size: 0.68em;
  font-weight: 600;
  vertical-align: super;
  line-height: 0;
  color: #2A7AE2;
  text-decoration: none;
  cursor: pointer;
}
.distill-style-cite:hover {
  text-decoration: underline;
}
.distill-style-sidenote {
  display: block;
  margin: 1rem 0;
  padding: 0.625rem 0.875rem;
  border-left: 2px solid rgba(42, 122, 226, 0.4);
  border-radius: 0.125rem;
  background: #F3F4F6;
  font-family: ui-sans-serif, system-ui, sans-serif;
  font-size: 0.8125rem;
  line-height: 1.6;
  color: #6B7280;
}
@media (min-width: 1280px) {
  .distill-style-sidenote {
    position: absolute;
    top: 0;
    right: -14rem;
    width: 12rem;
    margin: 0;
    padding: 0.5rem 0 0 0;
    border-left: none;
    border-top: 1px solid #E5E7EB;
    background: transparent;
    font-size: 0.75rem;
  }
}
.distill-style-figure {
  max-width: 56rem;
  margin: 2.5rem auto;
}
.distill-style-figcaption {
  margin-top: 0.75rem;
  padding-top: 0.5rem;
  border-top: 1px solid #E5E7EB;
  font-family: ui-sans-serif, system-ui, sans-serif;
  font-size: 0.8125rem;
  line-height: 1.6;
  color: #6B7280;
}
.distill-style-table {
  width: 100%;
  border-collapse: collapse;
  border-top: 2px solid #1F2933;
  border-bottom: 2px solid #1F2933;
  font-family: ui-sans-serif, system-ui, sans-serif;
  font-size: 0.875rem;
}
.distill-style-table thead th {
  border-bottom: 1px solid #1F2933;
  padding: 0.5rem 0.75rem;
  text-align: left;
  font-weight: 600;
  color: #1F2933;
}
.distill-style-table tbody td {
  padding: 0.5rem 0.75rem;
  color: #1F2933;
}
.distill-style-hairline {
  border: none;
  border-top: 1px solid #E5E7EB;
}
.distill-style-smallcaps {
  font-family: ui-sans-serif, system-ui, sans-serif;
  font-size: 0.6875rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: #6B7280;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 53,
  "contrast": {
    "score": 42,
    "ratio": 6.18,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#1F2933",
        "bg": "#ffffff",
        "ratio": 14.76,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#6B7280",
        "bg": "#ffffff",
        "ratio": 4.83,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#9CA3AF",
        "bg": "#ffffff",
        "ratio": 2.54,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#1F2933",
        "bg": "#F3F4F6",
        "ratio": 13.41,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#6B7280",
        "bg": "#F3F4F6",
        "ratio": 4.39,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#1F2933",
        "ratio": 14.76,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#1F2933",
        "bg": "#2A7AE2",
        "ratio": 3.5,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#6B7280",
        "bg": "#2A7AE2",
        "ratio": 1.15,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#1F2933",
        "bg": "#E4572E",
        "ratio": 4.01,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#6B7280",
        "bg": "#E4572E",
        "ratio": 1.31,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#1F2933",
        "bg": "#F3F4F6",
        "ratio": 13.41,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#6B7280",
        "bg": "#F3F4F6",
        "ratio": 4.39,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#1F2933",
        "bg": "#1F2933",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#6B7280",
        "bg": "#1F2933",
        "ratio": 3.05,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 77,
    "fontSize": "text-base md:text-[1.0625rem]",
    "fontWeight": "font-serif font-semibold text-[#1F2933] tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
