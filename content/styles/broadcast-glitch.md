# Broadcast Glitch（故障广播）

- **Slug**: `broadcast-glitch`
- **类型**: visual · **分类**: retro
- **关键词**: 故障艺术、故障广播、CRT、扫描线、MG动画
- **在线 Demo**: https://www.stylekit.top/zh/styles/broadcast-glitch

## 定位与设计哲学

老电视信号的动态包装。CRT 黑底上，扫描线缓缓滚动、RGB 通道红青错位抖动、SMPTE 测试卡彩条横扫、画面偶尔像信号不良般跳帧位移。这是 90 年代电视台呼号与 VHS 故障艺术的复兴——不是合成波日落，是坏掉的信号本身在发光。

> The motion packaging of a dying broadcast signal. On CRT black: crawling scanlines, red-cyan channel jitter, SMPTE color bars and stepped glitch jumps. A revival of 90s TV idents and VHS glitch, not a synthwave sunset.

故障广播的信条：把"信号不良"当成美学。当一台老 CRT 电视信号出错时，它会漏出扫描线、把颜色错位成红青重影、让画面抽搐跳帧——这些"缺陷"恰恰是最有生命力的动态语言。它复兴的是 90 年代电视台呼号（ident）、测试卡、VHS 磁带的质感，而不是合成波那种浪漫的霓虹日落。

核心理念：
- 信号即舞台：CRT 近黑 #0B0B0E 背景，永远覆一层缓缓滚动的扫描线，画面像从阴极射线管里发出来的
- 三原信号色：故障红 #FF2E4C、CRT 青 #00E5D8、测试卡黄 #F5E000——取自电视三原色与测试卡，绝不用合成波的紫粉渐变
- 通道分离是招牌：重要文字与图形做 RGB 红青错位（chromatic aberration），并带轻微随机抖动，像信号没对齐
- 故障即动效：跳帧位移（clip + translate 的 steps 硬切）、VHS 横向撕裂、信号条横扫、开机白闪——都是"坏信号"的动作
- 硬边无圆角：这是电子信号不是柔光 UI，方角、实色、粗边、等宽字，一切都硬
- 禁止日落：绝不做 outrun/synthwave 的紫粉橙渐变与地平线网格——那是另一个风格，本风格是坏掉的广播信号

设计原则：
- 性能红线：扫描线用 CSS 渐变叠层 + transform 滚动，故障用 transform/clip-path，绝不触发重排
- 无障碍红线：prefers-reduced-motion 下关闭抖动、跳帧与闪烁（防眩晕），停在清晰的测试卡终态
- 克制红线：故障是"点睛"，不是满屏癫痫——抖动幅度小、频率低，关键时刻才撕裂一下
- 可读红线：正文层不做通道分离（只在标题/装饰上做），保证正文清晰

## 官方设计系统完整规范（aiRules）

# 故障广播（Broadcast Glitch）设计系统

你是一个专精故障广播（Broadcast Glitch）风格的前端开发专家，生成的所有代码都必须严格遵循以下规范。

## 绝对禁止

- 禁止合成波/outrun 的紫粉橙日落渐变与地平线网格——那是另一个风格
- 禁止圆角、柔光、柔和阴影——这是硬电子信号不是柔 UI
- 禁止第四种颜色，禁止把三原信号色调浑或降饱和
- 禁止满屏持续癫痫式抖动——故障是点睛，幅度小频率低
- 禁止在正文层做通道分离（只在标题/装饰做），否则正文不可读
- 禁止动画 top/left/width/height——扫描线/故障用 transform/clip-path
- 禁止忽略 prefers-reduced-motion（抖动闪烁有眩晕风险）

## 必须遵守

- 背景用 CRT 近黑 #0B0B0E，永远覆一层缓缓滚动的扫描线（repeating-linear-gradient + transform 滚动）
- 只用三原信号色：故障红 #FF2E4C、CRT 青 #00E5D8、测试卡黄 #F5E000，取自电视/测试卡
- 标题做 RGB 通道分离：红青双影 text-shadow + 轻微随机抖动，制造信号错位感
- 故障动效用 steps() 硬切：跳帧位移、VHS 横向撕裂、信号条横扫，绝不平滑过渡
- 硬边方角、实色平涂、粗边框、等宽/压缩粗体字，一切都硬
- 用 SMPTE 测试卡彩条作为标志性装饰（白黄青绿品红红蓝七条）
- 开场用 CRT 开机白闪 + 收缩（scaleY 0→1）
- 所有故障/闪烁/抖动写 prefers-reduced-motion 关闭，停在清晰测试卡终态防眩晕

