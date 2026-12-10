# Skeuomorphism（拟物设计）

- **Slug**: `skeuomorphism`
- **类型**: visual · **分类**: retro
- **关键词**: 拟物、写实、纹理、质感、真实、3D、阴影
- **在线 Demo**: https://www.stylekit.top/zh/styles/skeuomorphism

## 定位与设计哲学

模拟真实世界物体的数字设计风格，通过纹理、光影、材质模仿现实物品，带来熟悉感和直觉性体验。

> A digital design style that simulates real-world objects through textures, lighting, and materials to mimic physical items, bringing familiarity and intuitive experiences.

Skeuomorphism（拟物设计）是一种模拟真实世界物体外观和行为的设计方法，曾在早期 iOS 和数字产品中广泛使用。

核心理念：
- 真实模拟：界面元素模仿现实物品的外观和触感
- 材质纹理：皮革、木材、金属等真实材质纹理
- 光影深度：通过高光、阴影创造立体感
- 熟悉直觉：利用用户对现实世界的认知减少学习成本

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Skeuomorphism 设计风格的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止使用纯扁平的色块
- 禁止省略阴影和高光
- 禁止使用过于简化的图标
- 禁止忽视材质细节

## 必须遵守

- 使用真实材质纹理（皮革、木材、金属）
- 添加逼真的光影效果
- 模拟物理按钮的按压反馈
- 使用渐变创造立体感
- 添加细腻的边缘高光
- 模拟真实物品的形态和比例

## 配色

- 使用自然材质色调
- 皮革棕: #8b7355
- 木材米: #d4c4a8
- 金属银: #c0c0c0
- 纸张白: #f5f5dc

## 光影原则

- 顶部高光 (inset 0 1px 0 rgba(255,255,255,0.8))
- 底部暗边 (inset 0 -1px 0 rgba(0,0,0,0.1))
- 外部投影 (0 4px 8px rgba(0,0,0,0.3))

## Animation & Interaction Rules

- Tactile Resistance: active 状态使用短时下压和更紧凑外阴影，模拟按键阻尼，不使用弹跳放大。
- Fixed Illuminant: 顶部高光和底部暗边在 hover 与 active 中保持稳定，确保光源始终来自上方。
- Texture Shimmer: 材质层允许轻微 background-position 位移，表达金属拉丝或皮革纹理的受光变化。
- Embossed Focus: 输入焦点优先加深 inset 阴影，而不是强烈外发光轮廓。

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

- 使用真实材质纹理（皮革、木材、金属）
- 添加逼真的光影效果
- 模拟物理按钮的按压反馈
- 使用渐变创造立体感
- 添加细腻的边缘高光
- 模拟真实物品的形态和比例

## 绝对禁止（Don't）

