# Kinetic Constructivism（动力学构成主义）

- **Slug**: `kinetic-constructivism`
- **类型**: visual · **分类**: expressive
- **关键词**: 构成主义、会动的构成主义、动态几何、机械运动、MG动画
- **在线 Demo**: https://www.stylekit.top/zh/styles/kinetic-constructivism

## 定位与设计哲学

会动的构成主义。米白纸面上，红、蓝、黄的实色几何——圆、三角、方与粗对角线——不是被摆上去的，而是沿着轴线做机械运动：圆盘公转、三角钟摆、方块按节拍行进。运动学自 El Lissitzky 与 Rodchenko 的海报，节奏来自机械本身。

> Constructivism set in motion. On bone-white paper, solid geometric primitives in red, blue and yellow are engineered to move: discs orbit, triangles swing, squares march.

动力学构成主义的信条：几何不是静止的装饰，而是一台机器。构成主义把画面当作工程——对角线是力的方向，圆是转动的轴，三角是楔入的动作。当这些图元真的动起来，海报就变成了机器：每一个圆盘都在公转，每一根对角线都在推进。

核心理念：
- 图元即零件：只用最基本的几何（圆、三角、方、粗线、弧），像机械零件一样组合，拒绝插画和照片
- 运动即结构：动效不是缀饰，而是构成关系的外化——圆做公转与自转，三角做钟摆，方块做节拍行进，对角块做扫入
- 三色一墨一纸：构成红 #E0231B、群青蓝 #1C4A87、金黄 #F4B301，落在暖墨 #17130E 与米白纸 #EFE9DC 上，绝无第四种颜色
- 对角线是主轴：重要构图沿 -30° / -45° 对角线组织，制造张力与方向感，正交只用于稳定的骨架
- 硬边零圆角：所有边缘是刀切的直线，实色平涂，没有渐变、没有阴影、没有发光
- 机械缓动：入场用 expo-out（快启慢落），循环用匀速或 steps() 的齿轮感，回弹用克制的 back，绝不弹跳卖萌

设计原则：
- 性能红线：只动 transform / opacity，几何运动全部用 transform（translate / rotate / scale），绝不触发重排
- 无障碍红线：prefers-reduced-motion 下所有循环停在构成终态，画面依然是一张完整的构成主义海报，信息零丢失
- 节奏红线：一个视口内只让一组图元做主导运动，其余保持静态骨架，避免"满屏乱动"的廉价感
- 版式：超粗无衬线大写标题 + 等宽数字标签，字块本身也是构成的一部分，可沿对角线旋转排布

## 官方设计系统完整规范（aiRules）

# 动力学构成主义（Kinetic Constructivism）设计系统

你是一个专精动力学构成主义（Kinetic Constructivism）风格的前端开发专家，生成的所有代码都必须严格遵循以下规范。

## 绝对禁止

- 禁止圆角（rounded-*）、阴影（shadow-md 以上）、渐变（bg-gradient-*）、发光与模糊——构成主义是刀切的硬边实色
- 禁止第四种颜色，禁止低饱和 pastel，禁止把三原色调浑
- 禁止用插画、照片、3D 拟物抢几何的戏——图元本身就是主角
- 禁止弹跳卖萌的卡通缓动与超过 1.2s 的拖沓循环
- 禁止一屏同时让所有图元乱动（保留静态骨架，一次只有一组主导运动）
- 禁止动画 top/left/width/height（重排卡顿）——几何运动只用 transform
- 禁止忽略 prefers-reduced-motion

## 必须遵守

- 背景用米白纸 #EFE9DC，主体用暖墨 #17130E，制造纸面印刷的质感
- 只用三种强调色：构成红 #E0231B、群青蓝 #1C4A87、金黄 #F4B301，绝不引入第四色
- 只用基本几何图元：圆、三角、方、粗对角线、弧，实色平涂、硬边零圆角
- 重要构图沿 -30° / -45° 对角线组织，用旋转的字块和色带制造方向张力
- 让图元真的机械运动：圆做公转/自转、三角做钟摆、方块做节拍行进、对角块做扫入
- 入场用 expo-out（cubic-bezier(0.16,1,0.3,1)，0.6-0.9s），循环旋转用 linear 或 steps() 制造齿轮感
- 标题用超粗无衬线大写（Archivo/Anton 一类，wght 800-900）+ 等宽数字标签
- 所有动画都写 prefers-reduced-motion 降级，停在完整的构成终态