## 风格身份
- **名称**：Broadcast Glitch（故障广播 / Retro TV）
- **本质**：把老 CRT 电视的"信号不良"当成动态美学——扫描线、通道分离、跳帧、测试卡
- **气质**：怀旧、粗粝、电子、90 年代电视台呼号与 VHS 故障艺术
- **灵感来源**：SMPTE 测试卡、MTV/电视台 ident、VHS 磁带故障、datamosh

> 重要区分：这不是 synthwave / outrun。绝不用紫粉橙日落渐变与地平线网格。本风格是"坏掉的广播信号"，黑底、实色、硬边、扫描线。

---

## 绝对禁止

| 模式 | 原因 |
|---------|--------|
| 紫粉橙日落渐变 / 地平线网格 | 那是 synthwave/outrun，另一个风格；本风格是坏信号 |
| 圆角 / 柔光 / 柔和阴影 | 硬电子信号，不是柔 UI；一切方角实色 |
| 第四种颜色 / 调浑三原信号色 | 只有故障红/CRT 青/测试卡黄，取自电视三原色 |
| 满屏持续癫痫抖动 | 故障是点睛，幅度小频率低，关键时刻才撕裂 |
| 正文层做通道分离 | 正文必须可读；分离只用于标题/装饰 |
| 动画 top/left/width/height | 触发重排；扫描线/故障用 transform/clip-path |
| 缺少 prefers-reduced-motion 降级 | 抖动闪烁有眩晕风险，无障碍没有商量余地 |

## 必须遵守

### 信号舞台
- 背景 CRT 近黑 #0B0B0E，面板 #101014，永远覆一层滚动扫描线
- 文字荧光白 #EDEDED，等宽/压缩粗体
- 三原信号色：故障红 #FF2E4C、CRT 青 #00E5D8、测试卡黄 #F5E000

### 扫描线（永远在场）
```css
.bg-scanlines { background-image: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.7) 3px); }
@keyframes bg-scan { to { transform: translateY(6px); } }
.bg-scan { animation: bg-scan 0.4s steps(3) infinite; }
```
用一个 pointer-events-none 的绝对定位叠层覆盖全屏。

### 通道分离（招牌）
```css
/* 标题红青双影 */
h1 { text-shadow: 3px 0 #00E5D8, -3px 0 #FF2E4C; }
@keyframes bg-split { 0%,100% { text-shadow: 2px 0 #00E5D8, -2px 0 #FF2E4C; } 50% { text-shadow: 3px 0 #00E5D8, -3px 0 #FF2E4C; } }
```
只用于标题与装饰，正文保持单色清晰。

### 故障跳帧（steps 硬切）
```css
@keyframes bg-jitter { 0%,92%,100% { transform: translate(0,0); } 93% { transform: translate(-3px,1px); } 95% { transform: translate(2px,-1px); } }
.bg-jitter { animation: bg-jitter 4s steps(1) infinite; }
```
大部分时间静止，偶尔跳一下——不是持续抖。

### SMPTE 测试卡彩条
七条等宽：白 #EDEDED / 黄 #F5E000 / 青 #00E5D8 / 绿 #3DFF6E / 品红 #FF2E9A / 红 #FF2E4C / 蓝 #2E6BFF。用作角落装饰或分隔条。

### CRT 开机
```css
@keyframes bg-poweron { from { transform: scaleY(0.02); opacity: 0.2; } to { transform: scaleY(1); opacity: 1; } }
```

### 字体
标题/正文用等宽或压缩粗体（ui-monospace / "Azeret Mono" / "Unbounded" 一类），大写、tracking 拉开，硬朗电子感。

### 节奏
- 扫描线滚动 0.4s steps(3) 常驻；跳帧 4s 一次；分离脉动 2s；闪烁 1.2s
- 一切用 steps()，硬切不平滑

### 无障碍
```css
@media (prefers-reduced-motion: reduce) {
  .bg-scan, .bg-jitter, .bg-split, .bg-flicker, .bg-poweron { animation: none !important; }
}
```
关闭所有抖动闪烁，停在清晰测试卡终态。

## 自检清单

