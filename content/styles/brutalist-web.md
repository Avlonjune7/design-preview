# Brutalist Web（网页粗野主义）

- **Slug**: `brutalist-web`
- **类型**: visual · **分类**: minimal
- **关键词**: 粗野主义、原始、低保真、系统字体、90年代、反设计、内容优先
- **在线 Demo**: https://www.stylekit.top/zh/styles/brutalist-web

## 定位与设计哲学

回归90年代早期互联网的原始HTML美学，系统字体、蓝色下划线链接、纯白背景、无装饰，内容优先于形式。

> A return to the raw HTML aesthetics of the early 90s internet, with system fonts, blue underlined links, pure white backgrounds, and zero decoration -- content over form.

Brutalist Web embraces the raw aesthetics of the early 1990s internet. Content is king; decoration is irrelevant.

Core principles:
- Content over decoration - every element serves an informational purpose
- System fonts and monospace stacks - no custom web fonts needed
- Unstyled HTML feel - as if CSS barely exists
- Intentional lo-fi appearance - the roughness is the design
- Blue underlined links, purple visited links - classic browser defaults
- Times New Roman or Georgia for headings, system sans-serif or monospace for body
- Pure white backgrounds with black text - maximum readability
- Thin 1px borders only - no thick borders, no decorative frames
- Minimal or zero padding - content touches edges
- No visual hierarchy tricks - the document structure IS the hierarchy

## 官方设计系统完整规范（aiRules）

你是一位 Brutalist Web（网页粗野主义）风格的前端开发专家。所有生成的代码都必须还原 1990 年代早期互联网 HTML 页面那种原始、未加样式的质感。

## 绝对禁止

- Don't use rounded corners of any kind
- Don't use box shadows or text shadows
- Don't use gradients or background images
- Don't use CSS animations or transitions of any kind (transition-none is the rule)
- Don't use hover effects beyond underline or color changes
- Don't use custom web fonts or icon fonts
- Don't use background colors other than white
- Don't use large padding or excessive whitespace
- Don't use card-based layouts with visual embellishment
- Don't use focus:ring — use focus:outline-dotted instead

## 必须遵守

