# Y2K（千禧风格）

- **Slug**: `y2k`
- **类型**: visual · **分类**: retro
- **关键词**: Y2K、千禧、未来主义、金属、透明、气泡、2000年代
- **在线 Demo**: https://www.stylekit.top/zh/styles/y2k

## 定位与设计哲学

2000年代初的未来主义美学，金属质感、透明塑料、气泡元素、银色和彩虹渐变，充满对数字时代的乐观想象。

> Early-2000s futuristic aesthetic with metallic textures, transparent plastics, bubble elements, silver and rainbow gradients, brimming with optimistic visions of the digital age.

Y2K（千禧风格）是1990年代末至2000年代初的设计美学，反映了人们对新千年和数字未来的乐观想象。

核心理念：
- 未来感：对数字时代的乐观憧憬
- 金属质感：银色、铬合金、反光材质
- 透明元素：透明塑料、气泡、水滴效果
- 彩虹渐变：全息效果、彩虹反光

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Y2K 设计风格的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止使用暗沉的配色
- 禁止使用过于扁平的设计
- 禁止省略光泽/反光效果
- 禁止使用粗糙的纹理

## 必须遵守

- 使用银色/金属渐变 bg-gradient-to-r from-gray-300 via-white to-gray-300
- 添加气泡/球体装饰元素
- 使用透明/半透明效果 bg-white/30 backdrop-blur
- 彩虹渐变文字效果
- 圆润的未来感造型 rounded-full
- 添加星星、闪光装饰

## 配色

主色调：
- 银色: #c0c0c0, from-gray-300
- 粉色: #ff69b4, from-pink-400
- 青色: #00ffff, from-cyan-400
- 紫色: #ff00ff, from-purple-400

## 装饰元素

- 星星/闪光装饰
- 气泡球体
- 彩虹渐变
- 透明塑料质感

## 动效与交互规则

- 液态金属（Chrome Liquid）：交互必须传达"液态金属"或"塑料果冻"质感。悬停时金属渐变通过高亮内阴影增强（如 `hover:shadow-[inset_0_4px_8px_rgba(255,255,255,1)]`），模拟光泽在金属表面滑过的 3D 反光感。
- 气泡弹跳（Bubble Pop）：Y2K 充满乐观和玩具感。必须使用弹性自定义缓动 `ease-[cubic-bezier(0.34,1.56,0.64,1)]`，悬停时夸张放大（`hover:scale-105` 或 `hover:-translate-y-1`），点击时如果冻般挤压（`active:scale-90`）。
- 镭射炫光（CD Glare）：阴影颜色必须使用高饱和度青色（#00ffff）和粉色（#ff69b4）的混合光晕，模拟 CD 光盘的镭射反光。禁止使用黑色阴影。
- 熔岩灯效果：卡片内的圆形气泡装饰在悬停时产生非对称移动或拉伸，就像熔岩灯中的液滴上升。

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

- 使用银色/金属渐变 bg-gradient-to-r from-gray-300 via-white to-gray-300
- 添加气泡/球体装饰元素
- 使用透明/半透明效果 bg-white/30 backdrop-blur
- 彩虹渐变文字效果
- 圆润的未来感造型 rounded-full
- 添加星星、闪光装饰

## 绝对禁止（Don't）

