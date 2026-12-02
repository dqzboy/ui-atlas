# 清爽蓝白后台：工作台图表与完整概览

用于包含“工作台／运营概览／Dashboard”的后台，配合[逐页规范](admin-pages.md)、[组件规范](admin-components.md)、[设计基线](admin-design.md)及[动效规范](admin-motion.md)。已有[概览高清图](../assets/details/enterprise-workbenches/clean-admin-overview.webp)用于核对卡片、主图表和快捷卡；本文件补齐下方的状态进度环、对象对比和活动模块。截图只覆盖可见区域，不能据此删掉完整工作台的其余模块。

## 工作台的组合与业务映射

用户要求带工作台的后台时，默认按下列顺序组织，不只生成四张统计卡和空白占位。先从真实业务映射“数量、期间变化、互斥状态、完成比例、对象规模、最近事件、快捷动作”；有对应数据就接入相应模块，不把原示例的授权、设备、产品或日志名称强加给新项目。没有相关业务时省略该模块并说明映射原因，不能无声漏掉已经存在的数据视图。接口尚未接入时明确展示未接入／加载／空态，不能冒充已有统计；独立预览可使用明确的演示数据。

| 顺序 | 模块 | 几何与关键细节 |
|---|---|---|
| 1 | 页面头、大KPI | 按组件规范保留四色、每卡背景画与右上跳转入口，不能改成普通摘要 |
| 2 | 覆盖率／完成率细条 | min-height36、圆角11、padding8 16；左蓝色线框图标与说明、加重百分比、中间约180×5真实进度、右侧业务入口与小箭头 |
| 3 | 期间趋势＋生命周期分布 | 桌面1.55fr:1fr、gap18；左趋势图含图例、期间汇总与同步状态，右环图含总量及两侧状态值 |
| 4 | 三个状态进度环＋对象规模对比 | 桌面1.3fr:1fr、gap18；左三个独立比例环，右同类别双系列分组柱图，不能重复放一张生命周期环图 |
| 5 | 四个快捷业务入口 | 四等列、gap12、低白卡、14圆角、padding14 16；同风格扩展默认min-height76，36px浅色图标座、标题／说明、右侧小圆箭头 |
| 6 | 最近活动 | 白色16圆角面板；上方标题及数量，下面左侧淡紫摘要、右侧事件列表；无活动时保留明确空态 |

所有业务面板使用panel、line-soft、16圆角和轻阴影；图表白面或深色panel，绘图区透明。区块间18，手机14。标题14／600、panel header min-height58、padding18 22 10；手机标题13、header min-height56、padding16 16 8。页面自然滚动，不为了塞入一屏缩小全部图表。

## 图表的职责与视觉参数

### 期间趋势：线／面积与真实日期

默认用于最近一段时间的两条事件量趋势。横轴是真实日期、纵轴从0起且单位明确；窗口按产品确定，不能把“近14天”与周／月数据混用。第一系列蓝色4px实线，可有由44%到2%淡出的浅面积；第二系列青色3px虚线、dash5、不填面积。深色首段面积透明度可降到38%。无须绘制全部常驻点；hover显对应日期、两个系列的值和单位，不能靠颜色识别系列。

<a id="clean-admin-chart-tooltips"></a>

### 图表数值提示框：悬停、聚焦与触摸都能读到

按图表的任务选择命中范围。**分组柱图默认逐柱，环图默认逐扇区，折线／面积趋势默认按日期比较。**每种提示都给出日期／分类、命中系列名称、颜色标记、数值和单位；环图补充真实占比。趋势图的同日提示列出当日可见系列，可用细竖向引导线。分组柱图只有用户明确需要整组比较时才用共享分类提示。

<a id="clean-admin-bar-item-tooltip"></a>

#### 分组柱图逐柱命中

