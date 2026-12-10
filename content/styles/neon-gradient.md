# Neon Gradient（霓虹渐变）

- **Slug**: `neon-gradient`
- **类型**: visual · **分类**: expressive
- **关键词**: 霓虹、渐变、深色、发光、科技、SaaS、年轻化
- **在线 Demo**: https://www.stylekit.top/zh/styles/neon-gradient

## 定位与设计哲学

深色背景上的鲜艳渐变卡片，配合粗彩色边框和霓虹发光效果，适合科技产品、SaaS 着陆页、年轻化品牌。

> Vivid gradient cards on dark backgrounds with thick colored borders and neon glow effects. Ideal for tech products, SaaS landing pages, and youth-oriented brands.

Neon Gradient（霓虹渐变）是一种大胆、现代的设计风格，在深色背景上使用鲜艳的渐变色卡片和粗彩色边框，营造出未来感和科技感。

核心理念：
- 深色画布：深紫/深蓝背景作为霓虹色的完美衬托
- 鲜艳渐变：紫粉、青绿、黄绿等高饱和度渐变填充
- 粗彩色边框：3-4px 的亮色边框增强视觉冲击
- 发光效果：box-shadow 模拟霓虹灯光晕
- 漂浮元素：星星、火箭、几何图形作为装饰

适用场景：SaaS 产品、开发者工具、游戏平台、年轻化品牌

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是一个 Neon Gradient（霓虹渐变）设计风格的前端开发专家。

## 绝对禁止

- 禁止使用浅色背景
- 禁止使用低饱和度颜色
- 禁止使用细边框 border 或 border-2
- 禁止使用灰色调卡片
- 禁止省略发光效果
- 禁止使用 emoji（用 Lucide 图标替代）

## 必须遵守

