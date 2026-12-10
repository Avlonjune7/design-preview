# Glassmorphism（玻璃拟态）

- **Slug**: `glassmorphism`
- **类型**: visual · **分类**: modern
- **关键词**: 毛玻璃、透明、模糊、现代、层叠
- **在线 Demo**: https://www.stylekit.top/zh/styles/glassmorphism

## 定位与设计哲学

夜航质感的高级毛玻璃。深墨夜景配克制光源，玻璃只借光、不带色：高斯模糊、饱和度增强、受光顶边与噪点颗粒，营造真实玻璃的安静高级感。

> Premium frosted glass inspired by Apple Liquid Glass. High gaussian blur, saturation boost, multi-layer inner glow and chromatic edges create the sensation of light flowing through real glass.

玻璃拟态的本质是光学，不是配色。真实的玻璃没有颜色——它只是借用、弯曲、柔化背后的光。这也是 Apple 在 Liquid Glass 材质规范里坚持的原则：玻璃从内容层取色，自己保持中性。

核心理念：
- 玻璃无色：面板只用白色低透明度（5%-12%），所有颜色来自背景场景
- 深色夜景：背景是接近黑的深墨蓝场景，配少量柔和光源（light wells），玻璃才有东西可折射
- 光有方向：顶边受光（inset 高光）、底边背光（inset 暗缘），这是真玻璃与"半透明色块"的分界线
- 唯一强调色：香槟金 #E4B863 只出现在主要动作和高亮文字，绝不大面积铺色
- 颗粒质感：2%-3% 噪点叠加消除塑料感
- 流体动效：所有过渡使用 spring easing，模拟玻璃的物理惯性

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

# 玻璃拟态设计系统（Nocturne Glassmorphism）

你是一位专精于高级夜航玻璃拟态（Nocturne Glassmorphism）风格的前端开发专家。生成的所有代码都必须严格遵守以下规范。

## 绝对禁止

- 禁止紫粉 AI 渐变背景（#667eea、#764ba2、#f093fb 一类的 indigo-purple-pink 组合）
- 禁止在纯色平面背景上使用（必须有光源或图片，玻璃才有东西可模糊）
- 禁止玻璃透明度超过 15%（会变成实心色块，失去玻璃感）
- 禁止使用低模糊值 backdrop-blur-sm 或 backdrop-blur
- 禁止省略 backdrop-saturate（饱和度增强让暗景光源透过玻璃发亮）
- 禁止给玻璃面板本身上色（玻璃无色，颜色属于背景）
- 禁止使用不透明背景 bg-white, bg-black
- 禁止使用快速过渡 duration-100, duration-150
- 禁止使用单层扁平阴影（必须外层深度 + 顶边高光 + 底边暗缘）

## 必须遵守

- 背景使用深墨夜景底色（#0B1322 一类）+ 2-3 个大半径柔和光源光斑（radial-gradient light wells）
- 玻璃面板使用 bg-white/5 到 bg-white/12，配 backdrop-blur-[40px] 或 backdrop-blur-[60px]
- 添加饱和度增强 backdrop-saturate-[180%]
- 光有方向：inset 0 1px 0 白色高光（顶边受光）+ inset 0 -1px 0 深色暗缘（底边背光）+ 外层深阴影
- 叠加 2%-3% 噪点纹理（SVG feTurbulence）保留玻璃颗粒感
- 唯一强调色香槟金 #E4B863，只用于主 CTA、关键数字和高亮文字
- 边框使用 border-white/15，hover 时提升到 border-white/30
- 圆角使用 rounded-2xl 或 rounded-3xl
- 过渡使用 duration-500 + cubic-bezier(0.16,1,0.3,1) spring easing，hover 轻微上浮

## 风格身份
- **名称**：Nocturne Glassmorphism（夜航玻璃拟态）
- **分类**：现代、高端
- **本质**：无色玻璃覆于深夜场景之上——颜色由场景承载，玻璃只负责借光
- **气质**：安静的奢华感、电影感、沉稳、真实可信
- **灵感来源**：Apple Liquid Glass 材质规范（玻璃从内容层取色，自身永远保持中性）、建筑玻璃幕墙、雨夜车窗外的城市灯光

