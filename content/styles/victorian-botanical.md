# Victorian Botanical（维多利亚植物）

- **Slug**: `victorian-botanical`
- **类型**: visual · **分类**: retro
- **关键词**: 维多利亚、植物、插画、花卉、自然、线描、博物馆
- **在线 Demo**: https://www.stylekit.top/zh/styles/victorian-botanical

## 定位与设计哲学

维多利亚时代植物学插画风格，精细的线描植物、花卉纹饰、自然历史博物馆的优雅。暗绿与金色的经典搭配。

> Victorian-era botanical illustration style with delicate line-drawn plants, floral ornaments, and the elegance of a natural history museum. A classic pairing of dark green and gold.

Victorian Botanical（维多利亚植物学）风格源于19世纪英国维多利亚时代的自然历史研究热潮。当时的植物学家和插画师用精细的线描记录世界各地的植物标本，这些插画不仅是科学文献，更是艺术珍品。

核心理念：
- 精细线描：如同铜版画般的精确线条，每一笔都承载着科学家的严谨态度
- 自然历史美学：博物馆标本室的沉稳与优雅，知识与美的统一
- 暗绿与金色：维多利亚时代室内设计的经典配色，深沉而富有层次
- 纸质质感：仿旧羊皮纸的温暖底色，赋予数字界面以历史厚重感

这种风格适用于博物馆、图书馆、茶叶品牌、植物园、高端文具和自然主题的文化产品。它将维多利亚时代对自然世界的敬畏转化为当代设计语言，在数字界面中重现那个黄金时代的精致与克制。

设计时应注重细节的雕琢而非视觉冲击，让每一个元素都像植物标本一样精心安排，在看似低调的表面之下蕴含丰富的信息层次。

## 官方设计系统完整规范（aiRules）

你是一位专精于 Victorian Botanical（维多利亚植物）设计风格的前端开发专家。生成的所有代码都必须严格遵守以下约束：

## 绝对禁止

- 禁止使用霓虹色或高饱和度荧光色
- 禁止使用纯黑背景或深色主题
- 禁止使用粗犷的无衬线字体作为标题
- 禁止使用渐变背景或彩虹色彩
- 禁止使用动感十足的动画效果

## 必须遵守

