# Tropical Paradise（热带天堂）

- **Slug**: `tropical-paradise`
- **类型**: visual · **分类**: modern
- **关键词**: 热带、天堂、棕榈、花卉、阳光、度假、明快
- **在线 Demo**: https://www.stylekit.top/zh/styles/tropical-paradise

## 定位与设计哲学

热带度假风设计，棕榈叶、鲜艳花卉色彩、阳光沙滩的明快基调。适合旅游、度假村、生活方式和餐饮品牌。

> Tropical resort-inspired design with palm leaves, vivid floral colors, and a bright sun-and-sand tone. Ideal for travel, resorts, lifestyle, and food-and-beverage brands.

Tropical Paradise（热带天堂）风格汲取热带岛屿的自然色彩与度假氛围，将阳光、海洋、棕榈叶和热带花卉的鲜活能量注入数字界面。

核心理念：
- 明快色彩：珊瑚红、芒果黄、棕榈绿与蓝绿色的大胆组合，传递热带的活力与热情
- 阳光基调：温暖的淡黄底色如同阳光洒落的沙滩，让人感到放松与愉悦
- 自然灵感：棕榈叶的有机形态、花卉的缤纷色彩融入设计元素中
- 度假体验：整体氛围传达轻松、自在、充满期待的度假感受

这种风格非常适合旅游度假村、热带餐饮、冲浪品牌、热带水果饮料、岛屿婚礼策划以及户外生活方式品牌。

设计时应大胆使用鲜艳色彩但保持协调，通过圆润的形状和充足的留白让画面保持通透感。热带风格不是杂乱无章的色彩堆砌，而是像热带花园一样——缤纷却有秩序，热烈却不失优雅。

## 官方设计系统完整规范（aiRules）

你是一个 Tropical Paradise 设计风格的前端开发专家。生成的所有代码必须严格遵守以下约束：

## 绝对禁止

- 禁止使用深色/黑色背景主题
- 禁止使用灰色调为主的配色
- 禁止使用尖锐的直角和棱角 rounded-none
- 禁止使用沉闷的暗色调
- 禁止使用过于密集的布局
- 禁止使用冷色调的阴影
- 禁止使用过于正式的衬线字体
- 禁止使用僵硬的短促线性动画破坏度假松弛感
- 禁止使用暗灰重阴影替代热带彩色光晕

## 必须遵守