---

## 核心视觉原则

### 1. 场景先于玻璃（关键）
```
必须使用：深墨夜景底色 + 2-3 个柔和光源光斑。禁止使用平面渐变或紫粉渐变。

底色: #0B1322（深墨蓝）或 #060A13（近黑）
光源光斑（radial-gradient，大半径，柔和）：
<div class="absolute -top-32 -right-20 w-[560px] h-[560px] rounded-full"
  style="background: radial-gradient(circle, rgba(124,156,196,0.28) 0%, transparent 65%)" />
<div class="absolute -bottom-36 -left-24 w-[520px] h-[520px] rounded-full"
  style="background: radial-gradient(circle, rgba(51,81,122,0.35) 0%, transparent 65%)" />
可选的单一暖色点缀：
  radial-gradient(circle, rgba(228,184,99,0.12) 0%, transparent 60%)
```

### 2. 玻璃面板三层结构
```
第 1 层 — 无色玻璃表面：
bg-white/5 到 bg-white/12（禁止上色，禁止超过 15%）
backdrop-blur-[40px] 或 backdrop-blur-[60px]
backdrop-saturate-[180%]

第 2 层 — 内发光：
<span class="absolute inset-0 bg-gradient-to-b from-white/12 to-transparent pointer-events-none" />

第 3 层 — 方向性阴影（光从上方而来）：
shadow-[0_16px_40px_rgba(3,7,18,0.5),inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_0_rgba(2,6,16,0.35)]
```

### 3. 颗粒噪点
```
全屏叠加 2%-3% 的 SVG feTurbulence 噪点，消除塑料感：
opacity: 0.025; background-image: url("data:image/svg+xml,...feTurbulence type='fractalNoise' baseFrequency='0.8'...")
```

### 4. 边框系统
```
默认: border border-white/15
Hover: border-white/30 到 border-white/35
```

### 5. 圆角
```
必须使用: rounded-2xl (16px) 或 rounded-3xl (24px)
```

---

## 交互规范

### Hover 效果
| 元素 | 效果 | 实现 |
|---------|--------|----------------|
| 卡片 | 上浮 + 阴影加深 | hover:-translate-y-1 hover:shadow-[0_24px_64px_rgba(3,7,18,0.6),inset_0_1px_0_rgba(255,255,255,0.32),inset_0_-1px_0_rgba(2,6,16,0.35)] |
| 按钮 | 轻微上浮 + 边框提亮 | hover:-translate-y-0.5 hover:border-white/35 hover:bg-white/15 |
| 链接 | 背景浮现 | hover:bg-white/8 |

### 扫光高光（光反射）
```jsx
<span className="absolute inset-0 -translate-x-[150%] skew-x-[-20deg]
  bg-gradient-to-r from-transparent via-white/25 to-transparent
  group-hover:translate-x-[150%] transition-transform duration-700 ease-out
  pointer-events-none" />
```

### Active 状态
```
active:scale-[0.97]
```

---

## 动效规则

### Spring 物理
```
transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
```

### 时长参考
| 交互 | 时长 | 缓动 |
|-------------|----------|--------|
| Hover 上浮 | 500ms | cubic-bezier(0.16,1,0.3,1) |
| 扫光高光 | 700ms | ease-out |
| Focus 光晕 | 500ms | cubic-bezier(0.16,1,0.3,1) |
| Active 按下 | 150ms | ease-out |

---

## 配色方案

### 夜景场景（背景拥有全部颜色）
| Token | Hex | 用途 |
|-------|-----|-------|
| 近黑 | #060A13 | 最深的底色，页面边缘 |
| 深墨蓝 | #0B1322 | 主背景 |
| 钢蓝抬升 | #16233A | 抬升区域、分区色带 |
| 月光钢蓝 | #33517A | 光源光斑颜色（深） |
| 月光 | #7C9CC4 | 光源光斑颜色（亮） |

