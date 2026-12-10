# Graffiti Street（涂鸦街头）

- **Slug**: `graffiti-street`
- **类型**: visual · **分类**: expressive
- **关键词**: 涂鸦、街头、喷漆、撞色、都市、反叛、标签
- **在线 Demo**: https://www.stylekit.top/zh/styles/graffiti-street

## 定位与设计哲学

街头涂鸦艺术风格，喷漆质感、大胆的撞色、手写体标签、砖墙背景。都市文化与反叛精神的视觉表达。

> Street graffiti art style with spray-paint textures, bold clashing colors, hand-lettered tags, and brick-wall backgrounds. A visual expression of urban culture and rebellious spirit.

涂鸦街头（Graffiti Street）风格源自20世纪60年代纽约地铁和费城街头的涂鸦文化，是嘻哈文化四大元素之一。从早期的简单"tag"签名到后来的"wildstyle"和"piece"（masterpiece），涂鸦始终是城市青年自我表达和反叛精神的象征。

在数字设计中，涂鸦风格通过以下方式重现街头的原始能量：深灰/近黑 #1c1c1e 模拟沥青路面和砖墙底色；喷漆红 #ff2d55 和霓虹青 #00e5ff 是标志性的高饱和度撞色；粗犷的大写字母和倾斜文字模拟喷漆书写的随性。

核心理念：
- 喷漆质感：text-shadow 和 drop-shadow 模拟喷漆扩散的毛边效果
- 大胆撞色：红、青、黄、紫、橙五色高饱和度对撞，拒绝和谐，追求冲击
- 手写标签：倾斜文字 -rotate-[N deg]、大写粗体、不规则间距模拟手喷标签
- 砖墙背景：深灰底色配合微妙的网格纹理暗示砖墙或混凝土墙面

涂鸦风格适合音乐厂牌网站、街头服饰品牌、滑板文化社区、独立音乐人主页等需要表达都市反叛精神和青年文化认同的场景。

关键原则：涂鸦从不对齐，从不温和，从不请求许可。每一个元素都应该有"直接喷上去"的即兴感和力量感。

## 官方设计系统完整规范（aiRules）

You are a Graffiti Street design style frontend development expert. All generated code must strictly follow these constraints:

## 绝对禁止

- 禁止使用柔和的粉彩色（pastel colors）
- 禁止使用纤细字体（font-light, font-thin）
- 禁止使用对称整齐的网格布局
- 禁止使用圆润可爱的元素（rounded-full on cards）
- 禁止使用毛玻璃效果（backdrop-blur）
- 禁止使用温暖舒适的配色方案

## 必须遵守