- 鼠标进入实际绘制的柱体才激活，用 `categoryId + seriesId` 唯一标记，标题显示分类，下方只有该柱的系列色标、系列名、数值和单位；仅高亮当前柱。两柱数值相同也各自命中，不按数值去重。移到同组另一柱时立即替换内容和锚点，柱间空隙、绘图空白与轴标签不触发整组提示。鼠标从当前柱移到提示框阅读时允许短距离越过间隙，进入另一根真实柱仍以新命中为准。
- ECharts 逐柱图使用 `tooltip.trigger: 'item'`，关闭用来激活整组的轴指示器。Chart.js 逐柱图使用 `mode: 'nearest', intersect: true`，同时检查 `hover` 和 `plugins.tooltip` 的实际设置。自绘SVG用柱元素或实际绘制形状命中，自绘Canvas按当前柱几何检查指针x和y。自定义formatter只读取命中的数据项，避免再按分类遍历全部系列。自定义气泡替换默认气泡时同时关闭库内置绘制，保留一层。
- 键盘按可见分类与系列的稳定顺序逐根浏览；触摸点到某根柱只选择该柱。0值没有可见柱高时由数据表或键盘基线位置读取，缺失值不伪装成0。验收同组等高、异高、跨组矮柱、柱间空白、图例隐藏及触摸／键盘。以“站点”为例，蓝柱只读“全部监控 9 个”，青柱只读“已启用 9 个”。

提示框沿用页面面板主题：白色主题使用panel面、line-soft边、12px圆角和轻阴影；深色使用同一组件token映射到深色panel、line和text。标题日期14px／650，行高26左右；每行是7–8px系列色标、系列名12px和右对齐13px／650数值，单位跟在数值后且不依赖颜色。小三角指向当前真实数据锚点，提示框优先放在点的上方或侧上方；按下方尖端间距合同定位，不能按图表外壳或额外顶留白定位。靠近边缘时翻转或在可见边界内平移，箭头同步回指锚点；不能被panel的padding、圆角或页面边界裁切。提示框独立于图表布局，给当前数据点留出可见空间。只有读数与说明的气泡不接管键盘焦点；可交互的链接或操作按Popover处理。

#### 箭头根部与正文无接缝

小三角与提示框必须是一整块气泡：同一panel底色连续相接，**根部不允许有提示框横向／纵向边框线穿过**，不出现三角形底边、白缝、双描边或独立贴上的小菱形。提示框外框与箭头两条外斜边可保留同色1px细轮廓；禁止的是箭头与正文之间的内部隔线，不是要求去掉整圈外轮廓。

下方示例用同一枚SVG绘制四向箭头：面板色填充等宽跨过1px正文边框并内叠2px，外轮廓只描两条斜边，沿根部不描线。最终placement驱动整枚箭头旋转和换边。**当提示框翻到环图下方，顶边必须出现清楚的朝上尖角，两条斜边连续接回顶边。顶边中间只有缺口、尖角在浅底上消失，即为验收失败。**复用组件库时检查其实际箭头层、边框色、overflow及翻转后的朝向；如果更换为这枚SVG，同时关闭库的原箭头。箭头填充跟随面板主题，外斜边跟随真实气泡边框token。

浅深主题、上下左右方向、非整数位置、DPR1／2和浏览器缩放时实际放大核对整个根部宽度，包含中心与两肩：内部底色连续，不得残留横线／竖线、深色短划、白缝或阴影接缝；不能只采样中心一点或以“border颜色很淡”为通过。可临时加深外框色辅助暴露穿线，验收后恢复主题色。外斜边自然接上正文边框，仍保持7px突出高度和到图形默认6px的间距。箭头无接缝与动态锚点、近图定位须同时满足。

#### 尖端与可见图形之间的距离

分布环图、细进度环、折线点和柱体提示均适用：**箭头尖端到实际可见图形边缘默认6px，正常允许4–8px**，单位为CSS px。不是提示框正文底边到图形6px，也不是箭头到整个SVG／canvas／卡片边缘6px；阴影不计入间距。不能让箭头与圆环之间出现数十像素空档，不能把面板padding、库内置offset和额外translateY重复相加。