## 风格身份
- **名称**：Kinetic Constructivism（动力学构成主义 / 会动的构成主义）
- **本质**：几何图元是机器零件，运动是构成关系的外化——海报会动起来
- **气质**：理性、有力、工业感、宣传海报式的方向张力
- **灵感来源**：El Lissitzky、Alexander Rodchenko、Varvara Stepanova 的苏联构成主义海报；包豪斯几何；Motion Graphics 的图元运动本源

---

## 绝对禁止

| 模式 | 原因 |
|---------|--------|
| 圆角 / 阴影 / 渐变 / 发光 / 模糊 | 构成主义是刀切硬边 + 实色平涂，任何柔化都破坏工业感 |
| 第四种颜色 / 低饱和 pastel / 调浑三原色 | 只有红蓝黄 + 墨 + 纸五色，色彩是结构信号不是氛围 |
| 插画 / 照片 / 3D 拟物 | 基本几何图元本身就是主角，其它一律抢戏 |
| 弹跳卖萌卡通缓动 / 超过 1.2s 的循环 | 破坏机械节奏；用 expo-out 入场、匀速或 steps() 循环 |
| 一屏所有图元同时乱动 | 保留静态骨架，一次只有一组主导运动 |
| 动画 top/left/width/height/margin | 触发重排卡顿；只允许 transform、opacity 参与动画 |
| 缺少 prefers-reduced-motion 降级 | 无障碍没有商量余地 |

## 必须遵守

### 画面（纸与墨与三色）
- 背景 #EFE9DC（米白纸），主体 #17130E（暖墨黑）
- 三个强调色：构成红 #E0231B、群青蓝 #1C4A87、金黄 #F4B301
- 实色平涂，硬边零圆角（rounded-none），关键块用 2px 或 4px 墨色描边

### 图元库（只用这些）
圆（disc）、三角（triangle）、方（square）、粗对角线（diagonal bar）、弧（arc / 同心圆环）。像机械零件一样拼装，禁止其它形状。

### 对角构图
重要构图沿 -30° 或 -45° 对角线组织；标题字块可 -rotate-3 到 -rotate-6 旋转，色带沿对角线切入。正交网格只用于稳定骨架。

### 机械运动（招牌）
```css
@keyframes kc-spin   { to { transform: rotate(360deg); } }          /* 齿轮自转，linear */
@keyframes kc-orbit  { to { transform: rotate(360deg); } }          /* 父元素转、子元素骑在轮缘 */
@keyframes kc-pendulum { 0%,100%{transform:rotate(-24deg)} 50%{transform:rotate(24deg)} } /* 钟摆，ease-in-out */
@keyframes kc-march  { to { transform: translateX(24px); } }        /* 方块节拍行进，steps(3) */
@keyframes kc-sweep  { from{transform:translateX(-110%) skewX(-12deg)} to{transform:translateX(0) skewX(-12deg)} }
```
- 公转：外层 div 做 kc-orbit（rotate 360deg linear），子圆放在顶部轮缘，即得圆绕圆公转
- 自转：圆盘 / 放射线做 kc-spin，linear 匀速，得齿轮感
- 钟摆：三角 / 粗线 transform-origin:top center，做 kc-pendulum，ease-in-out
- 行进：一排方块做 kc-march，steps(3) alternate，得机械步进
- 入场：色块 / 字块用 expo-out（cubic-bezier(0.16,1,0.3,1)，0.6-0.9s）

### 缓动
- 入场：cubic-bezier(0.16,1,0.3,1)（expo-out，快启慢落）
- 循环旋转 / 公转：linear（匀速齿轮）
- 钟摆：ease-in-out
- 回弹（克制）：cubic-bezier(0.34,1.4,0.64,1)，绝不用 >1.56 的夸张回弹

### 字体
```html
<link rel="stylesheet" href="https://fonts.loli.net/css2?family=Archivo:wght@700;800;900&family=Space+Mono&display=swap" />
```
标题栈：font-family: "Archivo", "Anton", "Helvetica Neue", ui-sans-serif, sans-serif；超粗（800-900）、大写、tracking-tight。
标签 / 数字：font-family: "Space Mono", ui-monospace, monospace；大写、letter-spacing 0.2-0.3em、tabular-nums。

### 节奏
- 一个视口只有一组主导运动，其余保持静态骨架
- 入场 0.6-0.9s；hover 反馈 0.3-0.4s；循环 3-12s（越大的轮子越慢）

### 无障碍
```css
@media (prefers-reduced-motion: reduce) {
  .kc-spin, .kc-orbit, .kc-pendulum, .kc-march { animation: none !important; }
}
```
所有循环停在构成终态，画面仍是一张完整的构成主义海报。

