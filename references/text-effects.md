# 文字特效

按用户的目标、既有设计系统和实际触发方式选择。示例中的品牌与业务文案只用于说明；参数作为实现起点，连续行为需在项目中验证。

## 目录

- [故障风文字](#glitch)
- [3D 立体字](#three-dimensional)
- [文字镂空](#text-mask)
- [描边书写文字](#stroke-draw)
- [渐变流光字](#gradient-text)
- [文字模糊渐显](#blur-reveal)
- [逐字飞入](#split-text)
- [关键词轮播](#rotating-text)
- [环形文字](#circular-text)
- [荧光笔划线](#highlight)
- [波浪字](#wavy-text)
- [文字淡入](#fade-in)
- [AI流式文字的五种出现效果](#streaming-text)

<a id="glitch"></a>
## 故障风文字 / Glitch

- 标识：`text-effects/glitch`；类型：组件／效果。
- 适用场景：赛博、游戏、创意宣传的短标题。
- 画面要点：标题短暂出现色道错位和水平切片，随后恢复可读。
- 实现提示词：为短标题添加 Glitch：偶发的色道偏移与小幅水平切片后立即恢复，正文保持稳定，减弱动态时显示完整标题。
- 核对要点：不能持续高频闪烁或影响阅读；不同文字长度下都能完整显示。

- **实现步骤**　用真实文本与独立装饰副本，在短时窗口执行小幅通道偏移和水平切片，结束复位为干净正文，不反复整屏闪动。
- **验收**　首末帧完整可读，短时效果不改变排版，减弱动态无闪动。

<!-- ui-atlas:details text-effects/glitch -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/text-effects/glitch-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![故障风文字：原尺寸独立参考](../assets/details/text-effects/glitch-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="three-dimensional"></a>
## 3D 立体字 / 3D Text

- 标识：`text-effects/three-dimensional`；类型：组件／效果。
- 适用场景：活动、商品与趣味品牌的视觉标题。
- 画面要点：厚度层、侧面阴影与轻微倾斜让标题具有立体感。
- 实现提示词：为短标题实现 3D Text，用一致方向的厚度层和阴影建立纵深，正面文字保留清晰边缘；不要挤压标题行高。
- 核对要点：检查窄屏、换行、长字串和背景对比；装饰厚度不裁切正文。

- **实现步骤**　在真实标题下做少量统一方向的厚度副层与软影，正面保持最高对比；偏斜作用于装饰包装层。
- **验收**　换行和浅深主题仍能读标题，厚度和光源方向一致，不叠词朗读。

<!-- ui-atlas:details text-effects/three-dimensional -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/text-effects/three-dimensional-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![3D 立体字：原尺寸独立参考](../assets/details/text-effects/three-dimensional-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="text-mask"></a>
## 文字镂空 / Text Mask

- 标识：`text-effects/text-mask`；类型：组件／效果。
- 适用场景：字形足够粗、图片可识别的品牌标题。
- 画面要点：图片或渐变只在粗体字形范围内出现，让文字承担图像遮罩。
- 实现提示词：将指定图片或渐变裁切到粗体标题字形中，实现 Text Mask；选用足够粗的字体，并提供可读的纯色后备。
- 核对要点：细笔画会损失画面；检查背景加载失败、选中文字及减弱动态时的可读性。

- **实现步骤**　先设可读实色，再用文字填充裁切有意义的背景纹理；给文字所占区域选择可辨明暗，图片失败回真实实色。
- **验收**　慢资源与强制颜色下仍有完整文字，背景只出现在字形内。

<!-- ui-atlas:details text-effects/text-mask -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/text-effects/text-mask-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![文字镂空：原尺寸独立参考](../assets/details/text-effects/text-mask-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="stroke-draw"></a>
## 描边书写文字 / Stroke Draw

- 标识：`text-effects/stroke-draw`；类型：组件／效果。
- 适用场景：手写、咖啡、文创与慢节奏的标题演示。
- 画面要点：字形轮廓按路径逐步绘出，之后可填充文字正面。
- 实现提示词：用匹配字形的 SVG 路径实现 Stroke Draw，先绘制轮廓再填充；时序以完整字形为单位，最终留下可读文字。
- 核对要点：真实路径需匹配字体；不能把整段透明度变化称为书写，辅助技术只读取一次文本。

- **实现步骤**　若字形已有可用路径，按路径长度逐段推进描边；普通标题保留语义原文，终态填实轮廓并保留排版尺寸。
- **验收**　路径方向、首尾、完整词义与文字一致，减弱动态可立即阅读。

<!-- ui-atlas:details text-effects/stroke-draw -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/text-effects/stroke-draw-hd-01.webp) · [02 · 1440×1610](../assets/details/text-effects/stroke-draw-hd-02.webp)。
- 多图用途：保留轮廓绘制与填充完成两个必要状态。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![描边书写文字：原尺寸独立参考](../assets/details/text-effects/stroke-draw-hd-02.webp)
<!-- /ui-atlas:details -->

<a id="gradient-text"></a>
## 渐变流光字 / Gradient Text

- 标识：`text-effects/gradient-text`；类型：组件／效果。
- 适用场景：产品首屏与需要局部强调的短标题。
- 画面要点：渐变颜色沿标题缓慢流动，字形和位置保持稳定。
- 实现提示词：将渐变裁切进标题，用缓慢的背景位置变化产生 Gradient Text，保持字形、字重和行高稳定，降低动态时静止。
- 核对要点：每个渐变位置的文字对比都可读；不向正文或整页扩散。

- **实现步骤**　在字形内定义从项目色板派生的渐变，默认静态，明确需要时缓移背景位置；限制低对比色区和持续帧率。
- **验收**　移动极值时整行可读、字形不移，减弱动态停留在可读配色。

<!-- ui-atlas:details text-effects/gradient-text -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/text-effects/gradient-text-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![渐变流光字：原尺寸独立参考](../assets/details/text-effects/gradient-text-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="blur-reveal"></a>
## 文字模糊渐显 / Blur Reveal

- 标识：`text-effects/blur-reveal`；类型：组件／效果。
- 适用场景：一次性首屏或区块标题入场。
- 画面要点：标题从低透明度与轻度模糊过渡到清晰静止，最终完整显示。
- 实现提示词：为标题实现一次 Blur Reveal：从低透明度和轻微模糊过渡到清晰文字，结束后移除滤镜；正文保持正常阅读。
- 核对要点：模糊属于有意的入场状态；不能把图片低清误当效果，减弱动态直接显示最终清晰文字。
- 关联条目：`loading-errors/blur-up`。

- **实现步骤**　标题保持最终尺寸和DOM，入场只改变低幅blur与opacity，终态恢复清晰；设置失败或减弱动态直接呈现。
- **验收**　无模糊残留或尺寸跳变，深色与低性能情况下文本及时可读。

<!-- ui-atlas:details text-effects/blur-reveal -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/text-effects/blur-reveal-hd-01.webp) · [02 · 1440×1610](../assets/details/text-effects/blur-reveal-hd-02.webp)。
- 多图用途：保留模糊入场过程与最终清晰态；前者为刻意效果，并非低清素材。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![文字模糊渐显：原尺寸独立参考](../assets/details/text-effects/blur-reveal-hd-02.webp)
<!-- /ui-atlas:details -->

<a id="split-text"></a>
## 逐字飞入 / Split Text

- 标识：`text-effects/split-text`；类型：组件／效果。
- 适用场景：新品发布或强调语句节奏的短标题。
- 画面要点：句子拆成字或词，按短暂错峰从下方进入，组成完整标题。
- 实现提示词：将标题按合适的字／词分组，按短暂错峰从下方淡入归位，实现 Split Text；保留原始阅读顺序，完成后稳定。
- 核对要点：中文、标点、空格和换行保持正确；屏幕阅读器不逐个读装饰副本，减弱动态直接呈现全文。
- 关联条目：`motion/stagger`。

- **实现步骤**　按语言和字素分段，容器保持正常换行，视觉段从短位移归位，整句保留可访问文本并限制总体延迟。
- **验收**　中英文和emoji完整，缩放不变成逐字换行，朗读不重复。

<!-- ui-atlas:details text-effects/split-text -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/text-effects/split-text-hd-01.webp) · [02 · 1440×1610](../assets/details/text-effects/split-text-hd-02.webp)。
- 多图用途：保留逐字飞入中与归位后的两个必要状态。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![逐字飞入：原尺寸独立参考](../assets/details/text-effects/split-text-hd-02.webp)
<!-- /ui-atlas:details -->

<a id="rotating-text"></a>
## 关键词轮播 / Rotating Text

- 标识：`text-effects/rotating-text`；类型：组件／效果。
- 适用场景：固定句式中的少量服务或能力关键词。
- 画面要点：固定句式中只轮换一个关键词，周围文字保持不动。
- 实现提示词：固定标题句式，仅在预留的关键词容器内轮换词语，使用清楚的淡入或竖向切换；按最长词预留空间以免布局跳动。
- 核对要点：轮换间隔允许读完；关键词含义不丢失，不依赖持续朗读的 live region，减弱动态展示完整静态表述。

- **实现步骤**　只在关键词槽中替换文本，按当前断点预留足够宽度，视觉副本在完成时清理，句子和核心含义始终可读。
- **验收**　最长／最短词和多行情况下前后词不跳动，暂停状态仍有完整句义。

<!-- ui-atlas:details text-effects/rotating-text -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/text-effects/rotating-text-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![关键词轮播：原尺寸独立参考](../assets/details/text-effects/rotating-text-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="circular-text"></a>
## 环形文字 / Circular Text

- 标识：`text-effects/circular-text`；类型：组件／效果。
- 适用场景：品牌装饰、徽章与辅助滚动提示。
- 画面要点：文字沿圆周排列，可围绕中心图标缓慢旋转。
- 实现提示词：将短文本排布在圆形 SVG textPath 上，中心图标保持独立；需要运动时仅让环形文字缓慢匀速旋转。
- 核对要点：核对首尾间隔、字距和圆周方向；中心图标可单独操作，必要说明不能只放在旋转文字里。

- **实现步骤**　以实际圆周表达路径，按字宽或textPath布置并保持可辨间隔；完整文案单独可访问，转动只作用于装饰层。
- **验收**　首尾留合理间隔，窄屏不碰中心图标，静止时方向不妨碍辨认。

<!-- ui-atlas:details text-effects/circular-text -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/text-effects/circular-text-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![环形文字：原尺寸独立参考](../assets/details/text-effects/circular-text-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="highlight"></a>
## 荧光笔划线 / Highlight

- 标识：`text-effects/highlight`；类型：组件／效果。
- 适用场景：文章、说明与重点语句。
- 画面要点：柔和色带位于重点字词后方，模拟划过的荧光笔标记。
- 实现提示词：在重点词后增加低透明度 Highlight 色带，横向展开后停留，字形在前景；一段只强调少数关键词。
- 核对要点：多行断行时高亮逐行正确，不遮挡字脚；高亮色在当前主题中仍保持可读。

- **实现步骤**　色带放在字形下面，按行裁切而非用一个跨整段的绝对矩形；动画仅从左向右揭示色面。
- **验收**　长句换行、高倍缩放和深色下不盖笔画，终态强调范围精确。

<!-- ui-atlas:details text-effects/highlight -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/text-effects/highlight-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![荧光笔划线：原尺寸独立参考](../assets/details/text-effects/highlight-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="wavy-text"></a>
## 波浪字 / Wavy Text

- 标识：`text-effects/wavy-text`；类型：组件／效果。
- 适用场景：儿童、游戏与轻松活动的短标题。
- 画面要点：各字以小幅上下位移形成连续波浪，适合短标题。
- 实现提示词：为短标题的字形施加按索引错开的轻微纵向波动，形成 Wavy Text；保留稳定的总体占位，正文不参与运动。
- 核对要点：不裁切上下边缘；控制幅度与节奏，减弱动态静止，文字顺序和可访问名称不变。

- **实现步骤**　装饰文字按顺序施加小幅相位错开的垂直位移，保留正常基线布局与真实文本，短标题限定振幅。
- **验收**　波峰波谷不撞邻行且停止后复原，减弱动态保留静态标题。

<!-- ui-atlas:details text-effects/wavy-text -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/text-effects/wavy-text-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![波浪字：原尺寸独立参考](../assets/details/text-effects/wavy-text-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="fade-in"></a>
## 文字淡入 / Fade In

- 标识：`text-effects/fade-in`；类型：组件／效果。
- 适用场景：需要克制入场的通用文字区块。
- 画面要点：文字从透明到完整显示，不改变位置、字形和清晰度。
- 实现提示词：让标题在指定入场触发后仅从透明过渡到可读状态，最终保持 opacity 1；不额外增加位移、模糊或逐字延迟。
- 核对要点：检查隐藏前后仍保留合理布局；不要与 Blur Reveal、Split Text 或滚动触发机制混淆。
- 关联条目：`motion/scroll-reveal`。

- **实现步骤**　保留文本最终容器尺寸，只按所选触发将opacity过渡到1，不移动或模糊文字；有脚本失败回退可见。
- **验收**　初始、触发、结束和减弱动态下排版位置与清晰度不变。

<!-- ui-atlas:details text-effects/fade-in -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/text-effects/fade-in-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![文字淡入：原尺寸独立参考](../assets/details/text-effects/fade-in-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="streaming-text"></a>
## AI流式文字的五种出现效果 / AI Streaming Text Reveal

- 标识：`text-effects/streaming-text`；类型：文字实现规则。
- 效果要点：030：先缓冲真实流并按字素、词或短语释放，再选Soft edge、Decode、Pixel trail、Blur in或Rise；保留原文、Markdown、停止语义及阅读位置。
- 实现关注：先修实际共享组件，数值按当前设计系统适配；已有后台尺寸、浅深主题、触摸、键盘与安全流程优先，不为本期重做架构或引入新依赖。
- 验证重点：核对真实输入与中间状态、窄容器、取消恢复、主题与辅助模式；记录手机和电脑、真机和模拟结果，不以文字文档代替运行证据。
- 指令例句：读取030配方，诊断真实组件和共享影响，按已选范围实现，并记录实际验收与未验证项。
- [030完整配方与实现提示词](recipes/streaming-text.md)。
- 媒体取舍：文字规则，不新增图片或GIF；在目标项目实测行为与边界。
