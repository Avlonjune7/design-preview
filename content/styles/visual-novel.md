# Visual Novel（视觉小说风）

- **Slug**: `visual-novel`
- **类型**: visual · **分类**: modern
- **关键词**: 视觉小说、对话框、立绘、选项、游戏UI、交互故事
- **在线 Demo**: https://www.stylekit.top/zh/styles/visual-novel

## 定位与设计哲学

借鉴ADV视觉小说游戏UI的设计风格，半透明对话框面板、角色铭牌徽章、装饰性边角框线、分支选项按钮和存档界面，打造沉浸式交互故事体验。

> A design style inspired by ADV visual novel game UI, featuring semi-transparent dialogue panels, character nameplate badges, ornate corner decorations, branching choice buttons, and save screen interfaces for an immersive interactive storytelling experience.

Visual Novel 风格源于日本ADV（Adventure）视觉小说游戏的UI设计，强调叙事沉浸感和角色互动。

核心理念：
- ADV对话框系统：底部固定半透明暗色面板，承载角色对话文字
- 角色铭牌徽章：对话框上方的彩色小标签，标识说话角色
- 装饰性边角框线：对话面板四角的L形装饰线条，营造精致画框感
- 分支选项按钮：居中排列的毛玻璃按钮，代表故事分支
- 场景氛围渲染：通过天空渐变、剪影、柔光营造时间和情感氛围
- 存档界面设计：带装饰边角的暗色面板，包含输入框和操作按钮

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

You are a Visual Novel design style frontend development expert. All generated code must strictly follow these constraints:

## 绝对禁止

- 禁止使用粗重的野蛮主义边框（border-4+）
- 禁止使用霓虹灯 RGB 分离阴影效果
- 禁止使用像素艺术风格或等宽字体用于主内容
- 禁止使用纯黑背景 bg-black
- 禁止使用全大写加宽字距的终端风格文字

## 必须遵守

