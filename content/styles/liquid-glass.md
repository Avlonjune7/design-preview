# Liquid Glass（液态玻璃）

- **Slug**: `liquid-glass`
- **类型**: visual · **分类**: modern
- **关键词**: 液态玻璃、流动玻璃、Apple、透明材质、光学折射、浮动导航、回弹
- **在线 Demo**: https://www.stylekit.top/zh/styles/liquid-glass

## 定位与设计哲学

通透的玻璃浮在内容之上：中心清晰、边缘轻折光，白色细高光勾勒厚度。用在浮动导航、搜索和控制面板，触碰时轻压、拖动时伸展、松手后回弹。

> Clear glass floats above the content, bending detail near a fine white rim. Floating navigation, search, and controls compress on press, stretch with the gesture, and spring back on release.

玻璃属于操作层。先布置清晰的内容，再把用户下一步要用的导航、搜索和控制放在其上方。玻璃从场景借色，靠一条细高光表现厚度。折射集中在边缘，中心要能辨认原来的线条和纹理。

材质分成三种：清透玻璃给有纹理的图片或图形上的小控件；着色玻璃给菜单、搜索和设置；实体表面承载正文、列表和表格。动效来自手势：按下轻压，拖动时沿方向伸展，释放后迅速归位。

## 官方设计系统完整规范（aiRules）

# 液态玻璃 · 实现规范

## 绝对禁止

- 避免霓虹标题、彩虹边框、发光描边和夸张的 RGB 分离；真实折射边缘允许微量色散。
- 不要给每个卡片或每个导航按钮单独加一层玻璃。
- 不要用重度模糊掩盖背景，也不要把 CSS 模糊描述成实时折射。
- 不要让内容文字变形或让动效循环；也不要用纯颜色区分选中、禁用与聚焦。
- 不要将清透白字控件直接放在高亮背景上，或把拖动作为唯一操作方式。

## 必须遵守

- 把浮动导航和主要控件作为玻璃层，正文和长列表放在实体表面。
- 让中心保留背景细节，把中性折射和约 1px 的白色高光集中在边缘。
- 过亮、复杂或变化大的背景上提高着色浓度，保持文字和焦点清晰。
- 短操作用胶囊，浮层用 22–28px 圆角；底栏内共用一块移动的选中胶囊。
- 按压约 110ms，释放在约 420ms 内归位；键盘和触屏都能操作。
- 提供静止和实体材质选项；不支持实时折射时保留色调、细边和可读性。

## 材质与层级
- 先做内容层，再把玻璃放在操作层。阅读内容用纸白 #f3f2ed 或白色，标题和正文用墨色 #202929。
- 用深青灰 #25414a 的等高线、照片或滚动内容给玻璃提供可辨认的纹理。玻璃跟随场景色；不在材质本身涂彩虹。
- 清透玻璃用在经过对比度检查的深色媒体上，例如浮动底栏和单个工具按钮。中心低模糊，边缘约 1px 白色方向性高光。
- 着色玻璃用在搜索、菜单、设置面板等带文字的操作层，先保证清楚再保留少量背景。
- 正文、卡片内容、密集列表和表格保持实体表面。大面积玻璃会抹平内容层级。

## 光学实现
- 在支持的 Chromium 浏览器，必须默认启用真实 SVG 背景位移；只用半透明背景和 blur 不构成液态玻璃。位移图由曲面法线和 Snell 折射曲线生成，在中心完全中性，靠窄边带弯折。允许极轻的 RGB 色散。仅处理背景，把可交互子元素留在滤镜之外。
- 只有检测到可用的 SVG 背景滤镜且贴图准备好才启用折射。浏览器只支持模糊时，清透层可用约 4px，着色层约 12px；完全无滤镜时用实体填色。
- 先准备不透明底色和可靠文字对比，再逐步增强材质。用直线网格和深浅背景检查折射，避免以彩色边框模拟。

## 组件与交互
- 底栏使用一个共享胶囊容器，按钮用真实导航或可按压语义。选中态除颜色外有轮廓或位置；拖拽时选中胶囊横向拉伸，松手后落到目标，点按和键盘也能切换。
- 按钮和搜索用胶囊形状，面板约 22–28px 圆角。按下约 110ms 轻压，释放约 420ms 归位。留出至少 44px 触控目标。
- 搜索和输入保留可见标签。弹层能用 Escape 关闭并把焦点交回触发按钮；禁用态不可触发。
- 对比度随背景检查，普通文本至少 4.5:1。焦点环可辨，减少动态效果时取消拉伸和弹跳；减少透明度或强制颜色时使用实体底色。
- 展示页用真实背景切换、折射调节和同位置清透/磨砂对比来说明材质。移动透镜只更新位置，不重建位移图。拖动取消、失去捕获或 Escape 时恢复起点，方向键和居中按钮提供等价操作。不要用没有接通音频的播放器或占位功能填充展示。
- 不使用霓虹标题、绘制的彩虹边、整页重模糊、循环抖动、发光文字或重复叠滤镜。
- CSS tokens/recipes 仅是降级外观，必须搭配共享 LiquidGlass 渲染器。参考固定实现：rdev/liquid-glass-react@ac48eab18d1f7f444ae30002d240cae29c863a21；9und30/glassy-liquid@2361eb1f03979703db988180028ccc6d5fc23fe5；shuding/liquid-glass@a2d2e847f793430e3409a52927af815a23f4d372。复制或改编须保留完整 MIT 署名。

