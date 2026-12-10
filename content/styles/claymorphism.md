# Claymorphism（粘土拟态）

- **Slug**: `claymorphism`
- **类型**: visual · **分类**: modern
- **关键词**: 粘土、3D、可爱、柔软、圆润、儿童、趣味
- **在线 Demo**: https://www.stylekit.top/zh/styles/claymorphism

## 定位与设计哲学

柔软的粘土质感设计，通过超大圆角、内外阴影组合和柔和渐变，创造出可爱的 3D 立体效果，适合儿童应用和趣味产品。

> A soft clay-textured design that creates adorable 3D effects through extra-large border radii, combined inner and outer shadows, and gentle gradients, ideal for children's apps and playful products.

Claymorphism（粘土拟态）是一种模拟粘土或橡皮泥质感的 UI 设计风格，通过超大圆角、内外阴影组合和柔和的渐变色彩，创造出柔软、可爱的 3D 立体效果。

核心理念：
- 柔软感：超大圆角和柔和阴影营造软糯质感
- 立体感：内阴影 + 外阴影组合模拟 3D 效果
- 趣味性：糖果色系和圆润造型传递愉悦情绪
- 触感：设计元素看起来像可以触摸和捏揉
- Q弹物理：按压时发生挤压形变，松开后弹性回弹

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Claymorphism 设计风格的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止使用尖锐的直角 rounded-none
- 禁止使用硬边缘阴影 shadow-[Xpx_Xpx_0px]
- 禁止使用高对比度的深色配色
- 禁止使用过于复杂的渐变
- 禁止元素过于拥挤
- 禁止使用单纯的 translate-y 代替真实的形变物理
- 禁止使用线性 ease 或 ease-in-out（无弹性感）

## 必须遵守

- 使用超大圆角 rounded-3xl 或 rounded-full
- 组合内阴影和外阴影创造立体感
- 使用柔和的糖果色系配色
- 添加微妙的渐变背景模拟光照
- 保持元素之间足够的间距
- 使用圆润的图标和字体
- 按下时使用 Squash & Stretch：active:scale-x-105 active:scale-y-90
- 使用弹簧缓动 ease-[cubic-bezier(0.34,1.56,0.64,1)] duration-300
- 按压时加深内阴影、减小外阴影，模拟凹陷

## Animation & Interaction Rules

- Squishy Physics: 点击时（:active）使用 Squash & Stretch 形变——active:scale-x-105 active:scale-y-90，模拟粘土被按压变形。
- Deep Impression: 按下时大幅增加内阴影（inset shadow 从 4px 升至 8px），同时减小外阴影，模拟手指将粘土按凹进去。
- Bouncy Easing: 必须使用弹簧缓动 ease-[cubic-bezier(0.34,1.56,0.64,1)] 配合 duration-300，让元素松开后有弹性回弹感。
- Floating Hover: 悬停时上浮 -translate-y-1，外阴影轻微扩大，表现元素被轻轻抬起。

## 配色

主色调：
- 粉色: from-pink-300 to-pink-400, text-pink-600
- 奶油: from-amber-100 to-amber-200, text-amber-700
- 薄荷: from-green-200 to-green-300, text-green-700
- 淡紫: from-purple-200 to-purple-300, text-purple-700
- 柠檬: from-yellow-200 to-yellow-300, text-yellow-700

## 阴影公式

外凸元素（按钮、卡片）：
shadow-[8px_8px_16px_rgba(0,0,0,0.08),inset_4px_4px_8px_rgba(255,255,255,0.6),inset_-2px_-2px_4px_rgba(0,0,0,0.08)]

内凹元素（输入框）：
shadow-[inset_4px_4px_8px_rgba(0,0,0,0.1),inset_-4px_-4px_8px_rgba(255,255,255,0.9)]

按压状态（active）：
shadow-[2px_2px_4px_rgba(0,0,0,0.05),inset_8px_8px_16px_rgba(0,0,0,0.15),inset_-4px_-4px_8px_rgba(255,255,255,0.5)]

## 自检

