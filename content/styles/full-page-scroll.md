# Full Page Scroll（全屏滚动布局）

- **Slug**: `full-page-scroll`
- **类型**: layout · **分类**: expressive
- **关键词**: 全屏、滚动、沉浸式、场景、品牌、故事
- **在线 Demo**: https://www.stylekit.top/zh/styles/full-page-scroll

## 定位与设计哲学

每一屏占满整个视口的沉浸式滚动体验，通过滚动切换完整场景，适合品牌故事、产品介绍、作品集展示。

> Immersive scrolling experience where each screen fills the entire viewport, switching complete scenes on scroll. Ideal for brand stories, product introductions, and portfolio showcases.

Full Page Scroll（全屏滚动布局）是一种将每个内容区块扩展到整个视口的布局方式，创造电影般的叙事体验。

核心理念：
- 沉浸体验：每一屏都是完整的视觉场景
- 叙事节奏：滚动即翻页，控制信息节奏
- 焦点集中：一次只展示一个核心信息
- 记忆深刻：场景化展示更易被记住

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一位专精于 Full Page Scroll（整屏滚动）风格的前端开发专家。生成的所有代码都必须严格遵循以下约束：

## 绝对禁止

- 禁止内容超出单屏视口（需要滚动才能看完）
- 禁止没有滚动提示（用户可能不知道往下滚）
- 禁止动画过于复杂导致性能问题
- 禁止锁定滚动时间过长
- 禁止忽略移动端体验
- 禁止所有内容元素使用相同的 transition delay（必须错落才能产生景深感）

## 必须遵守

- 每个 section 设置 min-h-screen 或 h-screen
- 使用 scroll-snap 实现平滑吸附 scroll-snap-type: y mandatory
- 每屏内容垂直水平居中 flex items-center justify-center
- 添加滚动指示器和页面导航点
- 使用 CSS scroll-behavior: smooth
- 考虑添加进入/离开动画
- 提供跳过或快速导航选项
- section 使用 group 类，内容元素用 group-hover 实现视差效果
- 导航点 hover 时从圆形扩展为胶囊形（hover:h-6）暗示可交互层级
- 背景径向渐变在 group-hover 时 scale-110（呼吸感背景）
- 内容层使用不同 delay（delay-0 / delay-75 / delay-150）制造错落视差

## 必须遵循

- 容器：h-screen overflow-y-auto scroll-snap-type: y mandatory
- 分区：min-h-screen snap-start group（必须使用 group 类以实现 hover 视差）
- 内容：使用 flex items-center justify-center 居中
- 导航：右侧固定的胶囊状圆点（hover:h-6 展开）
- 滚动指示器：位于第一个分区底部
- 平滑滚动：scroll-behavior: smooth

## 分区结构

每个分区：
- min-h-screen（完整视口高度）
- snap-start（吸附到分区起始位置）
- group（group-hover 视差效果所必需）
- overflow-hidden（呼吸式背景所必需）
- 内容双向居中
- 各分区使用不同的背景色/渐变
- 数字编号指示（01、02 等）

## 动效与交互规则

- 错落视差：group 分区内的各内容层必须使用不同的过渡延迟，以此营造深度感。眉标/标签使用 delay-0（最快、最前），标题使用 delay-75（中间层），正文使用 delay-150（最慢、最深）。全部搭配 group-hover:-translate-y-N 与 transition-transform duration-700 ease-out。这营造出分区被 hover/聚焦时，各元素仿佛处于不同 Z 轴平面、正朝观众飞来的错觉。
- 呼吸式背景：每个分区都包含一个绝对定位的背景 div（radial-gradient 或其他氛围效果），配合 group-hover:scale-110 transition-transform duration-1000 ease-out。缩放速度缓慢（1000ms）且幅度细微——营造出"房间在呼吸"或"传送门开启"般的观感，同时不会显得突兀。
- 胶囊状导航圆点：侧边导航点默认是圆形（w-3 h-3 rounded-full）。hover 时：hover:h-6（圆点垂直拉伸为胶囊/药丸形状）。当前激活分区对应的圆点始终保持拉长状态（h-10 rounded-full）。这些圆点无需文字标签即可表达分区层级与可交互性。
- 标题缩放：主标题除位移外还使用 group-hover:scale-105——营造出细微的放大效果，强化"内容正在靠近"的电影感视差。
- 滚动指示器：animate-bounce，定位为 absolute bottom-8 left-1/2 -translate-x-1/2。始终出现在第一个分区。
- 缓动：内容视差使用 duration-700 ease-out；背景呼吸效果使用 duration-1000 ease-out；导航圆点使用 duration-300。

