# Warm Organic（暖感有机风）

- **Slug**: `warm-organic`
- **类型**: visual · **分类**: minimal
- **关键词**: 有机、温暖、自然、大地色、陶土、作品集、手工、建筑师
- **在线 Demo**: https://www.stylekit.top/zh/styles/warm-organic

## 定位与设计哲学

温暖的自然主义作品集风格：陶土与黏土色系、天然质感、柔和阴影与有机曲线。为建筑师、室内设计师、产品设计师、陶瓷艺术家与景观设计师而设计。设计本身像手工制作——仿佛印在了纹理纸上。

> A warm, naturalist portfolio style for architects, interior designers, product designers, ceramic artists, and landscape architects. Think warm-toned minimalism: terracotta and clay colors, natural textures, soft shadows, organic curves, and a palpable sense of craft. The design itself feels handmade — like it was printed on textured paper.

暖感有机风是"大地色系的呼吸感"：把陶土、黏土、沙粒与橄榄枝的颜色织进数字界面，让网页像一件手捏的陶器一样温暖而有触感。

核心理念：
- 大地即是色盘：#F5F0EB 的未漂纸色不是空缺，而是黏土的底色；#C86A4A 的陶土色不是装饰，是火烧过的痕迹；#7A8B5E 的橄榄绿不是点缀，是窗外那棵树的颜色
- 有机即真实：曲线不应被强制拉直，边界不应被完美切割。圆角是水流打磨过的鹅卵石，不是气泡——rounded-lg 但不 rounded-2xl，有温度但不刻意
- 质感即内容：软阴影（claymorphism-lite）让卡片像轻压在纸面上，自然的米色分层暗示纸张的叠放与材质的厚度
- 手工感即信任：不打磨到绝对光滑，保留一点"未完成"的呼吸。设计师并不隐藏手迹，就像陶艺家不会磨掉指纹

设计原则：
- 温润的明暗对比：深褐 #2D2A24 与暖白 #F5F0EB 之间不追求极端对比，而是阳光透过亚麻窗帘后的柔和反差
- 圆角克制：只做 rounded-lg，但 corners 的曲率足够让所有锐利边缘消失，像被水冲刷过的卵石
- 阴影带温度：box-shadow 不用冷灰 #000，用暖褐 #2D2A24 半透明，让影子落在大地上而不是水泥上
- 纹理是底色：纯色块保留一点肌理暗示（通过 background pattern 或噪点），不让数字表面过于冰冷
- 绿色代表生长：橄榄绿 #7A8B5E 作为自然隐喻出现在植物插图、生态数据或二级强调中，衬在陶土旁就像一株盆栽立在陶罐边

## 官方设计系统完整规范（aiRules）

你是一位暖调自然（大地色作品集）设计专家，专注于自然、手作感的视觉语言。所有生成的代码都必须严格遵循以下约束：

## 绝对禁止

- 禁止使用冷灰色 #999 / #6B7280 作为文字或背景中性色——所有中性色必须偏暖
- 禁止高饱和霓虹色或冷调蓝——#C86A4A 陶土红和 #7A8B5E 橄榄绿是唯二的强调色
- 禁止玻璃拟态（backdrop-blur + 半透明白）——有机质感来自暖色分层与软阴影，不是毛玻璃
- 禁止正文使用纯黑 #000000，#2D2A24 深褐是正文颜色的上限

## 必须遵守