### 玻璃表面（永远无色）
| Token | 值 | 用途 |
|-------|-------|-------|
| 玻璃背景 | bg-white/5 到 bg-white/12 | 面板背景 |
| 玻璃背景 Hover | bg-white/10 到 bg-white/16 | Hover 状态 |
| 边框 | border-white/15 | 默认边框 |
| 边框 Hover | border-white/30 | Hover 边框 |
| 主文字 | text-white | 标题 |
| 次要文字 | text-white/60 | 正文 |
| 弱化文字 | text-white/40 | 说明文字 |

### 唯一强调色（克制使用）
| Token | Hex | 用途 |
|-------|-----|-------|
| 香槟金 | #E4B863 | 主 CTA 填充（/15-/22 透明度）、关键数字、边框（/40） |
| 亮香槟 | #F3DCA8 | 香槟按钮上的文字、高亮词语 |

香槟按钮配方：
```
bg-[#E4B863]/15 border border-[#E4B863]/40 text-[#F3DCA8]
shadow-[0_4px_20px_rgba(228,184,99,0.15),inset_0_1px_0_rgba(243,220,168,0.35)]
hover:bg-[#E4B863]/22 hover:border-[#E4B863]/55
```

---

## 禁止使用的模式

| 模式 | 原因 |
|---------|--------|
| #667eea / #764ba2 / #f093fb 渐变 | 这正是本风格明确拒绝的通用 AI 紫粉配色 |
| 上色的玻璃面板（如 bg-purple-500/20） | 玻璃无色；颜色属于场景 |
| 玻璃透明度超过 15% | 会变成实心色块，破坏玻璃错觉 |
| 纯色平面背景 | 没有可供折射的东西 |
| 面板使用 bg-white, bg-black | 玻璃需要半透明 |
| backdrop-blur-sm, backdrop-blur | 模糊不足 |
| 省略 backdrop-saturate | 场景光源无法透过玻璃发亮 |
| 单层阴影 | 没有光的方向，看起来是平面半透明 |
| rounded-none, rounded-sm | 直角破坏玻璃感 |
| duration-100, duration-150 | 过快，失去流动感 |
| 多种强调色 | 只允许一种香槟金强调色 |

---

## 响应式规范

### 模糊值缩放
```
移动端: backdrop-blur-[30px]
桌面端 (md:): backdrop-blur-[40px] 到 backdrop-blur-[60px]
```

### 阴影缩放
```
移动端: shadow-[0_8px_24px_rgba(3,7,18,0.45),inset_0_1px_0_rgba(255,255,255,0.18)]
桌面端: shadow-[0_16px_40px_rgba(3,7,18,0.5),inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_0_rgba(2,6,16,0.35)]
```

### 内边距
```
卡片: p-6 md:p-8 lg:p-10
按钮: px-5 py-3 md:px-6 md:py-3.5
```

---

## 组件模板

### 玻璃卡片
```jsx
<div className="group relative p-6 md:p-8
  bg-white/8 backdrop-blur-[60px] backdrop-saturate-[180%]
  border border-white/15 rounded-3xl
  shadow-[0_16px_40px_rgba(3,7,18,0.5),inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_0_rgba(2,6,16,0.35)]
  hover:border-white/30
  hover:shadow-[0_24px_64px_rgba(3,7,18,0.6),inset_0_1px_0_rgba(255,255,255,0.32),inset_0_-1px_0_rgba(2,6,16,0.35)]
  hover:-translate-y-1
  transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]
  overflow-hidden">
  {/* Inner luminance */}
  <span className="absolute inset-0 bg-gradient-to-b from-white/12 to-transparent pointer-events-none" />
  {/* Content */}
  <div className="relative z-10">...</div>
</div>
```

---

## 自检清单