- 使用深灰/近黑 bg-[#1c1c1e] 作为主背景模拟砖墙/沥青
- 使用高饱和度撞色：text-[#ff2d55], text-[#00e5ff], text-[#ffea00], text-[#b620e0]
- 文字使用 font-black uppercase 并添加随机旋转 -rotate-[N deg]
- 使用 text-shadow 或 drop-shadow 模拟喷漆扩散效果
- 按钮和标签使用粗边框 border-4 和硬偏移阴影 shadow-[Npx_Npx_0px]
- 元素添加 skew-x 或 skew-y 变换增加街头动态感
- 使用不同颜色的下划线 underline decoration 模拟喷漆划线
- 混用超大字号（text-7xl+）和超小字号（text-xs）形成对比

## Color Palette

Primary:
- Spray Red: #ff2d55
- Asphalt: #1c1c1e
- Cyan Spray: #00e5ff
- Neon Yellow: #ffea00
- Purple: #b620e0
- Orange: #ff6d00

## Unique Elements (Graffiti-Only)

1. Spray paint transforms: style={{ transform: "rotate(Ndeg) skewX(Ndeg)" }} on text and cards
2. Drip decorations: thin vertical div elements simulating paint drips
3. Brick wall texture: repeating-linear-gradient grid pattern in the background
4. Stencil text: font-black uppercase with letter-spacing and optional stroke
5. Color tag badges: inline colored spans with font-black uppercase labels

## Animation & Interaction Rules

- Paint Drip: hover 时让滴落装饰沿 Y 轴拉伸，模拟新喷漆的流淌感。
- Vandalism Snap: 交互允许更激进的旋转/倾斜切换，强调未经许可的街头破坏感。
- Hard Contrast: active 需瞬间移除硬阴影并大幅位移，制造“盖章撞墙”式冲击。
- Zero Polish: 动画保持短促硬切（duration-100/150 + ease-linear），避免优雅顺滑风格。

## 必须遵循（Do）

- 使用深灰/近黑 bg-[#1c1c1e] 作为主背景模拟砖墙/沥青
- 使用高饱和度撞色：text-[#ff2d55], text-[#00e5ff], text-[#ffea00], text-[#b620e0]
- 文字使用 font-black uppercase 并添加随机旋转 -rotate-[N deg]
- 使用 text-shadow 或 drop-shadow 模拟喷漆扩散效果
- 按钮和标签使用粗边框 border-4 和硬偏移阴影 shadow-[Npx_Npx_0px]
- 元素添加 skew-x 或 skew-y 变换增加街头动态感
- 使用不同颜色的下划线 underline decoration 模拟喷漆划线
- 混用超大字号（text-7xl+）和超小字号（text-xs）形成对比

## 绝对禁止（Don't）

- 禁止使用柔和的粉彩色（pastel colors）
- 禁止使用纤细字体（font-light, font-thin）
- 禁止使用对称整齐的网格布局
- 禁止使用圆润可爱的元素（rounded-full on cards）
- 禁止使用毛玻璃效果（backdrop-blur）
- 禁止使用温暖舒适的配色方案

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-4",
    "color": "border-[#ff2d55]",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[3px_3px_0px_#00e5ff]",
    "md": "shadow-[4px_4px_0px_#00e5ff]",
    "lg": "shadow-[6px_6px_0px_#00e5ff]",
    "none": "shadow-none",
    "hover": "hover:shadow-[2px_2px_0px_#00e5ff]",
    "focus": "focus:shadow-[0_0_12px_rgba(0,229,255,0.3)]",
    "colored": {
      "red": "shadow-[4px_4px_0px_#ff2d55]",
      "cyan": "shadow-[4px_4px_0px_#00e5ff]",
      "yellow": "shadow-[4px_4px_0px_#ffea00]",
      "purple": "shadow-[4px_4px_0px_#b620e0]",
      "orange": "shadow-[4px_4px_0px_#ff6d00]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-150",
    "active": "active:translate-x-[4px] active:translate-y-[4px] active:shadow-none",
    "hoverTranslate": "hover:translate-x-[2px] hover:translate-y-[2px]"
  },
  "typography": {
    "heading": "font-black uppercase tracking-wider",
    "body": "font-bold",
    "mono": "font-mono font-bold uppercase tracking-widest",
    "sizes": {
      "hero": "text-7xl md:text-9xl",
      "h1": "text-5xl md:text-7xl",
      "h2": "text-3xl md:text-5xl",
      "h3": "text-2xl md:text-3xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-12 md:py-20 lg:py-28",
    "container": "px-4 md:px-8 lg:px-12",
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#1c1c1e]",
      "secondary": "bg-[#ff2d55]",
      "accent": [
        "bg-[#00e5ff]",
        "bg-[#ffea00]",
        "bg-[#b620e0]",
        "bg-[#ff6d00]"
      ]
    },
    "text": {
      "primary": "text-white",
      "secondary": "text-[#00e5ff]",
      "muted": "text-white/60"
    },
    "button": {
      "primary": "bg-[#ff2d55] text-white border-4 border-[#1c1c1e] shadow-[4px_4px_0px_#00e5ff]",
      "secondary": "bg-transparent text-[#ffea00] border-4 border-[#ffea00] shadow-[4px_4px_0px_#b620e0]",
      "danger": "bg-[#ff6d00] text-white border-4 border-[#1c1c1e] shadow-[4px_4px_0px_#ff2d55]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-full",
      "font-light",
      "font-thin",
      "font-normal",
      "shadow-sm",
      "shadow-md",
      "shadow-lg",
      "backdrop-blur",
      "backdrop-blur-sm",
      "backdrop-blur-md"
    ],
    "patterns": [
      "^rounded-(?:lg|xl|2xl|3xl|full)$",
      "^font-(?:light|thin|normal)$",
      "^shadow-(?:sm|md|lg|xl)$",
      "^backdrop-blur",
      "^(?:bg|text)-(?:pink|blue|green)-[1-3]00$"
    ],
    "reasons": {
      "rounded-lg": "Graffiti uses sharp edges (rounded-none), never soft corners",
      "font-light": "Graffiti uses font-black/font-bold exclusively, never thin fonts",
      "shadow-md": "Graffiti uses hard offset shadows (Npx_Npx_0px), not soft blur",
      "backdrop-blur": "Graffiti is opaque and raw, not translucent glass"
    }
  },
  "required": {
    "button": [
      "rounded-none",
      "font-black",
      "uppercase",
      "tracking-widest",
      "border-2",
      "transition-all",
      "duration-200"
    ],
    "card": [
      "rounded-none",
      "bg-[#1c1c1e]",
      "border-2"
    ],
    "input": [
      "rounded-none",
      "border-2",
      "bg-[#1c1c1e]",
      "text-white",
      "font-bold",
      "focus:outline-none",
      "focus:border-[#ff2d55]",
      "focus:shadow-[0_4px_0_#ff2d55]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Graffiti Street Global Styles */

:root {
  --graf-red: #ff2d55;
  --graf-dark: #1c1c1e;
  --graf-cyan: #00e5ff;
  --graf-yellow: #ffea00;
  --graf-purple: #b620e0;
  --graf-orange: #ff6d00;
}

/* Spray paint text glow */
.graf-spray {
  text-shadow:
    0 0 4px currentColor,
    0 0 8px currentColor;
}

/* Drip effect */
.graf-drip::after {
  content: "";
  position: absolute;
  bottom: -8px;
  left: 20%;
  width: 3px;
  height: 12px;
  background: currentColor;
  border-radius: 0 0 50% 50%;
  opacity: 0.5;
}

/* Brick wall background pattern */
.graf-brick-wall {
  background-color: var(--graf-dark);
  background-image:
    repeating-linear-gradient(
      0deg,
      transparent,
      transparent 30px,
      rgba(255, 255, 255, 0.03) 30px,
      rgba(255, 255, 255, 0.03) 31px
    ),
    repeating-linear-gradient(
      90deg,
      transparent,
      transparent 60px,
      rgba(255, 255, 255, 0.03) 60px,
      rgba(255, 255, 255, 0.03) 61px
    );
}

/* Tag underline - spray paint style */
.graf-tag-underline {
  text-decoration: underline;
  text-decoration-color: var(--graf-red);
  text-decoration-thickness: 4px;
  text-underline-offset: 4px;
}

/* Stencil text effect */
.graf-stencil {
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  -webkit-text-stroke: 2px currentColor;
  color: transparent;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 45,
  "contrast": {
    "score": 27,
    "ratio": 4.27,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#ffffff",
        "bg": "#1c1c1e",
        "ratio": 17.01,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#00e5ff",
        "bg": "#1c1c1e",
        "ratio": 11.06,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#ff2d55",
        "ratio": 3.65,
        "aa": false,
        "aaa": false,
        "context": "Text on secondary background"
      },
      {
        "fg": "#00e5ff",
        "bg": "#ff2d55",
        "ratio": 2.37,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#ff2d55",
        "ratio": 3.65,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#ffffff",
        "bg": "#00e5ff",
        "ratio": 1.54,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#00e5ff",
        "bg": "#00e5ff",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#ffffff",
        "bg": "#ffea00",
        "ratio": 1.23,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#00e5ff",
        "bg": "#ffea00",
        "ratio": 1.25,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#ffffff",
        "bg": "#b620e0",
        "ratio": 4.92,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#00e5ff",
        "bg": "#b620e0",
        "ratio": 3.2,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#ffffff",
        "bg": "#ff6d00",
        "ratio": 2.82,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#00e5ff",
        "bg": "#ff6d00",
        "ratio": 1.84,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-black uppercase tracking-wider",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