## 必须遵循（Do）

- 把浮动导航和主要控件作为玻璃层，正文和长列表放在实体表面。
- 让中心保留背景细节，把中性折射和约 1px 的白色高光集中在边缘。
- 过亮、复杂或变化大的背景上提高着色浓度，保持文字和焦点清晰。
- 短操作用胶囊，浮层用 22–28px 圆角；底栏内共用一块移动的选中胶囊。
- 按压约 110ms，释放在约 420ms 内归位；键盘和触屏都能操作。
- 提供静止和实体材质选项；不支持实时折射时保留色调、细边和可读性。

## 绝对禁止（Don't）

- 避免霓虹标题、彩虹边框、发光描边和夸张的 RGB 分离；真实折射边缘允许微量色散。
- 不要给每个卡片或每个导航按钮单独加一层玻璃。
- 不要用重度模糊掩盖背景，也不要把 CSS 模糊描述成实时折射。
- 不要让内容文字变形或让动效循环；也不要用纯颜色区分选中、禁用与聚焦。
- 不要将清透白字控件直接放在高亮背景上，或把拖动作为唯一操作方式。

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-white/24",
    "radius": "rounded-[24px]",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_2px_8px_rgba(8,24,50,0.08)]",
    "md": "shadow-[0_8px_22px_rgba(8,24,50,0.12)]",
    "lg": "shadow-[0_12px_32px_rgba(8,24,50,0.16)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_14px_32px_rgba(8,24,50,0.16)]",
    "focus": "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#557b79] dark:focus-visible:ring-[#c7e4e5]",
    "colored": {
      "inner": "[box-shadow:inset_0_1px_0_rgba(255,255,255,0.48)]",
      "teal": "shadow-[0_8px_24px_rgba(37,65,74,0.14)]"
    }
  },
  "interaction": {
    "transition": "transition-[transform,background-color,border-color,box-shadow] duration-[420ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none",
    "active": "active:duration-[110ms] active:scale-[0.985] active:translate-y-px motion-reduce:active:duration-0 motion-reduce:active:scale-100 motion-reduce:active:translate-y-0",
    "hoverOpacity": "hover:bg-[#25414a]/95"
  },
  "typography": {
    "heading": "font-medium tracking-[-0.025em] text-[#202929]",
    "body": "font-sans text-[#202929]",
    "mono": "font-mono tabular-nums text-[#25414a]",
    "sizes": {
      "hero": "text-5xl md:text-7xl lg:text-8xl",
      "h1": "text-4xl md:text-5xl",
      "h2": "text-3xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs md:text-sm"
    },
    "subtitle": "font-medium text-[#4c5d57]"
  },
  "spacing": {
    "section": "py-16 md:py-24",
    "container": "px-6 md:px-8",
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-4",
      "md": "gap-6",
      "lg": "gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#f3f2ed]",
      "secondary": "bg-[#e4efeb]",
      "accent": [
        "bg-[#e4efeb]",
        "bg-white",
        "bg-[#c7e4e5]"
      ]
    },
    "text": {
      "primary": "text-[#202929]",
      "secondary": "text-[#25414a]",
      "muted": "text-[#4c5d57]"
    },
    "button": {
      "primary": "bg-[#25414a]/85 text-white border border-white/25 backdrop-blur-[10px]",
      "secondary": "bg-[#25414a] text-white border border-white/24"
    }
  },
  "forbidden": {
    "classes": [
      "bg-[#ff2d92]",
      "bg-[#a855f7]",
      "bg-[#4ecdc4]",
      "text-[#ff2d92]",
      "text-[#a855f7]",
      "from-[#ff6b6b]",
      "via-[#4ecdc4]",
      "to-[#a855f7]",
      "backdrop-saturate-[1.8]",
      "backdrop-saturate-200"
    ],
    "patterns": [
      "(?:^|:)(?:from|via|to)-\\[#(?:ff6b6b|ff2d92|a855f7|4ecdc4)",
      "^backdrop-saturate-",
      "^text-transparent$"
    ],
    "reasons": {
      "bg-[#ff2d92]": "Use muted glass tints and the teal scene palette, not neon surfaces.",
      "bg-[#a855f7]": "The material uses neutral light, not purple neon surfaces.",
      "bg-[#4ecdc4]": "Keep cyan as a restrained highlight rather than a filled surface.",
      "text-[#ff2d92]": "Keep interface text neutral and readable.",
      "text-[#a855f7]": "Keep interface text neutral and readable.",
      "from-[#ff6b6b]": "Liquid Glass uses a fine neutral rim, not rainbow borders.",
      "via-[#4ecdc4]": "Liquid Glass uses a fine neutral rim, not rainbow borders.",
      "to-[#a855f7]": "Liquid Glass uses a fine neutral rim, not rainbow borders.",
      "backdrop-saturate-[1.8]": "Keep colors from the scene natural instead of boosting saturation.",
      "backdrop-saturate-200": "Keep colors from the scene natural instead of boosting saturation."
    }
  },
  "required": {
    "button": [
      "relative",
      "inline-flex",
      "items-center",
      "justify-center",
      "min-h-[44px]",
      "min-w-[44px]",
      "rounded-full",
      "border",
      "backdrop-blur-[10px]",
      "transition-[transform,background-color,border-color,box-shadow]",
      "duration-[420ms]",
      "active:duration-[110ms]",
      "active:scale-[0.985]",
      "motion-reduce:transition-none"
    ],
    "card": [
      "relative",
      "rounded-[24px]",
      "border",
      "shadow-[0_12px_32px_rgba(8,24,50,0.12)]",
      "transition-[transform,background-color,border-color,box-shadow]",
      "duration-[420ms]",
      "motion-reduce:transition-none"
    ],
    "input": [
      "w-full",
      "min-h-[44px]",
      "rounded-full",
      "border",
      "backdrop-blur-[12px]",
      "focus:outline-none",
      "transition-[background-color,border-color,box-shadow]",
      "duration-[420ms]",
      "motion-reduce:transition-none"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Liquid Glass fallback skin. Live rim refraction requires the shared LiquidGlass renderer. Use .liquid-system on the owning region. */
.liquid-system {
  --liquid-paper: #f3f2ed;
  --liquid-ink: #202929;
  --liquid-muted: #4c5d57;
  --liquid-scene: #25414a;
  --liquid-glint: rgb(255 255 255 / 62%);
  --liquid-rim: rgb(255 255 255 / 25%);
  --liquid-clear-fill: rgb(15 25 32 / 21%);
  --liquid-tinted-fill: rgb(17 29 37 / 88%);
  --liquid-opaque: #20343b;
  --liquid-on-glass: #fff;
  --liquid-selection: rgb(255 255 255 / 18%);
  --liquid-placeholder: #d5e0e0;
  --liquid-focus: #c7e4e5;
  --liquid-focus-on-paper: #557b79;
  --liquid-panel-radius: 24px;
  --liquid-press: 110ms;
  --liquid-release: 420ms cubic-bezier(.26, 1.55, .52, 1);
  color: var(--liquid-ink);
  background: var(--liquid-paper);
  font-family: system-ui, sans-serif;
}

.liquid-system [data-liquid-tone="light"] {
  --liquid-clear-fill: rgb(243 242 237 / 68%);
  --liquid-tinted-fill: rgb(243 242 237 / 92%);
  --liquid-opaque: #f3f2ed;
  --liquid-on-glass: #202929;
  --liquid-selection: rgb(32 41 41 / 12%);
  --liquid-placeholder: #4c5d57;
  --liquid-focus: var(--liquid-focus-on-paper);
}

.liquid-scene {
  display: grid;
  justify-items: start;
  align-content: center;
  min-block-size: 18rem;
  gap: 1rem;
  padding: clamp(1.5rem, 5vw, 4rem);
  border-radius: var(--liquid-panel-radius);
  color: #fff;
  background:
    repeating-linear-gradient(163deg, transparent 0 19px, rgb(221 239 234 / 16%) 20px 21px),
    linear-gradient(140deg, #18262e, var(--liquid-scene) 62%, #486d72);
}

.liquid-kicker {
  margin: 0;
  font-size: .75rem;
  font-weight: 600;
  letter-spacing: .08em;
}

.liquid-glass {
  --liquid-fill: var(--liquid-clear-fill);
  --liquid-blur: blur(4px);
  position: relative;
  box-sizing: border-box;
  border: 1px solid var(--liquid-rim);
  border-radius: var(--liquid-panel-radius);
  color: var(--liquid-on-glass);
  background-color: var(--liquid-opaque);
  box-shadow: inset 0 1px 0 var(--liquid-glint), 0 8px 24px -18px rgb(8 24 38 / 55%);
}

.liquid-glass--tinted {
  --liquid-fill: var(--liquid-tinted-fill);
  --liquid-blur: blur(12px);
}

@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .liquid-glass {
    background-color: var(--liquid-fill);
    -webkit-backdrop-filter: var(--liquid-blur);
    backdrop-filter: var(--liquid-blur);
  }
}

/* Only opt in after verifying SVG backdrop support and attaching a live lens map. */
.liquid-glass[data-liquid-optics="svg"] {
  backdrop-filter: var(--liquid-refraction-filter, var(--liquid-blur));
}

.liquid-content {
  padding: clamp(1rem, 3vw, 2rem);
  border: 1px solid #d9e0db;
  border-radius: var(--liquid-panel-radius);
  background: #fff;
  color: var(--liquid-ink);
}

.liquid-dock {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 4px;
  max-inline-size: 100%;
  padding: 5px;
  border-radius: 999px;
}

.liquid-button,
.liquid-input {
  box-sizing: border-box;
  min-block-size: 44px;
  border-radius: 999px;
  padding: .625rem 1rem;
  font: inherit;
}

.liquid-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: inherit;
  text-decoration: none;
  cursor: pointer;
}

.liquid-button[aria-current]:not([aria-current="false"]),
.liquid-button[aria-pressed="true"] {
  background: var(--liquid-selection);
  box-shadow: inset 0 1px 0 var(--liquid-glint);
}

.liquid-pressable {
  transition: transform var(--liquid-release);
}

.liquid-pressable:active:not(:disabled) {
  transform: scale(.97, .92);
  transition-duration: var(--liquid-press);
}

.liquid-button:disabled {
  opacity: .55;
  cursor: not-allowed;
}

.liquid-field {
  display: grid;
  gap: .375rem;
}

.liquid-input {
  inline-size: 100%;
}

.liquid-input::placeholder {
  color: var(--liquid-placeholder);
  opacity: 1;
}

.liquid-content :focus-visible {
  outline: 2px solid var(--liquid-focus-on-paper);
  outline-offset: 3px;
}

.liquid-button:focus-visible,
.liquid-input:focus-visible {
  outline: 2px solid var(--liquid-focus);
  outline-offset: 3px;
}

.liquid-system[data-liquid-transparency="reduce"] .liquid-glass {
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
  background-color: var(--liquid-opaque);
}

@media (prefers-reduced-transparency: reduce) {
  .liquid-system .liquid-glass {
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    background-color: var(--liquid-opaque);
  }
}

@media (prefers-reduced-motion: reduce) {
  .liquid-system .liquid-pressable {
    transition: none;
  }
  .liquid-system .liquid-pressable:active {
    transform: none;
  }
}

@media (forced-colors: active) {
  .liquid-system .liquid-glass {
    border: 1px solid ButtonText;
    color: ButtonText;
    background: ButtonFace;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    box-shadow: none;
  }
  .liquid-button[aria-current]:not([aria-current="false"]),
  .liquid-button[aria-pressed="true"] {
    outline: 1px solid Highlight;
    outline-offset: -2px;
  }
  .liquid-button:focus-visible,
  .liquid-input:focus-visible {
    outline-color: Highlight;
  }
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 97,
  "contrast": {
    "score": 98,
    "ratio": 10.73,
    "meetsAA": true,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#202929",
        "bg": "#f3f2ed",
        "ratio": 13.28,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#25414a",
        "bg": "#f3f2ed",
        "ratio": 9.69,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#4c5d57",
        "bg": "#f3f2ed",
        "ratio": 6.22,
        "aa": true,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#202929",
        "bg": "#e4efeb",
        "ratio": 12.65,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#25414a",
        "bg": "#e4efeb",
        "ratio": 9.23,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#25414a",
        "ratio": 10.86,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#202929",
        "bg": "#e4efeb",
        "ratio": 12.65,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 1"
      },
      {
        "fg": "#25414a",
        "bg": "#e4efeb",
        "ratio": 9.23,
        "aa": true,
        "aaa": true,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#202929",
        "bg": "#ffffff",
        "ratio": 14.89,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 2"
      },
      {
        "fg": "#25414a",
        "bg": "#ffffff",
        "ratio": 10.86,
        "aa": true,
        "aaa": true,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#202929",
        "bg": "#c7e4e5",
        "ratio": 11.1,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 3"
      },
      {
        "fg": "#25414a",
        "bg": "#c7e4e5",
        "ratio": 8.1,
        "aa": true,
        "aaa": true,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 95,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-medium tracking-[-0.025em] text-[#202929]",
    "lineHeight": "not-evaluated"
  },
  "grade": "A"
}
```
