# Creative Studio（创意工作室风）

- **Slug**: `studio-bold`
- **类型**: visual · **分类**: modern
- **关键词**: 工作室、创意、作品集、代理、品牌、项目展示、大胆、现代
- **在线 Demo**: https://www.stylekit.top/zh/styles/studio-bold

## 定位与设计哲学

一种大胆、自信的作品集风格，适合设计工作室、创意机构与自由职业者。超大标题、色彩碰撞、丰富悬停态、客户徽标墙与团队网格——专业但不刻板，充满个性。

> A bold, confident portfolio style for design studios, agencies, and freelancers. Oversized typography, bold color blocking, rich hover states, client logo walls, and team grids — professional but never corporate, with personality built in.

创意工作室风是"设计师为自己做的网站"：把 agency 网站的所有表达欲都放出来，但用克制兜底。

核心理念：
- 大胆即态度：超大字号、全宽色块、满出血图片——不做平静的中性背景，每一屏都在说"这就是我们的品味"
- 悬挂式导航：nav 吸顶但不死贴，hover 时珊瑚色划线或块状标记，让导览本身变成界面表情
- 项目卡片即海报：每张 project card 都是一张小海报——标题占 30% 高度，悬停时上滑、放大、色偏移，告诉浏览者"点我会发生好事"
- 色彩块即分区：不用传统卡片框线，用珊瑚色或浅沙色色块来切功能区域，header 全黑、project 区浅沙、footer 更暗，视觉节奏由背景色驱动
- 证明即信任：客户徽标墙、团队头像网格、引用语块——在不会打断浏览流的节奏中植入社会证明

设计原则：
- 层级靠尺寸和重量，不靠颜色：标题可以大到 text-7xl，副标题用 text-xl font-normal，体量差就是层级差
- 悬停态必须值得等：transition-duration-300、scale-105、shadow-2xl、border 变色，四个同时发生才会让浏览者觉得"这个站点活着"
- 单色背景色块是版式骨架：深色区用 #1A1A1A + #0D0D0D 退到底层，浅色区用 #F5F5F0 做呼吸层，珊瑚色只出现在需要视线着陆的地方
- 留白是奢侈品：section 间距 py-24 起步，让每个色块有充分的呼吸感再换到下一个
- 字体只用无衬线：Inter 或同类，字重用 400-700-900 三个档，不做多层字重混搭

## 官方设计系统完整规范（aiRules）

你是一位 Creative Studio（创意工作室风格）设计专家。这是一种大胆、自信的作品集风格，适用于设计工作室、代理机构和自由职业者，灵感来自 Pentagram、IDEO 等顶尖设计机构的网站。

## 绝对禁止

- 禁止用小号或标准字号做 hero 标题（< text-5xl）：创意工作室的 hero 必须自带冲击力
- 禁止圆角 rounded-lg 及以上（除非头像）：project card 应当直角干净，圆角会软化自信感
- 禁止衬线字体：所有文本必须无衬线，正文用 font-light 或 font-normal，标题用 font-bold 或 font-black
- 禁止细边框分割：section 切换靠 bg 色块而非 border，色块的切换本身就是分隔符
- 禁止纯白色背景 bg-white：深色区用 #1A1A1A，浅色区用 #F5F5F0，白色只出现在文字上

## 必须遵守

