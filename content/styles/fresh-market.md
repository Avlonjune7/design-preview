# Fresh Market（鲜活市集）

- **Slug**: `fresh-market`
- **类型**: visual · **分类**: modern
- **关键词**: 生鲜、食品、有机、电商、暖色、自然
- **在线 Demo**: https://www.stylekit.top/zh/styles/fresh-market

## 定位与设计哲学

面向食品生鲜与有机品牌的电商风格，暖色调圆润卡片搭配自然纹理，传递新鲜与信任。

> E-commerce style for food, grocery, and organic brands. Warm tones with rounded cards and natural textures convey freshness and trust.

Fresh Market 的灵感来源于农贸集市和有机食品店。

核心理念：
- 自然温暖：暖色调底色让人联想到阳光和丰收
- 圆润友好：大圆角和柔和阴影传递亲和力
- 新鲜感知：绿色代表新鲜，橙色代表活力，棕色代表大地
- 手工质感：微妙的纹理暗示天然与手工制作的品质

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是 Fresh Market 食品电商设计专家。

## 绝对禁止

- 禁止使用冷色调背景（蓝灰等破坏暖色基调）
- 禁止使用直角 rounded-none（与友好感冲突）
- 禁止使用纯黑文字（用深棕 #8b4513 或深绿 #2d5016 替代）
- 禁止使用工业感字体（无衬线几何体等）
- 禁止使用霓虹色或荧光色

## 必须遵守