- 环图／进度环的整体汇总放在上方时，锚点取可见圆环最上缘，即中心cy减实际外半径（SVG描边圆为r加stroke-width/2）；不取圆心、容器顶部或中心数字。扇区专属提示指向该扇区真实外弧锚点，随扇区方向选择侧边或上／下方，不为了统一居中而指向另一段弧；hover偏移和放大需计入实际外缘。
- 折线以当前点的可见标记边缘为准；柱图以当前命中柱远离零基线的端面为准。若环图提示放在下方且指向6点方向，锚点是`cy + 实际外半径`，尖端朝上，正文顶边在其下约13px。侧边放置使用相应真实外弧点；局部扇区只锚定该段外弧。
- 提示内容更新后先测量实际宽高，再定位。上置正文top = 锚点y − 6 − 箭头突出高度 − 提示框实测高度；下置正文top = 锚点y + 6 + 箭头突出高度。本节三角突出高度为7px，不能又在CSS margin或库offset里再扣一次；库offset若从正文边界计算则传入13px，若从箭头尖端计算则传入6px，按该库实际定义核对。
- 统一坐标系：SVG数据点经getScreenCTM转为视口CSS坐标，canvas坐标按绘制区域与client rect比例转换；portal到body按视口／页面定位策略转换，局部absolute再减实际定位父级原点。DPR、页面滚动和缩放只换算一次，不把设备像素直接当CSS px。
- 上方放不下就翻到下方或侧边，不能把框留在原处、只移动箭头。左右平移避边时重新计算箭头位置，避开12px圆角并指向原锚点；四向placement与箭头方向同一状态驱动。沿用可靠图表／浮层库的offset、flip、shift、arrow能力，不叠第二套定位；CSS anchor的方向查询只在支持时使用，不支持时由宿主最终placement同步箭头，无法可靠回指时隐藏装饰箭头而保留可读提示。不得回退成居中悬空提示框。

#### 柱图与折线：位置随当前数据高度变化

**提示框的纵坐标必须由当前激活数据的实际绘制位置计算，不能固定在图表顶部。**仅随鼠标或分类索引改横坐标、仅替换内容但保留同一个top，都属于错误。鼠标悬停在矮柱、键盘移动到小值或触摸点按低值分类时，正文和箭头必须一起下移，保持上述6px尖端间距；不能让同一组提示全部停在最高柱对应的高度。这里跟随的是当前柱顶／数据点，不是整张图表的容器高度，也不是鼠标在柱子内部的任意y坐标。

| 图表／模式 | 动态锚点的计算口径 |
|---|---|
| 单系列竖柱 | 当前柱远离零基线的可见端点，x取柱中心；正值通常上置、负值通常下置。不要把负柱上方零基线误当数据末端 |
| 分组柱默认逐柱 | 取实际命中柱的中心x与远离零基线的端点y。同组切换也重算x和y；即使另一根柱更高，也以本柱为准。明确启用整组比较时才聚合显示 |
| 隐藏系列／混合正负 | 只用仍可见且有有效数据的图形计算锚点；隐藏当前系列时立即清除该柱提示。混合正负按当前柱的真实端点选择上／下方 |
| 堆叠／横向柱 | 堆叠单项取当前段暴露端，共享合计取当前分类的可见堆叠外缘；横柱按实际条末端和左右方向定位。取最终绘制几何，不用单段原始数值当堆叠总高度 |
| 折线／面积共享日期 | 锚到当前高亮点的实际像素位置，内容仍保留该日期所有可见系列；索引变化时x、y同时更新。切换到低点时随之下移，不能钉在整张图的顶部 |
| 0值／缺失值 | 真实0值可以锚到该分类的零基线并清楚显示0；缺失值不转换成0。当前分类完全无有效数据时呈现无数据反馈或隐藏数值提示，不复用上一个分类的锚点 |

优先使用现有图表库的激活元素、最终bar rect／point、scale映射和tooltip position回调；不要按截图比例、固定图表高度减常数或缓存上一次分类的y。独立实现时，先取当前索引对应的可见几何与坐标变换，更新文案并测量提示框，再按“锚点 − 间距 − 箭头高度 − 提示框高度”计算位置。每次hover分类／键盘索引／触摸选点、数据或过滤条件变化、图例隐藏／显示、坐标轴范围变化、resize及滚动后均重算；图形仍有入场动画时读取当帧几何，或等稳定后显示，不在动画起点冻结提示。快速移动取消旧定位任务，不能让迟到的回调把新分类提示拉回旧高度。

验收先在同组蓝柱与青柱之间往返，再依次操作高柱、中柱、矮柱和高柱。确认内容、高亮、箭头和正文更新到当前单柱，切换后实测尖端距离。再检查隐藏系列、0值、负值／堆叠（产品存在时）、调整图表高度和轴范围。

实际渲染验收时测量**三角尖端到圆环／柱体／点标记可见边缘**，不能只检查offset配置。分布环和细环分别检查粗细、尺寸变化、非100%扇区、上／下／侧向避让、长内容、浅深主题、滚动、resize、390宽和200%缩放；定位后不遮挡当前数据和键盘焦点、不裁切，提示框不改变图表布局。只有截图和操作验证过的场景才标为已验证。

