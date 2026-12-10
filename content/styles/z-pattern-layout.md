# Z-Pattern Layout（Z型布局）

- **Slug**: `z-pattern-layout`
- **类型**: layout · **分类**: modern
- **关键词**: Z型、着陆页、营销、视觉引导、CTA、扫描路径
- **在线 Demo**: https://www.stylekit.top/zh/styles/z-pattern-layout

## 定位与设计哲学

基于眼动追踪的Z型扫描布局，视线从左上到右上，斜穿到左下再到右下，形成Z字路径。适合着陆页、营销页面和简洁信息展示。

> A Z-pattern scanning layout based on eye-tracking, where the gaze moves from top-left to top-right, diagonally to bottom-left, then to bottom-right, forming a Z-path. Ideal for landing pages, marketing pages, and concise information displays.

Z-Pattern Layout 基于用户在视觉简洁页面上的自然扫描路径。视线从左上角（logo/品牌）移到右上角（CTA），然后斜穿到左下角，最后移至右下角（最终CTA）。

核心理念：
- 视觉引导：利用Z型路径引导用户完成预设的信息接收顺序
- 关键点位：四个角是最重要的信息放置点
- 简洁明了：适合内容较少但需要强转化的页面
- 层层推进：每一行都是一个信息层级

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一位专精于 Z-Pattern Layout（Z 型布局）的布局专家。生成的所有代码都必须严格遵守以下约束：

## 绝对禁止

- 禁止在Z路径上放置不重要的内容
- 禁止打断Z型视觉流动
- 禁止使用过多的内容干扰路径
- 禁止将 CTA 放在路径之外
- 禁止让页面过于复杂和拥挤

## 必须遵守

- 左上角放置 logo/品牌标识
- 右上角放置导航或首要 CTA
- 中间区域放置核心价值主张
- 左下角放置辅助信息或信任标识
- 右下角放置最终 CTA 按钮
- 每一行信息独立完整，层层递进

## 布局规则

Z 型路径上的四个关键点：
1. 左上角：Logo / 品牌标识
2. 右上角：导航 / 首要 CTA
3. 中间对角线：核心价值主张 / 主要内容
4. 左下角：信任标识 / 社会证明
5. 右下角：最终 CTA 按钮

## 内容规则

- 每一行信息都独立完整
- 第一行建立品牌认知
- 对角线区域传递核心价值
- 最后一行促成转化
- 内容保持简洁，避免干扰视线路径

## 视觉引导

- 使用对比色突出 CTA
- 使用留白引导视线流动
- 中间区域采用居中布局
- 头尾使用 flex justify-between

## 响应式

桌面端：完整的 Z 型路径
平板端：保持 Z 型，缩小间距
手机端：垂直堆叠，保留优先级顺序

## 自检清单

1. Logo 在左上，CTA 在右上
2. 核心内容居中显示
3. 最终 CTA 在右下
4. 视觉路径清晰流畅
5. 页面简洁不拥挤

## 动效与交互规则

- 漏斗聚焦（Funnel Focus）：悬停核心区域（特性卡片、输入框）时，必须通过明显的上浮（`hover:-translate-y-1`）与阴影扩展（`hover:shadow-xl`）牢牢锁住用户视线，强化转化节点的存在感。
- CTA 磁力（CTA Magnetism）：位于 Z 型路径关键节点上的行动按钮，悬停时必须使用弹性放大（`hover:scale-[1.02]`）并结合品牌色光晕，让按钮产生磁铁般的吸引力。
- 干脆利落（Crisp Progression）：商业落地页不允许拖沓的动效。强制使用 `duration-200 ease-out`，确保反馈干脆利落，不打断用户的 Z 型扫视节奏。
- 焦点暗示（Clear Focus）：输入框聚焦时，除了外圈发光之外，还要将背景从灰色/透明提亮至纯白，给出清晰的数据输入暗示。

## 必须遵循（Do）

- 左上角放置 logo/品牌标识
- 右上角放置导航或首要 CTA
- 中间区域放置核心价值主张
- 左下角放置辅助信息或信任标识
- 右下角放置最终 CTA 按钮
- 每一行信息独立完整，层层递进

## 绝对禁止（Don't）

