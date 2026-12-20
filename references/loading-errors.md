# 加载与错误页

静态图用于查看构图与可见状态，连续运动和短暂状态需在实际项目验证。按当前项目需求实现目标组件的交互与动效。

## 目录

- [等待状态选型（017）](#loading-states)
- [程序化生成点阵与图片入场](#generated-image-reveal)
- [骨架屏](#skeleton)
- [模糊渐显](#blur-up)
- [乐观更新](#optimistic-ui)
- [下拉刷新](#pull-to-refresh)
- [进度条](#progress-bar)
- [按钮加载状态](#loading-button)
- [空状态的三种画法](#empty-state)
- [404 页面](#not-found)
- [错误页](#error-page)
- [断网提示](#offline)
- [没有权限](#no-permission)
- [结果页](#result)
- [加载动画](#spinner)
- [AI Agent的五种状态加载动画](#agent-loaders)

<a id="loading-states"></a>
## 巧用等待状态，让产品响应更丝滑 / Loading States

- 标识：`loading-errors/loading-states`；类型：选型／纠错。
- 效果要点：017：先诊断每项等待，再选择无提示、Spinner、Skeleton、Progress、乐观更新、AI 流式结果或后台状态；保留真实进度、取消、回滚与恢复入口。
- 实现关注：延迟约 300ms、出现后约 500ms 是视觉起点，不推迟请求结果；初次加载与刷新分开，真实进度与估时不伪造，取消与隐藏任务分开，乐观回滚仅撤回该次改动，流式阶段来自真实工作。
- 指令例句：先盘点并按类型输出等待诊断表，再实施所选加载策略；延迟指示不延迟结果，进度和阶段真实，失败可恢复，乐观回滚不覆盖后续改动。
- 媒体取舍：四图分别呈现动作图标、骨架占位、真实进度信息和失败重试行，复用具体条目图片；时序与业务行为按 017 配方验证。
- [017 完整配方与实现提示词](recipes/loading-states.md)。

<!-- ui-atlas:details loading-errors/loading-states -->
- 原尺寸图片：[01 · 280×118](../assets/details/loading-errors/waiting-sync-button.webp) · [02 · 1820×570](../assets/details/loading-errors/waiting-skeleton.webp) · [03 · 1020×305](../assets/details/loading-errors/waiting-progress.webp) · [04 · 2045×100](../assets/details/loading-errors/waiting-rollback.webp)。
- 多图用途：四图分别呈现动作图标、骨架占位、真实进度信息和失败重试行，复用具体条目图片；时序与业务行为按 017 配方验证。
- 清晰度边界：从 2160×2880 视频直接解码，按原像素裁切，WebP 质量 98；不放大、不锐化、不涂抹、不跨帧修补。静态图不证明真实等待时长、旋转、进度、回滚或取消。

![巧用等待状态，让产品响应更丝滑：原尺寸独立参考](../assets/details/loading-errors/waiting-progress.webp)
<!-- /ui-atlas:details -->

<a id="generated-image-reveal"></a>
## 程序化生成点阵与图片入场 / Generated Image Reveal

- 标识：`loading-errors/generated-image-reveal`；类型：组件／效果。
- 效果要点：024：九种程序化点阵与九种入场可任意配对，解码就绪后从放大柔和过渡到清晰，按需采样扭曲、色散和冲击波；参数按模式独立保存。
- 实现提示词：读取 [024 完整配方与提示词](recipes/generated-image-reveal.md)，沿用已选目标与面板范围，保留真实阶段、部分结果、失败恢复和图片终态；不延迟已完成结果。
- 核对要点：快图跳过点阵，decode 失败可恢复，各遮罩首尾正确，Halftone 无格角空洞；完成停绘，离屏与无 GPU 有回退。
- 媒体取舍：两种点阵、鱼眼过程与完成态共四张，不重复九套画面；其余模式和连续行为按配方验证。

<!-- ui-atlas:details loading-errors/generated-image-reveal -->
- 原尺寸图片：[01 · 1205×1555](../assets/details/loading-errors/generated-dots-ripple.webp) · [02 · 1205×1555](../assets/details/loading-errors/generated-dots-snow.webp) · [03 · 1205×1555](../assets/details/loading-errors/generated-reveal-lens.webp) · [04 · 1205×1555](../assets/details/loading-errors/generated-reveal-sharp.webp)。
- 多图用途：两种不同点阵结构、鱼眼入场过程与同图完成态各一张原像素局部，不重复九套画面；柔光与过程软化属于效果。其余模式、解码时机、连续路径与性能按 024 配方验证。
- 清晰度边界：从 2160×2880 视频直接解码，原像素裁切为 1205×1555，WebP 质量 98，无放大、锐化、涂抹或跨帧拼接；去掉模式选择器、参数面板、演示公式与署名。只覆盖 Ripple、Snowflakes、Fisheye 过程及完成态，不证明其余模式或真实生成生命周期。

![程序化生成点阵与图片入场：原尺寸独立参考](../assets/details/loading-errors/generated-dots-ripple.webp)
<!-- /ui-atlas:details -->

<a id="skeleton"></a>
## 骨架屏 / Skeleton

- 标识：`loading-errors/skeleton`；类型：组件／效果。
- 效果要点：已知内容结构的首次加载：静态标题、Tab 和表头立即显示，数据区域延迟约 300ms 用真实尺寸骨架占位，原位替换；刷新保留旧数据。
- 指令例句：内容结构已知时使用真实行高与比例的 Skeleton，保留已知内容，延迟指示减少闪烁并核对到达后布局稳定。
- 媒体取舍：保留三行无讲解标注的骨架局部；扫光、行高匹配和原位替换需实际验证。
- [等待状态选型与完整提示词（017）](recipes/loading-states.md)。

- **实现步骤**　静态结构先渲染，只给未知数据按最终网格、行高和媒体比例占位；约300ms后仍未返回才显示，拿到结果即替换；已有数据刷新时用局部提示。
- **验收**　对照快／慢请求、失败和后台刷新；骨架与真实内容切换无明显重排。

<!-- ui-atlas:details loading-errors/skeleton -->
- 原尺寸图片：[01 · 1820×570](../assets/details/loading-errors/waiting-skeleton.webp)。
- 清晰度边界：从 2160×2880 视频直接解码，按原像素裁切，WebP 质量 98；不放大、不锐化、不涂抹、不跨帧修补。静态图不证明真实等待时长、旋转、进度、回滚或取消。

![骨架屏：原尺寸独立参考](../assets/details/loading-errors/waiting-skeleton.webp)
<!-- /ui-atlas:details -->

<a id="blur-up"></a>
## 模糊渐显 / Blur-up

- 标识：`loading-errors/blur-up`；类型：组件／效果。
- 效果要点：先显示低清模糊小图，高清图下载完成后逐渐变清楚；适合相册和商品图片列表。
- 指令例句：图片先展示低清占位图，高清加载完成后使用 Blur-up 渐显。真实生图等待与程序化点阵入场另读 [024 配方](recipes/generated-image-reveal.md)，不自动替换普通图片下载。
- 媒体取舍：对照有意模糊的占位图和清晰完成态，标题文字始终清晰。

- **实现步骤**　按最终宽高比保留媒体框，缩略图铺底，目标资源解码完成后用同一裁切覆盖并淡入；请求换源按资源ID过滤旧响应，失败保留可辨认回退。
- **验收**　快慢网、图片损坏、切图和减弱动态下均不跳框、不闪白、不把旧图覆盖到新卡。

<!-- ui-atlas:details loading-errors/blur-up -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/loading-errors/blur-up-hd-01.webp) · [02 · 1440×1610](../assets/details/loading-errors/blur-up-hd-02.webp)。
- 多图用途：对照有意模糊的占位图和清晰完成态，标题文字始终清晰。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![模糊渐显：原尺寸独立参考](../assets/details/loading-errors/blur-up-hd-02.webp)
<!-- /ui-atlas:details -->

<a id="optimistic-ui"></a>
## 乐观更新 / Optimistic UI

- 标识：`loading-errors/optimistic-ui`；类型：组件／效果。
- 效果要点：业务允许且容易撤回的操作先更新界面与相关计数，再后台保存；失败仅撤回该次改动、保留输入，并在条目上持续说明与 Retry。
- 指令例句：低风险可逆操作使用乐观更新，真实失败原位回滚并提供 Retry；并发回滚不覆盖后续编辑，不把对外发送提前当作成功。
- 媒体取舍：保留失败后恢复勾选、说明原因和 Retry 的独立行；完整乐观过程、并发回滚与重试需实际验证。
- [等待状态选型与完整提示词（017）](recipes/loading-states.md)。

- **实现步骤**　用操作ID记录字段差量和受影响计数，立即显示改动、后台请求；按对象与版本归并响应，失败只回滚对应操作并保留草稿。
- **验收**　连续相反操作、乱序成功与失败以可确认的最新状态为准，旧失败不撤回新编辑。

<!-- ui-atlas:details loading-errors/optimistic-ui -->
- 原尺寸图片：[01 · 2045×100](../assets/details/loading-errors/waiting-rollback.webp)。
- 清晰度边界：从 2160×2880 视频直接解码，按原像素裁切，WebP 质量 98；不放大、不锐化、不涂抹、不跨帧修补。静态图不证明真实等待时长、旋转、进度、回滚或取消。

![乐观更新：原尺寸独立参考](../assets/details/loading-errors/waiting-rollback.webp)
<!-- /ui-atlas:details -->

<a id="pull-to-refresh"></a>
## 下拉刷新 / Pull to Refresh

- 标识：`loading-errors/pull-to-refresh`；类型：组件／效果。
- 效果要点：手机列表向下拉时顶部出现刷新指示，松手触发刷新；适合消息、动态等会更新的列表。
- 指令例句：为移动端动态列表加入下拉并松手刷新的交互。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　仅在滚动区已到起点且明确下拖时显示进度，过阈值松手请求一次，未达阈值回弹；列表保留旧内容，并提供按钮刷新。
- **验收**　正常滚动、快速反向、未过阈值、请求失败和重复手势均可恢复，刷新不抢焦点。

<!-- ui-atlas:details loading-errors/pull-to-refresh -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/loading-errors/pull-to-refresh-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![下拉刷新：原尺寸独立参考](../assets/details/loading-errors/pull-to-refresh-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="progress-bar"></a>
## 进度条 / Progress Bar

- 标识：`loading-errors/progress-bar`；类型：组件／效果。
- 效果要点：可计量的较长任务展示真实数量、比例与可估算的剩余时间；未知总量改用实际阶段，条目内或跨页任务卡呈现结果。
- 指令例句：显示真实进度与稳定样本估算的剩余时间，区分上传和服务端处理；取消、清屏和完成结果按实际任务语义处理。
- 媒体取舍：保留一张有任务名、数量、估时与进度条的卡片；数字、完成和取消由真实任务验证。
- [等待状态选型与完整提示词（017）](recipes/loading-states.md)。

- **实现步骤**　把已完成量与有效总量按同一单位绑定进度条和可访问值，未知总量用真实阶段；跨页时保持同一任务ID，为成功、失败、中止给出终态。
- **验收**　0／部分／完成、总量未知和重新连接下，进度与业务同步，不伪造百分比。

<!-- ui-atlas:details loading-errors/progress-bar -->
- 原尺寸图片：[01 · 1020×305](../assets/details/loading-errors/waiting-progress.webp)。
- 清晰度边界：从 2160×2880 视频直接解码，按原像素裁切，WebP 质量 98；不放大、不锐化、不涂抹、不跨帧修补。静态图不证明真实等待时长、旋转、进度、回滚或取消。

![进度条：原尺寸独立参考](../assets/details/loading-errors/waiting-progress.webp)
<!-- /ui-atlas:details -->

<a id="loading-button"></a>
## 按钮加载状态 / Loading Button

- 标识：`loading-errors/loading-button`；类型：组件／效果。
- 效果要点：请求中立即阻止重复提交；独立 Spinner 可延迟约 300ms，保留按钮文案与宽度。视觉最短显示不延迟真实结果或输入恢复。
- 指令例句：按钮按真实 pending 防重提交并保持文案和宽度；减少加载闪烁，完成或失败立即更新真实状态。
- [等待状态与按钮时序（017）](recipes/loading-states.md)。
- 媒体取舍：依次为待提交、提交中、成功，避免用相近的重复帧代替状态对照。

- **实现步骤**　请求开始即锁提交，固定文本和占位尺寸，仍在处理约300ms后显示Spinner，结束按结果恢复或显示反馈，卸载清理计时。
- **验收**　双击／Enter连按只提交一次，快请求无闪烁；慢请求、失败与重新提交均可用。

<!-- ui-atlas:details loading-errors/loading-button -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/loading-errors/loading-button-hd-01.webp) · [02 · 1440×1610](../assets/details/loading-errors/loading-button-hd-02.webp) · [03 · 1440×1610](../assets/details/loading-errors/loading-button-hd-03.webp)。
- 多图用途：依次为待提交、提交中、成功，避免用相近的重复帧代替状态对照。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![按钮加载状态：原尺寸独立参考](../assets/details/loading-errors/loading-button-hd-03.webp)
<!-- /ui-atlas:details -->

<a id="empty-state"></a>
## 空状态的三种画法 / Empty States

- 标识：`loading-errors/empty-state`；类型：组件／选型。
- 效果要点：022：先区分首次使用、无结果、全部处理完、失败／离线、无权限或无需空态；再按空间选择线框、图标、迷你横排或纯文字。
- 实现提示词：读取 [022 完整空状态配方与提示词](recipes/empty-state.md)，报告类型、尺寸、图示与具体文案，只实施所选位置；保留搜索、筛选、真实状态和恢复入口。
- 核对要点：Page／Card／Row／Menu 独立于类型；未知保障不承诺，零值和未加载不误判为空，重试与申请权限依赖真实能力。
- 媒体取舍：三种不同结构各一张清晰局部，替换旧同类两图；连续替换、数据与可访问性按实际产品验证。

<!-- ui-atlas:details loading-errors/empty-state -->
- 原尺寸图片：[01 · 740×650](../assets/details/loading-errors/empty-wireframe.webp) · [02 · 640×615](../assets/details/loading-errors/empty-icon.webp) · [03 · 820×155](../assets/details/loading-errors/empty-mini.webp)。
- 多图用途：线框、双色图标与迷你横排各一张清晰 UI 局部，替换旧同类两图，不保存近似帧；状态判断、布局替换、真实操作和可访问性按 022 完整配方验证。
- 清晰度边界：从 2160×2880 视频直接解码，原像素裁切、WebP 质量 98；线框 740×650、图标 640×615、迷你 820×155，无放大、锐化、涂抹或跨帧修补；不含讲解面板、教学标注、指针和署名。三图只展示不同结构局部，实际状态、创建、重试与权限请求需在产品验证。

![空状态的三种画法：原尺寸独立参考](../assets/details/loading-errors/empty-wireframe.webp)
<!-- /ui-atlas:details -->

<a id="not-found"></a>
## 404 页面 / Not Found

- 标识：`loading-errors/not-found`；类型：组件／效果。
- 效果要点：地址不存在；不要只放错误码，示例提供返回首页和搜索入口。
- 指令例句：404 页面说明地址不存在，提供回首页和搜索入口。
- 媒体取舍：错误说明、回首页和搜索入口属于页面布局参考。

- **实现步骤**　按路由返回真实未找到状态，提供标题、说明和有效返回入口，有站内搜索时保留搜索；明确区分确实不存在与受权限限制。
- **验收**　直接打开与站内跳转结果一致，返回／搜索可用，未知地址不清空其他已知页面。

<!-- ui-atlas:details loading-errors/not-found -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/loading-errors/not-found-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![404 页面：原尺寸独立参考](../assets/details/loading-errors/not-found-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="error-page"></a>
## 错误页 / Error Page

- 标识：`loading-errors/error-page`；类型：组件／效果。
- 效果要点：服务器故障如 500；解释发生了什么，避免责怪用户，提供重试。
- 指令例句：服务暂时出错时显示清楚的说明和重新试试按钮。局部状态、尺寸与文案先读 [022 配方](recipes/empty-state.md)。
- 媒体取舍：原因文案与重试入口属于静态内容结构。

- **实现步骤**　按故障影响范围显示局部或整页错误，提供真实重试动作，保留可恢复草稿或筛选；调试详情留在日志系统。
- **验收**　模拟失败后可重试，成功恢复目标内容，连续失败不反复闪空，有可用离开路径。

<!-- ui-atlas:details loading-errors/error-page -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/loading-errors/error-page-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![错误页：原尺寸独立参考](../assets/details/loading-errors/error-page-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="offline"></a>
## 断网提示 / Offline

- 标识：`loading-errors/offline`；类型：组件／效果。
- 效果要点：断网时顶部滑出网络已断开提示；恢复后变成已重新连接，然后收起。
- 指令例句：监听网络状态，断网显示横幅，恢复连接后更新提示再收起。内容区域因断网无法加载时，按 [022 配方](recipes/empty-state.md) 保留缓存与局部恢复；不自动承诺离线同步。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　页面顶部展示网络状态，恢复后短暂显示已连接再收回；以真实请求结果判定完成，按产品已有策略处理待提交数据。
- **验收**　离线仍能读可用内容，未落盘状态明确，反复断连不堆提示，恢复只重试许可任务。

<!-- ui-atlas:details loading-errors/offline -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/loading-errors/offline-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![断网提示：原尺寸独立参考](../assets/details/loading-errors/offline-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="no-permission"></a>
## 没有权限 / No Permission

- 标识：`loading-errors/no-permission`；类型：组件／效果。
- 效果要点：资源存在但无权访问，示例为 403；告知联系谁，并提供申请权限入口。
- 指令例句：无权限时说明资源需要授权，提供联系管理员或申请权限入口。局部状态、尺寸与文案先读 [022 配方](recipes/empty-state.md)。
- 媒体取舍：无权限说明与申请入口属于静态内容结构。

- **实现步骤**　提供可读解释和真实联系／申请入口，保留允许访问的导航；权限变化后重新读取，未授权时不渲染受限数据。
- **验收**　深链接、前进返回和申请失败都可处理；界面反馈与实际权限一致。

<!-- ui-atlas:details loading-errors/no-permission -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/loading-errors/no-permission-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![没有权限：原尺寸独立参考](../assets/details/loading-errors/no-permission-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="result"></a>
## 结果页 / Result

- 标识：`loading-errors/result`；类型：组件／效果。
- 效果要点：任务提交后明确成功或失败；成功展示对勾和下一步，失败写原因并提供返回修改。
- 指令例句：提交结果页分别覆盖成功下一步和失败返回修改。
- 媒体取舍：成功、失败与下一步的对照图足够，不保留装饰性庆祝过程。

- **实现步骤**　依据真实回执呈现成功、处理中或失败；成功附摘要与下一步，失败带上下文和修改／重试入口，刷新按可用任务ID恢复。
- **验收**　各状态的按钮去向正确，失败修改后可重提，等待态不预告成功。

<!-- ui-atlas:details loading-errors/result -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/loading-errors/result-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![结果页：原尺寸独立参考](../assets/details/loading-errors/result-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="spinner"></a>
## 加载动画 / Spinner

- 标识：`loading-errors/spinner`；类型：组件／效果。
- 效果要点：短操作且无法计量时就地显示 Spinner；普通指示延迟约 300ms，原本表示同步／刷新的图标可即时旋转，保持按钮宽度与文案。
- 指令例句：短等待按真实 pending 阻止重复提交，保持页面可用；旋转只控制视觉，不能延迟请求结果或输入恢复。
- 媒体取舍：保留旋转中的同步按钮局部；静态帧不证明旋转路径、整圈停止或防重提交。
- [等待状态选型与完整提示词（017）](recipes/loading-states.md)。

- **实现步骤**　在执行对象旁留固定图标槽，短等待延后显示，原刷新图标可即时旋转；绑定业务状态文本，结束和卸载停动。
- **验收**　快慢请求、并行任务、减弱动态和错误保持容器尺寸，朗读能识别处理对象。

<!-- ui-atlas:details loading-errors/spinner -->
- 原尺寸图片：[01 · 280×118](../assets/details/loading-errors/waiting-sync-button.webp)。
- 清晰度边界：从 2160×2880 视频直接解码，按原像素裁切，WebP 质量 98；不放大、不锐化、不涂抹、不跨帧修补。静态图不证明真实等待时长、旋转、进度、回滚或取消。

![加载动画：原尺寸独立参考](../assets/details/loading-errors/waiting-sync-button.webp)
<!-- /ui-atlas:details -->

<a id="agent-loaders"></a>
## AI Agent的五种状态加载动画 / Agent State Loaders

- 标识：`loading-errors/agent-loaders`；类型：文字实现规则。
- 效果要点：031：将真实思考、工作、等待、完成与失败映射到同一家族；十二种轨迹、弧长采样与连续形变，保留原消息布局、并发及审批流程。
- 实现关注：先修实际共享组件，数值按当前设计系统适配；已有后台尺寸、浅深主题、触摸、键盘与安全流程优先，不为本期重做架构或引入新依赖。
- 验证重点：核对真实输入与中间状态、窄容器、取消恢复、主题与辅助模式；记录手机和电脑、真机和模拟结果，不以文字文档代替运行证据。
- 指令例句：读取031配方，诊断真实组件和共享影响，按已选范围实现，并记录实际验收与未验证项。
- [031完整配方与实现提示词](recipes/agent-loaders.md)。
- 媒体取舍：文字规则，不新增图片或GIF；在目标项目实测行为与边界。
