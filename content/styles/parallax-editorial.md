# Parallax Editorial（视差杂志）

- **Slug**: `parallax-editorial`
- **类型**: layout · **分类**: expressive
- **关键词**: 视差、杂志、编辑排版、景深、滚动、首字下沉
- **在线 Demo**: https://www.stylekit.top/zh/styles/parallax-editorial

## 定位与设计哲学

有物理纵深的杂志排版。暖纸底色上，前景文字与背景层以不同速率滚动，制造真实的层叠景深；sticky 图文交错、章节编号、首字下沉，把长内容读成一场有节奏的翻页。

> Editorial layout with physical depth. On warm paper, foreground and background scroll at different rates to build parallax; sticky interlock, chapter numbers and drop caps pace long-form like a magazine.

视差杂志的信条：滚动是翻页，深度是版面的第四维。当前景与背景以不同速率移动，平面的网页第一次有了纸张的厚度——读者不是划过屏幕，而是穿过一叠正在错位滑动的版面。

核心理念：
- 深度即层次：背景层慢、前景层快，速差本身就是视觉层级。近的先走、远的滞后，眼睛自然读出主次
- 排版先于视差：视差是舞台不是主角。字体、栏宽、行高必须先立得住——衬线大标题、舒适的正文测度（65-75 字符/行）、清晰的章节结构
- sticky 交错：图像 sticky 钉住，文字在其上继续滚动；或反之。图文咬合像杂志的对开跨页
- 编辑信号：章节编号、首字下沉（drop cap）、悬挂标点、栏间竖线——这些是杂志的语法，不是装饰
- 克制的强调：砖红 #B3401F 只用于首字下沉、章节号、关键引文和链接，正文永远是近黑墨
- 节奏留白：大段留白是呼吸口。视差段落之间必须有安静的纯文字段落，否则晕

设计原则：
- 性能红线：视差只用 transform: translate3d（合成器层），rAF 节流，绝不在 scroll 事件里改 top/margin
- 无障碍红线：prefers-reduced-motion 下所有视差层归零速差、变成普通静态版面，阅读顺序不变
- 景深纪律：一屏最多 3 个视差速率层级，超过就浑浊
- 响应式：移动端大幅削弱或关闭视差（性能 + 眩晕），保留排版与 sticky 结构

## 官方设计系统完整规范（aiRules）

# 视差杂志（Parallax Editorial）设计系统

你是一个专精视差杂志（Parallax Editorial）风格的前端开发专家，生成的所有代码都必须严格遵循以下规范。

## 绝对禁止

- 禁止在 scroll 事件里直接改 top / margin / height（触发重排卡顿）——视差只用 transform
- 禁止一屏超过 3 个视差速率层级（景深浑浊）
- 禁止让视差压过可读性：正文永远不做视差主体，测度不超 75 字符
- 禁止移动端保留强视差（性能差 + 眩晕），应削弱或关闭
- 禁止多个强调色，禁止把砖红铺成大面积底色
- 禁止省略 prefers-reduced-motion 降级
- 禁止用冷色/纯白背景（失去暖纸质感）

## 必须遵守

- 暖纸底色 #F5F0E6，正文近黑墨 #1A1712，营造印刷纸感
- 衬线展示字体做大标题（如 Fraunces / Playfair），无衬线或同族做正文
- 视差层用 transform: translate3d(0, scrollProgress * rate, 0)，背景 rate 小、前景 rate 大
- sticky 图文交错：position: sticky 钉住图像层，文字在侧栏继续滚动
- 章节以大号衬线编号 + 顶部细横线分隔，建立杂志式结构
- 首字下沉 drop cap：段落首字母 float、放大 3-4 行高、砖红 #B3401F
- 正文测度控制在 65-75 字符/行，行高 1.6-1.75
- 砖红 #B3401F 只用于首字、章节号、引文、链接；其余保持墨黑
- 所有视差用 rAF 节流，写 prefers-reduced-motion 归零降级

## 风格身份
- **名称**：Parallax Editorial（视差杂志）
- **本质**：滚动即翻页，深度是版面的第四维
- **气质**：印刷质感、克制考究、文学性、电影感的长篇叙事
- **灵感来源**：杂志跨页、长篇滚动叙事专题、印刷时代的编辑排版

---

## 绝对禁止

| 模式 | 原因 |
|---------|--------|
| 在 scroll 事件里直接修改 top/margin/height | 触发重排卡顿；视差只能用 transform: translate3d |
| 一屏超过 3 个视差速率层级 | 景深会变得浑浊 |
| 视差压过可读性 | 正文永远不是视差的主体，测度必须控制在 75ch 以内 |
| 移动端保留强视差 | 性能负担 + 眩晕感——应削弱或关闭 |
| 多个强调色／把砖红铺成大面积底色 | 只允许一种强调色；砖红是信号色，不是填充色 |
| 冷色调或纯白背景 | 会破坏暖纸质感 |
| 缺少 prefers-reduced-motion 降级 | 无障碍体验没有商量余地 |