- 禁止在Z路径上放置不重要的内容
- 禁止打断Z型视觉流动
- 禁止使用过多的内容干扰路径
- 禁止将 CTA 放在路径之外
- 禁止让页面过于复杂和拥挤

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-gray-200",
    "radius": "rounded-xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-sm",
    "md": "shadow-md",
    "lg": "shadow-lg shadow-[#6366f1]/25",
    "none": "shadow-none",
    "hover": "hover:shadow-xl hover:shadow-[#6366f1]/30",
    "focus": "focus:shadow-md",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-300",
    "active": "active:scale-95",
    "hoverTranslate": "hover:-translate-y-0.5"
  },
  "typography": {
    "heading": "font-bold tracking-tight",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-5xl lg:text-6xl",
      "h1": "text-3xl md:text-4xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-lg md:text-xl",
      "body": "text-base md:text-lg",
      "small": "text-sm"
    }
  },
  "spacing": {
    "section": "py-12 md:py-16 lg:py-20",
    "container": "px-4 md:px-6 lg:px-8",
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white",
      "secondary": "bg-gray-50",
      "accent": [
        "bg-[#6366f1]",
        "bg-[#06b6d4]",
        "bg-[#f59e0b]",
        "bg-[#ec4899]"
      ]
    },
    "text": {
      "primary": "text-[#0f172a]",
      "secondary": "text-gray-600",
      "muted": "text-gray-400"
    },
    "button": {
      "primary": "bg-[#6366f1] text-white shadow-lg shadow-[#6366f1]/25",
      "secondary": "bg-white text-[#0f172a] border border-gray-200"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "font-black",
      "border-4",
      "border-8"
    ],
    "patterns": [
      "^rounded-none$",
      "^border-[48]"
    ],
    "reasons": {
      "rounded-none": "Z-Pattern Layout uses soft rounding (rounded-xl) for modern appeal",
      "border-4": "Z-Pattern Layout uses subtle borders for clean, conversion-focused design"
    }
  },
  "required": {
    "button": [
      "rounded-xl",
      "font-semibold",
      "transition-all",
      "duration-300"
    ],
    "card": [
      "bg-white",
      "rounded-2xl",
      "shadow-sm",
      "border",
      "text-center"
    ],
    "input": [
      "bg-white",
      "border",
      "border-gray-200",
      "rounded-xl",
      "focus:outline-none",
      "focus:ring-2",
      "focus:ring-[#6366f1]/20",
      "focus:border-[#6366f1]",
      "transition-all"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Z-Pattern Layout 全局样式 */

/* Z型布局容器 */
.z-layout {
  max-width: 1200px;
  margin: 0 auto;
}

/* Z的第一行：品牌 + 导航/CTA */
.z-top-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 1rem 1.5rem;
}

/* Z的对角线区域：核心内容 */
.z-diagonal {
  text-align: center;
  padding: 5rem 1.5rem;
  max-width: 800px;
  margin: 0 auto;
}

/* Z的第二行：信任 + 最终CTA */
.z-bottom-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2rem 1.5rem;
}

/* Z路径上的关键点 */
.z-point {
  position: relative;
}

.z-point::after {
  content: '';
  position: absolute;
  width: 8px;
  height: 8px;
  background: #6366f1;
  border-radius: 50%;
}

/* 响应式 */
@media (max-width: 768px) {
  .z-top-bar,
  .z-bottom-bar {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
  .z-diagonal {
    padding: 3rem 1.5rem;
  }
}
/* Z-Pattern Layout Design Tokens */
:root {
  --z-pattern-layout-primary: #0f172a;
  --z-pattern-layout-secondary: #ffffff;
  --z-pattern-layout-accent: #6366f1;
  --z-pattern-layout-glow: rgba(15, 23, 42, 0.3);
}

@keyframes z-pattern-layout-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes z-pattern-layout-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.z-pattern-layout-gradient {
  background: linear-gradient(135deg, #0f172a, #6366f1);
}

.z-pattern-layout-gradient-text {
  background: linear-gradient(135deg, #0f172a, #6366f1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.z-pattern-layout-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(15, 23, 42, 0.08);
}

.z-pattern-layout-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.z-pattern-layout-animate-in {
  animation: z-pattern-layout-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 65,
  "contrast": {
    "score": 55,
    "ratio": 6.57,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#0f172a",
        "bg": "#ffffff",
        "ratio": 17.85,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#4b5563",
        "bg": "#ffffff",
        "ratio": 7.56,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#9ca3af",
        "bg": "#ffffff",
        "ratio": 2.54,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#0f172a",
        "bg": "#f9fafb",
        "ratio": 17.08,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#4b5563",
        "bg": "#f9fafb",
        "ratio": 7.23,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#6366f1",
        "ratio": 4.47,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#0f172a",
        "bg": "#6366f1",
        "ratio": 4,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#4b5563",
        "bg": "#6366f1",
        "ratio": 1.69,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#0f172a",
        "bg": "#06b6d4",
        "ratio": 7.35,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 2"
      },
      {
        "fg": "#4b5563",
        "bg": "#06b6d4",
        "ratio": 3.11,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#0f172a",
        "bg": "#f59e0b",
        "ratio": 8.31,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#4b5563",
        "bg": "#f59e0b",
        "ratio": 3.52,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#0f172a",
        "bg": "#ec4899",
        "ratio": 5.06,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#4b5563",
        "bg": "#ec4899",
        "ratio": 2.14,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-base md:text-lg",
    "fontWeight": "font-bold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