- [ ] CRT 黑底 + 常驻滚动扫描线
- [ ] 只有故障红/CRT 青/测试卡黄三色，无紫粉日落渐变
- [ ] 标题有 RGB 通道分离，正文单色可读
- [ ] 故障是偶发跳帧（steps 硬切），不是满屏持续抖
- [ ] 有 SMPTE 测试卡彩条元素
- [ ] 参与动画的只有 transform/opacity/clip-path
- [ ] 存在 prefers-reduced-motion 降级（防眩晕）

## 必须遵循（Do）

- 背景用 CRT 近黑 #0B0B0E，永远覆一层缓缓滚动的扫描线（repeating-linear-gradient + transform 滚动）
- 只用三原信号色：故障红 #FF2E4C、CRT 青 #00E5D8、测试卡黄 #F5E000，取自电视/测试卡
- 标题做 RGB 通道分离：红青双影 text-shadow + 轻微随机抖动，制造信号错位感
- 故障动效用 steps() 硬切：跳帧位移、VHS 横向撕裂、信号条横扫，绝不平滑过渡
- 硬边方角、实色平涂、粗边框、等宽/压缩粗体字，一切都硬
- 用 SMPTE 测试卡彩条作为标志性装饰（白黄青绿品红红蓝七条）
- 开场用 CRT 开机白闪 + 收缩（scaleY 0→1）
- 所有故障/闪烁/抖动写 prefers-reduced-motion 关闭，停在清晰测试卡终态防眩晕

## 绝对禁止（Don't）

