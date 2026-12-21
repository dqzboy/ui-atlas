# 卡片与表格

静态图用于查看构图与可见状态，连续运动和短暂状态需在实际项目验证。按当前项目需求实现目标组件的交互与动效。

卡片结构、等高按钮和展开交互见 [卡片质感指南](card-craft.md)，复用本分类已有翻转参考。

## 目录

- [轮播](#carousel)
- [瀑布流](#masonry)
- [翻转卡片](#flip-card)
- [统计卡片](#stat-card)
- [时间线](#timeline)
- [头像组](#avatar-group)
- [徽标](#badge)
- [标签](#tag)
- [折叠面板](#accordion)
- [固定表头](#fixed-header)
- [排序和筛选](#sort-filter)
- [行内操作](#row-actions)
- [斑马纹](#zebra-stripes)
- [卡片和列表](#card-list)
- [像书一样翻开的卡片](#book-open-card)
- [3D 镭射卡片与六种材质](#holographic-card)
- [景深环形卡片与流体渐变](#depth-card-ring)
- [分层波光卡片](#layered-card-light)

<a id="carousel"></a>
## 轮播 / Carousel

- 标识：`cards-tables/carousel`；类型：组件／效果。
- 效果要点：多张图或卡片左右切换；自动切换不宜过快，悬停暂停，保留左右箭头和指示圆点供手动切换。
- 指令例句：轮播支持手动箭头和圆点，自动播放克制，悬停暂停。若需求是随页面滚动推进的 3D 封面，改读 [019 Cover flow 配方](recipes/scroll-card-interactions.md)，保留触发差异。需要可拖拽的环内／环外卡片环时，读取 [021 配方](recipes/depth-card-ring.md)。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　以单个当前索引驱动内容、左右键和指示点，保留卡片比例，支持手动切换；如已有自动播放，提供暂停且悬停／聚焦暂停。
- **验收**　首尾、手势取消、焦点顺序、切换后标签和进度同步，减弱动态无需滑行。

<!-- ui-atlas:details cards-tables/carousel -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/cards-tables/carousel-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![轮播：原尺寸独立参考](../assets/details/cards-tables/carousel-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="masonry"></a>
## 瀑布流 / Masonry

- 标识：`cards-tables/masonry`；类型：组件／效果。
- 效果要点：卡片等宽而高度不同，按列紧凑排列；适合尺寸不一的大量图片，减少空白。
- 指令例句：图片集合使用等宽、不等高的 Masonry 瀑布流。
- 媒体取舍：重点是等宽不等高的紧凑排布，不把讲解中的逐张出现当作布局要求。

- **实现步骤**　统一列宽与gap，按容器调整列数，图片用已知比例预留高度；按原数据顺序渲染，选用不会破坏阅读／键盘顺序的布局。
- **验收**　慢图加载不乱跳，窄屏阅读顺序正确，末列与容器齐边。

<!-- ui-atlas:details cards-tables/masonry -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/cards-tables/masonry-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![瀑布流：原尺寸独立参考](../assets/details/cards-tables/masonry-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="flip-card"></a>
## 翻转卡片 / Flip Card

- 标识：`cards-tables/flip-card`；类型：组件／效果。
- 效果要点：鼠标进入时卡片像翻牌一样转到背面，展示更多说明；适合正面图片、背面权益说明。
- 指令例句：会员卡正面展示图片，交互后翻到背面展示权益说明。需要六种镭射表面、画作视差和厚度时，读 [018 配方](recipes/holographic-card.md)；保留当前悬停或点击触发语义。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　外壳负责透视和尺寸，内层旋转，正背面用各自方向和backface隐藏；可交互内容只在可见面可聚焦，触屏／键盘有明确翻面入口。
- **验收**　同一卡往返翻转、触屏滚动、焦点进入和长正文时无镜像文字、挡点击或高度跳动。

<!-- ui-atlas:details cards-tables/flip-card -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/cards-tables/flip-card-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![翻转卡片：原尺寸独立参考](../assets/details/cards-tables/flip-card-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="stat-card"></a>
## 统计卡片 / Stat Card

- 标识：`cards-tables/stat-card`；类型：组件／效果。
- 效果要点：一张卡片突出一个大数字，并用趋势箭头表现涨跌；常用于后台首页订单和销售指标。
- 指令例句：每张统计卡突出一个核心数字，附清楚的趋势和比较口径。
- 媒体取舍：数字、趋势和比较口径的层级可由图片表达，计数动效另见 count-up。

- **实现步骤**　按标签、带单位主值、变化及比较周期排版；数值用稳定数字，经过真实基期才显示趋势，未知数据用明确占位。
- **验收**　正负零、超长数字、缺基期、刷新和浅深主题下数值与趋势语义一致。

<!-- ui-atlas:details cards-tables/stat-card -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/cards-tables/stat-card-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![统计卡片：原尺寸独立参考](../assets/details/cards-tables/stat-card-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="timeline"></a>
## 时间线 / Timeline

- 标识：`cards-tables/timeline`；类型：组件／效果。
- 效果要点：竖线与圆点按时间串联事件；用于物流、订单记录和公司历程。
- 指令例句：物流记录按时间线排列，圆点对应事件。
- 媒体取舍：事件、竖线与节点的结构可由图片表达，不要求依次绘制。

- **实现步骤**　按真实时间排序，以点标示事件、细线串接并在首尾截断，时间、标题、详情对齐；状态同时用文字或图标。
- **验收**　跨日期、长文字、同时间事件与单条记录无错序、孤线或被截断。

<!-- ui-atlas:details cards-tables/timeline -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/cards-tables/timeline-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![时间线：原尺寸独立参考](../assets/details/cards-tables/timeline-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="avatar-group"></a>
## 头像组 / Avatar Group

- 标识：`cards-tables/avatar-group`；类型：组件／效果。
- 效果要点：多个圆形头像重叠，末尾用 +N 表示未展示人数；用于参与者和协作者。
- 指令例句：参与者用重叠头像组显示，超出部分显示 +N。
- 媒体取舍：重叠、间距与超出数量可由图片表达。

- **实现步骤**　按优先顺序渲染有限头像，固定宽高和边缘分隔、轻微负间距；其余由真实总数计算+N，需要查看时提供可键盘访问的名单。
- **验收**　人数0／1／超限、破图回退和窄屏下顺序与剩余计数准确。

<!-- ui-atlas:details cards-tables/avatar-group -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/cards-tables/avatar-group-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![头像组：原尺寸独立参考](../assets/details/cards-tables/avatar-group-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="badge"></a>
## 徽标 / Badge

- 标识：`cards-tables/badge`；类型：组件／效果。
- 效果要点：图标角落显示小红点或计数；较大数量显示 99+，避免数字撑大组件。
- 指令例句：未读消息使用小徽标，超过上限显示 99+。
- 媒体取舍：红点、数量与上限样式可由状态图片表达。

- **实现步骤**　把状态点或计数锚定图标角落，用固定最小尺寸与横向内距，显示值可封顶99+，无障碍描述保留真实含义。
- **验收**　0、1、两位、大值和更新时不挤开图标，不遮焦点或邻按钮。

<!-- ui-atlas:details cards-tables/badge -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/cards-tables/badge-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![徽标：原尺寸独立参考](../assets/details/cards-tables/badge-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="tag"></a>
## 标签 / Tag

- 标识：`cards-tables/tag`；类型：组件／效果。
- 效果要点：小圆角色块表达已付款、待发货等状态；建议控制颜色种类，避免过于杂乱。
- 指令例句：订单状态用统一含义的标签表达，颜色克制且带文字。
- 媒体取舍：状态文字、颜色与密度可由图片表达。

- **实现步骤**　从真实状态枚举映射文案与少量色板，固定横向填充和圆角；如果可移除，单独提供有名称的操作。
- **验收**　失败／等待／完成和未知状态均能凭文字识别，长标签不溢出，同类标签基线一致。

<!-- ui-atlas:details cards-tables/tag -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/cards-tables/tag-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![标签：原尺寸独立参考](../assets/details/cards-tables/tag-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="accordion"></a>
## 折叠面板 / Accordion

- 标识：`cards-tables/accordion`；类型：组件／效果。
- 效果要点：点击标题展开内容，再点收起；适合 FAQ、设置和手机上的较长内容。
- 指令例句：常见问题使用 Accordion，点击问题展开或收起答案。
- 媒体取舍：普通折叠与展开的两种结构由状态图表达；连续高度过渡在实际项目中核对。

- **实现步骤**　标题使用可聚焦按钮绑定展开态和面板ID，展开尺寸由真实内容决定，折叠区不可Tab进入；按产品原规则保留单开或多开。
- **验收**　快速开关不中途闪跳，键盘和长内容可操作，更新内容后没有遗留空白。

<!-- ui-atlas:details cards-tables/accordion -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/cards-tables/accordion-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![折叠面板：原尺寸独立参考](../assets/details/cards-tables/accordion-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="fixed-header"></a>
## 固定表头 / Fixed Header

- 标识：`cards-tables/fixed-header`；类型：组件／效果。
- 效果要点：滚动表格时表头保留；列较多时也可固定首列，以便持续辨认含义。
- 指令例句：表格滚动时固定表头，需要横向滚动时固定标识列。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　让表格在单一可控容器滚动，真实表头sticky于容器顶部，固定首列时明确交叉单元格层级及实底。
- **验收**　横纵同时滚动、窄屏、缩放和长表头时列对齐、正文不透出、首尾可达。

<!-- ui-atlas:details cards-tables/fixed-header -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/cards-tables/fixed-header-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![固定表头：原尺寸独立参考](../assets/details/cards-tables/fixed-header-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="sort-filter"></a>
## 排序和筛选 / Sort & Filter

- 标识：`cards-tables/sort-filter`；类型：组件／效果。
- 效果要点：列标题箭头改变排序，小漏斗按条件过滤行；示例只看待发货订单。
- 指令例句：列标题支持排序，并允许按订单状态筛选。
- 媒体取舍：排序箭头、条件与结果列表可由状态图表达，数据正确性仍需项目验证。

- **实现步骤**　排序和筛选共用查询模型，表头显示当前排序方向，筛选展示已用条件；筛选后按产品语义重置页码，异步只接受当前查询。
- **验收**　升降序、清除、无结果和快速切换准确，键盘能操作且表头对齐不变。

<!-- ui-atlas:details cards-tables/sort-filter -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/cards-tables/sort-filter-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![排序和筛选：原尺寸独立参考](../assets/details/cards-tables/sort-filter-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="row-actions"></a>
## 行内操作 / Row Actions

- 标识：`cards-tables/row-actions`；类型：组件／效果。
- 效果要点：悬停某一行时，在行尾出现编辑和删除操作，默认隐藏以减少视觉负担。
- 指令例句：行尾操作在悬停和键盘聚焦时显示，触摸端提供可见操作入口。
- 媒体取舍：默认与显露操作的状态图足够，触摸和键盘入口依照文字规则实现。

- **实现步骤**　行末预留固定操作槽，hover或focus-within露出，触屏常驻更多入口；每项引用对应对象ID，危险动作走已有确认。
- **验收**　跨行移动和Tab不触发整行跳转或错对象，移动端不依赖悬停，按钮出现不挤列。

<!-- ui-atlas:details cards-tables/row-actions -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/cards-tables/row-actions-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![行内操作：原尺寸独立参考](../assets/details/cards-tables/row-actions-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="zebra-stripes"></a>
## 斑马纹 / Zebra Stripes

- 标识：`cards-tables/zebra-stripes`；类型：组件／效果。
- 效果要点：行背景深浅交替，帮助阅读长列表；同时应注意金额等数字右对齐便于比较。
- 指令例句：长表格使用轻微斑马纹，金额列右对齐。
- 媒体取舍：交替行底色和数字对齐是静态阅读细节。

- **实现步骤**　使用相邻两个低对比行色，独立区分hover和选中；同字段列对齐，数字右对齐并用等宽数字，正文继承同一字号。
- **验收**　翻页、排序、展开行和浅深模式下条带对应真实数据行，选中语义清楚。

<!-- ui-atlas:details cards-tables/zebra-stripes -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/cards-tables/zebra-stripes-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![斑马纹：原尺寸独立参考](../assets/details/cards-tables/zebra-stripes-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="card-list"></a>
## 卡片和列表 / Card & List

- 标识：`cards-tables/card-list`；类型：组件／效果。
- 效果要点：基础卡片和列表作为对照；不要求额外的特殊动画。
- 指令例句：按内容结构使用基础卡片或列表，不附加未指定效果。
- 媒体取舍：卡片与列表的结构对照即可，不要求附加动效。

- **实现步骤**　复用统一标题／主信息／动作结构，按内容决定行高、内距与卡间gap；整卡导航用链接，独立动作避开嵌套交互。
- **验收**　短长文案、窄屏、空错态可读，所有操作均有真实去向且互不误触。

<!-- ui-atlas:details cards-tables/card-list -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/cards-tables/card-list-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![卡片和列表：原尺寸独立参考](../assets/details/cards-tables/card-list-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="book-open-card"></a>
## 像书一样翻开的卡片 / Book Opening Card

- 标识：`cards-tables/book-open-card`；类型：组件／效果。
- 效果要点：静止时保持原卡片，hover 或 focus 时封面和内页沿书脊逐层翻开；角度 42° × 0.7ⁿ，延迟 28ms × n，离开倒序合拢。
- 实现关注：Default、Skeuomorphic、Minimal 三种风格；既有卡片优先匹配原 token。封面 + 默认 4 页 + 不动封底，透视约 1100px，绕左轴旋转；各页错开 Z 防止闪烁。所有活动层 pointer-events: none，热区固定在原占位；内页 aria-hidden，不增加焦点。用两对预模糊实心阴影的 opacity 交叉淡化，避免翻开后出现空心阴影边框。
- 验证重点：检查初始占位与原卡片一致、快速移入移出从当前角速度继续、边缘不反复触发、焦点可见、首次触摸仍可激活；减弱动态时只轻抬或完全静止。
- 指令例句：参考 cards-tables/book-open-card，静止时保持原卡片，hover 或 focus 时封面和内页沿书脊逐层翻开；角度 42° × 0.7ⁿ，延迟 28ms × n，离开倒序合拢。
- [完整配方与效果参考](recipes/book-open-card.md) · [效果图](../assets/recipes/book-open-card.jpg)。
- 媒体取舍：保留指针离开后的清晰合拢片段，以观察书页轮廓与收拢过程；不将该片段当作完整展开演示。

- 连续动效：[GIF 片段](../assets/recipes/book-open-card.gif)。

<a id="holographic-card"></a>
## 会倾斜、能翻转的 3D 镭射卡片 / Holographic Card

- 标识：`cards-tables/holographic-card`；类型：组件／效果。
- 效果要点：Prism、Rainbow、Pearl、Sparkle、Chrome、Etched 六种表面，配指针倾斜、随光高光与亮边、画作视差，以及可选微晃、带厚度翻面；适合少量身份与权益卡片。
- 实现提示词：读取 [018 完整镭射卡片配方](recipes/holographic-card.md)，复用已选目标、材质与手感；保持真实内容和操作，背景、翻面与传感器按已选范围启用。
- 核对要点：四角与中心文字清晰，亮边局部显现；快速翻面不中断原操作，触摸滚动、键盘、隐藏面焦点和减弱动态正确。普通倾斜不强制叠加镭射或翻面。
- 媒体取舍：六种不同材质各一张原像素正面，不保留近似重复帧；连续路径、回弹、厚度与可选功能按配方实测。

<!-- ui-atlas:details cards-tables/holographic-card -->
- 原尺寸图片：[01 · 1120×1380](../assets/details/cards-tables/holographic-prism.webp) · [02 · 1120×1380](../assets/details/cards-tables/holographic-rainbow.webp) · [03 · 1120×1380](../assets/details/cards-tables/holographic-pearl.webp) · [04 · 1120×1380](../assets/details/cards-tables/holographic-sparkle.webp) · [05 · 1120×1380](../assets/details/cards-tables/holographic-chrome.webp) · [06 · 1120×1380](../assets/details/cards-tables/holographic-etched.webp)。
- 多图用途：六种不同材质各保留一张清晰正面，不重复近似帧；图片用于辨认材质、文字与亮边，倾斜、回弹、视差、翻面厚度与可选背景按 018 配方在项目中验证。
- 清晰度边界：从 2160×2880 视频直接解码，按原像素裁成 1120×1380，WebP 质量 98；不放大、不锐化、不涂抹、不跨帧修补。六图只覆盖不同材质的正面状态，不证明连续倾斜、回弹、视差、翻面厚度、流体或传感器行为。

![会倾斜、能翻转的 3D 镭射卡片：原尺寸独立参考](../assets/details/cards-tables/holographic-prism.webp)
<!-- /ui-atlas:details -->

<a id="depth-card-ring"></a>
## 景深环形卡片与流体渐变 / Depth Card Ring

- 标识：`cards-tables/depth-card-ring`；类型：组件／效果。
- 效果要点：021：环内近大远小并经过玻璃边缘色散；环外中央清晰、侧面与远侧虚化，切换时渐变卡逐张翻为图片。
- 实现提示词：读取 [021 完整配方与提示词](recipes/depth-card-ring.md)，确认位置、内容、视角与面板范围后，沿用当前渲染栈实现拖拽、惯性吸附与实时调参。
- 核对要点：曲率过零、近眼裁切、环绕、采样无折叠、翻面方向、输入打断与主题正确；手机滚动、键盘、减弱动态和无 GPU 回退可用。
- 媒体取舍：环内与环外各一张原像素局部，连续行为与性能按配方在真实项目验证。

<!-- ui-atlas:details cards-tables/depth-card-ring -->
- 原尺寸图片：[01 · 1900×890](../assets/details/cards-tables/card-ring-inside.webp) · [02 · 1900×700](../assets/details/cards-tables/card-ring-outside.webp)。
- 多图用途：环内与环外各一张原像素局部，不保留近似帧；右端裁切以避开光标。图片用于识别曲率、渐变、中心清晰与景深层次，连续翻面、采样、吸附和性能需实际验证。
- 清晰度边界：从 2160×2880 视频直接解码，原像素裁切，WebP 质量 98，无放大、锐化、涂抹或跨帧修补；环内 1900×890、环外 1900×700，均裁去右端光标与参数说明。渐变柔和与边缘景深为原效果；静态局部不证明完整闭环、连续路径和性能。

![景深环形卡片与流体渐变：原尺寸独立参考](../assets/details/cards-tables/card-ring-inside.webp)
<!-- /ui-atlas:details -->

<a id="layered-card-light"></a>
## 分层波光卡片 / Layered Card Light

- 标识：`cards-tables/layered-card-light`；类型：文字实现规则。
- 效果要点：034：五层卡内波光、有序像素与卡外点阵共享时钟但各有节奏，少量重点卡在指针进入时渐亮，文字和控件保持清楚。
- 实现关注：完整soft-min深度、双色交界、高光、双彗星、白sheen、Bayer8阈值、四种外点公式和六组色盘；统一逻辑坐标、内容guard与真实圆角，DPR预算不超过2，熄灭停绘。
- 验证重点：循环与改速不跳、无对角X或角度接缝，五项Slider实时及Reset正确；浅深主题、控件操作、减少动态、无WebGL与上下文恢复保持可用。目标手机帧率单独实测。
- 指令例句：读取034配方，用已选色盘为1–2张重点卡实施分层波光，保留真实内容和输入；不将普通光晕、Spotlight或彩色阴影当作分层内光。
- [034完整配方与实现提示词](recipes/layered-card-light.md)。后台未明确选用时保持既有风格，不自动点亮所有KPI。
- 媒体取舍：文字配方，包含提供的完整提示词和公式；不新增图片或GIF，以目标项目动态渲染验收。
