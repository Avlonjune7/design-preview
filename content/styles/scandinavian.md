# Scandinavian Minimalism（北欧极简风）

- **Slug**: `scandinavian`
- **类型**: visual · **分类**: minimal
- **关键词**: 北欧、斯堪的纳维亚、Hygge、木质、自然、温暖、留白、舒适
- **在线 Demo**: https://www.stylekit.top/zh/styles/scandinavian

## 定位与设计哲学

源自北欧的温暖极简设计，强调自然材质、舒适留白、木质色调和Hygge生活美学，营造宁静温馨的视觉体验。

> Warm minimalist design rooted in Scandinavian tradition, emphasizing natural materials, generous whitespace, wood tones, and Hygge living aesthetics for a serene, cozy visual experience.

北欧极简风（Scandinavian Minimalism）源自丹麦、瑞典、挪威、芬兰等北欧国家的设计传统。

核心理念：
- 少即是多：每个元素都有存在的理由
- 自然连接：使用木材、亚麻等自然材质的色调
- Hygge 精神：营造温馨、舒适、幸福的氛围
- 功能之美：实用性与美感的完美平衡
- 光的崇拜：大量留白模拟北欧的自然光线

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

You are designing in Scandinavian Minimalism style.
- Use warm neutral tones: birch white #f5f0eb, charcoal #3d3d3d, wool gray #d4cdc5
- Accent with natural colors: pine green #5a7a6b, fjord blue #7ba0b8
- Font weights: extralight and light only
- Generous whitespace and breathing room
- Subtle borders and transitions
- No bright colors, no heavy shadows
- Lowercase text for a calm, approachable feel

## 绝对禁止

- 禁止使用高饱和度的鲜艳色彩
- 禁止使用粗重的边框和阴影
- 禁止密集排列元素，保持充分留白
- 禁止使用装饰性字体或过大字号
- 禁止弹跳、回弹或快速 scale 动效
- 禁止使用强烈按压反馈（active 仅允许细微明暗变化）

## 必须遵守

