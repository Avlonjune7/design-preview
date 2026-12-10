# Kinetic Typography（动力学排印）

- **Slug**: `kinetic-typography`
- **类型**: visual · **分类**: expressive
- **关键词**: 动态排印、可变字体、文字动画、跑马灯、动效
- **在线 Demo**: https://www.stylekit.top/zh/styles/kinetic-typography

## 定位与设计哲学

文字即界面的动态排印风格。墨黑舞台上，可变字体的字重与字宽成为动画本体：逐字登场、字重呼吸、滚动速度拉伸字宽。一切动效只属于文字，唯一的信号橙负责指路。

> Type is the interface. On an ink-black stage the variable font itself becomes the animation: staggered mask entrances, breathing weights, scroll-stretched widths — and one signal orange.

动力学排印的信条：文字不是排上去的，是登场的。当文字本身成为唯一主角，动效就不再是装饰，而是语气——字重是音量，字宽是呼吸，入场节奏是断句。

核心理念：
- 文字即界面：没有插图、没有图标堆砌，信息层级全部由字号、字重、字宽的巨大反差承担（12px 的注释与 12vw 的标题同屏）
- 可变字体是引擎：动画的不是位置和颜色，而是 font-variation-settings 的 wght 与 wdth 轴——这是别的风格做不到的原生动效
- 编舞规则：一屏只允许一个主导动效。逐字入场时别的元素安静；跑马灯滚动时标题静止
- 遮罩入场：文字从 overflow 遮罩下方升起（translateY 110% → 0），像幕布后走出的演员，绝不用平淡的 fade
- 唯一信号色：信号橙 #FF4D00 只用于主 CTA、关键词高亮和悬停反馈，永不铺底
- 动效即物理：离散入场与交互过渡使用 expo-out 缓动（cubic-bezier(0.22,1,0.36,1)），快启动慢落定；stagger 30-50ms 制造波浪

设计原则：
- 性能红线：只动 transform / opacity / font-variation-settings，绝不动 top/left/width 触发重排
- 无障碍红线：prefers-reduced-motion 下所有动画降级为静态终态，信息零丢失
- 交互反馈：hover 字重加粗或下划线扫入，active 缩放 0.98，focus 有可见轮廓
- 响应式：标题用 clamp() 流式缩放，移动端 stagger 间隔减半保持利落

## 官方设计系统完整规范（aiRules）

# 动力学排印（Kinetic Typography）设计系统

你是一个专精动力学排印（Kinetic Typography）风格的前端开发专家，生成的所有代码都必须严格遵循以下规范。

## 绝对禁止

- 禁止动画 top/left/width/height 等布局属性（重排卡顿）——只许 transform/opacity/font-variation-settings
- 禁止一屏同时跑多个主导动效（编舞规则：一次一个主角）
- 禁止用图片或插画抢文字的戏（本风格里图像最多是背景纹理）
- 禁止超过一个强调色，禁止把信号橙铺成大面积底色
- 禁止平淡的 opacity-only 淡入代替遮罩上升
- 禁止离散入场或交互过渡超过 1.2s，或对这些一次性过渡使用 linear；连续装饰循环不受此时长限制，呼吸可用 2.4s ease-in-out，跑马灯可用 24s linear 保持匀速
- 禁止忽略 prefers-reduced-motion

## 必须遵守

- 背景用近黑墨色 #0B0B0C，文字用暖骨白 #F4F1EB，制造高对比舞台感
- 加载可变字体（如 Anybody，wght 100-900 + wdth 50-150 双轴）作为展示字体
- 标题入场用遮罩上升：外层 overflow-hidden，内层 translateY(110%) 动画到 0，逐字/逐词 stagger 30-50ms
- 离散入场和交互过渡使用 expo-out：cubic-bezier(0.22,1,0.36,1)，入场 0.7-0.9s、hover 反馈 0.3-0.5s；连续装饰循环单独设定节奏
- 用 font-variation-settings 动画字重（呼吸 300-800）与字宽（滚动速度联动 100-150）
- 字号反差拉满：标签 11-12px 大写宽字距 + 标题 clamp(3rem,10vw,9rem) tracking-tight
- 跑马灯用 CSS 无缝循环（内容复制两份 + translateX -50%），hover 暂停；自动播放且超过 5 秒并与其他内容并列的滚动信息，还要提供可持续使用的暂停／停止／隐藏机制
- 信号橙 #FF4D00 只出现在主 CTA、关键词与悬停态
- 所有动画都写 prefers-reduced-motion 降级到静态终态