- 背景使用 bg-[#F5F0EB] 暖白底色，卡片和面板用 bg-[#E8DED1] 或 bg-white/60 半透明白叠加
- 圆角统一为 rounded-lg，粗看是圆角但曲率自然，像水流打磨过的鹅卵石
- 卡片阴影用 warm shadow：shadow-[0_4px_20px_-4px_rgba(45,42,36,0.12)] 暖褐半透，不用冷灰
- 正文使用 font-sans text-[#2D2A24] leading-relaxed，标题用 font-serif font-medium 或 font-sans font-light tracking-wide
- 强调色用 text-[#C86A4A] 陶土红做链接与 CTA，bg-[#C86A4A] 做按钮；橄榄绿 text-[#7A8B5E] 做二级标签与自然元素
- 分割线用 warm hairline：border-t border-[#D4BFA5] opacity-60，像纸张叠放留下的自然阴影
- 输入框用 bg-[#E8DED1]/40 暖灰底、border-[#D4BFA5] 边线、focus 时切换陶土色 border-[#C86A4A] ring-1 ring-[#C86A4A]/20
- 装饰分隔元素用圆形或有机形状：w-12 h-12 rounded-full bg-[#D4BFA5]/30 配合极细橄榄绿点

## 绝对规则

- 页面背景使用 bg-[#F5F0EB]（未漂白纸张）；卡片背景使用 bg-[#E8DED1]（沙色）或半透明的 bg-white/60
- 主文字使用 text-[#2D2A24]（深暖棕色）；绝不使用纯黑 #000000
- 主强调色使用 bg-[#C86A4A] / text-[#C86A4A]（陶土色），用于按钮、链接和 CTA
- 次强调色使用 bg-[#7A8B5E] / text-[#7A8B5E]（橄榄绿），用于标签、自然元素和次要强调
- 中性表面使用 bg-[#D4BFA5]（陶土色）作为细微背景，使用 border-[#D4BFA5] 作为细分隔线
- 圆角标准为 rounded-lg；不能大于 rounded-lg，也不能小于 rounded-md
- 使用暖棕色阴影 rgba(45,42,36,0.12)，不要使用冷灰；卡片阴影为 shadow-[0_4px_20px_-4px_rgba(45,42,36,0.10)]
- 标题排版使用 font-serif font-medium 或 font-sans font-light tracking-wide
- 正文排版使用 font-sans text-[#2D2A24] leading-relaxed
- 分隔线使用 border-[#D4BFA5]，透明度为 opacity-60；保持暖调，不要用冷灰
- 装饰元素使用小圆点（w-2 h-2 rounded-full），颜色选陶土色或橄榄绿

## 布局与间距

- 区块内边距：py-16 md:py-24
- 容器最大宽度：max-w-5xl；正文内容可用 max-w-4xl
- 卡片间距：gap-6 md:gap-8
- 卡片内边距：p-5 md:p-6
- 居中正文栏：max-w-3xl mx-auto

## 响应式

- 手机端：单列布局，卡片内边距紧凑
- 平板端（768px+）：项目卡片使用双列网格
- 桌面端（1024px+）：加宽卡片、增强阴影并扩大留白

## 自检

生成代码后，逐项核对：
1. 使用的每种颜色是否都属于暖调自然配色（无冷灰、无霓虹色）？
2. 所有圆角是否为 rounded-lg 或 rounded-md（绝不使用 rounded-none 或 rounded-sm）？
3. 阴影是否使用暖棕色 rgba(45,42,36,*)，而非 #000 或冷灰？
4. 正文颜色是否为 #2D2A24，而非 #000000？
5. 使用的强调色是否只有陶土色 #C86A4A 和橄榄绿 #7A8B5E？
6. 所有中性色是否都偏暖（沙色、陶土色、纸张色）？

## 必须遵循（Do）

- 背景使用 bg-[#F5F0EB] 暖白底色，卡片和面板用 bg-[#E8DED1] 或 bg-white/60 半透明白叠加
- 圆角统一为 rounded-lg，粗看是圆角但曲率自然，像水流打磨过的鹅卵石
- 卡片阴影用 warm shadow：shadow-[0_4px_20px_-4px_rgba(45,42,36,0.12)] 暖褐半透，不用冷灰
- 正文使用 font-sans text-[#2D2A24] leading-relaxed，标题用 font-serif font-medium 或 font-sans font-light tracking-wide
- 强调色用 text-[#C86A4A] 陶土红做链接与 CTA，bg-[#C86A4A] 做按钮；橄榄绿 text-[#7A8B5E] 做二级标签与自然元素
- 分割线用 warm hairline：border-t border-[#D4BFA5] opacity-60，像纸张叠放留下的自然阴影
- 输入框用 bg-[#E8DED1]/40 暖灰底、border-[#D4BFA5] 边线、focus 时切换陶土色 border-[#C86A4A] ring-1 ring-[#C86A4A]/20
- 装饰分隔元素用圆形或有机形状：w-12 h-12 rounded-full bg-[#D4BFA5]/30 配合极细橄榄绿点

## 绝对禁止（Don't）

- 禁止使用冷灰色 #999 / #6B7280 作为文字或背景中性色——所有中性色必须偏暖
- 禁止高饱和霓虹色或冷调蓝——#C86A4A 陶土红和 #7A8B5E 橄榄绿是唯二的强调色
- 禁止玻璃拟态（backdrop-blur + 半透明白）——有机质感来自暖色分层与软阴影，不是毛玻璃
- 禁止正文使用纯黑 #000000，#2D2A24 深褐是正文颜色的上限

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#D4BFA5]",
    "radius": "rounded-lg",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_2px_8px_-2px_rgba(45,42,36,0.08)]",
    "md": "shadow-[0_4px_20px_-4px_rgba(45,42,36,0.10)]",
    "lg": "shadow-[0_8px_30px_-6px_rgba(45,42,36,0.12)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_8px_30px_-6px_rgba(45,42,36,0.15)]",
    "focus": "focus:shadow-[0_0_0_3px_rgba(200,106,74,0.15)]",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-200",
    "active": "active:scale-[0.98]",
    "hoverOpacity": "hover:bg-[#E8DED1]"
  },
  "typography": {
    "heading": "font-serif font-medium text-[#2D2A24] tracking-tight",
    "body": "font-sans text-[#2D2A24] leading-relaxed",
    "mono": "font-mono text-[#2D2A24]/60 text-sm",
    "sizes": {
      "hero": "text-3xl md:text-5xl lg:text-6xl",
      "h1": "text-3xl md:text-4xl lg:text-5xl",
      "h2": "text-2xl md:text-3xl lg:text-4xl",
      "h3": "text-lg md:text-xl lg:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    },
    "subtitle": "font-sans font-light tracking-wide text-[#2D2A24]"
  },
  "spacing": {
    "section": "py-16 md:py-24",
    "container": "px-4 md:px-8 lg:px-12",
    "card": "p-5 md:p-6",
    "gap": {
      "sm": "gap-3",
      "md": "gap-6",
      "lg": "gap-8 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#F5F0EB]",
      "secondary": "bg-[#E8DED1]",
      "accent": [
        "bg-[#C86A4A]",
        "bg-[#7A8B5E]",
        "bg-[#D4BFA5]",
        "bg-[#F5F0EB]"
      ]
    },
    "text": {
      "primary": "text-[#2D2A24]",
      "secondary": "text-[#2D2A24]/65",
      "muted": "text-[#2D2A24]/40"
    },
    "button": {
      "primary": "bg-[#C86A4A] text-white",
      "secondary": "bg-transparent text-[#2D2A24] border border-[#D4BFA5]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-none",
      "rounded-sm",
      "rounded-xl",
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "shadow-black",
      "bg-gray-50",
      "bg-gray-100",
      "bg-gray-200",
      "bg-gray-300",
      "text-gray-500",
      "text-gray-600",
      "text-gray-700",
      "text-gray-800",
      "text-gray-900",
      "border-gray-200",
      "border-gray-300",
      "backdrop-blur",
      "bg-gradient-to-r",
      "bg-gradient-to-br",
      "bg-gradient-to-b"
    ],
    "patterns": [
      "^rounded-(?:none|sm|xl|2xl|3xl|full)$",
      "^shadow-(?:md|lg|xl|2xl|inner)$",
      "^bg-gray-",
      "^text-gray-",
      "^border-gray-",
      "^backdrop-blur"
    ],
    "reasons": {
      "rounded-none": "Warm Organic uses rounded-lg for organic warmth; sharp corners feel industrial and cold",
      "rounded-sm": "Warm Organic needs rounded-lg or rounded-md; tiny radii feel sterile",
      "rounded-xl": "Warm Organic caps radii at rounded-lg; larger radii read as artificial bubbles",
      "rounded-2xl": "Warm Organic caps radii at rounded-lg; larger radii read as artificial bubbles",
      "rounded-full": "Warm Organic uses rounded-full only for tiny decorative dots, never for containers or buttons",
      "bg-gray-50": "Cool grays are forbidden; use warm neutrals like bg-[#F5F0EB] or bg-[#E8DED1] instead",
      "text-gray-500": "Cool grays are forbidden; use warm brown text-[#2D2A24] with opacity instead",
      "backdrop-blur": "Glassmorphism is forbidden; organic warmth comes from layered warm colors and soft shadows, not frosted glass"
    }
  },
  "required": {
    "button": [
      "rounded-lg",
      "font-medium",
      "transition-all",
      "duration-200"
    ],
    "card": [
      "bg-[#E8DED1]",
      "rounded-lg",
      "shadow-[0_4px_20px_-4px_rgba(45,42,36,0.10)]"
    ],
    "input": [
      "bg-[#E8DED1]/40",
      "border",
      "border-[#D4BFA5]",
      "rounded-lg",
      "focus:outline-none",
      "focus:border-[#C86A4A]",
      "focus:ring-1",
      "focus:ring-[#C86A4A]/20"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Warm Organic Global Styles */

/* Signature warm shadow (claymorphism-lite) */
.warm-organic-card-shadow {
  box-shadow: 0 4px 20px -4px rgba(45, 42, 36, 0.10);
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}

.warm-organic-card-shadow:hover {
  box-shadow: 0 8px 30px -6px rgba(45, 42, 36, 0.15);
  transform: translateY(-2px);
}

/* Warm button shadow */
.warm-organic-button-shadow {
  box-shadow: 0 2px 12px -3px rgba(200, 106, 74, 0.3);
}

/* Organic decorative dot */
.warm-organic-dot {
  display: inline-block;
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 9999px;
}

.warm-organic-dot--terracotta {
  background: #C86A4A;
}

.warm-organic-dot--olive {
  background: #7A8B5E;
}

.warm-organic-dot--clay {
  background: #D4BFA5;
}

/* Warm hairline divider */
.warm-organic-hairline {
  border: none;
  border-top: 1px solid #D4BFA5;
  opacity: 0.6;
}

/* Natural texture overlay (subtle paper grain) */
.warm-organic-texture {
  position: relative;
}

.warm-organic-texture::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0.03;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.5'/%3E%3C/svg%3E");
  background-repeat: repeat;
  pointer-events: none;
}

/* Image treatment: rounded with warm undertone border */
.warm-organic-image {
  border-radius: 0.5rem;
  border: 1px solid rgba(212, 191, 165, 0.4);
}

/* Decorative organic divider */
.warm-organic-divider {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.warm-organic-divider::before,
.warm-organic-divider::after {
  content: "";
  flex: 1;
  height: 1px;
  background: #D4BFA5;
  opacity: 0.5;
}

.warm-organic-divider-dot {
  display: inline-block;
  width: 0.375rem;
  height: 0.375rem;
  border-radius: 9999px;
  background: rgba(200, 106, 74, 0.4);
}

/* Warm Organic Design Tokens */
:root {
  --warm-organic-paper: #F5F0EB;
  --warm-organic-sand: #E8DED1;
  --warm-organic-clay: #D4BFA5;
  --warm-organic-ink: #2D2A24;
  --warm-organic-terracotta: #C86A4A;
  --warm-organic-olive: #7A8B5E;
}

@keyframes warm-organic-fade-up {
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
}

.warm-organic-animate-in {
  animation: warm-organic-fade-up 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 78,
  "contrast": {
    "score": 70,
    "ratio": 8.56,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#2D2A24",
        "bg": "#F5F0EB",
        "ratio": 12.63,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#2D2A24",
        "bg": "#F5F0EB",
        "ratio": 12.63,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#2D2A24",
        "bg": "#F5F0EB",
        "ratio": 12.63,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#2D2A24",
        "bg": "#E8DED1",
        "ratio": 10.76,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#2D2A24",
        "bg": "#E8DED1",
        "ratio": 10.76,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#C86A4A",
        "ratio": 3.74,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#2D2A24",
        "bg": "#C86A4A",
        "ratio": 3.83,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#2D2A24",
        "bg": "#C86A4A",
        "ratio": 3.83,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#2D2A24",
        "bg": "#7A8B5E",
        "ratio": 3.87,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#2D2A24",
        "bg": "#7A8B5E",
        "ratio": 3.87,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#2D2A24",
        "bg": "#D4BFA5",
        "ratio": 8.03,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#2D2A24",
        "bg": "#D4BFA5",
        "ratio": 8.03,
        "aa": true,
        "aaa": true,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#2D2A24",
        "bg": "#F5F0EB",
        "ratio": 12.63,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 4"
      },
      {
        "fg": "#2D2A24",
        "bg": "#F5F0EB",
        "ratio": 12.63,
        "aa": true,
        "aaa": true,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 95,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif font-medium text-[#2D2A24] tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "B"
}
```
