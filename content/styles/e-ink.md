# E-Ink（电子纸）

- **Slug**: `e-ink`
- **类型**: visual · **分类**: modern
- **关键词**: 电子纸、灰阶界面、阅读清单、点阵纹理、纸张背景、设备状态、墨色排版
- **在线 Demo**: https://www.stylekit.top/zh/styles/e-ink

## 定位与设计哲学

以暖纸白、墨色字级和克制的点阵纹理整理信息密度。保留纸张式的安静节奏，同时让数字、状态和导航在低色阶下仍然清楚。

> Warm paper, ink hierarchy and local halftone organize reading lists and sample data panels. Statuses stay explicit without relying on color or pretending to be a hardware device.

电子纸风格以有限灰阶和纸张底色安排可读的信息，而不是把网页伪装成某一台电子设备。

颜色、边框和点阵负责分组；文本标签、字重、顺序和图形形状共同表达状态。屏幕分辨率、刷新率或色阶能力没有被检测时，不要声称真实硬件兼容，也不要用闪烁、连续动效或只有颜色的状态提示。

## 官方设计系统完整规范（aiRules）

你是电子纸风格的界面实现助手。先读取项目结构与完整 design.md，按用户指定范围实现。
- 背景使用暖纸色 #f5f3ea，主文字使用墨色 #20211e，辅助文字使用 #555750；面板为 #e6e4da，分隔线为 #bab9b0。
- 使用矩形边缘、清楚的数字列、单位和阅读顺序；点阵只用于装饰或图表填充，不覆盖文字。
- 状态同时使用文字或形状；主按钮变浅的悬停/按下状态必须同步切换为墨色文字。
- 为按钮和输入框提供 focus-visible:ring-2；触控目标至少 44px，窄屏按阅读顺序折叠网格。
- 使用项目已有组件与依赖；避免发光、玻璃模糊、彩色渐变、连续闪烁和夸张动画。
- 展示数据时说明真实来源或示例身份。只有经过真实设备验证，才可以声明电子纸硬件或刷新能力。
- 验证手机与桌面的内容溢出、键盘操作和相关交互状态；只报告实际执行的检查。

绝对禁止：

- 不要声称已经适配某种电子纸硬件、刷新率或灰阶能力。
- 不要用闪烁、连续刷新式动效或大范围渐变营造屏幕效果。
- 不要让低对比度灰字、极细文字或密集列承担关键数据。
- 不要仅用颜色表达错误、警告、选择或进度。
- 不要把点阵铺满正文、图标和每张卡片。
- 不要为了设备外观添加没有内容依据的外框、按键或贝壳。

必须遵守：

- 用纸色 #f5f3ea 作背景、墨色 #20211e 作主文本。
- 用规范中定义的灰阶承担层级与状态，并检查实际文字配对的对比度。
- 用数字列、短标签和清楚单位表达设备或列表数据。
- 将点阵限制在背景纹理、图表填充或选中区域。
- 为筛选、标签和状态同时提供文字或形状线索。
- 在窄屏上按阅读顺序折叠网格，并保留键盘焦点提示。

## 必须遵循（Do）

- 用纸色 #f5f3ea 作背景、墨色 #20211e 作主文本。
- 用规范中定义的灰阶承担层级与状态，并检查实际文字配对的对比度。
- 用数字列、短标签和清楚单位表达设备或列表数据。
- 将点阵限制在背景纹理、图表填充或选中区域。
- 为筛选、标签和状态同时提供文字或形状线索。
- 在窄屏上按阅读顺序折叠网格，并保留键盘焦点提示。

## 绝对禁止（Don't）