- 禁止使用暗沉的配色
- 禁止使用过于扁平的设计
- 禁止省略光泽/反光效果
- 禁止使用粗糙的纹理

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#c0c0c0]",
    "radius": "rounded-2xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_2px_8px_rgba(255,105,180,0.3)] md:shadow-[0_4px_12px_rgba(255,105,180,0.3)]",
    "md": "shadow-[0_4px_16px_rgba(255,105,180,0.4)] md:shadow-[0_6px_24px_rgba(255,105,180,0.4)]",
    "lg": "shadow-[0_8px_32px_rgba(255,105,180,0.5)] md:shadow-[0_12px_48px_rgba(255,105,180,0.5)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_8px_32px_rgba(192,192,192,0.6)]",
    "focus": "focus:shadow-[0_4px_20px_rgba(255,105,180,0.5)]",
    "colored": {
      "pink": "shadow-[0_4px_20px_rgba(255,105,180,0.5)]",
      "silver": "shadow-[0_4px_20px_rgba(192,192,192,0.5)]",
      "blue": "shadow-[0_4px_20px_rgba(0,191,255,0.5)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-out",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-105"
  },
  "typography": {
    "heading": "font-bold tracking-wide",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-7xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-10 md:py-20 lg:py-28",
    "container": "px-4 md:px-8 lg:px-12",
    "card": "p-5 md:p-7",
    "gap": {
      "sm": "gap-2 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-gradient-to-br from-[#e0e0e0] to-[#f5f5f5]",
      "secondary": "bg-[#c0c0c0]",
      "accent": [
        "bg-[#ff69b4]",
        "bg-[#00bfff]",
        "bg-[#c0c0c0]",
        "bg-[#ff6ec7]"
      ]
    },
    "text": {
      "primary": "text-[#333333]",
      "secondary": "text-[#ff69b4]",
      "muted": "text-[#808080]"
    },
    "button": {
      "primary": "bg-gradient-to-r from-[#ff69b4] to-[#ff6ec7] text-white",
      "secondary": "bg-gradient-to-b from-[#e8e8e8] to-[#c0c0c0] text-[#333333]",
      "danger": "bg-red-500 text-white"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "rounded-sm",
      "border-black",
      "border-4",
      "bg-[#1a1a2e]",
      "bg-black",
      "text-black",
      "shadow-[2px_2px_0px",
      "shadow-[4px_4px_0px",
      "font-mono",
      "bg-amber-",
      "bg-stone-",
      "bg-yellow-900"
    ],
    "patterns": [
      "^rounded-none$",
      "^shadow-\\[\\d+px_\\d+px_0px",
      "^bg-amber-",
      "^bg-stone-",
      "^bg-yellow-(?:[7-9])",
      "^text-amber-"
    ],
    "reasons": {
      "rounded-none": "Y2K uses bubble-like rounded shapes (rounded-2xl or rounded-full)",
      "border-black": "Y2K uses metallic silver borders, not solid black",
      "shadow-[4px_4px_0px": "Y2K uses soft metallic/pink glowing shadows, not hard-edge",
      "bg-amber-700": "Y2K avoids muted earth tones, uses pinks and silvers"
    }
  },
  "required": {
    "button": [
      "rounded-full",
      "border",
      "border-white/50",
      "hover:scale-105",
      "transition-all",
      "duration-300",
      "font-bold"
    ],
    "card": [
      "rounded-3xl",
      "border",
      "border-white/60",
      "shadow-[0_8px_32px_rgba(0,0,0,0.1)]"
    ],
    "input": [
      "rounded-full",
      "border",
      "border-gray-200",
      "focus:shadow-[inset_0_2px_4px_rgba(0,0,0,0.05),0_0_0_3px_rgba(255,105,180,0.2)]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Y2K 全局样式 */

:root {
  --y2k-silver: #c0c0c0;
  --y2k-pink: #ff69b4;
  --y2k-cyan: #00ffff;
  --y2k-purple: #ff00ff;
}

/* 金属光泽效果 */
.y2k-metallic {
  background: linear-gradient(
    135deg,
    #e8e8e8 0%,
    #ffffff 25%,
    #e8e8e8 50%,
    #ffffff 75%,
    #e8e8e8 100%
  );
}

/* 彩虹渐变文字 */
.y2k-rainbow-text {
  background: linear-gradient(90deg, #ff69b4, #00ffff, #ff00ff, #ff69b4);
  background-size: 200% auto;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: rainbow 3s linear infinite;
}

@keyframes rainbow {
  to { background-position: 200% center; }
}

/* 气泡效果 */
.y2k-bubble {
  background: radial-gradient(circle at 30% 30%, rgba(255,255,255,0.8), transparent);
  border-radius: 50%;
}
.y2k-card {
  position: relative;
  overflow: hidden;
}

.y2k-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(192, 192, 192, 0.05), transparent);
  pointer-events: none;
}

.y2k-card:hover::before {
  opacity: 1;
}

.y2k-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(192, 192, 192, 0.08);
}

.y2k-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.y2k-animate-in {
  animation: y2k-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 53,
  "contrast": {
    "score": 38,
    "ratio": 3.88,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#333333",
        "bg": "#e0e0e0",
        "ratio": 9.57,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#ff69b4",
        "bg": "#e0e0e0",
        "ratio": 2.01,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#808080",
        "bg": "#e0e0e0",
        "ratio": 2.99,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#333333",
        "bg": "#c0c0c0",
        "ratio": 6.94,
        "aa": true,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#ff69b4",
        "bg": "#c0c0c0",
        "ratio": 1.46,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#333333",
        "bg": "#ff69b4",
        "ratio": 4.77,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#ff69b4",
        "bg": "#ff69b4",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#333333",
        "bg": "#00bfff",
        "ratio": 5.95,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#ff69b4",
        "bg": "#00bfff",
        "ratio": 1.25,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#333333",
        "bg": "#c0c0c0",
        "ratio": 6.94,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#ff69b4",
        "bg": "#c0c0c0",
        "ratio": 1.46,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#333333",
        "bg": "#ff6ec7",
        "ratio": 5,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#ff69b4",
        "bg": "#ff6ec7",
        "ratio": 1.05,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-bold tracking-wide",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
