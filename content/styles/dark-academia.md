# Dark Academia（暗黑学院风）

- **Slug**: `dark-academia`
- **类型**: visual · **分类**: retro
- **关键词**: 暗黑学院、古典、文学、旧书、学术、复古
- **在线 Demo**: https://www.stylekit.top/zh/styles/dark-academia

## 定位与设计哲学

古典大学图书馆、皮革装帧书籍、古典文学和老式校园美学。深棕与墨绿配色，暗金点缀，温暖而沉静的学术氛围。

> Classical university libraries, leather-bound books, classical literature, and vintage campus aesthetics. Deep brown and dark green palette with antique gold accents -- a warm and contemplative scholarly atmosphere.

Dark Academia（暗黑学院风）是一种以古典教育、文学和建筑为核心的美学流派，融合了古希腊罗马文化、哥特式建筑和维多利亚时代学术氛围。

核心理念：
- 学术古典：古典大学建筑和图书馆的庄严之美
- 文学气息：皮革装帧的古籍与手写体的浪漫
- 温暖沉静：大地色系营造温暖而内敛的氛围
- 知识崇拜：对学习、阅读和智慧的极致推崇

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Dark Academia 暗黑学院风设计的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止使用鲜艳的霓虹配色
- 禁止使用现代科技感设计
- 禁止使用过于花哨的动画效果
- 禁止使用冰冷的灰蓝色调

## 必须遵守

- 使用深棕、墨绿、暗金为主色调
- 使用奶白色作为背景或文字底色
- 使用衬线字体传达古典学术感
- 营造温暖、沉静、内敛的氛围
- 使用微妙的阴影和边框
- 添加纸张质感或皮革质感暗示

## 配色

主色调：
- 深棕: #3d2b1f
- 墨绿: #2d4a3e
- 暗金: #8b7355
- 奶白: #f5f0e1
- 深褐: #5c4033

## 特殊元素

- 纸张质感背景
- 书脊装饰线
- 古典分割线
- 衬线排版

## Animation & Interaction Rules

- Library Stillness: 禁止使用跳跃、缩放或任何轻浮位移（如 `translate`）。界面应保持古籍般沉稳。
- Candlelight Reveal: 悬停时可使用极柔和径向光晕或内阴影变化，模拟烛光靠近，亮度变化需克制。
- Antique Slowness: 过渡建议 `duration-700` 到 `duration-1000`，并使用 `ease-in-out` 呈现厚重时间感。
- Ink & Gold: 文本与装饰线在墨黑与暗金之间缓慢过渡，不使用高对比闪烁或突然反转。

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

- 使用深棕、墨绿、暗金为主色调
- 使用奶白色作为背景或文字底色
- 使用衬线字体传达古典学术感
- 营造温暖、沉静、内敛的氛围
- 使用微妙的阴影和边框
- 添加纸张质感或皮革质感暗示

## 绝对禁止（Don't）

