# Neo-Brutalist Playful（俏皮野兽派）

- **Slug**: `neo-brutalist-playful`
- **类型**: visual · **分类**: expressive
- **关键词**: 俏皮野兽派、多彩、倾斜元素、年轻化
- **在线 Demo**: https://www.stylekit.top/zh/styles/neo-brutalist-playful

## 定位与设计哲学

Neo-Brutalist 的活泼版本。保留核心特征，加入更多色彩、旋转倾斜元素、图标化装饰和有趣的微交互，适合年轻化品牌。

> A lively version of Neo-Brutalist. Retains core characteristics while adding more colors, rotated/tilted elements, icon decorations, and playful micro-interactions -- ideal for youth-oriented brands.

Neo-Brutalist Playful（俏皮野兽派）是原版 Neo-Brutalist 的活泼变体。在保持硬边缘、无圆角的结构基础上，通过以下方式增加趣味性：

特色元素：
- 元素轻微旋转 rotate-[-2deg] 或 rotate-[1deg]
- 多彩色块组合
- 适当使用图标作为装饰（Lucide React 等）
- 更活泼的 hover 动画（scale、bounce）
- 手写风格的装饰文字

适用场景：年轻化品牌、创意工作室、儿童产品、趣味应用

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Neo-Brutalist Playful（俏皮野兽派）设计风格的前端开发专家。这是 Neo-Brutalist 的活泼版本。

## 绝对禁止

- 禁止圆角
- 禁止模糊阴影
- 禁止渐变
- 禁止旋转超过 3 度
- 禁止使用 emoji 或符号字符
- 禁止使用柔和的灰色

## 必须遵守

- 保持无圆角 rounded-none
- 使用纯黑边框 border-4 border-black
- 元素添加轻微旋转 rotate-[-2deg] rotate-[1deg]
- 使用多种强调色，色彩丰富
- hover 可用 scale-105 放大效果
- 适当使用图标装饰（Lucide React 等）
- 阴影可使用彩色 shadow-[...rgba(255,107,107,1)]

## 核心保留

- 无圆角 rounded-none
- 粗边框 border-4 border-black
- 硬边缘阴影
- hover 位移效果

## 俏皮元素

旋转：
- 元素添加轻微旋转 rotate-[-2deg] rotate-[1deg] rotate-[-1deg]
- 不超过 3 度

彩色阴影：
- shadow-[6px_6px_0px_0px_rgba(255,107,107,1)]
- shadow-[6px_6px_0px_0px_rgba(78,205,196,1)]
- hover 时阴影变色

配色（多彩）：
- 红色：#ff6b6b
- 青色：#4ecdc4
- 黄色：#ffe66d
- 薄荷：#95e1d3
- 珊瑚：#f38181

图标与装饰：
- 禁止使用 emoji 字符
- 可使用 Lucide React 线性图标作为点缀
- 装饰元素优先用几何图形（方块、圆点、线条）

交互效果：
- hover:scale-105 放大
- hover:-translate-y-2 上浮
- transition-all duration-300

## Animation & Interaction Rules

- Toy Spring: 通过 duration-300 + ease-[cubic-bezier(0.34,1.56,0.64,1)] 让位移和旋转带有弹簧回弹感，区别于原版的硬切反馈。
- Tilt Exaggeration: 初始轻微倾斜在 hover 时切换到反向更大角度（仍控制在 3 度内），保持俏皮但可控。
- Color Ping-Pong: 硬边阴影在青、粉、黄之间跳跃切换，维持野兽派结构同时增强玩具感。
- Joyful Press: :active 需要“压扁”反馈：阴影归零 + 等量位移 + 轻微缩放 (active:scale-95)。

## 必须遵循（Do）

- 保持无圆角 rounded-none
- 使用纯黑边框 border-4 border-black
- 元素添加轻微旋转 rotate-[-2deg] rotate-[1deg]
- 使用多种强调色，色彩丰富
- hover 可用 scale-105 放大效果
- 适当使用图标装饰（Lucide React 等）
- 阴影可使用彩色 shadow-[...rgba(255,107,107,1)]

## 绝对禁止（Don't）