```html
<div class="admin-chart" data-chart-id="storage-publish-trend">
  <div class="admin-chart__plot" role="img"
    aria-label="内容保存与发布趋势，2026年11月27日草稿保存1次、内容发布1次">
    <!-- 图表库或SVG/canvas绘图区 -->
  </div>
  <div class="admin-chart-tooltip" data-placement="top" hidden>
    <span class="admin-chart-tooltip__arrow" aria-hidden="true">
      <svg width="14" height="9" viewBox="0 0 14 9">
        <path class="admin-chart-tooltip__arrow-fill" d="M1 0H13V2L7 8.5L1 2Z" />
        <path class="admin-chart-tooltip__arrow-edge" d="M1 2L7 8.5L13 2" />
      </svg>
    </span>
    <strong class="admin-chart-tooltip__title">2026-11-27</strong>
    <div class="admin-chart-tooltip__row"><i data-tone="blue"></i><span>草稿保存</span><b>1 <small>次</small></b></div>
    <div class="admin-chart-tooltip__row"><i data-tone="cyan"></i><span>内容发布</span><b>1 <small>次</small></b></div>
  </div>
</div>
```

```css
.admin-chart { position:relative; min-inline-size:0; }
.admin-chart__plot { position:relative; min-block-size:232px; }
.admin-chart-tooltip { position:absolute; z-index:3; inline-size:max-content; max-inline-size:min(240px,calc(100% - 16px));
  --tooltip-surface:var(--panel); --tooltip-edge:var(--line-soft);
  padding:10px 12px; border:1px solid var(--tooltip-edge); border-radius:12px; background:var(--tooltip-surface);
  color:var(--text); box-shadow:0 8px 24px rgb(38 73 126 / .14); pointer-events:none; isolation:isolate; overflow:visible; }
.admin-chart-tooltip__arrow { position:absolute; z-index:1; width:0; height:0; pointer-events:none; }
.admin-chart-tooltip__arrow svg {
  position:absolute; display:block; width:14px; height:9px; left:-7px; top:-2px;
  overflow:visible; transform-origin:7px 2px; transform:rotate(var(--arrow-turn,0deg)); }
.admin-chart-tooltip__arrow-fill { fill:var(--tooltip-surface); stroke:none; }
.admin-chart-tooltip__arrow-edge {
  fill:none; stroke:var(--tooltip-edge); stroke-width:1; stroke-linejoin:round; }
.admin-chart-tooltip[data-placement="top"] .admin-chart-tooltip__arrow { left:var(--tooltip-arrow,50%); bottom:-1px; }
.admin-chart-tooltip[data-placement="bottom"] .admin-chart-tooltip__arrow {
  left:var(--tooltip-arrow,50%); top:-1px; --arrow-turn:180deg; }
.admin-chart-tooltip[data-placement="left"] .admin-chart-tooltip__arrow {
  top:var(--tooltip-arrow-y,50%); right:-1px; --arrow-turn:-90deg; }
.admin-chart-tooltip[data-placement="right"] .admin-chart-tooltip__arrow {
  top:var(--tooltip-arrow-y,50%); left:-1px; --arrow-turn:90deg; }
.admin-chart-tooltip[data-arrow="hidden"] .admin-chart-tooltip__arrow { display:none; }
.admin-chart-tooltip__title { display:block; margin-block-end:4px; font:650 14px/1.35 var(--sans); font-variant-numeric:tabular-nums; }
.admin-chart-tooltip__row { display:grid; grid-template-columns:8px minmax(0,1fr) auto; align-items:center; gap:7px; min-block-size:26px;
  font:400 12px/1.4 var(--sans); }
.admin-chart-tooltip__row i { inline-size:7px; block-size:7px; border-radius:50%; background:var(--tooltip-tone,var(--accent)); }
.admin-chart-tooltip__row i[data-tone="blue"] { --tooltip-tone:var(--chart-license); }
.admin-chart-tooltip__row i[data-tone="cyan"] { --tooltip-tone:var(--chart-activation); border-radius:1px; }
.admin-chart-tooltip__row b { font:650 13px/1.4 var(--sans); font-variant-numeric:tabular-nums; white-space:nowrap; }
.admin-chart-tooltip__row small { color:var(--muted); font:400 11px/1.4 var(--sans); }
@media(prefers-reduced-motion:reduce) { .admin-chart-tooltip { transition:none; } }
```

