# 清爽蓝白后台：布局、主题和组件规范

**视频更新入口：**先按[28项视频合同](admin-video-motion.md)查重并读取对应动作细则；实际布局尺寸优先，禁止照搬放大演示。蓝白侧栏使用[蓝渐变选中、独立浅色hover与平滑滑动](admin-sidebar-motion.md)，其余风格壳层保持。

非重叠组件再读[保留源码合同](admin-lumen-motion.md)，默认直接读取源码，参考浏览器按需；本页继续约束对应业务及可访问性。

本规范用于创建具有相同视觉语言的后台。与 [完整配方](recipes/clean-admin.md)、[逐页提示词](admin-pages.md)、[组件与按钮状态](admin-components.md)、[完整顶部栏](admin-topbar.md) 和 [动效说明](admin-motion.md) 配套；只将相关代码片段移植到目标项目，不需要在 skill 中附带前端工程。

同时执行[精细化实施与验收](admin-precision.md)：先确定本次组件参数，再检查实际几何、全部适用状态和逐页组合；不能把“蓝白色相近”或首页截图作为完成标准。本页及专项的视觉值优先，共用规范不改写蓝白尺寸。

## 样式执行优先级与稳定项

选择本风格后，不能再把它视为“蓝白色灵感”。用户明确指定的设计与可访问性需求优先；除此之外依次采用本文件的token／壳层、[移动端对应变体](admin-mobile.md)、组件规范的尺寸与状态、逐页规范的组合、参考图的可见细节。参数未覆盖的情况从同职责组件扩展，并明确是补充默认值，不伪装为原图测量值。

必须保持：浅蓝画布；独立悬浮白色侧栏与顶栏；蓝色渐变主按钮；导航选中采用蓝渐变共享底面与白字，未选hover独立浅色面；明确的紧凑字号；四色摘要及其装饰；低阴影白色业务面板；浅蓝／淡紫信息子面；专用箭头展开按钮及动效。它们不能只保留一两项便称为相同风格。

允许调整：目标品牌、菜单名称、字段、数据、指标数量、业务动作、长内容自然高度及按职责扩展的页面。缺少某业务区块可以省略；保留区块的尺寸与层级不随意改。

基础尺寸单位为CSS px、border-box、浏览器100%缩放。图像DPR2只增加参考像素，不增加UI逻辑尺寸。不要使用zoom、整页transform scale或所有字号乘1.25来迎合参考图。不同字体存在字宽差异，允许自然换行与轻微光学调整，不能覆盖核心比例。

## 视觉基线与主题

保留浅蓝画布、细蓝边界、独立的圆角白色侧栏／顶栏、低阴影面板、蓝色渐变主操作，以及四色摘要卡。彩色集中于导航选中、摘要和操作；正文、表单、表格与阅读面保持安静。

以下是这套风格采用的语义值，组件引用变量，不能在每页重写同一颜色。Element Plus 或其他库的色彩与浮层也须映射到同一 token。

```css
:root {
  --sans: "Avenir Next", "HarmonyOS Sans SC", "PingFang SC", "Microsoft YaHei", sans-serif;
  --mono: "SFMono-Regular", "Cascadia Code", "Roboto Mono", monospace;
  --sidebar-width: 256px;
  --console-header-height: 68px;
  --motion-spring: cubic-bezier(.2,.75,.25,1);
  --summary-violet: linear-gradient(115deg,#923cd1,#ba68df);
  --summary-coral: linear-gradient(115deg,#db6a58,#efa28a);
  --summary-rose: linear-gradient(115deg,#d84f81,#ed8ba5);
  --summary-cyan: linear-gradient(115deg,#149dcc,#59c4e3);
  --workspace-card-shadow: 0 3px 18px rgba(57,106,188,.035);
  --shadow-sm: 0 1px 2px rgba(0,0,0,.04);
}
:root, :root[data-theme="light"] {
  color-scheme: light;
  --bg:#f3f7ff; --panel:#fff; --panel-muted:#f5f8ff; --panel-strong:#edf3ff;
  --text:#202020; --text-soft:#525252; --muted:#686868; --faint:#757575;
  --line:#dcdcdc; --line-soft:#eaf0f8;
  --accent:#2478ff; --accent-strong:#1761dc; --accent-link:#175dc8; --accent-ink:#fff;
  --green:#287553; --red:#c34b67; --amber:#95601b;
  --tint-blue:#edf4ff; --tint-purple:#f4f0fa; --tint-cyan:#edf8fa;
  --tint-green:#eff8f2; --tint-amber:#fff7e9;
  --workspace-blue-line:#dfeaff; --workspace-lilac-line:#e8dff9;
  --workspace-blue-surface:linear-gradient(125deg,#eef5ff,#f5f9ff);
  --workspace-lilac-surface:linear-gradient(125deg,#f3eeff,#f9f6ff);
  --chart-license:#1769ff; --chart-activation:#27c9d5;
  --chart-mint:#31cfa1; --chart-orange:#ff964b; --chart-purple:#ba68e3; --chart-pink:#f4789d;
}
:root[data-theme="dark"] {
  color-scheme:dark;
  --bg:#141414; --panel:#1c1c1c; --panel-muted:#181818; --panel-strong:#252525;
  --text:#f5f5f5; --text-soft:#d4d4d4; --muted:#aaa; --faint:#969696;
  --line:#424242; --line-soft:#303030;
  --accent:#6aa8ff; --accent-strong:#88baff; --accent-link:#88baff; --accent-ink:#181818;
  --green:#8cd6ac; --red:#f3a4b1; --amber:#e6bc7f;
  --tint-blue:#1c3150; --tint-purple:#31253b; --tint-cyan:#1d3237;
  --tint-green:#1d3027; --tint-amber:#362d20;
  --workspace-blue-line:#354663; --workspace-lilac-line:#443553;
  --workspace-blue-surface:linear-gradient(125deg,#1c293c,#202b3e);
  --workspace-lilac-surface:linear-gradient(125deg,#2b233c,#29263a);
  --chart-license:#70a3ff; --chart-activation:#53d7df;
  --chart-mint:#5bd8ac; --chart-orange:#ffb075; --chart-purple:#cf93f0; --chart-pink:#f6a2bb;
  --workspace-card-shadow:0 3px 18px rgba(0,0,0,.08);
}
```