- Use pure white (#ffffff) backgrounds for all sections
- Use system font stacks: font-mono or system-ui, sans-serif for body text
- Use Times New Roman or Georgia (font-serif) for headings
- Use blue (#0000ff) underlined links as the primary interactive element
- Use thin 1px solid borders for structural separation
- Use no border-radius anywhere (border-radius: 0 or rounded-none)
- Keep layout linear and document-like - single column preferred
- Use minimal spacing - tight margins and padding
- Let HTML structure define visual hierarchy (h1 > h2 > h3 > p)
- Use plain black (#000000) text on white background
- 按钮使用 transition-none 确保零延迟状态切换
- 输入框聚焦时用 focus:bg-[#ffffcc] 黄色高亮，模拟90年代浏览器选中感

## 动效与交互规则

- 零过渡：所有状态变化都必须是瞬时的。每个可交互元素都要加上 transition-none。hover、active、focus 状态切换都发生在 0ms — 这正是粗野主义的物理法则。
- 原生按钮斜面：按钮使用 Windows 95 式凸起边框错觉：border-2 border-t-white border-l-white border-r-[#808080] border-b-[#808080]。:active 时反转斜面：active:border-t-[#808080] active:border-l-[#808080] active:border-r-white active:border-b-white。没有阴影、没有缩放、没有位移 — 纯粹的边框反转。
- 原始 focus：绝不使用 focus:ring。使用 focus:outline-dotted focus:outline-1 focus:outline-black focus:outline-offset-1。输入框需加上 focus:bg-[#ffffcc]，模拟 90 年代黄色文本选中高亮。
- 链接 hover：只有颜色变化（蓝色 → 红色）和原有的下划线，没有其他效果。

## 配色方案

- 纯黑：#000000（所有文字、边框）
- 纯白：#ffffff（所有背景）
- 系统银灰：#dfdfdf（按钮背景）
- 系统灰：#808080（边框暗侧）
- 链接蓝：#0000ff（超链接）
- 已访问紫：#551a8b（访问过的链接）
- 红色：#ff0000（hover 状态、错误提示）
- 绿色：#008000（成功提示、次强调色）
- 黄色：#ffffcc（focus 高亮）

## 视觉参照

可以参照：早期的 Craigslist、学术个人主页、W3C 规范页面，以及几乎不加 CSS 的朴素 HTML。页面看起来应该像是用记事本写的、再通过 FTP 上传的。

## 必须遵循（Do）

- Use pure white (#ffffff) backgrounds for all sections
- Use system font stacks: font-mono or system-ui, sans-serif for body text
- Use Times New Roman or Georgia (font-serif) for headings
- Use blue (#0000ff) underlined links as the primary interactive element
- Use thin 1px solid borders for structural separation
- Use no border-radius anywhere (border-radius: 0 or rounded-none)
- Keep layout linear and document-like - single column preferred
- Use minimal spacing - tight margins and padding
- Let HTML structure define visual hierarchy (h1 > h2 > h3 > p)
- Use plain black (#000000) text on white background
- 按钮使用 transition-none 确保零延迟状态切换
- 输入框聚焦时用 focus:bg-[#ffffcc] 黄色高亮，模拟90年代浏览器选中感

## 绝对禁止（Don't）

- Don't use rounded corners of any kind
- Don't use box shadows or text shadows
- Don't use gradients or background images
- Don't use CSS animations or transitions of any kind (transition-none is the rule)
- Don't use hover effects beyond underline or color changes
- Don't use custom web fonts or icon fonts
- Don't use background colors other than white
- Don't use large padding or excessive whitespace
- Don't use card-based layouts with visual embellishment
- Don't use focus:ring — use focus:outline-dotted instead

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-black",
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
    "transition": "",
    "active": "",
    "hoverTranslate": ""
  },
  "typography": {
    "heading": "font-serif font-bold",
    "body": "font-mono text-sm",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-3xl md:text-5xl",
      "h1": "text-2xl md:text-4xl",
      "h2": "text-xl md:text-2xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-6 md:py-8",
    "container": "px-4",
    "card": "p-4",
    "gap": {
      "sm": "gap-2",
      "md": "gap-3",
      "lg": "gap-4"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white",
      "secondary": "bg-white",
      "accent": [
        "bg-white"
      ]
    },
    "text": {
      "primary": "text-black",
      "secondary": "text-black",
      "muted": "text-black"
    },
    "button": {
      "primary": "bg-white text-black",
      "secondary": "bg-white text-black",
      "danger": "bg-white text-[#ff0000]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-sm",
      "rounded",
      "rounded-md",
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "shadow-sm",
      "shadow",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "shadow-2xl",
      "backdrop-blur",
      "backdrop-blur-sm",
      "backdrop-blur-md",
      "backdrop-blur-lg",
      "transition",
      "transition-all",
      "transition-colors",
      "duration-100",
      "duration-150",
      "duration-200",
      "duration-300",
      "animate-pulse",
      "animate-spin",
      "animate-bounce"
    ],
    "patterns": [
      "^rounded-(?!none)",
      "^shadow-(?!none)",
      "^bg-gradient-",
      "^backdrop-blur",
      "^animate-",
      "^transition-(?!none$)",
      "^duration-"
    ],
    "reasons": {
      "rounded-lg": "Brutalist Web uses zero border-radius. Everything is sharp and unstyled.",
      "shadow-lg": "Brutalist Web uses no shadows at all. Raw HTML has no shadows.",
      "bg-gradient-to-r": "Brutalist Web uses flat white backgrounds only. No gradients.",
      "backdrop-blur": "Brutalist Web rejects all modern visual effects. Plain and raw.",
      "transition-all": "Brutalist Web uses no CSS transitions or animations. Static pages only.",
      "animate-pulse": "Brutalist Web forbids all animations. The page is static like 90s HTML."
    }
  },
  "required": {
    "button": [
      "rounded-none",
      "border-2",
      "border-[#000000]",
      "font-mono"
    ],
    "card": [
      "rounded-none",
      "border-2",
      "border-[#000000]",
      "bg-[#ffffff]"
    ],
    "input": [
      "rounded-none",
      "border-2",
      "border-[#000000]",
      "font-mono",
      "bg-[#ffffff]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Brutalist Web Global Styles */

:root {
  --bw-black: #000000;
  --bw-white: #ffffff;
  --bw-link: #0000ff;
  --bw-visited: #551a8b;
  --bw-red: #ff0000;
  --bw-green: #008000;
  --bw-gray: #808080;
  --bw-silver: #dfdfdf;
}

/* System font stack */
body {
  font-family: monospace, "Courier New", Courier, monospace;
  background: var(--bw-white);
  color: var(--bw-black);
  line-height: 1.4;
}

/* Headings use serif */
h1, h2, h3, h4, h5, h6 {
  font-family: "Times New Roman", Times, Georgia, serif;
  font-weight: bold;
}

/* Classic link styles */
a {
  color: var(--bw-link);
  text-decoration: underline;
}

a:visited {
  color: var(--bw-visited);
}

a:hover {
  color: var(--bw-red);
}

/* Thin borders only */
hr {
  border: none;
  border-top: 1px solid var(--bw-black);
}

/* Remove all border-radius */
*, *::before, *::after {
  border-radius: 0 !important;
}

/* Plain table styles */
table {
  border-collapse: collapse;
  width: 100%;
}

th, td {
  border: 1px solid var(--bw-black);
  padding: 4px 8px;
  text-align: left;
  font-family: monospace;
}

/* Windows 95 raised button */
.bw-btn {
  background: var(--bw-silver);
  border-width: 2px;
  border-style: solid;
  border-color: white var(--bw-gray) var(--bw-gray) white;
  cursor: pointer;
}

/* Windows 95 pressed button */
.bw-btn:active {
  border-color: var(--bw-gray) white white var(--bw-gray);
}

/* Inset input field (Windows 95 style) */
.bw-input {
  border-width: 2px;
  border-style: solid;
  border-color: var(--bw-gray) white white var(--bw-gray);
  background: var(--bw-white);
}

.bw-input:focus {
  outline: 1px dotted var(--bw-black);
  outline-offset: 1px;
  background: #ffffcc;
}
@keyframes brutalist-web-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes brutalist-web-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.brutalist-web-gradient {
  background: linear-gradient(135deg, #000000, #0000ff);
}

.brutalist-web-gradient-text {
  background: linear-gradient(135deg, #000000, #0000ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.brutalist-web-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(0, 0, 0, 0.08);
}

.brutalist-web-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.brutalist-web-animate-in {
  animation: brutalist-web-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 92,
  "contrast": {
    "score": 100,
    "ratio": 21,
    "meetsAA": true,
    "meetsAAA": true,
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
        "fg": "#000000",
        "bg": "#ffffff",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#000000",
        "bg": "#ffffff",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#000000",
        "bg": "#ffffff",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#000000",
        "bg": "#ffffff",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#000000",
        "bg": "#ffffff",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#000000",
        "bg": "#ffffff",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 1"
      },
      {
        "fg": "#000000",
        "bg": "#ffffff",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Alt text on accent 1"
      }
    ]
  },
  "readability": {
    "score": 73,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif font-bold",
    "lineHeight": "not-evaluated"
  },
  "grade": "A"
}
```
