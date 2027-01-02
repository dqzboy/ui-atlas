# 清爽蓝白后台：页内彩色菜单与分段筛选

**视频更新入口：**先按[28项视频合同](admin-video-motion.md)查重并读取对应动作细则；实际布局尺寸优先，禁止照搬放大演示。蓝白侧栏使用[蓝渐变选中、独立浅色hover与平滑滑动](admin-sidebar-motion.md)，其余风格壳层保持。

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

默认无整行底色；hover浅蓝面，保留item图标色；当前项tint-blue底、accent-link标题、白／panel图标底座，图标仍保留该项tone；说明保持muted、右箭头accent-link。当前项还需aria-current或aria-selected与实际路由／面板同步，不能只换颜色而内容不切换。focus-visible为2px可见环；disabled不跳转、不hover、不只靠透明度说明原因。页内业务目录保持本节分类色；主侧栏按admin-sidebar-motion的蓝渐变选中面／独立浅色hover，分段按保留02号实现。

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

## 分段筛选：最新02号共享底面

分段选项的局部外观与动作统一采用[最新18组](admin-lumen-motion.md)02号及[原生参考](templates/admin-lumen/index.html)。读取`.seg / .track / select / sweep`；旧浅蓝轨道＋蓝渐变白字280ms实现与CSS已删除。普通页面目录及业务壳层仍保持本文件其他章节，不因此改成预览白底。

一个共享indicator按实际选项offsetLeft／Top／Width／Height移动，padding4、圆角16、按钮13字、源码420ms曲线。真实选项可变宽，字体加载／resize后重新测量，不按固定N等分猜位置。浅色主题共享底面为白色，选中字#067ad9、其余字#18191d，源码轻阴影；不加旧白字覆盖层。

数据仍只有一个value。方向键／Home／End按选项顺序，只有当前项进入Tab，跳过disabled；首次值无效时选择首个有效项或明确空态，不能视觉选中而实际无值。计数、动态选项与真实筛选／分页同源，按业务保留组合条件。移动触区可扩大，但图标文字比例不擅改。

<a id="clean-admin-selection-sync"></a>

### 共享底面与文字同步

hover不等于提交选择；按[迁移合同](admin-lumen-motion.md#admin-lumen-migration)区分手动select与自动sweep，同一触发方式下对照。高亮从当前可见矩形接续，快速反向不先归位。分段的浅色底面用深字；主侧栏则按蓝面覆盖同步白字，未覆盖不白，hover浅面用深色／强调色；定位层与运动层分开，不淡出整组文字。减弱动态直接到同一合法值。核对初始／hover／press／focus／selected／disabled、长标签、计数、浅深和窄屏，实际中间帧清晰无闪。

## 可直接执行的菜单与筛选提示词

```text
本项目的页内配置目录、资料导航、模块菜单都沿用清爽蓝白风格的分类色。
为每个菜单项配置稳定tone，默认有彩色线框图标和浅色底座；分组标题前短
竖线有对应色，不能只给主侧栏上色、页内全部灰色。按本文件处理hover、
当前项、focus、禁用和小屏导航，保持真实页面／锚点／面板切换语义。
记录范围与状态筛选执行admin-lumen-motion.md最新02号，直接读取对应源码后移植
白色共享底面、蓝色选中字／其他深字与420ms源码曲线，删除旧280ms蓝块/白字覆盖实现。
真实value、计数、禁用、方向键/Home/End、单Tab入口、动态选项与筛选分页同源。
快反向从当前矩形接管，浅底不能残留白字；浅深/窄屏与减弱动态分别验收。
```

完整验收按[最新18组](admin-lumen-motion.md)对照；目录分类色按本页前半部，分段局部只用最新02号，不将旧版与新版并存。
