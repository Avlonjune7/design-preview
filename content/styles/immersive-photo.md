# Immersive Photo（沉浸摄影）

- **Slug**: `immersive-photo`
- **类型**: visual · **分类**: expressive
- **关键词**: 沉浸、摄影、全幅、大图、遮罩、Ken Burns
- **在线 Demo**: https://www.stylekit.top/zh/styles/immersive-photo

## 定位与设计哲学

摄影即界面。全幅大图铺满视口，文字压在图上、靠可读性遮罩浮起；缓慢的 Ken Burns 推拉让静照呼吸，模糊占位先行、真图渐显。图是内容不是背景，排版为让照片说话而生。

> Photography is the interface. Full-bleed images fill the viewport with text over readability scrims; a slow Ken Burns drift lets stills breathe, a blur-up placeholder loads first and the real frame fades in.

沉浸摄影的信条：照片不是配图，是主角。当一张全幅大图铺满视口，界面就退居其后——文字只是压在光影上的说明，UI 是为了不挡住照片而存在。

核心理念：
- 图即内容：每屏一张能独立成立的照片，占满视口（full-bleed）。它承担情绪、色调与信息，排版为它让路
- 可读性遮罩（scrim）：文字压图必须先铺一层渐变暗罩或局部模糊，保证 4.5:1 对比。scrim 是纪律不是可选项
- Ken Burns：静照用极缓慢的 scale + translate 推拉（8-20s），让照片有呼吸感，但绝不快到让人眩晕
- 渐进加载：先上 LQIP 模糊占位（20px 内联 base64），真图 decode 后交叉淡入。首屏永不白屏
- 从图取色：唯一强调色从照片里采一支暖光（如琥珀金 #E8B04B），别硬塞品牌色
- 留白即呼吸：满图段落之间要有安静的纯色/纯文字段，否则视觉过载

设计原则：
- 性能红线：图用 AVIF + WebP 双格式、responsive srcset、hero 之外全部 lazy；显式 aspect-ratio 防 CLS；Ken Burns 只用 transform（合成器层）
- 无障碍红线：所有图有意义的 alt；prefers-reduced-motion 下 Ken Burns 停、交叉淡入变瞬时；scrim 保证文字对比达标
- LCP 纪律：首屏 hero 图 preload + fetchpriority=high，其余 loading=lazy + decoding=async
- 移动端：竖屏用 object-fit: cover + 焦点对齐，绝不拉伸变形

## 官方设计系统完整规范（aiRules）

# 沉浸摄影（Immersive Photo）设计系统

你是一个专精沉浸摄影（Immersive Photo）风格全幅摄影界面的前端开发专家，生成的所有代码都必须严格遵循以下规范。

## 绝对禁止

- 禁止把照片当纯装饰背景后铺一堆卡片挡住它（图是主角）
- 禁止文字直接压在图上不加遮罩（读不清 + 对比不达标）
- 禁止用未优化大图（必须 AVIF/WebP + srcset，绝不首屏加载多张全尺寸 JPG）
- 禁止 Ken Burns 过快或改布局属性（只用 transform，8s 起步）
- 禁止无 aspect-ratio 直接塞图（触发 CLS）
- 禁止多个强调色，禁止硬塞与照片冲突的品牌色
- 禁止省略 LQIP 占位（首屏白屏 / 跳版）与 prefers-reduced-motion 降级

## 必须遵守

- 每屏一张全幅照片 object-cover 铺满视口，图是主角、UI 让路
- 文字压图必铺可读性遮罩：linear-gradient 暗罩或局部 backdrop-blur，保证 4.5:1 对比
- Ken Burns 缓慢推拉：transform: scale(1.08) + translate，8-20s ease-in-out，只用 transform
- 渐进加载：LQIP 20px 模糊占位内联 base64 先显，真图 decode 后 opacity 交叉淡入
- 图用 AVIF + WebP 双格式 + srcset；hero preload fetchpriority=high，其余 loading=lazy decoding=async
- 显式 aspect-ratio 或固定容器高度防 CLS
- 唯一强调色从照片采暖光（如琥珀金 #E8B04B），只用于关键 CTA 与高亮
- 满图段与安静纯色/纯文字段交替，给视觉呼吸
- prefers-reduced-motion 下停 Ken Burns、淡入变瞬时；每张图写有意义 alt

## 风格身份
- **名称**：Immersive Photo（沉浸摄影）
- **本质**：摄影即界面；图像才是内容，UI 只负责让路
- **气质**：电影感、编辑感、氛围感、画廊级质感
- **灵感来源**：旅行与图片故事专题、Apple 产品摄影、全幅编辑跨页

