# 页面与演示设计

按用户的目标、既有设计系统和实际触发方式选择。示例中的品牌与业务文案只用于说明；参数作为实现起点，连续行为需在项目中验证。

仅保留实现后的效果画面；设计规则和提示词在下面各条目中读取。

## 目录

- [数据看板的重点与对齐](#dashboard-focus)
- [PPT 单页观点与统一模板](#slide-story)
- [官网首页的层级与留白](#landing-hierarchy)
- [把设计规则写成项目规范](#design-spec)
- [Bento 组件网格与独立动效](#bento-motion-grid)

<a id="dashboard-focus"></a>
## 数据看板的重点与对齐 / Dashboard Focus

- 标识：`design-composition/dashboard-focus`；类型：选型／实现规则。
- 适用场景：指标看板、业务报表与数值表格。
- 画面要点：用指标卡突出关键数字，图表直接标注，数字列右对齐，让重点从同色图表中分离出来。
- 实现提示词：梳理当前看板的主要决策问题：最重要的数字独立为指标卡，弱化次要数据；能直接标注系列名称和数值时精简图例；同类数值右对齐并使用等宽数字，保留单位和周期。
- 核对要点：不能无条件删除全部图例；比较数据保持统一口径，强调色仅用于重点，排序和表格仍可操作。
- 关联条目：`cards-tables/stat-card`、`interface-details/cjk-latin-typesetting`。

- **实现步骤**　先定首要决策与对应真实指标，将主值、单位、周期放第一阅读序；余下图表直接标注，排序列和数字列一致对齐。
- **验收**　用户能从首屏找到目标数字及口径，数据稀缺、负值和涨跌不只靠颜色。

<!-- ui-atlas:details design-composition/dashboard-focus -->
- 原尺寸图片：[01 · 1336×836](../assets/details/design-composition/dashboard-focus-effect.webp)。
- 清晰度边界：从已有原片参考图裁出 1336×836 的完整 UI 区域，未缩放、未锐化、未涂抹，重新编码为 WebP 质量 98；沿用原素材已有细节，不能恢复其本身没有的信息。静态图只核对可见界面。

![数据看板的重点与对齐：原尺寸独立参考](../assets/details/design-composition/dashboard-focus-effect.webp)
<!-- /ui-atlas:details -->

<a id="slide-story"></a>
## PPT 单页观点与统一模板 / Slide Story and Template

- 标识：`design-composition/slide-story`；类型：选型／实现规则。
- 适用场景：汇报、产品介绍与数据演示页面。
- 画面要点：长段内容拆为每页一个观点，放大关键数字和图像，用网格统一标题、页码和版式。
- 实现提示词：将演示内容按每页一个明确观点拆分，用短标题表达结论，减少正文并放大关键数字／图表；统一对齐网格、标题位置、页码、字体和颜色，保留必要说明。
- 核对要点：一页内容不能因精简而丢失结论依据；在实际播放尺寸核对小字、图例、页边距和跨页一致性。

- **实现步骤**　每页保留一句可以独立读懂的结论，由一项数字或图像支持；版心、标题基线、页脚和图注复用网格。
- **验收**　逐页检查远距离可读性、图文对齐及前后叙事顺序，长段落拆页后保留论点。

<!-- ui-atlas:details design-composition/slide-story -->
- 原尺寸图片：[01 · 668×1245](../assets/details/design-composition/slide-story-effect.webp)。
- 清晰度边界：从 1440×2160 原片按原像素裁出已实现的界面，WebP 质量 98；未缩放、未锐化、未涂抹。仅展示完成后的版式与层级，交互在项目中验证。

![PPT 单页观点与统一模板：原尺寸独立参考](../assets/details/design-composition/slide-story-effect.webp)
<!-- /ui-atlas:details -->

<a id="landing-hierarchy"></a>
## 官网首页的层级与留白 / Landing Page Hierarchy

- 标识：`design-composition/landing-hierarchy`；类型：选型／实现规则。
- 适用场景：官网首屏、功能介绍与行动引导页面。
- 画面要点：约束品牌色，拉开主标题、正文和主次按钮的层级，以留白、统一材质和便当盒分区组织功能。
- 实现提示词：优化官网首屏：明确一个主要行动，控制品牌强调色，拉开标题与正文层级；增加区块留白，统一圆角和轻阴影；用内容决定大小不同的 Bento 分区，只为关键入口添加克制微交互。
- 核对要点：示例中的约 16 px 圆角、80–120 px 区块间距是起点；优先服从既有设计系统，在手机端重排网格并核对主操作。
- 关联条目：`interface-details/continuous-corners`、`buttons-controls/button-hierarchy`。

- **实现步骤**　首屏按价值标题、辅助说明、一个主CTA和必要次动作排布；后续功能按主题形成统一网格和材质，窄屏按阅读顺序折列。
- **验收**　首屏能完成核心跳转，断点不遮CTA，所有区块有明确用途和实际入口。

<!-- ui-atlas:details design-composition/landing-hierarchy -->
- 原尺寸图片：[01 · 1334×735](../assets/details/design-composition/landing-hierarchy-effect.webp)。
- 清晰度边界：从 1440×2160 原片按原像素裁出已实现的界面，WebP 质量 98；未缩放、未锐化、未涂抹。仅展示完成后的版式与层级，交互在项目中验证。

![官网首页的层级与留白：原尺寸独立参考](../assets/details/design-composition/landing-hierarchy-effect.webp)
<!-- /ui-atlas:details -->

<a id="design-spec"></a>
## 把设计规则写成项目规范 / Project Design Specification

- 标识：`design-composition/design-spec`；类型：选型／实现规则。
- 适用场景：同一项目中需要持续保持一致的页面与组件。
- 画面要点：将品牌色、排版、间距、圆角、阴影与状态规则记录为项目中的设计清单，后续页面保持一致。
- 实现提示词：整理当前项目已确认的设计规则到一份设计规范：颜色 token、字号层级、间距、圆角、阴影、组件状态和允许的动效；后续界面引用这份规范，按实际需求更新。
- 核对要点：只记录项目真实采用的规则，不把示例数值设为全局命令；规范与实际组件保持一致，新增样式需解释差异。
- 参考用途：复用官网完成界面，观察统一颜色、排版、间距与圆角的落地结果；该图不证明规范文件已生成。

- **实现步骤**　从当前品牌和页面提取语义token及组件variant，记录值、使用条件、状态、断点和例外，用实际代表组件演示。
- **验收**　在第二页复用同一token，逐项比对字体、边距、焦点、禁用与两主题的实际值。

<!-- ui-atlas:details design-composition/design-spec -->
- 原尺寸图片：[01 · 1334×735](../assets/details/design-composition/landing-hierarchy-effect.webp)。
- 清晰度边界：从 1440×2160 原片按原像素裁出已实现的界面，WebP 质量 98；未缩放、未锐化、未涂抹。仅展示完成后的版式与层级，交互在项目中验证。

![把设计规则写成项目规范：原尺寸独立参考](../assets/details/design-composition/landing-hierarchy-effect.webp)
<!-- /ui-atlas:details -->

<a id="bento-motion-grid"></a>
## Bento 组件网格与独立动效 / Bento UI Motion Grid

- 标识：`design-composition/bento-motion-grid`；类型：组件组合／展示配方。
- 适用场景：设计系统展示、组件作品集、产品概念短片，以及真实页面的局部布局与动效参考。
- 画面要点：五列不同大小的托盘组织 24 个组件，统一圆角、排版、阴影和主强调色；固定镜头中各卡独立变化，数字、轨道、列表与内容层次保持连续。
- 实现提示词：读取 [Bento 完整配方](recipes/bento-motion-grid.md)，复制 [可编辑模板](templates/bento-motion-grid/index.html) 后按目标调整。展示片使用确定的 draw(t) 与逐帧渲染；真实产品选择少量相关细节，由真实状态驱动，保留焦点、输入和减弱动态。
- 核对要点：数字位数变化、同一值的图文同步、offset 前后与周期交接、卡片裁切和层次；渲染输入与编码帧率一致，60 fps 交付与母版等时长。静态图与短片检查不能证明整段无缝循环。
- 媒体取舍：仅一张清晰网格图；模板和脚本随包提供，不添加 GIF、重复局部图或原视频。

<!-- ui-atlas:details design-composition/bento-motion-grid -->
- 原尺寸图片：[01 · 2880×2160](../assets/details/design-composition/bento-motion-grid.webp)。
- 清晰度边界：直接由本地 HTML／CSS／SVG 在 1024×768 CSS 舞台以 2.8125 设备像素密度渲染为 2880×2160，再以 WebP 质量 98 编码；无低清预览放大、锐化、涂抹或跨帧拼接。单帧包含滚动、裁切和淡化中的局部状态，不能证明完整动画、无缝循环或真实业务功能。

![Bento 组件网格与独立动效：原尺寸独立参考](../assets/details/design-composition/bento-motion-grid.webp)
<!-- /ui-atlas:details -->