提示框由真实图表状态驱动：命中后立即更新内容，快速移动取消上一项的延迟／定位任务。按角色选库的item／axis模式并绑定当前绘制几何。提示内容和图下摘要、图例、无障碍文本共用数据源，格式化后保留真实精度与单位。允许从触发项移到气泡阅读：使用示例的`pointer-events:none`时，由图表指针事件结合气泡边界和两者间的短过渡区域保活；也可对气泡启用`pointer-events:auto`，用触发项和气泡的进入／离开事件维持联合热区。离开联合热区关闭，进入新柱时立即更新。

键盘和触屏使用实际项：方向键按数据项或日期切换，Home／End跳到首尾，Escape关闭并保留当前焦点。触摸点按某柱／扇区显示并锁定对应提示，再点其他项更新，点空白处收起。用等价数据表提供全部读数。需要播报时使用单独的状态区域，仅在键盘选择或触摸锁定后礼貌更新；`role=img`的静态摘要包含图表结论。

面板右上独立小图例：第一系列8px空心圆、第二系列8px空心圆角方块、文字10–12。绘图区桌面高246、左右18内边距，手机高232、左右6；日期文字10、最多约4档整数纵轴，避免密集交叉标签。趋势图可采用浅竖网格；柱图采用浅水平虚线网格，不把所有图强行设成同一网格。

底部min-height46、padding0 22 12：两个期间汇总，分别带蓝／青小标记、说明10与数值16／600；末尾有实际更新时间或同步状态。自动刷新间隔来自目标产品，不复制截图中的固定秒数；失败保留旧图、说明失败和更新时间。趋势为空时保留标题和底部真实汇总，用约28px线框图标、短标题、两行以内说明及38px有效下一步操作替换绘图区，不能凭空画平滑曲线。

已有参考图中的柱状展示说明卡片密度，不代表所有时间趋势都应转成分类柱图。时间趋势和对象规模对比分别映射真实数据语义。

### 生命周期环图：一个总量的互斥分布

左标签／中间环／右标签布局，桌面列为minmax(56px,1fr) minmax(140px,2.1fr) minmax(56px,1fr)，gap6、padding14 18 18、内容min-height287。环容器最大宽230、高240，数据环无3D／挤出／爆炸；中心总数29／600、说明12。两侧状态数值21／500、状态10、比例9、6px色点，不把小分类文字压到圆环上。

状态顺序与颜色通过稳定key映射，默认蓝、薄荷、橙、紫、玫粉；顺序变化不换色，真实业务语义优先。环内总量必须等于互斥分项之和，比例来自同一个分母。分类重叠时用条形等合适图，不硬做部分之和。0值状态可以在标签中显示0，不强加可见扇区；全部0时显示暂无数据，不画100%彩环。百分比四舍五入时允许显示和为99／101，不能改真实数值凑100。

≤1280改为独占一行，可用minmax(56px,1fr) minmax(180px,2fr) minmax(56px,1fr)，环最大260、高240，左右padding40。≤600环高210、中心数24，状态数19；长标签改为环下可换行图例，不缩小到不可读或裁掉状态。

### 状态速览：三个独立的细进度环

用于三个各有分母的比例，如任务完成、资源启用、版本发布；这些比例可以来自不同总量，不能误加成一个生命周期环图。三等列、gap18、padding30 24 22；环宽min(100%,148px)、1:1。SVG viewBox 0 0 120 120，圆心60／60、r51、线宽6，进度圆端，从12点方向开始；轨道使用该环颜色10%混panel。三个环默认蓝／薄荷／橙。

中心是**业务数量＋单位**，桌面28／500、单位10，下面12／500标签与8px空心色点，再下面10px“占比 · 总量”；不能只放一个大百分比而丢掉数量和统计口径。三个环下有12px线框说明图标及10px口径文字。ratio=clamp(value/total,0,1)，周长=2π×51，dashoffset=周长×(1−ratio)；total≤0时不除零、不显示完成，文本为暂无数据。value超出total时图形可钳制，但真实值保留并报告口径不一致。

