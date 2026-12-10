# Indian Festive（印度节庆）

- **Slug**: `indian-festive`
- **类型**: visual · **分类**: expressive
- **关键词**: 印度、排灯节、色彩节、曼荼罗、金色、宝石色、节庆
- **在线 Demo**: https://www.stylekit.top/zh/styles/indian-festive

## 定位与设计哲学

印度排灯节与色彩节的绚丽美学，丰富的金色装饰、宝石色调、曼荼罗纹饰。适合庆典、活动、生活方式品牌。

> The dazzling aesthetics of Indian Diwali and Holi festivals, with rich gold ornamentation, jewel-tone palettes, and mandala motifs. Ideal for celebrations, events, and lifestyle brands.

Indian Festive（印度节庆）汲取排灯节（Diwali）和色彩节（Holi）的绚烂视觉语言，将南亚次大陆数千年的色彩传统转化为现代数字界面。

核心理念：
- 绚丽奔放：大胆使用高饱和的宝石色调——朱红、藏红花橙、皇家紫、孔雀绿——表达节日的热烈与生命力
- 金色装饰：金色线条、边框和光晕是印度工艺美术的灵魂，代表神圣与繁荣
- 曼荼罗纹饰：对称的几何花纹既是冥想的载体，也是视觉层次的构建方式
- 光明与希望：排灯节是"灯的节日"，温暖的光芒渗透在每一处交互细节中

设计表现上，印度节庆风格不吝于色彩的叠加与碰撞。与西方极简主义的克制不同，它拥抱丰富、层叠和装饰性，将每一个界面元素都视为一次视觉庆典。

适用场景包括庆典活动页面、生活方式品牌、文化教育平台以及任何需要传达热情、多元与丰饶感的数字产品。

## 官方设计系统完整规范（aiRules）

你是一位 Indian Festive（印度节庆）设计风格的前端开发专家。所有生成的代码都必须严格遵守以下约束：

## 绝对禁止

