# JRPG（日式RPG）

- **Slug**: `jrpg`
- **类型**: visual · **分类**: expressive
- **关键词**: JRPG、角色扮演、游戏UI、幻想、魔法、状态面板
- **在线 Demo**: https://www.stylekit.top/zh/styles/jrpg

## 定位与设计哲学

经典日式 RPG 菜单与对话框美学，斜面边框、渐变背景、状态栏、华丽框架。适合游戏界面、互动叙事、奇幻风格产品。

> Classic Japanese RPG menu and dialogue box aesthetics with beveled borders, gradient backgrounds, status bars, and ornate frames. Ideal for game interfaces, interactive narratives, and fantasy-style products.

JRPG 风格源自经典日式角色扮演游戏的菜单与 UI 设计，通过斜面边框、渐变背景和精致框架重现复古游戏体验。

核心理念：
- 斜面边框：使用内外阴影和渐变模拟立体按钮与面板
- 深色基底：深海军蓝背景搭配金色与水晶白高光
- 状态可视化：HP/MP/EXP 条形图直观展示数值
- 华丽装饰：边角纹饰和框架增强奇幻世界感

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

STYLE: JRPG
TYPE: Classic Japanese RPG menu interface

## 必须遵守

- 背景使用深海军蓝 bg-[#0f172a] 或 bg-slate-900
- 使用 border-2 border-[#1e40af] 搭配内阴影模拟斜面效果
- 金色高亮文字 text-[#fbbf24] 用于标题和重要信息
- 使用渐变背景 bg-gradient-to-b from-blue-900 to-slate-900
- 状态栏使用 bg-[#22c55e] 表示 HP，bg-blue-500 表示 MP
- 卡片面板使用双层边框 ring-1 ring-blue-400/20 border-2 border-blue-800
- 按钮使用内阴影 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] 模拟凸起
- 菜单交互使用硬切反馈（duration-75 到 120）模拟手柄选中节奏

## 绝对禁止

- 禁止使用极简扁平风格（无边框、无阴影）
- 禁止使用白色或浅色背景
- 禁止仅使用现代无衬线字体（需搭配衬线或像素字体）
- 禁止使用圆角过大 rounded-full 的按钮
- 禁止使用透明/无底色的面板
- 禁止使用低对比度配色
- 禁止使用慢速网页化过渡（duration-300+）稀释游戏菜单手感

COLOR RULES:
- Primary: Royal Blue (#1e40af)
- Accent: Gold (#fbbf24)
- Background: Dark Navy (#0f172a)
- Text: Crystal White (#f0f9ff)
- HP: Green (#22c55e)
- MP: Blue (#3b82f6)
- Borders: Blue shades with glow

SPECIAL EFFECTS:
- Inset shadows for beveled/raised look
- Corner ornaments on panels
- Gradient overlays for depth
- Stat bar animations

Animation & Interaction Rules:
- Cursor Snap: 交互反馈优先硬切，使用 duration-75 到 120，模拟方向键选中菜单项。
- Retro Confirm Press: active 必须有按键下压感（scale + translate-y + inset shadow 切换）。
- Menu Hover State: hover 时点亮金色边框或高亮条，保持高对比确认反馈。
- Flashing Prompts: 提示性标签可使用轻量 pulse，避免大面积动画干扰读数。

## 必须遵循（Do）

- 背景使用深海军蓝 bg-[#0f172a] 或 bg-slate-900
- 使用 border-2 border-[#1e40af] 搭配内阴影模拟斜面效果
- 金色高亮文字 text-[#fbbf24] 用于标题和重要信息
- 使用渐变背景 bg-gradient-to-b from-blue-900 to-slate-900
- 状态栏使用 bg-[#22c55e] 表示 HP，bg-blue-500 表示 MP
- 卡片面板使用双层边框 ring-1 ring-blue-400/20 border-2 border-blue-800
- 按钮使用内阴影 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] 模拟凸起
- 菜单交互使用硬切反馈（duration-75 到 120）模拟手柄选中节奏

## 绝对禁止（Don't）

- 禁止使用极简扁平风格（无边框、无阴影）
- 禁止使用白色或浅色背景
- 禁止仅使用现代无衬线字体（需搭配衬线或像素字体）
- 禁止使用圆角过大 rounded-full 的按钮
- 禁止使用透明/无底色的面板
- 禁止使用低对比度配色
- 禁止使用慢速网页化过渡（duration-300+）稀释游戏菜单手感

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-blue-700",
    "radius": "rounded-md",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_1px_2px_rgba(0,0,0,0.3)]",
    "md": "shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_2px_4px_rgba(0,0,0,0.5)]",
    "lg": "shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_4px_12px_rgba(0,0,0,0.6)]",
    "none": "shadow-none",
    "hover": "shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_4px_8px_rgba(0,0,0,0.4)]",
    "focus": "shadow-[inset_0_1px_0_rgba(255,255,255,0.2),0_0_0_2px_rgba(30,64,175,0.4)]",
    "colored": {
      "gold": "shadow-[0_0_8px_rgba(251,191,36,0.3)]",
      "blue": "shadow-[0_0_8px_rgba(30,64,175,0.4)]",
      "green": "shadow-[0_0_6px_rgba(34,197,94,0.4)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-200",
    "active": "active:shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]",
    "hoverScale": "hover:brightness-110"
  },
  "typography": {
    "heading": "font-bold",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-3xl md:text-5xl lg:text-7xl",
      "h1": "text-2xl md:text-4xl",
      "h2": "text-xl md:text-2xl",
      "h3": "text-lg md:text-xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-12 md:py-20",
    "container": "px-4 md:px-8",
    "card": "p-4 md:p-6",
    "gap": {
      "sm": "gap-3",
      "md": "gap-4",
      "lg": "gap-6"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#0f172a]",
      "secondary": "bg-slate-900",
      "accent": [
        "bg-[#1e40af]",
        "bg-[#fbbf24]",
        "bg-[#22c55e]"
      ]
    },
    "text": {
      "primary": "text-[#f0f9ff]",
      "secondary": "text-[#fbbf24]",
      "muted": "text-blue-300/60"
    },
    "button": {
      "primary": "bg-gradient-to-b from-blue-700 to-blue-900 text-[#f0f9ff]",
      "secondary": "bg-slate-900/80 text-blue-300 border-2 border-blue-400/60",
      "danger": "bg-gradient-to-b from-red-700 to-red-900 text-white"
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
      "rounded-full",
      "rounded-3xl",
      "border-0"
    ],
    "patterns": [
      "^bg-white",
      "^bg-gray-[1-3]",
      "^bg-slate-[1-3]",
      "^shadow-(?!\\[)",
      "^rounded-full",
      "^rounded-3xl"
    ],
    "reasons": {
      "bg-white": "JRPG uses dark navy backgrounds only",
      "shadow-md": "Use inset/beveled shadows: shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]",
      "rounded-full": "RPG buttons use subtle rounding (rounded-md max)",
      "border-0": "JRPG panels require visible borders for the menu box aesthetic"
    }
  },
  "required": {
    "button": [
      "rounded-md",
      "font-bold",
      "tracking-wide",
      "border-2",
      "transition-all",
      "duration-200"
    ],
    "card": [
      "bg-gradient-to-b",
      "from-slate-800",
      "to-slate-900",
      "border-2",
      "border-blue-700",
      "rounded-md",
      "ring-1",
      "ring-blue-400/20"
    ],
    "input": [
      "bg-slate-900",
      "border-2",
      "border-blue-700",
      "rounded-md",
      "text-[#f0f9ff]",
      "focus:border-blue-400",
      "focus:ring-1",
      "focus:ring-blue-400/30",
      "shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* JRPG Global Styles */
@layer base {
  body {
    @apply bg-[#0f172a] text-[#f0f9ff] antialiased;
  }

  h1, h2, h3 {
    color: #fbbf24;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.5);
  }

  ::selection {
    @apply bg-blue-700 text-white;
  }
}

@keyframes hp-pulse {
  0%, 100% { box-shadow: 0 0 4px rgba(34, 197, 94, 0.3); }
  50% { box-shadow: 0 0 8px rgba(34, 197, 94, 0.6); }
}
/* JRPG Design Tokens */
:root {
  --jrpg-primary: #1e40af;
  --jrpg-secondary: #0f172a;
  --jrpg-accent: #fbbf24;
  --jrpg-glow: rgba(30, 64, 175, 0.3);
}

.jrpg-card {
  position: relative;
  overflow: hidden;
}

.jrpg-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(30, 64, 175, 0.05), transparent);
  pointer-events: none;
}

.jrpg-card:hover::before {
  opacity: 1;
}

.jrpg-gradient {
  background: linear-gradient(135deg, #1e40af, #fbbf24);
}

.jrpg-gradient-text {
  background: linear-gradient(135deg, #1e40af, #fbbf24);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.jrpg-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(30, 64, 175, 0.08);
}

.jrpg-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.jrpg-animate-in {
  animation: jrpg-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 71,
  "contrast": {
    "score": 64,
    "ratio": 7.44,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#f0f9ff",
        "bg": "#0f172a",
        "ratio": 16.75,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#fbbf24",
        "bg": "#0f172a",
        "ratio": 10.69,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#f0f9ff",
        "bg": "#0f172a",
        "ratio": 16.75,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#fbbf24",
        "bg": "#0f172a",
        "ratio": 10.69,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#f0f9ff",
        "bg": "#1e40af",
        "ratio": 8.18,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 1"
      },
      {
        "fg": "#fbbf24",
        "bg": "#1e40af",
        "ratio": 5.22,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#f0f9ff",
        "bg": "#fbbf24",
        "ratio": 1.57,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#fbbf24",
        "bg": "#fbbf24",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#f0f9ff",
        "bg": "#22c55e",
        "ratio": 2.14,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#fbbf24",
        "bg": "#22c55e",
        "ratio": 1.36,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-bold",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