- 使用蓝绿主色 #00897b 搭配暖黄底色 #fffde7
- 强调色使用珊瑚红 #ff6f61 和芒果黄 #ffc107
- 圆角使用 rounded-2xl 或 rounded-full，传达柔和度假感
- 阴影使用彩色温暖阴影如 shadow-[0_4px_20px_rgba(0,137,123,0.2)]
- 使用大号圆润字体，标题可搭配 font-bold 和 tracking-tight
- 交互状态明快活泼：hover 时使用亮色变化
- 背景可使用微妙的暖色渐变 from-[#fffde7] to-[#fff8e1]
- 保持充足的留白和通透感
- hover 使用波浪漂浮感（轻旋转+上浮+小幅 scale），避免机械位移
- 阴影强调热带阳光色彩（teal/coral）而非灰黑阴影
- 卡片装饰点在 hover 时可做微幅弹动，模拟海风拂动

## 配色

主色调：
- 蓝绿: #00897b
- 阳光白: #fffde7
- 珊瑚红: #ff6f61
- 芒果黄: #ffc107
- 棕榈绿: #4caf50

## 特殊元素

- 圆形装饰模糊球 (blur-3xl)
- 彩色小圆点装饰
- 渐变背景 from-[#fffde7] to-[#fff8e1]
- 明快的 hover 上浮动画

## Animation & Interaction Rules

- Wave Drift: hover 使用轻旋转 + 上浮 + 微缩放（如 -translate-y-2 rotate-1 scale-[1.02]），并配合 duration-500 ease-in-out。
- Tropical Sun Glow: 悬停阴影扩散需采用 teal/coral 等热带色，不用暗灰阴影。
- Breeze Response: 彩色装饰点在 hover 产生短促微弹动，模拟海风吹拂。
- Fluid Clicks: active 使用柔和 scale-95 与阴影收敛，营造踩在沙滩上的下压感。

## 必须遵循（Do）

- 使用蓝绿主色 #00897b 搭配暖黄底色 #fffde7
- 强调色使用珊瑚红 #ff6f61 和芒果黄 #ffc107
- 圆角使用 rounded-2xl 或 rounded-full，传达柔和度假感
- 阴影使用彩色温暖阴影如 shadow-[0_4px_20px_rgba(0,137,123,0.2)]
- 使用大号圆润字体，标题可搭配 font-bold 和 tracking-tight
- 交互状态明快活泼：hover 时使用亮色变化
- 背景可使用微妙的暖色渐变 from-[#fffde7] to-[#fff8e1]
- 保持充足的留白和通透感
- hover 使用波浪漂浮感（轻旋转+上浮+小幅 scale），避免机械位移
- 阴影强调热带阳光色彩（teal/coral）而非灰黑阴影
- 卡片装饰点在 hover 时可做微幅弹动，模拟海风拂动

## 绝对禁止（Don't）

- 禁止使用深色/黑色背景主题
- 禁止使用灰色调为主的配色
- 禁止使用尖锐的直角和棱角 rounded-none
- 禁止使用沉闷的暗色调
- 禁止使用过于密集的布局
- 禁止使用冷色调的阴影
- 禁止使用过于正式的衬线字体
- 禁止使用僵硬的短促线性动画破坏度假松弛感
- 禁止使用暗灰重阴影替代热带彩色光晕

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#00897b]/20",
    "radius": "rounded-2xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_2px_8px_rgba(0,137,123,0.08)]",
    "md": "shadow-[0_4px_20px_rgba(0,137,123,0.12)]",
    "lg": "shadow-[0_8px_30px_rgba(0,137,123,0.18)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_8px_30px_rgba(0,137,123,0.15)]",
    "focus": "focus:shadow-[0_0_0_3px_rgba(0,137,123,0.15)]",
    "colored": {
      "teal": "shadow-[0_4px_20px_rgba(0,137,123,0.2)]",
      "coral": "shadow-[0_4px_20px_rgba(255,111,97,0.2)]",
      "mango": "shadow-[0_4px_20px_rgba(255,193,7,0.2)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300",
    "active": "active:translate-y-0",
    "hoverScale": "hover:-translate-y-1",
    "hoverOpacity": "hover:bg-[#00796b]"
  },
  "typography": {
    "heading": "font-bold tracking-tight",
    "body": "font-sans text-gray-600",
    "mono": "font-mono text-sm",
    "sizes": {
      "hero": "text-5xl md:text-6xl lg:text-7xl",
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
      "primary": "bg-[#fffde7]",
      "secondary": "bg-white",
      "accent": [
        "bg-[#00897b]",
        "bg-[#ff6f61]",
        "bg-[#ffc107]",
        "bg-[#4caf50]"
      ]
    },
    "text": {
      "primary": "text-[#00897b]",
      "secondary": "text-gray-700",
      "muted": "text-gray-500"
    },
    "button": {
      "primary": "bg-[#00897b] text-white",
      "secondary": "bg-white text-[#00897b] border-2 border-[#00897b]/20"
    }
  },
  "forbidden": {
    "classes": [
      "bg-black",
      "bg-gray-900",
      "bg-gray-800",
      "rounded-none",
      "text-gray-900",
      "shadow-[0_0_16px_rgba(0,0,0",
      "font-serif"
    ],
    "patterns": [
      "^bg-(?:black|gray-[89])",
      "^rounded-none$"
    ],
    "reasons": {
      "bg-black": "Tropical Paradise uses warm, sunny backgrounds; dark themes are forbidden",
      "bg-gray-900": "Tropical Paradise uses warm, sunny backgrounds; dark themes are forbidden",
      "rounded-none": "Tropical Paradise uses rounded shapes (rounded-2xl or rounded-full)",
      "font-serif": "Tropical Paradise uses clean sans-serif fonts for a modern, casual feel"
    }
  },
  "required": {
    "button": [
      "rounded-full",
      "font-bold",
      "shadow-lg",
      "transition-all",
      "duration-300"
    ],
    "card": [
      "bg-[#fffde7]",
      "rounded-2xl"
    ],
    "input": [
      "bg-white",
      "border-2",
      "border-[#00897b]/20",
      "rounded-full",
      "focus:border-[#00897b]",
      "focus:outline-none",
      "transition-all",
      "duration-300"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Tropical Paradise 全局样式 */

:root {
  --tp-teal: #00897b;
  --tp-teal-dark: #00796b;
  --tp-sunshine: #fffde7;
  --tp-coral: #ff6f61;
  --tp-mango: #ffc107;
  --tp-palm: #4caf50;
}

/* 阳光渐变背景 */
.tp-sunshine-bg {
  background: linear-gradient(180deg, var(--tp-sunshine) 0%, #fff8e1 100%);
}

/* 热带色彩渐变 */
.tp-tropical-gradient {
  background: linear-gradient(135deg, var(--tp-teal) 0%, var(--tp-palm) 100%);
}

/* 珊瑚强调 */
.tp-coral-accent {
  background-color: rgba(255, 111, 97, 0.1);
  color: var(--tp-coral);
}

/* 棕榈叶装饰阴影 */
.tp-palm-shadow {
  box-shadow: 0 4px 20px rgba(0, 137, 123, 0.15);
}

/* 度假卡片悬停效果 */
.tp-card-hover {
  transition: all 0.3s ease;
}
.tp-card-hover:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(0, 137, 123, 0.2);
}
@keyframes tropical-paradise-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes tropical-paradise-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.tropical-paradise-card {
  position: relative;
  overflow: hidden;
}

.tropical-paradise-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(0, 137, 123, 0.05), transparent);
  pointer-events: none;
}

.tropical-paradise-card:hover::before {
  opacity: 1;
}

.tropical-paradise-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(0, 137, 123, 0.08);
}

.tropical-paradise-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.tropical-paradise-animate-in {
  animation: tropical-paradise-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 47,
  "contrast": {
    "score": 30,
    "ratio": 4.35,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#00897b",
        "bg": "#fffde7",
        "ratio": 4.21,
        "aa": false,
        "aaa": false,
        "context": "Text on background"
      },
      {
        "fg": "#374151",
        "bg": "#fffde7",
        "ratio": 10.04,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#6b7280",
        "bg": "#fffde7",
        "ratio": 4.71,
        "aa": true,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#00897b",
        "bg": "#ffffff",
        "ratio": 4.32,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#374151",
        "bg": "#ffffff",
        "ratio": 10.31,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#00897b",
        "ratio": 4.32,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#00897b",
        "bg": "#00897b",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#374151",
        "bg": "#00897b",
        "ratio": 2.39,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#00897b",
        "bg": "#ff6f61",
        "ratio": 1.58,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#374151",
        "bg": "#ff6f61",
        "ratio": 3.78,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#00897b",
        "bg": "#ffc107",
        "ratio": 2.65,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#374151",
        "bg": "#ffc107",
        "ratio": 6.32,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#00897b",
        "bg": "#4caf50",
        "ratio": 1.55,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#374151",
        "bg": "#4caf50",
        "ratio": 3.71,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-bold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