未被最新18组覆盖的字体使用系统回退，不下载商业字体；匹配组件按[迁移合同](admin-lumen-motion.md#admin-lumen-migration)局部加载参考Inter及许可，中文沿用项目语言回退；不同操作系统的字形和占宽会有差异。字体基准为正文 14px、标签 13px、说明 12px；此套紧凑控件有 10–12px 辅助信息，不把小号辅助字当作所有正文的尺寸。大标题一般 26px／1.3、650，概览标题 30px；KPI 38px／1.2、650，tabular-nums；标题字距约 -.035em 到 -.04em。

字体栈中的HarmonyOS Sans SC仅在本地已可用时使用；未安装则继续回退，不新增网络字体。按钮与菜单须执行[控件文字规范](admin-components.md#clean-admin-control-typography)，不能把页面标题的650／700、负字距或组件库默认粗体带入标签。

未设置data-theme时默认浅色；需要深色时在首屏绘制前按目标项目已有主题机制设置dark。四色摘要在两种主题下使用同一渐变，不因深色模式给整张卡叠黑色蒙层或降低brightness。普通主按钮继续用蓝色渐变白字；专用箭头展开按钮使用自身arrow-reveal-fill／arrow-reveal-ink，展开白字、白箭头和白三点，浅深主题一致，不误用深色accent-ink。

## 信息层级、分组与表面

以下规则用于细化本风格，尺寸、颜色、阴影与动效继续采用本套token和已有组件合同，不另套一套通用示例参数。

- **层级与亲密性：**每个区块先明确业务标题／核心值、标签／解释、时间／辅助信息的阅读顺序，分别引用现有字级与text／text-soft／muted；不要所有内容同等加粗或统一浅灰。字段标签、输入、help与错误属于一组，组内距离应小于字段组之间的距离；明确的登录／表单专用尺寸优先。状态除颜色外保留图标或文字，四色KPI的装饰色不替代语义色。
- **间距先分组，细线再划界：**沿用20／16及手机14／12的区块间距；同一信息组内先用留白表达关系，必要时只保留一条轻分隔。表格行、页头、固定工具区已有明确边界时保留，不能为“去线”一概删除。避免同一层同时堆边框、阴影、重底色和大间隔。
- **表面层级：**主面板承载一个业务组，内部行与说明可用轻子面，不再嵌套相同边框和阴影的主卡。浮层的抬升感由共享阴影承担，不能每层再叠一层黑影；细边继续沿用现有1px与line／line-soft，不为追求细而批量替换成0.5px，字段边界和焦点保持可辨。
- **嵌套圆角：**只有真正等距内缩、沿同一轮廓的表面，才按内圆角约等于外圆角减边缘内缩距离（下限0）核对角部间隙。已有明确的组件尺寸、选中滑块、胶囊和功能子面优先遵循各自合同，不对所有嵌套卡片强套公式，也不把内外圆角机械设成相同值。
- **视觉对齐：**先校验实际图形与文字，再校验盒子。图标检查viewBox和素材透明边，菜单检查图标之前与最长文字之后的留白；声明相同padding不能代替实测。先修素材与共享布局，确需光学补偿时只在对应图标内部小幅调整，不能全局给所有SVG偏移或把整组按钮推离中心线。

键值列、数字单位、长文本与卡片操作按[组件排版合同](admin-components.md#clean-admin-information-layout)落实；高级筛选和低频设置按[渐进展示](admin-pages.md#clean-admin-progressive-disclosure)组织。验收除单张首屏外，要改变文字长度、值位数、条件数量与视口宽度，确认层级与分组仍清楚。

## 壳层的几何

| 区域 | 桌面规则 | 窄屏规则 |
|---|---|---|
| 外层 | Grid：256px + minmax(0,1fr)，最小高度 100dvh | ≤960px 改单列，导航改抽屉 |
| 侧栏 | fixed，距左／上／下 12px；宽 232px；内边距 12px；圆角 20px；蓝色细边 | 展开宽 min(280px,视口−32px)，背景不可交互；关闭后恢复焦点 |
| 折叠侧栏 | 外层第一列88px、实际侧栏64px、左右padding3px；标题／短竖线／标签／计数隐藏并清除占位与缩进，菜单及底部图标入口1:1圆角正方形，按钮左右等距、图标座居中、整列共轴 | 按组件规范实测左右留白与中心轴，误差≤1 CSS px；default／hover／active／focus及有无滚动都核对；抽屉仍显示完整标签，保留可访问名称 |
| 侧栏品牌 | min-height68，标记34px与双行标题横排、垂直居中；整组在侧栏可用宽度内水平居中，左右留白对称；标题20px | 长名可截断并提供完整可访问名；折叠只保留居中Logo；按组件规范品牌合同 |
| 菜单项 | 展开态最小高42px、内边距8px 10px、图文gap10px；收起态按组件规范36px目标正方形，清除展开态最小高与padding；展开组内gap5px，收起组内10px／跨组16px、首尾8px，按内容顶对齐且不压缩；圆角11px；彩色图标底座24px／7px、内部SVG17px；组前4×10px彩色短竖线 | 命中区须能触摸操作，图标有文字或aria-label；分组配色和状态见组件规范侧栏合同 |
| 顶栏 | 独立白色面板；上margin12px，水平由workspace共用gutter管理；圆角18px；内容高68px；内部横padding18px | 水平宽度与正文共同响应；≤960px内部padding20px；≤600px上margin8px、圆角14px、内容高60px、内部padding10px |
| 顶栏控件 | 图标按钮36px／10px；搜索宽clamp(170px,20vw,260px)、高36px；头像26px／8px | 手机搜索缩为36px图标按钮，隐藏搜索文案、连接状态与用户名，保留入口 |
| 顶栏与正文共宽 | 两者共用1620px上限、工作区左右留白16／28px；正文不再叠水平padding；页标题、筛选及主面板外边缘与顶栏外边缘齐平 | ≤1280px左右16／24；≤960px左右20；≤600px左右12；顶栏底到页头首行桌面24px、手机16px，只由一层管理 |
| 页标题 | 分组标记 + h1 + 说明 + 右侧主次操作；按内容自然高度，底部14px与细线，之后20px | 手机上下排列，操作区可占整行 |
| 面板 | 白色、边界line-soft、圆角16px、workspace-card-shadow；面板间20px | 在容器内重排，不能靠隐藏溢出解决碰撞 |

独立面板外边界间距默认20px，同组紧凑信息面板16px；≤600px分别14px／12px。容器统一用gap，不能让两张卡的圆角或边框贴在一起；详情见组件规范的面板间距合同。品牌与折叠按钮遵守组件规范的新归属：品牌整组居中，桌面控制在侧栏内，窄屏顶栏只负责打开完整导航。

顶栏在普通文档流中，不默认 sticky；长内容收起时，固定顶栏与浏览器滚动锚定混用可能造成“顶栏突然掉下来”。侧栏导航区域独立滚动，品牌、搜索、底部帮助与用户区不随菜单滚走。下方壳层CSS只提供几何，顶部栏内部必须按 [完整顶部栏规范](admin-topbar.md) 的结构、基准图标、底座、搜索胶囊、状态、主题、刷新及头像账户实现，不能把空白header当作已完成。

```css
/* 合并到目标项目的reset；结构为.app-shell > .sidebar + .workspace。 */
*, *::before, *::after { box-sizing:border-box; }
body { margin:0; background:var(--bg); color:var(--text); font:400 14px/1.5 var(--sans); }
.app-shell { --sidebar-panel-width:232px; display:grid;
  grid-template-columns:var(--sidebar-width) minmax(0,1fr); min-height:100dvh; }
.app-shell[data-sidebar-collapsed="true"] { --sidebar-width:88px; --sidebar-panel-width:64px; }
.workspace { grid-column:2; --workspace-gutter-start:16px; --workspace-gutter-end:28px;
  --workspace-frame-max:1620px; --page-top-gap:24px;
  padding-inline:var(--workspace-gutter-start) var(--workspace-gutter-end); }
.workspace,.content,.panel { min-inline-size:0; }
.sidebar { position:fixed; inset:12px auto 12px 12px; inline-size:var(--sidebar-panel-width);
  display:flex; flex-direction:column; padding:12px; border:1px solid var(--workspace-blue-line);
  border-radius:20px; background:linear-gradient(180deg,color-mix(in srgb,var(--accent) 3%,var(--panel)),var(--panel) 42%);
  box-shadow:0 4px 20px rgba(57,106,188,.04); }
.sidebar nav { flex:1; min-block-size:0; overflow-y:auto; overscroll-behavior:contain; }
.console-masthead,.content { inline-size:100%; max-inline-size:var(--workspace-frame-max); margin-inline:auto; }
.console-masthead { margin-block:12px 0; border:1px solid var(--workspace-blue-line);
  border-radius:18px; background:var(--panel); box-shadow:0 4px 20px rgba(57,106,188,.04); }
.topbar { display:flex; align-items:center; gap:16px; block-size:68px; padding-inline:18px; }
.content { padding:var(--page-top-gap) 0 48px; }
.content > :first-child { margin-block-start:0; }
@media(max-width:1280px) {
  .workspace { --workspace-gutter-end:24px; }
  .content { padding-block-end:40px; }
}
@media(max-width:960px) {
  .app-shell { grid-template-columns:minmax(0,1fr); }
  .workspace { grid-column:1; --workspace-gutter-start:20px; --workspace-gutter-end:20px; }
  .app-shell > .sidebar { display:none; }
  .console-masthead { margin-block-start:12px; }
  .topbar { padding-inline:20px; }
  .content { padding-block-end:32px; }
}
@media(max-width:600px) {
  .workspace { --workspace-gutter-start:12px; --workspace-gutter-end:12px; --page-top-gap:16px; }
  .console-masthead { margin-block-start:8px; border-radius:14px; }
  .topbar { block-size:60px; padding-inline:10px; }
  .content { padding-block-end:28px; }
}
```

fixed侧栏不占Grid轨道，所以工作区必须显式放第二列；窄屏恢复第一列，否则仍可能生成额外隐式列。上例只定义壳层几何：≤960时隐藏的是桌面侧栏实例，顶栏菜单按钮必须打开目标项目的模态导航抽屉，复用同一份导航数据；不能只隐藏侧栏而丢掉导航。折叠属性只控制桌面宽度，标签显隐与可访问名称按组件状态一并处理。

<a id="clean-admin-workspace-frame"></a>

### 顶栏与正文共用外边界，顶部不留重复空档

顶栏面板外框、页标题／分隔线、筛选面板和主列表／表格／卡片网格的**整体外边界左右齐平、宽度一致**。同一workspace只定义一组左右gutter与max-width，上例将1620px作为顶栏和正文共同上限：大屏需要居中时两者一起居中，不能顶栏撑满而正文单独max-width收窄。路由页不再增加第二层max-width、水平padding、container margin或固定百分比宽度。卡片内部padding、顶栏内部控件padding按各自规范保留；多列页面比较整个网格外缘，不要求每张子卡与顶栏同宽，阅读正文可在同宽外框内限制行长。

顶栏底边到页头第一个可见分组／标题行的总距离默认桌面24px（正常20–28px）、≤600px为16px（正常14–20px），只由content的一层padding-block-start负责。页头没有额外margin-top／padding-top；h1与说明的浏览器默认margin需按组件重置。禁止workspace padding-top＋content padding-top＋路由main margin-top三重叠加，也不留已取消fixed／sticky顶栏的高度占位、空hero、spacer或按视口高度计算的min-height。顶栏处于正常文档流时不能再给正文补一次68px顶栏高度。

页头内分组→标题间距8px、标题→说明7px、页头底padding14px；底分隔线→下一独立面板默认20px，紧凑组16px，手机14／12px。页头高度由真实内容决定，不为凑固定94px额外塞空白；标签换行、无说明或操作行换行时自然增长。面板间距沿用现有合同，不因收紧顶部而将卡片挤到一起。

验收1920／1280／768／390及超宽视口、侧栏展开／收起与记忆恢复、长短页面标题、空数据及页面滚动条有无：实际测量顶栏和正文各主区块的left／right／width，边界误差≤1 CSS px；测量顶栏bottom到页头首个可见行top的总间距，不能只看某个padding声明。先查共享壳层、布局库容器和路由外壳的最终box model，修复重复约束；不用负margin／translate或隐藏overflow凑齐。不运行实际页面时注明只验证了示例。

<a id="clean-admin-scrollbars"></a>

### 滚动条与滚动容器

滚动条是页面视觉的一部分。侧栏、表格、代码区、长列表、Dialog／Drawer正文及页面主滚动采用同一套主题规则；必须作用于真正产生滚动的元素，不能只给外层卡片设颜色。优先保留原生滚动和项目已有可靠滚动组件，不为换色新增滚动库、模拟拖动条或全局劫持滚轮。

| 项目 | 本风格要求 |
|---|---|
| 粗细与形状 | 桌面原生scrollbar-width:thin，具体宽度与圆角由浏览器／系统决定；旧WebKit回退槽宽10px、两侧透明边2px形成约6px圆角滑块；折叠菜单改用组件规范的窄轨道（回退约3px可见滑块，已有自定义组件2–3px）。不得把所有平台强制成同一像素宽；触摸、高对比度优先系统可操作尺寸 |
| 颜色 | 浅色滑块#d8d8d8、深色#777777，均为R=G=B的中性灰，不能带蓝色；轨道transparent，融入panel／页面背景。浅色默认保持浅灰的轻量外观，不改回深灰蓝长条；不画粗轨道、外框或发光阴影。该浅灰默认不声明达到3:1；有明确非文字对比需求时使用更清楚的中性灰#888888，并保留下方高对比／系统颜色适配 |
| 布局稳定 | 会动态增减内容且需要稳定列宽的侧栏／表格使用scrollbar-gutter:stable；不要给所有卡片强留槽或无目的使用both-edges制造双侧空白；折叠菜单的真实viewport为保持图标中心轴可按组件规范对称留槽，不向普通容器推广；不强制overflow:scroll常驻空轨道 |
| 容器边界 | 侧栏导航位于品牌／搜索和底部帮助／账号之间，flex子项min-block-size:0；滚动条不得越过该区域、侧栏外边界或卡片圆角。卡片头、尾、分页留在滚动体之外；滚动体与卡片边缘通常保留8–12px，按原有padding合并，不能重复叠加；折叠侧栏导航例外：viewport靠侧栏内缘2–4px，不保留展开态右侧大空白，按钮焦点安全空间放在viewport内部 |
| 滚动职责 | 页面默认一个主竖向滚动；侧栏可独立滚动。普通表格随页面增高、仅必要时局部横滚；业务明确要求固定表高／虚拟列表时才限制高度并启用内部竖滚，避免父子容器争抢同一内容的竖向滚动 |
| 交互与可读性 | 不隐藏唯一滚动入口、不用scrollbar-width:none或负margin把条移出容器；滑块不压住文字、行操作和最后一列。无内部可聚焦元素的独立滚动区提供tabindex=0、region与名称；焦点环在可见范围内 |

标准属性优先；只有不支持scrollbar-color时启用旧WebKit伪元素，并把该分支的scrollbar-width重置auto，避免两套方案互相禁用。滚动条不使用transition:all，也不对scrollbar-color做动画或主题淡变，避免滚动时闪烁。尊重系统覆盖式滚动条的自动显隐；不把macOS不滚动时隐藏原生条误判为丢失。

给实际滚动视口添加admin-scroll类；页面根滚动需明确给html添加该类，组件库则把类／变量映射到其实际viewport。下面只设置样式与布局收缩能力，overflow和高度按用途单独配置，不让每个面板自动变成滚动盒。

```css
:root {
  --admin-scroll-thumb:#d8d8d8;
  --admin-scroll-track:transparent;
}
:root[data-theme="dark"] { --admin-scroll-thumb:#777777; }
.admin-scroll {
  min-inline-size:0; min-block-size:0;
  scrollbar-width:thin;
  scrollbar-color:var(--admin-scroll-thumb) var(--admin-scroll-track);
}
.admin-scroll--stable { scrollbar-gutter:stable; }
.sidebar nav.admin-scroll { overflow-y:auto; overscroll-behavior-y:contain; }
.admin-table-scroll { max-inline-size:100%; overflow:auto; }
.admin-scroll:focus-visible { outline:2px solid var(--accent-link); outline-offset:2px; }
@supports not (scrollbar-color:auto) {
  .admin-scroll { scrollbar-width:auto; }
  .admin-scroll::-webkit-scrollbar { width:10px; height:10px; }
  .admin-scroll::-webkit-scrollbar-thumb {
    background:var(--admin-scroll-thumb); background-clip:padding-box;
    border:2px solid transparent; border-radius:999px;
  }
  .admin-scroll::-webkit-scrollbar-track,
  .admin-scroll::-webkit-scrollbar-corner { background:var(--admin-scroll-track); }
}
@media(pointer:coarse) { .admin-scroll { scrollbar-width:auto; } }
@media(prefers-contrast:more) {
  .admin-scroll {
    --admin-scroll-thumb:CanvasText; --admin-scroll-track:Canvas;
    scrollbar-width:auto;
  }
}
@media(forced-colors:active) {
  .admin-scroll { scrollbar-color:auto; scrollbar-width:auto; }
}
```

滚动容器嵌入圆角卡片时，先用内边距和布局把viewport放在边界内；确需外壳裁切时只裁切该卡片的圆角装饰范围，并给内部可聚焦内容留至少4px安全空间。Select／Tooltip等浮层沿用可靠portal，不被overflow裁掉；不能在body或整页使用overflow:hidden掩盖越界。自定义滚动库若已有轨道和滑块，按相同token适配，并关闭重复的原生可见轨道，实际滚动仍只有一个viewport；不能给库的外壳再加overflow:auto生成第二根条。

验收侧栏长菜单、短屏、展开表格、长代码、Dialog／Drawer和横纵同时溢出场景：浅深主题、1920／1280／768／390宽、200%缩放、系统常驻／覆盖式滚动条分别核对；滚到首尾能访问全部内容，键盘与触摸可操作，滚动条始终位于所属容器内，圆角、最后一行／列、分页和焦点环不被覆盖。内容增减与展开收起不让整页横跳，无无溢出却常驻的空轨道、无意的整页横滚或重复竖条。检查实际系统绘制截图，不仅检查computed scrollbar-color；未运行的浏览器／系统状态明确记录未验证。

可选的横条吸附、搜索／章节轨道标记按[032滚动条配方](recipes/scrollbars.md)实施，保留本节浅灰、滚动容器和折叠侧栏尺寸；不因通用配方隐藏可用原生条或增大右侧空槽。

### 统一响应式断点

仅修移动端时按[桌面保护与回归检查](admin-mobile.md#clean-admin-desktop-guard)保留原有桌面各档位。全部交付页执行[移动端专项](admin-mobile.md)，导航抽屉按其[头体脚合同](admin-mobile.md#clean-admin-mobile-drawer)；下表仅定义全局断点，不能代替逐页和触摸流程验收。

以下是本风格的默认视口断点，与逐页规范共用，等于断点时进入较窄档。卡片和表单在实际容器放不下时可以提前换列，保持字号与控件档位，不缩放整页；页面里的局部重排不能另改全局侧栏阈值。

| CSS视口宽度 | 壳层与正文 | 主要内容重排 |
|---|---|---|
| >1280 | 256／232侧栏、68顶栏、共用左右gutter16／28、正文上下24／48 | 概览KPI四列、图表1.55:1，资源卡三列 |
| 961–1280 | 保留桌面侧栏；共用左右gutter16／24、正文上下24／40 | 主图表单列、资源卡两列；事实／说明栏可下移 |
| 601–960 | 单列壳层＋模态导航；共用左右gutter20、正文上下24／32 | KPI两列，登录与主要业务分栏改单列，文档目录可展开 |
| ≤600 | 顶栏60高；共用左右gutter12、正文上下16／28 | 资源卡与表单单列；KPI优先两列、164起高、数值30，内容放不下可单列；保留右上跳转入口 |

## 按钮、输入、浮层

以下普通尺寸为桌面基线。仅在≤960px的移动布局内按[移动控件尺寸与状态](admin-mobile.md#clean-admin-mobile-controls)覆盖，移动端悬浮面板和贴边抽屉分别按[可见空间](admin-mobile.md#clean-admin-mobile-overlays)计算。

- 主按钮：180deg，`#3589ff → #1669f3`；边框 `#2478f8`，白字；高光 `inset 0 1px 0 rgba(255,255,255,.25)` 与轻微外阴影。hover 改 `#237bfa → #0f5ce6`。普通按钮高34px、左右13px、圆角8px、12px／500；页标题主次操作高38px、圆角10px，专用箭头按钮圆角11px。
- 次按钮：panel 或透明表面、text-soft、细边；弹窗页脚改为7%蓝色混入panel与22%蓝色边框，hover增到12%／42%，避免白面板上消失。危险操作用red，不能只用红色无动作文字。
- 图标与文字：inline-flex居中，紧凑按钮间距7px、页头按钮8px；按钮图标16px、顶栏独立图标按钮36px；SVG display:block、flex-shrink:0，不用字体基线硬推 margin-top。纯IconButton的按钮、包装层与SVG按[双向居中合同](admin-components.md#clean-admin-icon-button-alignment)检查，水平／垂直中心偏差均≤1 CSS px；旋转、loading不偏移或裁切。移动端保留底座，实际命中区至少44×44px。
- 带文字的箭头展开按钮采用[专用尺寸与动效](admin-motion.md#clean-admin-arrow-reveal)：38px与同行主按钮等高，11px圆角，按短文案收宽。落实蓝块展开、固定右箭头、三点和白字状态。
- 表单：可见标签、普通输入高38px、登录输入42px、圆角10px；白色输入面、line边框、focus只改变原有1px边框颜色，不向内加粗、不增加ring或第二圈线框；输入前后图标对齐。数量+单位并排分配，禁用时仍可读。
- 普通输入与搜索保持一体式表面：背景、边框、圆角由外壳统一绘制，图标前后缀与文字区无灰色端盖、双圆角或异色拼接；禁用统一整框换色，详见[输入面合同](admin-components.md#clean-admin-input-surface)。
- 输入、Select、Dropdown、弹窗与Tooltip的背景／边框跟随全局主题。气泡用与面板同色的箭头，基底12px、突出约7px。根部覆盖正文边框，两条约1px外斜边接回正文外轮廓；内部无横线／竖线、白缝或双描边。图表复用[四向无缝箭头](admin-workbench.md#clean-admin-chart-tooltips)。
- 后台日期／截断值／图标说明使用[共享自定义Tooltip](admin-components.md#clean-admin-custom-tooltips)，禁止依赖HTML title产生浏览器默认灰色提示；检查组件透传和父子title，保留正确可访问名称。气泡保持窄小文本面，max-width:min(360px,100vw−24px)，可断长字；内容含交互时改用合适浮层并保留焦点语义。

```css
:root {
  --el-color-primary:var(--accent); --el-color-primary-dark-2:var(--accent-strong);
  --el-color-primary-light-3:color-mix(in srgb,var(--accent) 70%,var(--panel));
  --el-color-primary-light-5:color-mix(in srgb,var(--accent) 50%,var(--panel));
  --el-color-primary-light-9:color-mix(in srgb,var(--accent) 9%,var(--panel));
  --el-bg-color:var(--panel); --el-bg-color-overlay:var(--panel);
  --el-fill-color-blank:var(--panel); --el-fill-color-light:var(--panel-muted);
  --el-text-color-primary:var(--text); --el-text-color-regular:var(--text-soft);
  --el-text-color-secondary:var(--muted); --el-text-color-placeholder:var(--faint);
  --el-border-color:var(--line); --el-border-color-light:var(--line-soft);
}
```

各类按钮、表单和浮层的精确档位及状态按 [组件规范](admin-components.md) 执行；普通输入默认38、登录42，不在每页任选38–42。

真实依赖库的 Success/Warning/Danger、禁用态和全部主色层级同样要映射；上面只列相关起点，不将复制片段当作库完整主题文件。

## 页面结构

| 页面 | 结构与参数 | 必须保留的关系 |
|---|---|---|
| 登录 | 桌面双栏minmax(0,1.2fr) + minmax(430px,.8fr)；左品牌／大标题／说明／三块功能／页脚，右440px登录卡；卡padding 24–36px、圆角16px，主题切换右上 | 标签、用户名、密码显隐、可选验证码、错误信息、忙碌主操作；手机改单栏，页脚在表单之后 |
| 登录验证 | 居中352px面板、圆角20px、6px背景模糊；场景320:180，圆角11px；轨道50px、滑块48px、胶囊圆角 | 拼图实际尺寸由挑战返回；图像ready、失败、刷新、拖动、验证、错误、通过分别呈现；键盘可调 |
| 概览 | 四列KPI、18px间距；36px进度条；主图表1.55:1双列；下一排三进度环／对象对比1.3:1；图标快捷卡与最近活动 | 按工作台规范映射数据，不能因只看首屏而漏掉下方模块；≤1280px两排图表单列，≤960pxKPI两列 |
| 摘要卡 | 115deg四色渐变；大KPI min-height192px、24px圆角、padding24px 24px 18px；普通摘要142px高、20px圆角 | 右下大线框图标、左下半透明环、星芒是装饰；标签和数值在前层，hint为小深色面 |
| 产品目录 | 四摘要→目录标题→搜索／分段筛选→类别标题／折叠→三列卡片；产品卡圆角18px | 3px顶部短色条、图标与状态、稳定ID、标题说明、浅蓝能力面、淡紫数量面、页脚动作；筛选状态真实 |
| 业务列表 | 头部摘要、工具栏、白色表格、底部计数与分页；hover轻蓝，选中行更深 | 横向滚动局限于表格区域；数字对齐、状态徽标、代码复制、行操作、选择操作栏不能遮挡记录 |
| 文档中心 | 操作面板→文档说明→横向特征条→左目录与正文；圆角16px白色面，浅蓝引用与元信息 | 搜索仅筛目录，标题滚动与当前项同步；复制／下载同一内容，长代码和表格独立滚动 |
| 用户中心 | 左身份栏228px、紫色210px hero与头像，状态／子导航；右区表单+250px事实栏 | 表单按登录身份、联系外观分区，动作底栏；只替换展示数据，业务更改语义仍由目标项目决定 |
| 系统配置 | 命令栏→三色摘要→主设置区+约250px说明栏；设置组圆角16px，成对数值字段浅蓝背景 | 未改禁用保存、dirty提示、保存中、成功和失败可区分；不能把演示安全配置当成目标项目策略 |
| 备份／发布／排查等扩展页 | 沿用同壳层、分组列表、运行状态、说明栏和同套按钮／浮层 | 复用动作状态样式；不要复制原仓库地址、签名参数、凭据、运行日志或服务端实现 |

卡片四种颜色是位置与分类装饰，不代表成功／失败；业务状态继续使用语义色。深色模式继续使用四色摘要，但白字与装饰对比单独检查。

## 实施与核对

- 原参考以多层CSS覆盖构成。移植时合并为一套有顺序的token／壳层／组件／页面层，不直接拷贝旧重写链。页签背景动画和hover不能争夺同一个transform。
- 栅格使用minmax(0,1fr)，工具栏flex-wrap，长ID可折行或提供可访问的完整值；布局问题在尺寸与换行处解决，不能给body加overflow-x:hidden掩盖。
- 桌面折叠侧栏与手机模态导航是两种模式。手机开关的aria-expanded、背景inert、Escape、遮罩关闭、焦点进入和返回一起完成；复用已有合适库时保留它的焦点管理。
- 浅深模式同时更新页面、组件库、浮层、图表、图例和代码区。图表绘图区显式采用透明背景，防止库的深色默认灰底盖住面板。不要让portal到body的弹层漏掉主题。
- 登录界面只提供输入与反馈外观。真实验证结果、权限、会话、设备与安全策略由目标服务确定；不能把演示滑块、前端布尔值或路由作为认证。
- 参考图由虚构数据重新截取，字体跟随截图环境。实现后对照1920桌面、1280中等宽度、768平板、390手机检查，且允许用户浏览器缩放。

## 视觉核对流程与验收表

把规范真正用于实现，需要在目标项目运行后比较画面。至少先完成壳层+一个实际需要的代表页，直接核对并修正后再批量铺其他页面；这不是要求用户审批，也不阻断已授权任务。代码结构正确、测试通过或使用同色不能替代视觉一致性。

| 检查层 | 实际核对内容 | 偏离时先修什么 |
|---|---|---|
| 尺寸口径 | 1920×1080 CSS、100%缩放、DPR记录；图片以相同比例查看 | 先排除参考图像素当CSS、未设置border-box、重复容器padding；不要通过全页缩放补救 |
| 壳层 | 侧栏12外留白、232实宽、顶栏68高、顶栏／正文共同1620上限与左右gutter；顶部间距桌面24／手机16；短屏导航仍可达 | 全局布局与容器，不能每页单独偏移 |
| 顶部控件 | 桌面侧栏内折叠入口／窄屏顶栏导航入口、紧凑面包屑、搜索及快捷键、状态胶囊、主题／刷新、头像用户名的顺序、尺寸、间距和实际动作 | 按admin-topbar修共享结构，不能只保留白色容器、裸折叠图标与账号文本；数据状态不能被身份认证文案替代 |
| 页面结构 | 区块顺序、主次列比例、卡数与高度、标题／操作关系 | 先主布局与业务映射，别先纠结小图标阴影 |
| 有色表面悬停可读性 | 蓝色／深色卡头与摘要在移入、按下、键盘聚焦及切换中保持清晰标题和辅助说明 | 执行[表面与前景合同](admin-components.md#clean-admin-surface-contrast)，排除浅卡通用hover与库覆层覆盖渐变；计算实际渐变及混合色对比，不能只检查默认态或移出后的截图 |
| 交互能力与恢复 | 本次搜索／表格／排序／上传／日期等真实生效；保存、断网、校验与恢复状态完整 | 按[交互专项验收矩阵](admin-interaction-quality.md#clean-admin-interaction-delivery)核对请求竞态、失败、取消、部分成功及触摸；缺接口不得伪造保存、进度、续传、撤销或续期 |
| 数据动效选型 | 仪表、业务台历、任务等待仅在对应业务存在时启用，同一职责复用一套状态与运动 | 按[数据动效专项](admin-data-motion.md)先查重；不替换原四色KPI／比例环，不把普通日期输入变台历，不给静态骨架加扫光或假锁屏 |
| 固定轮播入口与环内图标 | 轮播前后箭头固定于视口、不随轨道消失；进度环内图标与环同心 | 按[交互专项](admin-interaction-quality.md)检查每页、过渡、反向、触摸与命中；环心与图标中心横纵偏差≤1 CSS px，百分比独立布局，不用单侧padding避让 |
| 环内数字与单位 | 数值、百分比、角度与仪表SVG圆心共用局部矩形，名称独立排版，不用top百分比猜居中 | 按[环形读数合同](admin-data-motion.md#clean-admin-compact-gauges)测数字行盒中心与圆心，横纵偏差各≤1 CSS px；数位、单位、空值、缩放和移动端变化不推高或压低 |
| 连续展开与补位 | 内容卡、分组清单及热力图详情条保持身份、焦点和真实数据，快速反向不闪烁或错位 | 按[逐帧验收](admin-interaction-quality.md#clean-admin-interaction-review)实测主卡与摘要换位、勾选后邻行补位、热图底栏向上覆盖及图标归位，检查焦点与减弱动态，不改标准KPI或用固定大高制造空洞 |
| 页内导航与工具按钮防挤压 | 配置目录普通短名称／说明横排，图标／正文／箭头列清楚；普通工具按钮内部同一行、同组同高 | 按[页内导航](admin-navigation.md#clean-admin-page-menu-layout)与[工具按钮](admin-components.md#clean-admin-toolbar-layout)核对嵌套窄容器及200%缩放；禁止单字竖列、图标文字箭头三层堆叠，空间不足转上下布局／整组动作换行，不缩字或裁切蒙混 |
| 密度 | 页面26／30、说明12、控件34／38／42档、表格44／56／64档 | 共享字级／尺寸，不能一页修一批随机数 |
| 信息对齐与长内容 | 详情键值起点、数字单位基线、文件首尾识别、同排同类卡片操作底线 | 按组件排版合同核对长短内容、完整值入口和复制值；不得靠空格、固定正文高度或截断关键后缀凑齐 |
| 等高面板的四向空间与密度 | 并排图表／进度环／排行／列表外框等高、标题和正文起点对齐，顶部、底部、左右及内部无可消除的大片留白 | 按[等高面板空间合同](admin-workbench.md#clean-admin-equal-panel-density)先收紧较高侧、协调共同高度和真实绘图区；检查四向距离及图形可见范围，排除居中转移空白／撑大gap／推远页脚／假数据；列表另按[记录密度](admin-workbench.md#clean-admin-equal-list-density)协调，稀疏态如实、单列自然高度 |
| 内容分组与层次 | 标签归属、组内外间距、细线／子面／嵌套圆角、低频条件摘要 | 不重复套主卡；高级条件收起后有启用摘要，错误所在分区可见；明确尺寸不被通用词汇覆盖 |
| 品牌与导航控制 | Logo与标题横排垂直居中、品牌组左右留白对称；桌面折叠按钮在侧栏内且折叠后可展开 | 长名／无副标题／窄栏／断点都核对；折叠时标题和竖线一并消失且无占位；菜单蓝色背景及底部图标入口宽高相等、左右等距、整列共轴，清掉隐藏文字的列／gap／缩进；收起后组内10px、跨组16px且不叠加旧margin，短屏滚动不压缩间距；桌面顶栏不重复放折叠按钮，窄屏保留导航入口 |
| 菜单图标辨识 | 不同功能／目标的菜单有可区分轮廓或服务标记，展开／收起／移动抽屉使用同一稳定映射 | 按[图标辨识规范](admin-components.md#clean-admin-sidebar-icon-identity)排除整组同一钥匙／上传箭头；颜色与Tooltip不替代图形区分，浅深／选中态仍可辨，图标盒、线宽及居中一致 |
| 当前菜单表面质感 | 蓝渐变共享底面、白色前景、11圆角、轻高光与短影；未选hover独立浅色面 | 按[选中材质合同](admin-components.md#clean-admin-sidebar-selected-surface)核对最终背景、字体及共享几何；清理旧浅蓝选中面；白色前景同进度裁切，不能提前整项变白；展开／收起／移动／浅深及反向均检查 |
| 按钮与菜单文字质感 | 菜单桌面12px／550／18px行高、移动14px／550／21px；普通操作12px／500、移动14px／500；状态不另加粗 | 按[控件排版合同](admin-components.md#clean-admin-control-typography)查真实中英文字体、内部b／strong、行高和字距；不能默认700、白字描边或缩放变细；选中与未选字宽／基线稳定，触区增大不等于字号翻倍 |
| 选中切换视觉同步 | 主侧栏蓝渐变＋同覆盖白字，未选浅色hover独立；02分段白色共享底面、深字 | 按[切换同步合同](admin-navigation.md#clean-admin-selection-sync)在同一手动触发下核对中间帧、快速反向、键盘和异步失败；420ms点击与自动扫描分别比较，减弱动态直接到同一合法状态 |
| 输入焦点与面板间距 | 输入聚焦只改原1px边框颜色，不加粗或新增轮廓；独立卡片横向和上下均留20／紧凑16px，手机14／12px | 排除内外套框、双焦点环、负margin和相邻圆角贴边；说明卡与下方表格也须留间距，实测外框边缘，不以内部padding代替，不只加上边距；保留可见键盘焦点 |
| 业务卡内距与提示条 | 桌面基础内距20px、紧凑／窄屏16px；末条到提示条12–16px；整块色面与正文齐边 | 按[卡内边距规范](admin-components.md#clean-admin-card-insets)分段测量，检查色面外缘与内边框间的实际距离，长文案和等高列表需实测 |
| 侧栏状态记忆 | 手动收起／展开持久保存，刷新／强刷／直接进入后台路由保持原状态，首屏即应用 | 按[状态记忆合同](admin-components.md#clean-admin-sidebar-persistence)核对首帧宽度与aria-expanded；移动抽屉独立，不覆盖桌面偏好；检查false／无效值与存储异常 |
| 移动侧栏关闭按钮 | 44×44px触区、18px图标居中，透明无边框、无阴影；触摸及触摸打开后的自动聚焦不留蓝紫外圈 | 按[关闭按钮规范](admin-mobile.md#clean-admin-mobile-close-button)检查按钮／wrapper／伪元素和库ring；键盘保留单条2px内收提示，不强制blur；浅深、开关、按压取消与输入方式切换均实测，桌面样式不变 |
| 登录页脚 | 桌面对齐功能卡左边缘，卡下24px显示产品署名；窄屏在登录卡下20px | 按[登录页脚规范](admin-pages.md#clean-admin-login-footer)核对真实入口、换行、短屏滚动及表单错误态 |
| 登录滑动验证 | 账号密码格式通过后弹滑动拼图，352px面板、320:180清晰图、50px轨道与48px滑块，图／轨道同宽、无外扩蓝环 | 按[完整登录合同](admin-pages.md#clean-admin-login-slider)核对真实挑战→验证凭证→登录、鼠标／触屏／键盘、失败／过期／关闭／晚到响应；不以拖到底或动画判定通过 |
| 高风险删除 | 所有真实删除入口先弹窗确认对象／数量／影响，再完成二级身份认证，服务端通过才删除 | 按[删除合同](admin-components.md#clean-admin-delete-step-up)分开核对弹窗与真实接口；取消／失败／过期／替换对象／重放均不放行，批量部分失败如实；再次确认、输入DELETE或滑动验证不等于再认证 |
| 勾选项点击稳定 | label外点击不改值／不闪标签选区／不重播勾选，控件与关联标签各一次切换 | 按[点击稳定合同](admin-components.md#clean-admin-checkbox-click-stability)逐帧查单击／双击／连击、无关空白与其他字段、Space／Tab；保留正文复制，不全局禁选或消除键盘焦点 |
| 同行控件等高 | 输入／搜索／数字步进器／下拉／带框选项与同行操作按钮使用同一高度档，真实外框顶底对齐 | 按[同行合同](admin-components.md#clean-admin-control-row)检查实际wrapper、内层min-height、重复padding及step按钮；标签／help不挤偏控件，focus／error不改变尺寸 |
| 字段内垂直对齐 | 单行搜索／输入／Select的placeholder、已填值与前后缀、清除及箭头共用垂直中心线，文字左对齐 | 按[字段对齐合同](admin-components.md#clean-admin-field-alignment)检查中文／英文／数字、空值→输入→清空、各尺寸及缩放；不单独偏移占位字，不将Textarea与框外帮助强制居中 |
| 光标与验证码格 | 空框聚焦的原生caret跟随居中的文字行；分格数字与自绘caret在格内双轴居中，失焦不闪、填满不冒出额外光标 | 按[光标对齐合同](admin-components.md#clean-admin-caret-alignment)实际检查输入／删除／粘贴／回填及错误态；自绘caret中心偏差≤1 CSS px，上下留白差≤2px；捕获可见帧，不能只验空框或外壳 |
| 表面 | bg／panel／line、圆角按职责、轻阴影、主按钮渐变 | token与组件variant；不得加巨型hero、大片玻璃或高饱和蓝面替代 |
| 组件细节 | 侧栏各组彩色短竖线、彩色线框图标与浅色底座，分隔线、ID复制、徽标、字段标签／help／后缀、普通摘要与大KPI差别 | 当前共享组件，不给每实例写补丁；检查default／hover／active时分组色与白色选中态不混用 |
| 装饰 | KPI线框图标、背景环、星芒、短色条、浅蓝能力面／淡紫数量面 | 装饰层与前景层分开，装饰不盖字、不抢点击 |
| 指标卡颜色与入口 | 四色115deg的两端值及实际computed background；右上圆箭头默认、悬停、键盘与点击目标 | 排除旧主题覆盖、整卡黑蒙层／brightness与错用tone名称；恢复圆形跳转入口及200ms旋转，不能只画装饰箭头 |
| 页头箭头展开按钮 | 38px与主按钮等高、间隔8px、短标签按实宽收拢；14px图标盒内是无横杆细白右折角 | 按[完整动效规范](admin-motion.md#clean-admin-arrow-reveal)核对纯蓝内面、1px蓝外框、4px面板色间隔与动效中间帧；蓝块300ms、三点和白字180ms，验收快速反向、键盘、禁用和减弱动态 |
| 状态 | hover／press／focus／disabled／busy／success／error、选中与只读 | 用同一动作实际操作，截必要状态，确认尺寸不跳动 |
| 动画 | 箭头铺底、三点、数字、共享滑块、折叠反向、循环停止、卸载清理 | 逐项按动效规范检查；不从单帧推断正确时序 |
| 参考动效还原与编排 | 固定锚点、运动层、共享进度、图形、路径、遮挡与节奏一起核对 | 执行[编排与还原验收](admin-motion-direction.md#clean-admin-motion-direction-review)，逐个变体检查中间、翻面、收尾及返回；不以相似终态或展示片参数覆盖后台合同 |
| 内容压力 | 长菜单／字段／文件名、四位数、空数据、错误、超长帮助 | 换行、min-width、局部滚动与状态语义，不裁切关键字段 |
| 响应式 | 按[移动专项](admin-mobile.md)逐页检查320／390／430、768、断点边缘、横屏／短屏、缩放与触摸 | 专用导航抽屉头体脚不挤压、无残留hover／桌面按钮；表格仅局部横滚，表单／图表／浮层／底部操作可达，真机与模拟结果分开记录 |
| 滚动条 | 页面／侧栏／表格／浮层的粗细、配色、边界、横纵滚动与首尾可达性 | 按滚动条规范检查实际viewport，轨道融入表面、不越过圆角、不遮挡操作、不制造重复滚动；高对比度尊重系统 |
| 主题 | 深色页面、body portal浮层、图表、禁用字与焦点 | 所有库主题映射和实际对比，不只改body背景 |
| 图表提示 | 分组柱默认[逐柱命中](admin-workbench.md#clean-admin-bar-item-tooltip)，环图逐扇区，趋势按日期；数值／单位／色标来自同一数据 | 同组蓝柱／青柱分别显示一项，空隙不触发整组；实测当前数据锚点与尖端距离默认6px、正常4–8px，键盘／触摸可分别读值 |
| 气泡箭头接缝 | 尖角可辨，两条斜边连续接回外框，填充覆盖根部边线 | 放大核对四向与浅深，尤其环下方顶边必须有朝上尖角，根部及两肩无内线、白缝或单独边框缺口 |

参考可见区块的高宽、边距和字号有明确值时按数值核对；长真实内容可以自然增高。字体抗锯齿与业务文案不同，不要求整屏像素哈希相同，也不能用“文案不同”掩盖固定控件尺寸、导航结构与背景材质变化。自动视觉差异只能辅助定位，仍要实际打开截图判断。

在任务结果里简要列出本次页面及状态，使用“匹配／有意调整／待修正／未验证”。有意调整写业务或设备原因；能修的偏差直接继续修，不把明显偏离留作建议。不能启动项目或没有拿到截图时，明确“规范已接入，实际画面未验证”；不得声称“完全复刻”。比较与调试图用外部临时目录，保留仅在用户需要交付时。

### 常见偏差与纠正提示词

```text
当前结果只匹配蓝白颜色，尚未匹配这套后台。先停止增加装饰或业务组件，
读取admin-design、当前admin-pages章节和admin-components，打开对应高清图。
检查是不是把DPR2当CSS尺寸、给正文重复加padding、套用组件库大号默认，
或把所有panel圆角都设24。按壳层→页面区块→密度→控件状态→装饰→动效
顺序修正目标项目的共享实现，再回到同视口截图比较。
保持真实业务内容与功能，不复制演示数字，不为匹配截图固定文本高度。
把每项剩余差异和证据说明清楚；没实际看过运行截图不能说已复刻。
```