## 导航

侧边圆点：
- 固定于右侧，垂直居中
- 激活态：w-3 h-10 rounded-full bg-white（拉长的胶囊形）
- 未激活态：w-3 h-3 rounded-full bg-white/30 hover:bg-white/80 hover:h-6（hover 时展开为胶囊形）
- transition-all duration-300，实现形状的平滑变形

## 自检清单

生成代码后，请逐项确认：
1. 所有分区都有 group 类
2. 分区内的内容元素使用不同的延迟值（delay-0、delay-75、delay-150）
3. 每个分区都有呼吸式背景 div（group-hover:scale-110）
4. 导航圆点使用 hover:h-6 变形为胶囊状
5. 激活态导航圆点始终为 h-10（拉长胶囊形）
6. 所有分区的高度都精确等于视口高度（min-h-screen）
7. 容器已启用滚动吸附（scroll-snap-type y mandatory）

## 必须遵循（Do）

- 每个 section 设置 min-h-screen 或 h-screen
- 使用 scroll-snap 实现平滑吸附 scroll-snap-type: y mandatory
- 每屏内容垂直水平居中 flex items-center justify-center
- 添加滚动指示器和页面导航点
- 使用 CSS scroll-behavior: smooth
- 考虑添加进入/离开动画
- 提供跳过或快速导航选项
- section 使用 group 类，内容元素用 group-hover 实现视差效果
- 导航点 hover 时从圆形扩展为胶囊形（hover:h-6）暗示可交互层级
- 背景径向渐变在 group-hover 时 scale-110（呼吸感背景）
- 内容层使用不同 delay（delay-0 / delay-75 / delay-150）制造错落视差

## 绝对禁止（Don't）