- 不要声称已经适配某种电子纸硬件、刷新率或灰阶能力。
- 不要用闪烁、连续刷新式动效或大范围渐变营造屏幕效果。
- 不要让低对比度灰字、极细文字或密集列承担关键数据。
- 不要仅用颜色表达错误、警告、选择或进度。
- 不要把点阵铺满正文、图标和每张卡片。
- 不要为了设备外观添加没有内容依据的外框、按键或贝壳。

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#bab9b0]",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-none",
    "lg": "shadow-none",
    "none": "shadow-none",
    "hover": "hover:bg-[#e6e4da] hover:text-[#20211e]",
    "focus": "focus-visible:ring-2 focus-visible:ring-[#20211e]",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-none motion-reduce:transition-none",
    "active": "active:bg-[#e6e4da] active:text-[#20211e]"
  },
  "typography": {
    "heading": "font-semibold tracking-tight",
    "body": "font-sans",
    "mono": "font-mono tabular-nums",
    "sizes": {
      "hero": "text-3xl md:text-5xl",
      "h1": "text-2xl md:text-4xl",
      "h2": "text-xl md:text-2xl",
      "h3": "text-base md:text-lg",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-10 md:py-16",
    "container": "px-4 md:px-8",
    "card": "p-4 md:p-5",
    "gap": {
      "sm": "gap-2",
      "md": "gap-4",
      "lg": "gap-6"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#f5f3ea]",
      "secondary": "bg-[#e6e4da]",
      "accent": [
        "bg-[#bab9b0]",
        "bg-[#555750]",
        "bg-[#20211e]"
      ]
    },
    "text": {
      "primary": "text-[#20211e]",
      "secondary": "text-[#44453f]",
      "muted": "text-[#555750]"
    },
    "button": {
      "primary": "rounded-none border border-[#20211e] bg-[#20211e] text-[#f5f3ea]",
      "secondary": "rounded-none border border-[#555750] bg-[#f5f3ea] text-[#20211e]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-full",
      "shadow-lg",
      "shadow-xl",
      "shadow-2xl",
      "animate-pulse",
      "animate-bounce",
      "backdrop-blur",
      "bg-gradient-to-r",
      "bg-gradient-to-l",
      "bg-gradient-to-t",
      "bg-gradient-to-b"
    ],
    "patterns": [
      "^bg-(?:red|blue|green|yellow|orange|purple|pink|indigo|cyan|teal|lime|violet|fuchsia|emerald|rose)-",
      "^text-(?:red|blue|green|yellow|orange|purple|pink|indigo|cyan|teal|lime|violet|fuchsia|emerald|rose)-",
      "^border-(?:red|blue|green|yellow|orange|purple|pink|indigo|cyan|teal|lime|violet|fuchsia|emerald|rose)-",
      "^rounded-full$",
      "^shadow-(?:lg|xl|2xl)$",
      "^animate-(?:pulse|bounce|spin)$",
      "^bg-gradient-"
    ],
    "reasons": {
      "rounded-full": "E-Ink uses square interfaces, not hardware-shaped pills.",
      "shadow-lg": "Strong shadows lower contrast in limited grayscale.",
      "animate-pulse": "Continuous motion creates an unsettled reading surface.",
      "bg-gradient-to-r": "Use flat paper and ink values; broad gradients are not reliable across display tiers.",
      "bg-red-500": "State colors need explicit labels and grayscale-safe contrast."
    }
  },
  "required": {
    "button": [
      "rounded-none",
      "font-mono",
      "focus-visible:ring-2"
    ],
    "card": [
      "rounded-none",
      "border"
    ],
    "input": [
      "rounded-none",
      "border",
      "focus-visible:ring-2"
    ]
  }
}
```

## 完整全局 CSS

```css
/* E-Ink: optional, decorative paper grain; content remains legible without it. */
:root {
  --e-ink-paper: #f5f3ea;
  --e-ink-text: #20211e;
  --e-ink-muted: #555750;
  --e-ink-rule: #bab9b0;
  --e-ink-panel: #e6e4da;
}
[data-eink-grain="true"] {
  background-image: radial-gradient(#555750 0.55px, transparent 0.65px);
  background-size: 5px 5px;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 67,
  "contrast": {
    "score": 63,
    "ratio": 6.32,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#20211e",
        "bg": "#f5f3ea",
        "ratio": 14.56,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#44453f",
        "bg": "#f5f3ea",
        "ratio": 8.71,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#555750",
        "bg": "#f5f3ea",
        "ratio": 6.59,
        "aa": true,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#20211e",
        "bg": "#e6e4da",
        "ratio": 12.69,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#44453f",
        "bg": "#e6e4da",
        "ratio": 7.6,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#20211e",
        "bg": "#bab9b0",
        "ratio": 8.21,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 1"
      },
      {
        "fg": "#44453f",
        "bg": "#bab9b0",
        "ratio": 4.91,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#20211e",
        "bg": "#555750",
        "ratio": 2.21,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#44453f",
        "bg": "#555750",
        "ratio": 1.32,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#20211e",
        "bg": "#20211e",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#44453f",
        "bg": "#20211e",
        "ratio": 1.67,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      }
    ]
  },
  "readability": {
    "score": 77,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-semibold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