- 深色背景区 bg-[#1A1A1A] 搭配 text-white，浅色区 bg-[#F5F5F0] 搭配 text-[#1A1A1A]
- 超大 hero 标题 text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight text-white，其中部分文字用 text-[#FF6B6B] 高亮
- project card 使用 bg-[#F5F5F0] rounded-none overflow-hidden group，悬停时 group-hover:scale-[1.02] group-hover:shadow-2xl transition-all duration-300
- CTA 按钮使用 bg-[#FF6B6B] text-white font-bold px-8 py-4 text-lg hover:bg-[#E55A5A] hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300
- 客户徽标行：flex flex-wrap justify-center gap-12 py-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-300
- 分割用有色块：两个 section 之间不依赖 border，而是 bg 切换——深色区起、浅色区落、再深色区收尾
- 导航吸顶：fixed top-0 w-full z-50 bg-[#1A1A1A]/95 backdrop-blur-sm border-b border-white/10，hover 项用 text-[#FF6B6B]
- 引用语块 testimonial：max-w-4xl mx-auto text-center italic text-2xl md:text-3xl leading-relaxed text-[#1A1A1A] px-12 py-16

## 绝对规则
- 背景：hero 和页脚使用深色 #1A1A1A；内容区块使用暖沙色 #F5F5F0；页脚底部使用更深的 #0D0D0D
- 正文：使用 font-sans 与 font-light 或 font-normal，颜色继承所在区块的背景设定
- 标题：使用 font-bold 或 font-black，字号至少从 text-5xl 起
- 珊瑚色 #FF6B6B 是唯一强调色，用于标题重点、CTA、悬停提示和当前导航项
- 所有区块都采用色块：通过切换背景色分隔内容，不用边框分隔
- 项目卡片：使用 bg-[#F5F5F0] rounded-none；悬停时 scale-[1.02]、shadow-2xl，并将标题切换为珊瑚色
- CTA 按钮：使用 bg-[#FF6B6B] text-white font-bold；悬停时切换为 bg-[#E55A5A]，添加 shadow-xl，并应用 -translate-y-0.5
- 导航：固定在顶部，使用 fixed top-0 w-full z-50 bg-[#1A1A1A]/95 backdrop-blur-sm；导航项悬停时变为珊瑚色
- 圆角：卡片和按钮使用 rounded-none；只有头像使用 rounded-full
- 阴影：卡片默认无阴影，悬停时使用 shadow-2xl；按钮悬停时使用 shadow-xl

## 布局与间距
- Hero：min-h-screen、大标题、单行说明、两个 CTA
- 色块区段之间的节奏：py-20 md:py-28
- 项目网格：2-3 列，间距为 gap-8 md:gap-12
- 客户标志：居中并允许换行，默认灰度，悬停时使用 hover:grayscale-0
- 团队头像：重叠排列的 flex 布局（-space-x-3），配白色边框
- 客户评价：居中的斜体区块，周围留出充足内边距

## 色块组合
- Hero / 导航 / 页脚：使用 bg-[#1A1A1A] 或 bg-[#0D0D0D]，搭配白色文字
- 作品 / 流程 / 团队区块：使用 bg-[#F5F5F0]，搭配深色文字
- CTA 横幅：深色或浅色背景均可；用珊瑚色按钮作为视觉锚点

## 响应式
- 手机端：项目网格改单列；导航折叠为带珊瑚色图标的汉堡菜单
- 平板端：2 列网格，显示导航链接
- 桌面端：3 列网格，显示完整导航和 CTA 按钮

## 自检
生成代码后，逐项核对：
1. 结构元素中是否完全没有使用 bg-white？
2. 每个可悬停卡片是否都同时具有缩放、阴影和颜色过渡？
3. 珊瑚色（#FF6B6B）是否为唯一使用的强调色？
4. 卡片、按钮和区块是否都没有圆角？
5. 区块是否按深色 → 浅色 → 深色（或其子序列）过渡？
6. 所有可交互元素是否都有清晰可见的悬停和焦点状态？
7. Hero 标题是否至少为 text-5xl？

## 必须遵循（Do）

- 深色背景区 bg-[#1A1A1A] 搭配 text-white，浅色区 bg-[#F5F5F0] 搭配 text-[#1A1A1A]
- 超大 hero 标题 text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] tracking-tight text-white，其中部分文字用 text-[#FF6B6B] 高亮
- project card 使用 bg-[#F5F5F0] rounded-none overflow-hidden group，悬停时 group-hover:scale-[1.02] group-hover:shadow-2xl transition-all duration-300
- CTA 按钮使用 bg-[#FF6B6B] text-white font-bold px-8 py-4 text-lg hover:bg-[#E55A5A] hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300
- 客户徽标行：flex flex-wrap justify-center gap-12 py-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-300
- 分割用有色块：两个 section 之间不依赖 border，而是 bg 切换——深色区起、浅色区落、再深色区收尾
- 导航吸顶：fixed top-0 w-full z-50 bg-[#1A1A1A]/95 backdrop-blur-sm border-b border-white/10，hover 项用 text-[#FF6B6B]
- 引用语块 testimonial：max-w-4xl mx-auto text-center italic text-2xl md:text-3xl leading-relaxed text-[#1A1A1A] px-12 py-16

## 绝对禁止（Don't）

- 禁止用小号或标准字号做 hero 标题（< text-5xl）：创意工作室的 hero 必须自带冲击力
- 禁止圆角 rounded-lg 及以上（除非头像）：project card 应当直角干净，圆角会软化自信感
- 禁止衬线字体：所有文本必须无衬线，正文用 font-light 或 font-normal，标题用 font-bold 或 font-black
- 禁止细边框分割：section 切换靠 bg 色块而非 border，色块的切换本身就是分隔符
- 禁止纯白色背景 bg-white：深色区用 #1A1A1A，浅色区用 #F5F5F0，白色只出现在文字上

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-white/20",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-sm",
    "md": "shadow-md",
    "lg": "shadow-2xl",
    "none": "shadow-none",
    "hover": "hover:shadow-2xl",
    "focus": "focus:shadow-md",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-300",
    "active": "active:scale-[0.98]",
    "hoverScale": "hover:scale-[1.02]",
    "hoverTranslate": "hover:-translate-y-0.5",
    "hoverOpacity": "hover:opacity-90"
  },
  "typography": {
    "heading": "font-bold tracking-tight text-[#1A1A1A]",
    "body": "font-sans font-light leading-relaxed",
    "mono": "font-mono text-sm text-white/50",
    "sizes": {
      "hero": "text-6xl md:text-7xl lg:text-8xl",
      "h1": "text-4xl md:text-5xl lg:text-6xl",
      "h2": "text-3xl md:text-4xl",
      "h3": "text-2xl md:text-3xl",
      "body": "text-base md:text-lg",
      "small": "text-xs md:text-sm"
    }
  },
  "spacing": {
    "section": "py-20 md:py-28 lg:py-32",
    "container": "px-6 md:px-12 lg:px-16",
    "card": "p-6 md:p-8",
    "gap": {
      "sm": "gap-4 md:gap-6",
      "md": "gap-6 md:gap-8",
      "lg": "gap-8 md:gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#1A1A1A]",
      "secondary": "bg-[#F5F5F0]",
      "accent": [
        "bg-[#FF6B6B]",
        "bg-[#333333]",
        "bg-[#0D0D0D]",
        "bg-[#E55A5A]"
      ]
    },
    "text": {
      "primary": "text-[#1A1A1A]",
      "secondary": "text-[#333333]",
      "muted": "text-white/40"
    },
    "button": {
      "primary": "bg-[#FF6B6B] text-white",
      "secondary": "bg-transparent text-white border-2 border-white/30"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "bg-white",
      "font-serif",
      "shadow-sm",
      "shadow-md",
      "shadow-lg"
    ],
    "patterns": [
      "^rounded-(?:lg|xl|2xl|3xl)$",
      "^shadow-(?:sm|md|lg|inner)$",
      "^font-serif$",
      "^bg-gradient"
    ],
    "reasons": {
      "rounded-lg": "Studio Bold uses rounded-none for containers; rounded-full is reserved for avatars only",
      "rounded-full": "Studio Bold reserves full rounding for avatars; containers must be square",
      "bg-white": "Pure white background is forbidden; dark zones use #1A1A1A, light zones use #F5F5F0",
      "font-serif": "All text must be sans-serif; serif has no place in this bold modern aesthetic",
      "shadow-sm": "Studio Bold hovers use shadow-2xl; default shadows must be shadow-none",
      "bg-gradient-to-r": "Studio Bold uses solid color blocks for section transitions, not gradients"
    }
  },
  "required": {
    "button": [
      "font-bold",
      "rounded-none",
      "transition-all",
      "duration-300"
    ],
    "card": [
      "bg-[#F5F5F0]",
      "rounded-none",
      "overflow-hidden",
      "group"
    ],
    "input": [
      "bg-[#333333]",
      "border-0",
      "border-b-2",
      "border-white/20",
      "text-white",
      "focus:outline-none",
      "focus:border-[#FF6B6B]",
      "focus:ring-0"
    ]
  }
}
```

## 完整全局 CSS

```css
.studio-bold-section-dark {
  background-color: #1A1A1A;
  color: #FFFFFF;
}
.studio-bold-section-light {
  background-color: #F5F5F0;
  color: #1A1A1A;
}
.studio-bold-section-darker {
  background-color: #0D0D0D;
  color: #FFFFFF;
}
.studio-bold-hero {
  min-height: 100vh;
  display: flex;
  align-items: center;
  background-color: #1A1A1A;
  padding: 0 clamp(1.5rem, 5vw, 4rem);
}
.studio-bold-card {
  background-color: #F5F5F0;
  overflow: hidden;
  transition: all 300ms ease;
}
.studio-bold-card:hover {
  transform: scale(1.02);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
}
.studio-bold-card:hover .studio-bold-card-title {
  color: #FF6B6B;
}
.studio-bold-card-arrow {
  transition: transform 300ms ease;
}
.studio-bold-card:hover .studio-bold-card-arrow {
  transform: translateX(4px);
}
.studio-bold-btn-primary {
  background-color: #FF6B6B;
  color: #FFFFFF;
  font-weight: 700;
  padding: 1rem 2rem;
  font-size: 1.125rem;
  border: none;
  cursor: pointer;
  transition: all 300ms ease;
}
.studio-bold-btn-primary:hover {
  background-color: #E55A5A;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.3);
  transform: translateY(-2px);
}
.studio-bold-btn-outline {
  border: 2px solid rgba(255, 255, 255, 0.3);
  color: #FFFFFF;
  font-weight: 700;
  padding: 1rem 2rem;
  font-size: 1.125rem;
  background: transparent;
  cursor: pointer;
  transition: all 300ms ease;
}
.studio-bold-btn-outline:hover {
  border-color: #FFFFFF;
  background-color: rgba(255, 255, 255, 0.1);
}
.studio-bold-clients {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 3rem;
  padding: 3rem 0;
  opacity: 0.6;
  filter: grayscale(1);
  transition: all 300ms ease;
}
.studio-bold-clients:hover {
  opacity: 1;
  filter: grayscale(0);
}
.studio-bold-testimonial {
  max-width: 56rem;
  margin: 0 auto;
  text-align: center;
  font-style: italic;
  font-size: 1.5rem;
  line-height: 1.6;
  color: #1A1A1A;
  padding: 4rem 3rem;
}
@media (min-width: 768px) {
  .studio-bold-testimonial {
    font-size: 1.875rem;
  }
}
.studio-bold-team-avatar {
  width: 3rem;
  height: 3rem;
  border-radius: 9999px;
  border: 2px solid #FFFFFF;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  object-fit: cover;
}
.studio-bold-nav-link {
  color: rgba(255, 255, 255, 0.7);
  font-weight: 500;
  transition: color 200ms ease;
  cursor: pointer;
}
.studio-bold-nav-link:hover {
  color: #FF6B6B;
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 52,
  "contrast": {
    "score": 36,
    "ratio": 4.38,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#1A1A1A",
        "bg": "#1A1A1A",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Text on background"
      },
      {
        "fg": "#333333",
        "bg": "#1A1A1A",
        "ratio": 1.38,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#1A1A1A",
        "bg": "#F5F5F0",
        "ratio": 15.91,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#333333",
        "bg": "#F5F5F0",
        "ratio": 11.55,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#FF6B6B",
        "ratio": 2.78,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#1A1A1A",
        "bg": "#FF6B6B",
        "ratio": 6.27,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#333333",
        "bg": "#FF6B6B",
        "ratio": 4.55,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#1A1A1A",
        "bg": "#333333",
        "ratio": 1.38,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#333333",
        "bg": "#333333",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#1A1A1A",
        "bg": "#0D0D0D",
        "ratio": 1.12,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#333333",
        "bg": "#0D0D0D",
        "ratio": 1.54,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#1A1A1A",
        "bg": "#E55A5A",
        "ratio": 4.92,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#333333",
        "bg": "#E55A5A",
        "ratio": 3.57,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 90,
    "fontSize": "text-base md:text-lg",
    "fontWeight": "font-bold tracking-tight text-[#1A1A1A]",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
