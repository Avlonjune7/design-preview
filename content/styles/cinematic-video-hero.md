# Cinematic Video Hero（电影视频首屏）

- **Slug**: `cinematic-video-hero`
- **类型**: visual · **分类**: expressive
- **关键词**: 电影感、视频背景、首屏、循环、海报帧、预告片
- **在线 Demo**: https://www.stylekit.top/zh/styles/cinematic-video-hero

## 定位与设计哲学

以短循环视频开场的电影级首屏。海报帧先出作 LCP，视频进视口才静音自动播、无缝循环；文字压在可读性遮罩上，暗场调色与缓慢运动营造预告片般的沉浸开场。

> A cinematic opener led by a short looping video. A poster frame paints first as the LCP; the muted video autoplays and loops only in view; dark grading builds a trailer-like immersive entrance.

电影视频首屏的信条：开场是一部预告片，不是一张幻灯片。视频给静态页面注入时间感——光在流动、雾在飘、色在呼吸——但它必须先让位于性能：海报帧秒开，视频悄悄补上。

核心理念：
- 海报优先：poster 帧是 LCP，必须瞬间可见（AVIF/WebP，小而精）。视频是渐进增强，不是首屏依赖
- 视频是氛围不是内容：背景视频承载情绪与运动感，关键信息永远在文字层，不在视频里（视频可能不播）
- 静音自动循环：muted + autoplay + loop + playsInline，无声才能自动播；短循环（6-10s）无缝衔接，绝不突兀跳帧
- 可读性遮罩：文字压视频必铺渐变暗罩，保证 4.5:1；视频再动也不能吃掉文字
- 暗场电影调色：近黑底 + 低饱和冷暖对撞 + 一支暖金强调（#E4C063），像调色过的胶片
- 缓慢运动：镜头感的慢，不是花哨的快。运动服务氛围，快了就晕

设计原则：
- 性能红线：video preload="none"、进视口才 load/play（IntersectionObserver）、poster 属性兜底；显式宽高比防 CLS；hero 之外不放自动播视频
- 流量与降级：honor prefers-reduced-motion（不自动播、显 poster 静帧）、honor Save-Data（不加载视频）、移动端可只显 poster
- 格式：优先 webm(VP9/AV1) + mp4(H.264) 双 source；始终配 poster
- 无障碍：视频纯装饰要 aria-hidden；有信息的配 <track> 字幕；给用户暂停入口

## 官方设计系统完整规范（aiRules）

# 电影视频首屏设计系统

你是一位专精于电影感视频首屏（Cinematic Video Hero）界面的前端开发专家。生成的所有代码都必须严格遵守以下规范。

## 绝对禁止

- 禁止视频作 LCP 依赖 / 省略 poster（首屏白屏、LCP 爆炸）
- 禁止 preload="auto" 或自动加载大视频（流量与性能灾难）
- 禁止把关键信息放进视频（视频可能不播 / 被降级）
- 禁止有声自动播（浏览器会拦，且打扰用户）
- 禁止文字直接压视频不加遮罩
- 禁止快速/跳变运动或不无缝的循环
- 禁止忽略 prefers-reduced-motion 与移动端降级

## 必须遵守

- 海报帧作 LCP：poster 属性 + AVIF/WebP，小而清晰，秒开
- 视频 muted + autoplay + loop + playsInline，无声无缝短循环（6-10s）
- video preload="none"，用 IntersectionObserver 进视口才 load()/play()
- 文字压视频必铺渐变可读性遮罩，保证 4.5:1 对比
- 暗场电影调色：近黑 #05060A 底 + 一支暖金 #E4C063 强调
- 显式 aspect-ratio 或固定容器高度防 CLS
- 双格式 source：webm(VP9) + mp4(H.264)，始终配 poster
- 缓慢镜头感运动，关键信息全在文字层不在视频里
- prefers-reduced-motion / Save-Data 下不自动播、显 poster 静帧

## 风格身份
- **名称**：Cinematic Video Hero（电影视频首屏）
- **本质**：开场是一部预告片；短循环视频注入时间感，但出于性能考虑必须由海报帧率先出场
- **气质**：电影感、沉浸氛围、高端、预告片质感
- **灵感来源**：电影公司官网首屏、产品发布预告片、流媒体平台的 hero 视频

---

## 绝对禁止

