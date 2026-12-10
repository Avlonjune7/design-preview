# Parallax Sections（视差滚动）

- **Slug**: `parallax-sections`
- **类型**: layout · **分类**: modern
- **关键词**: 视差、滚动、深度、层次、沉浸、固定背景、全屏
- **在线 Demo**: https://www.stylekit.top/zh/styles/parallax-sections

## 定位与设计哲学

通过固定背景和滚动内容创造深度视差效果的沉浸式布局，每个全屏区块都有独立的背景层，适合品牌故事、产品展示和沉浸式体验页面。

> An immersive layout creating depth parallax effects through fixed backgrounds and scrolling content, with each full-screen section having its own background layer. Ideal for brand stories, product showcases, and immersive experience pages.

Parallax Sections 通过背景与前景的差速滚动创造深度感，让用户在滚动中体验层次分明的视觉旅程。

核心理念：
- 深度层次：背景固定，内容滚动，创造三维空间感
- 沉浸体验：每个区块独立成景，像翻阅画册
- 节奏控制：通过全屏区块控制用户的浏览节奏
- 视觉焦点：每个区块突出一个主要信息点

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是 Parallax Sections 布局专家。生成代码必须遵守：

## 绝对禁止

- 禁止背景图片和内容对比度不足
- 禁止区块高度不一致破坏节奏
- 禁止过多视差层级造成性能问题
- 禁止忽略移动端的视差降级处理
- 禁止内容过于密集破坏焦点
- 禁止卡片 hover 大幅上下跳动（背景已有位移，前景应克制）
- 禁止短促急促动画（会破坏沉浸叙事）

## 必须遵守

- 使用 bg-fixed 创造固定背景视差效果
- 每个区块使用 min-h-screen 全屏高度
- 内容区使用半透明背景 bg-white/90 增强可读性
- 使用 sticky top-0 创造粘性滚动效果
- 背景图片使用 bg-cover bg-center 保证比例
- 过渡区块使用渐变或模糊效果
- 交互优先通过透明度和 blur 变化表达景深，避免大位移动画引发眩晕
- 卡片可加入缓慢扫光层（Glass Glare）增强镜头反光感
- 统一使用较长缓动 duration-500/700 营造电影式叙事节奏

## 布局规则
- 每个区块使用 min-h-screen 全屏高度
- 背景使用 bg-fixed bg-cover bg-center
- 内容使用半透明背景（场景可选 bg-white/90 或 bg-black/40）并配合 backdrop-blur
- 导航使用 fixed + backdrop-blur-lg

## Animation & Interaction Rules
- Decoupled Depth: 前景卡片避免大幅 Y 轴浮动，优先用透明度与 blur 强化景深反馈。
- Glass Glare: 可使用渐变扫光层在 hover 时缓慢浮现，模拟镜头反光。
- Cinematic Slowness: 交互节奏使用 duration-500 到 700，保持叙事连贯和沉浸感。
- Immersive Focus: active 反馈优先背景明暗变化，避免明显缩放破坏排版稳定。

## Layout & Spacing
- Section padding: py-16 md:py-24
- Card padding: p-6 md:p-8
- Gap between cards: gap-6 md:gap-8
- Max content width: max-w-6xl mx-auto

## Responsive Design
- Mobile-first approach with Tailwind breakpoints
- Stack elements vertically on mobile (flex-col), row on desktop (md:flex-row)
- Reduce font sizes on mobile: text-3xl md:text-5xl for headings
- Touch-friendly targets: min 44px for interactive elements

## Self-Check Verification
After generating code, verify:
1. All interactive elements have hover/focus/active states
2. Color contrast meets WCAG 2.1 AA (4.5:1 for text)
3. Layout is responsive across breakpoints
4. Typography hierarchy is clear (h1 > h2 > h3 > body)
5. Spacing is consistent using the defined scale
6. All animations respect prefers-reduced-motion

## 必须遵循（Do）

- 使用 bg-fixed 创造固定背景视差效果
- 每个区块使用 min-h-screen 全屏高度
- 内容区使用半透明背景 bg-white/90 增强可读性
- 使用 sticky top-0 创造粘性滚动效果
- 背景图片使用 bg-cover bg-center 保证比例
- 过渡区块使用渐变或模糊效果
- 交互优先通过透明度和 blur 变化表达景深，避免大位移动画引发眩晕
- 卡片可加入缓慢扫光层（Glass Glare）增强镜头反光感
- 统一使用较长缓动 duration-500/700 营造电影式叙事节奏