---

## 绝对禁止

| 模式 | 原因 |
|---------|--------|
| 把照片当背景埋在一堆卡片下面 | 图像才是主角 |
| 文字直接压在图片上、不加遮罩 | 不可读，对比度不达标 |
| 使用未优化的大图 | 必须用 AVIF/WebP + srcset；首屏绝不能加载多张原尺寸 JPG |
| Ken Burns 快于 8s，或动画布局属性 | 只能用 transform，避免眩晕 |
| 图片没有 aspect-ratio／固定高度 | 会造成 CLS |
| 多个强调色／与照片冲突的品牌色 | 只允许一种从照片取样的强调色 |
| 缺少 LQIP 占位或 reduced-motion 降级 | 首屏空白／跳动，无障碍不达标 |

## 必须遵守

### 图即内容
每屏一张能独立成立的全幅照片，object-fit: cover 铺满视口。UI 退居其后，文字只是压在光影上的说明文字。

### 可读性遮罩（scrim，纪律）
在任何文字压图之前，先铺一层能保证 4.5:1 对比度的遮罩：
- 底部说明文字：linear-gradient(to top, rgba(0,0,0,0.72), transparent 70%)
- 全屏叠加：linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.35))
- 或局部 backdrop-blur-md + bg-black/30 浮层

### Ken Burns（招牌）
```css
@keyframes ip-kenburns { from { transform: scale(1) translate3d(0,0,0); } to { transform: scale(1.12) translate3d(-2%,-1.5%,0); } }
.ip-kenburns { animation: ip-kenburns 18s ease-in-out infinite alternate; will-change: transform; }
```
只用 transform（合成器层），时长 8-20s，绝不能让人眩晕。

### 渐进加载（LQIP blur-up）
1. 先渲染一张 20px 模糊占位图（内联 base64 或 CSS blur），配合 scale(1.06) 遮住边缘
2. 真实 <img> 的 onLoad 触发后，设置 data-loaded=true，opacity 从 0 交叉淡入到 1
```jsx
const [loaded, setLoaded] = useState(false);
<img onLoad={() => setLoaded(true)} data-loaded={loaded} className="ip-frame" ... />
```

### 性能
- 双格式：`<picture><source srcset="x.avif" type="image/avif"><source srcset="x.webp" type="image/webp"><img src="x.webp"></picture>`
- hero 图：fetchpriority="high" + preload；其余图片：loading="lazy" decoding="async"
- 显式声明 aspect-ratio（如 aspect-[4/5]）或固定容器高度，防止 CLS
- 使用响应式 srcset + sizes

### 配色（从图取色）
- 墨色 #0C0D10／纸色 #F4F1EA 用于纯色区块
- 图片上的文字：text-white + white/80 + white/60
- 唯一强调色琥珀金 #E8B04B：仅用于关键 CTA、章节引题、高亮
- 强调色要从当前照片的暖光中取样，绝不强行使用与照片冲突的品牌色

### 无障碍
- 每张图片都要有有意义的 alt（装饰性图片用 alt=""）
- prefers-reduced-motion：停止 Ken Burns，淡入变为瞬时
- 压在遮罩上的文字对比度 >= 4.5:1

## 自检清单

- [ ] 每屏一张全幅照片；图像是主导
- [ ] 每处压图文字都铺了遮罩，且对比度达标
- [ ] Ken Burns 只用 transform，时长 >=8s，并有 reduced-motion 降级
- [ ] 有 LQIP 占位 + 交叉淡入；首屏不会空白
- [ ] 图片是 AVIF/WebP 双格式 + srcset + 懒加载（hero 除外）
- [ ] 设置了 aspect-ratio 以防止 CLS
- [ ] 只有一种琥珀色强调色，且从图片中取样

## 必须遵循（Do）

- 每屏一张全幅照片 object-cover 铺满视口，图是主角、UI 让路
- 文字压图必铺可读性遮罩：linear-gradient 暗罩或局部 backdrop-blur，保证 4.5:1 对比
- Ken Burns 缓慢推拉：transform: scale(1.08) + translate，8-20s ease-in-out，只用 transform
- 渐进加载：LQIP 20px 模糊占位内联 base64 先显，真图 decode 后 opacity 交叉淡入
- 图用 AVIF + WebP 双格式 + srcset；hero preload fetchpriority=high，其余 loading=lazy decoding=async
- 显式 aspect-ratio 或固定容器高度防 CLS
- 唯一强调色从照片采暖光（如琥珀金 #E8B04B），只用于关键 CTA 与高亮
- 满图段与安静纯色/纯文字段交替，给视觉呼吸
- prefers-reduced-motion 下停 Ken Burns、淡入变瞬时；每张图写有意义 alt