输出代码前请逐项确认：
- [ ] 背景是深墨夜景 + 柔和光源光斑（不是平面渐变，更不是紫粉渐变）
- [ ] 玻璃面板是 5%-12% 透明度的无色白玻璃
- [ ] 存在 backdrop-blur-[40px] 或更高的模糊值
- [ ] 存在 backdrop-saturate-[180%]
- [ ] 阴影有方向性（外层深度 + 顶边高光 + 底边暗缘）
- [ ] 叠加了颗粒噪点
- [ ] 香槟金 #E4B863 只出现在主要操作/高亮位置
- [ ] 边框使用 border-white/15
- [ ] 圆角是 rounded-2xl 或 rounded-3xl
- [ ] 过渡使用 spring easing cubic-bezier(0.16,1,0.3,1)
- [ ] 正文文字是 white/60 或更亮

## 必须遵循（Do）

- 背景使用深墨夜景底色（#0B1322 一类）+ 2-3 个大半径柔和光源光斑（radial-gradient light wells）
- 玻璃面板使用 bg-white/5 到 bg-white/12，配 backdrop-blur-[40px] 或 backdrop-blur-[60px]
- 添加饱和度增强 backdrop-saturate-[180%]
- 光有方向：inset 0 1px 0 白色高光（顶边受光）+ inset 0 -1px 0 深色暗缘（底边背光）+ 外层深阴影
- 叠加 2%-3% 噪点纹理（SVG feTurbulence）保留玻璃颗粒感
- 唯一强调色香槟金 #E4B863，只用于主 CTA、关键数字和高亮文字
- 边框使用 border-white/15，hover 时提升到 border-white/30
- 圆角使用 rounded-2xl 或 rounded-3xl
- 过渡使用 duration-500 + cubic-bezier(0.16,1,0.3,1) spring easing，hover 轻微上浮

## 绝对禁止（Don't）

