# 常见动效

静态图用于查看构图与可见状态，连续运动和短暂状态需在实际项目验证。按当前项目需求实现目标组件的交互与动效。

按滚动、指针、路由或状态变化选择效果，参见 [20 种动效选型与提示词](motion-selection.md)。卡片材质与装饰层另见 [卡片质感指南](card-craft.md)。

## 目录

- [边缘流光](#border-beam)
- [聚光](#spotlight)
- [3D 倾斜](#tilt)
- [滚动叙事](#scroll-storytelling)
- [乱码解码](#scramble-text)
- [视差滚动](#parallax)
- [磁吸](#magnetic)
- [打字机](#typewriter)
- [跑马灯](#marquee)
- [流光](#shimmer)
- [数字滚动](#count-up)
- [滚动出现](#scroll-reveal)
- [弹性](#spring)
- [错峰](#stagger)
- [悬停上浮](#hover-lift)
- [缓动](#easing)
- [动效时长、性能与减弱动态](#motion-rules)
- [静态渐变描边](#gradient-border)
- [环绕流光边框](#flowing-border)
- [卡片外部光晕](#card-glow)
- [滚动进度绑定](#scroll-linked)
- [粒子聚合变形](#particle-morph)
- [遮罩揭开](#mask-reveal)
- [滚动卡片堆叠](#stacking-cards)
- [横向滚动展陈](#horizontal-scroll)
- [排序筛选布局动画](#layout-animation)
- [有物理质感的冲击波（含扭曲与通道分离）](#shockwave-halo)
- [四种卡片删除效果](#card-delete-effects)
- [用好连续性，让产品更丝滑](#continuous-transitions)
- [五种卡片滚动交互](#scroll-card-interactions)
- [让元素的入场更精致](#elastic-entrances)

<a id="border-beam"></a>
## 边缘流光 / Border Beam

- 标识：`motion/border-beam`；类型：组件／效果。
- 效果要点：光沿卡片边框循环移动，用于突出推荐套餐或新功能；运动路径在边缘，不是扫过整个表面。
- 指令例句：只给推荐卡片加一小段沿边框运行的光带，保持其余边框安静，减弱动态时改为静态高亮。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。



- 实现补充：别名：跑马灯描边。只让一小段亮光沿卡片边缘循环，其他边缘保持较暗；用于单个重点入口。

- **实现步骤**　把短亮段放在独立描边层，沿匹配圆角的闭合路径匀速移动，遮住中心，仅留边缘；不接收指针，只突出所选卡。
- **验收**　过四角与首尾接点无跳段，光不扫到正文，暂停时仍有清楚边框。

<!-- ui-atlas:details motion/border-beam -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/motion/border-beam-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![边缘流光：原尺寸独立参考](../assets/details/motion/border-beam-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="spotlight"></a>
## 聚光 / Spotlight

- 标识：`motion/spotlight`；类型：组件／效果。
- 效果要点：卡片上有跟随鼠标的局部光斑，同时照亮表面和边框。
- 指令例句：卡片内部添加跟随鼠标位置的 Spotlight。若要求双色分层内光、双彗星和Bayer像素，改读[034分层波光](recipes/layered-card-light.md)，不把单个光斑当完整实现。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　用容器局部指针坐标更新径向渐变中心，表面和描边各用低强度光层，指针移出衰减；键盘显示静态可辨焦点。
- **验收**　指针移至角落光斑对位且不遮字，离开连续恢复，触屏滚动时无跟随干扰。

<!-- ui-atlas:details motion/spotlight -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/motion/spotlight-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![聚光：原尺寸独立参考](../assets/details/motion/spotlight-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="tilt"></a>
## 3D 倾斜 / Tilt

- 标识：`motion/tilt`；类型：组件／效果。
- 效果要点：卡片随鼠标位置向不同方向轻微倾斜，体现拿在手里的空间感；用于产品卡或会员卡。
- 指令例句：会员卡随鼠标微微 3D 倾斜，移开后恢复。需要镭射材质、光源跟随、画作深度与可选厚度翻面时，读取 [018 镭射卡片配方](recipes/holographic-card.md)；普通倾斜不默认启用这些效果。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　父层保持真实命中框，内层按归一化指针坐标映射rotateX／rotateY，先限制在约±6°，离开缓动回零。
- **验收**　四角方向正确，边缘不出抖动循环，点击目标不变，触屏和减弱动态保持平面。

<!-- ui-atlas:details motion/tilt -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/motion/tilt-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![3D 倾斜：原尺寸独立参考](../assets/details/motion/tilt-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="scroll-storytelling"></a>
## 滚动叙事 / Scroll Storytelling

- 标识：`motion/scroll-storytelling`；类型：组件／效果。
- 效果要点：滚动时叙事区域保持固定，内部内容按进度逐步改变；示例指令是左侧文字切换、右侧图片同步变化。
- 指令例句：这一段固定展示，随滚动切换左侧文字与右侧图片。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　为各真实段落分配滚动区间，sticky媒体只在本节固定，同一进度驱动当前标题、部位和图像；短屏改顺序排版。
- **验收**　向前／回滚、直接跳到中段、媒体慢载及手机全部段落可达，不锁原生滚动。

<!-- ui-atlas:details motion/scroll-storytelling -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/motion/scroll-storytelling-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![滚动叙事：原尺寸独立参考](../assets/details/motion/scroll-storytelling-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="scramble-text"></a>
## 乱码解码 / Scramble Text

- 标识：`motion/scramble-text`；类型：组件／效果。
- 效果要点：文字先以随机字符跳动，再逐字符稳定成目标文本；适合科技感标题和数字。
- 指令例句：标题先短暂乱码扰动，再逐字符恢复为正确文字。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　语义文本先呈现，独立视觉层以最终字宽保留布局；少量等宽替代字符从未稳定位置替换，逐步锁定目标，跑一轮停。
- **验收**　最终字标和原文完全一致，反复触发不叠计时器，减弱动态直接显示原文。

<!-- ui-atlas:details motion/scramble-text -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/motion/scramble-text-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![乱码解码：原尺寸独立参考](../assets/details/motion/scramble-text-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="parallax"></a>
## 视差滚动 / Parallax

- 标识：`motion/parallax`；类型：组件／效果。
- 效果要点：滚动时背景比前景移动更慢，产生纵深；区别于固定区域内切换内容的滚动叙事。
- 指令例句：让背景以比前景更慢的速度移动，产生轻微视差。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　从元素可见区间取得进度，背景和前景用不同的小位移映射，给移动图片预留裁切余量，按帧合并更新。
- **验收**　回滚按同一路径恢复，断点切换无露底或横溢出，减弱动态不失内容。

<!-- ui-atlas:details motion/parallax -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/motion/parallax-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![视差滚动：原尺寸独立参考](../assets/details/motion/parallax-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="magnetic"></a>
## 磁吸 / Magnetic

- 标识：`motion/magnetic`；类型：组件／效果。
- 效果要点：指针靠近按钮时，按钮向指针方向偏移一点；适用于重点 CTA。
- 指令例句：主 CTA 在指针靠近时小幅偏移产生磁吸，离开恢复。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　以固定点击热区为基准，附近指针只推动内层视觉，设置最大偏移，到边缘平滑归零；触摸和键盘禁用跟随。
- **验收**　点击热区全程稳定，抖动和快速移出不重置为错误位置。

<!-- ui-atlas:details motion/magnetic -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/motion/magnetic-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![磁吸：原尺寸独立参考](../assets/details/motion/magnetic-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="typewriter"></a>
## 打字机 / Typewriter

- 标识：`motion/typewriter`；类型：组件／效果。
- 效果要点：文字逐字出现，后面有闪烁光标；用于首页标题和 AI 回复表现。
- 指令例句：标题逐字出现并跟随光标，完成后可稳定阅读。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　视觉层按字素输出，书写进度不替代真实流式响应；语义文本按段播报，停止后处理光标，允许直接看全文。
- **验收**　中文、emoji和标点不拆坏，取消、重新输入和减弱动态仍能读全。

<!-- ui-atlas:details motion/typewriter -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/motion/typewriter-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![打字机：原尺寸独立参考](../assets/details/motion/typewriter-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="marquee"></a>
## 跑马灯 / Marquee

- 标识：`motion/marquee`；类型：组件／效果。
- 效果要点：内容从右向左无限循环，常用于 Logo 或评价；这类运动应匀速，悬停最好暂停。
- 指令例句：合作伙伴 Logo 用匀速无缝跑马灯，悬停时暂停。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　复制足够一组视觉轨道，用一组实际宽度作循环周期，按固定像素速度线性移动；复制项隐藏于辅助技术，提供暂停且焦点可达。
- **验收**　循环接点无空档或重复操作，调整窗口后速度一致，暂停及减弱动态可读全部内容。

<!-- ui-atlas:details motion/marquee -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/motion/marquee-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![跑马灯：原尺寸独立参考](../assets/details/motion/marquee-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="shimmer"></a>
## 流光 / Shimmer

- 标识：`motion/shimmer`；类型：组件／效果。
- 效果要点：一道光扫过物体表面；用于骨架屏加载提示或按钮强调，区别于沿边框绕行的 Border Beam。
- 指令例句：给加载骨架屏加入表面扫光 Shimmer。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　把窄亮带放在表面遮罩内横扫，光层不改卡片几何；加载时由真实等待状态控制启停，结果出现时移除。
- **验收**　等待结束立即停，暗色与加载长列表亮度受控，减弱动态留静态底。

<!-- ui-atlas:details motion/shimmer -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/motion/shimmer-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![流光：原尺寸独立参考](../assets/details/motion/shimmer-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="count-up"></a>
## 数字滚动 / Count Up

- 标识：`motion/count-up`；类型：组件／效果。
- 效果要点：数字从零快速递增到目标值，突出统计数字。
- 指令例句：统计数字进入视口后从零递增到真实目标值。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　从显示起值插值到新值，用同一数字格式和单位，约束更新频率并保留数字槽宽；真实目标立即提供给辅助技术。

首次报告入场可沿用此参考；后续余额、数量、计时或格式变化先按[035数字变化配方](recipes/number-transitions.md)选型，不因本条从0递增示例把所有更新重置为0。
- **验收**　负数、小数、数位增加和快速更新均以最新目标结束，减弱动态直达。

<!-- ui-atlas:details motion/count-up -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/motion/count-up-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![数字滚动：原尺寸独立参考](../assets/details/motion/count-up-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="scroll-reveal"></a>
## 滚动出现 / Scroll Reveal

- 标识：`motion/scroll-reveal`；类型：组件／效果。
- 效果要点：内容进入视口时淡入或滑入；适合长页面阅读节奏，非整页打开时同时播放。
- 指令例句：内容进入视口时轻微淡入上移。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　用视口进入事件触发局部透明度／短位移，默认每项一次，预先保留尺寸；深链、焦点进入和无脚本时保证内容可见。
- **验收**　快速滑过、反向滚动、键盘跳转和初始已在视口的元素都能正常出现。

<!-- ui-atlas:details motion/scroll-reveal -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/motion/scroll-reveal-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![滚动出现：原尺寸独立参考](../assets/details/motion/scroll-reveal-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="spring"></a>
## 弹性 / Spring

- 标识：`motion/spring`；类型：组件／效果。
- 效果要点：到终点后略微越过再回弹；用于少量趣味交互；建议弹窗从约 95% 到原尺寸，不从零缩放。
- 指令例句：弹窗从 0.95 倍到 1 倍轻微回弹，避免大幅晃动。
- 实现补充：统一节奏时参考 [011 动画节奏配方](recipes/easing.md)。趣味过冲限制在小型、低频反馈；大弹窗与抽屉的普通入场使用 ease-out，手势释放归位另按原生弹簧处理，不能把两者混为同一角色。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　用已有弹簧接收手势释放速度或小型动作目标，限定过冲；弹窗如采用缩放从约.95到1，不改变命中和关闭语义。
- **验收**　高低速度、途中反转和减弱动态下均停在目标，交互无需等动画结束。

<!-- ui-atlas:details motion/spring -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/motion/spring-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![弹性：原尺寸独立参考](../assets/details/motion/spring-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="stagger"></a>
## 错峰 / Stagger

- 标识：`motion/stagger`；类型：组件／效果。
- 效果要点：一组元素按顺序依次出现，示例为每项间隔 0.05 秒。
- 指令例句：列表项依次出现，相邻开始时间间隔 0.05 秒。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　按真实显示顺序给同组延时，逐项约50ms，长列表限制总延迟并在滚动区只处理新入项。
- **验收**　首项即时、排序后节奏与内容顺序一致，Tab不落入仍不可见的控件。

<!-- ui-atlas:details motion/stagger -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/motion/stagger-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![错峰：原尺寸独立参考](../assets/details/motion/stagger-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="hover-lift"></a>
## 悬停上浮 / Hover Lift

- 标识：`motion/hover-lift`；类型：组件／效果。
- 效果要点：指针进入卡片时略微上浮并增强阴影，传达可点击性。
- 指令例句：可点击卡片悬停时轻微上浮并加深阴影。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　在可点击卡的视觉层用小幅translateY和轻阴影过渡，预留边界避免剪掉阴影，键盘提供同等反馈。
- **验收**　指针停在原热区边缘不闪，邻卡不移动，触屏常态可点击。

<!-- ui-atlas:details motion/hover-lift -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/motion/hover-lift-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![悬停上浮：原尺寸独立参考](../assets/details/motion/hover-lift-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="easing"></a>
## 缓动 / Easing

- 标识：`motion/easing`；类型：组件／效果。
- 效果要点：速度变化决定运动观感；建议进场使用先快后慢的 ease-out，离场比进场更快更轻，协同元素节奏一致；跑马灯另用匀速。
- 指令例句：进场采用 ease-out，离场更快更轻，相关元素保持一致节奏。
- 完整配方：[011 · 如何选择更合适的动画节奏？](recipes/easing.md)，包含两段连续使用的提示词、曲线 token、时长范围、手势释放与减弱动态要求。
- 实现边界：只调整缓动与必要时长，保留原动画对象、触发与位移；入场 ease-out、离场 ease-in、屏内移动 ease-in-out。悬停按压、细小反馈与手势释放按配方分别处理。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

<!-- ui-atlas:details motion/easing -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/motion/easing-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![缓动：原尺寸独立参考](../assets/details/motion/easing-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="motion-rules"></a>
## 动效时长、性能与减弱动态 / Motion rules

- 标识：`motion/motion-rules`；类型：选型／纠错。
- 效果要点：常见节奏起点：小动作约 0.1–0.2 秒，弹窗与抽屉约 0.2–0.3 秒；尽量动画化位置、大小和透明度；尊重减弱动态效果设置。
- 指令例句：按交互尺度设置时长，优先 transform 和 opacity，开启减弱动态时关闭非必要动画。 具体效果先读取 references/motion-selection.md 中的 20 种选型与提示词。
- 统一节奏时使用 [011 动画节奏配方](recipes/easing.md) 的细分起点：小型入场 150–250 ms、离场 120–200 ms，中型 250–350 ms，大型 350–500 ms；手势弹簧保留释放速度，性能优化不改变真实布局行为。
- 媒体取舍：这是时长、性能与减弱动态的文字规则，拼图讲解静态图足够。

- 选型补充：动效具体选型与 20 种效果的实现提示词见 motion-selection.md；共享元素与状态连续性进一步读取 references/recipes/continuous-transitions.md。液态扭曲、无限画廊、物理掉落与页面转场以文字说明为准；不借用其他效果的图片作为视觉证据。

- **实现步骤**　先归类入场、退出、原位变化、连续和手势释放，复用全局时长与曲线token；依011配方选择并确保新交互可接管当前帧。
- **验收**　同类组件基准一致，减弱动态保留必要反馈，动画不阻塞输入或延迟真实结果。

<!-- ui-atlas:details motion/motion-rules -->
- 原尺寸图片：[01 · 600×756](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/motion/motion-rules.png)。
- 清晰度边界：从历史素材提取原尺寸独立帧，避免总览缩图和再次 JPEG 压缩；源素材的分辨率与色彩限制仍在，图片不能证明连续运动。

![动效时长、性能与减弱动态：原尺寸独立参考](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/motion/motion-rules.png)
<!-- /ui-atlas:details -->

<a id="gradient-border"></a>
## 静态渐变描边 / Gradient Border

- 标识：`motion/gradient-border`；类型：组件／效果。
- 效果要点：以静态渐变细边强调重要卡片，其他同级卡片保持普通边框。
- 实现提示词：只给推荐卡片添加静态品牌渐变描边，圆角连续、内外边框同心，保留内容尺寸与主次按钮。
- 核对要点：使用独立边框层并隔离内容；不自动添加旋转、闪烁或持续流光。
- 媒体取舍：仅保留一张无讲解文字的效果参考；触发、时序、运动路径与减弱动态需在项目中验证。

- **实现步骤**　在卡片圆角边界内以独立细描边呈现静态渐变，面板底色遮住内部，通过已有色板选择低饱和强调。
- **验收**　转角厚度一致、无梯形露底，浅深主题不挤文字且全程静止。

<!-- ui-atlas:details motion/gradient-border -->
- 原尺寸图片：[01 · 1195×745](../assets/details/motion/gradient-border-effect.webp)。
- 清晰度边界：1440×2560 视频在播放器接近原尺寸呈现后，仅裁出 UI 效果区域；WebP 质量 98，未放大、未锐化、未涂抹。原画中的材质模糊和光晕属于效果；静态图只核对可见状态，连续运动在项目中验证。

![静态渐变描边：原尺寸独立参考](../assets/details/motion/gradient-border-effect.webp)
<!-- /ui-atlas:details -->

<a id="flowing-border"></a>
## 环绕流光边框 / Flowing Gradient Border

- 标识：`motion/flowing-border`；类型：组件／效果。
- 效果要点：较长的渐变亮带沿卡片周边流动，与短光段的 Border Beam 区分。
- 实现提示词：为唯一推荐卡片设置沿周边缓慢环绕的渐变边框；只动画装饰层，卡片正文与布局保持稳定。
- 核对要点：圆角处无断裂、内部不漏光；离屏暂停，减弱动态时保留静态细边。静态帧不能判断绕行速度。
- 媒体取舍：仅保留一张无讲解文字的效果参考；触发、时序、运动路径与减弱动态需在项目中验证。

- **实现步骤**　用一段较长的周向亮带配底描边，在独立裁切层沿外轮廓流动；色段与路径首尾衔接，不让整个卡片背景旋转。
- **验收**　连续两轮跨角无裂缝或接点闪烁，减弱动态用静态描边。

<!-- ui-atlas:details motion/flowing-border -->
- 原尺寸图片：[01 · 1220×730](../assets/details/motion/flowing-border-effect.webp)。
- 清晰度边界：1440×2560 视频在播放器接近原尺寸呈现后，仅裁出 UI 效果区域；WebP 质量 98，未放大、未锐化、未涂抹。原画中的材质模糊和光晕属于效果；静态图只核对可见状态，连续运动在项目中验证。

![环绕流光边框：原尺寸独立参考](../assets/details/motion/flowing-border-effect.webp)
<!-- /ui-atlas:details -->

<a id="card-glow"></a>
## 卡片外部光晕 / Card Glow

- 标识：`motion/card-glow`；类型：组件／效果。
- 效果要点：卡片外围柔和扩散的光晕分离前后层次，适合深色界面的单个重点指标。
- 实现提示词：在重点卡片外部增加低强度品牌光晕，保持卡片内部文字和图表清晰；其他卡片只用普通边框与阴影。卡内多层染色与卡外有序点阵使用[034分层波光](recipes/layered-card-light.md)，两者不互相替代。
- 核对要点：光晕独立于文字层且不截断；控制叠加数量和绘制成本，不改变数据含义。
- 媒体取舍：仅保留一张无讲解文字的效果参考；触发、时序、运动路径与减弱动态需在项目中验证。

- **实现步骤**　将低透明度模糊光晕置于重点卡后的独立层，内边框保留真实边界；只随设计需要轻微变强，避免裁掉邻卡。
- **验收**　不同背景上光晕有层次但小字不被冲淡，截图外框和焦点边界可辨。

<!-- ui-atlas:details motion/card-glow -->
- 原尺寸图片：[01 · 1160×720](../assets/details/motion/card-glow-effect.webp)。
- 清晰度边界：1440×2560 视频在播放器接近原尺寸呈现后，仅裁出 UI 效果区域；WebP 质量 98，未放大、未锐化、未涂抹。原画中的材质模糊和光晕属于效果；静态图只核对可见状态，连续运动在项目中验证。

![卡片外部光晕：原尺寸独立参考](../assets/details/motion/card-glow-effect.webp)
<!-- /ui-atlas:details -->

<a id="scroll-linked"></a>
## 滚动进度绑定 / Scroll-linked Animation

- 标识：`motion/scroll-linked`；类型：组件／效果。
- 效果要点：把滚动进度映射到产品拆解等画面状态，回滚时沿同一进度恢复。
- 实现提示词：把当前展示区的滚动进度映射到产品拆解的位置与透明度，允许前后滚动，保留正常页面滚动和内容顺序。
- 核对要点：明确起止区间；布局变化时重新测量；不要改成进入视口后独立播放一次。
- 媒体取舍：仅保留一张无讲解文字的效果参考；触发、时序、运动路径与减弱动态需在项目中验证。

- **实现步骤**　测叙事容器起止，夹紧为0–1进度并映射图层状态，滚动回退复用同一函数；窗口尺寸变化后重测。
- **验收**　上／下滚及到达中段时同一位置得到同一帧，减弱动态有可读静态状态。

<!-- ui-atlas:details motion/scroll-linked -->
- 原尺寸图片：[01 · 1375×1340](../assets/details/motion/scroll-linked-effect.webp)。
- 清晰度边界：1440×2560 视频在播放器接近原尺寸呈现后，仅裁出 UI 效果区域；WebP 质量 98，未放大、未锐化、未涂抹。原画中的材质模糊和光晕属于效果；静态图只核对可见状态，连续运动在项目中验证。

![滚动进度绑定：原尺寸独立参考](../assets/details/motion/scroll-linked-effect.webp)
<!-- /ui-atlas:details -->

<a id="particle-morph"></a>
## 粒子聚合变形 / Particle Morph

- 标识：`motion/particle-morph`；类型：组件／效果。
- 效果要点：粒子分散并聚合成可辨认的形状，形态变化承载首屏视觉叙事。
- 实现提示词：为指定首屏实现粒子从分散到目标形状的聚合与形态切换；保留前景可读文字和主操作，按设备能力控制粒子数量。
- 核对要点：实现时可在点集之间插值并保持稳定对应关系；图片只显示聚合外观，不证明粒子数量或连续形变算法。
- 媒体取舍：仅保留一张无讲解文字的效果参考；触发、时序、运动路径与减弱动态需在项目中验证。

- **实现步骤**　对两目标形状采样并建立稳定点对应，插值位置与尺度，保持颜色／帧预算；实际标题与操作使用独立语义层。
- **验收**　两端形状清楚、中间不因每帧重新配对而闪跳，无GPU时有静态替位。

<!-- ui-atlas:details motion/particle-morph -->
- 原尺寸图片：[01 · 1375×1340](../assets/details/motion/particle-morph-effect.webp)。
- 清晰度边界：1440×2560 视频在播放器接近原尺寸呈现后，仅裁出 UI 效果区域；WebP 质量 98，未放大、未锐化、未涂抹。原画中的材质模糊和光晕属于效果；静态图只核对可见状态，连续运动在项目中验证。

![粒子聚合变形：原尺寸独立参考](../assets/details/motion/particle-morph-effect.webp)
<!-- /ui-atlas:details -->

<a id="mask-reveal"></a>
## 遮罩揭开 / Mask Reveal

- 标识：`motion/mask-reveal`；类型：组件／效果。
- 效果要点：用逐步扩大的遮罩窗口显露完整图像，完成态回到无裁切的内容。
- 实现提示词：为指定图片设计从局部窗口逐步揭开的 Mask Reveal；明确点击或滚动触发，文字保持真实 DOM，完成后图片全幅可见。
- 核对要点：图为揭开完成后的画面；遮罩形状与中间路径需实现验证。减弱动态时直接显示，避免长期裁切必要内容。
- 媒体取舍：仅保留一张无讲解文字的效果参考；触发、时序、运动路径与减弱动态需在项目中验证。

- **实现步骤**　给媒体保留最终宽高，用clip或遮罩按方向扩展，先让底图准备好，完成后释放遮罩并保留元素本身。
- **验收**　首帧无空白，终帧无裁切线；取消、反向和减弱动态不隐藏关键操作。

<!-- ui-atlas:details motion/mask-reveal -->
- 原尺寸图片：[01 · 1375×1340](../assets/details/motion/mask-reveal-effect.webp)。
- 清晰度边界：1440×2560 视频在播放器接近原尺寸呈现后，仅裁出 UI 效果区域；WebP 质量 98，未放大、未锐化、未涂抹。原画中的材质模糊和光晕属于效果；静态图只核对可见状态，连续运动在项目中验证。

![遮罩揭开：原尺寸独立参考](../assets/details/motion/mask-reveal-effect.webp)
<!-- /ui-atlas:details -->

<a id="stacking-cards"></a>
## 滚动卡片堆叠 / Stacking Cards

- 标识：`motion/stacking-cards`；类型：组件／效果。
- 效果要点：卡片随滚动逐层覆盖，保留后方露出的卡片边缘与阅读顺序。
- 实现提示词：让步骤卡片随滚动逐张覆盖前一张，旧卡缩小变暗，保留顶部层次、清晰文字与退出堆叠区后的正常滚动。参数与实现读取 [019 完整配方](recipes/scroll-card-interactions.md)。
- 核对要点：根据卡片高度设置粘性区间；窄屏内容不得被固定高度截断；键盘与阅读顺序保持一致。
- 媒体取舍：仅保留一张无讲解文字的效果参考；触发、时序、运动路径与减弱动态需在项目中验证。

- **实现步骤**　各卡保留文档流和标题，桌面用sticky和逐层小偏移显示后卡边，滚动区边界由真实内容决定；短屏回普通列表。
- **验收**　最后一卡能完整滚出，层叠不盖住可聚焦操作，回滚与移动端顺序一致。

<!-- ui-atlas:details motion/stacking-cards -->
- 原尺寸图片：[01 · 1885×1270](../assets/details/motion/scroll-cards-stack.webp)。
- 清晰度边界：从 2160×2880 视频直接解码，按原像素裁切，WebP 质量 98，不放大、不锐化、不涂抹、不跨帧修补；去掉窗框、讲解面板、署名光标和进度标注。图片只覆盖五种模式的局部状态，原画颗粒、像素画和虚焦属于内容风格；连续行为与适配按 019 配方在项目中验证。

![滚动卡片堆叠：原尺寸独立参考](../assets/details/motion/scroll-cards-stack.webp)
<!-- /ui-atlas:details -->

<a id="horizontal-scroll"></a>
## 横向滚动展陈 / Horizontal Scroll

- 标识：`motion/horizontal-scroll`；类型：组件／效果。
- 效果要点：在有界展示区中随滚动横向浏览展品，并保留进度与上下文。
- 实现提示词：将选定展陈区实现为横向浏览：明确滚动进度到横向位移的映射、起止位置和离开区间；触摸与键盘仍能到达全部展品。按 [019 完整配方](recipes/scroll-card-interactions.md) 测量真实溢出，手机默认用原生横向行。
- 核对要点：不全站劫持滚轮；响应式重新测量；提供正常列表回退，避免只实现匀速跑马灯。
- 媒体取舍：仅保留一张无讲解文字的效果参考；触发、时序、运动路径与减弱动态需在项目中验证。

- **实现步骤**　实际内容以横向滚动或有界sticky展廊承载，进度按总宽减视口计算；提供触摸与键盘操作，空间不足可改竖向。
- **验收**　首末项目可达，Tab能看到当前项，调整窗口后进度合理且无整页横溢。

<!-- ui-atlas:details motion/horizontal-scroll -->
- 原尺寸图片：[01 · 1260×1390](../assets/details/motion/scroll-cards-gallery.webp)。
- 清晰度边界：从 2160×2880 视频直接解码，按原像素裁切，WebP 质量 98，不放大、不锐化、不涂抹、不跨帧修补；去掉窗框、讲解面板、署名光标和进度标注。图片只覆盖五种模式的局部状态，原画颗粒、像素画和虚焦属于内容风格；连续行为与适配按 019 配方在项目中验证。

![横向滚动展陈：原尺寸独立参考](../assets/details/motion/scroll-cards-gallery.webp)
<!-- /ui-atlas:details -->

<a id="layout-animation"></a>
## 排序筛选布局动画 / Layout Animation

- 标识：`motion/layout-animation`；类型：组件／效果。
- 效果要点：同一组元素排序或筛选后，保留身份并平滑移动到新位置。
- 实现提示词：给已有排序与筛选结果添加布局动画，稳定元素 key，复用当前动画库的布局测量或 FLIP；业务状态立即生效，连续操作从当前视觉位置继续。
- 核对要点：图仅保留完成后的网格局部；初态、重排与移除过程需实际验证。控制 DOM 测量批次，不为每一帧动画 width 或 top。
- 媒体取舍：仅保留一张无讲解文字的效果参考；该图展示局部细节。触发、时序、运动路径与减弱动态需在项目中验证。

- **实现步骤**　按稳定ID记录重排前后几何，变更真实数据后按差量反向变换再归零；新增／删除单独处理位移和焦点。
- **验收**　过滤、连续重排、中途反转和减弱动态不掉项、不复用错状态，终态等于真实排序。

<!-- ui-atlas:details motion/layout-animation -->
- 原尺寸图片：[01 · 1095×1060](../assets/details/motion/layout-animation-effect.webp)。
- 清晰度边界：1440×2560 视频在播放器接近原尺寸呈现后，仅裁出 UI 效果区域；WebP 质量 98，未放大、未锐化、未涂抹。原画中的材质模糊和光晕属于效果；静态图只核对可见状态，连续运动在项目中验证。

![排序筛选布局动画：原尺寸独立参考](../assets/details/motion/layout-animation-effect.webp)
<!-- /ui-atlas:details -->

<a id="shockwave-halo"></a>
## 有物理质感的冲击波（含扭曲与通道分离） / Shockwave Halo

- 标识：`motion/shockwave-halo`；类型：组件／效果。
- 效果要点：一次触发后，整道透镜光环扫过限定内容区，叠加微弱 RGB 通道分离、四道柔和色环、内容边缘折射与边线反光；结束恢复原画面。
- 实现提示词：在现有项目内按 [完整冲击波配方](recipes/shockwave-halo.md) 实现，沿用已确定的触发、原点、作用区和主题；页面可读为纹理时启用真实扭曲与通道分离，无可靠快照时回退透明彩环，保留输入与焦点交互。
- 核对要点：光环作为整体透镜，不拆成多道水波；红／蓝相对绿通道位移为 1.08／0.92 倍，正文全程可读。裁切到内容区，工具栏和窗框稳定，结束无持续帧循环，减弱动态时只保留低强度原地淡入淡出。
- 媒体取舍：只保留深、浅主题各一张 Aurora 效果局部，展示两种不同的混色方式；其余三组配色用完整参数说明，扩散节奏、连续中断和边缘采样在项目中验证。

<!-- ui-atlas:details motion/shockwave-halo -->
- 原尺寸图片：[01 · 2016×790](../assets/details/motion/shockwave-halo-dark.webp) · [02 · 2016×1260](../assets/details/motion/shockwave-halo-light.webp)。
- 多图用途：仅保留深浅主题各一张 Aurora 效果局部，用于比较加光与染色；连续运动、其他配色与边缘采样按完整配方在项目中验证。
- 清晰度边界：直接从 2160×2880 视频解码，按原像素裁出无讲解文字、来源标记与光标的深浅主题 UI 局部，WebP 质量 98，不放大、不锐化、不涂抹；图片不是完整页面或连续演示，只覆盖 Aurora 配色。

![有物理质感的冲击波（含扭曲与通道分离）：原尺寸独立参考](../assets/details/motion/shockwave-halo-dark.webp)
<!-- /ui-atlas:details -->

<a id="card-delete-effects"></a>
## 四种卡片删除效果 / Card Delete Effects

- 标识：`motion/card-delete-effects`；类型：组件／效果。
- 效果要点：燃烧 Burn、柔焰 Plume、碎块 Blocks、撕贴纸 Peel 四种退出方向，连同邻项受光、热浪／反作用及剩余卡片补位。默认产品选一种，保留真实删除行为和列表静止外观。
- 实现提示词：按 [014 完整删除效果配方](recipes/card-delete-effects.md)，在既有删除入口上实现已选效果，复用当前列表与渲染能力；快照和装饰层不拖延提交、不拦截输入，补位使用 transform，保留撤销和失败恢复。
- 核对要点：首帧匹配真实卡片；Burn／Plume 用燃烧场和火焰，Blocks 使用真实纹理切片，Peel 使用能显示前后两层的网格。分别核对邻项反应、指定补位时机、虚拟列表、滚动、并发删除、撤销、减弱动态和资源清理。
- 媒体取舍：四种效果各一张清晰局部，便于选型与辨认材质；不重复保留近似帧。图片只覆盖浅色过程状态，时序、热浪、碰撞、揭离速度与实际删除流程需在项目验证。

<!-- ui-atlas:details motion/card-delete-effects -->
- 原尺寸图片：[01 · 940×1160](../assets/details/motion/card-delete-burn.webp) · [02 · 940×1160](../assets/details/motion/card-delete-plume.webp) · [03 · 940×1160](../assets/details/motion/card-delete-blocks.webp) · [04 · 940×914](../assets/details/motion/card-delete-peel.webp)。
- 多图用途：燃烧、柔焰、碎块和撕贴纸各一张原像素效果局部，不重复保留近似帧；只覆盖浅色过程状态，连续路径、邻项热浪、碰撞和补位按完整配方在项目中验证。
- 清晰度边界：直接从 2160×2880 视频按原像素裁出四种浅色删除效果局部，WebP 质量 98，不放大、不锐化、不涂抹、不跨帧修补；无讲解面板、外框或署名光标。火焰、热浪与碎块遮挡属于过程效果；静态图不能证明完整路径、深色适配、碰撞、撤销或补位。

![四种卡片删除效果：原尺寸独立参考](../assets/details/motion/card-delete-burn.webp)
<!-- /ui-atlas:details -->

<a id="continuous-transitions"></a>
## 用好连续性，让产品更丝滑 / Continuous Transitions

- 标识：`motion/continuous-transitions`；类型：组件／效果。
- 效果要点：同一元素承接下一状态：行到详情、卡片展开、紧凑条到面板、搜索筛选、摘要到图表、控件到菜单、共享导航指示器与布局重排。保留原有内容、操作、路由和静止布局。
- 实现提示词：读取 [015 完整连续性配方](recipes/continuous-transitions.md)，先诊断并按价值／成本给出最多 10 项建议，再实施已选项目；复用现有共享元素／FLIP 能力，保持真实数据、可中断输入、返回路径和减弱动态。
- 核对要点：稳定且唯一的共享身份、真实首尾矩形、文字换行与圆角交接；返回源缺失时正常降级，搜索保留焦点和 IME，手势沿用原取消阈值，临时快照不拦截输入或重复进入读屏。
- 媒体取舍：播放器、详细图表与锚定菜单各保留一个清晰完成态；静态参考不证明连续路径、速度或焦点行为，按完整配方在项目中验证。

<!-- ui-atlas:details motion/continuous-transitions -->
- 原尺寸图片：[01 · 800×1670](../assets/details/motion/continuity-player.webp) · [02 · 860×1200](../assets/details/motion/continuity-chart.webp) · [03 · 1100×1350](../assets/details/motion/continuity-menu.webp)。
- 多图用途：播放器、详细图表与锚定菜单各一张清晰完成态，不堆叠近似帧；用于核对元素层级与最终布局，连续路径、身份映射、手势和深色适配按完整配方在项目中验证。
- 清晰度边界：直接从 2160×2880 视频解码，按原像素裁出三个浅色 UI 局部，WebP 质量 98，不放大、不锐化、不涂抹、不跨帧修补；不含外框、讲解面板或指示圈。图片只覆盖完成状态，不能证明共享元素路径、缓动、输入命中与返回行为。

![用好连续性，让产品更丝滑：原尺寸独立参考](../assets/details/motion/continuity-player.webp)
<!-- /ui-atlas:details -->

<a id="scroll-card-interactions"></a>
## 五种经典的卡片滚动交互 / Scroll-driven Cards

- 标识：`motion/scroll-card-interactions`；类型：组件／效果。
- 效果要点：层叠卡片、卡组飞出、横向展廊、封面轮播和图片展开；由滚动位置直接驱动，停止即停、回滚即逆向，不替换真实内容与操作。
- 实现提示词：读取 [019 完整配方](recipes/scroll-card-interactions.md)，按已选段落、模式、长度和设备策略实现，保留原生滚动、固定页头、安全区与键盘入口。
- 核对要点：卡片和滚动距离随真实布局测量；手机展廊／封面默认原生横向行，短屏与减弱动态回到普通内容。已有明确选择与授权时直接推进。
- 媒体取舍：五种模式各一张原像素 UI 局部，复用于层叠和横向入口，不重复保留同类图；连续路径、吸附、反向恢复和适配需实测。

<!-- ui-atlas:details motion/scroll-card-interactions -->
- 原尺寸图片：[01 · 1885×1270](../assets/details/motion/scroll-cards-stack.webp) · [02 · 725×1060](../assets/details/motion/scroll-cards-deck.webp) · [03 · 1260×1390](../assets/details/motion/scroll-cards-gallery.webp) · [04 · 1960×885](../assets/details/motion/scroll-cards-cover.webp) · [05 · 1980×1290](../assets/details/motion/scroll-cards-expand.webp)。
- 多图用途：五种不同模式各一张清晰 UI 局部，不保留近似帧；层叠与横向条目复用同一素材。静态图用于识别布局、卡边、透视和遮挡，不证明连续滚动、抛出路径、吸附距离或移动端降级。
- 清晰度边界：从 2160×2880 视频直接解码，按原像素裁切，WebP 质量 98，不放大、不锐化、不涂抹、不跨帧修补；去掉窗框、讲解面板、署名光标和进度标注。图片只覆盖五种模式的局部状态，原画颗粒、像素画和虚焦属于内容风格；连续行为与适配按 019 配方在项目中验证。

![五种经典的卡片滚动交互：原尺寸独立参考](../assets/details/motion/scroll-cards-stack.webp)
<!-- /ui-atlas:details -->

<a id="elastic-entrances"></a>
## 让元素的入场更精致 / Refined UI Entrances / Elastic Entrances

- 标识：`motion/elastic-entrances`；类型：文字实现规则。
- 效果要点：027：按体积、触发来源、轴向形变、透明度与内容错峰选择十类入场；大面板不回弹，快速反向从当前帧接管，后台专用动效优先。
- 实现关注：先修实际共享组件，数值按当前设计系统适配；已有后台尺寸、浅深主题、触摸、键盘与安全流程优先，不为本期重做架构或引入新依赖。
- 验证重点：核对真实输入与中间状态、窄容器、取消恢复、主题与辅助模式；记录手机和电脑、真机和模拟结果，不以文字文档代替运行证据。
- 指令例句：读取027配方，诊断真实组件和共享影响，按已选范围实现，并记录实际验收与未验证项。
- [027完整配方与实现提示词](recipes/elastic-entrances.md)。
- 媒体取舍：文字规则，不新增图片或GIF；在目标项目实测行为与边界。

<a id="number-transitions"></a>
## 六种数字变化动效 / Number Transitions / Odometer / Count up / Slide / Pop / Blur morph / Flip

- 标识：`motion/number-transitions`；类型：文字实现规则。
- 效果要点：035：按变化来源、方向、频率与格式选择六种数字动效或静态；完整参数、逐位映射、格式化、最新值接管、稳定布局、减少动态与可访问最终值。
- 实现提示词：读取 references/recipes/number-transitions.md，盘点真实变化数字并按已选范围实施适合的动效；保留原格式与精度，处理跨位、符号、单位、compact格式、动画中更新和隐藏标签页，按实际数据验收，不全站套从0递增。
- 验证重点：保持现有业务与专用设计系统，逐项核对中间帧、快速反向、窄屏、浅深主题、键盘与减少动态；记录真实项目的验收和未验证范围。
- [035完整配方与提示词](recipes/number-transitions.md)。
- 媒体取舍：文字配方，不新增图片或GIF，不修改已有参考素材。