## 风格身份
- **名称**：Kinetic Typography（动力学排印）
- **本质**：文字即界面；可变字体本身就是动画引擎
- **气质**：自信、富有节奏感、编辑感与野兽派交织、如舞台一般
- **灵感来源**：动态海报、片头字幕序列、Studio Dumbar 一脉的字体实验

---

## 绝对禁止

| 模式 | 原因 |
|---------|--------|
| 给 top/left/width/height/margin 做动画 | 触发重排卡顿；只允许 transform、opacity、font-variation-settings 参与动画 |
| 一屏同时出现多个主导动效 | 编舞规则：一次只有一个主角 |
| 图片／插画与文字抢戏 | 文字才是舞台的主人；图像最多只是纹理 |
| 超过一个强调色；把橙色铺成大面积表面 | #FF4D00 是信号色，绝不能作为填充色 |
| 只用 opacity 做入场淡入 | 遮罩上升才是本风格的招牌；平淡淡入是禁止的 |
| 离散入场或交互过渡超过 1.2s，或对这些过渡使用 linear | 会失去干脆的节奏感；入场使用 0.7-0.9s 的 expo-out。连续装饰循环不受该时长限制，跑马灯用 linear 保持匀速 |
| 缺少 prefers-reduced-motion 降级 | 无障碍体验没有商量余地 |

## 必须遵守

### 舞台
- 背景 #0B0B0C（近黑墨色），抬升面 #141416
- 文字 #F4F1EB（暖骨白），次要文字 rgba(244,241,235,0.55)
- 唯一强调色 #FF4D00：仅用于主 CTA、关键词、悬停反馈

### 可变字体引擎
```html
<link rel="stylesheet" href="https://fonts.loli.net/css2?family=Anybody:wdth,wght@50..150,100..900&display=swap" />
```
展示字体栈：font-family: "Anybody", Archivo, ui-sans-serif, sans-serif
（fonts.googleapis.com 同样可用；loli.net 是它的国内镜像，方便中国大陆访问）

### 遮罩上升入场（招牌）
```html
<span class="block overflow-hidden">
  <span class="inline-block" style="transform: translateY(110%); animation: kt-rise 0.9s cubic-bezier(0.22,1,0.36,1) both; animation-delay: calc(var(--i) * 40ms)">Word</span>
</span>
```
```css
@keyframes kt-rise { to { transform: translateY(0); } }
```

### 字重呼吸
```css
@keyframes kt-breathe {
  from { font-variation-settings: "wght" 300; }
  to { font-variation-settings: "wght" 800; }
}
.kt-breathe { animation: kt-breathe 2.4s ease-in-out infinite alternate; }
```
每屏只用在一个关键词上。

### 滚动速度拉伸字宽（进阶，JS）
```js
let last = scrollY, vel = 0;
(function tick() {
  vel = vel * 0.9 + Math.abs(scrollY - last) * 0.1; last = scrollY;
  el.style.fontVariationSettings = `"wght" 700, "wdth" ${Math.min(150, 100 + vel * 2)}`;
  requestAnimationFrame(tick);
})();
```

### GSAP 配方（可选，项目已有 gsap 时优先）
```js
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
gsap.registerPlugin(ScrollTrigger, SplitText);
const split = SplitText.create(".headline", { type: "chars" });
gsap.from(split.chars, {
  yPercent: 110, stagger: 0.04, duration: 0.9, ease: "expo.out",
  scrollTrigger: { trigger: ".headline", start: "top 80%" },
});
```

### 跑马灯
把内容复制两份放进 track；track 做 translateX(-50%) 的 linear infinite 24s 动画。linear 保持轨道匀速，24s 是一次完整滚动循环，不是入场过渡时长；保留 hover 暂停。自动播放且超过 5 秒并与其他内容并列的滚动信息，还要提供可持续使用的暂停／停止／隐藏机制。

### 字号系统
- 标签：11-12px，大写，letter-spacing 0.2-0.3em
- 正文：15-16px，line-height 1.6
- 标题：clamp(3rem, 10vw, 9rem)，letter-spacing -0.02em，line-height 0.95

### 节奏
- 离散入场与交互过渡使用 cubic-bezier(0.22,1,0.36,1) 的 expo-out
- 入场 0.7-0.9s；hover 反馈 0.3-0.5s；逐字 stagger 30-50ms，逐行 stagger 80-120ms
- 连续装饰循环不套用离散过渡的时长和缓动限制：呼吸可用 2.4s ease-in-out infinite alternate，跑马灯可用 24s linear infinite 保持匀速

