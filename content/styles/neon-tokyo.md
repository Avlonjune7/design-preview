# Neon Tokyo（霓虹东京）

- **Slug**: `neon-tokyo`
- **类型**: visual · **分类**: modern
- **关键词**: 霓虹、东京、夜景、歌舞伎町、都市、招牌、倒影
- **在线 Demo**: https://www.stylekit.top/zh/styles/neon-tokyo

## 定位与设计哲学

东京歌舞伎町霓虹夜景风格，湿润的街道倒影、叠层霓虹招牌、赛博朋克城市夜色。不同于cyberpunk-neon的科幻感，更偏向真实都市夜景。

> Tokyo Kabukicho neon nightscape style with rain-slicked street reflections, layered neon signage, and cyberpunk urban night vibes. Unlike cyberpunk-neon's sci-fi feel, this leans toward authentic urban nightscapes.

Neon Tokyo（霓虹东京）灵感源自东京歌舞伎町、新宿和涩谷的霓虹夜景。不同于 Cyberpunk Neon 的科幻未来感，这个风格更贴近真实的都市夜色——雨后的街道倒映着层叠的霓虹招牌，暖色与冷色交织在潮湿的沥青上。

核心理念：
- 都市夜色：以近黑的深蓝灰为基底，模拟东京深夜的城市天际线
- 霓虹招牌：多色霓虹灯光叠加，粉色、青色、橙色和紫色交错闪烁
- 湿润反射：元素带有微妙的反射感，如同雨后街道上的霓虹倒影
- 层次纵深：前景明亮、背景幽暗，模拟城市街巷的视觉纵深

与 Cyberpunk Neon 的关键区别在于：Neon Tokyo 更温暖、更有机、更接近真实摄影质感。它不追求冰冷的科技感，而是捕捉深夜独行者在霓虹丛林中的那种孤独浪漫。

适合场景：夜生活应用、音乐流媒体、潮流品牌、城市摄影作品集、日式居酒屋菜单。

## 官方设计系统完整规范（aiRules）

风格：Neon Tokyo
类型：都市夜景界面

## 必须遵守