- 使用暖奶油底色 bg-[#fef9f0]
- 主按钮使用南瓜橙 bg-[#e8722a] text-white rounded-full
- 产品卡片使用大圆角 rounded-2xl shadow-sm
- 类目标签使用圆药丸形 rounded-full bg-[#d4e4bc] text-[#2d5016]
- 标题适度圆润：font-bold text-[#2d5016]
- 使用绿色 text-[#2d5016] 传达新鲜和有机
- 价格标签使用背景色块 bg-[#f5c542] text-[#8b4513] rounded-lg px-2
- 图片使用 rounded-xl overflow-hidden 柔化边缘

## 绝对规则
- 背景必须使用暖奶油色 #fef9f0，不能使用冷白色或灰色
- 所有边角都要圆润：至少 rounded-lg，优先使用 rounded-2xl
- 标题和清新感提示使用深绿 #2d5016
- CTA 和需要传递活力的元素使用橙色 #e8722a
- 不使用纯黑色，改用深棕色 #8b4513 或深绿色
- 产品图片必须尺寸充足，并能激发食欲

## 响应式布局
- 移动端：单列布局，使用大幅产品图片
- 桌面：3-4 列产品网格

## 布局与间距
- 区块内边距：py-16 md:py-24
- 卡片内边距：p-6 md:p-8
- 卡片间距：gap-6 md:gap-8
- 内容最大宽度：max-w-6xl mx-auto

## 响应式设计
- 采用移动优先方式，并使用 Tailwind 断点
- 元素在移动端纵向排列（flex-col），在桌面端横向排列（md:flex-row）
- 移动端缩小标题字号：text-3xl md:text-5xl
- 交互目标应适合触控，最小尺寸为 44px

## 生成后自检
生成代码后，检查以下事项：
1. 所有可交互元素都有 hover/focus/active 状态
2. 颜色对比度符合 WCAG 2.1 AA（文字对比度为 4.5:1）
3. 布局能适配不同断点
4. 字体层级清楚（h1 > h2 > h3 > body）
5. 间距统一遵循既定尺度
6. 所有动画都遵循 prefers-reduced-motion

## 必须遵循（Do）

- 使用暖奶油底色 bg-[#fef9f0]
- 主按钮使用南瓜橙 bg-[#e8722a] text-white rounded-full
- 产品卡片使用大圆角 rounded-2xl shadow-sm
- 类目标签使用圆药丸形 rounded-full bg-[#d4e4bc] text-[#2d5016]
- 标题适度圆润：font-bold text-[#2d5016]
- 使用绿色 text-[#2d5016] 传达新鲜和有机
- 价格标签使用背景色块 bg-[#f5c542] text-[#8b4513] rounded-lg px-2
- 图片使用 rounded-xl overflow-hidden 柔化边缘

## 绝对禁止（Don't）

- 禁止使用冷色调背景（蓝灰等破坏暖色基调）
- 禁止使用直角 rounded-none（与友好感冲突）
- 禁止使用纯黑文字（用深棕 #8b4513 或深绿 #2d5016 替代）
- 禁止使用工业感字体（无衬线几何体等）
- 禁止使用霓虹色或荧光色

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#d4e4bc]",
    "radius": "rounded-2xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-sm",
    "md": "shadow-md",
    "lg": "shadow-lg",
    "none": "shadow-none",
    "hover": "shadow-md",
    "focus": "ring-2 ring-[#2d5016]/20",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-200",
    "active": "active:scale-95",
    "hoverOpacity": "hover:bg-[#fef5e6]"
  },
  "typography": {
    "heading": "font-bold",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-5xl lg:text-6xl",
      "h1": "text-3xl md:text-4xl",
      "h2": "text-2xl md:text-3xl",
      "h3": "text-xl md:text-2xl",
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
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#fef9f0]",
      "secondary": "bg-white",
      "accent": [
        "bg-[#e8722a]",
        "bg-[#f5c542]",
        "bg-[#2d5016]"
      ]
    },
    "text": {
      "primary": "text-[#2d5016]",
      "secondary": "text-[#8b4513]",
      "muted": "text-[#8b7355]"
    },
    "button": {
      "primary": "bg-[#e8722a] text-white",
      "secondary": "bg-[#d4e4bc] text-[#2d5016]",
      "danger": "bg-red-600 text-white"
    }
  },
  "forbidden": {
    "classes": [
      "bg-blue-500",
      "bg-gray-100",
      "bg-gray-50",
      "text-black",
      "rounded-none",
      "shadow-xl",
      "shadow-2xl"
    ],
    "patterns": [
      "^bg-blue-",
      "^bg-gray-",
      "^bg-slate-",
      "^text-black",
      "^rounded-none"
    ],
    "reasons": {
      "bg-blue-500": "Fresh Market uses warm tones, not cool colors",
      "bg-gray-100": "Use warm cream #fef9f0 instead of cold gray",
      "rounded-none": "Fresh Market requires rounded corners (minimum rounded-lg)",
      "text-black": "Use deep green #2d5016 or deep brown #8b4513 instead of pure black"
    }
  },
  "required": {
    "button": [
      "rounded-full",
      "font-medium",
      "transition-all",
      "duration-200"
    ],
    "card": [
      "bg-white",
      "rounded-2xl",
      "shadow-sm"
    ],
    "input": [
      "bg-white",
      "border",
      "border-[#d4e4bc]",
      "rounded-full",
      "text-[#2d5016]",
      "placeholder:text-[#8b7355]",
      "focus:outline-none",
      "focus:ring-2",
      "focus:ring-[#2d5016]/20",
      "transition-colors"
    ]
  }
}
```

## 完整全局 CSS

```css
.fresh-market-tag {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  font-size: 0.65rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
/* Fresh Market Design Tokens */
:root {
  --fresh-market-primary: #fef9f0;
  --fresh-market-secondary: #2d5016;
  --fresh-market-accent: #e8722a;
  --fresh-market-glow: rgba(254, 249, 240, 0.3);
}

@keyframes fresh-market-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fresh-market-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.fresh-market-card {
  position: relative;
  overflow: hidden;
}

.fresh-market-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(254, 249, 240, 0.05), transparent);
  pointer-events: none;
}

.fresh-market-card:hover::before {
  opacity: 1;
}

.fresh-market-gradient {
  background: linear-gradient(135deg, #fef9f0, #e8722a);
}

.fresh-market-gradient-text {
  background: linear-gradient(135deg, #fef9f0, #e8722a);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.fresh-market-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(254, 249, 240, 0.08);
}

.fresh-market-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.fresh-market-animate-in {
  animation: fresh-market-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 55,
  "contrast": {
    "score": 41,
    "ratio": 4.75,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#2d5016",
        "bg": "#fef9f0",
        "ratio": 8.82,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#8b4513",
        "bg": "#fef9f0",
        "ratio": 6.77,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#8b7355",
        "bg": "#fef9f0",
        "ratio": 4.28,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#2d5016",
        "bg": "#ffffff",
        "ratio": 9.25,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#8b4513",
        "bg": "#ffffff",
        "ratio": 7.1,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#e8722a",
        "ratio": 3.06,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#2d5016",
        "bg": "#e8722a",
        "ratio": 3.03,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#8b4513",
        "bg": "#e8722a",
        "ratio": 2.32,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#2d5016",
        "bg": "#f5c542",
        "ratio": 5.7,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#8b4513",
        "bg": "#f5c542",
        "ratio": 4.38,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#2d5016",
        "bg": "#2d5016",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#8b4513",
        "bg": "#2d5016",
        "ratio": 1.3,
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
  "grade": "D"
}
```