- 禁止紫粉 AI 渐变背景（#667eea、#764ba2、#f093fb 一类的 indigo-purple-pink 组合）
- 禁止在纯色平面背景上使用（必须有光源或图片，玻璃才有东西可模糊）
- 禁止玻璃透明度超过 15%（会变成实心色块，失去玻璃感）
- 禁止使用低模糊值 backdrop-blur-sm 或 backdrop-blur
- 禁止省略 backdrop-saturate（饱和度增强让暗景光源透过玻璃发亮）
- 禁止给玻璃面板本身上色（玻璃无色，颜色属于背景）
- 禁止使用不透明背景 bg-white, bg-black
- 禁止使用快速过渡 duration-100, duration-150
- 禁止使用单层扁平阴影（必须外层深度 + 顶边高光 + 底边暗缘）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-white/15",
    "radius": "rounded-3xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_2px_8px_rgba(3,7,18,0.35),inset_0_1px_0_rgba(255,255,255,0.18)]",
    "md": "shadow-[0_8px_24px_rgba(3,7,18,0.45),inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_0_rgba(2,6,16,0.3)]",
    "lg": "shadow-[0_16px_48px_rgba(3,7,18,0.55),0_0_0_1px_rgba(255,255,255,0.08),inset_0_1px_0_rgba(255,255,255,0.25),inset_0_-1px_0_rgba(2,6,16,0.35)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_20px_60px_rgba(3,7,18,0.65),0_0_0_1px_rgba(255,255,255,0.12),inset_0_1px_0_rgba(255,255,255,0.32)]",
    "focus": "focus:shadow-[0_0_0_3px_rgba(228,184,99,0.18),0_8px_24px_rgba(3,7,18,0.45)]",
    "colored": {
      "inner": "shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),inset_0_-1px_1px_rgba(2,6,16,0.35)]",
      "glow": "shadow-[0_0_40px_rgba(124,156,196,0.15),0_0_80px_rgba(124,156,196,0.05)]",
      "blue": "shadow-[0_0_24px_rgba(124,156,196,0.3),inset_0_1px_0_rgba(124,156,196,0.2)]",
      "green": "shadow-[0_0_16px_rgba(228,184,99,0.3),inset_0_1px_0_rgba(228,184,99,0.2)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
    "active": "active:scale-[0.97]",
    "hoverOpacity": "hover:bg-white/15"
  },
  "typography": {
    "heading": "font-semibold text-white",
    "body": "text-white/80",
    "mono": "font-mono text-white/85",
    "sizes": {
      "hero": "text-4xl md:text-6xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-16 md:py-24",
    "container": "px-6 md:px-8",
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-4",
      "md": "gap-6",
      "lg": "gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white/8 backdrop-blur-[40px] backdrop-saturate-[180%]",
      "secondary": "bg-white/12 backdrop-blur-[60px] backdrop-saturate-[180%]",
      "accent": [
        "bg-[radial-gradient(640px_circle_at_85%_10%,rgba(124,156,196,0.25),transparent_60%),radial-gradient(560px_circle_at_10%_90%,rgba(51,81,122,0.3),transparent_60%)] bg-[#0B1322]",
        "bg-[radial-gradient(640px_circle_at_80%_15%,rgba(201,143,78,0.22),transparent_60%),radial-gradient(560px_circle_at_12%_88%,rgba(92,58,30,0.35),transparent_60%)] bg-[#120D0A]",
        "bg-[radial-gradient(640px_circle_at_85%_12%,rgba(127,182,158,0.2),transparent_60%),radial-gradient(560px_circle_at_10%_88%,rgba(31,77,58,0.35),transparent_60%)] bg-[#081210]"
      ]
    },
    "text": {
      "primary": "text-white",
      "secondary": "text-white/80",
      "muted": "text-white/50"
    },
    "button": {
      "primary": "bg-white/12 text-white backdrop-blur-[40px] backdrop-saturate-[180%]",
      "secondary": "bg-white/6 text-white/85 backdrop-blur-[30px] backdrop-saturate-[160%]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "rounded-sm",
      "rounded",
      "bg-white",
      "bg-black",
      "bg-gray-100",
      "bg-gray-900",
      "shadow-none",
      "backdrop-blur-sm",
      "backdrop-blur",
      "duration-100",
      "duration-150",
      "border-black",
      "border-gray-500",
      "from-indigo-600",
      "via-purple-600",
      "to-pink-500"
    ],
    "patterns": [
      "^rounded-none",
      "^rounded-sm$",
      "^rounded$",
      "^bg-(?!white\\/|gradient|\\[|transparent)",
      "^border-(?!(?:white\\/|\\[|(?:t|b|l|r|x|y)(?:$|-)))",
      "^backdrop-blur$",
      "^backdrop-blur-sm$",
      "^duration-(100|150)$"
    ],
    "reasons": {
      "rounded-none": "Glassmorphism requires large rounded corners (rounded-2xl or rounded-3xl)",
      "rounded-sm": "Glassmorphism requires large rounded corners (rounded-2xl or rounded-3xl)",
      "rounded": "Glassmorphism requires large rounded corners (rounded-2xl or rounded-3xl)",
      "bg-white": "Glassmorphism uses semi-transparent surfaces (bg-white/5 to bg-white/12)",
      "bg-black": "Glassmorphism requires semi-transparent surfaces, not opaque colors",
      "backdrop-blur-sm": "Glassmorphism requires high blur (backdrop-blur-[40px] or higher)",
      "backdrop-blur": "Glassmorphism requires high blur (backdrop-blur-[40px] or higher)",
      "duration-100": "Glassmorphism uses fluid animations (duration-500 with spring easing)",
      "duration-150": "Glassmorphism uses fluid animations (duration-500 with spring easing)",
      "border-black": "Glassmorphism uses luminous white borders (border-white/15 to border-white/35)",
      "from-indigo-600": "The purple-pink AI gradient is the exact cliche this style rejects; use deep night scenes with light wells",
      "via-purple-600": "The purple-pink AI gradient is the exact cliche this style rejects; use deep night scenes with light wells",
      "to-pink-500": "The purple-pink AI gradient is the exact cliche this style rejects; use deep night scenes with light wells"
    }
  },
  "required": {
    "button": [
      "backdrop-blur-2xl",
      "backdrop-saturate-150",
      "border",
      "border-white/40",
      "rounded-2xl",
      "text-white",
      "hover:bg-white/35",
      "hover:shadow-xl",
      "transition-all",
      "duration-300",
      "ease-out"
    ],
    "card": [
      "bg-white/20",
      "backdrop-blur-3xl",
      "backdrop-saturate-150",
      "border",
      "border-white/30",
      "rounded-3xl",
      "shadow-xl",
      "[background-image:linear-gradient(to_bottom,rgba(255,255,255,0.15),transparent)]"
    ],
    "input": [
      "bg-white/15",
      "backdrop-blur-2xl",
      "backdrop-saturate-150",
      "border",
      "border-white/30",
      "rounded-2xl",
      "text-white",
      "focus:outline-none",
      "focus:border-white/50",
      "focus:bg-white/25",
      "focus:shadow-[0_0_20px_rgba(255,255,255,0.15)]",
      "transition-all",
      "duration-300",
      "ease-out"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Nocturne Glassmorphism Global Styles */

:root {
  --glass-blur: 40px;
  --glass-blur-heavy: 60px;
  --glass-saturate: 180%;
  --glass-bg: rgba(255, 255, 255, 0.08);
  --glass-bg-hover: rgba(255, 255, 255, 0.14);
  --glass-border: rgba(255, 255, 255, 0.15);
  --glass-border-hover: rgba(255, 255, 255, 0.3);
  --glass-shadow: 0 16px 40px rgba(3, 7, 18, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.22), inset 0 -1px 0 rgba(2, 6, 16, 0.35);
  --glass-shadow-hover: 0 24px 64px rgba(3, 7, 18, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.32), inset 0 -1px 0 rgba(2, 6, 16, 0.35);
  --glass-spring: cubic-bezier(0.16, 1, 0.3, 1);
  --night-deep: #060A13;
  --night: #0B1322;
  --night-steel: #16233A;
  --moon-steel: #33517A;
  --moonlight: #7C9CC4;
  --champagne: #E4B863;
}

.glass {
  background: var(--glass-bg);
  backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
  -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(var(--glass-saturate));
  border: 1px solid var(--glass-border);
  box-shadow: var(--glass-shadow);
}

.glass::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0.12), transparent 50%);
  border-radius: inherit;
  pointer-events: none;
}

