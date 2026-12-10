# Collage Art（拼贴艺术风）

- **Slug**: `collage-art`
- **类型**: visual · **分类**: expressive
- **关键词**: 拼贴、剪贴、混合材质、多层、杂志、撕纸、混搭
- **在线 Demo**: https://www.stylekit.top/zh/styles/collage-art

## 定位与设计哲学

杂志拼贴和混合材料美学，纸片剪切、多层叠加、撕纸边缘和混搭字体，营造充满创意和手工感的视觉冲击。

> Magazine collage and mixed-media aesthetics with paper cutouts, multi-layer stacking, torn paper edges, and mixed typography, creating a visually impactful handcrafted creative experience.

拼贴艺术风格源于达达主义和波普艺术的混合媒材传统，强调不同材料、字体和图像的碰撞与融合。

核心理念：
- 随机旋转：每个元素都有细微的 rotate transform（0.5-2deg），模拟手工粘贴的不精确感
- 和纸胶带装饰：使用 repeating-linear-gradient 条纹伪元素模拟半透明和纸胶带
- 混搭字体：同一页面交替使用 font-serif、font-sans、font-mono 营造杂志剪报感
- 撕纸边缘：polygon clip-path 创造不规则的锯齿状撕纸边缘
- 硬偏移阴影：shadow-[Npx_Npx_0px] 纯色偏移阴影创造纸片层叠的物理深度
- 纸张物理感：hover 时纸片被掀起（scale-105 + 旋转微调），active 时被按压在桌面（阴影骤减）

## 官方设计系统完整规范（aiRules）

你是一位专精于拼贴艺术风格（Collage Art）的前端开发专家。生成的所有代码都必须严格遵循以下规范：

## 绝对禁止

- 禁止使用平滑渐变（bg-gradient-to-*）
- 禁止使用柔和圆角（rounded-lg 以上）
- 禁止使用毛玻璃效果（backdrop-blur）
- 禁止使用统一整齐的对齐方式
- 禁止对有 hover/group-hover Tailwind 变换的元素使用 style={{ transform }} 内联属性（会导致 transform 冲突）

## 必须遵守