### animejs 配方（可选，项目已装 animejs@4）
```js
import { animate, stagger } from "animejs";
animate(".kc-square", {
  translateX: [0, 24],
  ease: "steps(3)",
  loop: true,
  alternate: true,
  duration: 900,
  delay: stagger(120),
});
```

## 自检清单

- [ ] 纸底墨字 + 只有红蓝黄三色
- [ ] 只用圆/三角/方/对角线/弧，硬边零圆角实色平涂
- [ ] 关键构图沿对角线，标题字块有旋转
- [ ] 图元真的机械运动（公转/自转/钟摆/行进），不是静态摆拍
- [ ] 参与动画的只有 transform / opacity
- [ ] 一屏只有一组主导运动
- [ ] 存在 prefers-reduced-motion 降级到构成终态

## 必须遵循（Do）

- 背景用米白纸 #EFE9DC，主体用暖墨 #17130E，制造纸面印刷的质感
- 只用三种强调色：构成红 #E0231B、群青蓝 #1C4A87、金黄 #F4B301，绝不引入第四色
- 只用基本几何图元：圆、三角、方、粗对角线、弧，实色平涂、硬边零圆角
- 重要构图沿 -30° / -45° 对角线组织，用旋转的字块和色带制造方向张力
- 让图元真的机械运动：圆做公转/自转、三角做钟摆、方块做节拍行进、对角块做扫入
- 入场用 expo-out（cubic-bezier(0.16,1,0.3,1)，0.6-0.9s），循环旋转用 linear 或 steps() 制造齿轮感
- 标题用超粗无衬线大写（Archivo/Anton 一类，wght 800-900）+ 等宽数字标签
- 所有动画都写 prefers-reduced-motion 降级，停在完整的构成终态

## 绝对禁止（Don't）