- 使用深色背景 bg-[#0f0a1e] 或 bg-slate-900
- 卡片使用渐变填充 bg-gradient-to-br from-purple-500 to-pink-500
- 添加粗彩色边框 border-4 border-yellow-400
- 使用圆角 rounded-2xl 或 rounded-3xl
- 添加发光阴影 shadow-[0_0_30px_rgba(168,85,247,0.5)]
- 标题使用渐变文字或纯白色
- 装饰元素使用 Lucide 图标（Star, Rocket, Sparkles）
- 按钮使用渐变背景 + 发光效果

## 核心特征

背景：
- 深色：bg-[#0f0a1e] 或 bg-slate-900
- 可添加径向渐变：bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20

卡片：
- 渐变填充：bg-gradient-to-br from-purple-500 to-pink-500
- 粗边框：border-4 border-yellow-400（对比色）
- 圆角：rounded-2xl 或 rounded-3xl
- 发光：shadow-[0_0_30px_rgba(168,85,247,0.4)]

配色系统：
- 紫色：#a855f7 - 主色
- 粉红：#ec4899 - 强调
- 青色：#22d3ee - 对比
- 黄色：#fbbf24 - 边框高亮
- 绿色：#a3e635 - 辅助

渐变组合：
- 紫粉：from-purple-500 via-pink-500 to-rose-500
- 青绿：from-cyan-400 via-teal-500 to-green-500
- 青粉：from-cyan-400 to-pink-500
- 黄绿：from-yellow-400 via-green-400 to-cyan-400

边框配色（对比原则）：
- 紫粉卡片 → border-yellow-400 或 border-cyan-400
- 青绿卡片 → border-pink-400 或 border-yellow-400
- 粉红卡片 → border-cyan-400

## 装饰元素

使用 Lucide React 图标：
- Star（星星）- 带 fill-current 填充
- Rocket（火箭）
- Sparkles（闪光）
- Zap（闪电）
- Shield（盾牌）

位置：absolute 定位，分散在页面各处
效果：animate-pulse, animate-bounce

## 交互

- hover:shadow-[0_0_40px_...] 发光增强
- hover:scale-105 放大
- hover:-translate-y-2 上浮
- transition-all duration-300

## Animation & Interaction Rules

- Fluid Luminescence: 渐变背景需使用 bg-[length:200%_auto] 并在 hover 切换 bg-position，制造灯管内色流滑动感。
- Chromatic Glow: 悬停光晕使用至少双层阴影（近层高饱和 + 远层扩散）来模拟霓虹色散，而非单色放大。
- Electric Activation: :active 采用强内发光或瞬时高亮，不做明显压缩，呈现“通电”反馈。
- Smooth High-Tech: 动画以 duration-300 到 500 + ease-out 为主，保持丝滑科技感。

## 必须遵循（Do）

- 使用深色背景 bg-[#0f0a1e] 或 bg-slate-900
- 卡片使用渐变填充 bg-gradient-to-br from-purple-500 to-pink-500
- 添加粗彩色边框 border-4 border-yellow-400
- 使用圆角 rounded-2xl 或 rounded-3xl
- 添加发光阴影 shadow-[0_0_30px_rgba(168,85,247,0.5)]
- 标题使用渐变文字或纯白色
- 装饰元素使用 Lucide 图标（Star, Rocket, Sparkles）
- 按钮使用渐变背景 + 发光效果

## 绝对禁止（Don't）

- 禁止使用浅色背景
- 禁止使用低饱和度颜色
- 禁止使用细边框 border 或 border-2
- 禁止使用灰色调卡片
- 禁止省略发光效果
- 禁止使用 emoji（用 Lucide 图标替代）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-4",
    "color": "border-yellow-400",
    "radius": "rounded-2xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_0_15px_rgba(168,85,247,0.3)]",
    "md": "shadow-[0_0_30px_rgba(168,85,247,0.4)]",
    "lg": "shadow-[0_0_40px_rgba(168,85,247,0.6)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_0_40px_rgba(168,85,247,0.6)]",
    "focus": "focus:shadow-[0_0_20px_rgba(34,211,238,0.3)]",
    "colored": {
      "purple": "shadow-[0_0_30px_rgba(168,85,247,0.4)]",
      "pink": "shadow-[0_0_30px_rgba(236,72,153,0.4)]",
      "cyan": "shadow-[0_0_30px_rgba(34,211,238,0.4)]",
      "yellow": "shadow-[0_0_15px_rgba(250,204,21,0.4)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300",
    "active": "active:scale-[0.98]",
    "hoverOpacity": "hover:scale-105"
  },
  "typography": {
    "heading": "font-bold text-white",
    "body": "text-white/80",
    "mono": "font-mono text-white/90",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-7xl",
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
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-3",
      "md": "gap-4 md:gap-6",
      "lg": "gap-8 md:gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#0f0a1e]",
      "secondary": "bg-gradient-to-br from-purple-500 via-pink-500 to-rose-500",
      "accent": [
        "bg-gradient-to-br from-purple-500 to-pink-500",
        "bg-gradient-to-br from-cyan-400 via-teal-500 to-green-500",
        "bg-gradient-to-br from-pink-500 via-rose-500 to-red-500",
        "bg-gradient-to-r from-cyan-400 via-green-400 to-yellow-400"
      ]
    },
    "text": {
      "primary": "text-white",
      "secondary": "text-white/80",
      "muted": "text-white/40"
    },
    "button": {
      "primary": "bg-gradient-to-r from-cyan-400 to-pink-500 text-white",
      "secondary": "bg-transparent text-white border-2 border-cyan-400"
    }
  },
  "forbidden": {
    "classes": [
      "bg-white",
      "bg-gray-50",
      "bg-gray-100",
      "bg-slate-50",
      "bg-gray-500",
      "text-gray-500",
      "rounded-none",
      "rounded-sm",
      "rounded",
      "shadow-sm",
      "shadow"
    ],
    "patterns": [
      "^bg-white$",
      "^bg-gray-[0-2]00$",
      "^rounded-none$",
      "^rounded-sm$",
      "^rounded$",
      "^border$",
      "^border-2$"
    ],
    "reasons": {
      "bg-white": "Neon Gradient uses dark background bg-[#0f0a1e]",
      "rounded-none": "Neon Gradient uses large rounded corners (rounded-2xl or rounded-3xl)",
      "rounded-sm": "Neon Gradient uses large rounded corners (rounded-2xl or rounded-3xl)",
      "border": "Neon Gradient uses thick borders (border-4) for visual impact",
      "border-2": "Neon Gradient uses thick borders (border-4) for visual impact",
      "shadow-sm": "Neon Gradient uses glow shadows shadow-[0_0_30px_...]"
    }
  },
  "required": {
    "button": [
      "font-bold",
      "rounded-xl",
      "border-2",
      "hover:shadow-[0_0_30px_rgba(236,72,153,0.7)]",
      "hover:scale-105",
      "transition-all",
      "duration-300"
    ],
    "card": [
      "bg-gradient-to-br",
      "rounded-2xl",
      "md:rounded-3xl",
      "border-4",
      "transition-all",
      "duration-300"
    ],
    "input": [
      "w-full",
      "px-5",
      "py-4",
      "bg-white/5",
      "border-2",
      "border-purple-500/50",
      "rounded-xl",
      "text-white",
      "placeholder:text-white/40",
      "focus:outline-none",
      "focus:border-cyan-400",
      "focus:shadow-[0_0_20px_rgba(34,211,238,0.3)]",
      "transition-all",
      "duration-300"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Neon Gradient 全局样式 */
:root {
  --neon-bg: #0f0a1e;
  --neon-purple: #a855f7;
  --neon-pink: #ec4899;
  --neon-cyan: #22d3ee;
  --neon-green: #a3e635;
  --neon-yellow: #fbbf24;
}

body {
  background: var(--neon-bg);
  color: white;
}

/* 发光文字 */
.neon-text-purple {
  color: var(--neon-purple);
  text-shadow: 0 0 20px rgba(168, 85, 247, 0.5);
}

.neon-text-cyan {
  color: var(--neon-cyan);
  text-shadow: 0 0 20px rgba(34, 211, 238, 0.5);
}

.neon-text-pink {
  color: var(--neon-pink);
  text-shadow: 0 0 20px rgba(236, 72, 153, 0.5);
}

/* 渐变边框 */
.neon-border-gradient {
  border: 4px solid transparent;
  background: linear-gradient(var(--neon-bg), var(--neon-bg)) padding-box,
              linear-gradient(135deg, var(--neon-cyan), var(--neon-pink)) border-box;
}

/* 卡片发光 */
.neon-glow-purple {
  box-shadow: 0 0 30px rgba(168, 85, 247, 0.4);
}

.neon-glow-cyan {
  box-shadow: 0 0 30px rgba(34, 211, 238, 0.4);
}

.neon-glow-pink {
  box-shadow: 0 0 30px rgba(236, 72, 153, 0.4);
}

/* 动画 */
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}

.neon-float {
  animation: float 3s ease-in-out infinite;
}

@keyframes glow-pulse {
  0%, 100% { box-shadow: 0 0 20px currentColor; }
  50% { box-shadow: 0 0 40px currentColor; }
}

.neon-pulse {
  animation: glow-pulse 2s ease-in-out infinite;
}
.neon-gradient-card {
  position: relative;
  overflow: hidden;
}

.neon-gradient-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(168, 85, 247, 0.05), transparent);
  pointer-events: none;
}

.neon-gradient-card:hover::before {
  opacity: 1;
}

.neon-gradient-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(168, 85, 247, 0.08);
}

.neon-gradient-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.neon-gradient-animate-in {
  animation: neon-gradient-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 97,
  "contrast": {
    "score": 100,
    "ratio": 19.4,
    "meetsAA": true,
    "meetsAAA": true,
    "pairs": [
      {
        "fg": "#ffffff",
        "bg": "#0f0a1e",
        "ratio": 19.4,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      }
    ]
  },
  "readability": {
    "score": 90,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-bold text-white",
    "lineHeight": "not-evaluated"
  },
  "grade": "A"
}
```
