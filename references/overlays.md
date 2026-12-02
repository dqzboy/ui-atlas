# 弹窗与浮层

静态图用于查看构图与可见状态，连续运动和短暂状态需在实际项目验证。按当前项目需求实现目标组件的交互与动效。

## 目录

- [弹窗](#modal)
- [确认弹窗](#alert-dialog)
- [抽屉](#drawer)
- [底部弹层](#bottom-sheet)
- [轻提示](#toast)
- [通知](#notification)
- [轻提示与通知选型](#toast-vs-notification)
- [保存成功提示纠正](#success-toast-correction)
- [气泡提示](#tooltip)
- [气泡卡片](#popover)
- [气泡确认框](#popconfirm)
- [下拉菜单](#dropdown-menu)
- [带安全三角区的级联菜单](#safe-cascade-menu)
- [提示、跟随气泡与浮层决策](#overlay-decision)
- [悬停延时与切换意图](#hover-intent)
- [浮层边界与自适应定位](#overlay-boundaries)

<a id="modal"></a>
## 弹窗 / Modal

- 标识：`overlays/modal`；类型：组件／效果。
- 效果要点：屏幕中央弹出内容；背后有半透明遮罩 Overlay；示例支持右上角关闭和 Esc 关闭。用于当前需要集中处理的任务。
- 指令例句：为这个任务使用 Modal，保留遮罩、关闭按钮和 Esc 关闭。
- 媒体取舍：重点是中央面板、遮罩和关闭入口；现有素材主要停留讲解，没有值得单独保留的开闭运动。

- **实现步骤**　复用模态组件，按标题／正文／按钮栏排布，独立遮罩和应用内portal，正文限高滚动；打开记住触发器，焦点进面板，关闭还回触发处。临边按浮层边界配方。
- **验收**　键盘Tab留在面板内，Esc和关闭按钮恢复焦点，背景不可交互；短屏和长正文还能到达按钮栏。

<!-- ui-atlas:details overlays/modal -->
- 原尺寸图片：[01 · 2880×1770](../assets/details/overlays/modal-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![弹窗：原尺寸独立参考](../assets/details/overlays/modal-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="alert-dialog"></a>
## 确认弹窗 / Alert Dialog

- 标识：`overlays/alert-dialog`；类型：组件／效果。
- 效果要点：删除等操作前询问是否确定；与普通弹窗区别是必须明确作出选择，点击空白遮罩不直接关闭。
- 指令例句：删除前显示确认弹窗，明确提供取消和删除，点击遮罩不确认也不关闭。
- 媒体取舍：重点是确认语义、按钮与遮罩规则，图片加文字足够；行为仍需项目验证。

- **实现步骤**　用明确任务标题、受影响对象与后果、取消和带动作名的确认按钮；遮罩点击保持打开，初始焦点放安全操作，请求中防重，失败保留说明。清爽蓝白真实删除进入二级认证流程。
- **验收**　点遮罩、取消、请求失败均不执行成功分支；确认只提交一次，键盘可到达两个动作。

<!-- ui-atlas:details overlays/alert-dialog -->
- 原尺寸图片：[01 · 2880×1770](../assets/details/overlays/alert-dialog-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![确认弹窗：原尺寸独立参考](../assets/details/overlays/alert-dialog-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="drawer"></a>
## 抽屉 / Drawer

- 标识：`overlays/drawer`；类型：组件／效果。
- 效果要点：从屏幕侧边滑出整块面板；适合内容较多、仍需对照原页面的筛选和详情。
- 指令例句：把筛选条件放入侧边抽屉，保留对主页面的上下文。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　从临近触发位置的侧边滑入，标题与页脚固定、正文内部滚动。按是否需要继续操作底页选择模态或非模态，遮罩、焦点管理、滚动锁和语义统一；窄屏按业务切全宽。
- **验收**　长内容、短屏、触屏、键盘开关各测一次，关闭恢复触发位置，页面滚动与Tab符合所选模式。

<!-- ui-atlas:details overlays/drawer -->
- 原尺寸图片：[01 · 2880×1770](../assets/details/overlays/drawer-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![抽屉：原尺寸独立参考](../assets/details/overlays/drawer-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="bottom-sheet"></a>
## 底部弹层 / Bottom Sheet

- 标识：`overlays/bottom-sheet`；类型：组件／效果。
- 效果要点：从屏幕底部向上滑出，便于手机拇指操作；移动端承载弹出内容时可考虑使用。
- 指令例句：移动端使用从底部滑出的 Bottom Sheet 呈现这些选项。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　按内容选择单档或少量明确停靠高度，以底部安全区和视窗限高，独立处理把手拖动与正文滚动；保留关闭／返回按钮，键盘出现后重新测量。
- **验收**　滑动时正文可到首尾，拖动不会抢走内容滚动；短屏、软键盘、手势取消和键盘关闭均可操作。

<!-- ui-atlas:details overlays/bottom-sheet -->
- 原尺寸图片：[01 · 2880×1770](../assets/details/overlays/bottom-sheet-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![底部弹层：原尺寸独立参考](../assets/details/overlays/bottom-sheet-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="toast"></a>
## 轻提示 / Toast / Snackbar

- 标识：`overlays/toast`；类型：组件／效果。
- 效果要点：用户刚完成操作的即时反馈，分为 Status、带真实 Undo 的 Action 与原地更新结果的 Progress；必须修复的失败持续留在条目。
- 指令例句：按当前操作选择 Status、Action 或 Progress Toast，保留真实撤销期限，进度与结果原地更新，不让失败自动消失。
- 媒体取舍：保留一张带 Undo 与倒计时的清晰状态；自动消失、真实撤销和进度原地变化需实际验证。
- [016 完整配方与实现提示词](recipes/toast-vs-notification.md)。

- **实现步骤**　复用共享消息容器，标题或短句交代结果；按事件ID原位更新进度，同操作避免重复堆叠；只在业务可撤销时展示Undo，按016配方设置期限和播报。
- **验收**　成功只播报一次且不抢焦点，Undo实际恢复，进度到终态原位更新，必须修复的失败仍在条目可见。

<!-- ui-atlas:details overlays/toast -->
- 原尺寸图片：[01 · 2160×420](../assets/details/overlays/feedback-toast-undo.webp)。
- 清晰度边界：从 2160×2880 视频直接解码，按原像素裁切，WebP 质量 98；不放大、不锐化、不涂抹、不跨帧拼接。静态图不证明计时、撤销或堆叠运动。

![轻提示：原尺寸独立参考](../assets/details/overlays/feedback-toast-undo.webp)
<!-- /ui-atlas:details -->

<a id="notification"></a>
## 通知 / Notification

- 标识：`overlays/notification`；类型：组件／效果。
- 效果要点：他人、系统或先前后台任务带来的消息；标题、正文与最多两个动作，支持堆叠，并在跨页可达的通知历史中保留。
- 指令例句：为外部事件使用 Notification，支持真实未读数、堆叠与展开；关闭横幅不等于处理事件，重要消息可在历史中重访。
- 媒体取舍：保留一张标题、正文、动作与堆叠边缘；展开、关闭、补位和历史需实际验证。
- [016 完整配方与实现提示词](recipes/toast-vs-notification.md)。

- **实现步骤**　用稳定消息ID，以标题、摘要、时间和未读状态组成条目，横幅显示必要的最多两个动作，历史页复用相同数据；明确已读、关闭展示、处理完成分别何时写入。
- **验收**　刷新和换页仍能找到该消息，批量到达可浏览，关闭横幅后历史仍在，动作状态与真实业务一致。

<!-- ui-atlas:details overlays/notification -->
- 原尺寸图片：[01 · 750×340](../assets/details/overlays/feedback-notification-stack.webp)。
- 清晰度边界：从 2160×2880 视频直接解码，按原像素裁切，WebP 质量 98；不放大、不锐化、不涂抹、不跨帧拼接。静态图不证明计时、撤销或堆叠运动。

![通知：原尺寸独立参考](../assets/details/overlays/feedback-notification-stack.webp)
<!-- /ui-atlas:details -->

<a id="toast-vs-notification"></a>
## 轻提示与通知选型 / Toast vs Notification

- 标识：`overlays/toast-vs-notification`；类型：选型／纠错。
- 效果要点：016：按事件来源、处理需求、可逆性和错过影响选择三类 Toast、Notification 或行内反馈；先诊断，按所选范围修正类型与动效。
- 指令例句：先盘点产品消息并给出类型诊断表；按所选范围实现 Status／Action／Progress Toast、通知堆叠和历史，保留真实 Undo、持久失败与无障碍。
- 媒体取舍：两图分别展示 Action Toast 与 Notification 堆叠，覆盖不同语义；完整提示词与时序见 016 配方。
- [016 完整配方与实现提示词](recipes/toast-vs-notification.md)。

<!-- ui-atlas:details overlays/toast-vs-notification -->
- 原尺寸图片：[01 · 2160×420](../assets/details/overlays/feedback-toast-undo.webp) · [02 · 750×340](../assets/details/overlays/feedback-notification-stack.webp)。
- 多图用途：两图分别展示 Action Toast 与 Notification 堆叠，覆盖不同语义；完整提示词与时序见 016 配方。
- 清晰度边界：从 2160×2880 视频直接解码，按原像素裁切，WebP 质量 98；不放大、不锐化、不涂抹、不跨帧拼接。静态图不证明计时、撤销或堆叠运动。

![轻提示与通知选型：原尺寸独立参考](../assets/details/overlays/feedback-toast-undo.webp)
<!-- /ui-atlas:details -->

<a id="success-toast-correction"></a>
## 保存成功提示纠正 / Success feedback correction

- 标识：`overlays/success-toast-correction`；类型：选型／纠错。
- 效果要点：将强制点确定的保存成功弹窗改为轻提示；建议 3 秒后自动消失。
- 指令例句：把保存成功弹窗改成 Toast，3 秒后自动消失。
- 媒体取舍：属于弹窗改轻提示的前后方案对比，无需保留讲解过程。

- **实现步骤**　保留原保存逻辑，服务端成功后在共享Toast发布一句结果，普通非操作型成功默认3秒收起；删除成功模态的开关状态及重复播报，保存错误保留字段或页面反馈。
- **验收**　使用键盘或鼠标保存后仍可继续操作原表单，慢请求和失败不会先报成功，连续保存不会堆重复提示。

<!-- ui-atlas:details overlays/success-toast-correction -->
- 原尺寸图片：[01 · 2880×1770](../assets/details/overlays/success-toast-correction-hd-01.webp) · [02 · 2880×1770](../assets/details/overlays/success-toast-correction-hd-02.webp)。
- 多图用途：属于弹窗改轻提示的前后方案对比，无需保留讲解过程。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![保存成功提示纠正：原尺寸独立参考](../assets/details/overlays/success-toast-correction-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="tooltip"></a>
## 气泡提示 / Tooltip

- 标识：`overlays/tooltip`；类型：组件／效果。
- 效果要点：悬停时出现一句解释，移开消失，如导出图标说明；手机没有鼠标悬停，重要信息不能仅藏在这里。
- 指令例句：给导出图标添加 Tooltip；关键说明同时保留可见或触摸可访问入口。分组延时与热启动读取 [025 配方](recipes/hover-intent.md)，需要停留阅读时保留浮层可悬停区域。
- 媒体取舍：锚点位置与简短解释由图片表达，悬停与离开规则由文字描述。

- **实现步骤**　复用自定义轻量浮层，锚定图标／文字，面板只放简短不可交互说明；通过可访问描述关联，按悬停延时和浮层边界配方支持焦点显示、Esc关闭和临边避让。
- **验收**　鼠标停留与Tab都能读取，切换锚点时内容准确，窄屏可经等价入口读取，只有一个气泡且不被裁掉。

<!-- ui-atlas:details overlays/tooltip -->
- 原尺寸图片：[01 · 2880×1770](../assets/details/overlays/tooltip-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![气泡提示：原尺寸独立参考](../assets/details/overlays/tooltip-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="popover"></a>
## 气泡卡片 / Popover

- 标识：`overlays/popover`；类型：组件／效果。
- 效果要点：点击触发，在锚点附近展示较丰富的内容甚至操作按钮；例子为点击头像展示客户信息。
- 指令例句：点击客户头像打开带详情和操作的 Popover。
- 媒体取舍：重点是锚定位置、内容与操作构成，图片加触发规则足够。

- **实现步骤**　锚点用可操作控件并绑定展开态，点击打开近旁面板，按内容放标题和操作；Esc关闭并处理焦点返回，挂载后测量并翻转。
- **验收**　点击面板内按钮正常执行，外部点击和Esc按设计关闭；贴边、滚动、内容增高时仍完整。

<!-- ui-atlas:details overlays/popover -->
- 原尺寸图片：[01 · 2880×1770](../assets/details/overlays/popover-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![气泡卡片：原尺寸独立参考](../assets/details/overlays/popover-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="popconfirm"></a>
## 气泡确认框 / Popconfirm

- 标识：`overlays/popconfirm`；类型：组件／效果。
- 效果要点：在删除按钮旁用小气泡询问是否确定，视觉负担低于整页确认弹窗。
- 指令例句：在这一行删除按钮旁显示 Popconfirm，提供取消和确认删除。
- 媒体取舍：重点是就地确认的位置与按钮，图片加确认规则足够。

- **实现步骤**　锚定触发操作，写出对象和影响，放取消与明确动词的确认按钮；外部关闭按取消处理，提交防重，超出简短确认范围时用Alert Dialog。后台真实删除走其专用流程。
- **验收**　取消、失焦、滚动关闭都不会提交，确认只触发一次，失败可读并可重试。

<!-- ui-atlas:details overlays/popconfirm -->
- 原尺寸图片：[01 · 2880×1770](../assets/details/overlays/popconfirm-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![气泡确认框：原尺寸独立参考](../assets/details/overlays/popconfirm-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="dropdown-menu"></a>
## 下拉菜单 / Dropdown Menu

- 标识：`overlays/dropdown-menu`；类型：组件／效果。
- 效果要点：点击后向下展开一串操作选项，如头像菜单中的设置、退出登录。
- 指令例句：点击头像展开 Dropdown Menu，包含设置和退出登录。菜单执行动作，触发按钮保持入口名称；与保存值的 Select 区分，先读 [020 控件选型](recipes/control-selection.md)。
- 媒体取舍：重点是操作列表及触发入口，普通展开无需单独保留 GIF。

- **实现步骤**　菜单按钮常显动作名和展开状态，列表放命令、分组及可辨认的禁用项，按上下键与Esc语义复用已有组件；按浮层边界配方处理定位和内滚动。
- **验收**　打开后键盘可逐项访问，执行命令后入口文案稳定，临底菜单可以访问末项。

<!-- ui-atlas:details overlays/dropdown-menu -->
- 原尺寸图片：[01 · 2880×1770](../assets/details/overlays/dropdown-menu-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![下拉菜单：原尺寸独立参考](../assets/details/overlays/dropdown-menu-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="safe-cascade-menu"></a>
## 带安全三角区的级联菜单 / Safe Triangle Cascading Menu

- 标识：`overlays/safe-cascade-menu`；类型：组件／效果。
- 效果要点：用上一指针位置和子菜单近侧两角构造安全三角区，保护斜向移动；220ms 打开、360ms 关闭、1200ms 保护上限。
- 实现关注：保存最近两个 pointermove 坐标，以较早坐标作三角顶点。指针向子菜单移动时忽略路过行的高亮与打开；每 80ms 重查，离开保护区或达到 1200ms 后切换。拖过文件夹时用 420ms 打开。右侧不足时左翻，三角区改接子菜单右边；离开再返回取消关闭计时。行高亮由状态驱动，不能依赖 CSS :hover。
- 验证重点：检查缓慢斜移、停在保护区、快速往返、左右翻转、独立滚动、触摸和方向键；Esc 关闭并归还焦点。
- 指令例句：参考 overlays/safe-cascade-menu，用上一指针位置和子菜单近侧两角构造安全三角区，保护斜向移动；220ms 打开、360ms 关闭、1200ms 保护上限。
- 通用悬停意图另读 [025 配方](recipes/hover-intent.md)，不无条件覆盖本菜单已选时序与键盘规则。
- [完整配方与效果参考](recipes/safe-cascade-menu.md) · [效果图](../assets/recipes/safe-cascade-menu.jpg)。
- 媒体取舍：高清图片用于观察父子菜单的层级与间距；安全区的指针轨迹和延时仍需在项目中验证。

<a id="overlay-decision"></a>
## 提示、跟随气泡与浮层决策 / Floating UI Decision Guide

- 标识：`overlays/overlay-decision`；类型：选型／纠错。
- 效果要点：按解释对象、可逆性、影响范围、表单长度和是否需要对照页面，在 Tooltip、Cursor Tip、Popover、Popconfirm、Dialog、Drawer 与独立页之间选型。
- 实现关注：元素的简短解释用 Tooltip；区域内持续读数用跟随气泡；有可点击操作改为 Popover。可撤销操作在产品规则允许时执行并提供真实 Undo；单项不可逆操作可用就地确认，影响大、批量或需决策用 Dialog。短表单且无需参照页面用弹窗；长表单或需对照页面用抽屉；主要任务或需独立 URL 用页面。现有保存机制优先，不把所有抽屉表单改为即时保存。
- 验证重点：逐个记录触发、内容、当前与目标类型；检查确认前不执行、取消可恢复、未保存退出提示、焦点回归、视口避让，以及键盘与触摸入口。
- 指令例句：参考 overlays/overlay-decision，按解释对象、可逆性、影响范围、表单长度和是否需要对照页面，在 Tooltip、Cursor Tip、Popover、Popconfirm、Dialog、Drawer 与独立页之间选型。
- [完整配方与效果参考](recipes/overlay-decision.md) · [效果图](../assets/recipes/overlay-decision.jpg)。
- 媒体取舍：保留未遮挡抽屉主体的打开片段，用于观察覆盖层、侧向入场和表单的关系。

- 连续动效：[GIF 片段](../assets/recipes/overlay-decision.gif)。
- Toast、Notification 与持久反馈的详细选型见 [016 配方](recipes/toast-vs-notification.md)。

<a id="hover-intent"></a>
## 悬停延时与切换意图 / Hover Intent

- 标识：`overlays/hover-intent`；类型：选型／纠错。
- 效果要点：025：Label／Card／Preview 的初次延时、热启动、离开容错与停稳切换；主职为动作、输入或决策的浮层优先显式入口。
- 实现提示词：读取 [025 完整配方与提示词](recipes/hover-intent.md)，先输出每处诊断，再配置现有库与必要共享意图状态；保留点击、键盘和触摸语义。
- 核对要点：穿越间隙、斜向路过其他行、快速返回与 Escape 不闪关或误切；已有焦点不被指针抢走，同组热启动局部隔离，关闭不重开。
- 媒体取舍：资料卡和大预览各一张清晰局部，Label 复用已有 Tooltip，不重复素材；时序、路径和热区在产品中验证。

<!-- ui-atlas:details overlays/hover-intent -->
- 原尺寸图片：[01 · 945×510](../assets/details/overlays/hover-card.webp) · [02 · 1300×1325](../assets/details/overlays/hover-preview.webp)。
- 多图用途：含操作的资料卡与文档预览各一张清晰局部，Label 复用已有 Tooltip 图片，不重复存图；静态图不证明延时、热启动、指针速度、连接热区和连续切换。
- 清晰度边界：从 2160×2880 视频直接解码，原像素裁切为资料卡 945×510、预览 1300×1325，WebP 质量 98，无放大、锐化、涂抹或跨帧修补；避开计时标签、署名光标和底部讲解。未包含完整触发器和连接路径，时序与键盘需实际验证。

![悬停延时与切换意图：原尺寸独立参考](../assets/details/overlays/hover-card.webp)
<!-- /ui-atlas:details -->

<a id="overlay-boundaries"></a>
## 浮层边界与自适应定位 / Overlay Boundaries

- 标识：`overlays/overlay-boundaries`；类型：设计规则／组件审查。
- 效果要点：修复临边溢出、长内容裁切、固定栏遮挡与重定位过期，落在共享组件；普通浮层四边16px起，菜单8px起，先翻转再平移限高，模态层独立处理。
- 指令例句：先列各组件现状、失败场景、根因、修复与参数表，再按我选定的行修复；回到长列表末行、滚动面板与窗口四角验证。
- [026 完整配方与实现提示词](recipes/overlay-boundaries.md)。保留已有键盘语义，不擅自替换Dialog或新增依赖。
- 媒体取舍：复用[原尺寸菜单参考](../assets/details/overlays/dropdown-menu-hd-01.webp)，不新增重复图片；静态图仅表示结构，不能证明定位及连续交互通过。
