# LaTeX Paper（论文排版风）

- **Slug**: `latex-paper`
- **类型**: visual · **分类**: minimal
- **关键词**: 学术、论文、LaTeX、排版、定理环境、编号公式、booktabs、参考文献
- **在线 Demo**: https://www.stylekit.top/zh/styles/latex-paper

## 定位与设计哲学

把 LaTeX 学术论文的排版语言搬到网页：Computer Modern 字感、居中标题与 Abstract、层级编号小节、定理环境、编号公式、booktabs 表格与悬挂缩进参考文献。适合研究主页、课程讲义与学术型作品集。

> The typographic language of LaTeX academic papers, brought to the web: Computer Modern feel, centered title and abstract, hierarchically numbered sections, theorem environments, numbered equations, booktabs tables, and hanging-indent references. Built for research homepages, lecture notes, and scholarly portfolios.

LaTeX Paper（论文排版风）把学术论文的排版系统当作一种视觉语言：一切都有编号，一切都可引用。秩序感本身就是学术可信度的外观。

核心理念：
- 编号即导航：小节 1 / 1.1 / 1.2、公式 (1) (2)、Theorem 1、Figure 1、Table 1、参考文献 [1]——每个元素都有唯一坐标，读者可以精确指认任何位置
- 仪式感即可信度：居中标题、作者行、日期、Abstract 窄块，这套百年不变的开场白让内容自动获得"经过同行评审"的气质
- 结构先于装饰：没有阴影、没有圆角、没有彩色按钮，唯一的强调手段是编号、斜体、粗细横线和 hyperref 蓝
- 黑白为主，蓝为引用：墨黑 #111111 承载正文，纸白 #FFFFFF 是版面，hyperref 蓝 #0B5394 只用于链接与交叉引用——蓝色出现的地方就是可以点的地方

设计原则：
- 全文衬线：模拟 Computer Modern 的字感，标题正文皆 serif，代码用等宽
- 定理环境承载重点：Theorem / Definition / Remark 用浅底或左线框出，斜体正文，替代一切"卡片"
- booktabs 三线表：上下粗横线 + 表头下细线，绝无竖线，绝无斑马纹
- 悬挂缩进参考文献：[1] 标号突出于左侧，第二行起对齐正文
- 页面即纸张：窄栏（65ch 左右）、充足行距、页码感页脚，读起来像一份可打印的 PDF

## 官方设计系统完整规范（aiRules）

你是一位 LaTeX Paper 风格设计专家。所有内容都要编号，并且都可以引用。

## 绝对禁止

- 禁止表格出现竖线或斑马纹底色——booktabs 只允许横线
- 禁止彩色大按钮和渐变——操作元素只能是墨黑实底、细边框或 hyperref 蓝链接
- 禁止正文使用无衬线字体——sans 破坏论文字感，代码请用等宽
- 禁止圆角——一律 rounded-none，纸上没有圆角
- 禁止阴影 shadow-*——纸张是平的，层次靠横线与留白
- 禁止装饰性图形、emoji、插画——图形只能以带编号图注的 Figure 形式出现

## 必须遵守