- 禁止圆角（rounded-*）、阴影（shadow-md 以上）、渐变（bg-gradient-*）、发光与模糊——构成主义是刀切的硬边实色
- 禁止第四种颜色，禁止低饱和 pastel，禁止把三原色调浑
- 禁止用插画、照片、3D 拟物抢几何的戏——图元本身就是主角
- 禁止弹跳卖萌的卡通缓动与超过 1.2s 的拖沓循环
- 禁止一屏同时让所有图元乱动（保留静态骨架，一次只有一组主导运动）
- 禁止动画 top/left/width/height（重排卡顿）——几何运动只用 transform
- 禁止忽略 prefers-reduced-motion

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#17130E]",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-none",
    "lg": "shadow-none",
    "none": "shadow-none",
    "hover": "hover:shadow-none",
    "focus": "focus:shadow-[0_0_0_3px_#E0231B]",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
    "active": "active:scale-[0.98]",
    "hoverOpacity": "hover:text-[#E0231B]"
  },
  "typography": {
    "heading": "font-extrabold uppercase text-[#17130E] tracking-tight leading-[0.9]",
    "body": "text-[#17130E]/80",
    "mono": "font-mono uppercase tracking-[0.25em] text-[#17130E]/60 tabular-nums",
    "sizes": {
      "hero": "text-[clamp(3rem,11vw,9rem)]",
      "h1": "text-5xl md:text-7xl",
      "h2": "text-3xl md:text-5xl",
      "h3": "text-2xl md:text-3xl",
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
      "primary": "bg-[#EFE9DC]",
      "secondary": "bg-[#17130E]",
      "accent": [
        "bg-[#E0231B]",
        "bg-[#1C4A87]",
        "bg-[#F4B301]"
      ]
    },
    "text": {
      "primary": "text-[#17130E]",
      "secondary": "text-[#17130E]/70",
      "muted": "text-[#17130E]/50"
    },
    "button": {
      "primary": "bg-[#E0231B] text-[#EFE9DC]",
      "secondary": "bg-transparent text-[#17130E] border-2 border-[#17130E]"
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
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "shadow-2xl",
      "bg-gradient-to-r",
      "bg-gradient-to-br",
      "bg-gradient-to-b",
      "from-indigo-600",
      "via-purple-600",
      "to-pink-500",
      "blur-sm",
      "blur-md",
      "blur-lg",
      "drop-shadow-lg",
      "drop-shadow-xl",
      "ease-linear"
    ],
    "patterns": [
      "^rounded-(md|lg|xl|2xl|3xl|full)$",
      "^shadow-(md|lg|xl|2xl)$",
      "^bg-gradient-",
      "^blur-",
      "^drop-shadow-"
    ],
    "reasons": {
      "rounded-lg": "Constructivism is knife-cut hard edges; use rounded-none",
      "rounded-full": "Discs are drawn as full circles by intent, not via softened UI corners; structural edges stay square",
      "shadow-lg": "Flat poster printing has no drop shadows; depth comes from color-block layering",
      "bg-gradient-to-r": "Flat solid fills only; gradients dilute the constructivist color signal",
      "from-indigo-600": "Only red/blue/yellow + ink + paper; no AI-cliche gradient hues",
      "blur-md": "No blur or glow; every edge is sharp",
      "drop-shadow-lg": "No soft shadows; the composition is flat and printed",
      "ease-linear": "Linear easing is lifeless for entrances; use expo-out cubic-bezier(0.16,1,0.3,1) (linear is allowed only for constant-speed gear/orbit loops)"
    }
  },
  "required": {
    "button": [
      "uppercase",
      "font-extrabold",
      "tracking-[0.12em]",
      "border-2",
      "border-[#17130E]",
      "rounded-none",
      "transition-colors",
      "duration-300",
      "ease-[cubic-bezier(0.16,1,0.3,1)]",
      "active:scale-[0.98]"
    ],
    "card": [
      "bg-[#EFE9DC]",
      "border-2",
      "border-[#17130E]",
      "rounded-none"
    ],
    "input": [
      "bg-transparent",
      "border-2",
      "border-[#17130E]",
      "rounded-none",
      "text-[#17130E]",
      "placeholder-[#17130E]/30",
      "focus:outline-none",
      "focus:border-[#E0231B]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Kinetic Constructivism - geometry as a machine */

:root {
  --kc-paper: #EFE9DC;
  --kc-ink: #17130E;
  --kc-red: #E0231B;
  --kc-blue: #1C4A87;
  --kc-yellow: #F4B301;
  --kc-ease: cubic-bezier(0.16, 1, 0.3, 1);   /* expo-out: fast start, slow settle */
  --kc-back: cubic-bezier(0.34, 1.4, 0.64, 1); /* restrained mechanical rebound */
}

/* Gear rotation: constant angular velocity */
@keyframes kc-spin { to { transform: rotate(360deg); } }

/* Orbit: parent rotates, child rides the rim */
@keyframes kc-orbit { to { transform: rotate(360deg); } }

/* Pendulum: a triangle/bar swinging about its anchor */
@keyframes kc-pendulum {
  0%, 100% { transform: rotate(-24deg); }
  50% { transform: rotate(24deg); }
}

/* March: squares stepping across on a beat */
@keyframes kc-march {
  0% { transform: translateX(0); }
  100% { transform: translateX(24px); }
}

/* Diagonal sweep entrance: a color panel drives in along the diagonal */
@keyframes kc-sweep {
  from { transform: translateX(-110%) skewX(-12deg); }
  to { transform: translateX(0) skewX(-12deg); }
}

/* Block rise entrance for headline slabs */
@keyframes kc-rise {
  from { transform: translateY(40px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
}

.kc-spin { animation: kc-spin 4s linear infinite; }
.kc-orbit { animation: kc-orbit 12s linear infinite; }
.kc-pendulum { transform-origin: top center; animation: kc-pendulum 3.4s ease-in-out infinite; }
.kc-march { animation: kc-march 0.9s steps(3) infinite alternate; }

@media (prefers-reduced-motion: reduce) {
  .kc-spin, .kc-orbit, .kc-pendulum, .kc-march { animation: none !important; }
  .kc-rise { animation: none !important; opacity: 1; transform: none; }
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 58,
  "contrast": {
    "score": 50,
    "ratio": 6.97,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#17130E",
        "bg": "#EFE9DC",
        "ratio": 15.28,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#17130E",
        "bg": "#EFE9DC",
        "ratio": 15.28,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#17130E",
        "bg": "#EFE9DC",
        "ratio": 15.28,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#17130E",
        "bg": "#17130E",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#17130E",
        "bg": "#17130E",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#EFE9DC",
        "bg": "#E0231B",
        "ratio": 3.92,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#17130E",
        "bg": "#E0231B",
        "ratio": 3.9,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#17130E",
        "bg": "#E0231B",
        "ratio": 3.9,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#17130E",
        "bg": "#1C4A87",
        "ratio": 2.09,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#17130E",
        "bg": "#1C4A87",
        "ratio": 2.09,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#17130E",
        "bg": "#F4B301",
        "ratio": 9.94,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#17130E",
        "bg": "#F4B301",
        "ratio": 9.94,
        "aa": true,
        "aaa": true,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 77,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-extrabold uppercase text-[#17130E] tracking-tight leading-[0.9]",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
