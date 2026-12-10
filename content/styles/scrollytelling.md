# Scrollytelling（滚动叙事）

- **Slug**: `scrollytelling`
- **类型**: layout · **分类**: expressive
- **关键词**: 滚动叙事、数据故事、步进、揭示、长报道、sticky
- **在线 Demo**: https://www.stylekit.top/zh/styles/scrollytelling

## 定位与设计哲学

滚动就是叙事进度条。一块 sticky 画布钉在视口中央，文字步骤逐段划过时触发画布状态切换——数字跳动、图形变形、图层点亮。信息随阅读进度一帧帧揭示，像纽约时报的数据长报道。

> Scrolling is the narrative timeline. A sticky canvas pins to the viewport while text steps trigger discrete state changes — numbers count, shapes morph, layers light up, revealing the story frame by frame like a data feature.

滚动叙事的信条：滚动不是浏览，是播放。当读者向下滚动，他们不是在翻页，而是在推动一条时间线——每个滚动位置对应故事的一帧，sticky 画布是舞台，文字步骤是旁白。

核心理念：
- 滚动即进度条：页面高度就是故事时长。读者用滚动速度控制自己的节奏，快进或倒带都由他们
- sticky 画布 + 步进文字：一块可视化钉在视口（position: sticky），文字段落（steps）在其上滚动；每个 step 进入视口时用 IntersectionObserver 切换画布状态
- 一次一个焦点：每一步只揭示一个新信息——一个数字、一条线、一个高亮。信息过载会毁掉叙事张力
- 状态是离散的：画布在有限的几个明确状态间切换（step 0/1/2/3…），不是连续 scrub。离散状态更好读、更好维护、无障碍更友好
- 数据是主角：图表、地图、数字动画是内容本身，不是插图。排版服务于让数据说话
- 克制的调色：深底 + 一支主强调（信号蓝 #2F6FED）+ 一支对比警示色（朱红 #E8503A），多了就乱

设计原则：
- 性能红线：画布状态用 transform/opacity 过渡，绝不在 scroll 事件里重算布局；IntersectionObserver 触发，不是 scroll 监听里读 offsetTop
- 无障碍红线：prefers-reduced-motion 下过渡瞬时完成（无补间），所有 step 文字始终可读，画布终态可访问；阅读顺序 = DOM 顺序
- 移动端：sticky 画布置顶或占半屏，文字在下方；绝不让画布挤掉文字
- 数字诚实：计数动画只是呈现，真实数值必须在 DOM 里可被读屏和搜索引擎读到

## 官方设计系统完整规范（aiRules）

# 滚动叙事（Scrollytelling）设计系统

你是一个专精滚动叙事（Scrollytelling，滚动驱动的数据叙事）风格的前端开发专家，生成的所有代码都必须严格遵循以下规范。

## 绝对禁止

- 禁止在 scroll 事件里读 offsetTop/getBoundingClientRect 做连续 scrub（卡顿）——用 IntersectionObserver 触发离散状态
- 禁止一步塞多个新信息（叙事张力崩塌）
- 禁止画布状态改布局属性（top/width/height）——只用 transform/opacity
- 禁止让计数动画成为唯一数值来源（读屏/SEO 读不到）
- 禁止移动端画布挤掉文字
- 禁止超过两个强调色
- 禁止省略 prefers-reduced-motion 瞬时降级

## 必须遵守

- 深底 #0E1116 + 暖白文字 #F7F5F0，营造数据长报道的沉浸感（也可反相：浅底深字）
- 一块 sticky 画布 position: sticky; top: 0; height: 100vh 钉在视口，文字 steps 在其上滚动
- 用 IntersectionObserver 监听每个 step 进入视口，切换画布到对应离散状态
- 每一步只揭示一个焦点：一个数字、一条线、一个高亮层
- 数字用 count-up 动画呈现，但真实数值写进 DOM 供读屏/SEO
- 画布状态过渡只用 transform/opacity，时长 0.5-0.8s ease-out
- 主强调信号蓝 #2F6FED 指示当前焦点，朱红 #E8503A 只用于对比/警示
- step 文字块之间留足空白（每块至少 60-80vh），给读者思考与画布过渡的时间
- prefers-reduced-motion 下过渡瞬时、计数直接显终值，阅读顺序不变

## 风格身份
- **名称**：Scrollytelling（滚动叙事）
- **本质**：滚动即播放；sticky 画布配合步进文字驱动一段数据故事
- **气质**：编辑感、新闻纪实感、克制考究、以数据为先
- **灵感来源**：纽约时报／The Pudding／路透 Graphics 的滚动驱动专题

---

## 绝对禁止

| 模式 | 原因 |
|---------|--------|
| 在 scroll 事件里读取 offsetTop/getBoundingClientRect 做连续 scrub | 会卡顿；应改用 IntersectionObserver 触发离散状态 |
| 一步塞入多条新信息 | 叙事张力会崩塌 |
| 给画布状态添加布局属性动画（top/width/height） | 只能用 transform/opacity |
| 让 count-up 成为数字的唯一来源 | 读屏软件和 SEO 都读不到 |
| 移动端画布挤占文字空间 | 文字必须始终保持可读 |
| 超过两种强调色 | 会变成视觉噪音 |
| 缺少 prefers-reduced-motion 的瞬时降级 | 无障碍体验没有商量余地 |