| 模式 | 原因 |
|---------|--------|
| 视频作为 LCP 依赖 / 不设 poster | 首屏白屏，LCP 爆炸 |
| preload="auto" 或自动加载大体积视频 | 流量与性能双重灾难 |
| 把关键信息放进视频里 | 视频可能不播放，或被降级 |
| 有声自动播放 | 浏览器会拦截，且打扰用户 |
| 文字直接压在视频上不加遮罩 | 不可读，对比度不达标 |
| 快速 / 跳变运动，或不无缝的循环 | 破坏电影感 |
| 忽略 prefers-reduced-motion 或移动端降级 | 无障碍与流量双双失守 |

## 必须遵守

### 海报优先（poster = LCP）
视频必须携带 poster 属性，指向一张小而清晰的 AVIF/WebP 首帧图。poster 瞬间绘制、作为 LCP；视频只是渐进增强。设置显式 aspect-ratio（如 h-screen 或 aspect-video）防止 CLS。

### 视频加载与播放
- 属性：muted loop playsInline preload="none" + poster
- 只在进入视口时播放（IntersectionObserver），绝不在页面加载时就 load：
```js
const io = new IntersectionObserver(([e]) => {
  if (e.isIntersecting) { v.load(); v.play().catch(() => {}); io.disconnect(); }
}, { threshold: 0.25 });
io.observe(v);
```
- 双格式 source：`<source src="x.webm" type="video/webm"><source src="x.mp4" type="video/mp4">`

### 可读性遮罩
文字压在视频上之前，先铺一层渐变暗罩，保证 4.5:1：
`linear-gradient(to top, rgba(5,6,10,0.78), rgba(5,6,10,0.2) 45%, rgba(5,6,10,0.45))`

### 暗场电影调色
- 近黑底 #05060A / 抬升面 #141821 / 纸白文字 #F3EFE8
- 画面上的文字：text-white + white/80 + white/60
- 唯一暖金 #E4C063：主 CTA、章节 kicker、高亮；钢蓝 #9AA6B8 作次要色
- 可选：cv-letterbox 上下黑边，营造宽银幕画框

### 降级方案（关键）
- prefers-reduced-motion：不自动播放，显示静态 poster，提供播放按钮让用户自主开启
- Save-Data（navigator.connection.saveData）：完全不加载视频，只显示 poster
- 移动端可只显示 poster（省流量、省电）

### 无障碍
- 纯装饰性视频设 aria-hidden="true"；有信息内容的视频配 <track kind="captions">
- 提供暂停/播放入口；绝不剥夺用户的控制权

## 自检清单

- [ ] 视频是否有 poster，且 poster 就是瞬间绘制的 LCP？
- [ ] 是否 preload="none" + 只在进入视口时播放（IntersectionObserver）？
- [ ] 是否 muted loop playsInline，无声无缝短循环？
- [ ] 视频上的文字是否坐在遮罩上、对比度达标？
- [ ] 关键信息是否都在文字层，而不是视频里？
- [ ] 是否具备 prefers-reduced-motion / Save-Data 降级方案？
- [ ] 是否暗场调色 + 唯一暖金强调色 + 已防 CLS？

## 必须遵循（Do）

- 海报帧作 LCP：poster 属性 + AVIF/WebP，小而清晰，秒开
- 视频 muted + autoplay + loop + playsInline，无声无缝短循环（6-10s）
- video preload="none"，用 IntersectionObserver 进视口才 load()/play()
- 文字压视频必铺渐变可读性遮罩，保证 4.5:1 对比
- 暗场电影调色：近黑 #05060A 底 + 一支暖金 #E4C063 强调
- 显式 aspect-ratio 或固定容器高度防 CLS
- 双格式 source：webm(VP9) + mp4(H.264)，始终配 poster
- 缓慢镜头感运动，关键信息全在文字层不在视频里
- prefers-reduced-motion / Save-Data 下不自动播、显 poster 静帧

## 绝对禁止（Don't）

