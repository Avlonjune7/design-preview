# Diffraction Foil（镭射箔）

- **Slug**: `diffraction-foil`
- **类型**: visual · **分类**: expressive
- **关键词**: 镭射、烫印、衍射光栅、全息箔、收藏卡、防伪、WebGL、光谱、指针光源
- **在线 Demo**: https://www.stylekit.top/zh/styles/diffraction-foil

## 定位与设计哲学

按衍射光栅实时算颜色的镭射烫印箔：指针是一盏灯，彩虹以灯为圆心扫过每个元素，银底、星芒、碎钻和幻彩都是不同的刻槽排布。

> Holographic hot-stamping foil whose color is computed from a diffraction grating. The pointer is a lamp; rainbow bands sweep around it across every element, and silver, star, glitter, and pearl are different groove layouts.

镭射箔的颜色不是画上去的，是算出来的。膜面上刻着间距 1500 纳米的细槽，光打上去按光栅方程分出波长：角度小时是银，角度变大，紫、蓝、绿、黄、红依次扫过，高级次再来一遍。

核心理念：
- 指针是一盏灯：灯离屏幕 300 像素高，所有镭射元素共用这一盏灯，彩虹以它为圆心一圈圈扫过整页
- 材质是刻槽的排布：直纹、交叉纹、同心圆（星芒）、随机小碎片（碎钻）、薄膜干涉（幻彩），喂给同一个光栅函数
- 银底是主角：彩虹只出现在角度对上的地方，大部分时间是金属的银，这才像真箔
- 一个 WebGL 上下文画整页：所有元素共用一个隐藏画布逐个渲染再拷贝，另有一套 CSS 平替跟着同一盏灯走
- 手感落在材质上：按下、勾选、拖动时只弯膜面的法线，颜色跳一下，元素本身不动

视觉语言：
- 近黑的印张底色，浅浅的裁切线，让箔面跳出来
- 油墨字只印在浅色箔上，不压在饱和的彩虹带上
- 减少动态效果时灯停在固定位置，画面静止

## 官方设计系统完整规范（aiRules）

## 绝对禁止

- 禁止用一条固定的彩虹渐变再平移 background-position 冒充镭射
- 禁止给每个元素各开一个 WebGL 上下文
- 禁止让彩虹铺满整块：大部分面积应该是银
- 禁止把文字压在饱和的彩虹带上
- 禁止用 hue-rotate 动画循环换色
- 禁止每写一个 CSS 变量就读一次布局，先量完再统一写

## 必须遵守

