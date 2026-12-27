# 清爽蓝白后台：组件动效与状态实现

这是 [后台风格配方](recipes/clean-admin.md) 的动效部分，几何与状态见 [组件规范](admin-components.md)，页面组合见 [逐页提示词](admin-pages.md)。目标是将同一套动画写进实际项目的可复用组件；参数和触发语义必须同时保留。按页面使用相关行，不能因为清单完整就让页面同时播放所有效果。

## 运行基线

曲线 `spring = cubic-bezier(.2,.75,.25,1)` 是平滑偏出场曲线，不是物理弹簧，也没有回弹过冲。按压／颜色变化多用120–180ms，组件位置切换约240–300ms；`ease` 在下面表示参考代码的具体原值。忠实复刻时按表实现，不用另一份通用缓动配方批量覆盖这些已有参数。

状态动画由实际交互或请求驱动；等待完成不依赖动效结束。鼠标离开、快速切换、Escape、路由离开和卸载都须清理对应任务。循环只在busy时运行；静态会话骨架没有shimmer、logo飞入或假的加载进度。减弱动态见末尾规则。

实现或精修组件动效时，同时按[动效编排与参考还原](admin-motion-direction.md)建立动作合同：触发、固定锚点、运动层、共享进度、时序、打断与终态。复杂参考先拆特征帧，核对图形、路径、遮挡及收尾；不能用相似静止外观替代指定动作。本文和组件专项已有参数优先。仅制作动图／视频时再读其展示与导出章节，不把演示指针、镜头或自动流程接入正式后台。