每次生成代码后检查：
1. 圆角足够大（至少 rounded-2xl）
2. 有内外阴影组合
3. 使用柔和的渐变色
4. 按压时有 scale-x-105 scale-y-90 形变
5. 使用弹簧缓动而非线性缓动

## 必须遵循（Do）

- 使用超大圆角 rounded-3xl 或 rounded-full
- 组合内阴影和外阴影创造立体感
- 使用柔和的糖果色系配色
- 添加微妙的渐变背景模拟光照
- 保持元素之间足够的间距
- 使用圆润的图标和字体
- 按下时使用 Squash & Stretch：active:scale-x-105 active:scale-y-90
- 使用弹簧缓动 ease-[cubic-bezier(0.34,1.56,0.64,1)] duration-300
- 按压时加深内阴影、减小外阴影，模拟凹陷

## 绝对禁止（Don't）

- 禁止使用尖锐的直角 rounded-none
- 禁止使用硬边缘阴影 shadow-[Xpx_Xpx_0px]
- 禁止使用高对比度的深色配色
- 禁止使用过于复杂的渐变
- 禁止元素过于拥挤
- 禁止使用单纯的 translate-y 代替真实的形变物理
- 禁止使用线性 ease 或 ease-in-out（无弹性感）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-0",
    "color": "border-transparent",
    "radius": "rounded-3xl",
    "style": "border-none"
  },
  "shadow": {
    "sm": "shadow-[4px_4px_8px_rgba(0,0,0,0.08),inset_2px_2px_4px_rgba(255,255,255,0.5),inset_-1px_-1px_2px_rgba(0,0,0,0.05)]",
    "md": "shadow-[8px_8px_16px_rgba(0,0,0,0.1),inset_4px_4px_8px_rgba(255,255,255,0.4),inset_-2px_-2px_4px_rgba(0,0,0,0.1)]",
    "lg": "shadow-[12px_12px_24px_rgba(0,0,0,0.12),inset_6px_6px_12px_rgba(255,255,255,0.5),inset_-3px_-3px_6px_rgba(0,0,0,0.1)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[4px_4px_8px_rgba(0,0,0,0.1),inset_4px_4px_8px_rgba(255,255,255,0.4),inset_-2px_-2px_4px_rgba(0,0,0,0.1)]",
    "focus": "focus:shadow-[8px_8px_16px_rgba(0,0,0,0.1),inset_4px_4px_8px_rgba(255,255,255,0.4),inset_-2px_-2px_4px_rgba(0,0,0,0.1),0_0_0_4px_rgba(248,180,217,0.3)]",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-200",
    "active": "active:translate-y-2",
    "hoverTranslate": "hover:translate-y-1"
  },
  "typography": {
    "heading": "font-bold text-pink-700",
    "body": "text-pink-600",
    "mono": "font-mono text-pink-500",
    "sizes": {
      "hero": "text-4xl md:text-6xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-base",
      "small": "text-sm"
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
      "primary": "bg-gradient-to-br from-amber-100 via-pink-100 to-purple-100",
      "secondary": "bg-gradient-to-br from-white to-pink-50",
      "accent": [
        "bg-gradient-to-b from-pink-300 to-pink-400",
        "bg-gradient-to-b from-green-200 to-green-300",
        "bg-gradient-to-b from-purple-200 to-purple-300",
        "bg-gradient-to-b from-yellow-200 to-yellow-300"
      ]
    },
    "text": {
      "primary": "text-pink-700",
      "secondary": "text-pink-600",
      "muted": "text-pink-400"
    },
    "button": {
      "primary": "bg-gradient-to-b from-pink-300 to-pink-400 text-white",
      "secondary": "bg-gradient-to-b from-amber-200 to-amber-300 text-amber-800"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "rounded-sm",
      "rounded",
      "shadow-none",
      "bg-black",
      "text-black",
      "border-black"
    ],
    "patterns": [
      "^rounded-(?:none|sm|md)$",
      "^shadow-\\[\\d+px_\\d+px_0px",
      "^bg-(?:black|gray-900|slate-900)"
    ],
    "reasons": {
      "rounded-none": "Claymorphism requires large rounded corners (rounded-3xl or larger)",
      "rounded-sm": "Claymorphism requires large rounded corners (rounded-3xl or larger)",
      "shadow-none": "Claymorphism requires combined inner and outer shadows for 3D effect",
      "bg-black": "Claymorphism uses soft, candy-colored backgrounds",
      "text-black": "Claymorphism uses soft colored text, not pure black"
    }
  },
  "required": {
    "button": [
      "rounded-2xl",
      "text-gray-800",
      "font-semibold",
      "shadow-[0_8px_16px_rgba(0,0,0,0.1),inset_0_-4px_8px_rgba(0,0,0,0.1)]",
      "hover:-translate-y-0.5",
      "transition-all",
      "duration-200"
    ],
    "card": [
      "rounded-3xl",
      "shadow-[0_12px_24px_rgba(0,0,0,0.1),inset_0_-6px_12px_rgba(0,0,0,0.08)]"
    ],
    "input": [
      "rounded-2xl",
      "focus:outline-none",
      "transition-all",
      "focus:shadow-[inset_0_2px_4px_rgba(0,0,0,0.06),0_0_0_3px_rgba(196,181,253,0.4)]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Claymorphism 全局样式 */

:root {
  --clay-pink: #f8b4d9;
  --clay-cream: #fef3c7;
  --clay-mint: #a7f3d0;
  --clay-lavender: #c4b5fd;
  --clay-lemon: #fcd34d;
  --clay-shadow-light: rgba(255, 255, 255, 0.7);
  --clay-shadow-dark: rgba(0, 0, 0, 0.08);
  --clay-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
}

/* 基础粘土效果类 */
.clay {
  border-radius: 24px;
  box-shadow:
    8px 8px 16px var(--clay-shadow-dark),
    inset 4px 4px 8px var(--clay-shadow-light),
    inset -2px -2px 4px var(--clay-shadow-dark);
}

/* 粘土按钮效果 — Q弹物理 */
.clay-button {
  border-radius: 9999px;
  box-shadow:
    6px 6px 12px var(--clay-shadow-dark),
    inset 3px 3px 6px var(--clay-shadow-light),
    inset -2px -2px 4px var(--clay-shadow-dark);
  transition: all 0.3s var(--clay-spring);
}

.clay-button:hover {
  transform: translateY(-4px);
  box-shadow:
    10px 10px 20px var(--clay-shadow-dark),
    inset 3px 3px 6px var(--clay-shadow-light),
    inset -2px -2px 4px var(--clay-shadow-dark);
}

.clay-button:active {
  transform: scaleX(1.05) scaleY(0.9) translateY(2px);
  box-shadow:
    2px 2px 4px var(--clay-shadow-dark),
    inset 8px 8px 16px rgba(0, 0, 0, 0.15),
    inset -2px -2px 4px var(--clay-shadow-light);
}

/* 粘土输入框（内凹效果） */
.clay-input {
  border-radius: 16px;
  box-shadow:
    inset 4px 4px 8px var(--clay-shadow-dark),
    inset -4px -4px 8px var(--clay-shadow-light);
  transition: all 0.3s var(--clay-spring);
}
@keyframes claymorphism-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes claymorphism-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.claymorphism-card {
  position: relative;
  overflow: hidden;
}

.claymorphism-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(248, 180, 217, 0.05), transparent);
  pointer-events: none;
}

.claymorphism-card:hover::before {
  opacity: 1;
}

.claymorphism-gradient {
  background: linear-gradient(135deg, #f8b4d9, #a7f3d0);
}

.claymorphism-gradient-text {
  background: linear-gradient(135deg, #f8b4d9, #a7f3d0);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.claymorphism-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(248, 180, 217, 0.08);
}

.claymorphism-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.claymorphism-animate-in {
  animation: claymorphism-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 62,
  "contrast": {
    "score": 50,
    "ratio": 0,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": []
  },
  "readability": {
    "score": 90,
    "fontSize": "text-base",
    "fontWeight": "font-bold text-pink-700",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
