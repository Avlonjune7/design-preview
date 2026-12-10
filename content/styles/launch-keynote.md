# Launch Keynote（发布会主题）

- **Slug**: `launch-keynote`
- **类型**: visual · **分类**: modern
- **关键词**: keynote、apple、product launch、scroll scrub、frame sequence、发布会、产品发布、滚动逐帧、揭幕、纯黑舞台
- **在线 Demo**: https://www.stylekit.top/zh/styles/launch-keynote

## 定位与设计哲学

苹果发布会式的产品揭幕美学：纯黑舞台、发光产品、超大紧字距标题、唯一电蓝强调。招牌技法是滚动逐帧序列——一个 sticky 画布随滚动播放预渲染的产品动画，一屏一产品一句话，像万亿市值的产品页。

> An Apple-keynote product-reveal aesthetic: a pitch-black stage, luminous product imagery, huge tight-tracking headlines and one electric-blue accent. The signature is a scroll-scrubbed frame sequence - a sticky canvas plays a pre-rendered product animation as you scroll, one product and one message per viewport, like a trillion-dollar product page.

发布会主题的信条：页面是一场产品揭幕，不是一份传单。整块屏幕是漆黑的舞台，光只打在产品上，观众的注意力被逐屏牵引——一屏只讲一件事，一屏只揭一次幕。