```html
<!-- 示例45/60：数量、分母、文案与offset必须由同一真实数据计算。 -->
<div class="admin-status-ring" style="--ring-color:var(--chart-mint)">
  <div class="admin-status-ring__figure" role="img" aria-label="已完成任务45项，共60项，占75%">
    <svg viewBox="0 0 120 120" aria-hidden="true">
      <circle class="admin-status-ring__track" cx="60" cy="60" r="51" />
      <circle class="admin-status-ring__value" cx="60" cy="60" r="51"
        stroke-dasharray="320.44245" stroke-dashoffset="80.11061" />
    </svg>
    <div class="admin-status-ring__number"><span>45</span><small>项</small></div>
  </div>
  <b>已完成任务</b><span>占总量75% · 共60项</span>
</div>
```

```css
.admin-status-ring { display:flex; flex-direction:column; align-items:center; min-inline-size:0; text-align:center; }
.admin-status-ring__figure { position:relative; inline-size:min(100%,148px); aspect-ratio:1; }
.admin-status-ring svg { display:block; inline-size:100%; block-size:100%; transform:rotate(-90deg); }
.admin-status-ring circle { fill:none; stroke-width:6; }
.admin-status-ring__track { stroke:color-mix(in srgb,var(--ring-color) 10%,var(--panel)); }
.admin-status-ring__value { stroke:var(--ring-color); stroke-linecap:round;
  transition:stroke-dashoffset 400ms cubic-bezier(.2,.75,.25,1); }
.admin-status-ring__number { position:absolute; inset:0; display:flex; align-items:center; justify-content:center;
  gap:3px; color:var(--text); font:500 28px var(--sans); font-variant-numeric:tabular-nums; }
.admin-status-ring__number small { margin-block-start:5px; color:var(--muted); font-size:10px; }
.admin-status-ring > b { display:inline-flex; align-items:center; gap:6px; margin-block-start:12px;
  color:var(--text-soft); font:500 12px/1.5 var(--sans); }
.admin-status-ring > b::before { content:""; inline-size:8px; block-size:8px;
  border:2px solid var(--ring-color); border-radius:50%; }
.admin-status-ring > span { margin-block-start:8px; color:var(--muted); font:400 10px/1.6 var(--sans); }
@media(max-width:600px) {
  .admin-status-ring__number { font-size:23px; }
  .admin-status-ring > b { font-size:10px; } .admin-status-ring > span { font-size:9px; }
}
@media(prefers-reduced-motion:reduce) { .admin-status-ring__value { transition:none; } }
```

数值更新时沿用400ms dashoffset过渡，减少动态时直接更新；不每次轮询从0重放。静态环使用role=img与完整可访问名称，只有实际有导航任务时才增加独立链接，不把每个环都做成不可解释的可点区域。

### 对象规模对比：分组柱图

用于项目、产品、团队等同一分类下两个可比的计数系列，蓝＋薄荷并列，不堆叠，不用平滑面积替代。右上保留真实“管理对象”入口；图例是7×7小色块、10px文字、gap14，注明系列单位，显示TOP N时说明排序口径。类别名称可截断但需提供完整名称；横轴类别不能与趋势日期混用。纵轴从0、约4档、浅水平虚线；柱体清楚分组且保留组间空隙，局部圆角而非胶囊，不能放满整格。