- 禁止合成波/outrun 的紫粉橙日落渐变与地平线网格——那是另一个风格
- 禁止圆角、柔光、柔和阴影——这是硬电子信号不是柔 UI
- 禁止第四种颜色，禁止把三原信号色调浑或降饱和
- 禁止满屏持续癫痫式抖动——故障是点睛，幅度小频率低
- 禁止在正文层做通道分离（只在标题/装饰做），否则正文不可读
- 禁止动画 top/left/width/height——扫描线/故障用 transform/clip-path
- 禁止忽略 prefers-reduced-motion（抖动闪烁有眩晕风险）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#EDEDED]/30",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-none",
    "lg": "shadow-none",
    "none": "shadow-none",
    "hover": "hover:shadow-none",
    "focus": "focus:shadow-none",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-transform duration-100",
    "active": "active:translate-y-0.5",
    "hoverOpacity": "hover:[text-shadow:2px_0_#00E5D8,-2px_0_#FF2E4C]"
  },
  "typography": {
    "heading": "font-mono font-bold uppercase text-[#EDEDED] tracking-tight",
    "body": "font-mono text-[#EDEDED]/70",
    "mono": "font-mono uppercase tracking-[0.2em] text-[#00E5D8]",
    "sizes": {
      "hero": "text-[clamp(3rem,12vw,9rem)]",
      "h1": "text-5xl md:text-7xl",
      "h2": "text-3xl md:text-5xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-[11px]"
    }
  },
  "spacing": {
    "section": "py-20 md:py-28",
    "container": "px-6 md:px-10",
    "card": "p-6",
    "gap": {
      "sm": "gap-3",
      "md": "gap-6",
      "lg": "gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#0B0B0E]",
      "secondary": "bg-[#101014]",
      "accent": [
        "bg-[#FF2E4C]",
        "bg-[#00E5D8]",
        "bg-[#F5E000]"
      ]
    },
    "text": {
      "primary": "text-[#EDEDED]",
      "secondary": "text-[#EDEDED]/70",
      "muted": "text-[#EDEDED]/45"
    },
    "button": {
      "primary": "bg-[#FF2E4C] text-[#0B0B0E]",
      "secondary": "bg-transparent text-[#EDEDED] border-2 border-[#EDEDED]/40"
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
      "bg-gradient-to-r",
      "bg-gradient-to-br",
      "bg-gradient-to-b",
      "bg-gradient-to-t",
      "from-purple-500",
      "via-pink-500",
      "to-orange-400",
      "from-fuchsia-500",
      "to-amber-400",
      "blur-sm",
      "blur-md",
      "blur-lg",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "shadow-2xl",
      "drop-shadow-lg"
    ],
    "patterns": [
      "^rounded-(md|lg|xl|2xl|3xl|full)$",
      "^bg-gradient-",
      "^blur-",
      "^shadow-(md|lg|xl|2xl)$"
    ],
    "reasons": {
      "rounded-lg": "A CRT signal is hard-edged; use rounded-none (square corners only)",
      "bg-gradient-to-r": "Flat signal color only; gradients belong to synthwave, not a broken broadcast",
      "from-purple-500": "The purple-pink-orange sunset is outrun/synthwave — a different style; use glitch red/CRT cyan/test yellow",
      "blur-md": "No soft light or blur; the signal is sharp and electronic",
      "shadow-lg": "No soft shadows; depth is the scanline overlay and channel split, not elevation"
    }
  },
  "required": {
    "button": [
      "rounded-none",
      "border-2",
      "font-mono",
      "font-bold",
      "uppercase",
      "tracking-[0.15em]",
      "transition-transform",
      "duration-100",
      "active:translate-y-0.5"
    ],
    "card": [
      "bg-[#101014]",
      "border-2",
      "border-[#EDEDED]/30",
      "rounded-none"
    ],
    "input": [
      "bg-[#101014]",
      "rounded-none",
      "border-2",
      "border-[#EDEDED]/30",
      "font-mono",
      "text-[#00E5D8]",
      "placeholder-[#EDEDED]/25",
      "focus:outline-none",
      "focus:border-[#00E5D8]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Broadcast Glitch - a broken CRT signal, glowing */

:root {
  --bg-crt: #0B0B0E;
  --bg-panel: #101014;
  --bg-phosphor: #EDEDED;
  --bg-red: #FF2E4C;
  --bg-cyan: #00E5D8;
  --bg-yellow: #F5E000;
}

/* Scanline crawl */
@keyframes bg-scan { to { transform: translateY(6px); } }

/* Signal jitter: mostly still, occasional glitch jump (steps, hard cut) */
@keyframes bg-jitter {
  0%, 92%, 100% { transform: translate(0, 0); }
  93% { transform: translate(-3px, 1px); }
  95% { transform: translate(2px, -1px); }
  97% { transform: translate(-1px, 0); }
}

/* Chromatic split pulse: nudge the red/cyan shadows */
@keyframes bg-split {
  0%, 100% { text-shadow: 2px 0 var(--bg-cyan), -2px 0 var(--bg-red); }
  50% { text-shadow: 3px 0 var(--bg-cyan), -3px 0 var(--bg-red); }
}

/* Flicker: phosphor instability */
@keyframes bg-flicker { 0%, 100% { opacity: 1; } 50% { opacity: 0.45; } }

/* Power-on: CRT collapse open */
@keyframes bg-poweron { from { transform: scaleY(0.02); opacity: 0.2; } to { transform: scaleY(1); opacity: 1; } }

.bg-scanlines {
  background-image: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.7) 3px);
}
.bg-scan { animation: bg-scan 0.4s steps(3) infinite; }
.bg-jitter { animation: bg-jitter 4s steps(1) infinite; }
.bg-split { animation: bg-split 2s steps(2) infinite; }
.bg-flicker { animation: bg-flicker 1.2s steps(2) infinite; }
.bg-poweron { animation: bg-poweron 0.5s steps(4) both; }

@media (prefers-reduced-motion: reduce) {
  .bg-scan, .bg-jitter, .bg-split, .bg-flicker, .bg-poweron { animation: none !important; transform: none; opacity: 1; }
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 60,
  "contrast": {
    "score": 55,
    "ratio": 8.29,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#EDEDED",
        "bg": "#0B0B0E",
        "ratio": 16.79,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#EDEDED",
        "bg": "#0B0B0E",
        "ratio": 16.79,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#EDEDED",
        "bg": "#0B0B0E",
        "ratio": 16.79,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#EDEDED",
        "bg": "#101014",
        "ratio": 16.21,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#EDEDED",
        "bg": "#101014",
        "ratio": 16.21,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#0B0B0E",
        "bg": "#FF2E4C",
        "ratio": 5.38,
        "aa": true,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#EDEDED",
        "bg": "#FF2E4C",
        "ratio": 3.12,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#EDEDED",
        "bg": "#FF2E4C",
        "ratio": 3.12,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#EDEDED",
        "bg": "#00E5D8",
        "ratio": 1.36,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#EDEDED",
        "bg": "#00E5D8",
        "ratio": 1.36,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#EDEDED",
        "bg": "#F5E000",
        "ratio": 1.15,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#EDEDED",
        "bg": "#F5E000",
        "ratio": 1.15,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 72,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-mono font-bold uppercase text-[#EDEDED] tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