### 无障碍
```css
@media (prefers-reduced-motion: reduce) {
  .kt-line > span, .kt-breathe, .kt-marquee-track { animation: none; transform: none; }
}
```
所有元素都停在各自的静态终态，信息零丢失。

## 自检清单

- [ ] 墨色舞台、骨白文字、唯一橙色信号
- [ ] 标题使用遮罩上升 + stagger，绝不使用平淡淡入
- [ ] 参与动画的只有 transform/opacity/font-variation-settings
- [ ] 一屏只有一个主导动效
- [ ] 存在 prefers-reduced-motion 降级
- [ ] 离散入场与交互过渡使用 expo-out；连续装饰循环使用适合其运动方式的时长和缓动

## 必须遵循（Do）

- 背景用近黑墨色 #0B0B0C，文字用暖骨白 #F4F1EB，制造高对比舞台感
- 加载可变字体（如 Anybody，wght 100-900 + wdth 50-150 双轴）作为展示字体
- 标题入场用遮罩上升：外层 overflow-hidden，内层 translateY(110%) 动画到 0，逐字/逐词 stagger 30-50ms
- 离散入场和交互过渡使用 expo-out：cubic-bezier(0.22,1,0.36,1)，入场 0.7-0.9s、hover 反馈 0.3-0.5s；连续装饰循环单独设定节奏
- 用 font-variation-settings 动画字重（呼吸 300-800）与字宽（滚动速度联动 100-150）
- 字号反差拉满：标签 11-12px 大写宽字距 + 标题 clamp(3rem,10vw,9rem) tracking-tight
- 跑马灯用 CSS 无缝循环（内容复制两份 + translateX -50%），hover 暂停；自动播放且超过 5 秒并与其他内容并列的滚动信息，还要提供可持续使用的暂停／停止／隐藏机制
- 信号橙 #FF4D00 只出现在主 CTA、关键词与悬停态
- 所有动画都写 prefers-reduced-motion 降级到静态终态

## 绝对禁止（Don't）