- 禁止视频作 LCP 依赖 / 省略 poster（首屏白屏、LCP 爆炸）
- 禁止 preload="auto" 或自动加载大视频（流量与性能灾难）
- 禁止把关键信息放进视频（视频可能不播 / 被降级）
- 禁止有声自动播（浏览器会拦，且打扰用户）
- 禁止文字直接压视频不加遮罩
- 禁止快速/跳变运动或不无缝的循环
- 禁止忽略 prefers-reduced-motion 与移动端降级

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-white/20",
    "radius": "rounded-xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_2px_8px_rgba(0,0,0,0.4)]",
    "md": "shadow-[0_10px_30px_rgba(0,0,0,0.5)]",
    "lg": "shadow-[0_28px_70px_rgba(0,0,0,0.6)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_16px_44px_rgba(0,0,0,0.55)]",
    "focus": "focus-visible:ring-2 focus-visible:ring-[#E4C063]/60",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-out",
    "active": "active:scale-[0.98]",
    "hoverOpacity": "hover:bg-white/18"
  },
  "typography": {
    "heading": "font-semibold text-white tracking-tight",
    "body": "text-white/80 leading-relaxed",
    "mono": "font-mono text-[#E4C063] uppercase tracking-widest",
    "sizes": {
      "hero": "text-5xl md:text-7xl",
      "h1": "text-4xl md:text-6xl",
      "h2": "text-3xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-base md:text-lg",
      "small": "text-sm"
    }
  },
  "spacing": {
    "section": "py-24 md:py-32",
    "container": "px-6 md:px-8",
    "card": "p-5",
    "gap": {
      "sm": "gap-4",
      "md": "gap-8",
      "lg": "gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#05060A]",
      "secondary": "bg-[#141821]",
      "accent": [
        "bg-[#E4C063]"
      ]
    },
    "text": {
      "primary": "text-white",
      "secondary": "text-white/80",
      "muted": "text-white/60"
    },
    "button": {
      "primary": "bg-[#E4C063] text-[#05060A]",
      "secondary": "bg-white/10 backdrop-blur-md text-white border border-white/25"
    }
  },
  "forbidden": {
    "classes": [
      "bg-gradient-to-r",
      "from-indigo-600",
      "via-purple-600",
      "to-pink-500",
      "rounded-none",
      "duration-100"
    ],
    "patterns": [
      "^bg-gradient-to-r$",
      "^from-(indigo|purple|pink|fuchsia)-",
      "^rounded-none$"
    ],
    "reasons": {
      "bg-gradient-to-r": "Motion and color come from the footage, not decorative gradients",
      "from-indigo-600": "No AI-cliche gradients; the grade is near-black with one warm-gold accent",
      "rounded-none": "Cinematic framing reads softer with rounded-xl / rounded-full",
      "duration-100": "Cinematic motion is slow; snappy transitions break the mood"
    }
  },
  "required": {
    "button": [
      "rounded-full",
      "transition-all",
      "duration-300",
      "active:scale-[0.98]"
    ],
    "card": [
      "relative",
      "overflow-hidden",
      "rounded-xl"
    ],
    "input": [
      "bg-white/10",
      "backdrop-blur-md",
      "border",
      "border-white/25",
      "rounded-full",
      "text-white",
      "placeholder-white/50",
      "focus:outline-none",
      "focus:border-[#E4C063]/70",
      "focus:bg-white/15",
      "transition-all",
      "duration-300"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Cinematic Video Hero Global Styles */

:root {
  --cv-base: #05060A;
  --cv-surface: #141821;
  --cv-paper: #F3EFE8;
  --cv-gold: #E4C063;
  --cv-steel: #9AA6B8;
}

/* Full-bleed video / poster base */
.cv-cover {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Readability scrims */
.cv-scrim-cinematic { background: linear-gradient(to top, rgba(5,6,10,0.78), rgba(5,6,10,0.2) 45%, rgba(5,6,10,0.45)); }

/* Letterbox bars for a filmic frame (optional) */
.cv-letterbox::before,
.cv-letterbox::after {
  content: "";
  position: absolute;
  left: 0; right: 0;
  height: 6vh;
  background: #05060A;
  z-index: 20;
  pointer-events: none;
}
.cv-letterbox::before { top: 0; }
.cv-letterbox::after { bottom: 0; }

@media (prefers-reduced-motion: reduce) {
  /* video is not autoplayed by script; poster stays. Nothing to animate. */
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 81,
  "contrast": {
    "score": 79,
    "ratio": 12.84,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#ffffff",
        "bg": "#05060A",
        "ratio": 20.25,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#141821",
        "ratio": 17.76,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#05060A",
        "bg": "#E4C063",
        "ratio": 11.59,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#ffffff",
        "bg": "#E4C063",
        "ratio": 1.75,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      }
    ]
  },
  "readability": {
    "score": 85,
    "fontSize": "text-base md:text-lg",
    "fontWeight": "font-semibold text-white tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "B"
}
```
