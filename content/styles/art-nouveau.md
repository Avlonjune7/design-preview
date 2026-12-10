# Art Nouveau（新艺术运动风）

- **Slug**: `art-nouveau`
- **类型**: visual · **分类**: retro
- **关键词**: 新艺术、有机曲线、藤蔓、花卉、穆夏、装饰线条
- **在线 Demo**: https://www.stylekit.top/zh/styles/art-nouveau

## 定位与设计哲学

源自19世纪末的有机曲线美学，以流动的藤蔓纹样、自然花卉元素、Mucha风格海报装饰和优雅的衬线字体为特征，传递自然与艺术的和谐统一。

> Organic curve aesthetics from the late 19th century, characterized by flowing vine patterns, natural floral elements, Mucha-style poster decorations, and elegant serif typography -- conveying the harmony of nature and art.

Art Nouveau（新艺术运动）是19世纪末至20世纪初的国际性艺术运动，以自然界的有机形态为灵感，将装饰艺术推向极致。

核心理念：
- 有机曲线：受植物和花卉启发的流动线条
- 自然统一：艺术与自然的和谐融合
- 整体设计：从建筑到家具到海报的统一美学
- 装饰之美：精致的装饰纹样赋予功能性物品以艺术价值
- 生长律动：交互应如植物生长般缓慢、柔和、有机

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Art Nouveau 设计风格的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止使用生硬的直角和几何形状
- 禁止使用霓虹或高饱和度的现代色彩
- 禁止使用粗犷的无装饰设计
- 禁止使用现代无衬线字体作为标题
- 禁止使用短促生硬的 duration-150 或 duration-200

## 必须遵守

- 使用有机曲线和流动线条
- 采用深绿、金色、象牙白为主色调
- 添加藤蔓、花卉等自然装饰元素
- 使用衬线或装饰性字体
- 保持优雅精致的整体质感
- 圆润的边角和柔和的过渡
- 使用 duration-500 或 duration-700 配合 ease-in-out 表现自然律动
- 悬停时光晕柔和扩散（shadow 变大变柔和）
- 装饰元素在悬停时轻微放大或旋转，像花朵绽放

## Animation & Interaction Rules

- Organic Flow: 动画必须像植物生长一样自然流动。使用 duration-500 或 duration-700 配合平滑的 ease-in-out。
- Soft Glow: 悬停时光晕应该柔和地向外扩散（shadow 从小变大、从浅变深），不要使用生硬的位移。
- Decorative Flourishes: 装饰元素在悬停时产生轻微的放大或旋转（scale(1.1) rotate(5deg)），像花朵绽放。
- Radial Highlight: 卡片悬停时用 radial-gradient 伪元素产生角落光晕（opacity 0 -> 100）。
- Gentle Float: 卡片悬停时微微上浮 -translate-y-1，配合阴影扩散。

## 配色

主色调：
- 深绿: #2d5016
- 金色: #c9a227
- 象牙白: #f5f0e1
- 紫藤: #8b6db5

## 特殊元素

- 有机曲线 SVG 装饰
- 藤蔓和花卉图案
- 金色边框和光晕
- 优雅的渐变过渡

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

- 使用有机曲线和流动线条
- 采用深绿、金色、象牙白为主色调
- 添加藤蔓、花卉等自然装饰元素
- 使用衬线或装饰性字体
- 保持优雅精致的整体质感
- 圆润的边角和柔和的过渡
- 使用 duration-500 或 duration-700 配合 ease-in-out 表现自然律动
- 悬停时光晕柔和扩散（shadow 变大变柔和）
- 装饰元素在悬停时轻微放大或旋转，像花朵绽放

## 绝对禁止（Don't）