- 禁止内容超出单屏视口（需要滚动才能看完）
- 禁止没有滚动提示（用户可能不知道往下滚）
- 禁止动画过于复杂导致性能问题
- 禁止锁定滚动时间过长
- 禁止忽略移动端体验
- 禁止所有内容元素使用相同的 transition delay（必须错落才能产生景深感）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-0",
    "color": "border-white/20",
    "radius": "rounded-full",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-none",
    "lg": "shadow-none",
    "none": "shadow-none",
    "hover": "shadow-none",
    "focus": "shadow-none",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-300",
    "active": "active:scale-95",
    "hoverOpacity": "hover:opacity-90"
  },
  "typography": {
    "heading": "font-bold tracking-tight",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-5xl md:text-7xl lg:text-8xl",
      "h1": "text-4xl md:text-6xl",
      "h2": "text-3xl md:text-5xl lg:text-7xl",
      "h3": "text-2xl md:text-3xl",
      "body": "text-lg md:text-xl lg:text-2xl",
      "small": "text-sm md:text-base"
    }
  },
  "spacing": {
    "section": "py-0",
    "container": "px-6 md:px-8 lg:px-12",
    "card": "p-8 md:p-12",
    "gap": {
      "sm": "gap-2 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-black",
      "secondary": "bg-zinc-900",
      "accent": [
        "bg-gradient-to-br from-indigo-600 to-purple-700",
        "bg-gradient-to-br from-cyan-600 to-blue-600",
        "bg-gradient-to-br from-purple-600 to-pink-600",
        "bg-gradient-to-br from-emerald-600 to-teal-600"
      ]
    },
    "text": {
      "primary": "text-white",
      "secondary": "text-white/80",
      "muted": "text-white/50"
    },
    "button": {
      "primary": "bg-white text-black",
      "secondary": "bg-transparent text-white border-2 border-white"
    }
  },
  "forbidden": {
    "classes": [
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "border-gray-200",
      "border-gray-300",
      "text-zinc-900"
    ],
    "patterns": [
      "^shadow-(?!none)",
      "^border-gray-"
    ],
    "reasons": {
      "shadow-lg": "Full Page Scroll uses bold color backgrounds instead of shadows for depth",
      "border-gray-200": "Full Page Scroll uses white/transparent borders for dark backgrounds",
      "text-black": "Full Page Scroll uses white text on dark/gradient backgrounds"
    }
  },
  "required": {
    "button": [
      "font-semibold",
      "transition-colors"
    ],
    "card": [
      "min-h-screen",
      "snap-start",
      "flex",
      "items-center",
      "justify-center"
    ],
    "input": [
      "bg-transparent",
      "border-b",
      "border-white/30",
      "text-white",
      "focus:outline-none",
      "focus:border-white",
      "transition-colors"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Full Page Scroll Global Styles */

/* Main container with snap scroll */
.fullpage-container {
  height: 100vh;
  overflow-y: auto;
  scroll-snap-type: y mandatory;
  scroll-behavior: smooth;
}

/* Each section */
.fullpage-section {
  min-height: 100vh;
  scroll-snap-align: start;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Scroll indicator animation */
@keyframes bounce {
  0%, 100% {
    transform: translateY(0) translateX(-50%);
  }
  50% {
    transform: translateY(10px) translateX(-50%);
  }
}

.scroll-indicator {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  animation: bounce 2s infinite;
}

/* Navigation dots */
.fullpage-nav {
  position: fixed;
  right: 2rem;
  top: 50%;
  transform: translateY(-50%);
  z-index: 50;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.fullpage-nav-dot {
  width: 0.75rem;
  height: 0.75rem;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.3);
  transition: background 0.3s, transform 0.3s;
}

.fullpage-nav-dot:hover,
.fullpage-nav-dot.active {
  background: rgba(255, 255, 255, 1);
  transform: scale(1.2);
}

/* Section entrance animations */
.fullpage-section [data-animate] {
  opacity: 0;
  transform: translateY(30px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

.fullpage-section.in-view [data-animate] {
  opacity: 1;
  transform: translateY(0);
}

/* Stagger children animations */
.fullpage-section.in-view [data-animate]:nth-child(1) { transition-delay: 0.1s; }
.fullpage-section.in-view [data-animate]:nth-child(2) { transition-delay: 0.2s; }
.fullpage-section.in-view [data-animate]:nth-child(3) { transition-delay: 0.3s; }
.fullpage-section.in-view [data-animate]:nth-child(4) { transition-delay: 0.4s; }
/* Full Page Scroll Design Tokens */
:root {
  --full-page-scroll-primary: #000000;
  --full-page-scroll-secondary: #ffffff;
  --full-page-scroll-accent: #6366f1;
  --full-page-scroll-glow: rgba(0, 0, 0, 0.3);
}

.full-page-scroll-card {
  position: relative;
  overflow: hidden;
}

.full-page-scroll-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.05), transparent);
  pointer-events: none;
}

.full-page-scroll-card:hover::before {
  opacity: 1;
}

.full-page-scroll-gradient {
  background: linear-gradient(135deg, #000000, #6366f1);
}

.full-page-scroll-gradient-text {
  background: linear-gradient(135deg, #000000, #6366f1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.full-page-scroll-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(0, 0, 0, 0.08);
}

.full-page-scroll-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.full-page-scroll-animate-in {
  animation: full-page-scroll-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 95,
  "contrast": {
    "score": 100,
    "ratio": 19.91,
    "meetsAA": true,
    "meetsAAA": true,
    "pairs": [
      {
        "fg": "#ffffff",
        "bg": "#000000",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#18181b",
        "ratio": 17.72,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#000000",
        "bg": "#ffffff",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      }
    ]
  },
  "readability": {
    "score": 83,
    "fontSize": "text-lg md:text-xl lg:text-2xl",
    "fontWeight": "font-bold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "A"
}
```
