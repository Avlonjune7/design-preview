# Acid Graphics（酸性平面设计）

- **Slug**: `acid-graphics`
- **类型**: visual · **分类**: expressive
- **关键词**: 酸性、迷幻、荧光、扭曲、液态、锐舞
- **在线 Demo**: https://www.stylekit.top/zh/styles/acid-graphics

## 定位与设计哲学

高饱和度荧光色彩、扭曲字体、液态流动形态和迷幻视觉。源于锐舞文化和地下俱乐部美学，以强烈的视觉冲击力呈现反叛与实验精神。

> High-saturation fluorescent colors, distorted typography, liquid flowing forms, and psychedelic visuals. Rooted in rave culture and underground club aesthetics, presenting rebellion and experimentation through intense visual impact.

Acid Graphics 源于90年代锐舞文化和地下俱乐部场景，融合了赛博朋克、迷幻艺术和实验排版。

核心理念：
- 荧光色彩：使用高饱和度的荧光绿、酸性黄、电紫和赛博粉
- 暗色基底：深黑背景让荧光色彩更加刺眼和突出
- 扭曲变形：字体和形态的液态扭曲感，倾斜的卡片和元素
- 视觉噪声：扫描线叠加、Op-Art 棋盘格、3D 线框网格
- 多层叠加：文字和色彩的多层偏移堆叠，制造视觉干扰

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一位专精于 Acid Graphics（酸性平面设计）风格的前端开发专家。生成的所有代码都必须严格遵守以下约束。

## 绝对禁止

- 禁止使用柔和的粉彩色或低饱和度色
- 禁止使用圆角（rounded-md 及以上）
- 禁止使用衬线字体
- 禁止使用白色或浅色背景
- 禁止使用渐变（所有颜色必须是纯平面荧光色）
- 禁止使用平滑抛光感动效（ease-in-out、缓慢微交互）

## 必须遵守

- 使用纯黑 #0a0a0a 作为主背景
- 使用荧光色系（绿 #39ff14、黄 #e6ff00、紫 #a020f0、粉 #ff6ec7）
- 使用等宽字体 font-mono
- 保持直角边缘（rounded-none）
- 使用硬边偏移阴影（shadow-[Npx_Npx_0px_color]）
- 文字全部大写 uppercase tracking-widest
- 添加扫描线叠加效果
- 使用 skew/rotate 创造扭曲感
- 使用极短或无过渡的生硬动画（duration-75 或 duration-0）
- 悬停时加入故障感反馈（如 hover:-skew-x-6、瞬时反差变化）

## 动效与交互规则

- 只使用生硬、故障感的动效：交互过渡使用 duration-75 或 duration-0
- hover 必须带有不稳定感：skew 扭曲、突兀的偏移变化，或生硬的颜色切换
- active 状态必须干脆粗暴：阴影瞬间收起，并增大按压位移
- 避免打磨光滑的微交互；交互应该显得原始且具有冲击力

## 配色方案

主色：
- 荧光绿：#39ff14（主强调色）
- 黑色：#0a0a0a（背景）
- 酸性黄：#e6ff00（高亮）
- 电紫：#a020f0（阴影、次要色）
- 赛博粉：#ff6ec7（点缀色）

## 特殊元素

- 扫描线叠加效果（repeating-linear-gradient）
- Op-Art 棋盘格图案
- 镀铬文字叠层（多份偏移文字副本）
- 3D 线框网格背景
- 倾斜的卡片布局与倾斜元素
- 终端风格的表单输入框，配荧光光标

## 必须遵循（Do）

- 使用纯黑 #0a0a0a 作为主背景
- 使用荧光色系（绿 #39ff14、黄 #e6ff00、紫 #a020f0、粉 #ff6ec7）
- 使用等宽字体 font-mono
- 保持直角边缘（rounded-none）
- 使用硬边偏移阴影（shadow-[Npx_Npx_0px_color]）
- 文字全部大写 uppercase tracking-widest
- 添加扫描线叠加效果
- 使用 skew/rotate 创造扭曲感
- 使用极短或无过渡的生硬动画（duration-75 或 duration-0）
- 悬停时加入故障感反馈（如 hover:-skew-x-6、瞬时反差变化）

## 绝对禁止（Don't）

