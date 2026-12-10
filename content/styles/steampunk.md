# Steampunk（蒸汽朋克）

- **Slug**: `steampunk`
- **类型**: visual · **分类**: retro
- **关键词**: 蒸汽朋克、维多利亚、齿轮、黄铜、机械、复古未来
- **在线 Demo**: https://www.stylekit.top/zh/styles/steampunk

## 定位与设计哲学

维多利亚时代工业机械美学，黄铜与铜质金属元素、齿轮机关装饰、蒸汽管道铆钉细节。适合复古科幻、工业风格、创意展示项目。

> Victorian-era industrial machinery aesthetics with brass and copper metallic elements, gear mechanism decorations, and steam pipe rivet details. Ideal for retro sci-fi, industrial style, and creative showcase projects.

Steampunk 风格源自维多利亚时代工业革命的美学想象，通过黄铜/铜质金属质感、齿轮机关元素和精密的机械细节创造复古未来感。

核心理念：
- 金属质感：黄铜与铜质为核心色调，呈现温暖的金属光泽
- 机械装饰：齿轮、管道、铆钉等工业元素融入界面设计
- 维多利亚优雅：使用衬线字体和装饰性边框保持古典优雅
- 做旧纹理：深棕色背景与泛黄纸张色营造年代感

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

STYLE: Steampunk
TYPE: Victorian industrial machinery aesthetic

## 必须遵守