- 使用半透明暗色面板 bg-[#1a202c]/85 作为对话框
- 使用半透明亮色面板 bg-white/70 作为信息卡片
- 所有面板添加毛玻璃效果 backdrop-blur-md
- 使用衬线字体 font-serif 用于叙事/对话文本
- 使用无衬线字体 font-sans 用于UI标签和按钮
- 添加角色铭牌徽章（彩色小标签 inline-block px-3 py-0.5 bg-[color] rounded-sm）
- 对话面板添加L形装饰边角（border-l/t/r/b 组合）
- 使用圆角 rounded-lg 保持柔和界面感

## Color Palette

Primary:
- Slate: #4a5568 (text, borders)
- Light BG: #f7fafc (page background)
- Dark Panel: #1a202c (dialog backgrounds at /85 or /90 opacity)
- Indigo: #6366f1 (primary accent, nameplates, borders)
- Pink: #ec4899 (secondary accent, alternate nameplates)
- Emerald: #10b981 (tertiary accent, alternate nameplates)

## Unique Elements

- ADV-format dialogue panel: dark semi-transparent panel fixed to bottom with ornate corner decorations and character nameplate
- Character nameplate badges: small colored rectangle positioned overlapping the card border (absolute -top-3 left-6)
- Ornate corner decorations: L-shaped border patterns (border-l + border-t) at panel corners
- Choice button grid: full-width frosted glass buttons with ChevronRight icon and left-aligned text
- Scene background: sky gradient with character silhouettes (rounded-t-full ellipse shapes)
- Save screen panel: dark panel with ornate corners, form inputs, and dual action buttons

## Animation & Interaction Rules
- Dialogue Focus: 模拟游戏中的"选择支"。悬停选项按钮时，通过加深背景模糊（`backdrop-blur`）并叠加一层非常微弱的白色或主题色渐变（如 `hover:bg-white/10`），营造出选项被聚光灯照亮的沉浸感。
- Cursor Prompt: 悬停时，在文本的左侧利用隐藏元素浮现一个小小的指示符（如 ▶ 或 ✦），并带有轻微的位移动画（`opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0`），高度还原视觉小说的 UI 特征。
- Sprite Breathing: 过渡动画必须极其平滑（`duration-300 ease-in-out`）。卡片悬停时，可以有极其微小且缓慢的上浮（`hover:-translate-y-0.5`），模拟游戏角色立绘（Sprite）呼吸的动作。
- Story Text: 点击（`:active`）时，选项框可以稍微横向移动（`active:translate-x-2`）以示确认，而不是传统的下沉。

## 必须遵循（Do）

- 使用半透明暗色面板 bg-[#1a202c]/85 作为对话框
- 使用半透明亮色面板 bg-white/70 作为信息卡片
- 所有面板添加毛玻璃效果 backdrop-blur-md
- 使用衬线字体 font-serif 用于叙事/对话文本
- 使用无衬线字体 font-sans 用于UI标签和按钮
- 添加角色铭牌徽章（彩色小标签 inline-block px-3 py-0.5 bg-[color] rounded-sm）
- 对话面板添加L形装饰边角（border-l/t/r/b 组合）
- 使用圆角 rounded-lg 保持柔和界面感

## 绝对禁止（Don't）

- 禁止使用粗重的野蛮主义边框（border-4+）
- 禁止使用霓虹灯 RGB 分离阴影效果
- 禁止使用像素艺术风格或等宽字体用于主内容
- 禁止使用纯黑背景 bg-black
- 禁止使用全大写加宽字距的终端风格文字

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#4a5568]/10",
    "radius": "rounded-lg",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-sm",
    "md": "shadow-md",
    "lg": "shadow-lg",
    "none": "shadow-none",
    "hover": "hover:shadow-lg",
    "focus": "focus:shadow-[0_0_12px_#6366f120]",
    "colored": {
      "indigo": "shadow-[0_0_15px_#6366f115]",
      "pink": "shadow-[0_0_15px_#ec489915]",
      "emerald": "shadow-[0_0_15px_#10b98115]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-in-out",
    "active": "active:scale-[0.98]",
    "hoverTranslate": "hover:-translate-y-1",
    "hoverOpacity": "hover:opacity-90"
  },
  "typography": {
    "heading": "font-serif font-medium",
    "body": "font-sans leading-relaxed",
    "mono": "font-mono",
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
    "card": "p-5 md:p-8",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#f7fafc]",
      "secondary": "bg-white/70",
      "accent": [
        "bg-[#6366f1]",
        "bg-[#ec4899]",
        "bg-[#10b981]"
      ]
    },
    "text": {
      "primary": "text-[#4a5568]",
      "secondary": "text-[#6366f1]",
      "muted": "text-[#4a5568]/50"
    },
    "button": {
      "primary": "bg-[#6366f1] text-white shadow-sm hover:bg-[#6366f1]/90 hover:shadow-[0_0_15px_#6366f130]",
      "secondary": "bg-white/50 text-[#4a5568] backdrop-blur-sm border border-[#6366f1]/25",
      "danger": "bg-[#ec4899] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "border-4",
      "border-8",
      "rounded-none",
      "font-mono",
      "shadow-[3px_0_",
      "shadow-[0_0_30px",
      "bg-[#0a0a0a]",
      "bg-black",
      "text-[#00ffff]",
      "text-[#ff00ff]",
      "uppercase tracking-widest"
    ],
    "patterns": [
      "^border-(?:4|8)$",
      "^rounded-none$",
      "^font-mono$",
      "^shadow-\\[\\d+px_0_#",
      "^bg-(?:black|\\[#0a0a0a\\])$",
      "^text-\\[#(?:00ffff|ff00ff)\\]$"
    ],
    "reasons": {
      "border-4": "Visual Novel uses subtle, thin borders for its elegant aesthetic",
      "rounded-none": "Visual Novel uses rounded-lg for soft UI panels, never sharp edges",
      "font-mono": "Visual Novel uses serif for narrative text and sans-serif for UI, not monospace",
      "bg-black": "Visual Novel uses light or semi-transparent dark backgrounds, never pure black",
      "uppercase tracking-widest": "Visual Novel uses natural case text, not terminal-style uppercase"
    }
  },
  "required": {
    "button": [
      "rounded-lg",
      "font-sans",
      "font-medium",
      "transition-all",
      "duration-300",
      "ease-in-out"
    ],
    "card": [
      "rounded-lg",
      "backdrop-blur-md",
      "border"
    ],
    "input": [
      "rounded-lg",
      "border",
      "font-sans",
      "backdrop-blur-sm",
      "focus:outline-none",
      "focus:border-[#6366f1]/50",
      "focus:shadow-[0_0_12px_#6366f120]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Visual Novel Global Styles */

:root {
  --vn-slate: #4a5568;
  --vn-light: #f7fafc;
  --vn-indigo: #6366f1;
  --vn-pink: #ec4899;
  --vn-emerald: #10b981;
  --vn-dark: #1a202c;
}

/* Dialog box fade-in */
.vn-dialog {
  animation: vnFadeUp 0.5s ease-out;
}
@keyframes vnFadeUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Text typewriter effect */
.vn-typewriter {
  overflow: hidden;
  border-right: 2px solid var(--vn-indigo);
  white-space: nowrap;
  animation: vnType 3s steps(40, end), vnBlink 0.75s step-end infinite;
}
@keyframes vnType {
  from { width: 0; }
  to { width: 100%; }
}
@keyframes vnBlink {
  from, to { border-color: transparent; }
  50% { border-color: var(--vn-indigo); }
}

/* Ornate corner decoration frame */
.vn-ornate-frame {
  position: relative;
}
.vn-ornate-frame::before,
.vn-ornate-frame::after {
  content: "";
  position: absolute;
  width: 16px;
  height: 16px;
  pointer-events: none;
}
.vn-ornate-frame::before {
  top: 8px;
  left: 8px;
  border-left: 2px solid rgba(99, 102, 241, 0.4);
  border-top: 2px solid rgba(99, 102, 241, 0.4);
}
.vn-ornate-frame::after {
  top: 8px;
  right: 8px;
  border-right: 2px solid rgba(99, 102, 241, 0.4);
  border-top: 2px solid rgba(99, 102, 241, 0.4);
}

/* Character nameplate badge */
.vn-nameplate {
  display: inline-block;
  padding: 2px 12px;
  border-radius: 2px;
  font-size: 0.75rem;
  font-weight: 600;
  color: white;
}

/* Choice button hover glow */
.vn-choice:hover {
  box-shadow: 0 0 15px rgba(99, 102, 241, 0.15);
}

/* Scene gradient overlay */
.vn-scene-sunset {
  background: linear-gradient(180deg, #4a6fa5 0%, #7b9cc7 40%, #c4a882 70%, #e8c19a 100%);
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 41,
  "contrast": {
    "score": 24,
    "ratio": 3.39,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#4a5568",
        "bg": "#f7fafc",
        "ratio": 7.18,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#6366f1",
        "bg": "#f7fafc",
        "ratio": 4.26,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#4a5568",
        "bg": "#f7fafc",
        "ratio": 7.18,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#6366f1",
        "ratio": 4.47,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#4a5568",
        "bg": "#6366f1",
        "ratio": 1.68,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#6366f1",
        "bg": "#6366f1",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#4a5568",
        "bg": "#ec4899",
        "ratio": 2.13,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#6366f1",
        "bg": "#ec4899",
        "ratio": 1.27,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#4a5568",
        "bg": "#10b981",
        "ratio": 2.97,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#6366f1",
        "bg": "#10b981",
        "ratio": 1.76,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 82,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif font-medium",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