- 按光栅方程算颜色：λ = d × |dot(h, k)| / m，d = 1500nm，1、2、3 级按 1、0.5、0.3 叠加
- 把指针当成离屏幕 300px 的灯，所有镭射元素共用；指针静止 4 秒后灯自己慢慢绕圈
- 用 bg-[#0c0b10] 近黑印张承托箔面，正文用 text-[#ececf2]，次要文字用 text-[#a9a8b6]
- 整页只开一个 WebGL2 上下文，逐个元素渲染后用 drawImage 拷进各自的 2D 画布
- 提供 CSS 平替：1024×1 光谱条按灯的方向截取窗口，::before 旋转到刻槽方向，用 screen 叠在银底上
- 按下、勾选、拖动时只弯着色法线，用刚度 320、阻尼比 0.32 的弹簧弹回
- 油墨字只印在 foil-light 浅色箔上，焦点环用 focus-visible:outline-[#c9c8d4]
- 遵守减少动态效果：灯停在 72%、22%，不绕圈、不过冲

## 镭射箔风格规则
- 颜色按衍射光栅算，不是渐变：d = 1500nm，λ = d × |dot(h, k)| / m，1–3 级按 1、0.5、0.3 叠加，CIE 1931 配色、ACES 色调映射
- 指针是离屏幕 300px 的灯，所有镭射元素共用；4 秒没动时灯自己慢慢绕圈
- 背景用近黑印张 bg-[#0c0b10]；正文 text-[#ececf2]，次要 text-[#a9a8b6]，注释 text-[#6c6b78]
- 镭射元素用 foil（深银）或 foil foil-light（浅银，可印 text-[#16151c] 油墨字）；镭射字用 foil-text；foil 不自带定位，配 relative 或 absolute
- 大部分面积是银，彩虹只出现在角度对上的地方
- 整页一个 WebGL2 上下文，逐个元素渲染后拷进各自的 2D 画布；同时提供 CSS 平替
- 按下、勾选、拖动只弯着色法线，弹簧刚度 320、阻尼比 0.32
- 焦点：focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#c9c8d4]
- 禁止固定彩虹渐变加 background-position 动画；禁止 hue-rotate 循环；禁止文字压在彩虹带上

默认按下方完整复现规则生成。用户指定的品牌名、文案和配色可以覆盖默认数据；光栅、灯、材质、单上下文和无障碍规则保持不变。

请制作一个名为“Diffraction Foil”的精致响应式单文件 HTML 页面，直接用现代浏览器打开即可运行。只使用原生 HTML、CSS、JavaScript、WebGL2 和 Canvas 2D。不要使用库、框架、模块、构建工具、图片文件、图片链接，除一款可选的网页字体外不要发起网络请求。最终只返回完整 HTML 文件。

主题是按物理算出来的镭射烫印箔，不是彩虹渐变。颜色来自衍射光栅，光源是一盏跟着指针走的灯。下面每一条都是为了让它看起来像会随角度变色的金属。

1. 页面
近黑的印张（#0c0b10），带浅浅的裁切线。顶部一张宽幅收藏卡，宽高比 1.8:1，约占舞台高度的 72%，圆角是短边的 4.8%。品牌名“Lumen”用银色镭射箔烫在卡面上，卡边内侧一道碎钻边框。点击或按回车，卡片翻到背面，背面是一朵扭索纹圆花。卡片下面是一张紧凑的零件表，放在深色面板上：一排材质样片、镭射按钮、开关、滑杆、进度条、徽章和一枚圆章。屏幕窄于 680 像素时，卡片改成竖向 63:88，零件表改成单列。

2. 灯
把指针当成一盏离屏幕 300 个 CSS 像素高的小灯。灯的位置用视口像素保存，每帧按 1 - exp(-dt × 16) 向目标缓动；dt 夹在 0 到 50 毫秒之间，因为帧时间戳可能乱序。指针 4 秒没动、离开窗口，或者设备没有悬停能力时，灯自己慢慢漂：x = 宽 × (0.5 + 0.42 sin(0.21 t))，y = 高 × (0.4 + 0.32 sin(0.33 t + 1.2))，缓动系数 1 - exp(-dt × 2.5)。有陀螺仪时，按手机倾斜把灯最多挪动视口的 35%：基准每次事件向当前 beta、gamma 靠拢 2%，差值除以 25 度并夹在 -1 到 1。开启减少动态效果时，灯停在 72% x、22% y，不再绕圈。

3. 光谱颜色
波长（纳米）转颜色，用 Wyman、Sloan 和 Shirley 2013 年对 CIE 1931 配色函数的分段高斯拟合：X = 1.056 g(l, 599.8, 37.9, 31) + 0.362 g(l, 442, 16, 26.7) - 0.065 g(l, 501.1, 20.4, 26.2)；Y = 0.821 g(l, 568.8, 46.9, 40.5) + 0.286 g(l, 530.9, 16.3, 31.1)；Z = 1.217 g(l, 437, 11.8, 36) + 0.681 g(l, 459, 26, 13.8)。g(x, m, a, b) 在均值左侧用宽度 a、右侧用宽度 b。380 到 780 纳米以外返回黑色。用标准矩阵转到线性 sRGB，每个通道向 Y 拉近 34%，免得纯光谱色在 sRGB 色域边缘断开；负值截成 0，再乘 0.8。最终颜色用 Narkowicz 的 ACES 拟合做色调映射，再编码成 sRGB。

4. 衍射光栅
膜上一点：取指向灯的单位向量和指向观者的单位向量（垂直屏幕向外），都投影到膜面上再相加，记这个二维和为 h。刻槽法向 k 是膜面内的单位向量。刻槽间距 d = 1500 纳米，第 m 级反射的波长是 l = d × |dot(h, k)| / m。把 1、2、3 级按 1、0.5、0.3 的权重加起来，乘 1.6，再做色调映射。|dot(h, k)| 小的地方是银色，变大时依次扫过紫、蓝、绿、黄、红，高级次再重复一遍。不要画一条固定的渐变再去挪它的位置。

5. 材质
每种材质是一种刻槽排布，都喂给同一个光栅函数：
- 彩虹膜：两组交叉光栅（k 和 k 转 90 度）取平均，底下是拉丝银。
- 拉丝：一组指定角度的直纹光栅，加顺着刻槽方向的各向异性拉丝。
- 星芒：同心圆刻槽，k 是从元素中心出发的径向；只有朝着灯的那条半径和它对面那条亮出彩虹。
- 碎钻：暗底上一片小碎片，每片刻槽角度和倾斜都随机；只有光栅正好把颜色送到观者眼里的那几片会闪。
- 幻彩：用薄膜干涉代替光栅，膜厚 300 + 260 × 噪声纳米，折射率 1.38，在 400 到 697 纳米之间取 12 个波长，每个通道单独归一化。
在灯的反射点加一块柔和的镜面高光，彩虹带之间保留银底。

6. 所有元素共用一个 WebGL 上下文
浏览器限制同时存在的 WebGL 上下文数量，不要每个元素开一个。只建一个隐藏的 WebGL2 画布和一个用材质 uniform 区分分支的片元着色器。每个镭射元素自带一个普通的 2D 画布，尺寸是它的 CSS 盒子乘 devicePixelRatio（上限 2）。对每个可见元素：把共享视口改成它的尺寸，传入它的矩形、灯相对它的位置、材质和当前倾斜，画一个全屏三角形，再用 drawImage 拷进它自己的画布。灯的位置、尺寸、倾斜和贴图版本都没变的元素这一帧跳过。用 IntersectionObserver 让屏幕外的元素不花任何代价。

7. CSS 平替
提供 WebGL / CSS 切换；没有 WebGL2 时自动退回 CSS。预先算一张 1024×1 的光谱条，t 从 -1.25 到 1.25，每个像素的颜色取 |t| 处的光栅颜色。对每个镭射元素，算灯到它中心的向量（CSS 像素），把角度写进 --k，再从光谱条上截一段：沿 k 方向 t(x) = x / sqrt(x² + 300²)，分别取元素中心和两端，把截取范围放宽 2.6 倍，让一个元素上同时看到两三种颜色。光谱条画在 ::before 层里，按 --k 旋转，background-size 和 background-position 取自那段窗口，用 screen 叠在银色渐变上（要印油墨字的浅色款用 overlay）。::after 层放一块位于灯位置的径向高光和一层平铺的闪点。先量完所有元素的矩形，再统一写 CSS 变量，避免反复重排。

8. 触摸和按压
按下镭射控件时膜面会弯：按下瞬间，法线朝按下的位置最多倾斜 14 度；松手后用刚度 320、阻尼比 0.32 的弹簧弹回，过冲一次。切换开关或勾选时加一个短促的角冲量；拖动滑杆时朝拖动方向倾斜。只改着色用的法线，元素本身不动。卡片朝指针微微倾斜几度，点击时用弹簧翻面。

9. 无障碍和性能
所有控件都是原生按钮和输入框，键盘可达，有清晰的焦点环。油墨字只印在浅色箔上，不压在饱和的彩虹带上。减少动态效果时停止绕圈、去掉弹簧过冲、保持稳定画面。页面隐藏时暂停渲染。整页只有一个共享的 WebGL 上下文，每帧只重画有变化的元素。

10. 返回前检查
逐条确认：移动指针时，所有镭射元素上的彩虹带同时移动，并以灯为中心；指针静止 4 秒后开始缓慢绕圈；角度变大时颜色从紫走到红，高级次再重复；星芒是两道相对的彩色光线；碎钻是一颗颗单独闪；页面上只有一个 WebGL 上下文；切到 CSS 后版面不变，彩虹仍跟着灯走；减少动态效果时画面静止；设备像素比为 2 时每个元素画布的缓冲区尺寸翻倍。

## 必须遵循（Do）

- 按光栅方程算颜色：λ = d × |dot(h, k)| / m，d = 1500nm，1、2、3 级按 1、0.5、0.3 叠加
- 把指针当成离屏幕 300px 的灯，所有镭射元素共用；指针静止 4 秒后灯自己慢慢绕圈
- 用 bg-[#0c0b10] 近黑印张承托箔面，正文用 text-[#ececf2]，次要文字用 text-[#a9a8b6]
- 整页只开一个 WebGL2 上下文，逐个元素渲染后用 drawImage 拷进各自的 2D 画布
- 提供 CSS 平替：1024×1 光谱条按灯的方向截取窗口，::before 旋转到刻槽方向，用 screen 叠在银底上
- 按下、勾选、拖动时只弯着色法线，用刚度 320、阻尼比 0.32 的弹簧弹回
- 油墨字只印在 foil-light 浅色箔上，焦点环用 focus-visible:outline-[#c9c8d4]
- 遵守减少动态效果：灯停在 72%、22%，不绕圈、不过冲

## 绝对禁止（Don't）

- 禁止用一条固定的彩虹渐变再平移 background-position 冒充镭射
- 禁止给每个元素各开一个 WebGL 上下文
- 禁止让彩虹铺满整块：大部分面积应该是银
- 禁止把文字压在饱和的彩虹带上
- 禁止用 hue-rotate 动画循环换色
- 禁止每写一个 CSS 变量就读一次布局，先量完再统一写

## 完整 Design Tokens

```json
{
  "border": {
    "width": "border",
    "color": "border-white/10",
    "radius": "rounded-xl",
    "style": "border-solid"
  },
  "shadow": {
    "sm": "shadow-[0_8px_18px_-12px_rgba(0,0,0,0.8)]",
    "md": "shadow-[0_16px_32px_-18px_rgba(0,0,0,0.85)]",
    "lg": "shadow-[0_24px_48px_-28px_rgba(0,0,0,0.9)]",
    "none": "shadow-none",
    "hover": "shadow-[0_20px_40px_-22px_rgba(0,0,0,0.9)]",
    "focus": "shadow-[0_0_0_2px_rgba(201,200,212,0.5)]",
    "colored": {}
  },
  "interaction": {
    "transition": "transition-colors duration-200",
    "active": "active:scale-95",
    "hoverScale": "hover:border-white/25"
  },
  "typography": {
    "heading": "font-sans font-extrabold tracking-tight",
    "body": "font-sans text-base",
    "mono": "font-mono",
    "sizes": {
      "hero": "text-5xl md:text-7xl",
      "h1": "text-4xl md:text-6xl",
      "h2": "text-2xl md:text-4xl",
      "h3": "text-xl md:text-2xl",
      "body": "text-sm md:text-base",
      "small": "text-xs"
    }
  },
  "spacing": {
    "section": "py-16 px-6 md:px-8",
    "container": "px-4 md:px-8",
    "card": "p-5",
    "gap": {
      "sm": "gap-3",
      "md": "gap-5",
      "lg": "gap-8"
    }
  },
  "colors": {
    "background": {
      "primary": "bg-[#0c0b10]",
      "secondary": "bg-[#141319]",
      "accent": [
        "bg-[#1d1c24]",
        "bg-[#26252e]"
      ]
    },
    "text": {
      "primary": "text-[#ececf2]",
      "secondary": "text-[#a9a8b6]",
      "muted": "text-[#8a8996]"
    },
    "button": {
      "primary": "bg-[#e3e2ea] text-[#16151c]",
      "secondary": "bg-[#141319] text-[#ececf2] border border-white/15",
      "danger": "bg-[#c4314b] text-white"
    }
  },
  "forbidden": {
    "classes": [
      "bg-white",
      "bg-gray-50",
      "bg-gray-100",
      "text-black",
      "animate-pulse",
      "hue-rotate-15",
      "hue-rotate-30",
      "hue-rotate-60",
      "hue-rotate-90",
      "hue-rotate-180"
    ],
    "patterns": [
      "^hue-rotate-",
      "^bg-gray-[1-3]",
      "^bg-slate-[1-3]"
    ],
    "reasons": {
      "bg-white": "Diffraction foil needs a near-black print sheet; use bg-[#0c0b10] and put light foil on elements, not the page",
      "hue-rotate-90": "Foil color comes from the grating and the lamp angle; cycling hue-rotate reads as a rainbow effect, not metal",
      "text-black": "Use ink text-[#16151c] on foil-light, or text-[#ececf2] on the dark sheet"
    }
  },
  "required": {
    "button": [
      "focus-visible:outline-[#c9c8d4]"
    ],
    "card": [
      "border"
    ],
    "input": [
      "focus:border-[#c9c8d4]"
    ]
  }
}
```

## 完整全局 CSS

```css
/* Diffraction Foil：CSS 平替。灯的脚本（见复现提示词第 7 条）按灯的方向写入
   --k（刻槽法向角度）、--bs/--bp（光谱窗口）、--lx/--ly（灯相对元素的位置）；
   没有脚本时显示一张静态的银底和默认光谱。 */
:root {
  --foil-sheet: #0c0b10;
  --foil-ink: #16151c;
  --foil-silver: #c9c8d4;
  /* 光谱条：t 从 -1.25 到 1.25，按 |t| 处的光栅颜色画（d = 1500nm，1–3 级） */
  --spectrum: linear-gradient(90deg, #d2052d 0%, #dc463f 1.25%, #db8c4e 2.5%, #ceb557 3.75%, #abc75b 5%, #43ce5a 6.25%, #00cd57 7.5%, #00bd55 8.75%, #009562 10%, #005e8f 11.25%, #0417be 12.5%, #5504cc 13.75%, #b200cc 15%, #df00a7 16.25%, #eb6573 17.5%, #e8c479 18.75%, #cade7e 20%, #00e37b 21.25%, #00d777 22.5%, #00a09a 23.75%, #0022d8 25%, #6600e1 26.25%, #4200bb 27.5%, #01001e 28.75%, #000000 30%, #0a0301 31.25%, #cc0027 32.5%, #f7968e 33.75%, #e5f0af 35%, #00eca8 36.25%, #003ded 37.5%, #6d00dd 38.75%, #000000 40%, #000000 60%, #6d00dd 61.25%, #003ded 62.5%, #00eca8 63.75%, #e5f0af 65%, #f7968e 66.25%, #cc0027 67.5%, #0a0301 68.75%, #000000 70%, #01001e 71.25%, #4200bb 72.5%, #6600e1 73.75%, #0022d8 75%, #00a09a 76.25%, #00d777 77.5%, #00e37b 78.75%, #cade7e 80%, #e8c479 81.25%, #eb6573 82.5%, #df00a7 83.75%, #b200cc 85%, #5504cc 86.25%, #0417be 87.5%, #005e8f 88.75%, #009562 90%, #00bd55 91.25%, #00cd57 92.5%, #43ce5a 93.75%, #abc75b 95%, #ceb557 96.25%, #db8c4e 97.5%, #dc463f 98.75%, #d2052d 100%);
}

.foil {
  --k: 24deg;
  isolation: isolate;
  overflow: hidden;
  background: linear-gradient(calc(var(--k) + 90deg), #4f4e59, #a3a2af 28%, #5e5d68 50%, #adacb9 76%, #575661);
}
.foil.foil-light {
  --blend: overlay;
  background: linear-gradient(calc(var(--k) + 90deg), #b4b3bf, #e9e8f0 30%, #bdbcc8 52%, #ecebf2 78%, #b6b5c1);
}
.foil::before {
  content: "";
  position: absolute;
  z-index: -1;
  left: 50%;
  top: 50%;
  width: var(--dg, 300%);
  height: var(--dg, 300%);
  transform: translate(-50%, -50%) rotate(var(--k));
  background: var(--spectrum) var(--bp, 0) 0 / var(--bs, 100%) 100% repeat-x;
  mix-blend-mode: var(--blend, screen);
  opacity: 0.92;
  pointer-events: none;
}
.foil::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(circle at var(--lx, 70%) var(--ly, 0%), rgb(255 255 255 / 0.55), rgb(255 255 255 / 0) 150px);
  mix-blend-mode: screen;
  pointer-events: none;
}
.foil-text {
  background:
    radial-gradient(circle at var(--lx, 70%) var(--ly, 0%), rgb(255 255 255 / 0.9), rgb(255 255 255 / 0) 120px),
    var(--spectrum) var(--bp, 0) 0 / var(--bs, 100%) 100% repeat-x,
    linear-gradient(#e2e1ea, #8f8e9b 55%, #cfced9);
  background-blend-mode: screen, screen, normal;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
@media (prefers-reduced-motion: reduce) {
  .foil, .foil-text { transition: none; }
}
```

## 无障碍规范（Accessibility）

```json
{
  "overall": 93,
  "contrast": {
    "score": 95,
    "ratio": 10.93,
    "meetsAA": true,
    "meetsAAA": false,
    "pairs": [
      {
        "fg": "#ececf2",
        "bg": "#0c0b10",
        "ratio": 16.66,
        "aa": true,
        "aaa": true,
        "context": "Text on background"
      },
      {
        "fg": "#a9a8b6",
        "bg": "#0c0b10",
        "ratio": 8.37,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on background"
      },
      {
        "fg": "#8a8996",
        "bg": "#0c0b10",
        "ratio": 5.7,
        "aa": true,
        "aaa": false,
        "context": "Muted text on background"
      },
      {
        "fg": "#ececf2",
        "bg": "#141319",
        "ratio": 15.7,
        "aa": true,
        "aaa": true,
        "context": "Text on secondary background"
      },
      {
        "fg": "#a9a8b6",
        "bg": "#141319",
        "ratio": 7.88,
        "aa": true,
        "aaa": true,
        "context": "Secondary text on secondary"
      },
      {
        "fg": "#16151c",
        "bg": "#e3e2ea",
        "ratio": 14.1,
        "aa": true,
        "aaa": true,
        "context": "Button primary"
      },
      {
        "fg": "#ececf2",
        "bg": "#1d1c24",
        "ratio": 14.35,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 1"
      },
      {
        "fg": "#a9a8b6",
        "bg": "#1d1c24",
        "ratio": 7.21,
        "aa": true,
        "aaa": true,
        "context": "Alt text on accent 1"
      },
      {
        "fg": "#ececf2",
        "bg": "#26252e",
        "ratio": 12.87,
        "aa": true,
        "aaa": true,
        "context": "Text on accent 2"
      },
      {
        "fg": "#a9a8b6",
        "bg": "#26252e",
        "ratio": 6.46,
        "aa": true,
        "aaa": false,
        "context": "Alt text on accent 2"
      }
    ]
  },
  "readability": {
    "score": 87,
    "fontSize": "text-sm md:text-base",
    "fontWeight": "font-sans font-extrabold tracking-tight",
    "lineHeight": "not-evaluated"
  },
  "grade": "A"
}
```
