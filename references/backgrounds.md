# 背景特效

静态图用于查看构图与可见状态，连续运动和短暂状态需在实际项目验证。按当前项目需求实现目标组件的交互与动效。

## 目录

- [极光](#aurora)
- [流动渐变](#mesh-gradient)
- [粒子波浪](#particle-wave)
- [点阵地球](#dotted-globe)
- [流体](#fluid)
- [光束](#beams)
- [字符雨](#matrix-rain)
- [点阵背景](#dot-grid)
- [透视网格](#retro-grid)
- [星空穿梭](#starfield)
- [噪点颗粒](#grain)
- [渐变背景](#gradient)
- [可调 ASCII 与有序抖色](#ascii-dither)

<a id="aurora"></a>
## 极光 / Aurora

- 标识：`backgrounds/aurora`；类型：组件／效果。
- 效果要点：彩色光团缓慢漂浮并互相融合，呈现极光氛围；示例用于科技、AI 产品首屏。
- 指令例句：首屏背景使用缓慢融合的 Aurora 极光，保持标题清晰。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　在隔离背景层布置2–4个宽面积径向光团，降低饱和并模糊交叠，只缓移光团的transform；前景需时加均匀对比底。
- **验收**　浅／深和极端色位都读得清文字，动画无可见跳回，减弱动态停在平衡构图。

<!-- ui-atlas:details backgrounds/aurora -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/backgrounds/aurora-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![极光：原尺寸独立参考](../assets/details/backgrounds/aurora-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="mesh-gradient"></a>
## 流动渐变 / Mesh Gradient

- 标识：`backgrounds/mesh-gradient`；类型：组件／效果。
- 效果要点：多种颜色如丝绸般揉合并缓慢流动；例子为支付、金融网站首屏。
- 指令例句：为指定区域设置柔和的网格渐变；先确认静态还是流动，再实现动态调度。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。



- 实现补充：网格渐变由多个柔和色团相互融合；卡片可使用静态 Mesh，不把流动设为必要条件。

- **实现步骤**　设多处互相覆盖的宽软色场和基底色；优先分层径向渐变，少量缓慢位移；保持主标题所在区域颜色稳定。
- **验收**　从首帧到一轮循环检查色带接缝、文字对比和手机裁切。

<!-- ui-atlas:details backgrounds/mesh-gradient -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/backgrounds/mesh-gradient-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![流动渐变：原尺寸独立参考](../assets/details/backgrounds/mesh-gradient-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="particle-wave"></a>
## 粒子波浪 / Particle Wave

- 标识：`backgrounds/particle-wave`；类型：组件／效果。
- 效果要点：大量小点组成起伏网面，像波浪；鼠标经过时附近粒子被推开。
- 指令例句：用起伏的粒子网面呈现 Particle Wave，鼠标附近粒子避让。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　按容器生成等距粒子网格，以周期函数调高度和相位；在受限半径内叠加平滑指针排斥，离开回到原波形。
- **验收**　快速移动不会把点堆成团或永久移位，缩放后密度稳定，低性能和减弱动态可回退静态网面。

<!-- ui-atlas:details backgrounds/particle-wave -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/backgrounds/particle-wave-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![粒子波浪：原尺寸独立参考](../assets/details/backgrounds/particle-wave-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="dotted-globe"></a>
## 点阵地球 / Dotted Globe

- 标识：`backgrounds/dotted-globe`；类型：组件／效果。
- 效果要点：圆点组成的地球缓慢旋转，发光弧线连接城市；用于全球业务和数据展示。
- 指令例句：在全球业务区域展示旋转点阵地球与城市连线。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　按近似等面积球面分布生成点，按投影深度区分前后面，城际弧沿球面连接真实或明确演示坐标。
- **验收**　旋转时背面淡化、弧线贴球且端点不漂移；地图数据另有文本或列表入口。

<!-- ui-atlas:details backgrounds/dotted-globe -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/backgrounds/dotted-globe-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![点阵地球：原尺寸独立参考](../assets/details/backgrounds/dotted-globe-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="fluid"></a>
## 流体 / Fluid / Shader

- 标识：`backgrounds/fluid`；类型：组件／效果。
- 效果要点：鼠标移动搅动彩色烟雾，随后缓慢消散；这类效果可使用 Shader 实现，具体技术由项目需求决定。
- 指令例句：添加随鼠标搅动、离开后逐渐消散的 Fluid 背景。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　在装饰绘制层按限频的指针速度注入颜色和速度，逐帧扩散衰减到基底；仅可见时绘制，限制像素密度和每帧步数。
- **验收**　停动后轨迹消失；无GPU和触屏滚动仍可读、可用，卸载后无持续绘制。

<!-- ui-atlas:details backgrounds/fluid -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/backgrounds/fluid-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![流体：原尺寸独立参考](../assets/details/backgrounds/fluid-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="beams"></a>
## 光束 / Beams

- 标识：`backgrounds/beams`；类型：组件／效果。
- 效果要点：多道光从上方扫下或向外放射，像舞台追光；适合发布会风格首屏。
- 指令例句：首屏背景加入有方向性的 Beams 光束扫动。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　在背景层用少量渐变扇形或斜条，围绕固定光源旋转或扫过，保留柔和羽化与暗底，主操作处限制亮度。
- **验收**　各光束不穿透前景，不反复闪白，暂停状态仍能辨认标题。

<!-- ui-atlas:details backgrounds/beams -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/backgrounds/beams-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![光束：原尺寸独立参考](../assets/details/backgrounds/beams-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="matrix-rain"></a>
## 字符雨 / Matrix Rain

- 标识：`backgrounds/matrix-rain`；类型：组件／效果。
- 效果要点：绿色字符按竖列向下落，形成黑客帝国式效果；适合编程和安全主题。
- 指令例句：背景使用竖列绿色字符向下落的 Matrix Rain。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　按字宽建立竖列，各列独立起点和速度，亮首字符后跟渐隐尾迹；实际文本独立DOM呈现，字符层不可选且不接事件。
- **验收**　窗口变宽后列无空洞，循环不整屏同步复位，隐藏页和减弱动态停止。

<!-- ui-atlas:details backgrounds/matrix-rain -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/backgrounds/matrix-rain-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![字符雨：原尺寸独立参考](../assets/details/backgrounds/matrix-rain-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="dot-grid"></a>
## 点阵背景 / Dot Grid

- 标识：`backgrounds/dot-grid`；类型：组件／效果。
- 效果要点：规则小圆点铺满背景，鼠标附近的点变大、发光；整体较克制。
- 指令例句：用规则 Dot Grid 背景，只有指针附近点轻微放大和提亮。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　用重复径向渐变或网格绘制固定间距小点，指针附近按距离调亮和放大，坐标减去当前容器原点；不移动网格本身。
- **验收**　移出后恢复等距静态点，分辨率与缩放变化无双网格或边缘跳动。

<!-- ui-atlas:details backgrounds/dot-grid -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/backgrounds/dot-grid-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![点阵背景：原尺寸独立参考](../assets/details/backgrounds/dot-grid-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="retro-grid"></a>
## 透视网格 / Retro Grid

- 标识：`backgrounds/retro-grid`；类型：组件／效果。
- 效果要点：地面发光网格向地平线延伸，具有复古赛博纵深；例子为音乐、游戏、潮牌页面。
- 指令例句：加入朝地平线延伸的 Retro Grid 背景。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　将水平／垂直线放在同一透视平面，顶部用渐变淡到背景；只在需要时平移网格纹理，保持地平线固定。
- **验收**　短屏不遮主操作，线条汇聚到同一地平线，循环能无缝接续。

<!-- ui-atlas:details backgrounds/retro-grid -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/backgrounds/retro-grid-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![透视网格：原尺寸独立参考](../assets/details/backgrounds/retro-grid-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="starfield"></a>
## 星空穿梭 / Starfield

- 标识：`backgrounds/starfield`；类型：组件／效果。
- 效果要点：星点朝观察者飞来，形成太空穿越；示例建议用于开场或过渡。
- 指令例句：过渡区域使用星点朝镜头飞来的 Starfield。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　为星点存x／y／z，朝观察者推进深度后投影，临近视野外再从远处补入；限制亮度、数量和速度，用于局部开场。
- **验收**　重生不在屏幕中央闪点，结束或退出停止绘制，减弱动态显示静态星空。

<!-- ui-atlas:details backgrounds/starfield -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/backgrounds/starfield-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![星空穿梭：原尺寸独立参考](../assets/details/backgrounds/starfield-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="grain"></a>
## 噪点颗粒 / Grain

- 标识：`backgrounds/grain`；类型：组件／效果。
- 效果要点：铺一层细小颗粒增加老照片质感；建议一页选一种主背景效果，避免堆叠。
- 指令例句：给卡片渐变增加低强度静态颗粒，只处理背景装饰，保留文字与图标锐利。
- 媒体取舍：重点是颗粒纹理的强弱与质感，图片足够，不要求动态噪点。



- 实现补充：卡片可在渐变装饰层上叠加低强度静态细噪点；约 5% 仅作强度起点，需按尺寸和主题调整。

- **实现步骤**　用小尺寸噪声纹理低不透明度平铺，仅覆盖装饰面并忽略鼠标；先保证基底可读，按两主题分别定透明度。
- **验收**　高倍观察没有明显拼接、重复纹路或压脏小字；纹理资源不可用时基底完整。

<!-- ui-atlas:details backgrounds/grain -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/backgrounds/grain-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![噪点颗粒：原尺寸独立参考](../assets/details/backgrounds/grain-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="gradient"></a>
## 渐变背景 / Gradient

- 标识：`backgrounds/gradient`；类型：组件／效果。
- 效果要点：从一种颜色过渡到另一种颜色；基础渐变可保持静态，不要求持续流动。
- 指令例句：给选定卡片使用同一品牌色相由浅到深的静态渐变，保持文字对比和现有主题。
- 媒体取舍：基础静态渐变只需颜色与构图参考，不引入持续流动。



- 实现补充：卡片同色渐变使用同一色相的明暗过渡；背景渐变与卡片渐变按作用范围分别设置，不要求持续运动。

- **实现步骤**　在同一表面定义起止色与方向，优先使用项目色值，长渐变可加中间色修平色带，默认保持静态。
- **验收**　窄屏与宽屏都保留视觉重心，全部文字位置有对比，渐变加载前后无白闪。

<!-- ui-atlas:details backgrounds/gradient -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/backgrounds/gradient-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![渐变背景：原尺寸独立参考](../assets/details/backgrounds/gradient-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="ascii-dither"></a>
## 可调 ASCII 与有序抖色 / Parametric ASCII and Ordered Dither

- 标识：`backgrounds/ascii-dither`；类型：组件／效果。
- 效果要点：对指定图片或视频做 ASCII 字符取样或 4×4 Bayer 有序抖色，支持遮罩、调色板、取样方向、强度、大小和间距。
- 实现关注：ASCII 按亮度映射字符密度；Dither 用 Bayer 阈值量化每个通道。各滤镜分别保存设置；推荐 ASCII 为 mask 90、暗部取样、strength 100、size 37、spacing 0；Dither 为 88 / 100 / 15 / 0。这些是 0–100 控件值，不是像素。实际 ASCII 字号映射 7–24px，Dither 块大小映射 2–9px。采样画布长边约 480px，输出限制 DPR 和像素预算；静图按变更重绘，视频只在播放且可见时绘制。
- 验证重点：检查原图覆盖关系、圆角、亮暗主题、切换设置的记忆与重置、跨域或视频无法读像素时的原素材回退；减弱动态时暂停装饰视频。
- 指令例句：参考 backgrounds/ascii-dither，对指定图片或视频做 ASCII 字符取样或 4×4 Bayer 有序抖色，支持遮罩、调色板、取样方向、强度、大小和间距。
- [完整配方与效果参考](recipes/ascii-dither.md) · [效果图](../assets/recipes/ascii-dither.jpg)。
- 媒体取舍：重点是 ASCII 与 Dither 的纹理结果，高清状态对照即可；背景视频运动不作为该技巧的必需动效。