- 背景使用深棕色 bg-[#3d2b1f] 或 bg-[#2a1f15]
- 使用 shadow-[0_0_15px_rgba(181,166,66,0.3)] 创造黄铜光泽效果
- 边框使用铜色调 border border-[#b87333]/50
- 文字使用奶油色 text-[#f5f0e1] 或黄铜色 text-[#b5a642]
- 使用装饰性边框和铆钉样式圆点元素
- 按钮使用黄铜色渐变 bg-gradient-to-b from-[#b5a642] to-[#8a7d32]
- 使用 font-serif 衬线字体体现维多利亚风格

## 绝对禁止

- 禁止使用纯白色背景或现代极简风格
- 禁止使用霓虹色或高饱和度荧光色
- 禁止使用扁平无质感的设计
- 禁止使用现代无衬线字体作为标题
- 禁止使用过大圆角 rounded-2xl, rounded-3xl
- 禁止使用冷色调蓝色/紫色作为主色

COLOR RULES:
- Primary: Brass (#b5a642)
- Secondary: Copper (#b87333)
- Background: Dark Brown (#2a1f15, #3d2b1f)
- Text: Cream (#f5f0e1)
- Iron accent: (#4a4a4a)

SPECIAL EFFECTS:
- Corner rivet decorations (small brass circles)
- Metallic inset shadows for depth
- Warm glow on hover interactions
- Gradient overlays for metal texture

## Animation & Interaction Rules

- Clockwork Grind: 动效节奏短促且线性，模拟齿轮和杠杆的机械咬合，不做柔软回弹。
- Steam Release: active 时执行干脆下沉并压平阴影，释放时恢复黄铜高光，形成短促阀门反馈。
- Rivet Glint: 铆钉使用滑动渐变制造慢速反光流转，强调金属工艺细节。
- Brass Oxidation: hover 时深棕底色略加深，黄铜描边与文本同步提亮，拉开材质对比。

## 必须遵循（Do）

- 背景使用深棕色 bg-[#3d2b1f] 或 bg-[#2a1f15]
- 使用 shadow-[0_0_15px_rgba(181,166,66,0.3)] 创造黄铜光泽效果
- 边框使用铜色调 border border-[#b87333]/50
- 文字使用奶油色 text-[#f5f0e1] 或黄铜色 text-[#b5a642]
- 使用装饰性边框和铆钉样式圆点元素
- 按钮使用黄铜色渐变 bg-gradient-to-b from-[#b5a642] to-[#8a7d32]
- 使用 font-serif 衬线字体体现维多利亚风格

## 绝对禁止（Don't）

- 禁止使用纯白色背景或现代极简风格
- 禁止使用霓虹色或高饱和度荧光色
- 禁止使用扁平无质感的设计
- 禁止使用现代无衬线字体作为标题
- 禁止使用过大圆角 rounded-2xl, rounded-3xl
- 禁止使用冷色调蓝色/紫色作为主色

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#b87333]/40",
    "radius": "rounded",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_0_8px_rgba(181,166,66,0.2)]",
    "md": "shadow-[0_0_15px_rgba(181,166,66,0.3)]",
    "lg": "shadow-[0_0_25px_rgba(181,166,66,0.4)]",
    "none": "shadow-none",
    "hover": "shadow-[0_0_20px_rgba(184,115,51,0.4)]",
    "focus": "shadow-[0_0_12px_rgba(181,166,66,0.25)]",
    "colored": {
      "brass": "shadow-[0_0_15px_rgba(181,166,66,0.3)]",
      "copper": "shadow-[0_0_15px_rgba(184,115,51,0.3)]",
      "iron": "shadow-[0_2px_8px_rgba(0,0,0,0.4)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300",
    "active": "active:scale-95",
    "hoverScale": "hover:shadow-[0_0_25px_rgba(181,166,66,0.5)]"
  },
  "typography": {
    "heading": "font-serif font-bold",
    "body": "font-serif",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-8xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-16 md:py-24",
    "container": "px-4 md:px-8",
    "card": "p-6",
    "gap": {
      "sm": "gap-4",
      "md": "gap-6",
      "lg": "gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#2a1f15]",
      "secondary": "bg-[#3d2b1f]",
      "accent": [
        "bg-[#b5a642]",
        "bg-[#b87333]",
        "bg-[#4a4a4a]"
      ]
    },
    "text": {
      "primary": "text-[#f5f0e1]",
      "secondary": "text-[#b5a642]",
      "muted": "text-[#b87333]/70"
    },
    "button": {
      "primary": "bg-gradient-to-b from-[#b5a642] to-[#8a7d32] text-[#2a1f15]",
      "secondary": "bg-transparent text-[#b87333] border-2 border-[#b87333]",
      "danger": "bg-gradient-to-b from-[#8b2500] to-[#5a1800] text-[#f5f0e1] shadow-[0_0_10px_rgba(139,37,0,0.3)]"
    }
  },
  "forbidden": {
    "classes": [
      "bg-white",
      "bg-gray-50",
      "bg-slate-50",
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "text-cyan-400",
      "text-fuchsia-500",
      "rounded-2xl",
      "rounded-3xl"
    ],
    "patterns": [
      "^bg-white",
      "^bg-gray-[1-3]",
      "^bg-slate-[1-3]",
      "^shadow-(?!\\[)",
      "^rounded-[23]xl",
      "^text-cyan",
      "^text-fuchsia",
      "^bg-cyan",
      "^bg-fuchsia"
    ],
    "reasons": {
      "bg-white": "Steampunk uses dark brown backgrounds only",
      "shadow-md": "Use warm brass glow shadows: shadow-[0_0_15px_rgba(181,166,66,0.3)]",
      "rounded-2xl": "Keep corners subtle (rounded or rounded-lg max)",
      "text-cyan-400": "Use warm brass/copper tones, not neon colors"
    }
  },
  "required": {
    "button": [
      "rounded",
      "font-serif",
      "uppercase",
      "tracking-wider",
      "transition-all",
      "duration-300"
    ],
    "card": [
      "bg-[#2a1f15]",
      "border-2",
      "border-[#b87333]/40",
      "rounded"
    ],
    "input": [
      "bg-[#2a1f15]",
      "border-2",
      "border-[#b87333]/30",
      "rounded",
      "text-[#f5f0e1]",
      "font-serif",
      "focus:border-[#b5a642]",
      "focus:shadow-[0_0_12px_rgba(181,166,66,0.25)]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Steampunk Global Styles */
@layer base {
  body {
    @apply bg-[#2a1f15] text-[#f5f0e1] antialiased;
  }

  h1, h2, h3 {
    font-family: Georgia, 'Times New Roman', serif;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.4);
  }

  ::selection {
    @apply bg-[#b5a642] text-[#2a1f15];
  }
}

@keyframes gear-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
/* Steampunk Design Tokens */
:root {
  --steampunk-primary: #b5a642;
  --steampunk-secondary: #3d2b1f;
  --steampunk-accent: #b87333;
  --steampunk-glow: rgba(181, 166, 66, 0.3);
}

.steampunk-card {
  position: relative;
  overflow: hidden;
}

.steampunk-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(181, 166, 66, 0.05), transparent);
  pointer-events: none;
}

.steampunk-card:hover::before {
  opacity: 1;
}

.steampunk-gradient {
  background: linear-gradient(135deg, #b5a642, #b87333);
}

.steampunk-gradient-text {
  background: linear-gradient(135deg, #b5a642, #b87333);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.steampunk-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(181, 166, 66, 0.08);
}

.steampunk-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.steampunk-animate-in {
  animation: steampunk-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 59,
  "contrast": {
    "score": 46,
    "ratio": 5.59,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#f5f0e1",
        "bg": "#2a1f15",
        "ratio": 14.12,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#b5a642",
        "bg": "#2a1f15",
        "ratio": 6.51,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#b87333",
        "bg": "#2a1f15",
        "ratio": 4.24,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#f5f0e1",
        "bg": "#3d2b1f",
        "ratio": 11.79,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#b5a642",
        "bg": "#3d2b1f",
        "ratio": 5.43,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#f5f0e1",
        "bg": "#b5a642",
        "ratio": 2.17,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#b5a642",
        "bg": "#b5a642",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#f5f0e1",
        "bg": "#b87333",
        "ratio": 3.33,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#b5a642",
        "bg": "#b87333",
        "ratio": 1.53,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#f5f0e1",
        "bg": "#4a4a4a",
        "ratio": 7.78,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#b5a642",
        "bg": "#4a4a4a",
        "ratio": 3.59,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 90,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif font-bold",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