- 使用暗绿 #2d4a2d 作为主色调，搭配金色 #8b6914 强调元素
- 背景使用仿旧纸色 bg-[#faf5ef]，营造羊皮纸质感
- 使用衬线字体 font-serif，标题添加 tracking-wide 字间距
- 边框使用细线风格 border border-[#2d4a2d]/30，呼应线描插画
- 圆角保持适度 rounded-lg，不使用全圆角
- 阴影使用暖色调 shadow-[0_2px_8px_rgba(45,74,45,0.1)]
- 添加精细的装饰线条和分隔元素
- 交互状态使用金色高亮 hover:border-[#8b6914]

## 配色方案

主色：
- 暗绿色：#2d4a2d
- 仿旧纸色：#faf5ef
- 金色：#8b6914
- 干玫瑰色：#6b3a3a
- 蕨绿色：#3d5c3d

## 特殊元素

- 精细的装饰分隔线
- 衬线字体的斜体（italic）用于学名标注
- tracking-wide 与 tracking-[0.3em] 用于标签
- 微妙的纸张纹理背景

## 动效与交互规则

- 标本静止（Specimen Stillness）：标本是被钉在纸面上的，严禁使用任何 `hover:-translate-y`（上浮）效果。交互必须保持在二维平面上，仅通过颜色与细微的光影变化来传达。
- 放大镜检视（Magnifying Inspection）：悬停卡片时，内部的标题、首字母或插图可以有非常缓慢的内部放大（如 `group-hover:scale-105`），模拟学者手持放大镜仔细观察标本的视觉体验。
- 镀金显影（Gilded Reveal）：交互时，暗绿色文字或极其纤细的边框应当以极其缓慢的速度（`duration-700`）过渡到古典金色（`#8b6914`），模拟书页上的金箔在烛光下反射的效果。
- 墨痕加深（Ink Deepening）：点击（`:active`）时不要缩小，而是通过加深文字颜色或背景的纸张颜色，模拟用蘸水笔在旧纸上重重落笔做下标记的质感。

## 必须遵循（Do）

- 使用暗绿 #2d4a2d 作为主色调，搭配金色 #8b6914 强调元素
- 背景使用仿旧纸色 bg-[#faf5ef]，营造羊皮纸质感
- 使用衬线字体 font-serif，标题添加 tracking-wide 字间距
- 边框使用细线风格 border border-[#2d4a2d]/30，呼应线描插画
- 圆角保持适度 rounded-lg，不使用全圆角
- 阴影使用暖色调 shadow-[0_2px_8px_rgba(45,74,45,0.1)]
- 添加精细的装饰线条和分隔元素
- 交互状态使用金色高亮 hover:border-[#8b6914]

## 绝对禁止（Don't）

- 禁止使用霓虹色或高饱和度荧光色
- 禁止使用纯黑背景或深色主题
- 禁止使用粗犷的无衬线字体作为标题
- 禁止使用渐变背景或彩虹色彩
- 禁止使用动感十足的动画效果

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#2d4a2d]/20",
    "radius": "rounded-lg",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_1px_4px_rgba(45,74,45,0.06)]",
    "md": "shadow-[0_2px_8px_rgba(45,74,45,0.1)]",
    "lg": "shadow-[0_4px_16px_rgba(45,74,45,0.12)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_4px_12px_rgba(139,105,20,0.12)]",
    "focus": "focus:shadow-[0_0_0_2px_rgba(139,105,20,0.1)]",
    "colored": {
      "gold": "shadow-[0_2px_12px_rgba(139,105,20,0.15)]",
      "green": "shadow-[0_2px_12px_rgba(45,74,45,0.12)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300",
    "active": "active:scale-[0.98]",
    "hoverOpacity": "hover:border-[#8b6914]/40"
  },
  "typography": {
    "heading": "font-serif tracking-wide",
    "body": "font-serif",
    "mono": "font-mono text-sm",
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
    "section": "py-12 md:py-20 lg:py-28",
    "container": "px-4 md:px-8 lg:px-12",
    "card": "p-5 md:p-6",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#faf5ef]",
      "secondary": "bg-[#f4ede3]",
      "accent": [
        "bg-[#2d4a2d]",
        "bg-[#8b6914]",
        "bg-[#6b3a3a]"
      ]
    },
    "text": {
      "primary": "text-[#2d4a2d]",
      "secondary": "text-[#8b6914]",
      "muted": "text-[#2d4a2d]/50"
    },
    "button": {
      "primary": "bg-[#2d4a2d] text-[#faf5ef] border border-[#8b6914]/60",
      "secondary": "bg-[#faf5ef] text-[#2d4a2d] border border-[#2d4a2d]/20"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-full",
      "bg-black",
      "bg-gray-900",
      "text-[#ff00ff]",
      "text-[#00ffff]",
      "text-[#ff6b6b]",
      "bg-gradient-to-r",
      "bg-gradient-to-br",
      "shadow-xl",
      "shadow-2xl",
      "font-sans",
      "neon",
      "glow"
    ],
    "patterns": [
      "^bg-(?:black|gray-9)",
      "^bg-gradient",
      "^shadow-(?:xl|2xl)",
      "^text-\\[#(?:ff00ff|00ffff)"
    ],
    "reasons": {
      "rounded-full": "Victorian Botanical uses restrained rounded-lg corners, not pill shapes",
      "bg-black": "Victorian Botanical uses warm cream backgrounds, not dark themes",
      "bg-gradient-to-r": "Victorian Botanical uses flat, parchment-like backgrounds without gradients",
      "shadow-xl": "Victorian Botanical uses subtle, warm-toned shadows only",
      "font-sans": "Victorian Botanical requires serif typography for headings"
    }
  },
  "required": {
    "button": [
      "rounded-sm",
      "font-serif",
      "tracking-wide",
      "border-2",
      "transition-all",
      "duration-300"
    ],
    "card": [
      "bg-[#faf5ef]",
      "border-2",
      "border-[#2d4a2d]/40",
      "rounded-sm"
    ],
    "input": [
      "bg-[#faf5ef]",
      "border-2",
      "border-[#2d4a2d]/30",
      "rounded-sm",
      "text-[#2d4a2d]",
      "focus:border-[#8b6914]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Victorian Botanical 全局样式 */

:root {
  --vb-green: #2d4a2d;
  --vb-cream: #faf5ef;
  --vb-gold: #8b6914;
  --vb-rose: #6b3a3a;
  --vb-fern: #3d5c3d;
}

/* 羊皮纸背景纹理 */
.vb-parchment {
  background-color: var(--vb-cream);
  background-image:
    radial-gradient(ellipse at 20% 50%, rgba(139, 105, 20, 0.03) 0%, transparent 50%),
    radial-gradient(ellipse at 80% 50%, rgba(45, 74, 45, 0.03) 0%, transparent 50%);
}

/* 精细装饰线 */
.vb-ornament-line {
  height: 1px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    var(--vb-gold) 20%,
    var(--vb-gold) 80%,
    transparent 100%
  );
  opacity: 0.4;
}

/* 标本标签风格 */
.vb-specimen-label {
  font-family: Georgia, "Times New Roman", serif;
  border: 1px solid rgba(45, 74, 45, 0.2);
  padding: 0.75rem 1rem;
  background: var(--vb-cream);
  font-style: italic;
}

/* 金色强调文字 */
.vb-gold-text {
  color: var(--vb-gold);
  font-family: Georgia, "Times New Roman", serif;
  letter-spacing: 0.05em;
}
@keyframes victorian-botanical-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes victorian-botanical-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.victorian-botanical-card {
  position: relative;
  overflow: hidden;
}

.victorian-botanical-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(45, 74, 45, 0.05), transparent);
  pointer-events: none;
}

.victorian-botanical-card:hover::before {
  opacity: 1;
}

.victorian-botanical-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(45, 74, 45, 0.08);
}

.victorian-botanical-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.victorian-botanical-animate-in {
  animation: victorian-botanical-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 53,
  "contrast": {
    "score": 43,
    "ratio": 4.47,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#2d4a2d",
        "bg": "#faf5ef",
        "ratio": 9.1,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#8b6914",
        "bg": "#faf5ef",
        "ratio": 4.69,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#2d4a2d",
        "bg": "#faf5ef",
        "ratio": 9.1,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#2d4a2d",
        "bg": "#f4ede3",
        "ratio": 8.49,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#8b6914",
        "bg": "#f4ede3",
        "ratio": 4.38,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#faf5ef",
        "bg": "#2d4a2d",
        "ratio": 9.1,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#2d4a2d",
        "bg": "#2d4a2d",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#8b6914",
        "bg": "#2d4a2d",
        "ratio": 1.94,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#2d4a2d",
        "bg": "#8b6914",
        "ratio": 1.94,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#8b6914",
        "bg": "#8b6914",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#2d4a2d",
        "bg": "#6b3a3a",
        "ratio": 1.08,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#8b6914",
        "bg": "#6b3a3a",
        "ratio": 1.8,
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
