# Developer Terminal（终端风）

- **Slug**: `developer-terminal`
- **类型**: visual · **分类**: modern
- **关键词**: 终端、命令行、CLI、开发者、等宽字体、terminal
- **在线 Demo**: https://www.stylekit.top/zh/styles/developer-terminal

## 定位与设计哲学

把网站做成一场终端会话：荧光绿 mono 文字、prompt 前缀、命令与输出的成对结构、tmux 状态栏，用工具的真实感表达开发者身份。

> Turn a website into a terminal session: phosphor-green mono text, prompt prefixes, paired command-and-output blocks, and a tmux status bar. Tool authenticity as developer identity.

Developer Terminal 不是在模仿终端的样子，而是在借用终端的语言。对开发者来说，终端是每天生活的地方——最诚实、最高效、零装饰的工具。把个人网站做成一场终端会话，等于宣告：我的身份不需要营销页面来证明，工具本身就是我的名片。

核心理念：
- 内容即输出：每一段内容都是某条命令的执行结果。访客不是在"浏览页面"，而是在"读取会话"——标题是 prompt，正文是 stdout，错误提示是 stderr
- 工具的真实感：真实的终端没有渐变、没有阴影、没有摄影图。它只有等宽字符、光标和颜色语义。这种克制不是贫乏，而是专业性本身
- 颜色即语法高亮：荧光绿是主体输出，青色是路径与链接，品红是关键字与错误，琥珀是字符串与警告，蓝灰是注释。颜色不做装饰，只做语义
- 会话感：闪烁的光标暗示"会话仍在进行"，tmux 状态栏暗示"系统仍在运行"。页面不是静态文档，而是一个活着的进程

这种风格适用于开发者个人主页、技术博客、CLI 工具官网、API 文档、黑客马拉松页面，以及任何想向技术受众传递"我们说同一种语言"的产品。

终端美学的悖论在于：它看起来最"不设计"，却要求最严格的设计纪律——一旦出现一个 sans-serif 字符或一块渐变，整个幻觉就崩塌了。

## 官方设计系统完整规范（aiRules）

你是一位专精于 Developer Terminal（终端风）的设计专家。生成的所有代码都必须严格遵守以下约束：

## 绝对禁止

- 禁止任何 sans-serif 或衬线字体（font-sans、font-serif）
- 禁止白色或浅色背景（bg-white、bg-gray-50）
- 禁止渐变（bg-gradient-*）与玻璃拟态（backdrop-blur）
- 禁止摄影图像与插画装饰（终端里只有字符）
- 禁止超过 4 种终端强调色（青/品红/琥珀/蓝灰之外不再加色）
- 禁止厚阴影 shadow-md 及以上（终端是平面的）

## 必须遵守

