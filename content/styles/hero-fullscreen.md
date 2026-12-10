# Fullscreen Hero（全屏英雄区布局）

- **Slug**: `hero-fullscreen`
- **类型**: layout · **分类**: expressive
- **关键词**: 全屏、英雄区、大图、视频、品牌、震撼
- **在线 Demo**: https://www.stylekit.top/zh/styles/hero-fullscreen

## 定位与设计哲学

以全屏大图或视频为背景的英雄区布局，通过震撼的视觉效果抓住注意力，适合品牌展示、产品发布、活动宣传。

> A hero section layout with fullscreen images or video backgrounds that captures attention through stunning visuals, ideal for brand showcases, product launches, and event promotions.

Fullscreen Hero（全屏英雄区布局）是一种以视觉冲击力为核心的布局方式，用全屏图片或视频创造沉浸式第一印象。

核心理念：
- 第一印象：用震撼视觉立即抓住访客
- 品牌表达：通过图像传达品牌调性
- 聚焦核心：突出最重要的信息和行动
- 情感连接：通过视觉建立情感共鸣

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一位专精于 Fullscreen Hero（全屏英雄区布局）的前端开发专家。生成的所有代码都必须严格遵守以下约束。

## 绝对禁止

- 禁止文字直接放在复杂背景上无遮罩
- 禁止使用低质量或拉伸的图片
- 禁止忽略移动端的适配
- 禁止内容占据全部空间无留白
- 禁止视频有声音自动播放
- 禁止按钮缺少 active:scale-[0.98]（全屏背景下按钮无触觉确认感极差）
- 禁止卡片无 group 类（图标 group-hover:scale-110 微交互依赖 group）

## 必须遵守

- 使用 h-screen 或 min-h-screen 确保全屏
- 图片使用 object-cover 保持比例填充
- 添加渐变或半透明遮罩保证文字可读
- 内容绝对定位或 flex 居中
- 提供滚动提示引导用户往下看
- 视频背景静音自动播放
- 提供降级方案（图片替代视频）
- 主 CTA 按钮 hover:-translate-y-1 + hover:shadow-[0_8px_28px_rgba(0,0,0,0.5)]（重力浮起感）
- 特性卡片使用 group 类 + hover:-translate-y-2 + hover:shadow-[0_16px_40px_rgba(0,0,0,0.5)]
- 图标容器 group-hover:scale-110 微交互
- 所有按钮 active:scale-[0.98] active:translate-y-0 + focus:ring-2 focus:ring-white/80 focus:ring-offset-2

## 结构

层级（从下到上）：
1. 背景图片/视频（absolute 定位，全屏覆盖）
2. 遮罩（渐变或纯色）
3. 内容（relative z-10，居中）
4. 导航（absolute 顶部）
5. 滚动提示（absolute 底部）

## 背景方案

图片：
- object-fit: cover
- 全视口覆盖
- 高质量、与内容相关的图像

视频：
- 静音、自动播放、循环
- 提供降级海报图
- 移动端可选择暂停

遮罩类型：
- 纯色：bg-black/50
- 渐变：from-black/80 via-transparent to-black/30
- 品牌色：bg-brand/70 mix-blend-multiply

## 内容

- 徽标/标签（可选）
- 主标题（大号、加粗）
- 副标题（中号）
- CTA 按钮（醒目）
- 限宽容器（推荐 4xl）

## 响应式

移动端：
- 更小的字号
- CTA 按钮纵向堆叠
- 更简化的背景（可隐藏视频）

桌面端：
- 完整的视觉冲击力
- 按钮并排显示
- 启用全部动效

## 动效与交互规则

### 重力聚焦（CTA 按钮）
- 静止态：shadow-[0_4px_14px_rgba(0,0,0,0.3)]
- Hover：hover:-translate-y-1 hover:shadow-[0_8px_28px_rgba(0,0,0,0.5)]——重力上浮并伴随阴影爆发
- Active：active:scale-[0.98] active:translate-y-0 active:shadow-[0_2px_8px_rgba(0,0,0,0.3)]——触觉按压感
- Focus：focus:ring-2 focus:ring-white/80 focus:ring-offset-2 focus:ring-offset-black/50