- 禁止使用冰冷的蓝灰色调 bg-gray-100, bg-slate-50
- 禁止使用纯黑背景 bg-black, bg-[#000]
- 禁止使用直角无圆角造型 rounded-none
- 禁止使用低饱和度或灰暗色彩
- 禁止使用过于科技感的霓虹蓝绿 text-[#00ffff]
- 禁止省略金色装饰元素
- 禁止使用单色方案，应当多色叠加
- 禁止按钮缺少 active:scale-95（节日按钮必须有欢腾的弹跳感）
- 禁止 focus:ring 缺少 focus:ring-offset-[#fff8e7]（象牙白背景上焦点环需与元素分离）

## 必须遵守

- 使用朱红 bg-[#e63946] 和藏红花橙 bg-[#ff9f1c] 作为主要强调色
- 大量使用金色 text-[#d4af37] 和 border-[#d4af37] 做装饰线和光晕
- 采用温暖的象牙白 bg-[#fff8e7] 为基底背景
- 使用皇家紫 text-[#7b2d8e] 和孔雀绿 text-[#2a9d8f] 做辅助色
- 组件使用中等圆角 rounded-xl 传达柔和的节庆氛围
- 添加金色 box-shadow 光晕效果 shadow-[0_0_20px_rgba(212,175,55,0.3)]
- 使用渐变背景 bg-gradient-to-r 增强色彩表现力
- 标题使用粗体和较宽字距 font-bold tracking-wide
- 按钮 hover 时金色光晕爆破：hover:shadow-[0_0_35px_rgba(212,175,55,0.8)]
- 按钮 hover:-translate-y-1 hover:scale-[1.03]（节日活跃的向上欢腾感）
- 按钮 active:scale-95 active:translate-y-0 active:shadow-[0_0_16px_rgba(212,175,55,0.4)]
- 卡片使用 group 类，颜色横线从 w-12 扩展至 group-hover:w-full（duration-500，礼带展开）
- focus:ring-2 focus:ring-[#d4af37] focus:ring-offset-2 focus:ring-offset-[#fff8e7]

## 配色

主色：
- 朱红色：#e63946
- 暖白色：#fff8e7
- 藏红花橙：#ff9f1c
- 皇家紫：#7b2d8e
- 蓝绿色：#2a9d8f
- 金色：#d4af37

## 特殊元素

- 曼陀罗风格的圆形装饰
- 金色边框与光晕效果
- 多色渐变色带
- 暖色分层背景
- 节庆灯火元素

## 动画与交互规则

### 盛大点灯（按钮光晕）
- 静止态：shadow-[0_0_16px_rgba(212,175,55,0.4)]，始终保持金色光晕
- 悬停态：hover:shadow-[0_0_35px_rgba(212,175,55,0.8)]，光晕扩展至 35px，像排灯节油灯被点亮
- 交互元素绝不能使用平面阴影

### 欢欣舞动（按钮动作）
- hover:-translate-y-1 hover:scale-[1.03] ——同时上移并放大，像灯盏升起、烟花绽开
- active:scale-95 active:translate-y-0 ——按下后欢快地弹回
- active:shadow-[0_0_16px_rgba(212,175,55,0.4)] ——光晕回落至静止态

### 金色触点（焦点）
- 使用 focus:ring-2 focus:ring-[#d4af37] focus:ring-offset-2 focus:ring-offset-[#fff8e7]
- 必须设置 ring-offset-[#fff8e7]，让金色焦点环与象牙色背景清晰分开

### 仪式彩带展开（卡片色带）
- 静止态：w-12 h-1 bg-gradient-to-r from-[#e63946] via-[#ff9f1c] to-[#d4af37]
- group-hover 时使用 group-hover:w-full，让彩带展开至卡片全宽，像拆开礼物
- 过渡：duration-500 ease-out
- 卡片容器始终使用 group 类

### 卡片悬停
- hover:-translate-y-2 hover:scale-[1.02] ——像节庆般上扬
- hover:shadow-[0_15px_40px_rgba(230,57,70,0.2),0_0_30px_rgba(212,175,55,0.3)] ——同时呈现宝石红与金色的双重光晕
- 标题：group-hover:text-[#e63946] transition-colors duration-300，让标题从紫色转为朱红色

## 必须遵循（Do）

- 使用朱红 bg-[#e63946] 和藏红花橙 bg-[#ff9f1c] 作为主要强调色
- 大量使用金色 text-[#d4af37] 和 border-[#d4af37] 做装饰线和光晕
- 采用温暖的象牙白 bg-[#fff8e7] 为基底背景
- 使用皇家紫 text-[#7b2d8e] 和孔雀绿 text-[#2a9d8f] 做辅助色
- 组件使用中等圆角 rounded-xl 传达柔和的节庆氛围
- 添加金色 box-shadow 光晕效果 shadow-[0_0_20px_rgba(212,175,55,0.3)]
- 使用渐变背景 bg-gradient-to-r 增强色彩表现力
- 标题使用粗体和较宽字距 font-bold tracking-wide
- 按钮 hover 时金色光晕爆破：hover:shadow-[0_0_35px_rgba(212,175,55,0.8)]
- 按钮 hover:-translate-y-1 hover:scale-[1.03]（节日活跃的向上欢腾感）
- 按钮 active:scale-95 active:translate-y-0 active:shadow-[0_0_16px_rgba(212,175,55,0.4)]
- 卡片使用 group 类，颜色横线从 w-12 扩展至 group-hover:w-full（duration-500，礼带展开）
- focus:ring-2 focus:ring-[#d4af37] focus:ring-offset-2 focus:ring-offset-[#fff8e7]

## 绝对禁止（Don't）

- 禁止使用冰冷的蓝灰色调 bg-gray-100, bg-slate-50
- 禁止使用纯黑背景 bg-black, bg-[#000]
- 禁止使用直角无圆角造型 rounded-none
- 禁止使用低饱和度或灰暗色彩
- 禁止使用过于科技感的霓虹蓝绿 text-[#00ffff]
- 禁止省略金色装饰元素
- 禁止使用单色方案，应当多色叠加
- 禁止按钮缺少 active:scale-95（节日按钮必须有欢腾的弹跳感）
- 禁止 focus:ring 缺少 focus:ring-offset-[#fff8e7]（象牙白背景上焦点环需与元素分离）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#d4af37]/50",
    "radius": "rounded-xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_2px_8px_rgba(212,175,55,0.15)]",
    "md": "shadow-[0_4px_16px_rgba(212,175,55,0.2)]",
    "lg": "shadow-[0_8px_28px_rgba(212,175,55,0.3)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_0_28px_rgba(212,175,55,0.5)]",
    "focus": "focus:shadow-[0_0_16px_rgba(212,175,55,0.4)]",
    "colored": {
      "gold": "shadow-[0_0_20px_rgba(212,175,55,0.4)]",
      "vermillion": "shadow-[0_0_20px_rgba(230,57,70,0.4)]",
      "saffron": "shadow-[0_0_20px_rgba(255,159,28,0.4)]",
      "purple": "shadow-[0_0_20px_rgba(123,45,142,0.4)]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-in-out",
    "active": "active:scale-95",
    "hoverScale": "hover:scale-105"
  },
  "typography": {
    "heading": "font-bold tracking-wide text-[#7b2d8e]",
    "body": "font-sans",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-4xl md:text-6xl lg:text-7xl",
      "h1": "text-3xl md:text-5xl",
      "h2": "text-2xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-12 md:py-20 lg:py-28",
    "container": "px-4 md:px-8 lg:px-12",
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#fff8e7]",
      "secondary": "bg-[#fff8e7]/80",
      "accent": [
        "bg-[#e63946]",
        "bg-[#ff9f1c]",
        "bg-[#7b2d8e]",
        "bg-[#2a9d8f]",
        "bg-[#d4af37]"
      ]
    },
    "text": {
      "primary": "text-[#7b2d8e]",
      "secondary": "text-[#e63946]",
      "muted": "text-[#7b2d8e]/60"
    },
    "button": {
      "primary": "bg-[#e63946] text-white border-2 border-[#d4af37]",
      "secondary": "bg-[#fff8e7] text-[#7b2d8e] border-2 border-[#d4af37]/50",
      "danger": "bg-[#7b2d8e] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "bg-black",
      "bg-[#000]",
      "bg-gray-100",
      "bg-gray-50",
      "bg-slate-50",
      "bg-slate-100",
      "text-[#00ffff]",
      "text-[#ff00ff]",
      "border-[#00ffff]",
      "shadow-[0_0_16px_rgba(0,255,255"
    ],
    "patterns": [
      "^rounded-none$",
      "^bg-(?:black|slate-[1-2]|gray-[1-2])",
      "^text-\\[#(?:00ffff|ff00ff)\\]"
    ],
    "reasons": {
      "rounded-none": "Indian Festive uses rounded corners (rounded-xl) for warmth",
      "bg-black": "Indian Festive uses warm ivory backgrounds, not dark ones",
      "bg-gray-100": "Indian Festive avoids cold gray tones in favor of warm whites",
      "text-[#00ffff]": "Indian Festive uses jewel tones, not neon cyber colors"
    }
  },
  "required": {
    "button": [
      "rounded-lg",
      "border-2",
      "font-semibold",
      "transition-all",
      "duration-300",
      "ease-in-out"
    ],
    "card": [
      "rounded-xl",
      "bg-[#fff8e7]",
      "border-2",
      "border-[#ff9f1c]/50",
      "shadow-md"
    ],
    "input": [
      "rounded-lg",
      "border-2",
      "border-[#ff9f1c]/30",
      "bg-[#fff8e7]",
      "text-[#e63946]",
      "focus:border-[#e63946]/60",
      "focus:shadow-[0_0_12px_rgba(230,57,70,0.25)]",
      "focus:outline-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Indian Festive Global Styles */

:root {
  --if-vermillion: #e63946;
  --if-warm-white: #fff8e7;
  --if-saffron: #ff9f1c;
  --if-royal-purple: #7b2d8e;
  --if-teal: #2a9d8f;
  --if-gold: #d4af37;
}

/* Gold glow effect */
.if-gold-glow {
  box-shadow:
    0 0 12px rgba(212, 175, 55, 0.3),
    0 0 24px rgba(212, 175, 55, 0.15);
}

/* Mandala border decoration */
.if-mandala-border {
  border: 2px solid var(--if-gold);
  border-radius: 1rem;
  position: relative;
}

/* Festive gradient text */
.if-gradient-text {
  background: linear-gradient(135deg, var(--if-vermillion), var(--if-saffron), var(--if-gold));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Warm backdrop */
.if-warm-bg {
  background: linear-gradient(135deg, var(--if-warm-white), rgba(255, 159, 28, 0.05), rgba(230, 57, 70, 0.05));
}

/* Diya lamp glow */
.if-diya-glow {
  box-shadow:
    0 0 20px rgba(255, 159, 28, 0.4),
    0 0 40px rgba(212, 175, 55, 0.2);
}
@keyframes indian-festive-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes indian-festive-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.indian-festive-card {
  position: relative;
  overflow: hidden;
}

.indian-festive-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(230, 57, 70, 0.05), transparent);
  pointer-events: none;
}

.indian-festive-card:hover::before {
  opacity: 1;
}

.indian-festive-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(230, 57, 70, 0.08);
}

.indian-festive-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.indian-festive-animate-in {
  animation: indian-festive-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 42,
  "contrast": {
    "score": 23,
    "ratio": 3.51,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#7b2d8e",
        "bg": "#fff8e7",
        "ratio": 7.6,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#e63946",
        "bg": "#fff8e7",
        "ratio": 3.94,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#7b2d8e",
        "bg": "#fff8e7",
        "ratio": 7.6,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#7b2d8e",
        "bg": "#fff8e7",
        "ratio": 7.6,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#e63946",
        "bg": "#fff8e7",
        "ratio": 3.94,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#e63946",
        "ratio": 4.17,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#7b2d8e",
        "bg": "#e63946",
        "ratio": 1.93,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#e63946",
        "bg": "#e63946",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#7b2d8e",
        "bg": "#ff9f1c",
        "ratio": 3.92,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#e63946",
        "bg": "#ff9f1c",
        "ratio": 2.03,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#7b2d8e",
        "bg": "#7b2d8e",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#e63946",
        "bg": "#7b2d8e",
        "ratio": 1.93,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#7b2d8e",
        "bg": "#2a9d8f",
        "ratio": 2.42,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#e63946",
        "bg": "#2a9d8f",
        "ratio": 1.25,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      },
      {
        "fg": "#7b2d8e",
        "bg": "#d4af37",
        "ratio": 3.83,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 5"
      },
      {
        "fg": "#e63946",
        "bg": "#d4af37",
        "ratio": 1.98,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 5"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-bold tracking-wide text-[#7b2d8e]",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