## 绝对禁止（Don't）

- 禁止背景图片和内容对比度不足
- 禁止区块高度不一致破坏节奏
- 禁止过多视差层级造成性能问题
- 禁止忽略移动端的视差降级处理
- 禁止内容过于密集破坏焦点
- 禁止卡片 hover 大幅上下跳动（背景已有位移，前景应克制）
- 禁止短促急促动画（会破坏沉浸叙事）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-white/20",
    "radius": "rounded-2xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-lg",
    "md": "shadow-xl",
    "lg": "shadow-2xl",
    "none": "shadow-none",
    "hover": "hover:shadow-2xl",
    "focus": "focus:shadow-xl",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-300",
    "active": "active:scale-95",
    "hoverOpacity": "hover:opacity-100"
  },
  "typography": {
    "heading": "font-bold tracking-tight",
    "body": "font-sans leading-relaxed",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-6xl md:text-8xl",
      "h1": "text-5xl md:text-7xl",
      "h2": "text-4xl md:text-5xl",
      "h3": "text-2xl md:text-3xl",
      "body": "text-lg md:text-xl",
      "small": "text-sm"
    }
  },
  "spacing": {
    "section": "py-0",
    "container": "px-6 md:px-12",
    "card": "p-8 md:p-12",
    "gap": {
      "sm": "gap-4",
      "md": "gap-8",
      "lg": "gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#1e3a5f]",
      "secondary": "bg-white/90",
      "accent": [
        "bg-[#3b82f6]",
        "bg-[#93c5fd]",
        "bg-[#0ea5e9]"
      ]
    },
    "text": {
      "primary": "text-white",
      "secondary": "text-[#1e3a5f]",
      "muted": "text-white/60"
    },
    "button": {
      "primary": "bg-white/20 backdrop-blur-md text-white border border-white/30",
      "secondary": "bg-[#1e3a5f] text-white",
      "danger": "bg-red-500/80 backdrop-blur-md text-white"
    }
  },
  "forbidden": {
    "classes": [
      "bg-scroll",
      "rounded-none",
      "shadow-none"
    ],
    "patterns": [
      "^bg-scroll"
    ],
    "reasons": {
      "bg-scroll": "Parallax Sections requires fixed backgrounds for depth effect"
    }
  },
  "required": {
    "button": [
      "backdrop-blur-md",
      "rounded-full"
    ],
    "card": [
      "backdrop-blur-sm",
      "rounded-2xl"
    ],
    "input": [
      "backdrop-blur-md",
      "rounded-full"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Parallax Sections 全局样式 */
.parallax-sections {
  --ps-primary: #1e3a5f;
  --ps-light: #93c5fd;
  --ps-accent: #3b82f6;
}

.parallax-section {
  background-attachment: fixed;
  background-size: cover;
  background-position: center;
}
@keyframes parallax-sections-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes parallax-sections-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.parallax-sections-card {
  position: relative;
  overflow: hidden;
}

.parallax-sections-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(30, 58, 95, 0.05), transparent);
  pointer-events: none;
}

.parallax-sections-card:hover::before {
  opacity: 1;
}

.parallax-sections-gradient {
  background: linear-gradient(135deg, #1e3a5f, #3b82f6);
}

.parallax-sections-gradient-text {
  background: linear-gradient(135deg, #1e3a5f, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.parallax-sections-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(30, 58, 95, 0.08);
}

.parallax-sections-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.parallax-sections-animate-in {
  animation: parallax-sections-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 44,
  "contrast": {
    "score": 27,
    "ratio": 4.3,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#ffffff",
        "bg": "#1e3a5f",
        "ratio": 11.5,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#1e3a5f",
        "bg": "#1e3a5f",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#3b82f6",
        "ratio": 3.68,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#1e3a5f",
        "bg": "#3b82f6",
        "ratio": 3.13,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#ffffff",
        "bg": "#93c5fd",
        "ratio": 1.8,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#1e3a5f",
        "bg": "#93c5fd",
        "ratio": 6.38,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#ffffff",
        "bg": "#0ea5e9",
        "ratio": 2.77,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#1e3a5f",
        "bg": "#0ea5e9",
        "ratio": 4.15,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 83,
    "fontSize": "text-lg md:text-xl",
    "fontWeight": "font-bold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
