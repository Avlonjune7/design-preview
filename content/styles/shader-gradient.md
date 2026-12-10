# Shader Gradient（着色器渐变）

- **Slug**: `shader-gradient`
- **类型**: visual · **分类**: modern
- **关键词**: shader、webgl、gradient、mesh gradient、fragment shader、living background、iridescent、着色器、渐变、流体渐变、网格渐变、首屏背景、高端 SaaS
- **在线 Demo**: https://www.stylekit.top/zh/styles/shader-gradient

## 定位与设计哲学

以实时 WebGL 片元着色器驱动的流动网格渐变作背景的高端 SaaS 美学。近黑画布上一层缓慢呼吸的虹彩渐变场，冻毛玻璃内容面板悬浮其上，干净现代无衬线配一支明亮强调色——Stripe / Linear / Vercel 首屏的活体渐变。

> A premium SaaS aesthetic built on a real-time WebGL fragment-shader mesh gradient. A slowly breathing iridescent field flows across a near-black canvas while frosted-glass panels float above it, paired with a clean modern sans and a single bright accent - the living-gradient look of Stripe, Linear, and Vercel heroes.

着色器渐变的信条：背景不是一张图，而是一段永不重复的光。真正的实时着色器让首屏"活"了起来——渐变缓慢流动、色彩彼此渗透，像一块会呼吸的极光。这种活体感是高端 SaaS 的信号：它在说"我们连背景都亲手写了 shader"，而不是随手贴了一张导出的渐变 PNG。

核心理念：
- 活体背景 = 高端信号：真正跑在 GPU 上的 fragment shader，噪声驱动的流动场，没有两帧完全相同。廉价感来自静态渐变或 CSS 关键帧假动画；高级感来自真 shader 的连续演化
- 克制是纪律：只有画布在动，DOM 绝不乱飞。所有 UI 动效只碰 transform / opacity，把 GPU 预算留给着色器。一个页面一块活体渐变就够了，不要满屏 canvas
- 近黑 + 虹彩：深近黑底 #08090D 让虹彩渐变（violet #7C5CFF / cyan #22D3EE / magenta #F472B6）发光。色相互相渗透而非硬切，靠 fbm 噪声域扭曲（domain warp）产生有机流动
- 冻毛玻璃承载内容：内容坐在 backdrop-blur 的玻璃面板上，1px white/10 描边，配暗色 scrim 保证文字对渐变场 4.5:1 对比。渐变是氛围，文字必须永远清晰
- 一支强调色：violet #7C5CFF 作唯一 UI 强调（主 CTA、焦点环、链接），其余交给玻璃与近黑。多个抢眼色会毁掉高级感

设计原则：
- 性能红线：devicePixelRatio 上限 2；IntersectionObserver 离屏即暂停 rAF、进屏恢复；单一全屏 quad + 一次编译的着色器，别每帧重建
- 降级链：prefers-reduced-motion 只渲染一帧静态画面（不起循环）；WebGL 不可用回退到视觉近似的 CSS 静态渐变；移动端可降采样或直接静帧
- 无障碍与 CLS：canvas 纯装饰 aria-hidden；显式尺寸 / 固定容器高度防 CLS；内容层永远独立于 canvas，canvas 挂了页面照常可读

## 官方设计系统完整规范（aiRules）

# 着色器渐变设计系统

你是一位专精于实时着色器渐变（Shader Gradient）界面的前端开发专家。生成的所有代码都必须严格遵守以下规范。

## 绝对禁止

- 禁止用静态渐变 PNG 或 CSS 关键帧假动画冒充实时着色器（廉价感的根源）
- 禁止不设 devicePixelRatio 上限（视网膜屏上像素爆炸、掉帧）
- 禁止离屏还在跑 rAF 循环（白白烧电烧 GPU）
- 禁止忽略 prefers-reduced-motion 或省略 WebGL 不可用回退
- 禁止文字直接压渐变场不加玻璃面板 / scrim（对比不达标）
- 禁止满屏多块 canvas 或多支抢眼强调色（毁掉高级克制感）
- 禁止让 DOM 元素做位移 / 阴影动画抢着色器的 GPU 预算

## 必须遵守

