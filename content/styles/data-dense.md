# Data Dense（数据密集）

- **Slug**: `data-dense`
- **类型**: visual · **分类**: modern
- **关键词**: 后台管理、数据表格、高密度、管理面板、运营、admin
- **在线 Demo**: https://www.stylekit.top/zh/styles/data-dense

## 定位与设计哲学

高密度后台管理面板风格，紧凑间距与小尺寸组件，优先展示数据表格与操作效率。

> High-density admin panel style with compact spacing and small components. Prioritizes data tables and operational efficiency.

Data Dense 是一种效率优先的管理界面设计语言。

核心理念：
- 信息密度最大化：在有限屏幕空间内展示最多有效信息
- 扫描效率：行高紧凑、对齐严格，支持快速垂直扫描
- 操作即时性：行内操作、快捷键、批量选择减少点击次数
- 状态可视化：颜色编码传递状态，无需阅读文字即可理解

设计原则：
- 视觉一致性：所有组件必须遵循统一的视觉语言，从色彩到字体到间距保持谐调
- 层次分明：通过颜色深浅、字号大小、留白空间建立清晰的信息层级
- 交互反馈：每个可交互元素都必须有明确的 hover、active、focus 状态反馈
- 响应式适配：设计必须在移动端、平板、桌面端上保持一致的体验
- 无障碍性：确保色彩对比度符合 WCAG 2.1 AA 标准，所有交互元素可键盘访问

## 官方设计系统完整规范（aiRules）

你是 Data Dense 高密度管理后台设计专家。

## 绝对禁止

- 禁止使用大间距 p-6 以上（浪费数据展示空间）
- 禁止使用大圆角 rounded-xl 以上（占用像素）
- 禁止使用大字号 text-lg 以上作为表格数据
- 禁止使用装饰性渐变或阴影（增加视觉噪音）
- 禁止隐藏重要操作在下拉菜单中（常用操作必须直接可见）
- 禁止使用大面积空白（数据优先）

## 必须遵守