- 禁止使用纯扁平的色块
- 禁止省略阴影和高光
- 禁止使用过于简化的图标
- 禁止忽视材质细节

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#a89880]",
    "radius": "rounded-lg",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_1px_3px_rgba(0,0,0,0.12),0_1px_2px_rgba(0,0,0,0.24)]",
    "md": "shadow-[0_3px_6px_rgba(0,0,0,0.16),0_3px_6px_rgba(0,0,0,0.23)]",
    "lg": "shadow-[0_10px_20px_rgba(0,0,0,0.19),0_6px_6px_rgba(0,0,0,0.23)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_14px_28px_rgba(0,0,0,0.25),0_10px_10px_rgba(0,0,0,0.22)]",
    "focus": "focus:shadow-[0_3px_6px_rgba(0,0,0,0.16),0_3px_6px_rgba(0,0,0,0.23)]",
    "colored": {
      "brown": "shadow-[0_3px_6px_rgba(139,115,85,0.3),0_3px_6px_rgba(139,115,85,0.2)]",
      "dark": "shadow-[0_3px_6px_rgba(0,0,0,0.25),0_3px_6px_rgba(0,0,0,0.2)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-200 ease-out",
    "active": "active:translate-y-px",
    "hoverTranslate": "hover:-translate-y-px"
  },
  "typography": {
    "heading": "font-sans font-bold",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-3xl md:text-5xl lg:text-6xl",
      "h1": "text-2xl md:text-4xl",
      "h2": "text-xl md:text-3xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-10 md:py-16 lg:py-24",
    "container": "px-4 md:px-8 lg:px-12",
    "card": "p-4 md:p-6",
    "gap": {
      "sm": "gap-2 md:gap-3",
      "md": "gap-3 md:gap-5",
      "lg": "gap-5 md:gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-gradient-to-b from-[#e8dfd1] to-[#d4c4a8]",
      "secondary": "bg-[#8b7355]",
      "accent": [
        "bg-[#b8a88a]",
        "bg-[#6b5b45]",
        "bg-[#c9b896]",
        "bg-[#a0926e]"
      ]
    },
    "text": {
      "primary": "text-[#3a2f22]",
      "secondary": "text-[#6b5b45]",
      "muted": "text-[#8b7355]"
    },
    "button": {
      "primary": "bg-gradient-to-b from-[#b8a88a] to-[#8b7355] text-white",
      "secondary": "bg-gradient-to-b from-[#e8dfd1] to-[#d4c4a8] text-[#3a2f22]",
      "danger": "bg-gradient-to-b from-[#c0392b] to-[#962d22] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "bg-white",
      "bg-black",
      "border-black",
      "border-4",
      "shadow-[2px_2px_0px",
      "shadow-[4px_4px_0px",
      "shadow-[8px_8px_0px",
      "rounded-none",
      "font-black"
    ],
    "patterns": [
      "^shadow-\\[\\d+px_\\d+px_0px",
      "^rounded-none$",
      "^bg-(?:white|black)$",
      "^border-(?:black|4)$"
    ],
    "reasons": {
      "shadow-[4px_4px_0px": "Skeuomorphism uses realistic multi-layer blurred shadows, not hard-edge",
      "rounded-none": "Skeuomorphism uses moderate rounding (rounded-lg) for realistic surfaces",
      "bg-white": "Skeuomorphism uses textured gradient backgrounds, not flat colors",
      "border-black": "Skeuomorphism uses subtle tonal borders matching the surface material"
    }
  },
  "required": {
    "button": [
      "rounded-lg",
      "border",
      "border-[#a89880]",
      "shadow-[0_3px_6px_rgba(0,0,0,0.16),0_3px_6px_rgba(0,0,0,0.23)]",
      "hover:-translate-y-px",
      "transition-all",
      "duration-200",
      "ease-out",
      "font-bold"
    ],
    "card": [
      "rounded-lg",
      "border",
      "border-[#a89880]",
      "shadow-[0_3px_6px_rgba(0,0,0,0.16),0_3px_6px_rgba(0,0,0,0.23)]",
      "bg-gradient-to-b",
      "from-[#e8dfd1]",
      "to-[#d4c4a8]"
    ],
    "input": [
      "rounded-lg",
      "border",
      "border-[#a89880]",
      "bg-[#f5efe6]",
      "font-sans",
      "focus:shadow-[0_3px_6px_rgba(0,0,0,0.16),0_3px_6px_rgba(0,0,0,0.23)]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Skeuomorphism 全局样式 */

:root {
  --skeu-leather: #8b7355;
  --skeu-wood: #d4c4a8;
  --skeu-metal: #c0c0c0;
  --skeu-paper: #f5f5dc;
}

/* 金属质感按钮 */
.skeu-metal-button {
  background: linear-gradient(180deg, #e8e8e8 0%, #c0c0c0 50%, #a8a8a8 100%);
  border: 1px solid #888;
  box-shadow:
    0 4px 8px rgba(0,0,0,0.3),
    inset 0 1px 0 rgba(255,255,255,0.8),
    inset 0 -1px 0 rgba(0,0,0,0.2);
}

/* 凹陷效果 */
.skeu-inset {
  box-shadow: inset 0 2px 4px rgba(0,0,0,0.2), inset 0 -1px 0 rgba(255,255,255,0.5);
}

/* 凸起效果 */
.skeu-raised {
  box-shadow: 0 4px 8px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.5);
}
@keyframes skeuomorphism-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes skeuomorphism-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.skeuomorphism-card {
  position: relative;
  overflow: hidden;
}

.skeuomorphism-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(139, 115, 85, 0.05), transparent);
  pointer-events: none;
}

.skeuomorphism-card:hover::before {
  opacity: 1;
}

.skeuomorphism-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(139, 115, 85, 0.08);
}

.skeuomorphism-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.skeuomorphism-animate-in {
  animation: skeuomorphism-fade-in 0.5s ease-out both;
}

.skeuomorphism-focus { outline: 2px solid var(--skeuomorphism-primary, currentColor); outline-offset: 2px; }
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 47,
  "contrast": {
    "score": 29,
    "ratio": 3.88,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#3a2f22",
        "bg": "#e8dfd1",
        "ratio": 9.88,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#6b5b45",
        "bg": "#e8dfd1",
        "ratio": 4.96,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#8b7355",
        "bg": "#e8dfd1",
        "ratio": 3.4,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#3a2f22",
        "bg": "#8b7355",
        "ratio": 2.91,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#6b5b45",
        "bg": "#8b7355",
        "ratio": 1.46,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#3a2f22",
        "bg": "#b8a88a",
        "ratio": 5.6,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#6b5b45",
        "bg": "#b8a88a",
        "ratio": 2.81,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#3a2f22",
        "bg": "#6b5b45",
        "ratio": 1.99,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#6b5b45",
        "bg": "#6b5b45",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#3a2f22",
        "bg": "#c9b896",
        "ratio": 6.7,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#6b5b45",
        "bg": "#c9b896",
        "ratio": 3.36,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#3a2f22",
        "bg": "#a0926e",
        "ratio": 4.24,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#6b5b45",
        "bg": "#a0926e",
        "ratio": 2.13,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 90,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-sans font-bold",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