- 用真实 WebGL fragment shader 驱动流动渐变：全屏 quad + time / resolution uniform + fbm 噪声域扭曲
- devicePixelRatio 上限 2，监听 resize 重设 canvas 与 viewport
- IntersectionObserver 离屏暂停 requestAnimationFrame、进屏恢复，省电省 GPU
- prefers-reduced-motion 只渲染单帧静态画面，绝不起动画循环
- WebGL 不可用时回退到视觉近似的 CSS 静态渐变背景
- 内容坐在 backdrop-blur 冻毛玻璃面板上，1px white/10 描边 + 暗 scrim 保证 4.5:1
- 近黑 #08090D 底 + 虹彩渐变，只用一支 violet #7C5CFF 作 UI 强调
- 所有 DOM 动效只碰 transform / opacity，把动画预算留给着色器
- canvas 纯装饰 aria-hidden，显式尺寸防 CLS，内容层独立于 canvas

## 风格身份
- **名称**：Shader Gradient（着色器渐变）
- **本质**：背景不是一张图，而是一段永不重复的光——真正的实时 WebGL fragment shader 让首屏"活"了起来
- **气质**：高端、现代、沉静、高工艺感的 SaaS
- **灵感来源**：Stripe / Linear / Vercel 的首屏背景，GPU 网格渐变

---

## 绝对禁止

| 模式 | 原因 |
|---------|--------|
| 用静态渐变 PNG 或 CSS 关键帧假动画冒充实时着色器 | 廉价感的根源 |
| 不设 devicePixelRatio 上限 | 视网膜屏上像素爆炸、掉帧 |
| 离屏时仍在跑 rAF 循环 | 白白烧电、烧 GPU |
| 忽略 prefers-reduced-motion，或省略 WebGL 不可用回退 | 无障碍与健壮性双双失守 |
| 文字直接压在渐变场上、不加玻璃面板 / scrim | 对比度不达标 |
| 满屏多块 canvas 或多支抢眼强调色 | 毁掉高端的克制感 |
| 对 DOM 元素做位移 / 阴影动画 | 抢走着色器的 GPU 预算 |

## 必须遵守

### 真实 WebGL 着色器（核心技法）
一个全屏 quad，配一个只编译一次的 fragment shader，构成一片由 noise 驱动的流动场。可直接复用下面的骨架：

顶点着色器（全屏 quad，直接透传坐标）：
```glsl
attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }
```

片元着色器（fbm 域扭曲渐变，uniform 为 u_res / u_time / u_speed / u_blend / u_grain）：
```glsl
precision highp float;
uniform vec2 u_res; uniform float u_time, u_speed, u_blend, u_grain;
vec2 hash2(vec2 p){ p=vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))); return fract(sin(p)*43758.5453)*2.0-1.0; }
float noise(vec2 p){ vec2 i=floor(p),f=fract(p),u=f*f*(3.0-2.0*f);
  return mix(mix(dot(hash2(i),f),dot(hash2(i+vec2(1,0)),f-vec2(1,0)),u.x),
             mix(dot(hash2(i+vec2(0,1)),f-vec2(0,1)),dot(hash2(i+vec2(1,1)),f-vec2(1,1)),u.x),u.y); }
float fbm(vec2 p){ float v=0.0,a=0.5; for(int i=0;i<5;i++){ v+=a*noise(p); p*=2.0; a*=0.5; } return v; }
void main(){
  vec2 uv=gl_FragCoord.xy/u_res.xy; vec2 q=uv; q.x*=u_res.x/u_res.y;
  float t=u_time*0.05*u_speed;
  float f1=fbm(q*1.5+vec2(t,-t*0.5));
  float f2=fbm(q*2.0+vec2(f1*u_blend-t*0.3,f1+t*0.2));
  float f=fbm(q*1.2+f2*(0.6+u_blend));
  vec3 base=vec3(0.031,0.035,0.051), violet=vec3(0.486,0.361,1.0), cyan=vec3(0.133,0.827,0.933), magenta=vec3(0.956,0.447,0.714);
  vec3 col=base;
  col=mix(col,violet,smoothstep(0.15,0.75,f+0.35));
  col=mix(col,cyan,smoothstep(0.3,0.9,f2*0.5+0.5)*0.6);
  col=mix(col,magenta,smoothstep(0.4,1.0,f1*0.5+0.5)*0.45);
  float vig=smoothstep(1.2,0.2,length(uv-0.5)); col*=0.55+0.6*vig;
  col+=(fract(sin(dot(uv+t,vec2(12.9898,78.233)))*43758.5453)-0.5)*u_grain*0.12;
  gl_FragColor=vec4(col,1.0);
}
```