## 必须遵守

### 纸面与油墨
- 背景 #F5F0E6（暖纸色），深纸色 #EBE3D3
- 正文 #1A1712（近黑墨色），次要文字 rgba(26,23,18,0.7)
- 唯一强调色 #B3401F（砖红）：首字下沉、章节号、引文、链接
- 沙色 #C9BBA0 用于分隔线／次要装饰

### 字体
标题使用衬线展示字体（推荐 Fraunces 或 Playfair Display）：
```html
<link rel="stylesheet" href="https://fonts.loli.net/css2?family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..600&display=swap" />
```
标题 font-family: "Fraunces", Georgia, serif；正文可用同一字族，或搭配一款人文风格无衬线字体。
（fonts.googleapis.com 同样可用；loli.net 是它的国内镜像，方便中国大陆访问。）

### 视差引擎（招牌，rAF 节流）
给每个视差层标记 data-parallax="速率"（0.1-0.5），用一个共享的 rAF 循环统一更新：
```js
let ticking = false;
function onScroll() {
  if (ticking) return; ticking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    document.querySelectorAll("[data-parallax]").forEach((el) => {
      const rate = parseFloat(el.dataset.parallax);
      el.style.setProperty("--pe-y", `${-y * rate}px`);
    });
    ticking = false;
  });
}
window.addEventListener("scroll", onScroll, { passive: true });
```
```css
[data-parallax] { transform: translate3d(0, var(--pe-y, 0), 0); will-change: transform; }
```
背景层用小速率（0.1-0.2），前景层用大速率（0.35-0.5）。

### sticky 图文交错
两栏网格布局：图像列设为 position: sticky; top: 0; height: 100vh，文字列保持正常文档流——形成钉住与滚动咬合的效果。

### 编辑排版语法
- 章节：大号衬线数字编号（text-4xl 以上）配一条顶部细横线（border-t）
- 首字下沉：.pe-dropcap 让 ::first-letter 浮动并放大 3-4 行高，颜色为砖红
- 测度：正文 max-width 65-75ch，line-height 1.6-1.75
- 引文：大号斜体衬线字体，左侧配一条砖红竖线

### GSAP 配方（可选，项目已有 gsap 时优先）
```js
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
gsap.utils.toArray("[data-parallax]").forEach((el) => {
  gsap.to(el, {
    yPercent: () => -30 * parseFloat(el.dataset.parallax) * 5,
    ease: "none",
    scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
  });
});
```

### 无障碍
```css
@media (prefers-reduced-motion: reduce) { [data-parallax] { transform: none !important; } }
```
所有层的速差归零，版面变为普通静态布局，阅读顺序不变。

## 自检清单

- [ ] 暖纸底色、墨黑正文、唯一砖红强调色
- [ ] 视差只用 transform: translate3d，并做 rAF 节流
- [ ] 一屏不超过 3 个速率层级
- [ ] 正文测度 65-75ch，配衬线标题／章节号／首字下沉
- [ ] 有 sticky 图文交错
- [ ] 有 prefers-reduced-motion 归零降级
- [ ] 移动端削弱或关闭了视差

## 必须遵循（Do）

- 暖纸底色 #F5F0E6，正文近黑墨 #1A1712，营造印刷纸感
- 衬线展示字体做大标题（如 Fraunces / Playfair），无衬线或同族做正文
- 视差层用 transform: translate3d(0, scrollProgress * rate, 0)，背景 rate 小、前景 rate 大
- sticky 图文交错：position: sticky 钉住图像层，文字在侧栏继续滚动
- 章节以大号衬线编号 + 顶部细横线分隔，建立杂志式结构
- 首字下沉 drop cap：段落首字母 float、放大 3-4 行高、砖红 #B3401F
- 正文测度控制在 65-75 字符/行，行高 1.6-1.75
- 砖红 #B3401F 只用于首字、章节号、引文、链接；其余保持墨黑
- 所有视差用 rAF 节流，写 prefers-reduced-motion 归零降级

## 绝对禁止（Don't）