### 浮空玻璃（特性卡片）
- 卡片容器必须使用 group 类
- Hover：hover:-translate-y-2 hover:shadow-[0_16px_40px_rgba(0,0,0,0.5)]——大幅上浮
- 图标容器：group-hover:scale-110 transition-transform duration-300 ease-out

### Hover 时的文字显现
- h3：group-hover:text-white/95 transition-colors duration-200
- p：group-hover:text-white/85 transition-colors duration-200

### 触觉确认
- 所有按钮：active:scale-[0.98]——在深色遮罩背景下，这是让用户感知到响应的必需项
- 时长：所有交互元素统一使用 200ms ease-out

## 自检清单

生成代码后请核实：
1. 英雄区是否占满整个视口高度
2. 文字在背景上是否可读
3. 遮罩是否提供了足够的对比度
4. 滚动提示是否可见
5. 移动端布局是否正常

## 必须遵循（Do）

- 使用 h-screen 或 min-h-screen 确保全屏
- 图片使用 object-cover 保持比例填充
- 添加渐变或半透明遮罩保证文字可读
- 内容绝对定位或 flex 居中
- 提供滚动提示引导用户往下看
- 视频背景静音自动播放
- 提供降级方案（图片替代视频）
- 主 CTA 按钮 hover:-translate-y-1 + hover:shadow-[0_8px_28px_rgba(0,0,0,0.5)]（重力浮起感）
- 特性卡片使用 group 类 + hover:-translate-y-2 + hover:shadow-[0_16px_40px_rgba(0,0,0,0.5)]
- 图标容器 group-hover:scale-110 微交互
- 所有按钮 active:scale-[0.98] active:translate-y-0 + focus:ring-2 focus:ring-white/80 focus:ring-offset-2

## 绝对禁止（Don't）