- 背景使用深夜蓝黑 bg-[#0a0a1a] 或 bg-gradient-to-b from-[#0a0a1a] to-[#12041e]
- 霓虹粉色文字 text-[#ff1493] 搭配发光 [text-shadow:0_0_10px_rgba(255,20,147,0.6)]
- 多色霓虹边框交替使用 border-[#ff1493]、border-[#00f0ff]、border-[#ff6b00]
- 悬停时增强霓虹光晕 hover:shadow-[0_0_30px_rgba(255,20,147,0.5)]
- 使用 sans-serif 粗体字搭配日文假名装饰元素
- 卡片背景添加微透明 bg-[#0a0a1a]/80 backdrop-blur-md 模拟玻璃反射
- 渐变文字效果 bg-gradient-to-r from-[#ff1493] to-[#00f0ff] bg-clip-text text-transparent
- 使用 box-shadow 多层叠加模拟霓虹灯管的光晕扩散

## 绝对禁止

- 禁止使用白色或浅色背景
- 禁止使用低饱和度、灰暗的颜色
- 禁止使用柔和的渐变（如柔粉、淡蓝）
- 禁止使用衬线字体（除非作为日式装饰元素）
- 禁止使用过于规整、企业化的布局
- 禁止使用单一颜色的霓虹（必须多色交织）

## 配色规则
- 霓虹粉：#ff1493（主色）
- 夜空：#0a0a1a（背景）
- 青色霓虹：#00f0ff
- 暖色霓虹：#ff6b00
- 紫色霓虹：#bc13fe

## 与 Cyberpunk-Neon 的区别
- 氛围更温暖、更自然
- 混合使用多色霓虹，不以青色为主导
- 采用街头摄影美学，而不是科幻风格
- 表现潮湿路面的反光，而不是扫描线

## 动画与交互规则

- 雨后反光：悬停时，底部反射渐变应提高不透明度并增强混色折射。
- 招牌闪烁：主霓虹标题可以使用轻微且不规则的闪烁，模拟老旧街头招牌。
- 溢光：悬停状态应同时扩展粉色/青色/橙色的光晕层，让光线从边缘溢出。
- 潮湿氛围：过渡保持平滑（duration-300 to 500），延续雨夜气息，避免街机式的生硬运动。

## 必须遵循（Do）

- 背景使用深夜蓝黑 bg-[#0a0a1a] 或 bg-gradient-to-b from-[#0a0a1a] to-[#12041e]
- 霓虹粉色文字 text-[#ff1493] 搭配发光 [text-shadow:0_0_10px_rgba(255,20,147,0.6)]
- 多色霓虹边框交替使用 border-[#ff1493]、border-[#00f0ff]、border-[#ff6b00]
- 悬停时增强霓虹光晕 hover:shadow-[0_0_30px_rgba(255,20,147,0.5)]
- 使用 sans-serif 粗体字搭配日文假名装饰元素
- 卡片背景添加微透明 bg-[#0a0a1a]/80 backdrop-blur-md 模拟玻璃反射
- 渐变文字效果 bg-gradient-to-r from-[#ff1493] to-[#00f0ff] bg-clip-text text-transparent
- 使用 box-shadow 多层叠加模拟霓虹灯管的光晕扩散

## 绝对禁止（Don't）

- 禁止使用白色或浅色背景
- 禁止使用低饱和度、灰暗的颜色
- 禁止使用柔和的渐变（如柔粉、淡蓝）
- 禁止使用衬线字体（除非作为日式装饰元素）
- 禁止使用过于规整、企业化的布局
- 禁止使用单一颜色的霓虹（必须多色交织）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#ff1493]/30",
    "radius": "rounded-sm",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_0_10px_rgba(255,20,147,0.2)]",
    "md": "shadow-[0_0_15px_rgba(255,20,147,0.3)]",
    "lg": "shadow-[0_0_25px_rgba(255,20,147,0.4)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_0_30px_rgba(255,20,147,0.5)]",
    "focus": "focus:shadow-[0_0_20px_rgba(255,20,147,0.4)]",
    "colored": {
      "pink": "shadow-[0_0_20px_rgba(255,20,147,0.5)]",
      "cyan": "shadow-[0_0_20px_rgba(0,240,255,0.5)]",
      "orange": "shadow-[0_0_20px_rgba(255,107,0,0.5)]",
      "purple": "shadow-[0_0_20px_rgba(188,19,254,0.5)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300",
    "active": "active:scale-95",
    "hoverScale": "hover:shadow-[0_0_30px_rgba(255,20,147,0.5)]"
  },
  "typography": {
    "heading": "font-bold",
    "body": "font-sans",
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
      "primary": "bg-[#0a0a1a]",
      "secondary": "bg-[#0a0a1a]/80",
      "accent": [
        "bg-[#ff1493]",
        "bg-[#00f0ff]",
        "bg-[#ff6b00]",
        "bg-[#bc13fe]"
      ]
    },
    "text": {
      "primary": "text-white",
      "secondary": "text-[#ff1493]",
      "muted": "text-gray-400"
    },
    "button": {
      "primary": "bg-transparent text-[#ff1493] border-2 border-[#ff1493]",
      "secondary": "bg-[#00f0ff] text-[#0a0a1a]",
      "danger": "bg-red-600 text-white shadow-[0_0_15px_rgba(255,0,0,0.5)]"
    }
  },
  "forbidden": {
    "classes": [
      "bg-white",
      "bg-gray-50",
      "bg-gray-100",
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "text-gray-900",
      "rounded-2xl",
      "rounded-3xl"
    ],
    "patterns": [
      "^bg-(?:white|gray-[1-3]|slate-[1-3])",
      "^shadow-(?!\\[|none)",
      "^rounded-(?:2xl|3xl)"
    ],
    "reasons": {
      "bg-white": "Neon Tokyo uses dark night-sky backgrounds only",
      "shadow-md": "Use colored neon glow: shadow-[0_0_20px_rgba(255,20,147,0.5)]",
      "rounded-2xl": "Keep corners minimal (rounded-sm max)"
    }
  },
  "required": {
    "button": [
      "font-bold",
      "uppercase",
      "tracking-widest",
      "transition-all",
      "duration-200",
      "rounded-none"
    ],
    "card": [
      "bg-[#0a0a1a]",
      "border",
      "border-[#ff1493]/30",
      "rounded-none"
    ],
    "input": [
      "bg-[#0a0a1a]",
      "border-2",
      "border-[#ff1493]/30",
      "rounded-none",
      "text-[#00f0ff]",
      "focus:border-[#00f0ff]",
      "focus:shadow-[0_0_15px_rgba(0,240,255,0.4)]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Neon Tokyo Global Styles */
@layer base {
  body {
    @apply bg-[#0a0a1a] text-white antialiased;
  }

  h1, h2, h3 {
    text-shadow: 0 0 15px rgba(255, 20, 147, 0.4);
  }

  ::selection {
    @apply bg-[#ff1493] text-white;
  }
}

/* Wet street reflection */
.neon-tokyo-reflect {
  position: relative;
}
.neon-tokyo-reflect::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    transparent 60%,
    rgba(255, 20, 147, 0.03) 80%,
    rgba(0, 240, 255, 0.03) 100%
  );
  pointer-events: none;
}

@keyframes neon-flicker {
  0%, 95%, 100% { opacity: 1; }
  96% { opacity: 0.6; }
  97% { opacity: 1; }
  98% { opacity: 0.8; }
}
/* Neon Tokyo Design Tokens */
:root {
  --neon-tokyo-primary: #ff1493;
  --neon-tokyo-secondary: #0a0a1a;
  --neon-tokyo-accent: #00f0ff;
  --neon-tokyo-glow: rgba(255, 20, 147, 0.3);
}

.neon-tokyo-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(255, 20, 147, 0.08);
}

.neon-tokyo-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.neon-tokyo-animate-in {
  animation: neon-tokyo-fade-in 0.5s ease-out both;
}

.neon-tokyo-hover-lift { transition: transform 0.3s ease; }

.neon-tokyo-hover-lift:hover { transform: translateY(-2px); }

.neon-tokyo-focus { outline: 2px solid var(--neon-tokyo-primary, currentColor); outline-offset: 2px; }
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 59,
  "contrast": {
    "score": 46,
    "ratio": 5.86,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#ffffff",
        "bg": "#0a0a1a",
        "ratio": 19.6,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#ff1493",
        "bg": "#0a0a1a",
        "ratio": 5.39,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#9ca3af",
        "bg": "#0a0a1a",
        "ratio": 7.72,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#0a0a1a",
        "ratio": 19.6,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#ff1493",
        "bg": "#0a0a1a",
        "ratio": 5.39,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#ff1493",
        "ratio": 3.64,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#ff1493",
        "bg": "#ff1493",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#ffffff",
        "bg": "#00f0ff",
        "ratio": 1.41,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#ff1493",
        "bg": "#00f0ff",
        "ratio": 2.58,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#ffffff",
        "bg": "#ff6b00",
        "ratio": 2.86,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#ff1493",
        "bg": "#ff6b00",
        "ratio": 1.27,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#ffffff",
        "bg": "#bc13fe",
        "ratio": 4.5,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#ff1493",
        "bg": "#bc13fe",
        "ratio": 1.24,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 90,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-bold",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