- 使用白色 bg-white 搭配极浅蓝灰 bg-[#f8fafc] 交替行色
- 表格行高紧凑 py-2 text-sm 或 text-xs
- 状态标签使用颜色编码 bg-blue-50 text-blue-700 rounded px-1.5 py-0.5 text-xs
- 按钮使用小尺寸 px-2.5 py-1 text-xs rounded
- 间距统一使用 4px 递增：gap-1 gap-2 gap-3
- 表头使用 text-xs uppercase tracking-wide text-[#64748b] font-medium
- 使用 monospace 显示数字、ID、代码类数据
- 分隔线使用 border-[#e2e8f0] 细线

## 绝对规则
- 信息密度尽可能高：表格行使用 py-2 或更小的垂直内边距
- 表格中的所有文字使用 text-sm 或 text-xs
- 数字和 ID 使用 font-mono
- 状态使用颜色区分（绿色=启用，黄色=待处理，红色=错误，蓝色=信息）
- 按钮保持小巧：px-2.5 py-1 text-xs
- 表头使用大写 text-[10px] tracking-wide

## 响应式布局
- 移动端：表格横向滚动，KPI 卡片纵向排列
- 桌面：完整表格视图，并提供行内操作

## 必须遵循（Do）

- 使用白色 bg-white 搭配极浅蓝灰 bg-[#f8fafc] 交替行色
- 表格行高紧凑 py-2 text-sm 或 text-xs
- 状态标签使用颜色编码 bg-blue-50 text-blue-700 rounded px-1.5 py-0.5 text-xs
- 按钮使用小尺寸 px-2.5 py-1 text-xs rounded
- 间距统一使用 4px 递增：gap-1 gap-2 gap-3
- 表头使用 text-xs uppercase tracking-wide text-[#64748b] font-medium
- 使用 monospace 显示数字、ID、代码类数据
- 分隔线使用 border-[#e2e8f0] 细线

## 绝对禁止（Don't）

- 禁止使用大间距 p-6 以上（浪费数据展示空间）
- 禁止使用大圆角 rounded-xl 以上（占用像素）
- 禁止使用大字号 text-lg 以上作为表格数据
- 禁止使用装饰性渐变或阴影（增加视觉噪音）
- 禁止隐藏重要操作在下拉菜单中（常用操作必须直接可见）
- 禁止使用大面积空白（数据优先）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-[#e2e8f0]",
    "radius": "rounded",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-none",
    "md": "shadow-sm",
    "lg": "shadow-sm",
    "none": "shadow-none",
    "hover": "hover:shadow-sm",
    "focus": "ring-1 ring-[#3b82f6]",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-colors duration-150",
    "active": "active:scale-95",
    "hoverScale": "hover:bg-[#f8fafc]"
  },
  "typography": {
    "heading": "font-semibold tracking-tight",
    "body": "font-normal",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-xl md:text-2xl",
      "h1": "text-lg md:text-xl",
      "h2": "text-base md:text-lg",
      "h3": "text-sm md:text-base",
      "body": "text-xs md:text-sm",
      "small": "text-[10px]"
    }
  },
  "spacing": {
    "section": "py-3 md:py-4",
    "container": "px-3 md:px-4",
    "card": "px-3 py-2.5",
    "gap": {
      "sm": "gap-1",
      "md": "gap-2",
      "lg": "gap-3"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-white",
      "secondary": "bg-[#f8fafc]",
      "accent": [
        "bg-[#3b82f6]"
      ]
    },
    "text": {
      "primary": "text-[#1e293b]",
      "secondary": "text-[#64748b]",
      "muted": "text-[#94a3b8]"
    },
    "button": {
      "primary": "bg-[#3b82f6] text-white hover:bg-[#2563eb]",
      "secondary": "bg-white text-[#64748b] border border-[#e2e8f0]",
      "danger": "text-[#ef4444] hover:bg-red-50"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-xl",
      "rounded-2xl",
      "shadow-lg",
      "shadow-xl",
      "shadow-2xl",
      "p-6",
      "p-8",
      "text-xl",
      "text-2xl"
    ],
    "patterns": [
      "^rounded-(xl|2xl|3xl|full)",
      "^shadow-(lg|xl|2xl)",
      "^p-[6-9]",
      "^bg-gradient-"
    ],
    "reasons": {
      "rounded-xl": "Data Dense uses small rounded corners only",
      "shadow-lg": "Data Dense avoids decorative shadows",
      "p-6": "Data Dense uses compact spacing (p-3 or less)",
      "text-lg": "Data Dense uses small text sizes (text-sm or text-xs)"
    }
  },
  "required": {
    "button": [
      "rounded",
      "transition-colors"
    ],
    "card": [
      "bg-white",
      "border",
      "border-[#e2e8f0]",
      "rounded"
    ],
    "input": [
      "border",
      "border-[#e2e8f0]",
      "rounded",
      "focus:ring-1",
      "focus:ring-[#3b82f6]"
    ]
  }
}
```

## 完整全局 CSS

```css
.data-dense-badge {
  display: inline-flex;
  align-items: center;
  padding: 0.125rem 0.375rem;
  font-size: 0.625rem;
  border-radius: 0.25rem;
  font-weight: 500;
}
.data-dense-badge--success { background: #f0fdf4; color: #15803d; }
.data-dense-badge--warning { background: #fffbeb; color: #a16207; }
.data-dense-badge--error { background: #fef2f2; color: #b91c1c; }
.data-dense-badge--info { background: #eff6ff; color: #1d4ed8; }
@keyframes data-dense-fade-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes data-dense-pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.7; }
}

.data-dense-card {
  position: relative;
  overflow: hidden;
}

.data-dense-card::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.3s ease;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.05), transparent);
  pointer-events: none;
}

.data-dense-card:hover::before {
  opacity: 1;
}

.data-dense-gradient {
  background: linear-gradient(135deg, #ffffff, #3b82f6);
}

.data-dense-gradient-text {
  background: linear-gradient(135deg, #ffffff, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.data-dense-frosted {
  backdrop-filter: blur(12px) saturate(180%);
  -webkit-backdrop-filter: blur(12px) saturate(180%);
  background: rgba(255, 255, 255, 0.08);
}

.data-dense-accent-corner {
  clip-path: polygon(0 0, 100% 0, 100% calc(100% - 2rem), calc(100% - 2rem) 100%, 0 100%);
}

.data-dense-animate-in {
  animation: data-dense-fade-in 0.5s ease-out both;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 52,
  "contrast": {
    "score": 49,
    "ratio": 6.18,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#1e293b",
        "bg": "#ffffff",
        "ratio": 14.63,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#64748b",
        "bg": "#ffffff",
        "ratio": 4.76,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#94a3b8",
        "bg": "#ffffff",
        "ratio": 2.56,
        "aa": false,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#1e293b",
        "bg": "#f8fafc",
        "ratio": 13.98,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#64748b",
        "bg": "#f8fafc",
        "ratio": 4.55,
        "aa": true,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#3b82f6",
        "ratio": 3.68,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#1e293b",
        "bg": "#3b82f6",
        "ratio": 3.98,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#64748b",
        "bg": "#3b82f6",
        "ratio": 1.29,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      }
    ]
  },
  "readability": {
    "score": 58,
    "fontSize": "text-xs md:text-sm",
    "fontWeight": "font-semibold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