- 使用温暖的灰白色背景 bg-[#f5f0eb]
- 选择自然木质色系 text-[#a89279]
- 大量留白创造呼吸感 py-28 px-6
- 使用细腻的字重 font-extralight font-light
- 极简的边框和分隔 border-[#d4cdc5]/40
- 平滑缓慢的过渡动画 transition-colors duration-500
- 交互以亮度和色温微调为主，模拟羊毛和木材的温润触感
- 悬停提示优先使用边框或背景的细微变化，避免强阴影和明显位移
- 次级文本在 hover 时缓慢提亮，强化排版呼吸感

## Animation & Interaction Rules

- Warm Texture: 动效应传达天然材质触感，优先亮度/色温微调，避免弹跳与缩放。
- Morning Fog: 过渡建议使用 duration-700 + ease-in-out，像晨雾散去般缓慢显现。
- Silent Elevation: hover 提示优先边框和底色细微变化，阴影保持极轻或省略。
- No Impact: active 状态仅做轻微明暗反馈，不做明显形变。

## 必须遵循（Do）

- 使用温暖的灰白色背景 bg-[#f5f0eb]
- 选择自然木质色系 text-[#a89279]
- 大量留白创造呼吸感 py-28 px-6
- 使用细腻的字重 font-extralight font-light
- 极简的边框和分隔 border-[#d4cdc5]/40
- 平滑缓慢的过渡动画 transition-colors duration-500
- 交互以亮度和色温微调为主，模拟羊毛和木材的温润触感
- 悬停提示优先使用边框或背景的细微变化，避免强阴影和明显位移
- 次级文本在 hover 时缓慢提亮，强化排版呼吸感

## 绝对禁止（Don't）

- 禁止使用高饱和度的鲜艳色彩
- 禁止使用粗重的边框和阴影
- 禁止密集排列元素，保持充分留白
- 禁止使用装饰性字体或过大字号
- 禁止弹跳、回弹或快速 scale 动效
- 禁止使用强烈按压反馈（active 仅允许细微明暗变化）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#d4cdc5]/40",
    "radius": "rounded-sm",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-sm",
    "md": "shadow-md",
    "lg": "shadow-lg",
    "none": "shadow-none",
    "hover": "hover:shadow-md",
    "focus": "focus:ring-2 focus:ring-[#5a7a6b]/30",
    "colored": {
      "green": "shadow-[0_4px_14px_rgba(90,122,107,0.15)]",
      "blue": "shadow-[0_4px_14px_rgba(123,160,184,0.15)]"
    }
  },
  "interaction": {
    "transition": "transition-colors duration-500",
    "active": "active:scale-[0.98]"
  },
  "typography": {
    "heading": "font-light tracking-wide",
    "body": "font-light",
    "mono": "font-mono font-light",
    "sizes": {
      "hero": "text-3xl md:text-5xl lg:text-7xl",
      "h1": "text-2xl md:text-4xl",
      "h2": "text-xl md:text-3xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-20 md:py-28 lg:py-36",
    "container": "px-6 md:px-12 lg:px-20",
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-4",
      "md": "gap-8",
      "lg": "gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#f5f0eb]",
      "secondary": "bg-white/60",
      "accent": [
        "bg-[#5a7a6b]/10",
        "bg-[#7ba0b8]/10",
        "bg-[#c9a88c]/10"
      ]
    },
    "text": {
      "primary": "text-[#3d3d3d]",
      "secondary": "text-[#a89279]",
      "muted": "text-[#d4cdc5]"
    },
    "button": {
      "primary": "bg-[#3d3d3d] text-[#f5f0eb]",
      "secondary": "bg-transparent border border-[#d4cdc5] text-[#3d3d3d]",
      "danger": "bg-[#c17767] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "bg-black",
      "bg-gray-900",
      "bg-slate-900",
      "font-black",
      "font-extrabold",
      "font-bold",
      "border-4",
      "border-[3px]",
      "border-[4px]",
      "shadow-[4px_4px",
      "shadow-[8px_8px",
      "rounded-none",
      "rounded-3xl",
      "rounded-full",
      "text-5xl",
      "text-6xl",
      "text-7xl",
      "text-8xl"
    ],
    "patterns": [
      "^bg-(?:black|gray-9|slate-9)",
      "^font-(?:black|extrabold|bold)$",
      "^border-(?:[3-9]|\\d{2})",
      "^shadow-\\[\\d+px_\\d+px_0"
    ],
    "reasons": {
      "bg-black": "Scandinavian style uses warm neutral backgrounds, not pure black",
      "font-black": "Only light and extralight font weights allowed for calm aesthetic",
      "border-4": "Borders must be subtle and thin",
      "rounded-none": "Use rounded-sm for gentle softness"
    }
  },
  "required": {
    "button": [
      "transition-all",
      "duration-200"
    ],
    "card": [
      "rounded-lg",
      "transition-all"
    ],
    "input": [
      "bg-white",
      "focus:outline-none",
      "focus:border-[#5a7a6b]",
      "focus:ring-1",
      "focus:ring-[#5a7a6b]/20"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Scandinavian Minimalism */
:root {
  --scandinavian-bg: #f5f0eb;
  --scandinavian-text: #3d3d3d;
  --scandinavian-muted: #a89279;
  --scandinavian-accent: #5a7a6b;
  --scandinavian-border: #d4cdc5;
}
@keyframes scandinavian-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes scandinavian-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.scandinavian-card {
  position: relative;
  overflow: hidden;
}

.scandinavian-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(61, 61, 61, 0.05), transparent);
  pointer-events: none;
}

.scandinavian-card:hover::before {
  opacity: 1;
}

.scandinavian-gradient {
  background: linear-gradient(135deg, #3d3d3d, #5a7a6b);
}

.scandinavian-gradient-text {
  background: linear-gradient(135deg, #3d3d3d, #5a7a6b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.scandinavian-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(61, 61, 61, 0.08);
}

.scandinavian-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.scandinavian-animate-in {
  animation: scandinavian-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 45,
  "contrast": {
    "score": 31,
    "ratio": 3.83,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#3d3d3d",
        "bg": "#f5f0eb",
        "ratio": 9.59,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#a89279",
        "bg": "#f5f0eb",
        "ratio": 2.63,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#d4cdc5",
        "bg": "#f5f0eb",
        "ratio": 1.39,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#f5f0eb",
        "bg": "#3d3d3d",
        "ratio": 9.59,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#3d3d3d",
        "bg": "#5a7a6b",
        "ratio": 2.29,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#a89279",
        "bg": "#5a7a6b",
        "ratio": 1.59,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#3d3d3d",
        "bg": "#7ba0b8",
        "ratio": 3.91,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#a89279",
        "bg": "#7ba0b8",
        "ratio": 1.07,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#3d3d3d",
        "bg": "#c9a88c",
        "ratio": 4.89,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#a89279",
        "bg": "#c9a88c",
        "ratio": 1.34,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 77,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-light tracking-wide",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
