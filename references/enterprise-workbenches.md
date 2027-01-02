# 企业工作台与业务后台

新建后台未指定视觉风格时，默认使用 [清爽蓝白后台](recipes/clean-admin.md)；指定“柔彩圆角／Pastel Rounded Admin”时使用 [柔彩圆角后台](recipes/pastel-admin.md)。两套样式分别加载，已有设计系统优先，不混用配色与组件。

按实际业务对象选择结构：物流配载、企业门户、AI 工具、招聘、生产任务和统计列表的任务目标各不相同。先看条目摘要和静态总览，再查看相关单图细节；不要只因都采用蓝色就互换工作流。

两套后台的重复动效统一采用[最新18组源码与动作合同](admin-lumen-motion.md)，先打开[可操作参考](templates/admin-lumen/index.html)再实施。旧重叠版本已移除，未重复业务场景保留。

## 证据与实现边界

- 静态总览按图片编号从左到右、从上到下阅读；编号代表独立图片，不代表时间或交互状态。单图链接保留裁切后的完整分辨率。
- “画面要点”描述已查看的素材；“实现补充”和“验证重点”是落地建议，不能当作原稿已具备的功能。
- 图中的品牌、示例数字、人物和业务文案只用于理解层级，不自动成为需求。按用户的产品对象、技术栈和设计系统改写。
- 只读本次相关图片；静态稿未呈现的联动、筛选、点击结果、权限和响应式行为需在实际项目中确认。

## 目录

