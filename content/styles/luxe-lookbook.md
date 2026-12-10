# Luxe Lookbook（奢华画册）

- **Slug**: `luxe-lookbook`
- **类型**: visual · **分类**: expressive
- **关键词**: 奢华、时装、画册、高级定制、编辑排版、衬线、留白、瓷白、哑光金、极简奢侈、maison、lookbook
- **在线 Demo**: https://www.stylekit.top/zh/styles/luxe-lookbook

## 定位与设计哲学

时装屋数字旗舰的高级定制美学：瓷白底、墨黑字、一支哑光金；超大高对比 Didone 衬线做标题，通栏丝绸动态视频首屏，画册网格悬停揭图。留白即奢侈，克制即高级，数字如艺术品——像一家敢为一件大衣标价四千欧元的时装屋。

> The couture aesthetic of a fashion maison's digital flagship: a porcelain ground, ink-noir type, one muted gold; oversized high-contrast Didone serif display, a full-bleed silk-motion film hero, and a lookbook grid with hover image reveals. Absence is the luxury, restraint is the polish, numerals become art -- a house that charges four thousand euros for a coat.

奢华画册的信条：奢侈不是加法，是减法。真正的时装屋从不喧哗——它靠留白、靠克制、靠一件单品占满整屏来说话。数字旗舰就是一本会动的画册：图片是主角，文字是低语，金色只落在一处。

核心理念：
- 留白即奢侈：巨量负空间不是浪费，是底气。敢让一个标题独占半屏、敢让一张大衣照片四周全空，才像卖四千欧元的屋子
- 画册是叙事：lookbook 不是商品陈列，是一季的故事。每张竖幅肖像按顺序铺陈，悬停缓缓揭开，像翻动纸质画册
- 动态如丝绸不似烟花：首屏丝绸流动的循环视频给静态页面注入呼吸，但运动必须慢、必须无缝，是绸缎垂落不是特效炸裂
- 一支哑光金：整站唯一强调色是 #9A7B4F 哑光金——落在 kicker、hairline 焦点、单个 CTA。多一处就俗
- 数字即艺术：超大高对比 Didone 衬线（Playfair Display）把标题和编号当版画来排，字重靠字体本身的粗细对比，不靠 bold
- 编辑式克制：全站方角、hairline 细线（1px #141210/20）分栏、大写字母 0.3em 字距的标签。任何圆角、阴影、渐变都会拉低身价

设计原则：
- 性能红线：视频海报帧作 LCP（AVIF 优先），preload="none"，进视口才静音自动播、离屏暂停；显式宽高比防 CLS
- 降级：prefers-reduced-motion / Save-Data 只显海报静帧，给播放按钮
- 图片：竖幅 4:5 肖像用 <picture> AVIF+WebP，懒加载 + 显式宽高比；悬停只用 transform/opacity（scale 1.04 + 说明上浮）
- 排版层级：Didone 衬线做展示，中性无衬线做正文与标签；正文行高宽松，标签全大写宽字距

## 官方设计系统完整规范（aiRules）

# Luxe Lookbook（奢华画册）设计系统

你是一位专精于时装屋画册（fashion-maison lookbook）界面的前端开发专家。生成的所有代码都必须严格遵守以下规范。

## 绝对禁止

- 禁止圆角、阴影、渐变（任何一处都拉低身价，改用方角与 hairline）
- 禁止把金色用在多处（唯一强调色只落在 kicker / 焦点 / 单个 CTA）
- 禁止用 font-bold 造字重（粗细来自 Didone 衬线本身的对比）
- 禁止拥挤排版（留白是奢侈，密集是廉价）
- 禁止视频作 LCP 依赖或省略海报（首屏白屏、LCP 爆炸）
- 禁止快速 / 跳变的花哨动效（动态是丝绸垂落，不是特效炸裂）

## 必须遵守

- 瓷白底 #F7F5F1 + 墨黑字 #141210 + 唯一哑光金 #9A7B4F 强调
- 超大高对比 Didone 衬线（Playfair Display）做标题，clamp() 最大可到 ~8rem
- 巨量留白：让单个标题或一张竖幅照片独占大半屏
- 画册网格：4:5 竖幅肖像用 <picture> AVIF+WebP，悬停 scale(1.04) 缓慢揭图 + 说明上浮
- 视频首屏海报优先：poster AVIF 作 LCP，preload=none，进视口才静音自动播、离屏暂停
- hairline 细线（1px #141210/20）分栏，全站方角（rounded-none）
- 大写标签 0.3em 字距，中性无衬线做正文与标签，衬线只做展示
- prefers-reduced-motion / Save-Data 下不自动播、显海报静帧

## 风格身份
- **名称**：Luxe Lookbook（奢华画册）
- **本质**：数字旗舰即一本会动的画册；留白即奢侈，一支金色强调，数字如艺术品
- **气质**：高定感、编辑感、克制内敛、低调奢华
- **灵感来源**：Celine、The Row、Jacquemus 等时装屋的 campaign 官网；纸质时装画册

---

## 绝对禁止