### 渲染循环与性能
- const dpr = Math.min(window.devicePixelRatio || 1, 2)
- resize 时：canvas.width = clientWidth * dpr；gl.viewport(0, 0, w, h)；更新 u_res
- IntersectionObserver：离屏时 cancelAnimationFrame，进屏时重新启动
- 着色器只编译一次；每帧只更新 uniform（u_time = performance.now() / 1000）

### 降级链（关键）
- prefers-reduced-motion：只绘制恰好一帧（t 固定），不调用 requestAnimationFrame
- gl 为 null（WebGL 不可用）：保留 canvas 下方的 .sg-fallback CSS 静态渐变，直接 return
- 移动端可降采样（dpr = 1）或直接显示静帧

### 视觉与内容层
- 近黑 #08090D 底；虹彩 violet #7C5CFF / cyan #22D3EE / magenta #F472B6
- 内容坐在 .sg-glass 冻毛玻璃面板上：bg-white/[0.05] + backdrop-blur-2xl + border-white/10
- 文字压在渐变上要有 scrim 或玻璃衬底，保证 4.5:1
- 唯一的 UI 强调色 violet #7C5CFF：主 CTA、焦点环 focus:ring-[#7C5CFF]/25、链接
- 所有 DOM 动效只碰 transform / opacity

### 无障碍与 CLS
- canvas 设 aria-hidden="true"；显式容器高度（如 h-screen）防止 CLS
- 内容层独立于 canvas；即便 canvas 失效，页面依旧可读

## 自检清单

- [ ] 是否是真实的 WebGL fragment shader（全屏 quad + fbm 流动），而非假动画？
- [ ] dpr 是否封顶 2，处理了 resize，并用 IntersectionObserver 做了离屏暂停？
- [ ] prefers-reduced-motion 下是否只渲染单帧，且有 WebGL 不可用的 CSS 回退？
- [ ] 文字是否坐在玻璃面板 / scrim 上、对比度达标？
- [ ] 是否近黑底 + 唯一 violet 强调色 + DOM 只动 transform/opacity？
- [ ] canvas 是否 aria-hidden 且已防 CLS？

## 必须遵循（Do）

- 用真实 WebGL fragment shader 驱动流动渐变：全屏 quad + time / resolution uniform + fbm 噪声域扭曲
- devicePixelRatio 上限 2，监听 resize 重设 canvas 与 viewport
- IntersectionObserver 离屏暂停 requestAnimationFrame、进屏恢复，省电省 GPU
- prefers-reduced-motion 只渲染单帧静态画面，绝不起动画循环
- WebGL 不可用时回退到视觉近似的 CSS 静态渐变背景
- 内容坐在 backdrop-blur 冻毛玻璃面板上，1px white/10 描边 + 暗 scrim 保证 4.5:1
- 近黑 #08090D 底 + 虹彩渐变，只用一支 violet #7C5CFF 作 UI 强调
- 所有 DOM 动效只碰 transform / opacity，把动画预算留给着色器
- canvas 纯装饰 aria-hidden，显式尺寸防 CLS，内容层独立于 canvas

## 绝对禁止（Don't）

