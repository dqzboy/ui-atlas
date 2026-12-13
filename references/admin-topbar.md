# 清爽蓝白后台：顶部栏的结构、样式与行为

新建本风格的后台壳层时必读本文件。参考[概览高清图](../assets/details/enterprise-workbenches/clean-admin-overview.webp)顶部；布局与主题token沿用[设计基线](admin-design.md)，动效沿用[动效规范](admin-motion.md)。这是一条悬浮式应用工具栏，不把整个区域赋予role=menu／menubar；只有实际打开的动作菜单使用相应菜单语义。

## 固定组合与可替换内容

下表描述视觉面。仅在≤960px的移动布局中，按[移动控件](admin-mobile.md#clean-admin-mobile-controls)给36px底座分配44px实际按钮，底座居中，不能让透明区域互盖。≤600px使用五个紧凑入口，页名由正文标题提供。搜索、导航、编辑抽屉的打开与退出按[移动浮层](admin-mobile.md#clean-admin-mobile-overlays)分别处理。

桌面从左到右依次为：**紧凑面包屑 → 弹性留白 → 搜索入口与快捷键胶囊 → 状态徽标 → 主题按钮 → 刷新按钮 → 头像与账户名**。控件顺序、浅蓝底座、密度与独立圆角面板是默认风格的一部分，不能只做一个左侧标题加右侧账号的白条。普通文档／帮助链接按业务放到已有帮助入口或明确的附加位置，不能拿它替代搜索、主题或刷新。桌面折叠按钮属于侧栏内部控制行，顶部栏不重复显示；≤960px顶部保留导航抽屉入口。参考图用于整体配色与密度，品牌居中与按钮位置按当前文字合同执行。

“工作空间／工作台”、面包屑层级、用户名、头像首字与状态文案来自目标项目。图中的“演示数据”只代表演示环境，线上真实就绪可写“数据已连接”；不能因为用户已登录就把同步状态写成“身份已验证”，二者职责不同。没有接口时呈现中性“未接入数据／等待同步”，不能伪造已连接。确实不具备某能力时明确说明取舍，不能留一个可点却无响应的按钮。

| 部位 | 几何、颜色与排版 | 状态与行为 |
|---|---|---|
| 悬浮外框 | 独立panel面、1px workspace-blue-line、18圆角、0 4px 20px rgba(57,106,188,.04)轻影；桌面margin12 28 0 16 | 跟随工作区宽度，不与侧栏或页面头合并；普通文档流，不默认sticky |
| 内部一行 | 内容高68、左右padding18、gap16、align-items:center；68不包含外框上下各1px边 | 每项保持垂直居中，不做第二个大页面标题；DOM顺序与视觉顺序相同 |
| 窄屏导航入口 | 36×36、圆角10、1px line-soft边、tint-blue底、accent-link图标14 | 仅≤960px显示，打开完整模态导航抽屉；aria-controls指向实际抽屉ID、aria-expanded同步。桌面折叠改由侧栏内控制，不混用这两个状态 |
| 面包屑 | 12px、muted文字、gap9、10px细chevron分隔；当前业务页text／650 | 概览可用“工作空间 › 工作台”两层，业务页按真实分组加当前页；祖先可导航，当前项aria-current=page；不加独立大号品牌图标 |
| 页面搜索入口 | 36高、宽clamp(170px,20vw,260px)、左右padding10、gap7、10圆角、workspace-blue-line边、workspace-blue-surface渐变 | 它是打开命令搜索的button，不是不能输入的假input；前11px搜索图标、中间11px提示、右侧快捷键；margin-inline-start:auto把整组推向右边 |
| 快捷键胶囊 | 9px文字、padding3 5、圆角5、panel面、workspace-blue-line细边、accent-link | 展示⌘ / Ctrl K或匹配平台的同等快捷键；点击搜索与快捷键打开同一个搜索界面 |
| 右侧操作组 | flex且不缩小、gap8，无额外粗分割线 | 依次状态、主题、刷新、账户；不能平均分布到整条顶栏 |
| 状态徽标 | min-height24、padding3 8、999圆角、11px／500、gap5、12px图标；语义色24%边、7%混panel底 | 绿色成功／蓝色同步中／琥珀失败／中性等待由真实数据驱动；使用带图标的完整胶囊，不只放裸绿点 |
| 主题入口 | 36×36、10圆角、tint-blue底、line-soft边、15px蓝色太阳／月亮 | 点击打开下文内容自适应的紧凑主题菜单；无对勾，无大弹窗；图标反映最终主题，可访问名称说明当前偏好，不能只画静态太阳 |
| 刷新入口 | 36×36、10圆角、tint-blue底、line-soft边、14px蓝色顺时针刷新图标 | 实际刷新当前约定的数据范围；hover图标转35deg，busy旋转与波纹按动效规范；请求结束立即恢复，禁重复请求 |
| 账户入口 | 高36、padding4 10 4 4、gap9、10圆角、workspace-blue-surface、workspace-blue-line边；用户名11px、最大100宽 | 左侧26×26头像、圆角8、浅蓝底蓝字／真实头像；右侧用户名。不能只用盾牌或纯文本operator替代头像结构；点击打开下文内容自适应的紧凑账户菜单，不能继承入口宽度 |

图标统一使用下方基准SVG，按指定尺寸显示，fill=currentColor、stroke=none；不引入新的图标依赖，也不混用实心彩色图、emoji和不同笔画粗细。头像与账号文字可替换，按钮底座不随品牌变成黑色线框按钮。

主题、刷新和窄屏导航等纯图标入口统一遵循[双向居中合同](admin-components.md#clean-admin-icon-button-alignment)：按钮与实际icon wrapper一起清除文字按钮的padding／gap／空列，SVG盒在36px外框内水平和垂直居中，x／y中心偏差均≤1 CSS px。刷新旋转与busy替换保持同一中心及图标尺寸，检查hover和loading期间无偏右、偏下或裁切；不能只对齐整组按钮而忽略按钮内部图标。

<a id="clean-admin-mobile-icon-focus"></a>

## 移动顶部按钮：点按不留外扩蓝圈

此节只用于默认≤960px移动布局，其他项目沿其既有移动断点。覆盖导航、搜索、主题、刷新、账户等真实触发按钮；抽屉关闭按钮按同一原则映射。44×44是触控占位，36×36是视觉底座，不能把外扩outline／ring当作触区扩展。按钮默认、触摸按下／松开、抽屉开关及焦点返回后，均不允许出现包住整个按钮的大蓝圈、双层边框或持续的涟漪。

| 状态 | 要求 |
|---|---|
| 默认、仅focus或触摸激活 | 一套原有浅色底座和1px轻边，不因`:focus`、`:active`或`aria-expanded=true`加粗外框、叠ring。按压沿已有轻反馈，手势取消／松开后恢复，不留下选中蓝圈 |
| 键盘`:focus-visible` | 保留清楚可辨的单条2px主题强调轮廓，收在原按钮占位内，替换轻边，禁止outline＋库ring＋外阴影重复描边。不能因为手机支持触摸就删除外接键盘的焦点提示 |
| 关闭浮层后焦点返回 | 使用库的可靠焦点恢复，保留触发器身份；不人为添加focus-visible／focus-ring类或让`aria-expanded`驱动焦点圈。浏览器判定为键盘焦点时仍只用上述细内收轮廓，不以blur、禁Tab或删除焦点返回掩盖问题 |

排查实际可点击节点、外部wrapper、库的ring变量、box-shadow、outline和伪元素；仅改SVG无效。组件库若在包装层绘制焦点装饰，局部移除那一套重复装饰，并让唯一按钮承担焦点反馈。不要把有效的loading／刷新反馈伪元素一并删除。浏览器触摸高亮仅在这些已有按压反馈的按钮上设透明；不全局禁止文本选择、点击或系统辅助功能。桌面hover、轮廓、快捷键和焦点恢复保持现状。

验收在浅深主题下逐个轻点五个入口、长按后取消、拖出按钮范围、开关抽屉后回到入口、关闭搜索／主题／账户菜单，并在页面其他位置继续点按；核对首帧到松开后至少300ms，以及浮层退出后的稳定帧。按钮及父包装均无外扩粗圈、串色或布局变化。再用Tab／Shift+Tab、Enter／Space、Esc确认细焦点提示、实际操作与返回位置；触摸和键盘交替时不能丢焦点。Safari真机的原生触摸绘制需另测，静态截图不能证明点击全过程通过。

## 紧凑主题菜单：尺寸、留白与对齐

主题选择是按钮旁的小型非模态菜单，不是居中Dialog；不加遮罩、标题、说明段、分组标题或底部按钮。宽度由最长选项的图标＋间距＋文字＋左右内边距自然撑开，使用inline-size:max-content并清除库默认min-width；当前四字中文在13px字体下约102px（含边框），不固定成152px或库默认160／180px。外壳padding4px、圆角10px、1px line-soft边、panel面和轻阴影；只有“浅色模式／深色模式／跟随系统”三行，每行高32px、圆角6px，左右padding同为8px。每行统一为16px图标列＋8px间距＋文字列，13px文字、20px行高，图标与文字垂直居中。不得用space-between、每行居中或不同缩进使短文字行漂移；不能保留组件库默认的左勾选槽、右勾选槽或空白快捷键列。菜单padding不是零，禁止的是不对称和过大的空列。以最长文字的实际末端核对：菜单左边到图标左边、最长文字右边到菜单右边应各约13px（1px边＋4px外壳padding＋8px行padding），两者差值不超过2px；不能只看声明了相同padding却忽略文字列剩余宽度。

**不绘制对勾。**当前偏好通过整行轻tint-blue底、accent-link文字和600字重表达，保留role=menuitemradio及aria-checked的单选语义；不靠新增Check图标或伪元素。跟随系统选中时只标记“跟随系统”，顶栏按钮显示解析后的太阳／月亮，不同时把解析主题那一行也设为选中。所有行都占相同网格，改变选择不改变宽度和对齐。

菜单与主题按钮相距6px，优先右边缘对齐，空间不足时翻转并离视口边至少8px；不以鼠标坐标漂移。顶栏主题、刷新与账户入口均高36px、margin-block:0，父操作组align-items:center；不依赖图标基线、额外padding-top或translateY补对齐。移动菜单项至少44px高并随文字增高，移动端距可用边界至少16px，宽度不超过可用宽减32px，不能缩小文字。

优先复用目标项目可靠菜单的定位、单选语义与焦点逻辑，再映射下方样式，并通过库的indicator插槽移除视觉对勾及其占位。无库时使用原生Popover与command invoker；只在focusgroup不受支持时接入方向键回退，不能叠两套焦点管理。CSS anchor定位需功能检测，缺失时计算按钮附近的fixed位置并做翻转／视口夹取，不能回退成屏幕中央弹窗；缺少invoker／Popover时沿用已有可靠兼容实现，不为这三项引入新依赖。

下方是菜单内容的视觉及语义合同，打开／关闭／定位交给上述宿主实现；不把可见div当作完成交互。svg复用本文件sun／moon／system符号，ID按实例改前缀。

```html
<div class="admin-theme-menu" role="menu" aria-label="显示模式">
  <button type="button" role="menuitemradio" aria-checked="true" tabindex="-1" data-theme-value="light">
    <svg viewBox="0 0 1024 1024" aria-hidden="true"><use href="#atlas-topbar-sun" /></svg><span>浅色模式</span>
  </button>
  <button type="button" role="menuitemradio" aria-checked="false" tabindex="-1" data-theme-value="dark">
    <svg viewBox="0 0 1024 1024" aria-hidden="true"><use href="#atlas-topbar-moon" /></svg><span>深色模式</span>
  </button>
  <button type="button" role="menuitemradio" aria-checked="false" tabindex="-1" data-theme-value="system">
    <svg viewBox="0 0 1024 1024" aria-hidden="true"><use href="#atlas-topbar-system" /></svg><span>跟随系统</span>
  </button>
</div>
```

```css
:is(.admin-theme-menu,.admin-account-menu) { box-sizing:border-box; inline-size:max-content; min-inline-size:0; max-inline-size:calc(100vw - 16px);
  padding:4px; border:1px solid var(--line-soft); border-radius:10px; margin:0;
  background:var(--panel); color:var(--text); box-shadow:0 6px 20px rgb(0 0 0 / .08); }
:is(.admin-theme-menu,.admin-account-menu) > :is([role="menuitemradio"],[role="menuitem"]) { box-sizing:border-box; display:grid;
  grid-template-columns:16px minmax(0,1fr); align-items:center; column-gap:8px;
  inline-size:100%; min-inline-size:0; block-size:32px; margin:0; padding:0 8px; border:0; border-radius:6px;
  background:transparent; color:var(--text-soft); text-align:start; text-decoration:none;
  font:400 13px/20px var(--sans); cursor:pointer; }
:is(.admin-theme-menu,.admin-account-menu) > :is([role="menuitemradio"],[role="menuitem"]) > svg { display:block; inline-size:16px; block-size:16px;
  fill:currentColor; stroke:none; }
:is(.admin-theme-menu,.admin-account-menu) > :is([role="menuitemradio"],[role="menuitem"])::before,
:is(.admin-theme-menu,.admin-account-menu) > :is([role="menuitemradio"],[role="menuitem"])::after { content:none; } /* 这两个紧凑菜单不预留勾选列 */
@media(hover:hover) and (pointer:fine) {
  :is(.admin-theme-menu,.admin-account-menu) > :is([role="menuitemradio"],[role="menuitem"]):hover { background:var(--panel-muted); }
}
:is(.admin-theme-menu,.admin-account-menu) > :is([role="menuitemradio"],[role="menuitem"])[aria-checked="true"] {
  background:var(--tint-blue); color:var(--accent-link); font-weight:600; }
:is(.admin-theme-menu,.admin-account-menu) > :is([role="menuitemradio"],[role="menuitem"]):focus-visible {
  outline:2px solid var(--accent-link); outline-offset:-2px; }
@media(max-width:960px) {
  :is(.admin-theme-menu,.admin-account-menu) { max-inline-size:calc(100% - 32px); }
  :is(.admin-theme-menu,.admin-account-menu) > :is([role="menuitemradio"],[role="menuitem"]) {
    block-size:auto; min-block-size:44px; padding-block:6px; overflow-wrap:anywhere; }
}
.admin-account-menu > [role="menuitem"][data-tone="danger"] { color:var(--red); }
@media(hover:hover) and (pointer:fine) {
  .admin-account-menu > [role="menuitem"][data-tone="danger"]:hover {
    background:color-mix(in srgb,var(--red) 7%,var(--panel)); }
}
.admin-account-menu > [role="menuitem"] > svg {
  fill:none; stroke:currentColor; stroke-width:1.8; stroke-linecap:round; stroke-linejoin:round; }
```

键盘Tab到入口不自动打开；Enter／Space打开，ArrowDown打开并进入，Up／Down、Home／End移动，Enter／Space选中，Esc关闭并回到入口，Tab离开且关闭，不困住焦点。鼠标点击入口切换开合，点击外部关闭，点击选项应用并关闭；aria-expanded跟随实际开合。保存用户偏好，系统偏好变化仅在选择跟随系统时生效。

验收三个选中态、hover、键盘焦点、开关与主题切换：菜单按内容收宽、桌面高106px（无额外行gap），同列图标／文字起点一致；实际测量图标前与最长文字后至菜单边缘的距离各约13px、差值≤2px，无Check及占位，入口按钮与刷新按钮垂直中心一致。实际打开截图核对锚点和视口边界；深色面、浅蓝当前行与图标仍属于同一主题。主题菜单不得沿用搜索弹窗的宽度、遮罩和布局。

## 紧凑账户菜单：不继承触发器宽度

顶部头像／用户名下的账户菜单复用上方紧凑菜单CSS与定位／焦点规则，容器使用admin-account-menu类。宽度只由最长菜单项的图标＋文字＋对称内边距决定，不能绑定头像用户名按钮的宽度、anchor-size、min-width:100%或库默认160／180px；用户名长短只影响入口本身，不改变菜单宽度。不预留无内容的箭头、快捷键或勾选列，不用space-between拉开图标与文字。

“用户中心／退出登录”两个四字选项沿用16px图标、8px间隔、13px文字、32px行高、4px外壳padding和左右8px行padding，当前中文自然宽约102px、高74px；所有行起点对齐。普通项text-soft，退出项图标与文字统一red，hover仅使用轻语义底色，不整行铺浓红。不存在真实账户页时不画假链接；示例路径替换为目标路由，退出绑定真实会话动作，不用href="#"占位。只列产品已有能力，不为了参考凑出用户中心或其他业务。

```html
<div class="admin-account-menu" role="menu" aria-label="账户操作">
  <a href="/account" role="menuitem" tabindex="-1">
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="7" r="3" /><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 4a3 3 0 0 1 0 6M18 14a5 5 0 0 1 3 4v3" /></svg><span>用户中心</span>
  </a>
  <button type="button" role="menuitem" tabindex="-1" data-action="sign-out" data-tone="danger">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4H4v16h5M10 12h11m-4-4 4 4-4 4" /></svg><span>退出登录</span>
  </button>
</div>
```

验收时实际测量“菜单左边到图标左边”与“最长文字右边到菜单右边”，均约13px且差值≤2px；只设置padding相等不算通过。分别以短名、长用户名打开菜单，菜单宽度不被入口撑开；浅深主题、两项hover／focus、窄屏边界均核对。账户与主题菜单打开时互相关闭；Esc返回对应入口，方向键按共享菜单规则，用户中心真实导航，只有激活退出项才触发会话退出。支持的额外菜单项若有实际快捷键／子菜单箭头，可为该真实内容留列，并重新按最长完整行计算宽度，不为不存在的内容留槽。

## 可移植结构

以下是使用虚构账号和演示状态的视觉结构。复制到目标壳层后，绑定实际路由、导航开合、命令搜索、主题、刷新和账户菜单；示例中的aria-expanded初始值须按真实状态更新。SVG symbol只定义一次，每个壳层实例使用唯一ID前缀；重复渲染时沿用目标项目已有图标组件或调整前缀。

```html
<svg class="admin-topbar__symbols" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
  <defs>
    <symbol id="atlas-topbar-fold" viewBox="0 0 1024 1024"><path fill="currentColor" d="M896 192H128v128h768zm0 256H384v128h512zm0 256H128v128h768zM320 384 128 512l192 128z" /></symbol>
    <symbol id="atlas-topbar-expand" viewBox="0 0 1024 1024"><path fill="currentColor" d="M128 192h768v128H128zm0 256h512v128H128zm0 256h768v128H128zm576-352 192 160-192 128z" /></symbol>
    <symbol id="atlas-topbar-chevron" viewBox="0 0 1024 1024"><path fill="currentColor" d="M340.864 149.312a30.59 30.59 0 0 0 0 42.752L652.736 512 340.864 831.872a30.59 30.59 0 0 0 0 42.752 29.12 29.12 0 0 0 41.728 0L714.24 534.336a32 32 0 0 0 0-44.672L382.592 149.376a29.12 29.12 0 0 0-41.728 0z" /></symbol>
    <symbol id="atlas-topbar-search" viewBox="0 0 1024 1024"><path fill="currentColor" d="m795.904 750.72 124.992 124.928a32 32 0 0 1-45.248 45.248L750.656 795.904a416 416 0 1 1 45.248-45.248zM480 832a352 352 0 1 0 0-704 352 352 0 0 0 0 704" /></symbol>
    <symbol id="atlas-topbar-sun" viewBox="0 0 1024 1024"><path fill="currentColor" d="M512 704a192 192 0 1 0 0-384 192 192 0 0 0 0 384m0 64a256 256 0 1 1 0-512 256 256 0 0 1 0 512m0-704a32 32 0 0 1 32 32v64a32 32 0 0 1-64 0V96a32 32 0 0 1 32-32m0 768a32 32 0 0 1 32 32v64a32 32 0 1 1-64 0v-64a32 32 0 0 1 32-32M195.2 195.2a32 32 0 0 1 45.248 0l45.248 45.248a32 32 0 1 1-45.248 45.248L195.2 240.448a32 32 0 0 1 0-45.248m543.104 543.104a32 32 0 0 1 45.248 0l45.248 45.248a32 32 0 0 1-45.248 45.248l-45.248-45.248a32 32 0 0 1 0-45.248M64 512a32 32 0 0 1 32-32h64a32 32 0 0 1 0 64H96a32 32 0 0 1-32-32m768 0a32 32 0 0 1 32-32h64a32 32 0 1 1 0 64h-64a32 32 0 0 1-32-32M195.2 828.8a32 32 0 0 1 0-45.248l45.248-45.248a32 32 0 0 1 45.248 45.248L240.448 828.8a32 32 0 0 1-45.248 0m543.104-543.104a32 32 0 0 1 0-45.248l45.248-45.248a32 32 0 0 1 45.248 45.248l-45.248 45.248a32 32 0 0 1-45.248 0" /></symbol>
    <symbol id="atlas-topbar-moon" viewBox="0 0 1024 1024"><path fill="currentColor" d="M240.448 240.448a384 384 0 1 0 559.424 525.696 448 448 0 0 1-542.016-542.08 391 391 0 0 0-17.408 16.384m181.056 362.048a384 384 0 0 0 525.632 16.384A448 448 0 1 1 405.056 76.8a384 384 0 0 0 16.448 525.696" /></symbol>
    <symbol id="atlas-topbar-refresh" viewBox="0 0 1024 1024"><path fill="currentColor" d="M784.512 230.272v-50.56a32 32 0 1 1 64 0v149.056a32 32 0 0 1-32 32H667.52a32 32 0 1 1 0-64h92.992A320 320 0 1 0 524.8 833.152a320 320 0 0 0 320-320h64a384 384 0 0 1-384 384 384 384 0 0 1-384-384 384 384 0 0 1 643.712-282.88" /></symbol>
    <symbol id="atlas-topbar-check" viewBox="0 0 1024 1024"><path fill="currentColor" d="M512 896a384 384 0 1 0 0-768 384 384 0 0 0 0 768m0 64a448 448 0 1 1 0-896 448 448 0 0 1 0 896" /><path fill="currentColor" d="M745.344 361.344a32 32 0 0 1 45.312 45.312l-288 288a32 32 0 0 1-45.312 0l-160-160a32 32 0 1 1 45.312-45.312L480 626.752z" /></symbol>
    <symbol id="atlas-topbar-system" viewBox="0 0 1024 1024"><path fill="currentColor" d="M544 768v128h192a32 32 0 1 1 0 64H288a32 32 0 1 1 0-64h192V768H192A128 128 0 0 1 64 640V256a128 128 0 0 1 128-128h640a128 128 0 0 1 128 128v384a128 128 0 0 1-128 128zM192 192a64 64 0 0 0-64 64v384a64 64 0 0 0 64 64h640a64 64 0 0 0 64-64V256a64 64 0 0 0-64-64z" /></symbol>
  </defs>
</svg>
<div class="console-masthead">
  <header class="topbar admin-topbar">
    <button class="admin-topbar__icon admin-topbar__toggle" type="button"
      aria-label="打开导航" aria-controls="console-mobile-navigation" aria-expanded="false">
      <svg viewBox="0 0 1024 1024" aria-hidden="true" focusable="false"><use href="#atlas-topbar-fold" /></svg>
    </button>
    <nav class="admin-topbar__breadcrumb" aria-label="当前位置">
      <a href="/">工作空间</a>
      <svg viewBox="0 0 1024 1024" aria-hidden="true" focusable="false"><use href="#atlas-topbar-chevron" /></svg>
      <span aria-current="page">工作台</span>
    </nav>
    <button class="admin-topbar__search" type="button" aria-label="查找页面，快捷键Command或Ctrl加K">
      <svg viewBox="0 0 1024 1024" aria-hidden="true" focusable="false"><use href="#atlas-topbar-search" /></svg>
      <span>查找页面…</span><kbd>⌘ / Ctrl K</kbd>
    </button>
    <div class="admin-topbar__actions">
      <span class="admin-topbar__status" data-tone="success" role="status">
        <svg viewBox="0 0 1024 1024" aria-hidden="true" focusable="false"><use href="#atlas-topbar-check" /></svg>
        <span>演示数据</span>
      </span>
      <button class="admin-topbar__icon admin-topbar__theme" type="button"
        aria-label="当前主题：浅色模式" aria-haspopup="menu" aria-expanded="false">
        <svg viewBox="0 0 1024 1024" aria-hidden="true" focusable="false"><use href="#atlas-topbar-sun" /></svg>
      </button>
      <button class="admin-topbar__icon admin-topbar__refresh" type="button" aria-label="刷新数据" aria-busy="false">
        <svg viewBox="0 0 1024 1024" aria-hidden="true" focusable="false"><use href="#atlas-topbar-refresh" /></svg>
      </button>
      <button class="admin-topbar__profile" type="button" aria-label="打开demo.admin的账户菜单" aria-haspopup="menu" aria-expanded="false">
        <span class="admin-topbar__avatar" aria-hidden="true">演</span><span class="admin-topbar__username">demo.admin</span>
      </button>
    </div>
  </header>
</div>
```

```css
.console-masthead { container:ui-atlas-topbar / inline-size; }
.admin-topbar__symbols { position:absolute; inline-size:0; block-size:0; overflow:hidden; pointer-events:none; }
.console-masthead .admin-topbar { display:flex; align-items:center; gap:16px;
  block-size:68px; min-inline-size:0; padding-inline:18px; }
.admin-topbar button { font-family:var(--sans); cursor:pointer; }
.admin-topbar svg { display:block; flex-shrink:0; fill:currentColor; stroke:none; }
.admin-topbar__icon { display:grid; place-items:center; flex:0 0 auto; inline-size:36px; block-size:36px;
  box-sizing:border-box; padding:0; gap:0; line-height:1; text-indent:0;
  border:1px solid var(--line-soft); border-radius:10px; background:var(--tint-blue);
  color:var(--accent-link); box-shadow:none; transition:background-color 160ms ease,border-color 160ms ease,transform 120ms ease; }
.admin-topbar__icon > svg { inline-size:14px; block-size:14px; margin:0; padding:0;
  place-self:center; transform-origin:center; }
.admin-topbar__theme > svg { inline-size:15px; block-size:15px; }
.admin-topbar__toggle { display:none; }
.admin-topbar__breadcrumb { display:flex; align-items:center; gap:9px; min-inline-size:0;
  color:var(--muted); font:400 12px/1.5 var(--sans); white-space:nowrap; }
.admin-topbar__breadcrumb a { color:inherit; text-decoration:none; }
.admin-topbar__breadcrumb > :is(a,span,strong) { min-inline-size:0; overflow:hidden; text-overflow:ellipsis; }
.admin-topbar__breadcrumb > svg { inline-size:10px; block-size:10px; color:var(--faint); }
.admin-topbar__breadcrumb strong { color:var(--text); font-weight:650; }
.admin-topbar__search { display:flex; align-items:center; gap:7px; flex:0 0 auto;
  inline-size:clamp(170px,20vw,260px); block-size:36px; margin-inline-start:auto; padding:0 10px;
  border:1px solid var(--workspace-blue-line); border-radius:10px; background:var(--workspace-blue-surface);
  color:var(--muted); font:400 11px var(--sans); text-align:start; }
.admin-topbar__search > svg { inline-size:11px; block-size:11px; }
.admin-topbar__search kbd { margin-inline-start:auto; padding:3px 5px; border:1px solid var(--workspace-blue-line);
  border-radius:5px; background:var(--panel); color:var(--accent-link); font:400 9px var(--sans); white-space:nowrap; }
.admin-topbar__actions { display:flex; align-items:center; flex:0 0 auto; gap:8px; }
.admin-topbar__status { --status-color:var(--muted); display:inline-flex; align-items:center; gap:5px;
  min-block-size:24px; padding:3px 8px; border:1px solid color-mix(in srgb,var(--status-color) 24%,transparent);
  border-radius:999px; background:color-mix(in srgb,var(--status-color) 7%,var(--panel));
  color:var(--status-color); font:500 11px/1.4 var(--sans); white-space:nowrap; }
.admin-topbar__status[data-tone="success"] { --status-color:var(--green); }
.admin-topbar__status[data-tone="loading"] { --status-color:var(--accent-link); }
.admin-topbar__status[data-tone="warning"] { --status-color:var(--amber); }
.admin-topbar__status > svg { inline-size:12px; block-size:12px; }
.admin-topbar__profile { display:flex; align-items:center; flex:0 0 auto; gap:9px; block-size:36px;
  padding:4px 10px 4px 4px; border:1px solid var(--workspace-blue-line); border-radius:10px;
  background:var(--workspace-blue-surface); color:var(--text-soft); font:400 11px var(--sans); }
.admin-topbar__avatar { display:grid; place-items:center; flex:0 0 26px; inline-size:26px; block-size:26px;
  border-radius:8px; background:var(--tint-blue); color:var(--accent-link); font:650 12px var(--sans); }
.admin-topbar__avatar img { display:block; inline-size:100%; block-size:100%; border-radius:inherit; object-fit:cover; }
.admin-topbar__username { max-inline-size:100px; overflow:hidden; white-space:nowrap; text-overflow:ellipsis; }
@media(hover:hover) and (pointer:fine) {
  .admin-topbar__icon:hover:not(:disabled),.admin-topbar__profile:hover { border-color:var(--line); background:var(--panel-strong); }
  .admin-topbar__search:hover { border-color:var(--accent); }
}
.admin-topbar button:focus-visible,.admin-topbar__breadcrumb a:focus-visible { outline:2px solid var(--accent); outline-offset:3px; }
.admin-topbar__icon:active:not(:disabled) { transform:scale(.975); }
.admin-topbar button:disabled { cursor:not-allowed; opacity:.5; }
.admin-topbar__refresh > svg { transition:transform 450ms cubic-bezier(.4,0,.2,1); }
@media(hover:hover) and (pointer:fine) {
  .admin-topbar__refresh:hover:not(:disabled) > svg { transform:rotate(35deg); }
}
.admin-topbar__refresh[aria-busy="true"] > svg { animation:admin-topbar-spin 720ms linear infinite; }
@keyframes admin-topbar-spin { to { transform:rotate(360deg); } }
@container ui-atlas-topbar (max-width:640px) {
  .admin-topbar__status { display:none; }
  .admin-topbar__search { inline-size:170px; }
  .admin-topbar__username { max-inline-size:72px; }
}
@media(max-width:1280px) {
  .admin-topbar__search { inline-size:170px; }
  .admin-topbar__breadcrumb { gap:6px; font-size:11px; }
}
@media(min-width:961px) and (max-width:1100px) { .admin-topbar__status { display:none; } }
@media(max-width:960px) {
  .admin-topbar__toggle { display:grid; }
  .console-masthead .admin-topbar { padding-inline:20px; gap:12px; }
  .admin-topbar__breadcrumb { display:none; }
  .admin-topbar__search { inline-size:clamp(150px,26vw,200px); margin-inline-start:0; }
  .admin-topbar__actions { margin-inline-start:auto; }
}
@media(max-width:600px) {
  .console-masthead .admin-topbar { block-size:60px; padding-inline:10px; gap:8px; }
  .admin-topbar__search { inline-size:36px; padding:0; justify-content:center; background:var(--tint-blue); color:var(--accent-link); }
  .admin-topbar__search > span,.admin-topbar__search kbd,.admin-topbar__status,.admin-topbar__username { display:none; }
  .admin-topbar__actions { gap:4px; }
  .admin-topbar__profile { inline-size:36px; padding:4px; }
}
/* 44px真实按钮，透明边内保留36px视觉底座；使用壳层的border-box。 */
@media(max-width:960px) {
  .admin-topbar :is(.admin-topbar__icon,.admin-topbar__search,.admin-topbar__profile) {
    box-sizing:border-box; min-inline-size:44px; min-block-size:44px;
    border:4px solid transparent; border-radius:14px; background-clip:padding-box;
    --topbar-keyline:var(--workspace-blue-line);
    outline:none; -webkit-tap-highlight-color:transparent;
    box-shadow:inset 0 0 0 1px var(--topbar-keyline); }
  .admin-topbar .admin-topbar__icon { --topbar-keyline:var(--line-soft); }
  .admin-topbar :is(.admin-topbar__icon,.admin-topbar__search,.admin-topbar__profile):focus:not(:focus-visible) {
    outline:none; box-shadow:inset 0 0 0 1px var(--topbar-keyline); }
  .admin-topbar :is(.admin-topbar__icon,.admin-topbar__search,.admin-topbar__profile):focus-visible {
    outline:2px solid var(--accent); outline-offset:-5px; box-shadow:none; }
  .admin-topbar__profile { justify-content:center; }
}
@media(max-width:960px) { .admin-topbar__search kbd { display:none; } }
@media(max-width:600px) {
  .admin-topbar__search > svg { inline-size:16px; block-size:16px; }
  .admin-topbar__profile { padding:0; }
}
@media(prefers-reduced-motion:reduce) {
  .admin-topbar__icon,.admin-topbar__refresh > svg { transition:none; animation:none; }
  .admin-topbar__refresh[aria-busy="true"] > svg { animation:none; }
  .admin-topbar__refresh:hover:not(:disabled) > svg { transform:none; }
}
```

<a id="clean-admin-search-dialog"></a>

## 搜索命令面板：点击后打开的模态弹窗

顶部搜索入口、侧栏快捷搜索和 `⌘/Ctrl+K` 都打开同一个**居中的搜索命令面板**。它是可用的模态搜索弹窗，不是下拉菜单、不能输入的假输入框、顶栏下方的小浮层，也不是一张没有层级和结果密度控制的全屏白板。目标是让用户在当前后台中快速找到页面、设置区和可执行导航；搜索结果必须来自真实可访问页面或当前项目明确支持的命令。

| 区域 | 清爽蓝白后台的默认要求 | 错误表现 |
|---|---|---|
| 遮罩 | `rgba(25,42,70,.28–.38)`的柔和遮罩；必要时轻微背景模糊；不让后台消失或变成纯黑 | 没有遮罩、遮罩过黑、背景仍可点击／滚动 |
| 弹窗外框 | 桌面宽 `min(760px, calc(100vw - 48px))`，最大高 `min(680px, calc(100dvh - 48px))`；panel面、1px line-soft边、20px圆角、`0 18px 50px`轻阴影；垂直位置约视口上方12–16%，不要贴顶 | 宽度随内容无限增长、贴边、占满整屏、白色大空框或圆角与后台不一致 |
| 标题栏 | 高72左右、左右24；左侧44×44浅蓝图标底座与搜索图标，旁边18px标题“快捷搜索”，可有一行12px说明；右侧36×36关闭按钮 | 只放一个巨大搜索图标、标题与输入提示重复、关闭按钮漂在弹窗外 |
| 输入区 | 标题栏下方保持16–20间距；输入高48–52、圆角12，原有1px字段边界聚焦时只变为accent，不加粗、不叠内外圈；placeholder只说明搜索范围，例如“输入页面名称、设置或命令…”；输入获得初始焦点 | 把“查找管理页面”当作重复的大标题和placeholder同时堆叠、内外两圈边框、输入框过高、文字过淡或没有焦点 |
| 结果区 | 与输入框保持12–16间距；结果列表在弹窗内部独立滚动，行高64–76、左右12–16、图标36×36、标题14–16／650、说明12–13、右侧细chevron；hover/focus使用浅蓝面，当前键盘项使用清晰蓝色强调面与白字 | 结果行过高导致只看到一两项、图标和标题不对齐、结果溢出弹窗、整行无键盘选中态 |
| 空／无结果 | 保留输入内容，居中显示线框搜索图标、短说明和清除／查看全部等真实操作；不能显示一大片空白或虚构结果 | 无结果时弹窗塌陷、显示“暂无数据”但没有原因或恢复动作 |
| 底部提示 | 可选一行12px键盘提示，使用小胶囊展示 `↑↓`、`Enter`、`Esc`；与结果区留12px间距 | 把快捷键说明做成大标题、重复顶栏胶囊或遮住最后一条结果 |

推荐结构如下，实际项目应绑定真实路由和页面描述；示例文案仅说明层级，不复制为业务数据：

```html
<dialog class="admin-search-dialog" aria-labelledby="admin-search-title">
  <div class="admin-search-dialog__panel">
    <header class="admin-search-dialog__header">
      <span class="admin-search-dialog__mark" aria-hidden="true">⌕</span>
      <div><h2 id="admin-search-title">快捷搜索</h2><p>查找页面、设置和可用操作</p></div>
      <button class="admin-search-dialog__close" type="button" aria-label="关闭搜索">×</button>
    </header>
    <label class="admin-search-dialog__field">
      <span class="sr-only">搜索后台页面</span>
      <input type="search" autocomplete="off" placeholder="输入页面名称、设置或命令…" />
    </label>
    <div class="admin-search-dialog__results" role="listbox" aria-label="搜索结果">
      <!-- 每项绑定真实 route、标题、说明与稳定 value；当前项同步 aria-selected -->
    </div>
    <footer class="admin-search-dialog__hint"><kbd>↑↓</kbd>选择 <kbd>Enter</kbd>打开 <kbd>Esc</kbd>关闭</footer>
  </div>
</dialog>
```

```css
.admin-search-dialog { inline-size:min(760px,calc(100vw - 48px)); max-block-size:min(680px,calc(100dvh - 48px));
  padding:0; border:0; background:transparent; color:var(--text); }
.admin-search-dialog::backdrop { background:rgb(25 42 70 / .32); backdrop-filter:blur(3px); }
.admin-search-dialog__panel { display:grid; grid-template-rows:auto auto minmax(0,1fr) auto; max-block-size:inherit;
  overflow:hidden; border:1px solid var(--line-soft); border-radius:20px; background:var(--panel);
  box-shadow:0 18px 50px rgb(27 62 116 / .18); }
.admin-search-dialog__header { display:grid; grid-template-columns:44px minmax(0,1fr) 36px; align-items:center; gap:12px;
  min-block-size:72px; padding:14px 20px 10px; }
.admin-search-dialog__mark { display:grid; place-items:center; inline-size:44px; block-size:44px; border-radius:14px;
  background:var(--tint-blue); color:var(--accent-link); font-size:30px; line-height:1; }
.admin-search-dialog__header h2 { margin:0; font:650 18px/1.3 var(--sans); }
.admin-search-dialog__header p { margin:3px 0 0; color:var(--muted); font:400 12px/1.4 var(--sans); }
.admin-search-dialog__close { display:grid; place-items:center; inline-size:36px; block-size:36px; border:0; border-radius:10px;
  background:transparent; color:var(--text-soft); font-size:28px; line-height:1; cursor:pointer; }
@media(hover:hover) and (pointer:fine) {
  .admin-search-dialog__close:hover { background:var(--tint-blue); color:var(--accent-link); }
}
.admin-search-dialog__field { display:block; margin:0 20px 14px; }
.admin-search-dialog__field input { box-sizing:border-box; inline-size:100%; block-size:50px; margin:0; padding:0 14px; border:1px solid var(--accent);
  border-radius:12px; background:var(--panel); color:var(--text); font:400 14px/1.5 var(--sans); box-shadow:none; }
.admin-search-dialog__field input::placeholder { font:inherit; letter-spacing:inherit; color:var(--faint); opacity:1; }
.admin-search-dialog__field input:focus { outline:none; border-color:var(--accent-link); box-shadow:none; }
.admin-search-dialog__results { min-block-size:0; overflow:auto; padding:0 12px 8px; }
.admin-search-dialog__hint { padding:10px 20px 14px; color:var(--muted); font:400 11px/1.4 var(--sans); }
.admin-search-dialog__hint kbd { padding:2px 5px; border:1px solid var(--line-soft); border-radius:5px; background:var(--panel-muted); color:var(--accent-link); }
@media(max-width:600px) {
  .admin-search-dialog { inline-size:calc(100% - 32px); }
  .admin-search-dialog__panel { border-radius:16px; }
  .admin-search-dialog__header { padding:8px 16px; min-block-size:60px; gap:8px; }
  .admin-search-dialog__field { margin:8px 16px 12px; }
  .admin-search-dialog__hint { display:none; }
}
@media(max-width:960px) {
  .admin-search-dialog { max-inline-size:calc(100% - 32px);
    max-block-size:min(680px,calc(var(--available-height,100dvh) - 32px)); }
  .admin-search-dialog__header { grid-template-columns:44px minmax(0,1fr) 44px; }
  .admin-search-dialog__close { inline-size:44px; block-size:44px; padding:0; }
  .admin-search-dialog__field { min-inline-size:0; }
  .admin-search-dialog__field input { min-inline-size:0; min-block-size:max(50px,2em + 12px); font-size:max(16px,1rem); }
  .admin-search-dialog__results { overscroll-behavior:contain; }
}
@media(max-width:360px), (max-width:960px) and (max-height:480px) {
  .admin-search-dialog__header { grid-template-columns:minmax(0,1fr) 44px; padding:6px 16px; min-block-size:56px; }
  .admin-search-dialog__mark,.admin-search-dialog__header p,.admin-search-dialog__hint { display:none; }
}
@media(max-width:960px) {
  /* 键盘只改变可见矩形时，按实测空间在弹窗上切换，不能只等媒体查询。 */
  .admin-search-dialog[data-short] .admin-search-dialog__panel {
    display:block; overflow-y:auto; overscroll-behavior:contain; }
  .admin-search-dialog[data-short] .admin-search-dialog__results { overflow:visible; }
  .admin-search-dialog[data-short] .admin-search-dialog__header { position:sticky; top:0; z-index:1;
    grid-template-columns:minmax(0,1fr) 44px; min-block-size:56px; padding:6px 16px; background:var(--panel); }
  .admin-search-dialog[data-short] :is(.admin-search-dialog__mark,.admin-search-dialog__header p,.admin-search-dialog__hint) {
    display:none;
  }
}
```

仅在移动布局启用短屏处理，回到桌面清除移动端的`data-short`、`--available-height`和相关监听，保留当前查询与焦点。在已有弹层宿主内取扣除安全区后的可见矩形，按其位置居中并设置`--available-height`。键盘、旋转、标题换行或字体变化后，若扣掉头、字段、提示和内距不足一条结果行（默认64px），添加`data-short`，改为整面板单滚动。恢复空间时按正常布局所需高度判断并移除属性，避免来回跳变。示例依赖项目的`sr-only`隐藏工具类；保留可访问标签。

打开时把焦点放到搜索输入，输入变化只更新真实结果列表，不重建弹窗外框或清空正在编辑的查询。上下方向键移动唯一的 `aria-selected` 结果，Enter 导航到真实页面，Esc、关闭按钮和允许的遮罩点击关闭；关闭后焦点回到原搜索入口。模态打开期间底层页面不可点击，背景不滚动；弹窗结果区可以独立滚动且滚动到首尾不会把页面带动。优先使用目标项目已有可靠 Dialog 组件或原生 `<dialog>` 的模态能力，不能额外叠加手写焦点陷阱和第二套遮罩。主题、滚动条、空态和错误态都必须从同一套后台 token 读取。

搜索字段的占位提示、输入值与可选前后缀按[单行字段对齐合同](admin-components.md#clean-admin-field-alignment)垂直居中；50px字段不能保留38px版本的内部高度，也不能只偏移placeholder。验收浅色／深色、1920／1280／768／390宽、长页面名、长说明、无结果、结果很多、键盘快速切换和关闭后焦点返回。重点排除：标题与placeholder重复、弹窗过宽或过高、结果列表挤压、滚动条越界、浅色主题弹窗套深色默认样式、背景仍可滚动、选中结果没有明显对比度，以及搜索入口和快捷键打开了两套不同的搜索界面。

容器≤640px时先隐藏辅助状态并收紧搜索与用户名；这是组件自身的空间规则，不改变全局侧栏断点。≤960视口的搜索宽在150–200px间适配，≤600仍为36px图标底座、44px实际按钮。若面包屑或账户名称增长造成真实碰撞，应先将中间面包屑收为有名称的上级入口、缩短搜索提示、按本文件切换搜索图标形态；保留当前页的可访问名称和关键控件。不用整页缩放、隐藏body横向溢出或挤小按钮。验收不仅检查body横向滚动，也检查最右按钮是否仍在顶栏的内容边界内；不能只因按钮没重叠就忽略它挤出面板留白。

## 必须绑定的交互与验收

手机导航外观与生命周期同时执行[移动抽屉专项](admin-mobile.md#clean-admin-mobile-drawer)，不能只有开关逻辑；品牌、关闭、搜索、上下文、菜单和底部账户均按可用宽高重排。

- 导航控制：桌面仅侧栏内部按钮切换侧栏实宽与Grid轨道，aria-expanded及Fold／Expand同步；顶部栏不放桌面折叠按钮。≤960px顶部入口打开独立模态导航，Escape、关闭和焦点返回由已有组件处理；跨断点关闭遗留抽屉与遮罩，保留桌面折叠偏好但不把它当作手机开关。
- 搜索：按钮、侧栏搜索、⌘／Ctrl+K必须打开同一个居中的模态搜索弹窗，按本文件的标题栏、输入区、结果列表、空态和尺寸层级实现；不能改成下拉菜单、内嵌假输入或无层次的大白框。搜索真实可访问页面，空结果有说明；上下键选择、Enter真正导航，Esc／关闭按钮／允许的遮罩点击关闭，关闭后焦点回到触发入口。模态期间底层不可点击且不滚动，结果区可独立滚动；监听器只在应用挂载时注册并在卸载清理，不拦截普通输入与IME组合。
- 状态：真实请求驱动等待／同步／就绪／失败，图标和文案一起更新；详细错误就地保留或有恢复入口。状态变化可礼貌播报，不在每次轮询反复打断读屏。
- 主题：按本文件紧凑主题菜单合同实现；按最长内容自适应宽、清除库min-width、桌面32px行、移动至少44px行、实际首尾留白对称、两列对齐，无可见对勾和占位。浅色／深色／跟随系统由目标项目的主题机制持久化，按钮图标反映解析后的主题；弹层、图表和所有body下浮层同步。沿用可靠菜单组件的焦点和关闭行为。
- 刷新：真实Promise驱动busy与禁重复，保留旧数据；结束或失败后停止旋转与波纹，显示实际反馈。波纹900ms等细节沿用动效规范，不叠加两套spinner。
- 账户：头像与用户名来自同一用户模型；打开上方紧凑账户菜单，按最长选项max-content收宽并清除库min-width，不能匹配入口宽度；图标前与最长文字后留白各约13px。菜单只包含实际支持的账户／退出等动作，不用点击账户图标直接退出；完整用户名可通过可访问名称或提示读取。
- 核对：1920／1280／768／390宽、长面包屑与长用户名、浅深主题、键盘Tab及菜单开关、刷新失败和减弱动态。各尺寸对应的控件职责、顺序、浅蓝图标底座、搜索快捷键与头像结构逐项齐全；桌面侧栏内控制／窄屏顶栏入口不重复、不缺失，在运行截图中发现缺项先修共享壳层，不逐页补丁。

上面的HTML／CSS负责视觉结构，动作必须在目标项目接入，不能把示例渲染成功称为数据刷新、登录状态或菜单交互已完成。示例与验证文件仅在项目外临时环境使用，skill不附带前端工程。

## 顶部栏纠偏提示词

```text
按ui-atlas的admin-topbar规范修正所有登录后页面共用的顶部栏，以概览参考图为准。
桌面保留18圆角白色悬浮外框、细浅蓝边和轻影、68内容高/18横向padding/gap16。
桌面左侧直接显示12px紧凑面包屑与10px细chevron，折叠按钮在侧栏内部底部控制行。
右侧依次是36高浅蓝渐变搜索入口及9px快捷键胶囊、带图标的语义色状态胶囊、
36×36浅蓝太阳/月亮按钮、同尺寸顺时针刷新按钮、26头像+11px用户名的账户入口。
按本文件基准SVG与CSS实现，不能简化成裸黑色折叠图标、接入文档链接、一个
绿色裸点和盾牌账户名。状态文案映射真实数据，不把身份验证替代数据同步状态。
手机按规范收起面包屑、搜索文案、状态与用户名，保留打开导航/搜索/主题/刷新/头像。
手机顶栏14圆角、内容60高、图标底座36、实际按钮44。点按或关闭浮层后不留外扩粗蓝圈，
键盘焦点只保留单条2px内收轮廓，清除库重复ring但保留可靠焦点返回。
搜索输入至少16px字，键盘弹出后复测。
绑定真实导航开合、统一命令搜索与快捷键、搜索模态弹窗、主题菜单、请求刷新和账户菜单，
主题和账户菜单按最长选项max-content收宽，不继承触发器宽度或库默认min-width；
图标前与最长文字后各约13px，实测差值≤2px，不能残留空的对勾/快捷键列。
逐项验证键盘、busy、失败、焦点返回、长内容和浅深主题；不要只画一条白色容器。
```