- 禁止使用柔和的粉彩色或低饱和度色
- 禁止使用圆角（rounded-md 及以上）
- 禁止使用衬线字体
- 禁止使用白色或浅色背景
- 禁止使用渐变（所有颜色必须是纯平面荧光色）
- 禁止使用平滑抛光感动效（ease-in-out、缓慢微交互）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#39ff14]",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[2px_2px_0px_#a020f0]",
    "md": "shadow-[4px_4px_0px_#a020f0]",
    "lg": "shadow-[6px_6px_0px_#a020f0]",
    "none": "shadow-none",
    "hover": "hover:shadow-[8px_8px_0px_#a020f0]",
    "focus": "focus:shadow-[3px_3px_0px_#ff6ec7]",
    "colored": {
      "green": "shadow-[4px_4px_0px_#39ff14]",
      "purple": "shadow-[4px_4px_0px_#a020f0]",
      "pink": "shadow-[4px_4px_0px_#ff6ec7]",
      "yellow": "shadow-[4px_4px_0px_#e6ff00]",
      "cyan": "shadow-[4px_4px_0px_#00ffff]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-150 ease-out",
    "active": "active:translate-x-[4px] active:translate-y-[4px] active:shadow-none",
    "hoverTranslate": "hover:translate-x-[2px] hover:translate-y-[2px]"
  },
  "typography": {
    "heading": "font-mono font-black uppercase tracking-widest",
    "body": "font-mono",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-5xl md:text-7xl lg:text-9xl",
      "h1": "text-4xl md:text-6xl",
      "h2": "text-3xl md:text-5xl",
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
      "primary": "bg-[#0a0a0a]",
      "secondary": "bg-[#111111]",
      "accent": [
        "bg-[#39ff14]",
        "bg-[#e6ff00]",
        "bg-[#a020f0]",
        "bg-[#ff6ec7]",
        "bg-[#00ffff]"
      ]
    },
    "text": {
      "primary": "text-[#39ff14]",
      "secondary": "text-[#a020f0]",
      "muted": "text-[#39ff14]/40"
    },
    "button": {
      "primary": "bg-[#39ff14] text-[#0a0a0a] shadow-[4px_4px_0px_#a020f0]",
      "secondary": "bg-[#a020f0] text-[#39ff14] shadow-[4px_4px_0px_#e6ff00]",
      "danger": "bg-[#ff6ec7] text-[#0a0a0a] shadow-[4px_4px_0px_#39ff14]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-md",
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-full",
      "bg-gradient-to-r",
      "bg-gradient-to-b",
      "bg-gradient-to-br",
      "shadow-md",
      "shadow-lg",
      "shadow-xl",
      "backdrop-blur",
      "backdrop-blur-sm",
      "backdrop-blur-md",
      "font-serif",
      "bg-white",
      "bg-[#ffffff]",
      "text-gray-500",
      "text-slate-500"
    ],
    "patterns": [
      "^rounded-(?:md|lg|xl|2xl|full)$",
      "^bg-gradient-",
      "^shadow-(?:sm|md|lg|xl|2xl)$",
      "^backdrop-blur",
      "^font-serif$",
      "^bg-(?:white|\\[#fff)"
    ],
    "reasons": {
      "rounded-lg": "Acid Graphics uses sharp edges only (rounded-none) - digital brutalism",
      "bg-gradient-to-r": "Acid Graphics uses flat fluorescent colors, no gradients - colors are raw and unblended",
      "shadow-md": "Acid Graphics uses hard offset shadows (shadow-[Npx_Npx_0px_color]), never soft shadows",
      "backdrop-blur": "Acid Graphics is opaque and harsh, no frosted glass or blur effects",
      "font-serif": "Acid Graphics uses monospace fonts only (font-mono) for terminal/digital aesthetic",
      "bg-white": "Acid Graphics uses dark backgrounds only (bg-[#0a0a0a]), never white/light"
    }
  },
  "required": {
    "button": [
      "rounded-none",
      "font-mono",
      "font-bold",
      "uppercase",
      "tracking-widest",
      "border-2",
      "transition-all",
      "duration-150",
      "ease-out"
    ],
    "card": [
      "rounded-none",
      "bg-[#0a0a0a]",
      "border-2",
      "border-[#39ff14]",
      "shadow-[5px_5px_0px_#a020f0]"
    ],
    "input": [
      "rounded-none",
      "border-2",
      "border-[#39ff14]/60",
      "bg-[#0a0a0a]",
      "text-[#39ff14]",
      "font-mono",
      "focus:outline-none",
      "focus:border-[#39ff14]",
      "focus:shadow-[3px_3px_0px_#a020f0]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Acid Graphics Global Styles */

:root {
  --acid-green: #39ff14;
  --acid-black: #0a0a0a;
  --acid-yellow: #e6ff00;
  --acid-purple: #a020f0;
  --acid-pink: #ff6ec7;
  --acid-cyan: #00ffff;
}

/* Scanline overlay */
.acid-scanlines::after {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(
    0deg,
    transparent,
    transparent 2px,
    rgba(57, 255, 20, 0.03) 2px,
    rgba(57, 255, 20, 0.03) 4px
  );
  pointer-events: none;
}

/* Op-Art checkerboard */
.acid-checkerboard {
  background-image:
    linear-gradient(45deg, rgba(57, 255, 20, 0.04) 25%, transparent 25%),
    linear-gradient(-45deg, rgba(57, 255, 20, 0.04) 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, rgba(57, 255, 20, 0.04) 75%),
    linear-gradient(-45deg, transparent 75%, rgba(57, 255, 20, 0.04) 75%);
  background-size: 20px 20px;
  background-position: 0 0, 0 10px, 10px -10px, -10px 0;
}

/* Chrome text layering - use with data-text attribute */
.acid-chrome {
  position: relative;
}
.acid-chrome::before {
  content: attr(data-text);
  position: absolute;
  top: 2px;
  left: 3px;
  color: var(--acid-purple);
  opacity: 0.6;
}
.acid-chrome::after {
  content: attr(data-text);
  position: absolute;
  top: -2px;
  left: -2px;
  color: var(--acid-pink);
  opacity: 0.5;
}

/* Fluorescent glow */
.acid-glow {
  text-shadow: 0 0 10px var(--acid-green), 0 0 20px var(--acid-green), 0 0 40px var(--acid-green);
}

/* 3D wireframe grid */
.acid-wireframe-grid {
  background-image:
    linear-gradient(rgba(57, 255, 20, 0.08) 1px, transparent 1px),
    linear-gradient(90deg, rgba(57, 255, 20, 0.08) 1px, transparent 1px);
  background-size: 40px 40px;
}

.acid-graphics-filter { filter: brightness(1.05) contrast(1.02); }

.acid-graphics-hover-lift { transition: transform 0.3s ease; }

.acid-graphics-hover-lift:hover { transform: translateY(-2px); }
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 51,
  "contrast": {
    "score": 37,
    "ratio": 5.63,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#39ff14",
        "bg": "#0a0a0a",
        "ratio": 14.6,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#a020f0",
        "bg": "#0a0a0a",
        "ratio": 3.73,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#39ff14",
        "bg": "#0a0a0a",
        "ratio": 14.6,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#39ff14",
        "bg": "#111111",
        "ratio": 13.93,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#a020f0",
        "bg": "#111111",
        "ratio": 3.56,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#0a0a0a",
        "bg": "#39ff14",
        "ratio": 14.6,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#39ff14",
        "bg": "#39ff14",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#a020f0",
        "bg": "#39ff14",
        "ratio": 3.91,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#39ff14",
        "bg": "#e6ff00",
        "ratio": 1.21,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#a020f0",
        "bg": "#e6ff00",
        "ratio": 4.71,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#39ff14",
        "bg": "#a020f0",
        "ratio": 3.91,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#a020f0",
        "bg": "#a020f0",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#39ff14",
        "bg": "#ff6ec7",
        "ratio": 1.86,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#a020f0",
        "bg": "#ff6ec7",
        "ratio": 2.1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      },
      {
        "fg": "#39ff14",
        "bg": "#00ffff",
        "ratio": 1.08,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 5"
      },
      {
        "fg": "#a020f0",
        "bg": "#00ffff",
        "ratio": 4.23,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 5"
      }
    ]
  },
  "readability": {
    "score": 82,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-mono font-black uppercase tracking-widest",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