- 使用混合字体（衬线 font-serif + 无衬线 font-sans + 等宽 font-mono 交替）
- 元素使用 Tailwind 任意值旋转 rotate-[Ndeg] 而非内联 style transform（避免与 hover 冲突）
- 使用硬偏移阴影 shadow-[Npx_Npx_0px_color] 营造层叠深度
- 添加 washi tape 装饰：repeating-linear-gradient 条纹色块
- 使用 polygon clip-path 创造撕纸边缘效果
- 保持陈旧纸张色 bg-[#f5f0e8] 作为底色
- 大胆使用对比色块（红/蓝/黄/紫）
- 使用实线和虚线边框模拟剪切痕迹
- hover 时纸片上浮 -translate-y-2 + 旋转变化 + 阴影扩张，active 时阴影骤减模拟按压
- 使用 group + group-hover:* 让胶带装饰响应卡片悬停，产生视差效果

## 配色方案

主色：
- 深炭灰：#2d2d2d
- 陈旧纸张：#f5f0e8
- 剪切红：#e74c3c
- 杂志蓝：#3498db
- 粘贴黄：#f39c12
- 碎片紫：#9b59b6

## 动效与交互规则

- 纸片掀起（Paper Lift）：hover 时元素应带有被实际掀起的物理感。使用 hover:scale-[1.02]，配合旋转角度变化（例如从 rotate-[1.5deg] 变为 group-hover:-rotate-[1deg]）和阴影扩张（shadow-[5px_5px] → shadow-[12px_12px]）。这模拟了一张纸片被从桌面上捏起的效果。
- 胶带视差（Tape Parallax）：卡片上的和纸胶带装饰应与卡片本身产生略微不同的反应。将整个组件包裹在 group 容器中：胶带 div 使用 group-hover:-translate-y-1 group-hover:rotate-[6deg]，卡片则使用 group-hover:-translate-y-2 group-hover:-rotate-[1deg]。胶带看起来是独立移动的，从而强化多层纸片叠加的物理错觉。
- 按压桌面（Desk Press）：:active 状态下阴影必须骤然收缩（shadow-[12px_12px] → shadow-[2px_2px]），元素同时略微下移（active:translate-y-1），模拟把纸片牢牢按压到软木板上的动作。
- 干脆缓动（Snappy Easing）：所有纸片交互都使用 duration-200 ease-out 或 duration-300 ease-out。纸张很轻，动作要干净利落。
- 变换规则（Transform Rules）：初始旋转必须始终使用 Tailwind 的 rotate-[Xdeg] 任意值类。凡是同时使用了 Tailwind hover/group-hover transform 的元素，禁止再用 style={{ transform: "rotate(Xdeg)" }}——两者会产生冲突。

## 独特元素（拼贴专属）

1. 随机旋转：rotate-[0.7deg]、-rotate-[1.5deg]、rotate-[2deg] 等（使用 Tailwind 任意值，而非内联样式）
2. 和纸胶带：repeating-linear-gradient(90deg, color 0px, color 3px, rgba(255,255,255,0.3) 3px, rgba(255,255,255,0.3) 6px) 条纹，置于响应 group-hover 的 div 中
3. 混搭字体：标题、标签、正文交替使用 font-serif、font-sans、font-mono
4. 撕纸边缘：使用带不规则锯齿点的 polygon clip-path
5. 虚线边框：用 border-dashed 表现邮戳/剪切线效果

## 自检清单

生成代码后请确认：
1. 所有初始旋转都使用 rotate-[Xdeg] 这个 Tailwind 类，而非内联样式（当存在 hover transform 时）
2. 可交互卡片已包裹在 group 容器中，以实现胶带视差
3. hover 状态：scale-105 + 旋转变化 + 阴影扩张
4. active 状态：阴影收缩 + 轻微下移
5. 时长为 200-300ms ease-out

## 必须遵循（Do）

- 使用混合字体（衬线 font-serif + 无衬线 font-sans + 等宽 font-mono 交替）
- 元素使用 Tailwind 任意值旋转 rotate-[Ndeg] 而非内联 style transform（避免与 hover 冲突）
- 使用硬偏移阴影 shadow-[Npx_Npx_0px_color] 营造层叠深度
- 添加 washi tape 装饰：repeating-linear-gradient 条纹色块
- 使用 polygon clip-path 创造撕纸边缘效果
- 保持陈旧纸张色 bg-[#f5f0e8] 作为底色
- 大胆使用对比色块（红/蓝/黄/紫）
- 使用实线和虚线边框模拟剪切痕迹
- hover 时纸片上浮 -translate-y-2 + 旋转变化 + 阴影扩张，active 时阴影骤减模拟按压
- 使用 group + group-hover:* 让胶带装饰响应卡片悬停，产生视差效果

## 绝对禁止（Don't）

- 禁止使用平滑渐变（bg-gradient-to-*）
- 禁止使用柔和圆角（rounded-lg 以上）
- 禁止使用毛玻璃效果（backdrop-blur）
- 禁止使用统一整齐的对齐方式
- 禁止对有 hover/group-hover Tailwind 变换的元素使用 style={{ transform }} 内联属性（会导致 transform 冲突）

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border-2",
    "color": "border-[#2d2d2d]",
    "radius": "rounded-none",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[3px_3px_0px_#2d2d2d]",
    "md": "shadow-[5px_5px_0px_#2d2d2d]",
    "lg": "shadow-[7px_7px_0px_#2d2d2d]",
    "none": "shadow-none",
    "hover": "hover:shadow-[7px_7px_0px_#2d2d2d]",
    "focus": "focus:shadow-[3px_3px_0px_#2d2d2d]",
    "colored": {
      "red": "shadow-[5px_5px_0px_#e74c3c]",
      "blue": "shadow-[5px_5px_0px_#3498db]",
      "yellow": "shadow-[5px_5px_0px_#f39c12]",
      "purple": "shadow-[5px_5px_0px_#9b59b6]"
    }
  },
  "interaction": {
    "transition": "transition-all duration-200 ease-in-out",
    "active": "active:translate-x-[3px] active:translate-y-[3px] active:shadow-none",
    "hoverTranslate": "hover:translate-x-[1px] hover:translate-y-[1px]"
  },
  "typography": {
    "heading": "font-serif font-bold uppercase tracking-wider",
    "body": "font-sans",
    "mono": "font-mono text-xs uppercase tracking-[0.2em]",
    "sizes": {
      "hero": "text-5xl md:text-7xl lg:text-8xl",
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
    "card": "p-5 md:p-8",
    "gap": {
      "sm": "gap-3 md:gap-4",
      "md": "gap-4 md:gap-6",
      "lg": "gap-6 md:gap-10"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#f5f0e8]",
      "secondary": "bg-[#ebe4d8]",
      "accent": [
        "bg-[#e74c3c]",
        "bg-[#3498db]",
        "bg-[#f39c12]",
        "bg-[#9b59b6]"
      ]
    },
    "text": {
      "primary": "text-[#2d2d2d]",
      "secondary": "text-[#e74c3c]",
      "muted": "text-[#2d2d2d]/50"
    },
    "button": {
      "primary": "bg-[#e74c3c] text-white border-2 border-[#2d2d2d] shadow-[4px_4px_0px_#2d2d2d]",
      "secondary": "bg-[#3498db] text-white border-2 border-[#2d2d2d] shadow-[4px_4px_0px_#2d2d2d]",
      "danger": "bg-[#f39c12] text-[#2d2d2d] border-2 border-[#2d2d2d] shadow-[4px_4px_0px_#9b59b6]"
    }
  },
  "forbidden": {
    "classes": [
      "rounded-lg",
      "rounded-xl",
      "rounded-2xl",
      "rounded-3xl",
      "rounded-full",
      "bg-gradient-to-r",
      "bg-gradient-to-b",
      "bg-gradient-to-br",
      "backdrop-blur",
      "backdrop-blur-sm",
      "backdrop-blur-md",
      "shadow-[0_"
    ],
    "patterns": [
      "^rounded-(?:lg|xl|2xl|3xl|full)$",
      "^bg-gradient-",
      "^backdrop-blur",
      "^shadow-\\[0_"
    ],
    "reasons": {
      "rounded-full": "Collage Art uses sharp corners (rounded-sm/rounded-none) for cut-paper feel",
      "rounded-lg": "Collage Art uses rounded-sm or rounded-none, never soft corners",
      "bg-gradient-to-r": "Collage Art uses flat solid color blocks, not smooth gradients",
      "backdrop-blur": "Collage Art is opaque and layered paper, not translucent glass",
      "shadow-[0_": "Collage Art uses hard offset shadows (Npx_Npx_0px), not soft blur shadows"
    }
  },
  "required": {
    "button": [
      "rounded-sm",
      "font-bold",
      "uppercase",
      "border-2",
      "border-[#2d2d2d]",
      "transition-all",
      "duration-200",
      "ease-in-out"
    ],
    "card": [
      "rounded-none",
      "bg-[#f5f0e8]",
      "border-2",
      "border-[#2d2d2d]"
    ],
    "input": [
      "rounded-none",
      "border-2",
      "border-[#2d2d2d]",
      "bg-[#f5f0e8]",
      "focus:outline-none",
      "focus:border-[#e74c3c]",
      "focus:shadow-[3px_3px_0px_#2d2d2d]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Collage Art Global Styles */

:root {
  --col-dark: #2d2d2d;
  --col-paper: #f5f0e8;
  --col-red: #e74c3c;
  --col-blue: #3498db;
  --col-yellow: #f39c12;
  --col-purple: #9b59b6;
}

/* Torn paper edge clip-path */
.col-torn {
  clip-path: polygon(
    0% 3%, 5% 0%, 12% 4%, 20% 1%, 28% 3%, 35% 0%, 42% 2%, 50% 0%,
    58% 3%, 65% 1%, 72% 4%, 80% 0%, 88% 2%, 95% 0%, 100% 3%,
    100% 97%, 95% 100%, 88% 98%, 80% 100%, 72% 97%, 65% 100%,
    58% 98%, 50% 100%, 42% 97%, 35% 100%, 28% 98%, 20% 100%,
    12% 97%, 5% 100%, 0% 98%
  );
}

/* Washi tape decoration - striped repeating-linear-gradient */
.col-tape {
  position: relative;
}
.col-tape::before {
  content: "";
  position: absolute;
  top: -10px;
  left: 20%;
  width: 80px;
  height: 20px;
  background: repeating-linear-gradient(
    90deg,
    var(--col-yellow) 0px,
    var(--col-yellow) 3px,
    rgba(255,255,255,0.3) 3px,
    rgba(255,255,255,0.3) 6px
  );
  opacity: 0.7;
  transform: rotate(2deg);
}

/* Paper lift — hover 时上浮，active 时按压 */
.col-paper-lift {
  transition: all 0.2s ease-out;
}

.col-paper-lift:hover {
  transform: translateY(-8px) scale(1.02) rotate(-1deg);
  box-shadow: 12px 12px 0 var(--col-red);
}

.col-paper-lift:active {
  transform: translateY(2px) scale(0.98) rotate(1deg);
  box-shadow: 2px 2px 0 var(--col-red);
}

/* Stamp/postal mark decoration */
.col-stamp {
  border: 3px dashed var(--col-dark);
  padding: 8px;
  position: relative;
}
.col-stamp::after {
  content: "APPROVED";
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) rotate(12deg);
  font-family: 'Courier New', monospace;
  font-size: 12px;
  font-weight: 700;
  color: var(--col-red);
  opacity: 0.3;
}

/* Newspaper column text */
.col-newspaper {
  font-family: 'Times New Roman', serif;
  line-height: 1.2;
  columns: 2;
  column-gap: 20px;
  column-rule: 1px solid var(--col-dark);
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 49,
  "contrast": {
    "score": 33,
    "ratio": 4.84,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#2d2d2d",
        "bg": "#f5f0e8",
        "ratio": 12.14,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#e74c3c",
        "bg": "#f5f0e8",
        "ratio": 3.37,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on background"
      },
      {
        "fg": "#2d2d2d",
        "bg": "#f5f0e8",
        "ratio": 12.14,
        "aa": true,
        "aaa": true,
        "context": "Muted text on background"
      },
      {
        "fg": "#2d2d2d",
        "bg": "#ebe4d8",
        "ratio": 10.9,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#e74c3c",
        "bg": "#ebe4d8",
        "ratio": 3.02,
        "aa": false,
        "aaa": false,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#ffffff",
        "bg": "#e74c3c",
        "ratio": 3.82,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#2d2d2d",
        "bg": "#e74c3c",
        "ratio": 3.6,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      },
      {
        "fg": "#e74c3c",
        "bg": "#e74c3c",
        "ratio": 1,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#2d2d2d",
        "bg": "#3498db",
        "ratio": 4.37,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 2"
      },
      {
        "fg": "#e74c3c",
        "bg": "#3498db",
        "ratio": 1.21,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 2"
      },
      {
        "fg": "#2d2d2d",
        "bg": "#f39c12",
        "ratio": 6.28,
        "aa": true,
        "aaa": false,
        "context": "Text on accent 3"
      },
      {
        "fg": "#e74c3c",
        "bg": "#f39c12",
        "ratio": 1.74,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 3"
      },
      {
        "fg": "#2d2d2d",
        "bg": "#9b59b6",
        "ratio": 2.95,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 4"
      },
      {
        "fg": "#e74c3c",
        "bg": "#9b59b6",
        "ratio": 1.22,
        "aa": false,
        "aaa": false,
        "context": "Alt text on accent 4"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-serif font-bold uppercase tracking-wider",
    "lineHeight": "not-evaluated"
  },
  "grade": "D"
}
```