| 模式 | 原因 |
|---------|--------|
| 圆角、阴影或渐变装饰 | 每一处都会拉低身价；改用方角与 hairline |
| 金色用在多处 | 唯一强调色只落在 kicker / 焦点 / 单个 CTA |
| 用 font-bold 伪造字重 | 粗细应来自 Didone 衬线本身的对比 |
| 拥挤的排版 | 留白才是奢侈 |
| 视频作为 LCP 依赖 / 省略海报 | 首屏空白，LCP 爆炸 |
| 快速 / 跳变的花哨动效 | 动态应是丝绸垂落，而非特效炸裂 |

## 必须遵守

### 调色板
- 瓷白底 #F7F5F1 / 石灰面 #E8E3DB / 墨黑字 #141210 / 灰褐正文 #6B6259
- 唯一哑光金 #9A7B4F：kicker、hairline 焦点、单个主 CTA
- 全站方角（rounded-none）；hairline 细线 border-[#141210]/20

### 排版
- 展示用超大高对比 Didone 衬线（Playfair Display）；标题 clamp() 可到 ~8rem，line-height ~0.92
- 正文与标签用中性无衬线；标签全大写、字距 0.3em（tracking-[0.3em]）
- 字重来自字体本身，绝不使用 font-bold；行高宽松

### 丝绸动态视频首屏（poster = LCP）
- video 必须带 poster（AVIF 优先）作为 LCP；muted loop playsInline preload="none"
- 仅在进入视口时播放（通过 IntersectionObserver），离屏时暂停：
```js
const io = new IntersectionObserver(([e]) => {
  if (e.isIntersecting) { v.load(); v.play().catch(() => {}); }
  else { v.pause(); }
}, { threshold: 0.25 });
io.observe(v);
```
- 文字压在视频上，用渐变遮罩加深保证 4.5:1 对比度
- 显式 aspect-ratio / h-screen 防止 CLS

### 画册网格（hover 揭图）
- 竖幅 4:5 肖像用 <picture>：`<source srcSet=".avif" type="image/avif"><source srcSet=".webp" type="image/webp">`
- 懒加载 loading="lazy" decoding="async"，并显式设置 aspect-[4/5]
- 悬停只使用 transform/opacity：group-hover:scale-[1.04]（duration-700 缓动）加上说明文字上浮
- 可通过键盘聚焦（focus-within 同样触发揭图）

### 降级方案
- prefers-reduced-motion / Save-Data：不自动播放，显示海报静帧，并提供播放按钮
- 移动端可以只显示海报

## 自检清单

- [ ] 全站方角；无圆角、阴影或渐变装饰
- [ ] 金色只出现在极少数地方
- [ ] 标题使用 Didone 衬线、留白充足、不使用 font-bold
- [ ] 视频海报是 LCP，preload=none，仅在进入视口时播放，离屏暂停
- [ ] 画册图片使用 <picture> AVIF+WebP，显式 4:5，懒加载，悬停 transform 揭图
- [ ] reduced-motion / Save-Data 降级为海报静帧

## 必须遵循（Do）

- 瓷白底 #F7F5F1 + 墨黑字 #141210 + 唯一哑光金 #9A7B4F 强调
- 超大高对比 Didone 衬线（Playfair Display）做标题，clamp() 最大可到 ~8rem
- 巨量留白：让单个标题或一张竖幅照片独占大半屏
- 画册网格：4:5 竖幅肖像用 <picture> AVIF+WebP，悬停 scale(1.04) 缓慢揭图 + 说明上浮
- 视频首屏海报优先：poster AVIF 作 LCP，preload=none，进视口才静音自动播、离屏暂停
- hairline 细线（1px #141210/20）分栏，全站方角（rounded-none）
- 大写标签 0.3em 字距，中性无衬线做正文与标签，衬线只做展示
- prefers-reduced-motion / Save-Data 下不自动播、显海报静帧

## 绝对禁止（Don't）

- 禁止圆角、阴影、渐变（任何一处都拉低身价，改用方角与 hairline）
- 禁止把金色用在多处（唯一强调色只落在 kicker / 焦点 / 单个 CTA）
- 禁止用 font-bold 造字重（粗细来自 Didone 衬线本身的对比）
- 禁止拥挤排版（留白是奢侈，密集是廉价）
- 禁止视频作 LCP 依赖或省略海报（首屏白屏、LCP 爆炸）
- 禁止快速 / 跳变的花哨动效（动态是丝绸垂落，不是特效炸裂）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#141210]/20",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-none",
    "lg": "shadow-[0_30px_80px_-40px_rgba(20,18,16,0.35)]",
    "none": "shadow-none",
    "hover": "hover:shadow-none",
    "focus": "focus-visible:ring-1 focus-visible:ring-[#9A7B4F]/60",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-500 ease-out",
    "active": "active:opacity-80",
    "hoverOpacity": "hover:opacity-70"
  },
  "typography": {
    "heading": "font-serif text-[#141210] tracking-tight",
    "body": "text-[#6B6259] leading-relaxed",
    "mono": "uppercase tracking-[0.3em] text-[#9A7B4F] text-xs",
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
    "section": "py-24 md:py-40",
    "container": "px-6 md:px-10",
    "card": "p-8",
    "gap": {
      "sm": "gap-6",
      "md": "gap-10",
      "lg": "gap-16"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#F7F5F1]",
      "secondary": "bg-[#E8E3DB]",
      "accent": [
        "bg-[#9A7B4F]"
      ]
    },
    "text": {
      "primary": "text-[#141210]",
      "secondary": "text-[#6B6259]",
      "muted": "text-[#141210]/50"
    },
    "button": {
      "primary": "bg-[#141210] text-[#F7F5F1]",
      "secondary": "bg-transparent text-[#141210] border border-[#141210]"
    }
  },
  "forbidden": {
    "classes": [
      "bg-gradient-to-r",
      "from-indigo-600",
      "via-purple-600",
      "to-pink-500",
      "rounded-full",
      "rounded-lg",
      "rounded-xl",
      "shadow-lg",
      "shadow-xl",
      "font-bold"
    ],
    "patterns": [
      "^rounded-(lg|xl|2xl|full)$",
      "^from-(indigo|purple|pink|fuchsia)-",
      "^shadow-(md|lg|xl|2xl)$",
      "^drop-shadow-"
    ],
    "reasons": {
      "bg-gradient-to-r": "The maison never decorates with gradients; restraint and negative space carry the luxury",
      "rounded-full": "Couture reads in crisp square corners and hairline rules, not pill shapes",
      "rounded-lg": "Any corner radius softens the editorial precision; keep edges square",
      "shadow-lg": "Heavy shadows feel commercial; luxury sits flat on the porcelain ground",
      "font-bold": "Weight comes from the high-contrast Didone serif, not from bold utility classes"
    }
  },
  "required": {
    "button": [
      "rounded-none",
      "uppercase",
      "tracking-[0.2em]",
      "transition-all",
      "duration-500"
    ],
    "card": [
      "rounded-none",
      "bg-[#F7F5F1]"
    ],
    "input": [
      "rounded-none",
      "bg-transparent",
      "border-b",
      "border-[#141210]/25",
      "text-[#141210]",
      "placeholder-[#141210]/40",
      "focus:outline-none",
      "focus:border-[#9A7B4F]",
      "transition-all",
      "duration-500"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Luxe Lookbook Global Styles */

:root {
  --ll-porcelain: #F7F5F1;
  --ll-stone: #E8E3DB;
  --ll-ink: #141210;
  --ll-gold: #9A7B4F;
  --ll-taupe: #6B6259;
  --ll-hairline: rgba(20, 18, 16, 0.2);
  --ll-serif: "Playfair Display", "Times New Roman", Georgia, serif;
}

/* Load the Didone display face from the CN mirror */
@import url("https://fonts.loli.net/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..700&display=swap");

.ll-display {
  font-family: var(--ll-serif);
  letter-spacing: -0.01em;
  line-height: 0.95;
}

/* Oversized editorial title */
.ll-hero-title {
  font-family: var(--ll-serif);
  font-size: clamp(3rem, 12vw, 8rem);
  line-height: 0.92;
}

/* Airy uppercase label */
.ll-label {
  text-transform: uppercase;
  letter-spacing: 0.3em;
  font-size: 0.75rem;
  color: var(--ll-gold);
}

/* Hairline rule */
.ll-rule {
  border: 0;
  border-top: 1px solid var(--ll-hairline);
}

/* Full-bleed film cover */
.ll-cover {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Readability scrim over the film */
.ll-scrim {
  background: linear-gradient(to top, rgba(20,18,16,0.5), rgba(20,18,16,0) 55%, rgba(20,18,16,0.2));
}

/* Lookbook plate: slow reveal on hover, transform/opacity only */
.ll-plate img {
  transition: transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);
}
.ll-plate:hover img,
.ll-plate:focus-within img {
  transform: scale(1.04);
}

@media (prefers-reduced-motion: reduce) {
  .ll-plate img { transition: none; }
  .ll-plate:hover img,
  .ll-plate:focus-within img { transform: none; }
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 80,
  "contrast": {
    "score": 80,
    "ratio": 10.31,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#141210",
        "bg": "#F7F5F1",
        "ratio": 17.16,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#6B6259",
        "bg": "#F7F5F1",
        "ratio": 5.48,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#141210",
        "bg": "#F7F5F1",
        "ratio": 17.16,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#141210",
        "bg": "#E8E3DB",
        "ratio": 14.63,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#6B6259",
        "bg": "#E8E3DB",
        "ratio": 4.68,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#F7F5F1",
        "bg": "#141210",
        "ratio": 17.16,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#141210",
        "bg": "#9A7B4F",
        "ratio": 4.73,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#6B6259",
        "bg": "#9A7B4F",
        "ratio": 1.51,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      }
    ]
  },
  "readability": {
    "score": 80,
    "fontSize": "text-base md:text-lg",
    "fontWeight": "font-serif text-[#141210] tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "B"
}
```