核心理念：
- 纯黑舞台 (#000000)：没有卡片边框、没有装饰纹理，黑是无限深的背景，产品自己发光。留白即戏剧张力
- 一屏一产品一句话：每个视口只承载一个主张。滚动是叙事节拍，不是信息堆叠
- 逐帧揭幕 (scroll-scrub)：招牌技法。一个 sticky 满屏 canvas 随滚动播放 96 帧预渲染动画——产品旋转、拆解、点亮，滚动条就是播放头
- 巨字紧字距：Hero 标题用系统 SF 级无衬线，clamp 冲到 ~7rem，字距收紧 (-0.03em)，600 与 400 两档权重制造张力
- 唯一电蓝 (#2997FF)：全站只有一支强调色，用在链接、CTA、关键规格数字。其余全是黑、近白 (#F5F5F7)、中灰 (#86868B)
- 规格网格：技术参数用等宽对齐的大数字网格呈现，冷静、克制、可信

设计原则：
- 性能红线：逐帧序列用 webp 帧 + IntersectionObserver 懒加载，进视口才预载 96 张 Image；poster 先画防白屏；rAF 节流、一帧只读一次滚动位置，绝不 layout thrash
- 防 CLS：所有图与 canvas 显式 aspect-ratio；devicePixelRatio 感知但封顶 2 倍防内存爆炸
- 降级：prefers-reduced-motion 下跳过滚动绑定，静态渲染最终帧、callout 全部可见
- 无障碍：装饰 canvas 给 aria-hidden；关键信息永远在文字层，不烘焙进帧里

## 官方设计系统完整规范（aiRules）

# 发布会主题设计系统

你是一位专精于苹果发布会式产品揭幕界面的前端开发专家。生成的所有代码都必须严格遵守以下规范。

## 绝对禁止

- 禁止多彩渐变或第二支强调色（唯一电蓝之外全是黑白灰）
- 禁止在滚动处理器里逐帧读 offsetTop / getBoundingClientRect（layout thrash）
- 禁止页面一载就预载全部 96 帧（必须 IO 懒加载，否则流量灾难）
- 禁止把关键信息烘焙进帧图里（帧可能没加载、reduced-motion 只显一帧）
- 禁止卡片边框、圆角装饰堆砌破坏纯黑舞台的无限深
- 禁止忽略 prefers-reduced-motion 与 devicePixelRatio 封顶

## 必须遵守

- 纯黑 #000000 舞台，无边框无纹理，产品自己发光，留白即张力
- 一屏一产品一句话：每个视口只承载一个主张，滚动是叙事节拍
- 逐帧揭幕：sticky 满屏 canvas 随滚动播放 webp 帧序列，滚动条即播放头
- 帧序列进视口才懒加载（IntersectionObserver），poster 先画防白屏
- 巨字紧字距 hero：系统 SF 级无衬线，clamp ~7rem，tracking -0.03em
- 唯一电蓝 #2997FF 强调：链接/CTA/关键数字；其余黑、近白 #F5F5F7、中灰 #86868B
- 规格用大数字网格呈现，冷静克制可信；显式 aspect-ratio 防 CLS
- prefers-reduced-motion 下静态渲染最终帧、callout 全可见

## 风格身份
- **名称**：Launch Keynote（发布会主题）
- **本质**：页面是一场产品揭幕——纯黑舞台、滚动逐帧擦除的画面序列，一屏只讲一个产品、一句话
- **气质**：高端、电影感、克制，万亿市值公司级别的产品页
- **灵感来源**：apple.com 的产品页、发布会揭幕、旗舰硬件发布

---

## 绝对禁止

| 模式 | 原因 |
|---------|--------|
| 彩虹渐变或第二支强调色 | 唯一的电蓝之外，必须全是黑/白/灰 |
| 在滚动处理器里逐帧读取 offsetTop / getBoundingClientRect | layout thrash（布局抖动） |
| 页面一载就预载全部帧 | 流量灾难；必须通过 IntersectionObserver 懒加载 |
| 把关键信息烘焙进帧图里 | 帧可能没加载；reduced-motion 下只显示一帧 |
| 堆砌卡片边框和圆角装饰 | 破坏纯黑舞台的无限深邃感 |
| 忽略 prefers-reduced-motion 或 devicePixelRatio 封顶 | 无障碍失效、内存爆炸 |

## 必须遵守

### 纯黑舞台 + 唯一电蓝
- 背景恒为 #000000，抬升面 #1D1D1F，文字近白 #F5F5F7，次要文字中灰 #86868B
- 全站只有一支强调色 #2997FF（按下态 #0071E3）：用于链接、CTA、关键规格数字
- 无装饰纹理；留白即戏剧张力；一屏只承载一个产品、一句话

### 招牌技法：滚动逐帧序列
结构 = 一个约 350vh 高的 section，内含一个 sticky top-0 h-screen 的 canvas：
```html
<section class="relative h-[350vh]">
  <div class="sticky top-0 h-screen flex items-center justify-center">
    <canvas aria-hidden="true"></canvas>
  </div>
</section>
```

懒加载（仅在进入视口时预载 96 张 webp 帧）：
```js
const io = new IntersectionObserver(([e]) => {
  if (!e.isIntersecting) return; io.disconnect();
  for (let i = 0; i < 96; i++) {
    const img = new Image();
    img.src = "/frames/frame-" + String(i).padStart(4, "0") + ".webp";
    frames[i] = img;
  }
}, { rootMargin: "50% 0px" });
io.observe(sectionEl);
```

rAF 擦除（每帧只读一次滚动位置）：
```js
let raf = 0;
function draw() {
  raf = 0;
  const rect = sectionEl.getBoundingClientRect();
  const total = rect.height - innerHeight;
  const p = Math.min(1, Math.max(0, -rect.top / total));
  const idx = Math.min(95, Math.floor(p * 95));
  const img = frames[idx];
  if (img && img.complete) paint(canvas, img); // keep last frame if not loaded
}
addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(draw); }, { passive: true });
```

canvas 尺寸（感知 devicePixelRatio，封顶 2）：
```js
const dpr = Math.min(2, devicePixelRatio || 1);
canvas.width = w * dpr; canvas.height = h * dpr;
ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
// object-fit: contain by hand: compute a uniform scale, letterbox with black
```

帧数/尺寸：一套 webp 序列（如 1280x720），约 96 帧；始终配一张先绘制的 poster.webp，避免白屏。

### callout 里程碑
3-4 个文字块在特定进度点（如 p>0.2、p>0.5、p>0.8）淡入 + translateY，只对 opacity/transform 做动画。

### 降级方案（关键）
- prefers-reduced-motion：跳过滚动绑定，静态渲染最终帧 frame-0095，所有 callout 全部可见
- 帧未加载：保留上一次绘制的帧（drawn 缓存），绝不清屏留白闪烁

### 排版
系统 SF 字体栈：-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto...；hero 用 clamp 冲到约 7rem，字距 -0.03em；权重对比 600/400 两档；规格用大数字网格呈现。

## 自检清单

- [ ] 背景是否纯黑，只有一支电蓝强调色、没有第二支？
- [ ] 擦除是否为 sticky canvas + rAF、每帧只读一次滚动位置？
- [ ] 96 帧是否通过 IO 懒加载、poster 先绘制、未加载时保留上一帧？
- [ ] devicePixelRatio 是否封顶 2、有显式 aspect-ratio 防止 CLS？
- [ ] prefers-reduced-motion 下是否静态渲染最终帧、所有 callout 可见？
- [ ] 关键信息是否都在文字层，而不是帧图里？

## 必须遵循（Do）

- 纯黑 #000000 舞台，无边框无纹理，产品自己发光，留白即张力
- 一屏一产品一句话：每个视口只承载一个主张，滚动是叙事节拍
- 逐帧揭幕：sticky 满屏 canvas 随滚动播放 webp 帧序列，滚动条即播放头
- 帧序列进视口才懒加载（IntersectionObserver），poster 先画防白屏
- 巨字紧字距 hero：系统 SF 级无衬线，clamp ~7rem，tracking -0.03em
- 唯一电蓝 #2997FF 强调：链接/CTA/关键数字；其余黑、近白 #F5F5F7、中灰 #86868B
- 规格用大数字网格呈现，冷静克制可信；显式 aspect-ratio 防 CLS
- prefers-reduced-motion 下静态渲染最终帧、callout 全可见

## 绝对禁止（Don't）

- 禁止多彩渐变或第二支强调色（唯一电蓝之外全是黑白灰）
- 禁止在滚动处理器里逐帧读 offsetTop / getBoundingClientRect（layout thrash）
- 禁止页面一载就预载全部 96 帧（必须 IO 懒加载，否则流量灾难）
- 禁止把关键信息烘焙进帧图里（帧可能没加载、reduced-motion 只显一帧）
- 禁止卡片边框、圆角装饰堆砌破坏纯黑舞台的无限深
- 禁止忽略 prefers-reduced-motion 与 devicePixelRatio 封顶

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-white/10",
    "radius": "rounded-2xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_2px_12px_rgba(0,0,0,0.6)]",
    "md": "shadow-[0_12px_40px_rgba(0,0,0,0.7)]",
    "lg": "shadow-[0_30px_80px_rgba(0,0,0,0.8)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_18px_50px_rgba(41,151,255,0.25)]",
    "focus": "focus-visible:ring-2 focus-visible:ring-[#2997FF]/60",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-out",
    "active": "active:scale-[0.98]",
    "hoverOpacity": "hover:bg-[#0071E3]"
  },
  "typography": {
    "heading": "font-semibold text-[#F5F5F7] tracking-tight",
    "body": "text-[#86868B] leading-relaxed",
    "mono": "font-mono text-[#2997FF] uppercase tracking-[0.2em]",
    "sizes": {
      "hero": "text-6xl md:text-8xl",
      "h1": "text-5xl md:text-7xl",
      "h2": "text-3xl md:text-5xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-base md:text-lg",
      "small": "text-sm"
    }
  },
  "spacing": {
    "section": "py-24 md:py-32",
    "container": "px-6 md:px-8",
    "card": "p-8",
    "gap": {
      "sm": "gap-4",
      "md": "gap-8",
      "lg": "gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-black",
      "secondary": "bg-[#1D1D1F]",
      "accent": [
        "bg-[#2997FF]"
      ]
    },
    "text": {
      "primary": "text-[#F5F5F7]",
      "secondary": "text-[#86868B]",
      "muted": "text-white/40"
    },
    "button": {
      "primary": "bg-[#2997FF] text-white",
      "secondary": "bg-[#1D1D1F] text-[#F5F5F7] border border-white/10"
    }
  },
  "forbidden": {
    "classes": [
      "bg-gradient-to-r",
      "from-indigo-600",
      "via-purple-600",
      "to-pink-500",
      "bg-white",
      "duration-100"
    ],
    "patterns": [
      "^bg-gradient-to-r$",
      "^from-(indigo|purple|pink|fuchsia|emerald|amber)-",
      "^text-(red|green|amber|purple)-"
    ],
    "reasons": {
      "bg-gradient-to-r": "The stage is pure black; drama comes from light on the product, not decorative gradients",
      "from-indigo-600": "No AI-cliche gradients; the only accent is one electric blue on a black stage",
      "bg-white": "The stage stays black; use near-white text #F5F5F7, never a white surface that breaks the depth",
      "duration-100": "Keynote motion is smooth and deliberate; snappy transitions cheapen the reveal"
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
      "bg-[#1D1D1F]",
      "rounded-2xl"
    ],
    "input": [
      "bg-[#1D1D1F]",
      "border",
      "border-white/10",
      "rounded-xl",
      "text-[#F5F5F7]",
      "placeholder-[#86868B]",
      "focus:outline-none",
      "focus:border-[#2997FF]",
      "transition-colors",
      "duration-300"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Launch Keynote Global Styles */

:root {
  --lk-stage: #000000;
  --lk-panel: #1D1D1F;
  --lk-paper: #F5F5F7;
  --lk-blue: #2997FF;
  --lk-blue-press: #0071E3;
  --lk-gray: #86868B;
}

/* Stage base */
.lk-stage {
  background: var(--lk-stage);
  color: var(--lk-paper);
}

/* Sticky scrub frame */
.lk-scrub {
  position: relative;
  min-height: 350vh;
  background: var(--lk-stage);
}
.lk-scrub__sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
.lk-scrub__canvas {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

/* Huge, tight keynote headline */
.lk-headline {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
  font-size: clamp(2.5rem, 8vw, 7rem);
  font-weight: 600;
  letter-spacing: -0.03em;
  line-height: 1.05;
}

@media (prefers-reduced-motion: reduce) {
  /* Scrub wiring is skipped in JS; the final frame renders statically. */
  .lk-scrub { min-height: 100vh; }
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 65,
  "contrast": {
    "score": 56,
    "ratio": 7.46,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#F5F5F7",
        "bg": "#000000",
        "ratio": 19.29,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#86868B",
        "bg": "#000000",
        "ratio": 5.8,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#F5F5F7",
        "bg": "#1D1D1F",
        "ratio": 15.46,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#86868B",
        "bg": "#1D1D1F",
        "ratio": 4.65,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#2997FF",
        "ratio": 3.02,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#F5F5F7",
        "bg": "#2997FF",
        "ratio": 2.77,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#86868B",
        "bg": "#2997FF",
        "ratio": 1.2,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      }
    ]
  },
  "readability": {
    "score": 85,
    "fontSize": "text-base md:text-lg",
    "fontWeight": "font-semibold text-[#F5F5F7] tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