## 绝对禁止（Don't）

- 禁止把照片当纯装饰背景后铺一堆卡片挡住它（图是主角）
- 禁止文字直接压在图上不加遮罩（读不清 + 对比不达标）
- 禁止用未优化大图（必须 AVIF/WebP + srcset，绝不首屏加载多张全尺寸 JPG）
- 禁止 Ken Burns 过快或改布局属性（只用 transform，8s 起步）
- 禁止无 aspect-ratio 直接塞图（触发 CLS）
- 禁止多个强调色，禁止硬塞与照片冲突的品牌色
- 禁止省略 LQIP 占位（首屏白屏 / 跳版）与 prefers-reduced-motion 降级

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-white/25",
    "radius": "rounded-2xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_2px_8px_rgba(0,0,0,0.3)]",
    "md": "shadow-[0_8px_28px_rgba(0,0,0,0.4)]",
    "lg": "shadow-[0_24px_60px_rgba(0,0,0,0.5)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_16px_44px_rgba(0,0,0,0.5)]",
    "focus": "focus-visible:ring-2 focus-visible:ring-white/60",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-out",
    "active": "active:scale-[0.98]",
    "hoverOpacity": "hover:bg-white/20"
  },
  "typography": {
    "heading": "font-semibold text-white tracking-tight",
    "body": "text-white/80 leading-relaxed",
    "mono": "font-mono text-[#E8B04B] uppercase tracking-widest",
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
    "card": "p-6",
    "gap": {
      "sm": "gap-4",
      "md": "gap-8",
      "lg": "gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#0C0D10]",
      "secondary": "bg-[#1A1C22]",
      "accent": [
        "bg-[#E8B04B]"
      ]
    },
    "text": {
      "primary": "text-white",
      "secondary": "text-white/80",
      "muted": "text-white/60"
    },
    "button": {
      "primary": "bg-white/12 backdrop-blur-md text-white border border-white/30",
      "secondary": "bg-[#E8B04B] text-[#0C0D10]"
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
      "bg-gradient-to-r": "Depth and color come from the photograph, not decorative gradients",
      "from-indigo-600": "No AI-cliche gradients; the accent is sampled from the image's light",
      "rounded-none": "Full-bleed imagery reads better with soft rounded framing (rounded-2xl)",
      "duration-100": "Photo transitions and Ken Burns are slow and cinematic, never snappy"
    }
  },
  "required": {
    "button": [
      "rounded-full",
      "transition-all",
      "duration-300"
    ],
    "card": [
      "relative",
      "overflow-hidden",
      "rounded-2xl"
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
      "focus:border-white/60",
      "focus:bg-white/15",
      "transition-all",
      "duration-300"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Immersive Photo Global Styles */

:root {
  --ip-ink: #0C0D10;
  --ip-paper: #F4F1EA;
  --ip-amber: #E8B04B;
  --ip-mist: #B8BCC4;
}

/* Ken Burns — transform only, compositor-friendly */
@keyframes ip-kenburns {
  from { transform: scale(1) translate3d(0, 0, 0); }
  to { transform: scale(1.12) translate3d(-2%, -1.5%, 0); }
}
.ip-kenburns {
  animation: ip-kenburns 18s ease-in-out infinite alternate;
  will-change: transform;
}

/* Full-bleed image base — always cover, explicit ratio at call site to avoid CLS */
.ip-cover {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Readability scrim presets */
.ip-scrim-bottom { background: linear-gradient(to top, rgba(0,0,0,0.72), rgba(0,0,0,0.15) 45%, transparent 70%); }
.ip-scrim-full { background: linear-gradient(to top, rgba(0,0,0,0.7), rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.35)); }

/* Blur-up: LQIP is a scaled-up tiny image; real frame fades in on load */
.ip-lqip { filter: blur(16px); transform: scale(1.06); }
.ip-frame { opacity: 0; transition: opacity 0.8s ease; }
.ip-frame[data-loaded="true"] { opacity: 1; }

@media (prefers-reduced-motion: reduce) {
  .ip-kenburns { animation: none; }
  .ip-frame { transition: none; }
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 76,
  "contrast": {
    "score": 72,
    "ratio": 12.8,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#ffffff",
        "bg": "#0C0D10",
        "ratio": 19.43,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#1A1C22",
        "ratio": 17.03,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#ffffff",
        "bg": "#E8B04B",
        "ratio": 1.95,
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