- [清爽蓝白后台、登录与组件动效](#clean-admin)
- [柔彩圆角后台、紫黄主卡与组件状态](#pastel-admin)
- [物流配载与车辆工作台](#logistics-loading-workbench)
- [AI 助手与效率工具工作台](#ai-assistant-productivity-hub)
- [暖橙欢迎区与管理首页](#warm-orange-management-home)
- [MES 生产状态与任务列表](#mes-production-task-management)

<a id="logistics-loading-workbench"></a>
## 物流配载与车辆工作台 / Logistics Loading Workbench

- 标识：`enterprise-workbenches/logistics-loading-workbench`；类型：组件／效果。
- 画面要点：车厢货位模型占据主区，司机、容量和活动日志列于侧边；另一页以车辆选择、装载状态和货物表组织配送任务。
- 指令例句：参考 enterprise-workbenches/logistics-loading-workbench，把货位、负载和清单保持在同一业务上下文；空货位、已装载和不可用应有可区分状态。
- 实现补充：把货位、负载和清单保持在同一业务上下文；空货位、已装载和不可用应有可区分状态。
- 验证重点：摘要与列表的业务口径一致；筛选、排序、分页和空／错／加载状态在项目中实际验证。

- **实现步骤**　以当前车辆ID关联车厢示意、容量和货物表；模型保持主视觉侧栏组织对象／容量／日志，长表局部滚动，窄屏按车辆、容量、装载清单顺序排列。
- **验收**　切换车辆不串货物或容量单位，模型失败仍可查表，空车与未知容量可区分。

<!-- ui-atlas:details enterprise-workbenches/logistics-loading-workbench -->
- 原尺寸图片：[01 · 1920×2110](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/enterprise-workbenches/logistics-loading-workbench-01.png) · [02 · 1920×2110](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/enterprise-workbenches/logistics-loading-workbench-02.png)。
- 多图用途：不同页面或布局方案各自保留，不按连续抽帧处理。
- 清晰度边界：保留原尺寸与既有裁切，以无损 PNG 避免再次 JPEG 压缩；不能恢复源图已丢失的细节。

![物流配载与车辆工作台：原尺寸独立参考](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/enterprise-workbenches/logistics-loading-workbench-01.png)
<!-- /ui-atlas:details -->

<a id="ai-assistant-productivity-hub"></a>
## AI 助手与效率工具工作台 / AI Assistant Productivity Hub

- 标识：`enterprise-workbenches/ai-assistant-productivity-hub`；类型：组件／效果。
- 画面要点：工具卡、文档快捷创建和对话入口构成效率工作台；图集同时提供整页组合与独立设计稿。
- 指令例句：参考 enterprise-workbenches/ai-assistant-productivity-hub，区分新建文档、调用工具和开始对话，输入区的示例问题应能帮助用户发起具体任务。
- 实现补充：区分新建文档、调用工具和开始对话，输入区的示例问题应能帮助用户发起具体任务。
- 验证重点：摘要与列表的业务口径一致；筛选、排序、分页和空／错／加载状态在项目中实际验证。

- **实现步骤**　页面按任务入口、快捷创建和对话分层，工具卡以一致图标槽、标题、说明、实际动作呈现，编辑器沿用选中任务；窄屏减少列数，保留继续任务入口。
- **验收**　加载、生成中、失败重试和跳转均保持当前内容，示例建议不替代真实工具结果。

<!-- ui-atlas:details enterprise-workbenches/ai-assistant-productivity-hub -->
- 原尺寸图片：[01 · 1672×942](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/enterprise-workbenches/ai-assistant-productivity-hub-01.png) · [02 · 1920×1080](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/enterprise-workbenches/ai-assistant-productivity-hub-02.png) · [03 · 1920×1080](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/enterprise-workbenches/ai-assistant-productivity-hub-03.png)。
- 多图用途：保留不同页面的独立稿，移除重复包含这些页面的组合图。
- 清晰度边界：保留原尺寸与既有裁切，以无损 PNG 避免再次 JPEG 压缩；不能恢复源图已丢失的细节。

![AI 助手与效率工具工作台：原尺寸独立参考](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/enterprise-workbenches/ai-assistant-productivity-hub-01.png)
<!-- /ui-atlas:details -->

<a id="warm-orange-management-home"></a>
## 暖橙欢迎区与管理首页 / Warm Orange Management Home

- 标识：`enterprise-workbenches/warm-orange-management-home`；类型：组件／效果。
- 画面要点：暖橙欢迎区搭配摘要指标、管理表和任务区域，图集包含整页和独立高清视图。
- 指令例句：参考 enterprise-workbenches/warm-orange-management-home，暖色集中在欢迎与重点数据，表格保持稳定对比和可扫描的行列节奏。
- 实现补充：暖色集中在欢迎与重点数据，表格保持稳定对比和可扫描的行列节奏。
- 验证重点：摘要与列表的业务口径一致；筛选、排序、分页和空／错／加载状态在项目中实际验证。

- **实现步骤**　暖橙集中在欢迎区及强调，摘要、管理表和任务用共享中性色面与统一内距；统计／列表操作均接业务数据，按内容调整栅格。
- **验收**　浅深与小屏下欢迎区不抢危险或关键状态，列表控件可见，长数据不破坏对齐。

<!-- ui-atlas:details enterprise-workbenches/warm-orange-management-home -->
- 原尺寸图片：[01 · 1780×974](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/enterprise-workbenches/warm-orange-management-home-01.png) · [02 · 1984×1182](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/enterprise-workbenches/warm-orange-management-home-02.png)。
- 多图用途：保留不同页面的独立稿，移除重复包含这些页面的组合图。
- 清晰度边界：保留原尺寸与既有裁切，以无损 PNG 避免再次 JPEG 压缩；不能恢复源图已丢失的细节。

![暖橙欢迎区与管理首页：原尺寸独立参考](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/enterprise-workbenches/warm-orange-management-home-01.png)
<!-- /ui-atlas:details -->

<a id="mes-production-task-management"></a>
## MES 生产状态与任务列表 / Mes Production Task Management

- 标识：`enterprise-workbenches/mes-production-task-management`；类型：组件／效果。
- 画面要点：浅色生产后台以状态摘要、进度条、业务表和通知组合生产管理视图。
- 指令例句：参考 enterprise-workbenches/mes-production-task-management，生产任务进度要有清楚完成标准，异常和通知区分优先级，并能定位具体记录。
- 实现补充：生产任务进度要有清楚完成标准，异常和通知区分优先级，并能定位具体记录。
- 验证重点：摘要与列表的业务口径一致；筛选、排序、分页和空／错／加载状态在项目中实际验证。

- **实现步骤**　按状态摘要、任务进度、业务表、通知形成固定阅读顺序；同一任务ID关联详情，进度注明口径和阶段，表头与筛选有独立操作。
- **验收**　任务暂停、失败、完成、空表与刷新状态可区分，业务状态和数值在各区一致。

<!-- ui-atlas:details enterprise-workbenches/mes-production-task-management -->
- 原尺寸图片：[01 · 1920×2110](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/enterprise-workbenches/mes-production-task-management.png)。
- 清晰度边界：保留原尺寸与既有裁切，以无损 PNG 避免再次 JPEG 压缩；不能恢复源图已丢失的细节。

![MES 生产状态与任务列表：原尺寸独立参考](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/enterprise-workbenches/mes-production-task-management.png)
<!-- /ui-atlas:details -->

<a id="clean-admin"></a>
## 清爽蓝白后台、登录与组件动效 / Clean Blue Admin Design System and Motion

- 标识：`enterprise-workbenches/clean-admin`；类型：后台风格／组件实现配方。
- 适用场景：创建新后台、既有管理系统换肤，以及登录页、概览、目录、列表、文档、资料与配置页面。
- 画面要点：浅蓝背景，独立圆角侧栏和顶栏，蓝色渐变主按钮，紫／珊瑚／玫红／青色摘要卡与白色业务面板。
- 实现提示词：命中最新18组时先执行[组件迁移](admin-lumen-motion.md#admin-lumen-migration)，在真实路由逐项验收结构、字体、表面与动作；再读取 [完整配方](recipes/clean-admin.md)、[布局与主题](admin-design.md)、[逐页提示词](admin-pages.md)、[组件与按钮状态](admin-components.md)、[组件动效](admin-motion.md)，把规范落到目标项目的现有技术栈与组件；品牌和业务数据按目标替换。
- 动效范围：箭头蓝底展开、三点与文字变色、按压、导航折叠、分段滑块、页签标记、数字滚动、徽标、卡片悬停、连续展开、刷新、进度环、弹窗抽屉、登录验证、保存和任务反馈；参数与状态规则见动效文档。
- 交互专项：按[交互能力与连续反馈](admin-interaction-quality.md)实施实际需要的命令搜索、表格查询、拖拽排序、上传、日期区间、保存与恢复；内容卡展开、分组清单补位和活动热力图保留真实状态、焦点、打断与移动端入口，不替换默认KPI布局。
- 核对要点：浅深主题、390／768／1280／1920宽度、键盘与焦点、快速反向、减弱动态、真实加载与失败；原业务与安全策略不作为新项目需求。
- 媒体取舍：只保留虚构数据重新渲染的独立页面和关键两态；保留一份无依赖的可操作HTML与紧凑动画WebP，不加入前端工程或中间文件。

<!-- ui-atlas:details enterprise-workbenches/clean-admin -->
- 原尺寸图片：[01 · 3840×2160](../assets/details/enterprise-workbenches/clean-admin-login.webp) · [02 · 704×652](../assets/details/enterprise-workbenches/clean-admin-login-puzzle.webp) · [03 · 3840×2160](../assets/details/enterprise-workbenches/clean-admin-overview.webp) · [04 · 3840×2160](../assets/details/enterprise-workbenches/clean-admin-overview-dark.webp) · [05 · 3840×2160](../assets/details/enterprise-workbenches/clean-admin-products.webp) · [06 · 3840×2160](../assets/details/enterprise-workbenches/clean-admin-docs.webp) · [07 · 3840×2160](../assets/details/enterprise-workbenches/clean-admin-account.webp) · [08 · 3840×2160](../assets/details/enterprise-workbenches/clean-admin-settings.webp) · [09 · 3840×2160](../assets/details/enterprise-workbenches/clean-admin-components.webp) · [10 · 290×78](../assets/details/enterprise-workbenches/clean-admin-arrow-default.webp) · [11 · 290×78](../assets/details/enterprise-workbenches/clean-admin-arrow-expanded.webp)。
- 清晰度边界：页面图用于布局和材质；交互动图仅记录报告卡、清单和热力图的本地实现，以半速展示。静态对照图从上至下为起点、中间和终点。21项保留HTML示例中的上传、断网、权限、校验和续期均为明确标注的本地演示，不证明真实服务、原片逐帧一致或真机触摸通过。目标项目仍须按规范验证。

![清爽蓝白后台、登录与组件动效：原尺寸独立参考](../assets/details/enterprise-workbenches/clean-admin-overview.webp)

- 连续动效：[三栏循环 · 1203×474](../assets/details/enterprise-workbenches/clean-admin-interactions.webp)；[关键状态 · 1203×1252](../assets/details/enterprise-workbenches/clean-admin-interaction-states.webp)。
- [21项保留可操作参考](templates/clean-admin/index.html)：保存HTML后用浏览器打开，支持主题、速度、减少动态、分类与重置。

![报告切换、清单补位与热力图展开](../assets/details/enterprise-workbenches/clean-admin-interactions.webp)
<!-- /ui-atlas:details -->

<a id="pastel-admin"></a>
## 柔彩圆角后台、紫黄主卡与组件状态 / Pastel Rounded Admin

- 标识：`enterprise-workbenches/pastel-admin`；类型：可选后台风格。
- 画面要点：浅灰工作区、白色圆润侧栏、紫色欢迎主卡、黄色胶囊按钮、蓝绿粉奶油四指标，以及精选对象、清单、活动与图表组合；浅深两张是独立本地渲染参考。
- 指令例句：用柔彩圆角后台建立运营管理系统，采用紫黄主卡和柔彩指标，保留现有接口、路由与认证，并完整适配手机。
- 完整配方：[选用规则、总提示词与验收](recipes/pastel-admin.md)。按需阅读[视觉／布局／主题](pastel-admin-design.md)和[页面／组件／动效](pastel-admin-components.md)。
- 实现步骤：先选定风格，建立隔离token与公共壳层，在代表工作台核对24圆角、20间距、228／72侧栏和紫黄／柔彩角色，再复用到相关页面；不继承蓝白专属KPI、箭头与顶栏。
- 验收：核对浅深与窄屏、折叠持久化、不同菜单图标、控件状态、等高卡密度和实际业务；静态图不能替代动效、认证与真机验证。登录和移动抽屉属于技能补充设计。

<!-- ui-atlas:details enterprise-workbenches/pastel-admin -->
- 原尺寸图片：[浅色](../assets/details/enterprise-workbenches/pastel-admin-light.webp) · [深色](../assets/details/enterprise-workbenches/pastel-admin-dark.webp)。
- 多图用途：同一虚构运营工作台在不同主题下的完整布局；不重复保存裁图或动态图。
- 清晰度边界：浏览器实际渲染，保留截图像素，WebP无损转换；不放大、锐化或涂抹，不恢复截图编码已损失的细节。查看小字请打开独立原图。

![柔彩圆角后台浅色工作台](../assets/details/enterprise-workbenches/pastel-admin-light.webp)
<!-- /ui-atlas:details -->