- 禁止使用生硬的直角和几何形状
- 禁止使用霓虹或高饱和度的现代色彩
- 禁止使用粗犷的无装饰设计
- 禁止使用现代无衬线字体作为标题
- 禁止使用短促生硬的 duration-150 或 duration-200

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#c9a227]/60",
    "radius": "rounded-2xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-sm",
    "md": "shadow-md",
    "lg": "shadow-lg",
    "none": "shadow-none",
    "hover": "hover:shadow-lg",
    "focus": "focus:shadow-[0_0_12px_rgba(201,162,39,0.3)]",
    "colored": {
      "gold": "shadow-[0_4px_20px_rgba(201,162,39,0.2)]",
      "green": "shadow-[0_4px_20px_rgba(45,80,22,0.15)]",
      "wisteria": "shadow-[0_4px_20px_rgba(139,109,181,0.2)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-in-out",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-105",
    "hoverTranslate": "hover:-translate-y-1"
  },
  "typography": {
    "heading": "font-serif tracking-wide",
    "body": "font-serif",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-8xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-4xl",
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
      "secondary": "bg-[#e8dcc8]",
      "accent": [
        "bg-[#2d5016]",
        "bg-[#c9a227]",
        "bg-[#8b6db5]"
      ]
    },
    "text": {
      "primary": "text-[#2d5016]",
      "secondary": "text-[#c9a227]",
      "muted": "text-[#2d5016]/60"
    },
    "button": {
      "primary": "bg-[#2d5016] text-[#f5f0e1] border-2 border-[#c9a227]",
      "secondary": "bg-[#f5f0e1] text-[#2d5016] border-2 border-[#2d5016]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "bg-black",
      "bg-gray-900",
      "bg-[#0a0a1a]",
      "text-[#ff00ff]",
      "text-[#00ffff]",
      "shadow-[0_0_16px_rgba(255,0,255",
      "border-[#ff00ff]",
      "border-[#00ffff]",
      "uppercase",
      "font-bold tracking-widest"
    ],
    "patterns": [
      "^bg-(?:black|gray-9|\\[#0a)",
      "^text-\\[#(?:ff00ff|00ffff)",
      "^shadow-\\[0_0_\\d+px_rgba\\((?:255,0,255|0,255,255)",
      "^border-\\[#(?:ff00ff|00ffff)"
    ],
    "reasons": {
      "bg-black": "Art Nouveau uses warm ivory/cream backgrounds, not dark themes",
      "text-[#ff00ff]": "Art Nouveau uses natural greens and golds, not neon colors",
      "rounded-none": "Art Nouveau uses organic curves and rounded shapes",
      "uppercase": "Art Nouveau uses elegant serif typography, not bold uppercase"
    }
  },
  "required": {
    "button": [
      "rounded-full",
      "font-serif",
      "border-2",
      "transition-all",
      "duration-300",
      "ease-in-out"
    ],
    "card": [
      "rounded-2xl",
      "bg-[#f5f0e1]",
      "border-2",
      "border-[#c9a227]/60",
      "shadow-md"
    ],
    "input": [
      "rounded-full",
      "border-2",
      "border-[#c9a227]/40",
      "bg-[#f5f0e1]",
      "text-[#2d5016]",
      "focus:border-[#c9a227]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Art Nouveau 全局样式 */

:root {
  --an-green: #2d5016;
  --an-gold: #c9a227;
  --an-ivory: #f5f0e1;
  --an-wisteria: #8b6db5;
}

/* 有机曲线装饰 */
.an-vine-border {
  border-image: linear-gradient(
    135deg,
    var(--an-gold) 0%,
    var(--an-green) 50%,
    var(--an-gold) 100%
  ) 1;
}

/* 金色发光效果 */
.an-gold-glow {
  box-shadow: 0 0 20px rgba(201, 162, 39, 0.3);
  transition: box-shadow 0.7s ease-in-out;
}

.an-gold-glow:hover {
  box-shadow: 0 0 35px rgba(201, 162, 39, 0.5);
}

/* 花卉背景纹理 */
.an-floral-bg {
  background-image: radial-gradient(
    circle at 20% 80%,
    rgba(139, 109, 181, 0.1) 0%,
    transparent 50%
  ),
  radial-gradient(
    circle at 80% 20%,
    rgba(201, 162, 39, 0.1) 0%,
    transparent 50%
  );
}

/* 装饰元素绽放动画 */
.an-bloom {
  transition: transform 0.7s ease-in-out, opacity 0.7s ease-in-out;
}

.an-bloom:hover {
  transform: scale(1.1) rotate(5deg);
}

/* 衬线标题 */
.an-heading {
  font-family: Georgia, "Times New Roman", serif;
  letter-spacing: 0.05em;
}
@keyframes art-nouveau-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes art-nouveau-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.art-nouveau-card {
  position: relative;
  overflow: hidden;
}

.art-nouveau-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(45, 80, 22, 0.05), transparent);
  pointer-events: none;
}

.art-nouveau-card:hover::before {
  opacity: 1;
}

.art-nouveau-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(45, 80, 22, 0.08);
}

.art-nouveau-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.art-nouveau-animate-in {
  animation: art-nouveau-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 48,
  "contrast": {
    "score": 35,
    "ratio": 4.06,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#2d5016",
        "bg": "#f5f0e1",
        "ratio": 8.12,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#c9a227",
        "bg": "#f5f0e1",
        "ratio": 2.12,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#2d5016",
        "bg": "#f5f0e1",
        "ratio": 8.12,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#2d5016",
        "bg": "#e8dcc8",
        "ratio": 6.83,
        "aa": true,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#c9a227",
        "bg": "#e8dcc8",
        "ratio": 1.79,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#f5f0e1",
        "bg": "#2d5016",
        "ratio": 8.12,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#2d5016",
        "bg": "#2d5016",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#c9a227",
        "bg": "#2d5016",
        "ratio": 3.82,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#2d5016",
        "bg": "#c9a227",
        "ratio": 3.82,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#c9a227",
        "bg": "#c9a227",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#2d5016",
        "bg": "#8b6db5",
        "ratio": 2.18,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#c9a227",
        "bg": "#8b6db5",
        "ratio": 1.75,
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