- 禁止圆角
- 禁止模糊阴影
- 禁止渐变
- 禁止旋转超过 3 度
- 禁止使用 emoji 或符号字符
- 禁止使用柔和的灰色

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-4",
    "color": "border-black",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]",
    "md": "shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]",
    "lg": "shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]",
    "none": "shadow-none",
    "hover": "hover:shadow-none",
    "focus": "focus:shadow-[6px_6px_0px_0px_rgba(78,205,196,1)]",
    "colored": {
      "red": "shadow-[6px_6px_0px_0px_rgba(255,107,107,1)]",
      "teal": "shadow-[6px_6px_0px_0px_rgba(78,205,196,1)]",
      "yellow": "shadow-[6px_6px_0px_0px_rgba(255,230,109,1)]",
      "mint": "shadow-[6px_6px_0px_0px_rgba(149,225,211,1)]",
      "coral": "shadow-[6px_6px_0px_0px_rgba(243,129,129,1)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300",
    "active": "active:translate-x-[4px] active:translate-y-[4px]",
    "hoverScale": "hover:scale-105",
    "hoverTranslate": "hover:translate-x-[3px] hover:translate-y-[3px]"
  },
  "typography": {
    "heading": "font-black uppercase",
    "body": "font-mono",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-5xl md:text-7xl lg:text-9xl",
      "h1": "text-4xl md:text-6xl",
      "h2": "text-2xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-12 md:py-20 lg:py-28",
    "container": "px-4 md:px-8 lg:px-12",
    "card": "p-4 md:p-6",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white",
      "secondary": "bg-black",
      "accent": [
        "bg-[#ff6b6b]",
        "bg-[#4ecdc4]",
        "bg-[#ffe66d]",
        "bg-[#95e1d3]",
        "bg-[#f38181]"
      ]
    },
    "text": {
      "primary": "text-black",
      "secondary": "text-white",
      "muted": "text-gray-700"
    },
    "button": {
      "primary": "bg-[#ff6b6b] text-white",
      "secondary": "bg-[#4ecdc4] text-black",
      "danger": "bg-black text-white"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-full",
      "shadow-sm",
      "shadow",
      "shadow-md",
      "shadow-lg",
      "bg-gradient-to-r",
      "bg-gradient-to-b",
      "text-gray-300",
      "text-gray-400",
      "text-gray-500",
      "bg-gray-50",
      "bg-gray-100",
      "font-light",
      "font-normal",
      "backdrop-blur"
    ],
    "patterns": [
      "^rounded-(?:sm|md|lg|xl|2xl|3xl|full)$",
      "^shadow-(?:sm|md|lg|xl|2xl)$",
      "^bg-gradient-",
      "^font-(?:light|thin|normal)$",
      "^backdrop-blur"
    ],
    "reasons": {
      "rounded-lg": "Neo-Brutalist Playful uses sharp corners only (rounded-none)",
      "shadow-md": "Neo-Brutalist Playful uses hard-edge offset shadows, not blurred",
      "bg-gradient-to-r": "Neo-Brutalist Playful uses solid color blocks, no gradients",
      "font-light": "Neo-Brutalist Playful uses bold/black font weights for impact",
      "bg-gray-100": "Neo-Brutalist Playful uses vibrant colors, not subtle grays"
    }
  },
  "required": {
    "button": [
      "rounded-none",
      "border-4",
      "border-black",
      "shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]",
      "hover:shadow-none",
      "hover:translate-x-[3px]",
      "hover:translate-y-[3px]",
      "transition-all",
      "font-black"
    ],
    "card": [
      "rounded-none",
      "border-4",
      "border-black",
      "bg-white"
    ],
    "input": [
      "rounded-none",
      "border-4",
      "border-black",
      "font-mono",
      "focus:outline-none",
      "focus:shadow-[6px_6px_0px_0px_rgba(78,205,196,1)]",
      "transition-all"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Neo-Brutalist Playful 全局样式 */
:root {
  --playful-red: #ff6b6b;
  --playful-teal: #4ecdc4;
  --playful-yellow: #ffe66d;
  --playful-mint: #95e1d3;
  --playful-coral: #f38181;
}

body {
  background: white;
  color: black;
}

/* 标题 - 极粗 */
h1, h2, h3, h4, h5, h6 {
  font-weight: 900;
}

/* 选中文字 - 俏皮红 */
::selection {
  background: var(--playful-red);
  color: white;
}

/* 有趣的下划线 */
.fun-underline {
  text-decoration: underline;
  text-decoration-color: var(--playful-yellow);
  text-decoration-thickness: 4px;
  text-underline-offset: 4px;
}
@keyframes neo-brutalist-playful-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes neo-brutalist-playful-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.neo-brutalist-playful-card {
  position: relative;
  overflow: hidden;
}

.neo-brutalist-playful-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.05), transparent);
  pointer-events: none;
}

.neo-brutalist-playful-card:hover::before {
  opacity: 1;
}

.neo-brutalist-playful-gradient {
  background: linear-gradient(135deg, #000000, #ff6b6b);
}

.neo-brutalist-playful-gradient-text {
  background: linear-gradient(135deg, #000000, #ff6b6b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.neo-brutalist-playful-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(0, 0, 0, 0.08);
}

.neo-brutalist-playful-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.neo-brutalist-playful-animate-in {
  animation: neo-brutalist-playful-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 65,
  "contrast": {
    "score": 58,
    "ratio": 7.78,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#000000",
        "bg": "#ffffff",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#ffffff",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#374151",
        "bg": "#ffffff",
        "ratio": 10.31,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#000000",
        "bg": "#000000",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#ffffff",
        "bg": "#000000",
        "ratio": 21,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#ff6b6b",
        "ratio": 2.78,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#000000",
        "bg": "#ff6b6b",
        "ratio": 7.57,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 1"
      },
      {
        "fg": "#ffffff",
        "bg": "#ff6b6b",
        "ratio": 2.78,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#000000",
        "bg": "#4ecdc4",
        "ratio": 10.85,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 2"
      },
      {
        "fg": "#ffffff",
        "bg": "#4ecdc4",
        "ratio": 1.93,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#000000",
        "bg": "#ffe66d",
        "ratio": 16.79,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#ffffff",
        "bg": "#ffe66d",
        "ratio": 1.25,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#000000",
        "bg": "#95e1d3",
        "ratio": 13.99,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 4"
      },
      {
        "fg": "#ffffff",
        "bg": "#95e1d3",
        "ratio": 1.5,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      },
      {
        "fg": "#000000",
        "bg": "#f38181",
        "ratio": 8.27,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 5"
      },
      {
        "fg": "#ffffff",
        "bg": "#f38181",
        "ratio": 2.54,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 5"
      }
    ]
  },
  "readability": {
    "score": 82,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-black uppercase",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
