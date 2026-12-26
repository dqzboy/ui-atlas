# 清爽蓝白后台：页内彩色菜单与分段筛选

主侧栏的精确组色见[组件规范](admin-components.md#clean-admin-sidebar)。本文件用于设置目录、资料导航、页内模块菜单，以及记录范围／状态等分段筛选；按[基础设计](admin-design.md)的token与[动效规则](admin-motion.md)实现。页内菜单的逐项配色是本风格按需扩展的约定，不声称所有参考页面已有逐像素原稿。

<a id="clean-admin-page-menus"></a>

## 页内菜单必须保留分类色

彩色视觉延续到页面内部，不只停在主侧栏。配置目录、个人中心子导航、模块入口等带图标菜单，按实际职责配置稳定的item tone；默认状态有彩色线框图标与浅色底座，不能全设为muted灰色或默认蓝。相同业务项在不同页面复用相同tone；新增项从下表按职责分配，不按数组序号随机循环，重排与过滤后颜色不变。

| tone | 图标／强调色（浅色主题） | 浅色底座 | 可映射职责示例 |
|---|---|---|---|
| blue | #2478ff | #edf4ff | 基本信息、总览 |
| violet | #9860c1 | #f4f0fa | 资源、内容、分发 |
| cyan | #2192a7 | #edf8fa | 用户、接入、通信 |
| mint | #287553 | #eff8f2 | 数据、同步、保存策略 |
| amber | #bd7351 | #fff7e9 | 运营、任务、推广 |
| rose | #c34b67 | #fff0f5 | 安全、权限、需注意的策略 |

这是分类色，不表达成功／失败；破坏性动作仍遵守Danger语义。深色保留tone区别，底座映射tint主题，必要时将图标适配为blue #88baff、violet #cf93f0、cyan #8ed5df、mint #8cd6ac、amber #e6bc7f、rose #f3a4b1，再核对实际对比。不能使用低透明度整块菜单实现浅色，把文字也一起变淡。

目录组标题：11–12px、text-soft／muted，可在标题前复用4×10短竖线；用该组tone，不能每组全灰。普通带说明菜单行采用58px起高、padding10 12、列32px minmax(0,1fr) 12px、gap10、圆角10；图标底座32×32／圆角9、内部17px线框，标题13／550、说明12／1.5，末尾12px箭头。较宽设置目录可用36px底座、14px标题；同一目录使用同一档，长说明自然换行，不照着放大的截图把菜单行做成巨型卡。

默认无整行底色；hover浅蓝面，保留item图标色；当前项tint-blue底、accent-link标题、白／panel图标底座，图标仍保留该项tone；说明保持muted、右箭头accent-link。当前项还需aria-current或aria-selected与实际路由／面板同步，不能只换颜色而内容不切换。focus-visible为2px可见环；disabled不跳转、不hover、不只靠透明度说明原因。页内选中面是浅蓝，与主侧栏的蓝色渐变选中面区分。

切换独立页面用真实链接；同页切换面板使用具有正确键盘行为的Tabs／按钮导航；跳到设置分区则用真实锚点并处理当前分区。语义按任务确定，不因为都“长得像菜单”就全部套role=menu。保留表单草稿、焦点、滚动与实际保存语义；长配置表需要目录导航时才加入，不能给每张小表单再包一层左菜单。

```css
.admin-page-menu { --item-ink:#2478ff; --item-tint:var(--tint-blue); }
.admin-page-menu[data-item-tone="violet"] { --item-ink:#9860c1; --item-tint:var(--tint-purple); }
.admin-page-menu[data-item-tone="cyan"] { --item-ink:#2192a7; --item-tint:var(--tint-cyan); }
.admin-page-menu[data-item-tone="mint"] { --item-ink:var(--green); --item-tint:var(--tint-green); }
.admin-page-menu[data-item-tone="amber"] { --item-ink:#bd7351; --item-tint:var(--tint-amber); }
.admin-page-menu[data-item-tone="rose"] { --item-ink:var(--red); --item-tint:#fff0f5; }
.admin-page-menu { display:grid; inline-size:100%; box-sizing:border-box;
  grid-template-columns:32px minmax(0,1fr) 12px; align-items:center;
  gap:10px; min-block-size:58px; padding:10px 12px; border:0; border-radius:10px;
  background:transparent; color:var(--text-soft); text-align:start; text-decoration:none;
  transition:background-color 160ms ease,color 160ms ease; }
.admin-page-menu__icon { display:grid; place-items:center; inline-size:32px; block-size:32px;
  border-radius:9px; color:var(--item-ink); background:var(--item-tint); }
.admin-page-menu__icon svg { display:block; inline-size:17px; block-size:17px; }
.admin-page-menu__copy { min-inline-size:0; }
.admin-page-menu__copy b { display:block; font:550 13px/1.5 var(--sans);
  white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.admin-page-menu__copy small { display:block; margin-block-start:4px; color:var(--muted); font:400 12px/1.5 var(--sans); }
.admin-page-menu__arrow { inline-size:12px; block-size:12px; color:var(--faint); }
@media(hover:hover) and (pointer:fine) { .admin-page-menu:hover:not(:disabled):not([aria-disabled="true"]) { background:var(--tint-blue); } }
.admin-page-menu:is([aria-current="page"],[aria-selected="true"]) { background:var(--tint-blue); color:var(--accent-link); }
.admin-page-menu:is([aria-current="page"],[aria-selected="true"]) .admin-page-menu__icon { background:var(--panel); }
.admin-page-menu:is([aria-current="page"],[aria-selected="true"]) .admin-page-menu__arrow { color:var(--accent-link); }
.admin-page-menu:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
.admin-page-menu:is(:disabled,[aria-disabled="true"]) { opacity:.5; cursor:not-allowed; }
:root[data-theme="dark"] .admin-page-menu { --item-ink:#88baff; }
:root[data-theme="dark"] .admin-page-menu[data-item-tone="violet"] { --item-ink:#cf93f0; }
:root[data-theme="dark"] .admin-page-menu[data-item-tone="cyan"] { --item-ink:#8ed5df; }
:root[data-theme="dark"] .admin-page-menu[data-item-tone="amber"] { --item-ink:var(--amber); }
:root[data-theme="dark"] .admin-page-menu[data-item-tone="rose"] { --item-ink:var(--red); --item-tint:color-mix(in srgb,var(--red) 10%,var(--panel)); }
:root[data-theme="dark"] .admin-page-menu[data-item-tone="mint"] { --item-ink:var(--green); }
@media(prefers-reduced-motion:reduce) { .admin-page-menu { transition:none; } }
```

结构为菜单入口下的`.admin-page-menu__icon`、`.admin-page-menu__copy`（含b与small）与`.admin-page-menu__arrow`。每个入口设置data-item-tone，图标与纯装饰箭头aria-hidden；链接禁用时仅aria-disabled不够，还须在目标项目阻止导航或呈现说明文字。小屏目录可变为上方可展开导航或可滚动列表，保留分类色、完整名称与当前项，不能挤压右侧表单。

<a id="clean-admin-page-menu-layout"></a>

## 页内导航防挤压：外层列宽与内部文字列同时验收

配置分类／资料子导航采用正常横向文字阅读，**禁止菜单名或“参数”等短说明被挤成每行一个汉字的竖长条**。这与用户主动收起的主侧栏不是同一种状态；不能因为页内空间不足，擅自把分类菜单变成窄图标栏。仅凭截图不推定具体原因，接入时检查实际Grid轨道、Flex收缩、按钮内部wrapper及全局样式。

- 桌面页内目录通常216–256px宽（本节片段216–248px），正文为minmax(0,1fr)，组间gap18px；这是新组合的默认值，已有文档目录256px、用户中心228px等明确专用值优先。Flex实现时目录不参与压缩；不能让正文的长ID、表格或控件反向挤瘪导航。正文及其必要嵌套容器min-inline-size:0，长表格／代码只在自身区域滚动。
- 导航入口占满可用列宽，不能让button的shrink-to-fit、固定窄宽、max-width或库内wrapper把文字列挤成十几像素。正常菜单为图标固定列＋可伸缩文字列＋可选箭头列；“参数”等辅助说明位于文字列下方，不另建一条逐字换行的窄列。没有箭头时移除对应元素及空轨道，不留下虚假留白。
- 2–8字普通名称默认一行完整显示；标题不继承word-break:break-all、overflow-wrap:anywhere、竖向writing-mode或固定字符宽度。超长名称先检查并修正布局，确实超过合理列宽才尾省略并提供本套自定义Tooltip／键盘与触屏完整查看入口；不能用省略号掩盖普通短名称也放不下的问题。较长说明按完整词句自然换行，允许行高增长，不强制单行或裁掉关键业务含义。
- 按当前组件的实际可用宽度切换布局；当目录＋间距＋可读正文放不下（默认容器约880px以下）时，将目录放到正文上方，保留完整名称、分类色和真实选中态，可采用现有的可展开导航。无需依靠浏览器整体变窄才触发；嵌套面板、侧栏展开和200%缩放也要适配。不能靠缩小字号、整页缩放或body横向裁切维持两列。
- 导航滚动条只在内容确实溢出时出现，位于容器内且不侵占文字列；恢复宽度后，菜单不保留错误的单字列宽或多行高度。选中与hover不能改变列宽、padding或字重而制造跳动。

以下是目标项目可映射的最小外层结构：`.admin-page-layout-container`包住`.admin-page-layout`，后者依次包含`.admin-page-directory`和`.admin-page-content`；菜单放入目录，业务表单放入正文。断点按实际内容调整，菜单本身继续复用上方片段，不能只有外框宽而内部wrapper仍窄。

```css
.admin-page-layout-container { min-inline-size:0; container:admin-page-layout / inline-size; }
.admin-page-layout { display:grid; grid-template-columns:minmax(216px,248px) minmax(0,1fr);
  align-items:start; gap:18px; min-inline-size:0; }
.admin-page-directory, .admin-page-content { min-inline-size:0; }
.admin-page-directory .admin-page-menu { writing-mode:horizontal-tb; }
@container admin-page-layout (max-width:880px) {
  .admin-page-layout { grid-template-columns:minmax(0,1fr); gap:14px; }
}
@media(max-width:960px) {
  .admin-page-layout { grid-template-columns:minmax(0,1fr); gap:14px; }
}
```

验收1920／1280／768／390视口与桌面内嵌700px容器、长中文／英文名称、200%缩放、侧栏展开／收起、浅深主题及有无滚动条。普通短名称和“参数”必须横排，图标／标题／说明不互相挤压；正文不过界，窄容器确实转上下布局且导航可操作。截图中的单字竖列属于阻断交付的布局错误，不能以数据功能正常、外框宽度正确或全局未溢出判定通过。顶部“更多工具”一类入口同时按[工具按钮防挤压合同](admin-components.md#clean-admin-toolbar-layout)核对。

<a id="clean-admin-segmented"></a>

## 分段筛选：浅蓝轨道与蓝色共享滑块

下表为桌面基线。[移动控件](admin-mobile.md#clean-admin-mobile-controls)每项至少44×44，轨道含边框与内距最少54高。空间不足只横滚轨道，当前项完整露出；不要把整组压回38高或随意改成下拉。

“日常记录／已归档／全部记录”“全部／有效／已撤销／已解除”等是一组选值，使用本节样式；它们是同一个内容区域的范围或状态筛选。每组可使用radiogroup＋radio语义；切换到另一独立内容面板才用Tabs，执行导出／删除才是Menu。分段组选中使用同一套蓝色，不把每个选项都做成四色指标卡。

| 部位 | 精确默认值与状态 |
|---|---|
| 外轨道 | inline Grid等宽N列、padding4、1px workspace-blue-line边、圆角11、min-height38、背景accent 7%混panel |
| 单项 | min-height28、左右padding12、gap6、无边无单独背景、圆角7、11px／500、未选accent-link；手机左右8 |
| 共享滑块 | 仅一个、left/top/bottom4、宽(轨道padding box−8)/N、圆角7、1px #2675ef边、180deg #3484ff→#1764e7；外影0 2 6 rgba(31,101,225,.2)、内白20%高光 |
| 选中 | 标签、图标与计数白色，hover／按下／focus-visible仍白；滑块以自身宽度translateX(index×100%)，280ms cubic-bezier(.2,.75,.25,1)。文字不能单独做160ms颜色过渡；按[切换同步合同](#clean-admin-selection-sync)让白色前景与滑块覆盖范围同步 |
| 聚焦 | 当前选项2px accent outline、offset2；每组只有一项tabindex0，焦点与选中视觉是两个状态 |
| 计数 | 可选10px、padding1 4、圆角4；默认text6%混透明，选中白字／白18%底；未知不显示，0保留 |
| 不可用 | 该选项disabled、禁选、跳过键盘循环、.5透明度；整组不可用时没有假选中且显示原因 |
| 减弱动态 | 保留真实选中值，滑块和文字无过渡，点击不等待动画 |

桌面筛选组在工具栏内与38px搜索、主次操作垂直居中、gap12–16。不同组可独立占一行；窄屏先让工具栏换行，单组仍放不下时在自己的横向滚动容器中滚动，不让radio在两行间换位而滑块仍按单行计算。不改变相邻搜索框高度，不能给每个选项都加独立蓝边或把默认项做成白底Tab。

选中样式以蓝色渐变底、白色标签为准，浅色与深色主题一致。指针移入当前项、按下和键盘聚焦都不能把文字变蓝；未选项才应用蓝色文字的hover规则。不要给整组直接套普通文字按钮的hover变蓝样式。接入组件库时同时检查内部label、图标与计数的实际computed color，移除冲突的子元素颜色或在该组件作用域中覆盖，让标签和图标继承当前项颜色；保留focus-visible焦点环。不能只把选中规则放在hover后面：还要检查选择器优先级、样式层和库的状态类，避免高优先级hover再次盖住白字。

<a id="clean-admin-selection-sync"></a>

### 切换同步合同：滑块没到，文字不能先变白

这是视觉时序要求。共享蓝色滑块从旧选项移动到新选项时，不能先更新新按钮的白色文字／图标，再等待滑块到达；也不能先清掉旧项颜色，再补回未选色。任何“蓝块仍在左侧、右侧文字已白”的中间帧都判定失败。

1. `value`、`aria-checked`、筛选结果和roving tabindex在一次状态提交中更新，不能用定时器分两帧修改。禁止对标签／图标使用`transition:color`、`transition:all`、opacity补间或先加`.active`再等滑块动画；禁止用`setTimeout`、下一帧或`transitionend`延迟补白字。
2. **无滑块动画时**，背景、文字、图标、计数在同一提交中直接切换，`transition:none`；这是减弱动态和不支持同步裁切时的安全回退。
3. **保留滑块动画时**，文字必须与滑块的可见覆盖范围绑定，而不是与目标索引瞬间绑定。推荐同一标签的双层文本：底层始终是未选蓝字，顶层白字使用共享indicator的几何范围做`clip-path`／mask；滑块和白字裁切使用同一`--segment-index`、同一280ms曲线、同一方向及RTL镜像。图标和计数也必须同步，不能只处理文字。
4. 不能用整项白色背景、整组opacity、filter、闪烁或透明文字遮盖错位。滑块在中间位置时，旧项和新项都保持可读，白色覆盖边缘不能露出半截字形或白缝。组件库无法安全实现双层裁切时，直接采用无动画同步切换。
5. 快速点击、左右反向、方向键和异步筛选失败时，取消旧动画与旧回调，从当前可见位置反向或回到当前值；不能让上一项白字晚到或覆盖新状态。`prefers-reduced-motion`直接采用无动画切换。

逐帧验收起始帧、约80／160ms中间帧和结束帧，同时记录indicator的实际left／transform、按钮computed color、图标／计数颜色、`aria-checked`与真实筛选值。不能出现“滑块还在旧项，目标文字已白”或“滑块已到目标，文字仍残留旧色”。只检查动画结束截图、只看aria属性或只看蓝块存在都不算通过。

**选中底色不能因hover消失：**轨道背景在底层，共享indicator为z-index:0，透明按钮及文字为z-index:1；indicator不使用负层级。按钮的default／hover／active／focus-visible都保持透明，不继承普通次按钮、文字按钮或组件库的白色／浅灰hover底，不用整项opacity、filter或遮罩把蓝底洗淡。库的::before／::after若提供额外hover覆层，在该分段组件内移除或改为不遮挡滑块的反馈；不要全局删除按钮伪元素。只有indicator绘制蓝色选中底，切换中及终态都保持可见。选中项移入后出现“浅底白字”、移出又恢复蓝底属于错误，不能以文字仍为白色判定通过。复制到组件库时检查实际绘制与层叠优先级，修正冲突规则，不用全局!important补丁。

```html
<div class="admin-segment-scroll">
  <div class="admin-segmented" role="radiogroup" aria-label="记录范围" style="--segment-count:3;--segment-index:0">
    <span class="admin-segmented__indicator" aria-hidden="true"></span>
    <span class="admin-segmented__ink" aria-hidden="true">
      <span>日常记录</span><span>已归档</span><span>全部记录</span>
    </span>
    <button type="button" role="radio" aria-checked="true" tabindex="0" value="daily">日常记录</button>
    <button type="button" role="radio" aria-checked="false" tabindex="-1" value="archived">已归档</button>
    <button type="button" role="radio" aria-checked="false" tabindex="-1" value="all">全部记录</button>
  </div>
</div>
```

```css
.admin-segment-scroll { max-inline-size:100%; min-inline-size:0; overflow-x:auto; padding:4px; }
.admin-segmented { position:relative; isolation:isolate; display:inline-grid;
  grid-template-columns:repeat(var(--segment-count),1fr); inline-size:max-content;
  min-block-size:38px; padding:4px; border:1px solid var(--workspace-blue-line); border-radius:11px;
  background:color-mix(in srgb,var(--accent) 7%,var(--panel)); }
.admin-segmented__indicator { position:absolute; z-index:0; left:4px; top:4px; bottom:4px;
  inline-size:calc((100% - 8px) / var(--segment-count));
  transform:translateX(calc(var(--segment-index) * 100%)); border:1px solid #2675ef; border-radius:7px;
  background:linear-gradient(180deg,#3484ff,#1764e7);
  box-shadow:0 2px 6px rgb(31 101 225 / .2),inset 0 1px 0 rgb(255 255 255 / .2);
  transition:none; pointer-events:none; }
.admin-segmented > button { position:relative; z-index:1; display:inline-flex; align-items:center; justify-content:center; gap:6px;
  min-inline-size:0; min-block-size:28px; padding:0 12px; border:0; border-radius:7px;
  background:transparent; color:var(--accent-link); white-space:nowrap; font:500 11px var(--sans);
  transition:none; }
.admin-segmented > button:is(:hover,:active,:focus-visible) { background:transparent; }
@media(hover:hover) and (pointer:fine) { .admin-segmented > button[aria-checked="false"]:hover:not(:disabled) { color:var(--accent-strong); } }
.admin-segmented > button[aria-checked="true"],
.admin-segmented > button[aria-checked="true"]:is(:hover,:active,:focus-visible) { color:#fff; }
.admin-segmented > button :is(.admin-segmented__label,svg) { color:inherit; }
.admin-segmented > button:focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
.admin-segmented > button:disabled { opacity:.5; cursor:not-allowed; }
.admin-segmented small { padding:1px 4px; border-radius:4px; background:color-mix(in srgb,var(--text) 6%,transparent); font-size:10px; }
.admin-segmented [aria-checked="true"] small { color:#fff; background:rgb(255 255 255 / .18); }
@media(max-width:960px) {
  .admin-segmented > button { min-inline-size:44px; min-block-size:44px; padding-inline:8px; font-size:13px; }
}
.admin-segmented__ink { display:none; }
@supports selector(:has(> span)) and (clip-path:inset(0 round 7px)) {
  @media(prefers-reduced-motion:no-preference) {
    .admin-segmented:has(> .admin-segmented__ink):has(> [aria-checked="true"]) {
      --slide:280ms cubic-bezier(.2,.75,.25,1);
      --cell:calc(100% / var(--segment-count));
      --start:calc(var(--cell) * var(--segment-index));
    }
    .admin-segmented:has(> .admin-segmented__ink) > .admin-segmented__indicator {
      transition:transform var(--slide,0s);
    }
    .admin-segmented:has(> [aria-checked="true"]) > .admin-segmented__ink {
      position:absolute; inset:4px; z-index:2; display:grid; pointer-events:none; user-select:none;
      grid-template-columns:repeat(var(--segment-count),minmax(0,1fr));
      clip-path:inset(0 calc(100% - var(--start) - var(--cell)) 0 var(--start) round 7px);
      transition:clip-path var(--slide); color:#fff;
    }
    .admin-segmented__ink > span { display:flex; align-items:center; justify-content:center;
      gap:6px; white-space:nowrap; font:500 11px var(--sans); }
    .admin-segmented__ink small { color:#fff; background:rgb(255 255 255 / .18); }
    .admin-segmented:has(> .admin-segmented__ink) > button[aria-checked="true"]:is(:hover,:active,:focus-visible),
    .admin-segmented:has(> .admin-segmented__ink) > button[aria-checked="true"] { color:var(--accent-link); }
    .admin-segmented:has(> .admin-segmented__ink) > button[aria-checked="true"] small {
      color:inherit; background:color-mix(in srgb,var(--text) 6%,transparent);
    }
  }
  @media(max-width:960px) { .admin-segmented__ink > span { font-size:13px; } }
}
```

示例使用等宽LTR选项。白色层与真实按钮必须由同一数组同时渲染，包含相同文案、图标与计数，禁止复制交互节点或ID。白色层不接受指针、焦点及读屏，按钮层保留蓝字，实测时同时检查两层的文字位置和当前裁切范围。若项目不能保持两层像素对齐，移除整个 `__ink` 节点以启用无动画回退。RTL同时镜像位移与裁切左右边界。

在目标组件内绑定唯一value：click即时更新筛选值、aria-checked、roving tabindex与segment-index，再触发真实筛选；不能只移动蓝块。左右键循环跳过disabled，Home／End选首尾可用项，移动后焦点同步；从Tab进入当前项，再次Tab离开整组。初始值失效时选第一个有效项并同步实际model，不能只画首项蓝块；无可用项时隐藏indicator。options变动重新计算N和index，不复用旧索引。

已有框架组件可采用下列无依赖算法映射事件，不必另建前端文件：

```js
// options包含稳定value与disabled；调用方同步实际模型并触发筛选。
function resolveSegment(options, value, key, direction = 'ltr') {
  const enabled = options.filter(option => !option.disabled);
  if (!enabled.length) return null;
  let index = enabled.findIndex(option => option.value === value);
  if (index < 0) index = 0;
  if (key === 'Home') index = 0;
  else if (key === 'End') index = enabled.length - 1;
  else if (key === 'ArrowLeft' || key === 'ArrowRight') {
    const step = (key === 'ArrowRight' ? 1 : -1) * (direction === 'rtl' ? -1 : 1);
    index = (index + step + enabled.length) % enabled.length;
  }
  const selected = enabled[index];
  return { value: selected.value, index: options.findIndex(option => option.value === selected.value) };
}
```

方向键仅在上述键触发时preventDefault；未处理的键保持浏览器行为。焦点切到新radio后只滚动本组容器以露出目标，不拉动整个页面；RTL布局的indicator锚点与位移方向同时镜像，不能只反转键盘箭头。静态示例按LTR布局。

记录范围与状态是两个独立维度，保留两个真实筛选值，组合条件、计数、分页和URL按目标项目现有规则同步；筛选变化后按实际产品回到有效页，不把“归档”变成真正移动／删除记录的操作。请求异步时旧结果不能覆盖新选择，busy反馈局限当前数据区，不阻止用户改选。

## 可直接执行的菜单与筛选提示词

```text
本项目的页内配置目录、资料导航、模块菜单都沿用清爽蓝白风格的分类色。
为每个菜单项配置稳定tone，默认有彩色线框图标和浅色底座；分组标题前短
竖线有对应色，不能只给主侧栏上色、页内全部灰色。按本文件处理hover、
当前项、focus、禁用和小屏导航，保持真实页面／锚点／面板切换语义。
记录范围与状态筛选使用浅蓝圆角轨道+蓝色渐变共享滑块，38高/4padding/
11外圆角/7内圆角/11字，选中白字、未选蓝字，280ms指定曲线。当前项hover、
按下、键盘聚焦都保持白色标签/图标/计数；hover蓝字只用于未选项，排查库的
内部label与通用button:hover覆盖，浅深主题均实测。
选中项hover不能出现白色/浅灰底；所有按钮表面保持透明，共享蓝色滑块z=0、
按钮文字z=1，排查组件库hover背景及伪元素覆层，不能遮住滑块或洗淡整组。
不要用下划线Tabs、每项独立蓝边或四个不同色块替代。完整实现点击、方向键/Home/End、
单Tab入口、禁用跳过、计数、无效初始值与动态选项，视觉和实际value一致。
筛选改变真实数据与分页；保持搜索、范围与状态的组合，不仅移动蓝色背景。
```

验收时实际操作带计数与不带计数的分段组：选中→鼠标移入→按住→移出，以及Tab聚焦、方向键切换。在浅色／深色下核对选中按钮及内部标签、图标、计数均为白色，未选项仍为蓝字；切换后旧项恢复未选色、新项保持白字。禁用项不响应hover，减弱动态下状态仍立即更新。图中蓝底蓝字属于错误状态，不能作为风格变体保留。

背景验收与文字验收分开：在上述状态下实际截图查看选中区是否仍为指定蓝色渐变，同时检查按钮computed background为透明、indicator有非零尺寸且未被隐藏或覆盖。不能只查indicator的background-image属性：即使属性正确，上层浅色按钮面仍可能盖住它。逐帧查看快速来回切换，确认蓝色滑块持续可见、没有在hover时变白、文字无淡出；滑块移动经过未选标签时，也检查可读性，不能只验动画结束的一帧。