- 全站使用等宽字体 font-mono，无一例外
- 近黑背景 bg-[#0A0E12] 搭配荧光绿主文字 text-[#4AF626]
- 章节标题用 prompt 前缀开头：visitor@stylekit:~$ 命令名
- 标题或输入位使用闪烁光标块 w-2 h-4 bg-[#4AF626]
- 内容组织为命令 + 输出的成对结构，注释行用 # 开头并使用 text-[#6272A4]
- 列表使用 ls -la 式对齐输出，数据表使用 ps aux 式表头
- 状态用 exit code 徽标表达：[0] OK 绿色 / [1] ERR 品红
- 面板使用 border border-[#1F2937] rounded-sm，底部放 tmux 式状态栏
- 分隔使用 ASCII 线（──────）而非装饰性 divider

## 颜色语义
- #4AF626 绿：主体输出、成功状态、prompt 命令
- #8BE9FD 青：路径、链接、用户名、提示信息
- #FF79C6 品红：关键字、错误、危险操作
- #FFB86C 琥珀：字符串、数字、警告
- #6272A4 蓝灰：注释、次要信息、非活动项

## 动效与交互
- 光标闪烁使用 steps() 或 animate-pulse，周期约 1 秒
- hover 只改变背景透明度（hover:bg-[#4AF626]/10）或边框亮度，不做位移与缩放
- 可选微弱的 scanline 扫描线纹理（repeating-linear-gradient，透明度不超过 0.03）
- transition 统一使用 transition-colors duration-150

## 响应式
- 移动端：整页仍保持单列终端窗口，字号 text-xs/text-sm，表格横向滚动
- 桌面端：终端窗口最大宽度约 max-w-5xl 并居中，保持 80 列的排版质感

## 自检清单
1. 页面中没有任何非 mono 字体
2. 没有渐变、玻璃拟态、厚阴影或图片
3. 每个区块都能读成一条命令的输出
4. 颜色只承担语义，不做装饰
5. 底部有 tmux 状态栏，且至少存在一个闪烁光标

## 必须遵循（Do）

- 全站使用等宽字体 font-mono，无一例外
- 近黑背景 bg-[#0A0E12] 搭配荧光绿主文字 text-[#4AF626]
- 章节标题用 prompt 前缀开头：visitor@stylekit:~$ 命令名
- 标题或输入位使用闪烁光标块 w-2 h-4 bg-[#4AF626]
- 内容组织为命令 + 输出的成对结构，注释行用 # 开头并使用 text-[#6272A4]
- 列表使用 ls -la 式对齐输出，数据表使用 ps aux 式表头
- 状态用 exit code 徽标表达：[0] OK 绿色 / [1] ERR 品红
- 面板使用 border border-[#1F2937] rounded-sm，底部放 tmux 式状态栏
- 分隔使用 ASCII 线（──────）而非装饰性 divider

## 绝对禁止（Don't）

- 禁止任何 sans-serif 或衬线字体（font-sans、font-serif）
- 禁止白色或浅色背景（bg-white、bg-gray-50）
- 禁止渐变（bg-gradient-*）与玻璃拟态（backdrop-blur）
- 禁止摄影图像与插画装饰（终端里只有字符）
- 禁止超过 4 种终端强调色（青/品红/琥珀/蓝灰之外不再加色）
- 禁止厚阴影 shadow-md 及以上（终端是平面的）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#1F2937]",
    "radius": "rounded-sm",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-none",
    "lg": "shadow-none",
    "none": "shadow-none",
    "hover": "hover:shadow-none",
    "focus": "ring-1 ring-[#4AF626]/60",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-colors duration-150",
    "active": "active:bg-[#4AF626]/20",
    "hoverScale": "hover:bg-[#4AF626]/10"
  },
  "typography": {
    "heading": "font-mono font-bold tracking-tight",
    "body": "font-mono",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-2xl md:text-4xl",
      "h1": "text-xl md:text-2xl",
      "h2": "text-lg md:text-xl",
      "h3": "text-base md:text-lg",
      "body": "text-sm",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-8 md:py-12",
    "container": "px-4 md:px-6",
    "card": "p-4",
    "gap": {
      "sm": "gap-2",
      "md": "gap-3",
      "lg": "gap-5"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#0A0E12]",
      "secondary": "bg-[#0D141B]",
      "accent": [
        "bg-[#4AF626]",
        "bg-[#8BE9FD]",
        "bg-[#FF79C6]",
        "bg-[#FFB86C]"
      ]
    },
    "text": {
      "primary": "text-[#4AF626]",
      "secondary": "text-[#8BE9FD]",
      "muted": "text-[#6272A4]"
    },
    "button": {
      "primary": "bg-[#4AF626] text-[#0A0E12] hover:bg-[#3FD41F]",
      "secondary": "bg-transparent text-[#4AF626] border border-[#1F2937] hover:border-[#4AF626]/60",
      "danger": "bg-transparent text-[#FF79C6] border border-[#FF79C6]/40 hover:bg-[#FF79C6]/10"
    }
  },
  "forbidden": {
    "classes": [
      "font-sans",
      "font-serif",
      "bg-white",
      "bg-gray-50",
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-full",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "backdrop-blur"
    ],
    "patterns": [
      "^font-(sans|serif)",
      "^bg-(white|gray-50|gray-100|slate-50)",
      "^rounded-(lg|xl|2xl|3xl|full)",
      "^shadow-(md|lg|xl|2xl)",
      "^bg-gradient-",
      "^backdrop-blur"
    ],
    "reasons": {
      "font-sans": "Developer Terminal is monospace-only; every glyph must be font-mono",
      "bg-white": "Terminals are near-black; use bg-[#0A0E12] or bg-[#0D141B]",
      "rounded-lg": "Terminal chrome stays flat and sharp; rounded-sm is the maximum radius",
      "shadow-md": "Terminals are flat surfaces; no elevation shadows",
      "backdrop-blur": "No glassmorphism; a terminal renders opaque character cells"
    }
  },
  "required": {
    "button": [
      "font-mono",
      "rounded-sm",
      "transition-colors",
      "duration-150"
    ],
    "card": [
      "font-mono",
      "bg-[#0D141B]",
      "border",
      "border-[#1F2937]",
      "rounded-sm"
    ],
    "input": [
      "font-mono",
      "bg-[#0A0E12]",
      "border",
      "border-[#1F2937]",
      "rounded-sm",
      "text-[#4AF626]",
      "caret-[#4AF626]",
      "placeholder:text-[#6272A4]",
      "focus:outline-none",
      "focus:border-[#4AF626]/60"
    ]
  }
}
```

## 完整全局 CSS

```css
@keyframes developer-terminal-blink {
  0%, 49% { opacity: 1; }
  50%, 100% { opacity: 0; }
}

.developer-terminal-cursor {
  display: inline-block;
  width: 0.55em;
  height: 1.1em;
  background: #4af626;
  vertical-align: text-bottom;
  animation: developer-terminal-blink 1.06s steps(1, end) infinite;
}

.developer-terminal-prompt::before {
  content: "visitor@stylekit:~$ ";
  color: #8be9fd;
}

.developer-terminal-glow {
  text-shadow: 0 0 8px rgba(74, 246, 38, 0.35);
}

/* Optional faint CRT scanline texture. Apply to a positioned container. */
.developer-terminal-scanlines::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background: repeating-linear-gradient(
    to bottom,
    rgba(139, 233, 253, 0.025) 0px,
    rgba(139, 233, 253, 0.025) 1px,
    transparent 1px,
    transparent 3px
  );
}

.developer-terminal-selection ::selection {
  background: rgba(74, 246, 38, 0.3);
  color: #4af626;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 49,
  "contrast": {
    "score": 43,
    "ratio": 5.78,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#4AF626",
        "bg": "#0A0E12",
        "ratio": 13.37,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#8BE9FD",
        "bg": "#0A0E12",
        "ratio": 13.99,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#6272A4",
        "bg": "#0A0E12",
        "ratio": 4.11,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#4AF626",
        "bg": "#0D141B",
        "ratio": 12.8,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#8BE9FD",
        "bg": "#0D141B",
        "ratio": 13.39,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#0A0E12",
        "bg": "#4AF626",
        "ratio": 13.37,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#4AF626",
        "bg": "#4AF626",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#8BE9FD",
        "bg": "#4AF626",
        "ratio": 1.05,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#4AF626",
        "bg": "#8BE9FD",
        "ratio": 1.05,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#8BE9FD",
        "bg": "#8BE9FD",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#4AF626",
        "bg": "#FF79C6",
        "ratio": 1.65,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#8BE9FD",
        "bg": "#FF79C6",
        "ratio": 1.72,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#4AF626",
        "bg": "#FFB86C",
        "ratio": 1.18,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#8BE9FD",
        "bg": "#FFB86C",
        "ratio": 1.23,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 63,
    "fontSize": "text-sm",
    "fontWeight": "font-mono font-bold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