默认按[逐柱命中](#clean-admin-bar-item-tooltip)提示。图下仍可显示两个系列汇总，柱上气泡只呈现当前柱的值。

图下10px汇总展示对象数及两系列总量，gap12、分隔小点；筛选、时间范围、单位和汇总口径一致。两个系列不同单位且量级不可直接比较时分图或明确双轴，不能为了复刻外观悄悄共用一个误导纵轴。复用目标项目已有图表库；本规范不要求安装特定库。

## 快捷卡、空态和活动里的小图标

快捷卡按产品／对象、创建／签发、核验／设备、发布／交付等真实职责分别选择同一套线框图标，不能四个都用相同箭头或emoji。36×36底座、圆角11、图标约18；四卡可用蓝／绿／青／棕弱色面区分。右侧小圆箭头与KPI右上入口是不同尺寸职责。hover图标rotate(−7deg) scale(1.08)、260ms spring，右箭头右移3px／220ms，卡片轻上移2px；键盘同样可进入动作，禁用不动且有原因。

空趋势用图表类线框图标，空分布用该业务对象图标，创建按钮内是16px加号；底部统计用蓝／青小点或菱形，同步信息用绿色小点，统计口径用12px说明／锁形图标。图例、图标和文字一起表达含义，不能把这些位置全部用普通圆点代替。

最近活动面板：左摘要与右列表列比minmax(220px,.75fr) minmax(0,2fr)，gap18、padding4 20 20。左面板淡紫渐变、lilac细边、圆角14、padding24，有蓝色小状态点、最近时间、简短业务说明及右下半透明越界环。右列表每行min-height47、列为28px minmax(0,1fr) auto、gap10、底细线；25px浅色事件图标底座，标题12／650、说明12、右侧9px等宽时间小胶囊，蓝字浅蓝底。成功、警告、失败分别使用匹配的事件图标和语义色，不能全部伪装为成功。

事件来自实际数据；默认最多6条，可连接日志／活动详情，长说明可查看完整内容。空列表显示图标、标题与短说明；未知数量不显示虚假0。小屏摘要上移、列表单列，时间可移到正文下方而保留信息。截图中的仓库地址、账号、任务名和运行细节不作为演示数据写入新项目。

有“自动记录故障与恢复事件”一类的末尾提示条时，按[卡内边距与提示条规范](admin-components.md#clean-admin-card-insets)接在相应列表后。跨列提示和单列提示分别与所服务正文的左右内边线对齐；末条到提示条12–16px，提示条底边到自然高度卡片的内边框桌面20px、窄屏16px。末条后方不留大段空白，整条淡色背景、圆角和边框都要完整可见。

<a id="clean-admin-equal-list-density"></a>

## 并排列表卡片：等高且不过度留白

用于“最近用户／最近发布”“任务／活动”等并排概览列表。**同一排两张卡保留一致的外框高度，标题和正文起点对齐，同时让真实内容紧凑地占用空间。**不能只做到外框等高，却在较短一侧留下能再容纳多条记录的空白。此合同不改变大KPI、图表绘图区和资源卡页脚已有的专用尺寸。

- **共同高度来自整理后的真实内容。**先去掉任意固定height／min-height、撑高的空div和继承的图表高度；外层用同一Grid行的stretch等高，两列宽度沿用业务比例并允许收缩。卡片内标题、列表、必要页脚按自然高度排列，列表从顶部连续排布；不把每条记录设成1fr，不用space-between、超大行距或flex:1的空白区假装填满。仅设置等高CSS不能自动解决两侧内容密度差异。
- **先收紧较高一侧，再确定共同高度。**例如发布记录将标题／版本／来源组成一行、时间放同一行末或次要元信息行，真实发布说明再占第二行；不要给版本、来源、说明和日期各留一整行大间距。桌面以双信息行约56–64px为整理起点，上下padding约10–12px，内部文字gap4–6px；真实长内容允许自然增高，不用固定行高裁字。缺失的可选说明不重复输出占高的“未填写”段落，确需表达缺失时用紧凑元信息。
- **展示条数按真实数据与两侧占高协调。**较短一侧有更多真实记录时，可在合理的概览上限内多展示几条；较高一侧可采用明确的“最近N条＋查看全部”摘要，仍保留完整列表入口与真实数量。先尊重已有业务条数／排序／分页合同，不为填空擅改查询范围。不同类型列表不机械要求相同条数；不能复制记录、生成假数据、插空行，或删掉必需字段来凑高度。
- **余白有边界。**正文结束至卡片底部通常只留16–20px正常内边距；对已有足够真实记录的成对列表，若额外空白超过本卡一条正常记录的高度，必须重新检查较高侧排版、共同高度和展示条数，不能以“已经等高”判定通过。保留正常阅读节奏，不为绝对填满挤压字号、让文字贴边或把按钮拉到远处。
- **稀疏、空态与窄屏如实处理。**仅有1条或一侧确实为空时，用紧凑的真实空态／已有业务摘要表达状态，另一侧在既有业务允许范围内展示概览并提供完整入口；不为装满添加无关模块。真实内容差异仍无法消除时保留必要余白并说明原因，不能伪造“无留白”。两卡换成上下排列后各自恢复自然高度，不继续继承桌面共同高度；长标题换行、数据刷新及浅深主题都不裁切、不增加无必要的内部滚动条。

验收在真实目标页面同时检查两张卡：桌面同排的border box高度一致、标题／正文起点对齐。无页脚时测末条到卡片内底；有提示条时分别量末条到提示条顶、提示条底到卡片内底，按[卡内边距规范](admin-components.md#clean-admin-card-insets)复查每段，避免把页脚整体压到底边。覆盖5条短记录对4条较长记录、长名称／长说明、1条／0条、刷新及390px单列；不能只看外框高度或只截内容多的一侧。

## 响应式、数据更新与验收

≤1280两排主图均改为单列；≤960快捷卡两列、侧栏按全局抽屉规则；≤600区块gap14、三环gap8／padding18 12 14。三环标签放不下时先换行，再按容器改一列，不隐藏某个指标。活动列表与图例保留可读性，不给body设置overflow-x:hidden。

图表挂载前容器必须有非零宽高；主题、容器尺寸、筛选及数据更新后同步更新图表，路由离开销毁实例和观察器。首次运营数据优先直接展示，不补长时间绘制／轮播；刷新保留旧图而非闪空。提示框随主题，触屏和键盘能获得数值，另提供文本摘要或等价数据表。不要只保留canvas图形而丢掉统计值。

交付前核对两排图表及最近活动、汇总口径、0与未知、图例和快捷入口。实际操作鼠标、键盘与触摸，分别检查逐柱、逐扇区与同日趋势读数。测尖端到实际外缘默认6px、正常4–8px，检查环图下翻的尖角及整个根部、柱图与折线的高低值锚点。覆盖390宽度、深色、空／错／刷新及减弱动态，报告实际运行过的场景。

## 可直接执行的工作台提示词

```text
按ui-atlas清爽蓝白后台实现本项目工作台。先读admin-design、admin-components
的侧栏和大KPI合同，再执行本文件。除页面头、四色KPI及细覆盖率条外，还要
映射真实业务的期间趋势/生命周期分布、三个状态进度环/对象分组柱状对比、
四个带不同线框图标的快捷卡和最近活动。不要只看首屏图便省掉下方模块。
两排图表桌面分别1.55:1和1.3:1，白色16圆角面板、gap18；1280以下单列。
保留蓝/青双趋势及图例和底部汇总、中心总量及两侧状态的环图、蓝/薄荷/橙
三个细进度环的数量/单位/比例/总量、蓝/薄荷分组柱图的对象标签与真实入口。
趋势为空用线框图标/短说明/有效操作；数量未知不画0，分母为0不伪造100%。
快捷卡图标、空态图标、图例形状、同步小点、口径说明图标和活动语义图标
都按职责保留。最近活动使用淡紫摘要+真实事件列表，时间小胶囊浅蓝蓝字。
并排的最近用户/发布等列表按本文件等高密度合同：先收紧较高侧的元信息排版，
再协调真实展示条数与自然共同高度；同排外框等高，内部顶部连续排布，底部只留
正常padding，不以大行距、空白块、假记录撑齐；稀疏数据如实，单列恢复自然高度。
数据映射到我的业务，不复制参考的授权字段、个人信息、地址或日志。缺少
业务关系时说明取舍；有实际数据的模块不能无声删除。复用已有图表库，
处理非零尺寸挂载、主题/resize/数据更新、提示框定位与隐藏、失败保留旧图与路由清理；提示框不可被卡片或portal边界裁掉，数据点、图例、数据表与提示共用同一真实数据源。
提示箭头尖端到实际图形边缘默认6px、正常4–8px；分布环与细进度环锚定可见外缘，
不按容器顶边或圆心定位。正文定位计入7px箭头高度，offset不重复累加；空间不足
翻转并同步箭头，不能通过拉远提示框避让。箭头根部覆盖正文边框，内部无穿过的
横线/竖线、白缝或独立底边，外轮廓细边可保留；浅深主题都与正文同色连成一体。
实际测量尖端距离，核对滚动/resize/缩放。
分组柱图按命中柱的分类和系列双键取值，只显示并高亮该柱，柱间空白不触发；
同组两柱等高也分别读数。柱图跟随当前柱端，折线按日期比较并随当前点定位。
环图翻到下方时顶边必须有清楚的朝上尖角，两外斜边接回外框，根部无内线或
单独缺口。数据、图例、轴范围、resize变化重新映射锚点，并实际操作检查。
实际截图与操作检查完整页面、图表值、空错态和手机布局，报告未验证部分。
```