## 必须遵守

### 调色
- 深底 #0E1116，抬升面 #1C2530，文字 #F7F5F0（也可反相为浅色）
- 主强调信号蓝 #2F6FED（当前焦点）
- 对比警示朱红 #E8503A（仅用于对比／警示）

### 核心结构：sticky 画布 + 步进文字
两部分叠加：
1. 一块 sticky 画布：position: sticky; top: 0; height: 100vh，承载可视化内容（图表／地图／数字／图层）
2. 一列 step 文字块：每块 min-height 80vh，处于正常文档流中
可以让透明的文字 step 叠在低 z-index 的画布上方，也可以分成两栏（画布一侧 sticky，文字另一侧滚动）。

### 步进触发（招牌，IntersectionObserver）
```js
const steps = document.querySelectorAll("[data-step]");
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) setCanvasState(Number(e.target.dataset.step));
  });
}, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });  // 当某个 step 居中时触发
steps.forEach((s) => io.observe(s));
```

### 画布状态切换
- 离散状态 0/1/2/3……，每个状态对应一个焦点
- 图层通过 .st-layer[data-active] 控制 opacity/transform 实现交叉淡入淡出
- 数字 count-up：用 rAF 从旧值补间到新值，但 DOM 中要保留真实的终值

### 数字诚实
```html
<span aria-label="1,240 people">
  <span data-count-to="1240" aria-hidden>0</span>
</span>
```

### React 实现要点
- useRef 保存画布状态，useState 保存当前 step
- 在 useEffect 中创建 IntersectionObserver，并在 cleanup 中 disconnect
- reduced-motion：用 matchMedia 检测；命中时把过渡时长清零，数字直接跳到终值

### GSAP 配方（可选，项目已有 gsap 时优先）
```js
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.create({ trigger: ".st-canvas", pin: true, start: "top top", end: "+=300%" });
gsap.utils.toArray("[data-step]").forEach((el, i) => {
  ScrollTrigger.create({ trigger: el, start: "top center", onEnter: () => setState(i), onEnterBack: () => setState(i) });
});
```

### 排版
- 数字／标题使用 grotesque 无衬线字体（Archivo / Inter），强化数据感
- step 标题 text-2xl~3xl bold，正文 max-width 40ch，便于分步阅读
- 章节／step 编号使用等宽字体 + 信号蓝

## 自检清单

- [ ] 深底 + 一种信号蓝 + 一种朱红，强调色不超过两种
- [ ] 画布 sticky 钉住，文字 step 在其上滚动
- [ ] step 通过 IntersectionObserver 触发离散状态，而非连续 scroll scrub
- [ ] 每个 step 只揭示一个焦点
- [ ] count-up 的真实数值保留在 DOM 中供读屏使用
- [ ] 画布过渡只使用 transform/opacity
- [ ] 存在 prefers-reduced-motion 的瞬时降级

## 必须遵循（Do）

- 深底 #0E1116 + 暖白文字 #F7F5F0，营造数据长报道的沉浸感（也可反相：浅底深字）
- 一块 sticky 画布 position: sticky; top: 0; height: 100vh 钉在视口，文字 steps 在其上滚动
- 用 IntersectionObserver 监听每个 step 进入视口，切换画布到对应离散状态
- 每一步只揭示一个焦点：一个数字、一条线、一个高亮层
- 数字用 count-up 动画呈现，但真实数值写进 DOM 供读屏/SEO
- 画布状态过渡只用 transform/opacity，时长 0.5-0.8s ease-out
- 主强调信号蓝 #2F6FED 指示当前焦点，朱红 #E8503A 只用于对比/警示
- step 文字块之间留足空白（每块至少 60-80vh），给读者思考与画布过渡的时间
- prefers-reduced-motion 下过渡瞬时、计数直接显终值，阅读顺序不变

## 绝对禁止（Don't）

