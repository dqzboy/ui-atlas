# Dashboard 与后台导航

先区分路由导航、内容分组和对象筛选。导航高亮反映当前页面；对象标签控制当前数据上下文；二者都需与正文保持一致。

参考图用于核对构图与可见状态；连续动作在实际项目中验证。像素值、技术栈与缓动由当前项目决定。

整套壳层、登录与配套按钮动效见 [清爽蓝白后台配方](recipes/clean-admin.md)。

## 目录

- [图文侧栏与内容同步](#icon-text-sidebar)
- [内容分组导航](#grouped-content-sidebar)
- [顶部胶囊菜单](#top-pill-navigation)
- [极简图标侧栏](#compact-icon-rail)

<a id="icon-text-sidebar"></a>
## 图文侧栏与内容同步 / Icon Text Sidebar

- 标识：`dashboard-navigation/icon-text-sidebar`；类型：组件／效果。
- 效果要点：左侧组合图标与文字，清楚标出当前入口；点击后右侧内容与菜单高亮同步切换。
- 指令例句：后台使用图文侧栏，当前路由高亮，并与右侧内容同步。
- 实现关注：路由是选中态的来源；图标与标签成组，工具入口与主要功能保持稳定位置。
- 验证重点：点击、刷新、深链接和浏览器前进后退后，菜单与正文一致。
- 媒体取舍：图标、文字、分区与选中态由图片表达，普通路由切换无需连续演示。

- **实现步骤**　用语义导航，以当前路由驱动选中外观；固定图标列与间距、并排居中，长名称按容器处理，移动端按已有抽屉。
- **验收**　加载、返回和深链选中准确，图标与文字同轴，收起后有名称。

<!-- ui-atlas:details dashboard-navigation/icon-text-sidebar -->
- 原尺寸图片：[01 · 720×524](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/dashboard-navigation/icon-text-sidebar-01.png) · [02 · 720×524](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/dashboard-navigation/icon-text-sidebar-02.png)。
- 多图用途：分别展示工作台首页与项目列表，保留导航和内容的对应关系。
- 清晰度边界：保留总览合成前的独立 PNG 帧；这些帧已在旧导出时缩到 300–720 像素宽，缺少更高分辨率原片。

![图文侧栏与内容同步：原尺寸独立参考](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/dashboard-navigation/icon-text-sidebar-01.png)
<!-- /ui-atlas:details -->

<a id="grouped-content-sidebar"></a>
## 内容分组导航 / Grouped Content Sidebar

- 标识：`dashboard-navigation/grouped-content-sidebar`；类型：组件／效果。
- 效果要点：相关内容入口在侧栏分组，通过分组层级与选中底色帮助切换列表和发现页。
- 指令例句：把内容入口按任务分组，侧栏层级和选中底色清晰，切页时同步更新。
- 实现关注：分组标题、页面入口与子项有明确层级；保留当前分组展开状态，不只用颜色表达当前页。
- 验证重点：跨组切换、折叠、深层页面和窄屏展开后都能定位当前所在位置。
- 媒体取舍：分组结构、侧栏层级与选中样式由状态图表达。

- **实现步骤**　按真实产品域建立分组，标题与导航项用不同层级；路由驱动选中，必要时展开所在组，保持组内顺序。
- **验收**　刷新、折叠、长名字和窄布局均能找到当前项，分组标题不误触路由。

<!-- ui-atlas:details dashboard-navigation/grouped-content-sidebar -->
- 原尺寸图片：[01 · 720×524](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/dashboard-navigation/grouped-content-sidebar-01.png) · [02 · 720×524](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/dashboard-navigation/grouped-content-sidebar-02.png)。
- 多图用途：分别展示分组首页与资源列表两种内容布局。
- 清晰度边界：保留总览合成前的独立 PNG 帧；这些帧已在旧导出时缩到 300–720 像素宽，缺少更高分辨率原片。

![内容分组导航：原尺寸独立参考](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/dashboard-navigation/grouped-content-sidebar-01.png)
<!-- /ui-atlas:details -->

<a id="top-pill-navigation"></a>
## 顶部胶囊菜单 / Top Pill Navigation

- 标识：`dashboard-navigation/top-pill-navigation`；类型：组件／效果。
- 效果要点：主要入口收进顶部圆角容器，用深浅底色区分当前项，让主体区域保持宽阔。
- 指令例句：后台用顶部胶囊导航组织少量主入口，选中态清晰且主体布局稳定。
- 实现关注：入口多时保留横向滚动或更多菜单；导航项宽度适应文字，不因高亮导致整个主体跳动。
- 验证重点：长标签、缩窄窗口、当前入口切换及键盘操作都完整可见。
- 媒体取舍：顶部容器、入口密度与选中样式由图片表达。

- **实现步骤**　把主导航集中在低对比胶囊轨，选中项有可辨面和语义；子项用真实链接，空间不足按设计启用横向滚动或更多入口。
- **验收**　长标签不逐字换行，键盘能滚到当前项，激活地址和视觉同步。

<!-- ui-atlas:details dashboard-navigation/top-pill-navigation -->
- 原尺寸图片：[01 · 720×524](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/dashboard-navigation/top-pill-navigation.png)。
- 清晰度边界：保留总览合成前的独立 PNG 帧；这些帧已在旧导出时缩到 300–720 像素宽，缺少更高分辨率原片。

![顶部胶囊菜单：原尺寸独立参考](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/dashboard-navigation/top-pill-navigation.png)
<!-- /ui-atlas:details -->

<a id="compact-icon-rail"></a>
## 极简图标侧栏 / Compact Icon Rail

- 标识：`dashboard-navigation/compact-icon-rail`；类型：组件／效果。
- 效果要点：窄图标轨把更多空间留给正文，主要业务入口在上方，通知与账户固定在底部。
- 指令例句：工作台使用窄图标侧栏，上方业务、下方通知账户，当前入口高对比显示。
- 实现关注：每项有可访问名称、聚焦说明及触摸可见名称入口；统一图标尺寸和命中区域。
- 验证重点：仅看图标不明确时能获得名称；底部入口在短窗口和滚动中仍可触达。
- 媒体取舍：窄轨尺寸、图标分区及底部账户区属于静态布局。

- **实现步骤**　把主路由放上部，通知与账号放下部，等尺寸槽居中；导航组可局部滚动，缩进和状态底座不破坏列轴。
- **验收**　短屏上下入口均可到达，图标名、当前页和键盘焦点清楚。

<!-- ui-atlas:details dashboard-navigation/compact-icon-rail -->
- 原尺寸图片：[01 · 720×524](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/dashboard-navigation/compact-icon-rail.png)。
- 清晰度边界：保留总览合成前的独立 PNG 帧；这些帧已在旧导出时缩到 300–720 像素宽，缺少更高分辨率原片。

![极简图标侧栏：原尺寸独立参考](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/dashboard-navigation/compact-icon-rail.png)
<!-- /ui-atlas:details -->

<a id="sidebar-layers"></a>
## 三种侧栏层级与连续折叠 / Sidebar Layers / Floating / Divided / Inset

- 标识：`dashboard-navigation/sidebar-layers`；类型：文字实现规则。
- 效果要点：036：按画布、密集页与并排工作选择悬浮、分隔或内嵌侧栏；共享壳层折叠、第二面板、偏好记忆与手机模式，后台专用参数优先。
- 实现提示词：读取 references/recipes/sidebar-layers.md，诊断真实壳层与页面类型，按已选结构、折叠结果和修复范围调整共享布局；保留导航、图标、路由与设计系统，区分用户偏好和自动折叠，核对第二面板、手机、焦点、RTL与减少动态。
- 验证重点：保持现有业务与专用设计系统，逐项核对中间帧、快速反向、窄屏、浅深主题、键盘与减少动态；记录真实项目的验收和未验证范围。
- [036完整配方与提示词](recipes/sidebar-layers.md)。
- 媒体取舍：文字配方，不新增图片或GIF，不修改已有参考素材。