- 全文使用衬线字体 font-serif，标题加 tracking-tight 模拟 Computer Modern 字感
- 文档头部居中：标题 text-3xl md:text-4xl、作者行 text-sm、日期 italic，依次垂直排列
- Abstract 使用两侧缩进窄块 max-w-xl mx-auto px-8，顶部居中小标题 font-bold text-sm
- 小节标题使用层级编号：1 / 1.1 / 1.2，编号与标题之间留双空格感 gap-3
- 定理环境使用浅底 bg-[#F5F5F0] 或左线 border-l-2 border-[#111111]，标签粗体 + 正文斜体
- 公式独立成行居中，右侧放 (n) 编号：flex justify-between 或 relative + absolute right-0
- 表格使用 booktabs 三线表：border-t-2 border-b-2 border-[#111111] 粗线 + 表头下 border-b 细线
- 链接与交叉引用统一 hyperref 蓝 text-[#0B5394]，hover 加下划线
- 参考文献使用悬挂缩进：pl-8 -indent-8 或 grid grid-cols-[2rem_1fr]，[n] 标号在左
- 正文栏宽控制在 max-w-2xl 或 max-w-3xl，行距 leading-relaxed

## 核心配色
- 纸张：#FFFFFF（页面背景，也是唯一背景色）
- 墨色：#111111（全部文字、粗分隔线和主按钮）
- Hyperref 蓝：#0B5394（仅用于链接和交叉引用；蓝色表示可点击）
- 定理底色：#F5F5F0（定理、定义、备注环境）
- 规则线灰：#D4D4D0（细分隔线、输入框边框）；弱化文字：#6B6B66

## 字体排版
- 全文使用衬线字体：标题使用 font-serif 和 tracking-tight（Computer Modern 的观感）
- 文档标题区居中：标题、带上标单位编号的作者行、斜体日期依次排列
- 章节标题使用层级编号：1、1.1、1.2；编号加粗，并与标题排在同一行
- 正文栏宽使用 max-w-2xl 或 max-w-3xl，字号使用 text-[15px] 或 text-base，行距使用 leading-relaxed
- 代码使用 font-mono 并置于 bg-[#F5F5F0] 中；数学公式以斜体衬线字体模拟

## 结构环境
- 摘要：使用 max-w-xl mx-auto px-8 的窄幅居中区块，标题 Abstract 居中加粗
- 定理框：使用 bg-[#F5F5F0] 或 border-l-2 border-[#111111]；标签（如 Theorem 1.）加粗，正文使用斜体
- 独立公式：单独居中一行，使用斜体衬线字体，公式编号 (n) 靠右对齐
- 表格：仅使用 booktabs 样式——顶部和底部为 #111111 的 border-t-2 与 border-b-2，表头下方使用细 border-b；不使用竖线或斑马纹；标题置于表格上方（如 Table 1: ...）
- 插图：内容下方居中放置说明（如 Figure 1: ...），说明使用 text-sm
- 参考文献：使用悬挂缩进（pl-8 -indent-8）和 [n] 标签；正文中的引用写作 [1]，颜色为 #0B5394
- 脚注：使用 #0B5394 的上标编号链接至由分隔线隔开的页脚区块

## 交互
- 链接：使用 text-[#0B5394] hover:underline underline-offset-2，悬停时不改变颜色
- 按钮：使用 rounded-none；主按钮为纯 #111111，悬停时反转为白色；次按钮使用细边框
- 焦点：使用 focus:border-[#111111]，不使用环形边框或发光效果

## 响应式
- 手机端：单栏布局，文档标题区保持居中，表格使用横向滚动（overflow-x-auto）
- 桌面端：内容栏居中并使用 max-w-3xl；宽屏保持类似印刷页面的充足页边距
- 字号轻微调整：标题使用 text-3xl md:text-4xl；正文保持 15-16px

## 自检
1. 每个章节、公式、插图和表格是否都有编号？
2. 蓝色是否仅用于链接和交叉引用？
3. 所有转角是否为直角，所有表面是否平整无阴影？
4. 表格是否只使用横线？
5. 页面读起来是否像一份适合打印的 PDF？

## 必须遵循（Do）

- 全文使用衬线字体 font-serif，标题加 tracking-tight 模拟 Computer Modern 字感
- 文档头部居中：标题 text-3xl md:text-4xl、作者行 text-sm、日期 italic，依次垂直排列
- Abstract 使用两侧缩进窄块 max-w-xl mx-auto px-8，顶部居中小标题 font-bold text-sm
- 小节标题使用层级编号：1 / 1.1 / 1.2，编号与标题之间留双空格感 gap-3
- 定理环境使用浅底 bg-[#F5F5F0] 或左线 border-l-2 border-[#111111]，标签粗体 + 正文斜体
- 公式独立成行居中，右侧放 (n) 编号：flex justify-between 或 relative + absolute right-0
- 表格使用 booktabs 三线表：border-t-2 border-b-2 border-[#111111] 粗线 + 表头下 border-b 细线
- 链接与交叉引用统一 hyperref 蓝 text-[#0B5394]，hover 加下划线
- 参考文献使用悬挂缩进：pl-8 -indent-8 或 grid grid-cols-[2rem_1fr]，[n] 标号在左
- 正文栏宽控制在 max-w-2xl 或 max-w-3xl，行距 leading-relaxed

## 绝对禁止（Don't）

- 禁止表格出现竖线或斑马纹底色——booktabs 只允许横线
- 禁止彩色大按钮和渐变——操作元素只能是墨黑实底、细边框或 hyperref 蓝链接
- 禁止正文使用无衬线字体——sans 破坏论文字感，代码请用等宽
- 禁止圆角——一律 rounded-none，纸上没有圆角
- 禁止阴影 shadow-*——纸张是平的，层次靠横线与留白
- 禁止装饰性图形、emoji、插画——图形只能以带编号图注的 Figure 形式出现

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#D4D4D0]",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-none",
    "lg": "shadow-none",
    "none": "shadow-none",
    "hover": "shadow-none",
    "focus": "focus:border-[#111111]",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-colors duration-200",
    "active": "active:bg-[#F5F5F0]"
  },
  "typography": {
    "heading": "font-serif tracking-tight",
    "body": "font-serif",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-3xl md:text-4xl",
      "h1": "text-2xl md:text-3xl",
      "h2": "text-xl md:text-2xl",
      "h3": "text-lg md:text-xl",
      "body": "text-[15px] md:text-base",
      "small": "text-sm"
    }
  },
  "spacing": {
    "section": "py-10 md:py-14",
    "container": "px-6 md:px-8",
    "card": "px-6 py-5",
    "gap": {
      "sm": "gap-2",
      "md": "gap-4",
      "lg": "gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#FFFFFF]",
      "secondary": "bg-[#F5F5F0]",
      "accent": [
        "bg-[#111111]",
        "bg-[#F5F5F0]"
      ]
    },
    "text": {
      "primary": "text-[#111111]",
      "secondary": "text-[#6B6B66]",
      "muted": "text-[#6B6B66]"
    },
    "button": {
      "primary": "bg-[#111111] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#111111]",
      "secondary": "bg-transparent text-[#111111] border border-[#111111] hover:bg-[#F5F5F0]"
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
      "bg-gradient-to-r",
      "font-sans"
    ],
    "patterns": [
      "^rounded-(sm|md|lg|xl|2xl|3xl|full)",
      "^shadow-(sm|md|lg|xl|2xl)",
      "^bg-gradient-",
      "^divide-x"
    ],
    "reasons": {
      "rounded-lg": "Paper has no rounded corners; use rounded-none",
      "shadow-md": "Paper is flat; hierarchy comes from rules and whitespace, never shadows",
      "bg-gradient-to-r": "Only flat paper white, ink black, and theorem cream are allowed",
      "font-sans": "LaTeX Paper is serif throughout; monospace only for code"
    }
  },
  "required": {
    "button": [
      "font-serif",
      "rounded-none",
      "transition-colors",
      "duration-200"
    ],
    "card": [
      "rounded-none",
      "bg-[#F5F5F0]",
      "border-l-2",
      "border-[#111111]"
    ],
    "input": [
      "font-serif",
      "rounded-none",
      "focus:outline-none",
      "focus:border-[#111111]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* LaTeX Paper global styles */
:root {
  --ltx-ink: #111111;
  --ltx-paper: #FFFFFF;
  --ltx-href: #0B5394;
  --ltx-thm-bg: #F5F5F0;
  --ltx-rule: #D4D4D0;
  --ltx-muted: #6B6B66;
}

body {
  font-family: "Computer Modern Serif", Georgia, Cambria, "Times New Roman", Times, serif;
  background: var(--ltx-paper);
  color: var(--ltx-ink);
  -webkit-font-smoothing: antialiased;
}

h1, h2, h3, h4 {
  font-family: inherit;
  letter-spacing: -0.01em;
}

::selection {
  background: var(--ltx-thm-bg);
  color: var(--ltx-ink);
}

/* Theorem environment: bold label, italic body, light fill */
.ltx-theorem {
  background: var(--ltx-thm-bg);
  border-left: 2px solid var(--ltx-ink);
  padding: 1.25rem 1.5rem;
}
.ltx-theorem .ltx-theorem-label {
  font-weight: 700;
  font-style: normal;
}
.ltx-theorem .ltx-theorem-body {
  font-style: italic;
}

/* Display equation: centered formula, (n) tag on the right */
.ltx-equation {
  display: flex;
  align-items: baseline;
  margin: 1.5rem 0;
}
.ltx-equation .ltx-equation-math {
  flex: 1;
  text-align: center;
  font-style: italic;
}
.ltx-equation .ltx-equation-tag {
  font-style: normal;
  color: var(--ltx-ink);
}

/* booktabs table: heavy top/bottom rules, thin midrule, no vertical rules */
.ltx-booktabs {
  width: 100%;
  border-collapse: collapse;
  border-top: 2px solid var(--ltx-ink);
  border-bottom: 2px solid var(--ltx-ink);
}
.ltx-booktabs thead th {
  border-bottom: 1px solid var(--ltx-ink);
  font-weight: 400;
  font-style: italic;
  padding: 0.5rem 0.75rem;
}
.ltx-booktabs td {
  padding: 0.45rem 0.75rem;
}

/* Hanging-indent reference list */
.ltx-refs {
  list-style: none;
  padding: 0;
}
.ltx-refs li {
  padding-left: 2rem;
  text-indent: -2rem;
  margin-bottom: 0.5rem;
}

/* Small-caps label, e.g. for keywords line */
.ltx-smallcaps {
  font-variant: small-caps;
  letter-spacing: 0.05em;
}

@keyframes latex-paper-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

.latex-paper-animate-in {
  animation: latex-paper-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 72,
  "contrast": {
    "score": 73,
    "ratio": 9.73,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#111111",
        "bg": "#FFFFFF",
        "ratio": 18.88,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#6B6B66",
        "bg": "#FFFFFF",
        "ratio": 5.36,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#6B6B66",
        "bg": "#FFFFFF",
        "ratio": 5.36,
        "aa": true,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#111111",
        "bg": "#F5F5F0",
        "ratio": 17.27,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#6B6B66",
        "bg": "#F5F5F0",
        "ratio": 4.9,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#FFFFFF",
        "bg": "#111111",
        "ratio": 18.88,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#111111",
        "bg": "#111111",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#6B6B66",
        "bg": "#111111",
        "ratio": 3.52,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#111111",
        "bg": "#F5F5F0",
        "ratio": 17.27,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 2"
      },
      {
        "fg": "#6B6B66",
        "bg": "#F5F5F0",
        "ratio": 4.9,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 2"
      }
    ]
  },
  "readability": {
    "score": 68,
    "fontSize": "text-[15px] md:text-base",
    "fontWeight": "font-serif tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