- 禁止动画 top/left/width/height 等布局属性（重排卡顿）——只许 transform/opacity/font-variation-settings
- 禁止一屏同时跑多个主导动效（编舞规则：一次一个主角）
- 禁止用图片或插画抢文字的戏（本风格里图像最多是背景纹理）
- 禁止超过一个强调色，禁止把信号橙铺成大面积底色
- 禁止平淡的 opacity-only 淡入代替遮罩上升
- 禁止离散入场或交互过渡超过 1.2s，或对这些一次性过渡使用 linear；连续装饰循环不受此时长限制，呼吸可用 2.4s ease-in-out，跑马灯可用 24s linear 保持匀速
- 禁止忽略 prefers-reduced-motion

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#F4F1EB]/20",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-none",
    "lg": "shadow-none",
    "none": "shadow-none",
    "hover": "hover:shadow-none",
    "focus": "focus:shadow-[0_0_0_2px_rgba(255,77,0,0.4)]",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
    "active": "active:scale-[0.98]",
    "hoverOpacity": "hover:text-[#F4F1EB]"
  },
  "typography": {
    "heading": "font-bold text-[#F4F1EB] tracking-tight leading-[0.95]",
    "body": "text-[#F4F1EB]/70",
    "mono": "font-mono text-[#F4F1EB]/50 uppercase tracking-[0.25em]",
    "sizes": {
      "hero": "text-[clamp(3rem,10vw,9rem)]",
      "h1": "text-5xl md:text-7xl",
      "h2": "text-3xl md:text-5xl",
      "h3": "text-2xl md:text-3xl",
      "body": "text-sm md:text-base",
      "small": "text-[11px]"
    }
  },
  "spacing": {
    "section": "py-20 md:py-32",
    "container": "px-6 md:px-10",
    "card": "py-8 px-1",
    "gap": {
      "sm": "gap-3",
      "md": "gap-6",
      "lg": "gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#0B0B0C]",
      "secondary": "bg-[#141416]",
      "accent": [
        "bg-[#FF4D00]"
      ]
    },
    "text": {
      "primary": "text-[#F4F1EB]",
      "secondary": "text-[#F4F1EB]/70",
      "muted": "text-[#F4F1EB]/45"
    },
    "button": {
      "primary": "bg-[#FF4D00] text-[#0B0B0C]",
      "secondary": "bg-transparent text-[#F4F1EB] border border-[#F4F1EB]/25"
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
      "from-indigo-600",
      "via-purple-600",
      "to-pink-500",
      "duration-100",
      "duration-2000",
      "ease-linear",
      "italic"
    ],
    "patterns": [
      "^rounded-(lg|xl|2xl|3xl|full)$",
      "^shadow-(md|lg|xl|2xl)$",
      "^bg-gradient-",
      "^duration-(100|150|2000)$",
      "^ease-linear$"
    ],
    "reasons": {
      "rounded-lg": "Kinetic typography uses sharp editorial edges (rounded-none)",
      "rounded-full": "Sharp editorial edges only; pills soften the type stage",
      "shadow-lg": "Depth comes from type contrast, never drop shadows",
      "bg-gradient-to-r": "The stage is flat ink; gradients dilute the type",
      "from-indigo-600": "No AI-cliche gradients; ink, bone and one signal orange only",
      "duration-100": "Motion needs room to breathe: 300-900ms with expo-out",
      "duration-2000": "Animations over 1.2s drag; keep entrances under 0.9s",
      "ease-linear": "Linear easing is lifeless; use cubic-bezier(0.22,1,0.36,1)",
      "italic": "Emphasis comes from weight and width axes, not slant"
    }
  },
  "required": {
    "button": [
      "uppercase",
      "tracking-[0.15em]",
      "font-semibold",
      "rounded-none",
      "transition-all",
      "duration-500",
      "ease-[cubic-bezier(0.22,1,0.36,1)]",
      "active:scale-[0.98]"
    ],
    "card": [
      "border-t",
      "border-[#F4F1EB]/15",
      "rounded-none",
      "hover:border-[#FF4D00]",
      "transition-colors",
      "duration-500"
    ],
    "input": [
      "bg-transparent",
      "border-b",
      "border-[#F4F1EB]/20",
      "rounded-none",
      "text-[#F4F1EB]",
      "placeholder-[#F4F1EB]/25",
      "focus:outline-none",
      "focus:border-[#FF4D00]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Kinetic Typography Global Styles */

:root {
  --kt-ink: #0B0B0C;
  --kt-ink-raised: #141416;
  --kt-bone: #F4F1EB;
  --kt-signal: #FF4D00;
  --kt-muted: rgba(244, 241, 235, 0.55);
  --kt-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --kt-duration: 0.9s;
  --kt-stagger: 40ms;
}

/* Mask-rise entrance: wrap each line in .kt-line, put text in a child span */
.kt-line {
  overflow: hidden;
  display: block;
}
.kt-line > span {
  display: inline-block;
  transform: translateY(110%);
  animation: kt-rise var(--kt-duration) var(--kt-ease) both;
}

@keyframes kt-rise {
  to { transform: translateY(0); }
}

/* Variable-font weight breathing */
@keyframes kt-breathe {
  from { font-variation-settings: "wght" 300; }
  to { font-variation-settings: "wght" 800; }
}
.kt-breathe { animation: kt-breathe 2.4s ease-in-out infinite alternate; }

/* Seamless marquee: duplicate the strip content twice inside .kt-marquee-track */
.kt-marquee { overflow: hidden; white-space: nowrap; }
.kt-marquee-track {
  display: inline-flex;
  animation: kt-marquee 24s linear infinite;
}
.kt-marquee:hover .kt-marquee-track { animation-play-state: paused; }
@keyframes kt-marquee {
  to { transform: translateX(-50%); }
}

@media (prefers-reduced-motion: reduce) {
  .kt-line > span { animation: none; transform: none; }
  .kt-breathe { animation: none; font-variation-settings: "wght" 700; }
  .kt-marquee-track { animation: none; }
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 77,
  "contrast": {
    "score": 76,
    "ratio": 12.1,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#F4F1EB",
        "bg": "#0B0B0C",
        "ratio": 17.45,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#F4F1EB",
        "bg": "#0B0B0C",
        "ratio": 17.45,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#F4F1EB",
        "bg": "#0B0B0C",
        "ratio": 17.45,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#F4F1EB",
        "bg": "#141416",
        "ratio": 16.32,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#F4F1EB",
        "bg": "#141416",
        "ratio": 16.32,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#0B0B0C",
        "bg": "#FF4D00",
        "ratio": 5.91,
        "aa": true,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#F4F1EB",
        "bg": "#FF4D00",
        "ratio": 2.95,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#F4F1EB",
        "bg": "#FF4D00",
        "ratio": 2.95,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      }
    ]
  },
  "readability": {
    "score": 80,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-bold text-[#F4F1EB] tracking-tight leading-[0.95]",
    "lineHeight": "not-evaluated"
  },
  "grade": "B"
}
```