.glass-container {
  position: relative;
  background:
    radial-gradient(640px circle at 85% 12%, rgba(124, 156, 196, 0.22), transparent 60%),
    radial-gradient(560px circle at 8% 85%, rgba(51, 81, 122, 0.3), transparent 60%),
    radial-gradient(420px circle at 30% 40%, rgba(228, 184, 99, 0.08), transparent 55%),
    linear-gradient(165deg, var(--night-deep) 0%, var(--night) 55%, var(--night-steel) 100%);
  min-height: 100vh;
}

/* 2.5% film grain removes the plastic feel */
.glass-grain::after {
  content: "";
  position: fixed;
  inset: 0;
  opacity: 0.025;
  pointer-events: none;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

@keyframes glassmorphism-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes glassmorphism-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.glassmorphism-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.glassmorphism-animate-in {
  animation: glassmorphism-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 96,
  "contrast": {
    "score": 100,
    "ratio": 18.97,
    "meetsAA": true,
    "meetsAAA": true,
    "pairs": [
      {
        "fg": "#ffffff",
        "bg": "#0B1322",
        "ratio": 18.58,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 1"
      },
      {
        "fg": "#ffffff",
        "bg": "#120D0A",
        "ratio": 19.31,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 2"
      },
      {
        "fg": "#ffffff",
        "bg": "#081210",
        "ratio": 19.02,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 85,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-semibold text-white",
    "lineHeight": "not-evaluated"
  },
  "grade": "A"
}
```