- 禁止使用鲜艳的霓虹配色
- 禁止使用现代科技感设计
- 禁止使用过于花哨的动画效果
- 禁止使用冰冷的灰蓝色调

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#8b7355]/30",
    "radius": "rounded",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-sm",
    "md": "shadow-md",
    "lg": "shadow-lg",
    "none": "shadow-none",
    "hover": "hover:shadow-md",
    "focus": "focus:shadow-[0_0_8px_rgba(139,115,85,0.2)]",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-in-out",
    "active": "active:scale-[0.98]",
    "hoverScale": "hover:scale-[1.01]"
  },
  "typography": {
    "heading": "font-serif tracking-wide",
    "body": "font-serif leading-relaxed",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-5xl lg:text-7xl",
      "h1": "text-3xl md:text-4xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-12 md:py-20 lg:py-28",
    "container": "px-4 md:px-8 lg:px-12",
    "card": "p-5 md:p-8",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#f5f0e1]",
      "secondary": "bg-[#3d2b1f]",
      "accent": [
        "bg-[#2d4a3e]",
        "bg-[#8b7355]",
        "bg-[#5c4033]"
      ]
    },
    "text": {
      "primary": "text-[#3d2b1f]",
      "secondary": "text-[#2d4a3e]",
      "muted": "text-[#8b7355]/70"
    },
    "button": {
      "primary": "bg-[#3d2b1f] text-[#f5f0e1] border border-[#8b7355]/60",
      "secondary": "bg-[#2d4a3e] text-[#f5f0e1] border border-[#2d4a3e]/60"
    }
  },
  "forbidden": {
    "classes": [
      "bg-[#0a0a0a]",
      "bg-black",
      "text-[#ff00ff]",
      "text-[#00ffff]",
      "shadow-[0_0_",
      "bg-[#ff",
      "bg-[#00ff",
      "text-pink-",
      "text-cyan-",
      "text-purple-",
      "neon",
      "glow"
    ],
    "patterns": [
      "^shadow-\\[0_0_\\d+px_rgba",
      "^bg-\\[#(?:ff|00ff)",
      "^text-(?:pink|cyan|purple)-"
    ],
    "reasons": {
      "bg-black": "Dark Academia uses warm browns, not cold black",
      "text-[#ff00ff]": "Dark Academia uses muted earth tones, not neon colors",
      "shadow-[0_0_": "Dark Academia uses subtle traditional shadows, not neon glow"
    }
  },
  "required": {
    "button": [
      "rounded",
      "font-serif",
      "border",
      "transition-all",
      "duration-300",
      "ease-in-out"
    ],
    "card": [
      "rounded",
      "bg-[#f5f0e1]",
      "border",
      "border-[#8b7355]/30",
      "shadow-sm"
    ],
    "input": [
      "rounded",
      "border",
      "border-[#8b7355]/30",
      "bg-[#f5f0e1]/80",
      "text-[#3d2b1f]",
      "font-serif",
      "focus:border-[#8b7355]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Dark Academia 全局样式 */

:root {
  --da-brown: #3d2b1f;
  --da-green: #2d4a3e;
  --da-gold: #8b7355;
  --da-cream: #f5f0e1;
  --da-dark: #5c4033;
}

/* 纸张质感 */
.da-parchment {
  background-color: var(--da-cream);
  background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100' height='100' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
}

/* 皮革质感 */
.da-leather {
  background-color: var(--da-brown);
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.3);
}

/* 书脊装饰 */
.da-spine {
  border-left: 4px solid var(--da-gold);
  padding-left: 1rem;
}

/* 古典分割线 */
.da-divider {
  border: none;
  height: 1px;
  background: linear-gradient(
    to right,
    transparent,
    var(--da-gold),
    transparent
  );
  margin: 2rem 0;
}
@keyframes dark-academia-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes dark-academia-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.dark-academia-card {
  position: relative;
  overflow: hidden;
}

.dark-academia-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(61, 43, 31, 0.05), transparent);
  pointer-events: none;
}

.dark-academia-card:hover::before {
  opacity: 1;
}

.dark-academia-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(61, 43, 31, 0.08);
}

.dark-academia-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.dark-academia-animate-in {
  animation: dark-academia-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 44,
  "contrast": {
    "score": 30,
    "ratio": 4.04,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#3d2b1f",
        "bg": "#f5f0e1",
        "ratio": 11.79,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#2d4a3e",
        "bg": "#f5f0e1",
        "ratio": 8.53,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#8b7355",
        "bg": "#f5f0e1",
        "ratio": 3.94,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#3d2b1f",
        "bg": "#3d2b1f",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#2d4a3e",
        "bg": "#3d2b1f",
        "ratio": 1.38,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#f5f0e1",
        "bg": "#3d2b1f",
        "ratio": 11.79,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#3d2b1f",
        "bg": "#2d4a3e",
        "ratio": 1.38,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#2d4a3e",
        "bg": "#2d4a3e",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#3d2b1f",
        "bg": "#8b7355",
        "ratio": 2.99,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#2d4a3e",
        "bg": "#8b7355",
        "ratio": 2.17,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#3d2b1f",
        "bg": "#5c4033",
        "ratio": 1.43,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#2d4a3e",
        "bg": "#5c4033",
        "ratio": 1.03,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 77,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif tracking-wide",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