先按[操作与画面对照](admin-interaction-quality.md#clean-admin-effect-sequences)确定哪些元素固定、哪些移动以及由谁裁切。需要卡片摘要与详情连续展开、分组勾选后补位、活动热力图详情条时，按[连续卡片](admin-interaction-quality.md#clean-admin-card-continuity)、[清单重排](admin-interaction-quality.md#clean-admin-checklist-reflow)和[热力图交互](admin-interaction-quality.md#clean-admin-activity-heatmap)实现；稳定数据身份、自然高度、焦点与快速反向优先。保存／上传／恢复的视觉反馈按[真实状态](admin-interaction-quality.md#clean-admin-state-feedback)触发，不以动画播放完作为业务成功，不让展示型堆叠和镜头动画替换默认后台布局。

顶部栏完整结构及图标见 [顶部栏规范](admin-topbar.md)。刷新图标普通hover转35deg／450ms cubic-bezier(.4,0,.2,1)，busy时按下表旋转与波纹；减少动态同时取消hover旋转及busy循环，不能只关transition却留下更高优先级的busy animation。搜索、主题与账户弹层沿用目标项目可靠组件，不额外叠一层入场。

通用入场调校可参考[027精致入场](recipes/elastic-entrances.md)，但本文件已有参数与移动导航不透明面板／遮罩规则优先，不额外叠回弹、背景缩放或全层淡入。

## 弹层从触发位置展开与退出

菜单／Popover使用缩放或位移过渡时，运动起点与最终放置方向一致：按钮下方右对齐的菜单从靠按钮的上侧角展开；翻到上方或侧边时同步调整起点，箭头、定位与过渡不能各用一份过期placement。图表提示位置实时跟随数据锚点，不能通过过渡把它拖离当前柱顶。优先沿用组件库的最终placement与过渡，不额外套一层缩放，不批量替换本文件已有时长和曲线。

退出沿进入方向反向复原，快速开关从当前状态衔接，取消旧定位／动画任务；业务状态、焦点返回和下一次输入不能等待装饰动画。关闭即停止内部交互，退出结束后再卸载视觉层；库已处理的焦点与关闭生命周期不重复接管。减弱动态直接呈现结果，保留可见焦点与最终方向。

行内次要动作若按业务采用hover显现，键盘focus-within同样显现，触摸／无hover设备保留可见入口，显示前后预留空间不挤动文字；主动作、危险操作唯一入口和已有常显KPI圆箭头不能因此被隐藏。

核对右对齐／边缘翻转／滚动／快速反向开关／键盘关闭／减弱动态，运动方向、箭头朝向、最终位置和输入响应保持一致。

移动导航的遮罩颜色、面板不透明、同步进退、反向与退出后清理按[专项要求](admin-mobile.md#clean-admin-mobile-scrim)，其局部规则不改变其他浮层和电脑端动效。

<a id="clean-admin-continuous-layouts"></a>

## 连续卡片、清单与内嵌详情的组合规则

默认后台实际出现这三类业务组件时，采用[交互专项](admin-interaction-quality.md)的对应动作，并先操作[可运行参考](templates/clean-admin/index.html)中的01、02、03及31。它们是局部组件变化，不是给页面增加镜头推进、整页缩放或黑色主题；外观沿用当前浅深主题、字体与组件尺寸。

| 组件 | 保持的身份与运动 | 必须补齐的细节 |
|---|---|---|
| 摘要与报告切换 | 前后摘要收窄，中央卡展开；同一标题、负责人和内容ID随卡连续换位，正文在空间展开后显现 | 媒体、趋势、条形报告可共用壳层，但不能靠整块淡入切图。保留顶底摘要与稳定外框，文字不随形变拉伸；移入蓝色摘要仍保持白字可读 |
| 多份分组清单 | 紧凑清单行展开成自身卡头与组正文；切另一份时两者并行收展，相邻清单按真实高度让位 | 每份保留自己的分组、计数、头像、待编辑内容和完成状态。组头折角独立于清单展开；行内新增在所在组插入，空输入不创建；仅未完成视图在真实确认后勾选、短显、收行、补位、改计数，撤销回原组与原位置 |
| 热力图内嵌来源 | 固定卡片左右及底边，底部条向上覆盖原网格，三个来源图标从横排移至各自明细行 | 标题和折角跟随面板上缘，图标每个只渲染一次并按来源ID定位；数值后显，关闭原路收回。保留日期状态，背景层不可穿透或残留tooltip |

连续展开默认沿用280ms曲线，组头折角240ms、正文局部显隐120–160ms、勾选后让位180–240ms；这些是本风格实现起点，不宣称为素材逐帧测量值。手势跟手阶段不加缓动，点击在进行中可反向接管。每个层只有一个运动职责；父子都动时将几何统一到同一局部坐标，禁止重复累计位移。

先按组件建立稳定ID、初始矩形、目标矩形、固定边和裁切宿主，再实现状态与动画。收起区退出Tab和命中测试；换清单保留未提交草稿，真实权限、接口和删除认证照旧。减少动态直接切换同一最终状态。逐项核对初始、四分之一、半程、终态、快速反向、最后一行、窄屏和键盘，不能以终态相似代替连续动作。

## 按需数据动效与重复排除

新增环形仪表、月度台历或AI任务等待时，读取[数据动效专项](admin-data-motion.md)，先按其“优先关系”查重。对应[可操作参考](templates/clean-admin/index.html)32–34：弧线／端点／读数同源，台历翻页保留真实月份与事项，任务等待只在pending运行。普通KPI、比例环、日期筛选和静态骨架继续沿用原规范；不叠扫光、手机灵动岛或视频镜头运动。已覆盖的日期金额联动、排序、上传、OTP、对象矩阵、拖拽及搜索轮播复用原章节，不重复新增。

## 动效覆盖清单

| 组件／场景 | 触发 → 可见变化 | 时间与曲线 | 实现与终态约束 |
|---|---|---|---|
| 普通主／次按钮 | hover改表面／边界，按下scale(.975)，松开恢复 | transform120ms ease；背景／阴影160ms ease | 禁用不执行也不按压，焦点环保留；标题操作38px高 |
| 箭头蓝底展开按钮 | hover或focus-visible：左蓝块铺满、三点出现、白字；离开收回 | width300ms spring；文字／三点180ms ease；按压150ms | 下方有完整片段，外层宽度不变化 |
| 图标／表格操作按钮 | hover显背景与边界，按下轻移或缩放 | 160–200ms ease；表格按下translateY(1px) | 不能改变整行布局，保留操作名称 |
| 勾选与切换项 | 仅真实checked变化更新小框／拇指；点击无关空白不播放动画、不闪标签选区 | 沿用已有库的局部状态过渡，不给整行active／ripple／transition:all | 按[点击稳定合同](admin-components.md#clean-admin-checkbox-click-stability)检查快速连击／双击、label一次切换、键盘focus-visible；不重挂载、不强制blur、不反复清空选区 |
| 高风险删除 | 确认对象→真实二级认证→服务端删除成功后移除记录及补位 | 沿用Dialog与忙碌按钮时序，减弱动态直接更新结果 | 按[删除合同](admin-components.md#clean-admin-delete-step-up)执行；不在认证完成前播放删除动画或乐观移除，不以动画／第二次确认／滑动验证替代再认证；失败保留记录，晚到响应不越过取消 |
| 侧栏项 | hover浅蓝，选中蓝色渐变，标签／图标／计数与背景同步换色 | hover背景120ms ease、阴影160ms；选中前景不补间 | active由当前路由驱动；按组件规范防闪动，不给菜单文字叠加淡入淡出或重挂载 |
| 侧栏折叠／手机导航 | 桌面64px窄栏与完整栏互换；手机从左进入 | width／transform260ms spring | 桌面由侧栏内部按钮控制88px／256px壳层且保留原时序；移动按[遮罩分层与连续开关](admin-mobile.md#clean-admin-mobile-scrim)执行：不透明面板transform与独立遮罩opacity同步260ms，退出完成才撤模态 |
| 打开的页面页签 | 标记移动到当前页签的位置并匹配宽度 | transform／width300ms spring，文字160ms | ResizeObserver与rAF测量；不滚动整个文档、不夺焦点 |
| 分段选择 | 同一蓝色背景滑到选中项、白字切换 | transform280ms spring，白色前景与滑块同范围裁切 | radiogroup、单一Tab入口、方向键／Home／End；默认值需有效 |
| 数字滚动 | 旧数字向上85%淡出，新数字从下85%进入 | 每段180ms spring，opacity180ms ease | 按位Transition out-in；从右侧稳定key，分隔符不占等宽数位 |
| 状态徽标 | 同一位置图标缩小旋出、下一个放大归位；文案同步 | 图标／opacity每段140ms ease | out-in；scale(.5)、进-40deg／退40deg；loading图标900ms linear转圈 |
| 大KPI | hover上移3px并增加阴影 | transform／shadow180ms ease | 入场动画结束须释放transform，或用外层做入场 |
| KPI圆形箭头 | 无箭杆细chevron常显；入口hover／focus-visible由右上折角转为右尖括号，圆面变亮；离开复原 | rotate(-40deg→0)200ms ease | 外层32px、基准SVG15px；不能用完整↗替代；点击直达真实页面，不移动数值或hint |
| 普通摘要卡 | hover上移2px，轻边界变化 | transform180ms ease、边界160ms | 四色是装饰分类，不替代业务状态 |
| 快捷操作卡 | hover图标rotate(-7deg) scale(1.08)，右箭头右移3px | 图标260ms spring；右箭头220ms spring；颜色160–180ms | 卡片外层轻上移2px；focus也须有可见反馈 |
| 产品卡 | hover上移3px、蓝边、阴影加深 | transform220ms spring；border／shadow180ms | 三列布局稳定，菜单开合不让卡片抖动 |
| 分组展开按钮 | 箭头翻转、内容连续展开或收起 | 箭头240ms spring；内容280ms cubic-bezier(.4,0,.2,1) | 使用真实高度，能中途反向；同步修正页底滚动 |
| 目录／排查／记录行 | hover浅蓝，当前项左3px强调；末尾箭头右移3px | 背景140–180ms ease，箭头160ms | 行内菜单与选择控件保持独立点击语义 |
| 表格与复制按钮 | hover／选中背景、复制反馈浮层进入退出 | 行背景140–160ms；复制按钮140ms | selected保留checkbox；复制失败显真实原因 |
| 多选浮动操作栏 | 至少一条选择时从下14px、scale(.96)淡入 | 入opacity220ms ease、transform300ms spring；退150ms ease | 固定居中保留translateX(-50%)；清空选择时退出，不能遮住分页 |
| 页内容入场 | view从opacity .72到1；页标题从下5px进入 | view160ms ease-out；标题220ms ease-out | 不把换页做大幅弹跳；不每次刷新重放整个壳层 |
| KPI错峰 | 四个卡依次从下5px淡入 | 240ms；延后0／30／60／90ms | 不把动画延迟用于隐藏已完成数据 |
| 用户中心内容 | 内容面从下4px、opacity .4入场 | 180ms ease-out | 保留当前表单编辑值，不为动画重建输入 |
| 文档中心 | 整体从下7px淡入；目录／工具轻变色 | 入380ms cubic-bezier(.2,.72,.2,1)；控件160–180ms | 目录滚动距离≤2屏且未减弱动态才smooth，远距离直接定位 |
| 概览活动卡 | 从下8px淡入；活动行hover轻亮 | 入420ms ease；行背景160ms | 只对首次内容呈现用；同卡不要叠两条transform动画 |
| 进度环 | 实际占比改变时环线补到新位置 | stroke-dashoffset400ms spring | r51、周长2π×51、线宽6；0总量显示暂无数据，不伪造百分比 |
| 刷新按钮 | busy时转圈+外框向外淡出的波纹 | spin720ms linear循环；pulse900ms ease-out | pulse从opacity .42/scale .76到0/1.08，75%完成；busy结束停循环 |
| Tooltip／菜单／Popover | hover或聚焦后浮出、离开收回；菜单点击展开 | 此风格Tooltip指针show-after180ms、联合区域hide-after100ms、offset8px；键盘聚焦可立即显示；库自身过渡 | 按组件规范自定义气泡，不用HTML title；鼠标完全静止也能打开，移入正文可停留，Esc抑制原地重开；别给库过渡再套一层随机动画 |
| 弹窗／详情抽屉／消息 | 按现有库的进入退出与遮罩呈现 | 保留库实际主题过渡值，不另猜一个固定时长 | 关闭阶段结束才卸载；焦点、Escape、遮罩规则按职责 |
| 账号提醒弹窗 | 从下6px、scale .985、透明进入 | 200ms cubic-bezier(.2,.8,.2,1) | 退出沿用弹窗库；不要两个层同时缩放同一面板 |
| 重认证提示 | 从下7px、scale .985、透明进入 | 200ms cubic-bezier(.2,.8,.2,1) | 倒计时由真实会话策略确定，不把动画当注销条件 |
| 登录品牌标记 | hover轻上移1px、rotate(-2deg)、scale(1.03) | 220ms cubic-bezier(.2,.8,.2,1) | 只是标记微反馈，不让整页长期漂浮 |
| 登录／通用输入与提交 | focus只强化原字段边界、密码显隐、错误行、忙碌箭头／文案 | 字段仅border-color约160ms；背景／内部填色阴影无补间，禁止transition:all；按钮复用上方 | 已有值再次点击、候选回填／取消与失焦聚焦不得瞬间闪蓝底；内填充常驻；显隐保留输入值／焦点，用户名／密码autocomplete、输入400字重及正常选区高亮保留 |
| 拼图验证 | 指针／触摸move中实时跟随，拼图按同一进度映射；验证中转圈，错误可重试 | 拖动无easing或位置transition；验证spinner800ms linear | 轨道50px、thumb48px；range由input驱动，自定义按[移动端输入合同](admin-pages.md#clean-admin-login-slider-touch)处理手势／捕获／取消，ready后聚焦滑块 |
| 保存设置 | dirty→保存中→成功绿面→恢复，spinner | 表面180ms ease；spinner720ms linear；成功反馈1600ms | 原视觉有约450ms最短反馈窗口；新产品不以它阻挡已完成结果或导航 |
| 备份／任务运行 | 运行状态珠呼吸，动作图标转圈，完成切状态 | 珠1250ms ease-in-out；通用spin800ms；测试720ms、目标运行780ms linear | 珠50% scale1.06与7px柔环；任务结束停止，不展示真实日志作素材 |
| 发布校验与图表加载 | 对应busy图标旋转，图表局部降透明与轻模糊 | 校验850ms linear；图表spinner720ms linear | 已加载数据优先保留；不让加载遮罩成为状态唯一说明 |
| 静态加载骨架 | 等会话／数据时保留壳层与块状占位 | 无循环动效 | 不把静态原型误补成shimmer或重复入场 |

原样式中旧版本的 `view-in`、`console-view-in` 和历史滑块 `.04s left` 还可能存在，但最终页面已由后层规则与当前组件覆盖；不要把这些历史规则再次叠加。上表按职责归并同类效果，库内置的Select、Switch、Checkbox、Dialog、Drawer等保留库自己的可访问行为和实际过渡，不重造一套隐含时序。

## KPI圆形跳转入口

概览大KPI右上角使用独立圆形导航入口，完整结构、颜色和CSS见 [组件规范的大KPI合同](admin-components.md#clean-admin-metric-contract)。默认黑15%圆面、白28%边、箭头−40deg；入口hover／focus-visible时白24%圆面、箭头0deg，200ms ease；离开或失焦恢复。桌面32×32，≤600时40×40。父卡上移3px与此旋转分属不同层；初次入场结束不能继续占用父卡transform。

入口内固定使用组件规范的15px无箭杆细chevron路径，fill=currentColor、stroke=none；默认旋转后是折角，悬停终态是细右尖括号。不能仅因方向相近而换成完整ArrowUpRight／↗、ExternalLink或Bold图标，也不能再描边加粗。默认、悬停与复原都沿用同一路径，不在两个不同图标之间切换。

点击或键盘Enter直接进入真实业务路由；动画不延迟跳转，不自动另开窗口。鼠标只停在卡片其他区域时是卡片抬升，停到圆入口才触发箭头旋转；键盘聚焦入口也得到完整反馈。减弱动态下直接切换箭头终态，取消位移和过渡。导航链接不套提交按钮的loading、成功或disabled状态。

此圆形入口与下方的蓝块铺满／三点按钮属于两个不同组件：圆形入口没有三点、展开底色或文字推移，不能相互替换。验收必须检查默认、旋转中间态、悬停终态、离开、键盘聚焦、真实跳转及返回后状态。

<a id="clean-admin-arrow-reveal"></a>

## 箭头展开按钮：尺寸、结构与完整动效

![默认状态](../assets/details/enterprise-workbenches/clean-admin-arrow-default.webp)

![悬停展开状态](../assets/details/enterprise-workbenches/clean-admin-arrow-expanded.webp)

关键是外层按钮宽度稳定，左蓝块绝对定位且在文字下方展开；箭头与三点属于蓝块内部。不是让一个普通蓝色按钮增长，也不是“hover时把文字往右推”。三点只是静态小圆点淡入，没有跳动循环。

**页头几何。**移动端按[控件规范](admin-mobile.md#clean-admin-mobile-controls)最小高44px，蓝块与箭头垂直居中。桌面外框含边框高38px、圆角11px、边框1px，上下padding为0，与相邻主按钮同高且顶底对齐，操作间距8px。按文字实宽收窄，外宽＝56px左留白＋标签实宽＋15px右留白＋2px边框。12px字的五至六个汉字约133–145px，“查看公开页面”以约145px为基准，实际宽度随项目字体测量。这个量级只针对示例短标签，不给所有文案写同一宽度。清除库的min-width、全宽、flex-grow、大尺寸padding及内部标签额外留白；页头容器可换行，按钮和标签完整移动。极窄时先采用同义短标签，并保留可理解的完整操作名称。

外层按业务语义选择：导航用真实的`<a href>`，原地操作用明确type的`<button>`并保留原有事件。**以本节两张图为准：14px SVG盒内只有两段细白线组成的右折角，1.4px描边，无横杆、无实心填充。**静止与展开沿用同一图形和坐标，不使用带横杆的ArrowRight或带旋转的KPI圆入口。内蓝块和展开外描边共用纯色`#2478ff`，蓝块外保留一圈面板底色；默认外边框为line，hover／focus-visible直接将原1px边框变蓝。将样式落实在实际可点击外框上，检查组件库包装层和边框覆盖。

```html
<button type="button" class="console-arrow-button">
  <span class="arrow-expansion" aria-hidden="true">
    <svg viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="1.4"
      stroke-linecap="round" stroke-linejoin="round">
      <path d="M5 2.5 9.5 7 5 11.5" />
    </svg>
    <i></i><i></i><i></i>
  </span>
  <span class="arrow-button-label">查看业务记录</span>
</button>
```

```css
.console-arrow-button {
  --arrow-reveal-fill:#2478ff; --arrow-reveal-ink:#fff;
  position:relative; isolation:isolate; display:inline-flex; align-items:center; box-sizing:border-box;
  flex:none; inline-size:fit-content; min-inline-size:0; max-inline-size:none;
  block-size:38px; min-block-size:0; max-block-size:none;
  padding:0 15px 0 56px; gap:0; overflow:hidden;
  border:1px solid var(--line); border-radius:11px;
  background:var(--panel); color:var(--text); box-shadow:var(--shadow-sm);
  font:500 12px/1.25 var(--sans); text-decoration:none; cursor:pointer;
  transition:transform 150ms ease,border-color 180ms ease;
}
.arrow-expansion {
  position:absolute; z-index:0; box-sizing:border-box; pointer-events:none;
  top:4px; bottom:4px; left:4px; width:28px;
  display:flex; align-items:center; gap:5px; padding:0 7px; border-radius:7px; overflow:hidden;
  background:var(--arrow-reveal-fill); color:var(--arrow-reveal-ink);
  transition:width 300ms cubic-bezier(.2,.75,.25,1);
}
.arrow-expansion svg { flex:0 0 14px; width:14px; height:14px; display:block; color:var(--arrow-reveal-ink); }
.arrow-expansion i {
  flex-shrink:0; width:2px; height:2px; border-radius:50%;
  background:currentColor; opacity:0; transition:opacity 180ms ease;
}
.arrow-button-label { position:relative; z-index:1; color:var(--text); white-space:nowrap; transition:color 180ms ease; }
.console-arrow-button:focus-visible:not(:disabled) { border-color:var(--arrow-reveal-fill); }
.console-arrow-button:focus-visible:not(:disabled) .arrow-expansion { width:calc(100% - 8px); }
.console-arrow-button:focus-visible:not(:disabled) .arrow-button-label { color:var(--arrow-reveal-ink); }
.console-arrow-button:focus-visible:not(:disabled) .arrow-expansion i { opacity:.7; }
@media(hover:hover) and (pointer:fine) {
  .console-arrow-button:hover:not(:disabled) { border-color:var(--arrow-reveal-fill); }
  .console-arrow-button:hover:not(:disabled) .arrow-expansion { width:calc(100% - 8px); }
  .console-arrow-button:hover:not(:disabled) .arrow-button-label { color:var(--arrow-reveal-ink); }
  .console-arrow-button:hover:not(:disabled) .arrow-expansion i { opacity:.7; }
}
@media(max-width:960px) {
  .console-arrow-button { block-size:auto; min-block-size:44px; max-inline-size:100%; padding-block:8px; font-size:14px; }
  .arrow-button-label { white-space:normal; overflow-wrap:anywhere; }
}
.console-arrow-button:active:not(:disabled) { transform:scale(.975); }
.console-arrow-button:focus-visible { outline:2px solid var(--accent); outline-offset:3px; }
.console-arrow-button:disabled { opacity:.5; cursor:not-allowed; }
@media(prefers-reduced-motion:reduce) {
  .console-arrow-button,.arrow-expansion,.arrow-expansion i,.arrow-button-label { transition:none; }
  .console-arrow-button:active:not(:disabled) { transform:none; }
}
```

**按完整状态验收。**默认是左侧紧凑蓝块＋白色细右折角，文字显示正文色、三点opacity0。hover／focus-visible后，蓝块以300ms向右铺至边框内侧4px处，外框180ms描蓝，箭头坐标与尺寸固定，三个2px小点180ms淡入至.7，标签180ms转白。离开且无键盘焦点时从当前位置连续收回28px，边框、三点与文字恢复。快速反向从当前帧接管，箭头／点／标签不拉伸、不位移。按下只做150ms的.975倍视觉缩放，释放恢复，布局占位保持原高度。

背景扩展层在文字下方，裁住其内的三个小点，使点只在蓝面覆盖到的位置显示。展开和收回期间，箭头和文字仍各自停在原位，右侧主按钮保持对齐。浅深主题沿用独立的白色前景与纯蓝色面。展开时要同时看到细蓝外框、四边面板色间隔、纯蓝内面、细白折角、白色三点和白字。悬停时外框沿用原有1px边框，键盘另有可辨认的focus-visible轮廓。

先测默认态外框、文字实宽与左右padding，同排主次按钮外框高度与顶底偏差均≤1 CSS px。再检查窄屏、长文案和200%缩放。实际操作核对默认→移入约80／160／300ms→持续停留→离开→尚未收完再次进入，并测Tab、Enter、禁用与减弱动态。放大终态，确认折角无横杆、外框为1px蓝描边、内面是纯蓝、四边各留4px面板色。除按压视觉缩放外，外框、前景和邻按钮位置稳定。禁用按钮不展开或执行，减弱动态直接切换反馈。

蓝块是局部绝对层，动画width不参与周围布局。若目标项目统一要求仅transform，可将蓝色装饰面分离并对它scaleX；箭头与小点必须另放不缩放层，并复测视觉，不能直接把上面整个蓝块scaleX导致图标变形。较长按钮文案先留足箭头和三个点的固定区域；禁用组件不因hover误展开。

## 分段滑块与页面页签

分段筛选的完整结构、默认／选中／hover／focus／disabled、计数、窄屏与键盘实现见 [菜单与筛选规范](admin-navigation.md#clean-admin-segmented)。不能仅执行下面的动画摘要而沿用另一套按钮外观。

分段选择用一个共享indicator，不在各项分别淡入蓝底。容器padding4px、圆角11px、桌面高38px起、移动高54px起；内部indicator从left4px、top/bottom4px开始，宽`(100%−8px)/N`，圆角7px，蓝色渐变`#3484ff → #1764e7`。以自身宽度为基准`translateX(index×100%)`，280ms spring移动；indicator不接收指针。执行[切换同步合同](admin-navigation.md#clean-admin-selection-sync)，只有被蓝面覆盖的部分显示白色前景。无法同步裁切时同帧切换整组，禁止保留移动蓝块却让目标文字提前变白。

数据只有一个modelValue；左右键循环，Home/End首尾；只有当前选项tabindex0，其他−1。如果初始值不在options中，使用第一个有效值或显式空选项，同时保证视觉与aria-checked一致；不要让画出的第一段选中但全组都不可Tab进入。`role=radio`必须在radiogroup中，selected值与chip计数同步。

页面页签宽度可不等：渲染后测量当前项offsetLeft／offsetWidth，更新共享标记的transform／width，300ms spring；ResizeObserver监听轨道尺寸，watch当前页与打开列表后nextTick再测量。rAF只合并测量，不每帧无条件轮询。当前项在轨道外时只调整轨道scrollLeft，不能用默认scrollIntoView拉动整个文档。关闭项时选中邻页，清理observer和待执行frame。

## 数字、徽标与进度

```css
.number-slot { display:inline-flex; overflow:hidden; line-height:1.2; }
.number-slot.is-digit { width:.64em; justify-content:center; }
.number-roll-enter-active,.number-roll-leave-active {
  transition:transform 180ms cubic-bezier(.2,.75,.25,1),opacity 180ms ease;
}
.number-roll-enter-from { transform:translateY(85%); opacity:0; }
.number-roll-leave-to { transform:translateY(-85%); opacity:0; }
.badge-swap-enter-active,.badge-swap-leave-active {
  transition:transform 140ms ease,opacity 140ms ease;
}
.badge-swap-enter-from { opacity:0; transform:scale(.5) rotate(-40deg); }
.badge-swap-leave-to { opacity:0; transform:scale(.5) rotate(40deg); }
```

数字格式化后逐字符显示，数位key取`digits.length-index`，每个字符再以digit作子key配合out-in过渡。屏幕阅读器读完整格式化值，动画字形aria-hidden；分隔符与小数点不误当数字。位数变化、1000→999、快速连续更新也要验证。数值一旦变化立即反映真实目标，不用计时器慢慢制造虚假中间业务数。

徽标只替换状态图标，外部胶囊位置稳定，label与tone同一数据源；loading图标循环，success／warning／danger／info静止。进度环按`ratio = total>0 ? clamp(value/total,0,1) : 0`，dasharray为2π×51，dashoffset=周长×(1−ratio)；配文字与可访问名称，减弱动态时直接到真实比例。

## 折叠、滚动与打断

分类目录的内容高度不固定，使用Web Animations API从当前可见height／opacity到真实展开height或0。280ms，`cubic-bezier(.4,0,.2,1)`。新反向动作开始前读取当前getBoundingClientRect().height与computed opacity并写回，取消旧animation后由当前帧接管；不能先清空height导致闪回自然高度。

实现时需同时处理这些状态：

1. 每个元素仅一个运行状态，保存animation、rAF、done、opening、滚动锁及临时占位。新动作以当前画面接管；旧finished回调先核对身份，避免关闭新动画。
2. 收起前预留必要文档空间，再测量收起后最大scrollTop；若当前在页底，仅把scrollTop同步插值到合法目标，防止浏览器先夹紧滚动位置。滚动校正和高度使用同一动画progress。
3. 期间临时关闭scrollingElement的overflow-anchor与smooth scroll，结束恢复原内联值；多实例共享时用引用计数锁，不能互相提前恢复。
4. 收起内容立即inert，避免Tab落入不可见控件。完全收起才由框架移除；完成或卸载清理height／opacity／overflow／inert、占位、监听与frame，不残留空白。
5. 用户wheel／touchstart／滚动按键优先，中止自动滚动拉回；减弱动态时立即切状态并仅作必要的合法scrollTop修正。

框架入口可以是Vue的`Transition :css="false"`，分别接enter／leave／enter-cancelled／leave-cancelled；其他框架按相同生命周期实现。若已有库能完整提供反向接管与滚动处理，复用而不重复执行两条高度动画。

## 登录、浮层与任务反馈

- 登录页品牌标记可响应hover，输入仅原有边框变色、密码显隐不丢值。登录统一按[滑动拼图合同](admin-pages.md#clean-admin-login-slider)实现，提交只有真实状态`idle → validating → challenge / error → authenticating → success / error`，忙碌时重复提交被抑制；失败保留用户名，密码处理服从目标安全逻辑，不将凭据写入日志、截图、localStorage或示例文档。
- 拼图的piece与thumb跟随输入，不加拖尾easing；滑块用range保留左右键和aria-valuetext。移动端必须执行[输入合同](admin-pages.md#clean-admin-login-slider-touch)：range的input持续更新，自定义统一Pointer Events、局部touch-action、pointer capture及cancel清理，不能只写mouse／change或等松手才更新。挑战图加载完成才可操作；下动上不动按[专项修复](admin-pages.md#clean-admin-login-piece-stuck)检查真实绘制、响应式订阅和资源行程，不能只补touch事件；轨道与图像行程按同一进度映射，释放后向真实接口提交；键盘确认不因每次input重复验证。验证中禁拖动并转圈，拒绝时显示原因与重试，成功勾选／文案后继续同次认证；刷新／关闭取消旧挑战，晚到响应不得放行。图内拼图、透明块和背景必须来自同一次挑战；本配方图片只展示虚构拼图，不提供认证算法。
- 文字提示复用库的hover/focus和180/100ms时序。菜单点击展开；Dialog、Drawer按其职责处理focus trap、关闭、Esc和return-focus。手机导航要可关闭、背景inert，桌面常驻侧栏不误标为模态对话框。
- 账号提醒和重认证弹窗的入场是面板级200ms动画；只保留一个负责scale／translate的层，库遮罩可淡入。对于库已自带相同面板动画的目标，合并替换相应过渡，不能嵌套双重缩放。
- 刷新与任务反馈的spinner仅在busy时出现。成功切绿面、错误保留能重试的说明。备份、校验和签名相关内容只取视觉状态，不复制原服务行为、安全策略或实际运行日志。
- Toast／复制反馈短时呈现不夺取输入焦点；保留失败的行内信息。保存按钮有dirty、saving、saved与error状态，成功反馈约1600ms可自然消退，新编辑立刻清除旧成功提示。

## 减弱动态与检查

对本次移植组件局部设置`prefers-reduced-motion: reduce`：取消位移、scale、旋转、错峰、环线补间与循环；保留文字、颜色、图标和必要的短淡入或直接切换。WAAPI开始前读偏好，运行中偏好变化时也完成或取消当前动效并清理状态。不要靠全局`* { animation:none }`覆盖目标项目所有无关组件。

同一个元素的入场`animation-fill-mode:both/forwards`会在结束后继续占用transform，导致hover的translateY失效。用外层入场／内层hover，或进入完成后释放动画；不能只看到静态截图便宣称hover已正常。

实际核对：箭头默认／中间／铺满／离开／快速反复／键盘focus／disabled；普通按钮按压与重复提交；分段键盘与指示器位置；数字位数变化；徽标循环停止；展开反向与页底收起；页签resize／溢出；图表比例；弹窗抽屉Escape与焦点；手机导航；等待失败重试；路由离开与卸载清理。参考图是终态证据，只有运行中的检查才能证明连续动画及状态切换。