- 禁止在 scroll 事件里读 offsetTop/getBoundingClientRect 做连续 scrub（卡顿）——用 IntersectionObserver 触发离散状态
- 禁止一步塞多个新信息（叙事张力崩塌）
- 禁止画布状态改布局属性（top/width/height）——只用 transform/opacity
- 禁止让计数动画成为唯一数值来源（读屏/SEO 读不到）
- 禁止移动端画布挤掉文字
- 禁止超过两个强调色
- 禁止省略 prefers-reduced-motion 瞬时降级

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-white/10",
    "radius": "rounded-md",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_1px_2px_rgba(0,0,0,0.4)]",
    "md": "shadow-[0_4px_16px_rgba(0,0,0,0.5)]",
    "lg": "shadow-[0_16px_48px_rgba(0,0,0,0.6)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_8px_28px_rgba(47,111,237,0.25)]",
    "focus": "focus-visible:ring-2 focus-visible:ring-[#2F6FED]/50 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0E1116]",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-200 ease-out",
    "active": "active:scale-[0.98]",
    "hoverOpacity": "hover:bg-[#2560d4]"
  },
  "typography": {
    "heading": "font-bold text-[#F7F5F0] tracking-tight",
    "body": "text-[#F7F5F0]/70 leading-relaxed",
    "mono": "font-mono text-[#2F6FED] uppercase tracking-widest",
    "sizes": {
      "hero": "text-5xl md:text-7xl",
      "h1": "text-4xl md:text-5xl",
      "h2": "text-3xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-base md:text-lg",
      "small": "text-sm"
    }
  },
  "spacing": {
    "section": "py-20 md:py-28",
    "container": "px-6 md:px-8",
    "card": "py-4 pl-6",
    "gap": {
      "sm": "gap-4",
      "md": "gap-8",
      "lg": "gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#0E1116]",
      "secondary": "bg-[#1C2530]",
      "accent": [
        "bg-[#2F6FED]"
      ]
    },
    "text": {
      "primary": "text-[#F7F5F0]",
      "secondary": "text-[#F7F5F0]/70",
      "muted": "text-[#F7F5F0]/45"
    },
    "button": {
      "primary": "bg-[#2F6FED] text-white",
      "secondary": "bg-[#1C2530] text-[#F7F5F0] border border-white/10"
    }
  },
  "forbidden": {
    "classes": [
      "bg-white",
      "bg-gray-100",
      "bg-gradient-to-r",
      "from-indigo-600",
      "via-purple-600",
      "to-pink-500",
      "rounded-full",
      "duration-1000"
    ],
    "patterns": [
      "^bg-gradient-",
      "^bg-white$",
      "^from-(indigo|purple|pink|fuchsia)-"
    ],
    "reasons": {
      "bg-white": "Scrollytelling uses a dark data-feature base #0E1116 (or a controlled paper variant)",
      "bg-gradient-to-r": "The stage is flat; focus comes from signal-blue highlights, not gradients",
      "from-indigo-600": "No AI-cliche gradients; one signal blue and one vermilion accent only",
      "rounded-full": "Chart/data UI reads better with restrained rounded-md, not pills",
      "duration-1000": "Step transitions stay 0.5-0.8s so the narrative keeps pace"
    }
  },
  "required": {
    "button": [
      "font-semibold",
      "rounded-md",
      "active:scale-[0.98]",
      "focus:outline-none",
      "focus-visible:ring-2",
      "focus-visible:ring-[#2F6FED]/50",
      "transition-all",
      "duration-200"
    ],
    "card": [
      "border-l-2",
      "border-[#2F6FED]",
      "pl-6",
      "py-4",
      "bg-transparent"
    ],
    "input": [
      "bg-[#1C2530]",
      "border",
      "border-white/10",
      "rounded-md",
      "text-[#F7F5F0]",
      "placeholder-[#F7F5F0]/30",
      "focus:outline-none",
      "focus:border-[#2F6FED]",
      "focus:ring-2",
      "focus:ring-[#2F6FED]/30",
      "transition-all",
      "duration-200"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Scrollytelling Global Styles */

:root {
  --st-base: #0E1116;
  --st-surface: #1C2530;
  --st-paper: #F7F5F0;
  --st-signal: #2F6FED;
  --st-alert: #E8503A;
  --st-ease: cubic-bezier(0.22, 1, 0.36, 1);
}

/* The pinned stage */
.st-sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Step narration blocks — give each room to breathe */
.st-step {
  min-height: 80vh;
  display: flex;
  align-items: center;
}

/* Canvas layers cross-fade / slide between discrete states (transform+opacity only) */
.st-layer {
  transition: opacity 0.6s var(--st-ease), transform 0.6s var(--st-ease);
  will-change: opacity, transform;
}
.st-layer[data-active="false"] { opacity: 0; }
.st-layer[data-active="true"] { opacity: 1; }

@media (prefers-reduced-motion: reduce) {
  .st-layer { transition: none; }
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 79,
  "contrast": {
    "score": 76,
    "ratio": 11.67,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#F7F5F0",
        "bg": "#0E1116",
        "ratio": 17.36,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#F7F5F0",
        "bg": "#0E1116",
        "ratio": 17.36,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#F7F5F0",
        "bg": "#0E1116",
        "ratio": 17.36,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#F7F5F0",
        "bg": "#1C2530",
        "ratio": 14.21,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#F7F5F0",
        "bg": "#1C2530",
        "ratio": 14.21,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#2F6FED",
        "ratio": 4.55,
        "aa": true,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#F7F5F0",
        "bg": "#2F6FED",
        "ratio": 4.17,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#F7F5F0",
        "bg": "#2F6FED",
        "ratio": 4.17,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-base md:text-lg",
    "fontWeight": "font-bold text-[#F7F5F0] tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "B"
}
```