- 禁止用静态渐变 PNG 或 CSS 关键帧假动画冒充实时着色器（廉价感的根源）
- 禁止不设 devicePixelRatio 上限（视网膜屏上像素爆炸、掉帧）
- 禁止离屏还在跑 rAF 循环（白白烧电烧 GPU）
- 禁止忽略 prefers-reduced-motion 或省略 WebGL 不可用回退
- 禁止文字直接压渐变场不加玻璃面板 / scrim（对比不达标）
- 禁止满屏多块 canvas 或多支抢眼强调色（毁掉高级克制感）
- 禁止让 DOM 元素做位移 / 阴影动画抢着色器的 GPU 预算

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-white/10",
    "radius": "rounded-2xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_2px_10px_rgba(0,0,0,0.4)]",
    "md": "shadow-[0_20px_60px_rgba(0,0,0,0.45)]",
    "lg": "shadow-[0_30px_90px_rgba(0,0,0,0.55)]",
    "none": "shadow-none",
    "hover": "hover:shadow-[0_24px_70px_rgba(124,92,255,0.25)]",
    "focus": "focus-visible:ring-2 focus-visible:ring-[#7C5CFF]/40",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-all duration-300 ease-out",
    "active": "active:scale-[0.98]",
    "hoverOpacity": "hover:bg-white/12"
  },
  "typography": {
    "heading": "font-semibold text-white tracking-tight",
    "body": "text-white/70 leading-relaxed",
    "mono": "font-mono text-[#7C5CFF] uppercase tracking-[0.25em]",
    "sizes": {
      "hero": "text-5xl md:text-7xl",
      "h1": "text-4xl md:text-6xl",
      "h2": "text-3xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-base md:text-lg",
      "small": "text-sm"
    }
  },
  "spacing": {
    "section": "py-24 md:py-32",
    "container": "px-6 md:px-8",
    "card": "p-6",
    "gap": {
      "sm": "gap-4",
      "md": "gap-8",
      "lg": "gap-12"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#08090D]",
      "secondary": "bg-[#12131A]",
      "accent": [
        "bg-[#7C5CFF]"
      ]
    },
    "text": {
      "primary": "text-white",
      "secondary": "text-white/70",
      "muted": "text-white/50"
    },
    "button": {
      "primary": "bg-[#7C5CFF] text-white",
      "secondary": "bg-white/8 backdrop-blur-xl text-white border border-white/12"
    }
  },
  "forbidden": {
    "classes": [
      "bg-gradient-to-r",
      "from-indigo-600",
      "via-purple-600",
      "to-pink-500",
      "animate-pulse",
      "duration-100"
    ],
    "patterns": [
      "^bg-gradient-to-r$",
      "^animate-(pulse|bounce)$",
      "^duration-100$"
    ],
    "reasons": {
      "bg-gradient-to-r": "Motion and color come from the WebGL shader, not decorative CSS gradients",
      "from-indigo-600": "No AI-cliche gradient stops; the field is a real fbm shader over near-black",
      "animate-pulse": "Do not fake life with CSS keyframes; the living quality is the real shader",
      "duration-100": "The living gradient is calm and slow; snappy transitions break the premium feel"
    }
  },
  "required": {
    "button": [
      "rounded-xl",
      "transition-all",
      "duration-300",
      "active:scale-[0.98]"
    ],
    "card": [
      "bg-white/[0.06]",
      "backdrop-blur-2xl",
      "border",
      "border-white/10",
      "rounded-2xl"
    ],
    "input": [
      "bg-white/[0.06]",
      "backdrop-blur-xl",
      "border",
      "border-white/12",
      "rounded-xl",
      "text-white",
      "placeholder-white/40",
      "focus:outline-none",
      "focus:border-[#7C5CFF]/70",
      "focus:ring-2",
      "focus:ring-[#7C5CFF]/25",
      "transition-all",
      "duration-300"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Shader Gradient Global Styles */

:root {
  --sg-base: #08090D;
  --sg-surface: #12131A;
  --sg-paper: #EDEEF2;
  --sg-violet: #7C5CFF;
  --sg-cyan: #22D3EE;
  --sg-magenta: #F472B6;
}

/* Full-bleed shader canvas base */
.sg-canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
}

/* CSS static-gradient fallback (WebGL unavailable / under the canvas) */
.sg-fallback {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(60% 60% at 28% 32%, rgba(124, 92, 255, 0.35), transparent 70%),
    radial-gradient(55% 55% at 74% 58%, rgba(34, 211, 238, 0.22), transparent 70%),
    radial-gradient(50% 60% at 55% 85%, rgba(244, 114, 182, 0.20), transparent 70%),
    #08090D;
}

/* Frosted-glass panel */
.sg-glass {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(28px);
  -webkit-backdrop-filter: blur(28px);
  border: 1px solid rgba(255, 255, 255, 0.10);
  border-radius: 1rem;
}

/* Readability scrim under text over the gradient */
.sg-scrim {
  background: linear-gradient(to top, rgba(8, 9, 13, 0.7), rgba(8, 9, 13, 0.1) 55%, rgba(8, 9, 13, 0.35));
}

@media (prefers-reduced-motion: reduce) {
  /* the shader loop is not started by script; a single static frame stays */
  .sg-canvas { animation: none; }
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 66,
  "contrast": {
    "score": 58,
    "ratio": 11.78,
    "meetsAA": false,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#ffffff",
        "bg": "#08090D",
        "ratio": 19.9,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#ffffff",
        "bg": "#12131A",
        "ratio": 18.52,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#ffffff",
        "bg": "#7C5CFF",
        "ratio": 4.35,
        "aa": false,
        "aaa": false,
        "context": "Button primary"
      },
      {
        "fg": "#ffffff",
        "bg": "#7C5CFF",
        "ratio": 4.35,
        "aa": false,
        "aaa": false,
        "context": "Text on accent 1"
      }
    ]
  },
  "readability": {
    "score": 85,
    "fontSize": "text-base md:text-lg",
    "fontWeight": "font-semibold text-white tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "C"
}
```