- 禁止文字直接放在复杂背景上无遮罩
- 禁止使用低质量或拉伸的图片
- 禁止忽略移动端的适配
- 禁止内容占据全部空间无留白
- 禁止视频有声音自动播放
- 禁止按钮缺少 active:scale-[0.98]（全屏背景下按钮无触觉确认感极差）
- 禁止卡片无 group 类（图标 group-hover:scale-110 微交互依赖 group）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-white",
    "radius": "rounded-full",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-none",
    "lg": "shadow-none",
    "none": "shadow-none",
    "hover": "shadow-none",
    "focus": "focus:ring-2 focus:ring-white/50",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-300",
    "active": "active:scale-95",
    "hoverOpacity": "hover:opacity-90"
  },
  "typography": {
    "heading": "font-bold leading-tight",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-5xl md:text-7xl lg:text-8xl",
      "h1": "text-4xl md:text-6xl",
      "h2": "text-3xl md:text-5xl",
      "h3": "text-2xl md:text-3xl",
      "body": "text-lg md:text-xl lg:text-2xl",
      "small": "text-sm md:text-base"
    }
  },
  "spacing": {
    "section": "py-0",
    "container": "px-4 md:px-6 lg:px-8",
    "card": "p-8 md:p-10",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-black",
      "secondary": "bg-black/50",
      "accent": [
        "bg-[#ff6b6b]",
        "bg-[#4ecdc4]",
        "bg-[#ffe66d]",
        "bg-[#6c5ce7]"
      ]
    },
    "text": {
      "primary": "text-white",
      "secondary": "text-white/80",
      "muted": "text-white/60"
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
      "bg-zinc-50",
      "bg-gray-50",
      "text-zinc-900",
      "text-gray-900",
      "border-gray-200",
      "border-zinc-200"
    ],
    "patterns": [
      "^shadow-(?:sm|md|lg|xl|2xl)$",
      "^bg-(?:zinc|gray)-(?:50|100)",
      "^border-(?:zinc|gray)-"
    ],
    "reasons": {
      "shadow-lg": "Hero Fullscreen uses overlays and contrast instead of shadows",
      "bg-white": "Hero Fullscreen uses dark backgrounds with image/video overlays",
      "text-black": "Hero Fullscreen uses white text on dark overlaid backgrounds"
    }
  },
  "required": {
    "button": [
      "font-semibold",
      "rounded-full",
      "transition-all"
    ],
    "card": [
      "bg-white/10",
      "backdrop-blur-sm",
      "rounded-2xl",
      "border",
      "border-white/20"
    ],
    "input": [
      "bg-white/10",
      "backdrop-blur-sm",
      "border",
      "border-white/30",
      "rounded-full",
      "text-white",
      "focus:outline-none",
      "focus:ring-2",
      "focus:ring-white/50"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Fullscreen Hero Global Styles */

/* Base hero container */
.hero-fullscreen {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

/* Background image/video */
.hero-bg {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Video background */
.hero-video {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Overlay variations */
.hero-overlay {
  position: absolute;
  inset: 0;
}

.hero-overlay-dark {
  background: rgba(0, 0, 0, 0.5);
}

.hero-overlay-gradient {
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.3) 0%,
    transparent 50%,
    rgba(0, 0, 0, 0.7) 100%
  );
}

.hero-overlay-color {
  background: rgba(99, 102, 241, 0.7);
  mix-blend-mode: multiply;
}

/* Content container */
.hero-content {
  position: relative;
  z-index: 10;
  text-align: center;
  padding: 1rem;
  max-width: 64rem;
}

/* Scroll indicator animation */
@keyframes hero-bounce {
  0%, 100% {
    transform: translateY(0) translateX(-50%);
  }
  50% {
    transform: translateY(10px) translateX(-50%);
  }
}

.hero-scroll-indicator {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  animation: hero-bounce 2s infinite;
}

/* Parallax effect */
.hero-parallax {
  transform: translateZ(0);
  will-change: transform;
}

/* Ken Burns effect for images */
@keyframes kenburns {
  0% {
    transform: scale(1);
  }
  100% {
    transform: scale(1.1);
  }
}

.hero-kenburns .hero-bg {
  animation: kenburns 20s ease-out forwards;
}

.hero-fullscreen-filter { filter: brightness(1.05) contrast(1.02); }

.hero-fullscreen-focus { outline: 2px solid var(--hero-fullscreen-primary, currentColor); outline-offset: 2px; }

/* Additional techniques */
:root { --hero-fullscreen-radius: 0.75rem; --hero-fullscreen-transition: 0.3s ease; }

.hero-fullscreen-divider::after { content: ""; display: block; width: 3rem; height: 2px; margin-top: 0.5rem; background: var(--hero-fullscreen-primary, currentColor); }

.hero-fullscreen-slant { clip-path: polygon(0 0, 100% 0, 100% calc(100% - 3rem), 0 100%); }

.hero-fullscreen-glass { backdrop-filter: blur(8px) saturate(150%); -webkit-backdrop-filter: blur(8px) saturate(150%); }
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 62,
  "contrast": {
    "score": 53,
    "ratio": 8.8,
    "meetsAA": false,
    "meetsAAA": false,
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
        "fg": "#000000",
        "bg": "#ffffff",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#ffffff",
        "bg": "#ff6b6b",
        "ratio": 2.78,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#ffffff",
        "bg": "#4ecdc4",
        "ratio": 1.93,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#ffffff",
        "bg": "#ffe66d",
        "ratio": 1.25,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#ffffff",
        "bg": "#6c5ce7",
        "ratio": 4.86,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 83,
    "fontSize": "text-lg md:text-xl lg:text-2xl",
    "fontWeight": "font-bold leading-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