- 禁止在 scroll 事件里直接改 top / margin / height（触发重排卡顿）——视差只用 transform
- 禁止一屏超过 3 个视差速率层级（景深浑浊）
- 禁止让视差压过可读性：正文永远不做视差主体，测度不超 75 字符
- 禁止移动端保留强视差（性能差 + 眩晕），应削弱或关闭
- 禁止多个强调色，禁止把砖红铺成大面积底色
- 禁止省略 prefers-reduced-motion 降级
- 禁止用冷色/纯白背景（失去暖纸质感）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#1A1712]/20",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-none",
    "lg": "shadow-[0_24px_60px_rgba(26,23,18,0.12)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_30px_70px_rgba(26,23,18,0.16)]",
    "focus": "focus:shadow-none",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-colors duration-300 ease-out",
    "active": "active:opacity-80",
    "hoverOpacity": "hover:text-[#B3401F]"
  },
  "typography": {
    "heading": "font-serif text-[#1A1712]",
    "body": "text-[#1A1712]/75 leading-relaxed",
    "mono": "font-mono text-[#1A1712]/55",
    "sizes": {
      "hero": "text-6xl md:text-8xl",
      "h1": "text-4xl md:text-6xl",
      "h2": "text-3xl md:text-4xl",
      "h3": "text-2xl md:text-3xl",
      "body": "text-base md:text-lg",
      "small": "text-sm"
    }
  },
  "spacing": {
    "section": "py-20 md:py-32",
    "container": "px-6 md:px-8",
    "card": "pt-5",
    "gap": {
      "sm": "gap-4",
      "md": "gap-8",
      "lg": "gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#F5F0E6]",
      "secondary": "bg-[#EBE3D3]",
      "accent": [
        "bg-[#1A1712]"
      ]
    },
    "text": {
      "primary": "text-[#1A1712]",
      "secondary": "text-[#1A1712]/75",
      "muted": "text-[#1A1712]/50"
    },
    "button": {
      "primary": "bg-[#1A1712] text-[#F5F0E6]",
      "secondary": "bg-transparent text-[#1A1712] border-b border-[#1A1712]/30"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-full",
      "bg-white",
      "bg-black",
      "bg-slate-900",
      "bg-gray-900",
      "bg-gradient-to-r",
      "from-indigo-600",
      "via-purple-600",
      "to-pink-500",
      "font-sans"
    ],
    "patterns": [
      "^rounded-(lg|xl|2xl|3xl|full)$",
      "^bg-(white|black)$",
      "^bg-gradient-",
      "^bg-(slate|gray|zinc|blue|indigo)-(800|900)$"
    ],
    "reasons": {
      "rounded-full": "Editorial layout uses sharp printed edges, not pills",
      "bg-white": "Use warm paper #F5F0E6, never sterile pure white",
      "bg-black": "Use warm ink #1A1712 on paper, not flat black surfaces",
      "bg-gradient-to-r": "Depth comes from parallax layers, not gradients",
      "from-indigo-600": "No AI-cliche gradients; warm paper, ink and one brick-red accent",
      "font-sans": "Headings and structure lean on a serif display face"
    }
  },
  "required": {
    "button": [
      "font-serif",
      "transition-colors",
      "duration-300"
    ],
    "card": [
      "border-t",
      "border-[#1A1712]/20",
      "rounded-none",
      "pt-5"
    ],
    "input": [
      "bg-transparent",
      "border-b",
      "border-[#1A1712]/25",
      "rounded-none",
      "text-[#1A1712]",
      "placeholder-[#1A1712]/30",
      "focus:outline-none",
      "focus:border-[#B3401F]",
      "transition-colors",
      "duration-300"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Parallax Editorial Global Styles */

:root {
  --pe-ink: #1A1712;
  --pe-ink-soft: rgba(26, 23, 18, 0.7);
  --pe-paper: #F5F0E6;
  --pe-paper-deep: #EBE3D3;
  --pe-brick: #B3401F;
  --pe-sand: #C9BBA0;
  --pe-measure: 68ch;
}

body {
  background: var(--pe-paper);
  color: var(--pe-ink);
}

/* Parallax layers: JS sets --pe-y from scroll progress * rate; transform-only */
[data-parallax] {
  transform: translate3d(0, var(--pe-y, 0), 0);
  will-change: transform;
}

/* Drop cap */
.pe-dropcap::first-letter {
  float: left;
  font-family: var(--font-serif), Georgia, serif;
  font-size: 3.6em;
  line-height: 0.82;
  padding: 0.05em 0.12em 0 0;
  color: var(--pe-brick);
  font-weight: 600;
}

/* Comfortable measure for body copy */
.pe-measure {
  max-width: var(--pe-measure);
}

/* Column rule between text blocks */
.pe-rule {
  border-top: 1px solid rgba(26, 23, 18, 0.2);
}

@media (prefers-reduced-motion: reduce) {
  [data-parallax] {
    transform: none !important;
  }
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 79,
  "contrast": {
    "score": 79,
    "ratio": 11.62,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#1A1712",
        "bg": "#F5F0E6",
        "ratio": 15.73,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#1A1712",
        "bg": "#F5F0E6",
        "ratio": 15.73,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#1A1712",
        "bg": "#F5F0E6",
        "ratio": 15.73,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#1A1712",
        "bg": "#EBE3D3",
        "ratio": 14.01,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#1A1712",
        "bg": "#EBE3D3",
        "ratio": 14.01,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#F5F0E6",
        "bg": "#1A1712",
        "ratio": 15.73,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#1A1712",
        "bg": "#1A1712",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#1A1712",
        "bg": "#1A1712",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      }
    ]
  },
  "readability": {
    "score": 80,
    "fontSize": "text-base md:text-lg",
    "fontWeight": "font-serif text-[#1A1712]",
    "lineHeight": "not-evaluated"
  },
  "grade": "B"
}
```
