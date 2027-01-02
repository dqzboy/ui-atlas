# 清爽蓝白后台：组件、按钮与全部状态

**最新动作覆盖优先。**匹配[最新18组动效](admin-lumen-motion.md)的组件先看[源参考](templates/admin-lumen/index.html)，对应局部结构、外观、运动和时序取新版，删除重复旧实现；本页仅继续约束未重叠部分与业务／可访问性。不要让下文的通用默认值覆盖最新参考。

配合 [设计基线](admin-design.md)、[页面组合](admin-pages.md) 和 [动效规范](admin-motion.md) 使用。此文件把原先的尺寸范围收敛为同风格的实现档位：已有明确参考值沿用；参考未精确规定的控件采用下方统一默认值，这些是落地约定而非逐像素原稿测量。用户的可访问性、明确风格或现有设计系统要求优先。

实现或精修本页组件时必读[精细化实施与验收](admin-precision.md)，明确实际几何、排版、图标和适用状态，检查首帧与过渡过程；复用本页的蓝白档位，不以组件库默认外观代替。修复共享组件后复核本次使用它的页面组合。

后台顶部栏的窄屏导航入口、搜索／快捷键、状态徽标、主题／刷新与头像账户组合，必读 [完整顶部栏](admin-topbar.md)，使用其中的结构、准确SVG和共享状态。页内配置目录／子导航与记录范围／状态分段筛选，额外读取 [页内彩色菜单与分段筛选](admin-navigation.md)，其中有逐项配色、完整CSS、键盘算法和真实筛选约束。主侧栏仍按本文件的精确组色实现，不把两种选中态混用。

## 组件实现合同

同一职责在全项目只使用一套外观与状态规则。先建立目标项目里的PageHeader、Panel、Button、IconButton、SearchField、FormField、Segmented、StatusBadge、SummaryCard、ResourceCard、DataTable等共享实现或封装，再用数据组合页面。名字可跟随目标仓库，视觉职责不能随页面散开。不要只给组件库设置primary颜色便认为其余尺寸、浮层和状态已自动匹配。

涉及搜索、表格查询、拖拽、文件上传、日期区间、OTP或媒体图库时，按[共享交互能力](admin-interaction-quality.md#clean-admin-interaction-capabilities)落实实际行为；保存、断网、错误隔离、校验、撤销、会话和头像降级按[真实状态与恢复](admin-interaction-quality.md#clean-admin-state-feedback)处理。外观仍以本文件为准，能力只在业务需要时启用，不能以演示进度或前端布尔值代替真实结果。

**控件通用提示词：**

```text
为当前页面列出实际用到的组件及其variant、size、状态与动作，按本文件复用
同一实现。每个可操作组件都处理default、hover、active、focus-visible、
disabled；异步动作再处理loading、success、error。只有适用的状态才实现，
不要给静态装饰增加点击。状态改变不改宽度、字号、边距或图标基线；禁用
保留可读性，不触发hover动画和业务动作。视觉样式写入目标项目，说明文档
与截图只做参照；不要把演示页面、node_modules或测试构建放入skill。
```

<a id="clean-admin-surface-contrast"></a>

## 有色表面的文字与悬停状态

卡片、摘要条、菜单和按钮将表面、正文、辅助字、图标视为同一组颜色。蓝色／深色底承载白字的变体，在default、hover、active、focus-visible以及展开／收起中间帧都保留有色底与清晰前景。普通浅卡的hover规则只作用浅卡变体，不能覆盖有色变体的background而留下原白字。标题与右侧短说明同时核对，辅助字不能因透明度降低而融入背景。

有色摘要条的悬停默认仅增强边界或短阴影，键盘聚焦增加可见焦点，原渐变保持。将surface／foreground／muted-foreground定义为该变体的一组token，检查实际绘制的内层、伪元素和库hover覆层。保持字号与字重稳定，不能靠加粗、文字阴影、隐藏文字或强制blur掩盖对比问题。

验收必须将指针实际移入收起态摘要、展开态卡头和返回后的摘要，并检查按下、键盘Tab及半程反向。正常文字与所在可见背景的对比至少4.5:1，渐变按文字经过区域中最亮的一处核对，辅助字同样计算最终混合色。若局部确需切成浅面，前景须在同一视觉状态变为深色，中间帧也保持可读。出现浅面白字、辅助说明消失或只有移出后恢复，均须先修共享样式再交付。

## 尺寸、排版与密度档位

| 职责 | 固定基线 | 圆角／字号／图标 | 使用位置 |
|---|---|---|---|
| 紧凑文字按钮 | 高34，左右13，gap7 | 圆角8；12px／500；图标16 | 表格工具、普通卡片次操作 |
| 页头／表单操作 | 高38，左右14，gap8 | 圆角10；12px／500；图标16 | 页面右上、设置保存、表单动作 |
| 登录提交 | 高44、容器100%宽、左右17 | 圆角10；13px／600；图标16 | 登录卡，不给所有桌面按钮套44高 |
| 专用箭头按钮 | 最低38，左padding56、右15 | 圆角11；12px／500；箭头14 | 页面上下文入口，详细CSS见动效规范 |
| 顶栏图标按钮 | 36×36，无文字padding | 圆角10；图标16–18 | 菜单、主题、刷新；移动触区至少44×44 |
| 表格行图标动作 | 32×32基线，目标已有36则全表统一36 | 圆角8；图标16 | 详情、复制、更多；移动触区至少44×44 |
| 普通输入／Select | 高38，左右12；多行字段自适应 | 圆角10；正文13；前后图标16 | 表单、搜索、筛选；标签13、帮助12 |
| 登录大输入 | 高42，左右12 | 圆角10；14px；图标16 | 登录用户名与密码 |
| 分段选择 | 容器高38起，padding4 | 外圆角11、内7；11–12px／500 | 2–5个短选项；长标签不硬套等分 |
| 状态徽标 | min-height24、padding3 8、gap5 | 圆角999；11px／500／1.4；图标12 | 行状态、连接、产品状态，不能当主按钮 |
| 面板与子面 | 主面16圆角、padding20；子面12圆角、padding12–14 | panel白、line-soft边、低阴影 | 产品卡18、侧栏20、KPI24是有意例外，不全局设24 |

所有尺寸按border-box计算，包括边框和padding；普通38高输入不能因库默认line-height和内padding变成46。组件库大号默认、浏览器默认按钮、第三方弹层都需要落实对应档位。触屏变大命中区不代表桌面所有可见控件必须变大。

排版采用以下层级：页面26／650（概览30）、分区18／600、面板标题16／600、普通业务内容13–14／400、标签13／500、说明12／400、辅助ID11–12等宽；数值用tabular-nums。正文line-height1.5–1.7；表单标签与小胶囊不使用超大字距或全大写装饰。文档正文与登录大标题是专用排版，不影响后台控件。

<a id="clean-admin-control-typography"></a>

### 按钮与菜单文字：适中字重、稳定行高

按钮文字与表面材质一同验收。沿用[设计基线字体栈](admin-design.md)，按钮、链接与内部label都显式使用同一sans变量，不能让原生button、组件库或内层b／strong切回另一套字体或默认粗体。桌面各尺寸档沿用上表；移动放大触区时按下表调整文字，不按截图像素翻倍。

| 文字职责 | 桌面 | 移动布局 | 状态要求 |
|---|---|---|---|
| 侧栏菜单标签 | 12px／550、行高18px | 默认14px／550、行高21px；已有明确13px紧凑变体可保留 | 选中、未选、hover使用同一字号、字重与行高，只按规范切换前景和表面；不因选中变650／700 |
| 普通主／次操作按钮 | 12px／500、行高18px | 14px／500、行高20px | 主次层级由表面和颜色表达，不把所有蓝底白字都加粗；禁用／loading不换字体档位 |
| 登录提交等专用按钮 | 13px／600、行高约20px | 14px／600、行高20px | 沿用专用强调，不把600套到菜单与普通按钮 |
| 菜单计数 | 10px／400、行高15px，等宽数字 | 11–12px／400、行高不小于16px | 与标签分别设定，不继承标签粗体；没有真实计数时不占位 |

普通标签字距用normal，不套品牌标题的负字距、分组标题的.035em或全大写。按钮用Flex／Grid让文字行盒与图标共同垂直居中，不能用等于按钮高度的line-height、额外padding-top、translateY或缩小文字来凑齐。纯文字标签不加text-shadow、描边或滤镜模拟厚度；不靠全局字体平滑设置、opacity降低或缩放把粗字“变细”。主操作白字保持不透明，未选菜单使用text-soft，不能用浅灰或半透明来冒充轻字重。

字体栈是本地回退顺序，不保证所有系统渲染同一个字形；部分拉丁字体不含汉字，中文会进入后续回退字体。检查浏览器实际使用的中英文字体及可用字重，不凭font-family声明或computed的550就断言实际字形一致。没有连续字重时核对真实渲染，必要的静态字重映射在共享文字样式统一处理；不为追求一致擅自下载字体或关闭用户字号设置。

验收同一个标签从未选到选中、鼠标悬停、禁用与loading，字宽、基线和笔画粗细不跳变。对照中文、Latin、数字与混排短文案，确认内部span／b／strong无额外700，computed字号／字重／行高／字距符合职责；同CSS视口、同缩放和同系统下比较参考。跨平台记录实际字体差异，不把截图DPR、系统字体或缩放导致的差异归为单一字体错误。

<a id="clean-admin-information-layout"></a>

## 信息排版：键值、数字、长内容与卡片操作

复杂属性和动作可结合[033布局配方](recipes/crowded-layouts.md)整理，保留本后台既定内距、四色KPI圆入口、彩色菜单与安全操作；不把通用“四角”建议套到专用指标卡。

上表为桌面基线。≤960px的移动布局套用[移动按钮、选择与字段](admin-mobile.md#clean-admin-mobile-controls)，常用独立触区至少44×44，常规按钮和字段同行等高。侧栏手机外壳按[抽屉头体脚合同](admin-mobile.md#clean-admin-mobile-drawer)：品牌与关闭分列、中部滚动、底部完整可达，隐藏桌面专用控件；hover仅对支持悬停的精细指针启用，触摸后不能残留非当前项高亮。

文字超出可用空间时按[029文本溢出配方](recipes/text-overflow.md)落实让位顺序、区别位与完整入口；本后台的尺寸、状态胶囊与焦点外观继续沿用专项合同。仅对实际截断文本启用完整值Tooltip，首次停稳300–500ms、聚焦立即、同组热切换，其他帮助提示仍使用各自延时。

| 场景 | 必须落实的结构与状态 | 验收边界 |
|---|---|---|
| 详情键值（Key-Value Alignment） | 同一分组用稳定标签列＋可收缩值列，标签12–13／muted、值13／text；列宽按本组标签和现有页面结构统一，说明跟随对应值。使用语义明确的详情列表等结构，不用空格或连续冒号拼齐。值、复制动作分别占位 | 各行值从同一位置开始，长值换行且不把下一行挤错列；窄屏放不下时转为标签在上／值在下。复制取得完整原值 |
| 数字与单位（Baseline Alignment） | 同一读数的数字、货币／数量／百分比／耗时单位共用文字基线；数值采用等宽数字，负号、小数、分隔符与单位有稳定间距。KPI等组件已有尺寸继续沿用 | 位数和单位长短变化不让单位上下漂移、不遮挡操作；仅同一读数用基线对齐，顶栏图标按钮和输入图标仍按容器中心对齐 |
| 文件／路径／标识（Middle Truncation） | 首尾都有识别意义时中间省略，保留名称前部及扩展名、版本或标识后缀；原始完整值单独保存，复制／下载／跳转均用完整值。普通标题仍按阅读任务换行或尾省略，不一律从中间裁 | 如design…dark.css与design…light.css仍可区别；完整查看入口支持键盘和触摸，不只依赖鼠标Tooltip。菜单动作、错误恢复说明、关键数值不为排齐强行截断 |
| 标题和说明换行（Text Balance／Line Clamp） | 短标题可采用平衡换行；中文、英文与数字单位按[界面排版](interface-details.md#cjk-latin-typesetting)处理。卡片摘要确需限行时提供完整内容入口，不对表单标签、校验错误和详情原文统一限行 | 长标题与390宽时不留单字孤行、不裁掉关键动作；不用手写固定换行适配某一句文案，不靠缩小全局字号或整页缩放通过 |
| 同排卡片底部操作（Bottom-Aligned CTA） | 同一排同类资源／项目卡共享外部高度，内部正文自然增高，操作区由弹性剩余空间推至底部；说明为空时也遵守同一操作区职责，不塞不可见假文字 | 对照1行／多行／空说明，操作基线一致且不覆盖正文；不能固定正文高度裁字、绝对定位压住内容或使用负margin。换列后按各行对齐，不强迫不同职责卡片同高 |

上述排版在目标项目共享详情行、数值块、文件名和卡片页脚组件中实现。已有可靠组件先映射其结构，不为这些规则新增运行时依赖或在skill创建演示工程。

<a id="clean-admin-sidebar"></a>

## 侧栏：分组竖线、彩色图标与菜单状态

以概览参考图中的完整侧栏为准。**分组标题及其彩色短竖线只在展开侧栏／完整移动抽屉中显示，桌面收起时一起隐藏且不占位。**组标题文字使用text-soft，彩色短竖线位于文字前；不是把整段标题染色，也不是选中菜单左侧另加一条长线。未选菜单保留分组对应的彩色线框图标和浅色底座，选中菜单才统一蓝色渐变、白字白图标。分组颜色通过稳定的group tone绑定，不能用nth-child决定颜色而在隐藏菜单或调整顺序后串色。

| 分组示例／tone | 组标题短竖线（opacity .6） | 未选图标线条 | 24×24图标底座 |
|---|---|---|---|
| 工作台／blue | var(--accent)，浅色为#2478ff | var(--accent-link)，浅色为#175dc8 | var(--tint-blue)，浅色#edf4ff |
| 业务运营／violet | #b46bdd | #9860c1 | var(--tint-purple)，浅色#f4f0fa |
| 开发者工具／coral | #e99579 | #bd7351 | var(--tint-amber)，浅色#fff7e9 |
| 系统设置／cyan | #2db8d3 | #2192a7 | var(--tint-cyan)，浅色#edf8fa |

上表是四类参考组色，不强制只有四个业务分组；分组数量和名称来自目标产品。更多职责可按页内菜单规范的mint／rose等色扩展并固定映射，不能因插入新组让旧组换色。

<a id="clean-admin-sidebar-icon-identity"></a>

### 菜单图标按功能区分，折叠后仍可辨认

不同目标的菜单不能整组重复使用同一个通用图标。分组颜色表达归属，图标轮廓表达具体功能；只换底色、选中背景或Tooltip，不算解决图标雷同。展开、收起和移动抽屉共用同一份稳定的菜单key→图标映射，不能在收起时全部退化成父级图标或默认占位。

- **父项与子项分开表达。**例如“凭据池”父项可用钥匙，具体服务账号池使用已有的可辨识服务标记，或相应语义的线框图标加小型服务字母标记；不能所有账号池继续都是一把相同钥匙。“配置备份”父项可用归档／备份图标，各备份目标应有不同的服务标记或清楚的目标标识，不能父子全用上传箭头。此为已有菜单的映射示例，不要求新增这些业务。
- **保持同一视觉体系。**优先使用项目已有图标资源，统一17×17图标盒、线宽、视觉重量和24×24底座，水平垂直居中。服务标记缺失时可用同尺寸的简洁字母组合或带区别标记的语义图标，不能靠随机无关图形、emoji、拉伸复杂Logo或仅换颜色凑差异；不为更换图标新增依赖或远程加载资源。浅深主题与选中白色前景下都要看得出轮廓区别。
- **折叠前后身份不变。**同一路由的图标不因展开／收起、排序、权限过滤或选中状态而换形。对实际可见的相邻菜单逐项检查；不同目的地在隐藏文字后仍应有可辨区别。相同功能在不同位置可复用同一语义图标，不为追求全站绝对唯一破坏含义。
- **名称始终可访问。**图标链接／按钮保留完整可访问名称，折叠后悬停或键盘聚焦显示本风格自定义Tooltip；移动抽屉保留文字标签。Tooltip补充完整名称，不能替代图标本身的区分。验收展开／收起、当前／非当前、浅深主题和权限筛选后的实际菜单，重点排除连续相同钥匙、上传箭头和默认占位图标。

### 菜单尺寸与状态

组标题11px／700、line-height1.5、padding6 10 8、文字与竖线gap7；竖线4×10、圆角2，不是页面标题的4×12标记。组内gap5、组底margin19，导航区距搜索16。菜单min-height42、padding8 10、gap10、圆角11、1px透明边；图标底座24×24／圆角7，内部SVG17×17、线框且display:block。菜单文字12px／550、默认text-soft；图标有独立色值，不能被color:inherit变成全灰。

状态：default无整行底色；hover未选行变tint-blue，图标保留本组颜色；当前路由行使用180deg #3589ff→#1669f3、#267aff边、白字、内白25%高光与轻阴影，图标底座白18%、图标白色，计数白20%底／白字。focus-visible保留2px可见焦点环；hover不能盖掉active背景，active仅由真实路由／视图驱动。未选计数一律蓝字浅蓝底，不随组变紫／橙；未知不显示，真实0不误隐藏。

<a id="clean-admin-sidebar-selected-surface"></a>

#### 当前菜单的表面质感：渐变、内高光与贴边短阴影

这是侧栏当前路由项的固定视觉组合，不能只复制蓝色渐变。将下面四项放在同一共享选中样式中，展开、桌面收起和手机抽屉共同引用；移动变体只调整已有尺寸与触区，不替换材质参数：

| 层 | 共享值 | 要保留的效果 |
|---|---|---|
| 蓝色表面 | `linear-gradient(180deg,#3589ff,#1669f3)` | 顶部稍亮、底部稍深，整面不透明；不叠黑蒙层、白色渐变或filter改色 |
| 原有边界 | `1px solid #267aff` | 与表面连续的清楚边缘；未选项也预留1px透明边，切换不跳尺寸 |
| 内高光 | `inset 0 1px 0 rgb(255 255 255 / .25)` | 沿顶部及圆角内侧的一条细亮边，和外边界共同形成轻微厚度；不是额外outline或第二个按钮框 |
| 接触阴影 | `0 1px 2px rgb(15 70 170 / .2)` | 紧贴底边的短阴影，保持轮廓清楚；必须与内高光同时写在同一box-shadow中 |

禁止把最后两层换成单独的`0 5px 12px`宽蓝影、发光晕、通用卡片shadow或`box-shadow:none`。更大的模糊阴影不能补回缺失的顶部高光。普通／hover／选中叠加时，不让通用`.active`、主题、按钮reset、库CSS或后加载的移动样式重写此组合。渐变与前景切换仍按下方防闪动规则执行；不能用父级opacity或brightness统一变暗。

图标底座白18%、白色图标与白字保留独立层次；计数存在时白20%底、白字，不为复刻示例虚构计数。标签沿用12px／550桌面及13–14px移动档位，检查内部b／strong及继承样式，不能被库默认700字重覆盖而显得粗重。圆角沿用11px菜单外框、7px图标座；桌面收起和移动已有尺寸变体继续生效，不为增加厚度加粗边框或改成胶囊。

文字完整参数及实际字体核对按[控件排版合同](#clean-admin-control-typography)执行；表面还原不能替代字体、字重与行高还原。

验收在同一CSS尺寸、主题和缩放下对照目标参考，分别核对顶部细高光、底部贴边阴影、边缘与图标座，不能只看蓝色相近。读取实际选中节点的computed background-image、border、box-shadow、opacity和内部标签font-weight，确认最终生效值包含两层阴影且没有父级滤镜／透明度影响。检查默认选中、选中后hover、切到另一项、浅深、收起与移动抽屉；选中项不变成平涂块、宽光晕或双框，滚动容器不裁掉高光和底影。容器需按实际边缘留出阴影空间，不能用扩大阴影或全局overflow:visible造成导航溢出。

**切换时文字不闪动：**当前项的渐变背景与标签、图标、计数的前景色在同一次状态更新中切换，不对这些文字或图标的color／opacity做补间。渐变background-image在这份实现中直接切换；若文字仍单独做120ms过渡，旧项移除蓝底后会短暂白字配浅底，新项也会短暂深字配蓝底，产生闪淡。悬停背景与阴影可继续轻过渡。标签使用同一个稳定DOM节点，路由切换不重挂载整个侧栏，不给标签按当前路由设key或套out-in／淡入淡出；选中态按真实路由在同一提交中替换，不先清空全部选中再用定时器或下一帧补回。库自带的label／icon／count过渡也需要在当前导航组件内映射或取消，不能只修改外层。

侧栏整行切换与分段共享滑块还要执行[切换同步合同](admin-navigation.md#clean-admin-selection-sync)：没有滑块动画时背景、前景和语义同一提交直接切换；保留滑块移动时，不能让目标文字由`aria-checked`提前变白，必须使用与indicator同几何范围的前景裁切，或改用无动画同步切换。任何“滑块未到、文字先白”的中间帧都不合格。

下面是单个分组的结构，目标项目按实际菜单复制数据；每组标题ID必须唯一，图标按业务换为同体系SVG，href映射真实页面。已有可靠菜单组件时保留其导航与焦点行为，仅映射这些样式。

```html
<nav class="admin-nav" aria-label="主导航">
  <section class="admin-nav__group" data-nav-tone="violet" aria-labelledby="nav-business">
    <h2 class="admin-nav__label" id="nav-business">业务运营</h2>
    <a class="admin-nav__item" href="/products" aria-label="产品目录">
      <span class="admin-nav__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">
          <path d="M5 8h14v13H5zM4 8l3-5h10l3 5M9 3v10h6V3" />
        </svg>
      </span>
      <span class="admin-nav__copy">产品目录</span><span class="admin-nav__count">3</span>
    </a>
  </section>
</nav>
```

```css
.admin-nav {
  --nav-selected-fill:linear-gradient(180deg,#3589ff,#1669f3);
  --nav-selected-edge:#267aff;
  --nav-selected-shadow:inset 0 1px 0 rgb(255 255 255 / .25),0 1px 2px rgb(15 70 170 / .2);
  --nav-label-size:12px; --nav-label-line:18px; --nav-label-weight:550;
  margin-block-start:16px;
}
.admin-nav__group { --nav-mark:var(--accent); --nav-ink:var(--accent-link); --nav-tint:var(--tint-blue);
  display:grid; gap:5px; margin-block-end:19px; }
.admin-nav__group[data-nav-tone="violet"] { --nav-mark:#b46bdd; --nav-ink:#9860c1; --nav-tint:var(--tint-purple); }
.admin-nav__group[data-nav-tone="coral"] { --nav-mark:#e99579; --nav-ink:#bd7351; --nav-tint:var(--tint-amber); }
.admin-nav__group[data-nav-tone="cyan"] { --nav-mark:#2db8d3; --nav-ink:#2192a7; --nav-tint:var(--tint-cyan); }
.admin-nav__label { display:flex; align-items:center; gap:7px; margin:0; padding:6px 10px 8px;
  color:var(--text-soft); font:700 11px/1.5 var(--sans); letter-spacing:.035em; }
.admin-nav__label::before { content:""; flex:0 0 4px; block-size:10px; border-radius:2px;
  background:var(--nav-mark); opacity:.6; }
.admin-nav__item { display:flex; align-items:center; gap:10px; min-inline-size:0; min-block-size:42px;
  padding:8px 10px; border:1px solid transparent; border-radius:11px; text-decoration:none;
  background:transparent; color:var(--text-soft); text-align:start;
  transition:background-color 120ms ease,box-shadow 160ms ease; }
.admin-nav__icon { display:grid; place-items:center; flex:0 0 24px; inline-size:24px; block-size:24px;
  border-radius:7px; background:var(--nav-tint); color:var(--nav-ink); transition:none; }
.admin-nav__icon svg { display:block; inline-size:17px; block-size:17px; }
.admin-nav__copy { min-inline-size:0; color:inherit;
  font:var(--nav-label-weight) var(--nav-label-size)/var(--nav-label-line) var(--sans);
  letter-spacing:normal; text-shadow:none; transition:none; }
.admin-nav__copy :where(span,b,strong) { font:inherit; letter-spacing:inherit; color:inherit; }
.admin-nav__count { margin-inline-start:auto; padding:1px 5px; border-radius:4px;
  color:var(--accent-link); background:var(--tint-blue); font:400 10px/1.5 var(--sans); transition:none; }
@media(max-width:960px) {
  .admin-nav { --nav-label-size:14px; --nav-label-line:21px; }
  .admin-nav__count { font-size:11px; line-height:16px; }
}
@media(hover:hover) and (pointer:fine) { .admin-nav__item:hover:not([aria-current="page"]) { background:var(--tint-blue); } }
.admin-nav__item[aria-current="page"] { background:var(--nav-selected-fill);
  color:#fff; border-color:var(--nav-selected-edge); box-shadow:var(--nav-selected-shadow); }
.admin-nav__item[aria-current="page"] .admin-nav__icon { color:#fff; background:rgb(255 255 255 / .18); }
.admin-nav__item[aria-current="page"] .admin-nav__count { color:#fff; background:rgb(255 255 255 / .2); }
.admin-nav__item:focus-visible { outline:2px solid var(--accent-link); outline-offset:2px; }
@media(min-width:961px) {
  .app-shell[data-sidebar-collapsed="true"] .sidebar { padding-inline:3px; }
  .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav {
    display:flex; flex-direction:column; justify-content:flex-start; gap:16px;
    padding-block:8px; padding-inline:4px; scrollbar-width:thin; scrollbar-gutter:stable both-edges;
    scrollbar-color:var(--admin-scroll-thumb,#d8d8d8) transparent; }
  .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav__mark,
  .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav__label,
  .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav__copy,
  .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav__count { display:none; }
  .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav__label::before,
  .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav__label::after,
  .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav__mark::before,
  .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav__mark::after { content:none; display:none; }
  .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav { min-inline-size:0; }
  .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav__group {
    flex:none; display:grid; align-content:start; gap:10px;
    margin-block:0; padding-inline:0; min-inline-size:0; }
  .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav__item {
    display:flex; align-items:center; justify-content:center; box-sizing:border-box;
    inline-size:min(36px,100%); block-size:auto; aspect-ratio:1 / 1;
    min-block-size:0; max-inline-size:100%; flex:none; align-self:start; justify-self:center;
    margin-inline:auto; padding:0; gap:0; text-indent:0; }
  .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav__icon { flex:0 0 24px; margin-inline:0; }
  .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav__icon svg { margin:0; }
  .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav__item:focus-visible { outline-offset:-2px; }
  @supports not (scrollbar-color:auto) {
    .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav { scrollbar-width:auto; }
    .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav::-webkit-scrollbar { width:7px; height:7px; }
    .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav::-webkit-scrollbar-thumb {
      background:var(--admin-scroll-thumb,#d8d8d8); background-clip:padding-box;
      border:2px solid transparent; border-radius:999px; }
    .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav::-webkit-scrollbar-track { background:transparent; }
  }
}
@media(min-width:961px) and (forced-colors:active), (min-width:961px) and (prefers-contrast:more), (min-width:961px) and (pointer:coarse) {
  .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav { padding-inline:0; scrollbar-color:auto; scrollbar-width:auto; }
  .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav::-webkit-scrollbar { width:revert; height:revert; }
  .app-shell[data-sidebar-collapsed="true"] .sidebar .admin-nav::-webkit-scrollbar-thumb {
    background:revert; border:revert; border-radius:revert; }
}
@media(prefers-reduced-motion:reduce) { .admin-nav__item { transition:none; } }
```

验收连续来回点击同组与跨组菜单、快速点击尚在悬停中的旧项，并用键盘导航／浏览器返回重复切换；在浅深主题下逐帧核对新旧两项标签、图标和计数。旧项离开蓝底时立即恢复未选前景，新项进入蓝底时立即白字；不出现白字配浅底、深字配蓝底、文字消失再出现或字重／宽度跳变。侧栏节点与导航滚动位置保持稳定，主题和正文入场不影响菜单文字。正文另按页面规则更新，不为消除菜单闪动而关闭所有组件动画。

**收起时不留标题竖线。**隐藏的是整个分组标题区域，包括独立mark元素、标题／分组wrapper的::before／::after、左border和背景渐变绘制的装饰；只隐藏标题文字span或设opacity:0不合格。同步移除标题行高度、padding、margin与空grid行，不得在图标之间留下蓝／紫／珊瑚／青短竖线或空标题行。已有库将标记画在父级时，在折叠作用域只撤销该装饰，不删除分组的tone映射；菜单图标仍保留组色。再次展开完整恢复标题和竖线，不能全局删除。

**收起时图标按钮保持圆角正方形。**菜单选中蓝色背景、未选／悬停背景和点击容器共用同一个1:1外框；默认以36px为目标，窄滚动视口放不下时宽高等比缩小且保留24px图标座。必须重置展开态min-height42、上下padding8、width:100%、flex/grid拉伸及库的active-only高度，不能只设宽度或只给内部图标座加aspect-ratio。测量的是整个蓝色背景外框，不是SVG或内部24px浅色底座；禁止窄高胶囊、横向长条及选中才变高。底部账户、帮助、展开／退出等图标入口也默认36×36、圆角10、水平居中；收起后隐藏名称／角色／箭头及空列，取消账户卡的整行铺底，头像可保留原尺寸。不同业务明确指定其他尺寸时仍须宽高相等，不能继承展开态整行卡片尺寸。触屏命中面积可按既有规范扩展但不互相重叠，不能为扩大命中区把可见背景拉成长条。

**收起后的纵向间距单独定义。**以下间距测量完整36px按钮外框，而不是内部24px图标底座：同组相邻按钮默认留10px，组内中心距46px；相邻业务组末项与首项之间留16px，导航滚动内容首尾各留8px。标题、竖线和空标题行隐藏后，通过容器gap保留分组节奏，不沿用展开态5px间距，也不让所有图标挤成无间隔的一列。示例用导航纵向flex的gap16与组内grid的gap10，并清除组margin19，避免双重叠加；只有有可见菜单的分组参与布局。已有库的ul／li／submenu包装层同步清除默认行margin和padding，按完整按钮边界核对，不靠扩大图标、拉高选中背景或插入空白菜单制造距离。导航按内容从顶部排列，禁止space-between／space-evenly或1fr行高把少量菜单撑满整根侧栏；菜单多或短屏时保留按钮与间距，由中部导航滚动，不压缩按钮和gap硬塞首屏。底部帮助、账户与展开控制保留独立固定区域，与中部导航至少隔12px；底部多个图标按钮之间留8px。以上仅作用于桌面收起态，展开态与移动抽屉继续使用各自规则。

**折叠菜单左右等距。**每个按钮的可见外框在侧栏可用宽度内水平居中，左右留白相等；24px图标底座在按钮内部居中，SVG再在底座内居中。所有入口共用同一条垂直中心线，default／hover／active／focus都不移动、不改变按钮宽度，不能只有选中蓝色块偏左或图标继续沿用展开态的左起点。隐藏文字、计数、分组标题及无用子菜单箭头后，同时清掉它们的grid列、gap、padding、margin、text-indent、子层级缩进和伪元素占位；不能只隐藏文字却保留空白列，也不能用逐项translateX或不对称padding补偿。

复用组件库时检查实际menu-item、submenu-title、icon wrapper与SVG上的展开态间距，并映射上面的折叠规则。Logo、搜索、菜单及底部控制按同一侧栏中心轴核对；职责不同的按钮尺寸可不同，但各自左右留白须对称。滚动viewport、右侧滚动条槽与库内边距也要计入：下例仅在折叠导航viewport使用thin滚动条与stable both-edges对称留槽，侧栏折叠时左右padding3px，让滚动条靠近内侧边缘；导航viewport内再左右padding4px，给按钮焦点留出空间；不要让一侧常驻空槽把整列推偏。已有库使用自定义滚动viewport时，把对称处理映射到真实层，不在外壳重复留槽；核对有／无溢出，不靠隐藏滚动能力或裁掉焦点修复。自定义图标素材若viewBox自带不对称空白，修正可见图形在图标框内的位置，不移动整列。

**折叠侧栏的窄滚动条。**收起后不能直接套用展开态导航的宽滚动槽和右侧8–12px外留白；真实viewport的右边缘距侧栏内侧边缘以2–4px为起点（示例3px），不要在滑块右侧再叠一层padding／空轨道。滚动条只覆盖中部导航区域，不延伸到Logo、搜索或底部控制。轨道透明、无边框／阴影；滑块浅色#d8d8d8、深色#777777，中性灰不带蓝色。原生使用thin，实际宽度由浏览器／系统决定；旧WebKit回退为7px槽＋两侧2px透明边，约3px可见滑块。已有可靠自定义滚动组件的可见滑块默认2–3px、悬停／拖动最多4px，命中轨道可保留6–8px，不另造滚动组件。

窄轨道与菜单居中需一起落实：原生对称留槽只放在实际viewport；自定义组件的absolute轨道靠右内缘，内容仍以完整侧栏中心轴对齐，不能重复套用原生gutter。不得靠负margin把条推到侧栏外、隐藏唯一滚动条、去掉滚动能力或让滑块压住图标。触屏／高对比度交回系统可操作尺寸，不强制2px。验收长菜单滚到首尾、展开收起、hover／拖动、浅深主题、常驻与覆盖式滚动条，检查实际绘制宽度、右侧间距和菜单中心轴；只检查scrollbar-width的computed值不算通过。

验收展开→折叠→切换不同菜单→hover／键盘聚焦→再展开，在浅深主题、长菜单滚动、各层级和浏览器缩放下测量：按钮外框距侧栏内侧两边的留白差≤1 CSS px，图标底座中心与按钮中心、所有菜单入口中心轴偏差≤1 CSS px。同时逐项测量菜单与底部入口的完整可见背景，宽高差≤1 CSS px，各状态不拉伸；实际测量组内10px、跨组16px及首尾8px间距（允许1 CSS px测量误差），覆盖单项组、多项组、空组不占位和短屏滚动，底部固定区不与菜单重叠；所有组标题／独立竖线及伪元素无绘制、无空标题行。展开态文字间距不被折叠样式污染，标题与短竖线恢复；收起后仍有完整可访问名称与自定义Tooltip。

桌面折叠为64px实际侧栏时，保留24px彩色底座和当前蓝色菜单；隐藏标签／计数前给每个入口设置完整aria-label，并提供聚焦可见的名称提示。手机抽屉显示完整标题、竖线、菜单文字与计数，不沿用折叠隐藏规则。深色底座引用相应tint主题；展开态的彩色竖线与两态菜单彩色图标都须保留，折叠态不显示标题竖线；按实际对比度需要适配色值时保留组间区别并注明调整。

### 品牌居中与侧栏内部折叠控制

品牌区内Logo和文字横向排列，Logo与“标题＋副标题”这一整体垂直居中；整组按实际内容宽度在侧栏内水平居中。不能只让标题文字居中却把Logo留在左边，也不能用justify-content:space-between把两者拉开；标题与副标题在文字列内左对齐。图标34×34、gap11、名称20／700、副标题10；副标题可选，只有标题时仍居中。品牌外区min-height68、左右沿用侧栏12px内边距；在100%缩放下，整组包围盒中心与侧栏内容区中心误差不超过1px。长名在可用宽度内截断并提供完整名称，不靠放大侧栏或任意缩小字号补救。Logo等比contain；素材本身有透明留白时检查可见图形的光学中心，不能靠不对称padding把整组推偏。

桌面折叠／展开按钮放在侧栏内部：默认位于滚动导航之后、帮助和账户区域之前的固定控制行，36高、图标16，浅蓝面与侧栏协调。它不随菜单长列表滚走，不占品牌区宽度，也不悬浮到正文或卡片上。展开时显示图标＋“收起侧栏”；折叠到64px后保持36×36的“展开侧栏”图标按钮可见、居中、可聚焦，不能把唯一展开入口一起隐藏。aria-label、aria-expanded、图标方向与实际折叠状态在同一次更新中同步；aria-controls指向实际侧栏，点击不触发路由或清空表单。≤960px隐藏桌面折叠控制，由顶栏入口打开完整模态导航；抽屉内部有独立关闭按钮，不沿用窄栏状态。

```html
<!-- 品牌区在侧栏顶部；菜单nav由同一个侧栏实例提供。 -->
<div class="admin-sidebar-brandbar">
  <a class="admin-sidebar-brand" href="/" aria-label="示例管理平台首页">
    <svg class="admin-sidebar-brand__logo" viewBox="0 0 34 34" aria-hidden="true">
      <rect x="2" y="2" width="30" height="30" rx="9" fill="currentColor" />
      <path d="M11 11h12v12H11z" fill="var(--panel)" />
    </svg>
    <span class="admin-sidebar-brand__copy"><strong>示例管理平台</strong><small>MANAGEMENT CONSOLE</small></span>
  </a>
</div>
<!-- 放在nav之后、帮助和账号区之前；控制实际.app-shell状态。 -->
<div class="admin-sidebar-control">
  <button class="admin-sidebar-toggle" type="button" aria-label="收起侧栏"
    aria-controls="console-sidebar" aria-expanded="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m14 6-6 6 6 6" /></svg>
    <span>收起侧栏</span>
  </button>
</div>
```

```css
.admin-sidebar-brandbar { display:flex; align-items:center; justify-content:center; flex:0 0 auto;
  min-block-size:68px; min-inline-size:0; padding-block:12px; border-block-end:1px solid var(--line-soft); }
.admin-sidebar-brand { display:flex; align-items:center; gap:11px; inline-size:max-content; max-inline-size:100%;
  min-inline-size:0; margin-inline:auto; color:var(--text); text-decoration:none; }
.admin-sidebar-brand__logo { display:block; flex:0 0 34px; inline-size:34px; block-size:34px;
  color:var(--accent-link); object-fit:contain; }
.admin-sidebar-brand__copy { display:flex; flex-direction:column; min-inline-size:0; gap:3px; text-align:start; }
.admin-sidebar-brand__copy strong { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;
  font:700 20px/1.3 var(--sans); }
.admin-sidebar-brand__copy small { display:block; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;
  color:var(--muted); font:400 10px/1.4 var(--sans); }
.admin-sidebar-control { flex:0 0 auto; padding-block:8px; }
.admin-sidebar-toggle { display:flex; align-items:center; justify-content:center; gap:8px; inline-size:100%;
  min-block-size:36px; padding:6px; border:1px solid var(--line-soft); border-radius:10px;
  background:var(--tint-blue); color:var(--accent-link); font:500 12px/1.5 var(--sans); cursor:pointer; }
.admin-sidebar-toggle svg { display:block; flex:0 0 16px; inline-size:16px; block-size:16px; }
@media(hover:hover) and (pointer:fine) { .admin-sidebar-toggle:hover { background:var(--panel-strong); } }
.admin-sidebar-brand:focus-visible,.admin-sidebar-toggle:focus-visible { outline:2px solid var(--accent-link); outline-offset:2px; }
@media(min-width:961px) {
  .app-shell[data-sidebar-collapsed="true"] .admin-sidebar-brand__copy,
  .app-shell[data-sidebar-collapsed="true"] .admin-sidebar-toggle > span { display:none; }
  .app-shell[data-sidebar-collapsed="true"] .admin-sidebar-brand { gap:0; }
  .app-shell[data-sidebar-collapsed="true"] .admin-sidebar-toggle,
  .app-shell[data-sidebar-collapsed="true"] .admin-sidebar-icon-action {
    box-sizing:border-box; display:flex; align-items:center; justify-content:center;
    inline-size:36px; block-size:36px; min-inline-size:0; min-block-size:0;
    aspect-ratio:1 / 1; flex:none; padding:0; gap:0; margin-inline:auto; border-radius:10px; }
  .app-shell[data-sidebar-collapsed="true"] .admin-sidebar-icon-action__copy { display:none; }
  .app-shell[data-sidebar-collapsed="true"] .admin-sidebar-toggle svg { transform:rotate(180deg); }
}
@media(max-width:960px) { .admin-sidebar-control { display:none; } }
```

底部账户／帮助／退出按钮将admin-sidebar-icon-action映射到其实际可点击外壳，名称／角色包装层映射为admin-sidebar-icon-action__copy；不能只改头像节点而仍保留外围长条背景。

真实事件由项目组件接入：用同一布尔状态更新app-shell、按钮label与expanded，品牌／菜单的显隐使用该状态；不通过点击后重建侧栏实现折叠。检查展开、折叠、快速反向、键盘、长品牌、无副标题、短屏和跨960px断点；折叠前后品牌的可见Logo保持居中，帮助／账户缩成可用入口且不撑出64px。宽度／容器变化后图表与正文重新适配，顶部栏桌面不能残留第二个折叠按钮。旧参考图若仍显示顶栏折叠位置，按本节最新归属要求实现，参考素材不因本次规则调整而重制。

<a id="clean-admin-sidebar-persistence"></a>

### 记住用户的展开／收起状态

桌面侧栏的展开／收起是持久偏好：**用户手动收起后，普通刷新、强制刷新、直接进入其他后台路由均保持收起；只有用户再次手动展开才改为展开**，展开后的刷新也保持展开。优先复用项目已有持久设置；没有时使用带产品命名空间的localStorage键，如admin:sidebar:collapsed:v1。不能只保存在组件useState／ref、非持久store或sessionStorage，也不能在路由挂载、登录后初始化、resize、数据刷新或接口返回时无条件重置为展开。若产品已有按账户隔离设置的约定，沿用其键作用域。

首次渲染前读取并应用偏好；共享状态同时决定壳层列宽、侧栏实宽、标签／计数、图标与aria-expanded／按钮名称，不能先按展开态绘制，再在effect／mounted／定时器里补收起而闪宽。CSR使用组件首轮状态初始化；SSR使用现有服务端可读偏好，或在首屏布局前注入引导状态并让客户端初始化读取同一值，保证hydration一致。不要用整页隐藏、加载遮罩或先禁用交互掩盖闪动。无保存值时才使用产品默认状态；字符串false必须读为false，不能Boolean("false")误判。读写异常不能阻断页面或阻止当次手动切换，无法持久化时不得宣称刷新保持已验证。

以下只提供读写助手；在现有共享壳层首轮初始化中调用读取，用户手动切换时先同步UI再保存，不另建前端工程。框架负责事件与卸载，不重复注册监听器。

```js
const sidebarPreferenceKey = 'admin:sidebar:collapsed:v1'; // 按目标产品命名空间替换
function readSidebarCollapsed(defaultValue = false) {
  if (typeof window === 'undefined') return defaultValue;
  try {
    const saved = window.localStorage.getItem(sidebarPreferenceKey);
    return saved === 'true' ? true : saved === 'false' ? false : defaultValue;
  } catch { return defaultValue; }
}
function saveSidebarCollapsed(collapsed) {
  try {
    if (typeof window === 'undefined') return false;
    window.localStorage.setItem(sidebarPreferenceKey, String(collapsed === true));
    return true;
  } catch { return false; }
}
```

≤960px的导航抽屉开关是独立临时状态：打开／关闭抽屉不写入桌面collapsed偏好，刷新不自动打开抽屉；恢复桌面宽度后继续使用原来的桌面偏好。不能为了适配窄屏把保存的收起值改为false。验收“手动收起→刷新／强制刷新／直接访问另一后台路由→仍收起→手动展开→刷新→仍展开”，再查来回跨断点、无保存值、保存false、无效值及存储拒绝。记录首个可见帧的侧栏宽度、正文位置、按钮名称与aria-expanded，确认没有展开→收起的瞬态；只验证点击或只看刷新后的最终截图不算通过。

**侧栏纠偏提示词：**

```text
按admin-components的侧栏合同修正共享导航。四组使用blue/violet/coral/cyan
稳定映射，组标题前4×10短竖线分别蓝/紫/珊瑚/青、.6透明度，标题仍text-soft。
每个未选菜单有24×24浅色底座、7圆角和17px彩色线框图标，文字12/550。
hover浅蓝整行且保留分组图标色；当前路由才是蓝色渐变整行、白字白图标、
白18%图标底座与白20%计数底。active不被hover覆盖，不出现全灰菜单或长竖线。
来回切换时选中背景与标签/图标/计数同步换色，取消前景color/opacity补间，
保留悬停背景和阴影反馈；菜单节点稳定，不随路由重挂载或让文字淡出再淡入。
折叠保留彩色图标与可访问名称，标题/短竖线/伪元素/空标题行一起移除，展开恢复；
菜单完整背景为1:1圆角正方形，默认36px，窄位等比适配；取消展开态min-height与padding。
底部账户/帮助/展开等图标入口也36×36居中，不保留整行铺底或文字空列。
菜单按钮左右留白相等、图标座居中且整列共轴，
隐藏文字/计数后清除列宽/gap/缩进/空占位，hover与选中不偏移；检查实际滚动层。
手机完整展示分组；不复制业务菜单或假计数。
品牌Logo与双行标题横排垂直居中，整组水平居中；桌面折叠按钮在侧栏内部底部
固定控制行，收起后保留展开入口，窄屏才在顶栏显示模态导航入口。
桌面收起/展开偏好持久保存并在首轮渲染应用，刷新/强刷/换路由不重置，
仅用户手动切换才更新；无首屏闪宽，移动抽屉开关不覆盖桌面偏好。
```

## 按钮：样式、位置与状态矩阵

同一操作组通常只有一个主动作，取消／导出／刷新等按职责降为次操作；不同独立分区可以各有主动作，不把“一处主操作”误解成全页只能有一个按钮。loading保留原按钮占位及相邻控件位置，忙碌文案仍说明正在执行什么，不强制把所有按钮都变成无文字转圈。禁用保留可读名称，必要时提供键盘可达的原因说明；disabled不承担loading或无权限解释的全部语义。移动布局沿用至少44px命中区约定，不改变桌面可见档位，扩大点击范围时不能与相邻按钮重叠。

### Primary 主操作

- 默认：180deg渐变`#3589ff → #1669f3`、1px `#2478f8`边、白字；高光`inset 0 1px 0 rgba(255,255,255,.25)`，外阴影`0 1px 2px rgba(15,70,170,.18)`。图标在文字前，文字不使用全粗700；内容区单一主动作通常只出现一处。
- 悬停：渐变`#237bfa → #0f5ce6`、边框`#1669f3`，阴影增至`0 2px 5px rgba(15,70,170,.2)`；不突然发光或出现大面积blur。
- 按下：scale(.975)，120ms恢复；不要同时translateY和scale而造成按钮跳离基线。
- 聚焦：2px accent outline、offset3；颜色外观与hover可接近，但焦点环不能省略。
- 禁用：opacity .5、去外阴影、cursor not-allowed，保留宽高和文案；不能执行、不能press缩放。
- 加载：原图标位换16px旋转图标、文案“保存中…”等，按钮宽度至少维持进入loading前宽度，aria-busy；业务不允许时阻止重复提交，不锁住其他无关输入。
- 成功：需按钮内反馈时短时green表面、Check与结果文字；否则保留按钮并用合适Toast。失败恢复可再次执行且错误就地显示；不能一直停在loading。
- 深色：主操作仍保留蓝色渐变和白字；专用箭头展开组件沿用纯蓝`#2478ff`底和独立白色前景token。

**提示词：**

```text
所有保存、新建、确认主操作使用共享Primary Button：桌面38px页头档或34px紧凑档，移动端至少44px、
指定蓝色渐变、白字、细高光和轻阴影，图标16px。逐个实现hover、scale(.975)
按压、2px键盘焦点、.5禁用与稳定宽度loading。不要用纯蓝平面矩形或第三方
默认大按钮替代。分区主动作之间有层级，不把导出、刷新和取消也涂成主蓝。
```

### Secondary／Outline／Text／Danger

| 类型 | 默认 | hover／active／focus | 禁用与业务 |
|---|---|---|---|
| 白色次按钮 | panel面、line细边、text-soft、shadow-sm | hover浅蓝4%混色、边线更清楚；press .975；focus2px | .5透明、无阴影；用于取消、编辑、辅助导航 |
| 弹窗页脚次按钮 | accent7%混panel，accent22%混line，text-soft | hover背景12%、边42%，focus2px | 不能在白弹窗里透明到看不到；取消在主按钮左侧 |
| 线框按钮 | 透明／panel、accent-link字、蓝色细边 | hover蓝色6–9%面；按压与focus同基础 | 只用于需要强调的次动作，不替代所有次按钮 |
| 文字按钮 | 无底无边，accent-link，最小可操作高度34 | hover accent-strong，focus环；不加整行跳动 | 适合查看、重置、复制；不可作为重要提交的唯一弱入口 |
| 危险次动作 | red文字与图标，淡红边或无边，背景低调 | hover red9%面、red30%边；可见focus | 删除确认内可用实心red主动作；默认页头不用巨大红色按钮 |
| IconButton | 图标16–18，顶栏浅蓝36面或行内透明32面 | hover面／边／颜色反馈，行内press下移1或统一缩放 | aria-label来自动作名；未禁用时Tooltip解释动作，禁用原因可放可聚焦wrapper |
| More／Split | More是32图标按钮，Split共38高，主动作与箭头区有细分界 | 每区独立hover、focus；菜单保持触发按钮名称 | 菜单为动作，Select为值；关闭菜单后焦点返回触发器 |

<a id="clean-admin-icon-button-alignment"></a>

### 纯图标按钮：水平、垂直双向居中

刷新、主题、关闭、更多、复制、侧栏控制及行内操作等纯IconButton，**图标必须在按钮可见外框内水平和垂直居中**。沿用各自32／36px等尺寸档，不因修复对齐放大按钮或图标。按钮使用border-box、对称边框、padding:0和gap:0，采用grid的place-items:center，或inline-flex同时设置align-items:center与justify-content:center；不继承普通文字按钮的左右padding、图文gap、text-indent、space-between或基线排版。可访问名称用aria-label或不参与布局的视觉隐藏文字，不能留下空标签列、箭头槽或文字宽度。

复用组件库时检查实际button／链接、content、icon wrapper与SVG每一层：包装层按图标尺寸收宽并居中、不拉伸，清除图标前后的默认margin、重复padding和定位偏移；SVG使用明确且一致的宽高、display:block、不收缩，不能保留默认300×150尺寸或仅靠line-height碰巧居中。装饰徽标、未读点和波纹放在独立定位层，不参与主图标的居中布局；不得把图标放到按钮右侧或裁掉路径。图标盒居中后若可见图形仍偏移，检查viewBox及素材内部留白，仅修正对应素材，禁止全局给SVG加translate或逐按钮硬推margin。

刷新旋转、loading替换与按压缩放围绕原中心发生：旋转元素明确transform-origin:center，沿用同一图标框，不能在busy时插入有额外margin的Spinner把图标挤偏。图标盒中心对按钮外框中心的x／y偏差均≤1 CSS px；另看可见图形的光学居中及四周是否有裁切。核对浅深、default／hover／active／focus-visible／disabled／loading、100%／125%／200%缩放及窄工具栏，旋转过程中心不漂移、图标不被挤压，键盘焦点仍清晰。只检查父容器写了center或只看默认静态帧不算通过。

<a id="clean-admin-toolbar-layout"></a>

### 工具栏与普通按钮保持横排，不被挤成竖卡

“更多工具／保存草稿／发布内容”等普通页头或面板操作，**按钮内部图标、文字、下拉箭头必须保持同一行并垂直居中**，同组使用34px或38px统一档；“更多工具”带文字时按普通次按钮实现，纯More图标才用32px IconButton。不能将菜单图标、四个字、下箭头堆成三层高卡，也不能把文字逐字换行。Split按钮仍按其专用合同，不因此取消分区语义。

目标组件采用inline-flex、row／nowrap、align-items:center、gap7–8；按钮flex:0 0 auto、文字white-space:nowrap，图标和箭头不参与压缩。实际库的content／label wrapper也遵守同一行规则；检查通用button、span、svg样式与响应式类，不能只修外层却让内部继续column或宽度100%。普通操作不继承快捷入口卡的纵向布局／大padding，也不撑满命令栏高度。

外层操作组使用flex-wrap:wrap、gap8并垂直居中；标题说明列允许合理收缩，放不下时**整组动作移到下一行**，极窄时允许完整按钮逐个换行且保持顺序与统一高度，不能通过压扁文字列或拉高单个按钮勉强塞进同一行。只有明确设计的全宽提交按钮才占满一行；加载、禁用、长文案与主题切换均不把按钮内部改为竖排。

验收正常／窄容器、200%缩放、loading及长标题：同排按钮顶底对齐，普通文案无单字换行，无图标在上／文字居中／箭头在下的三层结构；多行时行间距仍为8px，无水平越界或遮挡。与[页内导航防挤压](admin-navigation.md#clean-admin-page-menu-layout)一并检查，不能用缩小字体或整页overflow:hidden掩盖。

### Arrow Reveal 箭头展开按钮

使用[尺寸与动效完整片段](admin-motion.md#clean-admin-arrow-reveal)。页头外框桌面38px、移动至少44px含边框、11px圆角，和同排主按钮顶底对齐、间隔8px；水平按`56px + 文案实宽 + 15px + 2px边框`收宽。禁止套用库的大号padding、固定宽度下限和全宽拉伸。窄屏移动完整按钮到下一行，导航用真实链接，原位动作沿用按钮语义。

外框内的28px宽纯蓝块以4px内距固定左端，14px图标盒内是无横杆的细白右折角。hover／focus-visible时蓝块300ms铺至右内边缘前4px，原1px边框描同色蓝，三个2px白点180ms淡至.7，文字180ms转白。离开且失焦后连续恢复。外框、文字、箭头与相邻按钮位置保持稳定，浅深主题沿用纯蓝内面和独立白色前景；禁用不动，减弱动态直接切换状态。

## 输入、搜索与字段容器

| 组件 | 默认结构／视觉 | 交互和状态细节 |
|---|---|---|
| FormField | 可见label13在上，距输入8；必填红星在标签前；字段下help12／1.5，距6 | label关联input，错误文字替换或接在help下，保留布局空间；aria-describedby指向有效说明 |
| TextInput | panel、1px line、38高、10圆角，文字13、padding12，placeholder faint | hover边更清楚；focus只改变原外壳边框颜色，保持1px，不加粗、不叠第二框；error红边+错误句；disabled panel-muted、muted；readonly保持可选择复制 |
| SearchField | 16放大镜+输入+有值时清空；38高，padding12；工具栏320–460宽 | 文案说明搜什么；清空恢复焦点；Enter查询或输入查询沿用产品模式；异步防竞态；不能只画一个看似可输入div |
| Password | 与输入同尺寸，左Lock，右显隐按钮，密码文字预留后缀区域 | 切type不清值、不自动提交；眼睛有“显示／隐藏密码”名称；正确autocomplete；禁用仍对齐 |
| Textarea | 最低96高、padding10 12、13px／1.6、10圆角；垂直扩展 | 长文本换行；高度由任务决定，错误不截断；无理由不禁止resize；禁用／只读与输入一致 |
| InputNumber | 38高、右侧两个step按钮或目标库一致结构；数字区与箭头区细分隔 | min/max及单位跟真实数据；非法值有提示；不会变NaN；键盘可调；禁用箭头不误触提交 |
| UnitField | 数字+单位Select，gap6；合计最大264宽，单位82宽为默认 | 标签描述整体概念；单位变化的数值换算／范围按业务；同组高度一致，不用文字后缀假装Select |
| Select | 字段显示当前值，右16px箭头，clear与arrow各有空间 | 单选已选项打勾，多选checkbox+field chips；下拉搜索与无结果；disabled与loading可区分；不能把动作塞进值列表 |
| Date／Range | 同38高，日期图标与范围分隔可读；文字不超过输入宽度 | 弹层同主题，已选范围有首尾与轻底；键盘与格式按库；手机有足够操作空间，不凭视觉修改时区／业务日期 |
| Upload | 小型边框区域、图标+动作+文件限制说明；已上传文件行 | 文件名可读、上传百分比真实、失败单项重试、移除明确；缩略图等比，不能先假成功再发请求 |
| Color／Avatar | 色块输入与34px头像预览+等宽色值成组 | 修改色值同步头像，合法色值校验，不能仅颜色表达账号身份；状态颜色不跟用户头像色任意改变 |

输入前缀／后缀SVG为block且flex-shrink0，gap6–8；文字行中图标不能上浮半个字。输入边框与焦点由同一个外壳的1px border绘制，聚焦只变色，不用shadow另画线框。全局主题需覆盖append-to-body的选择面板，不能只在页面容器设变量。

<a id="clean-admin-control-row"></a>

### 同一行字段：同高、同顶边、同底边

同一表单行或筛选工具行内的输入、搜索、带框选项、Select／Combobox、日期、数字步进器及单位选择器，**外部可见边框高度必须一致，顶边和底边对齐**。该行统一选一个尺寸档：普通38px、紧凑34px、登录／宽松42px；既有页面另有明确高度时沿用该行实际档位，不混入组件库默认高度。不得出现普通输入38px、数字框46px、单位下拉40px的混排，也不能只对齐中心线而保留上下参差。

在行容器定义共享高度token（下例为--row-control-height），各控件外壳和真实wrapper读取同一个值并使用border-box；内部输入／值容器按外高减去边框与实际padding计算，不允许内层min-height、重复padding或step按钮把外壳撑高。左右加减式数字步进器的按钮、数值区和外壳共用内高，数值区无独立圆角边框；上下堆叠按钮的总高等于同一内高。普通按钮与字段并排组成同一操作行时也使用该行尺寸，不能混用34px按钮与38px字段；图标／checkbox／radio本体保留各自尺寸，命中区域和文字在该行居中，不把小图形拉成整框高度。

有字段标签与帮助／校验文字时按“标签区／控件区／说明区”对齐：同一行标签换行需为该行共享足够的标签区高度，帮助文字放在控件下方，不能通过拉高某一个输入框或整列垂直居中来对齐。多选标签／多行内容确需增长时，让整行控件同步增高，或将该字段换到独立行，不能裁掉内容或让单个框悄悄变高。手机换行后每个实际行继续使用一致档位。

验收一行混排“文本输入＋数字步进器＋单位Select＋带框选项／查询按钮”，测量真实绘制边框的高度、top、bottom，而非只看size属性或CSS声明。空值、有值、focus、disabled、error、loading、长标签／帮助及浅深主题都检查；同一行边框高度与上下边位置误差不超过1 CSS px，聚焦不得改变尺寸或产生外扩轮廓。缩放和窄屏换行后复核。

<a id="clean-admin-field-alignment"></a>

### 单行字段：提示文字、输入值与图标垂直居中

搜索、普通输入、账号／密码、日期、数字、单选Select／Combobox的**框内占位提示小字、已填值、前缀图标、清除按钮和下拉箭头共用字段可用内高的垂直中心线**。文字保持左对齐；“垂直居中”不表示水平居中。空值显示placeholder、输入后显示值、清空恢复placeholder时不能上下跳动；placeholder沿用输入的字体、字号、400字重与行高，只区分提示色，不单独缩小加粗或增加上下padding。

外壳采用flex／grid居中；内部原生单行input使用明确内高、border-box、对称的上下padding（本节示例为0）和统一行高，不能仅给外壳align-items:center便认定文字已对齐。默认38px字段的内高36px，42px登录字段内高40px；34px紧凑档、搜索弹窗50px字段也按各自外高减去上下边框计算。通过同一个高度变量传递给内部节点，避免外壳增高而输入／选择值仍固定旧高度。清空／显隐／loading图标切换不改变中心线或字段高度。

Select／Combobox同时检查实际value、placeholder、selection-item、selection-search-input与suffix节点；自定义显示文字容器用flex居中，并重置库自带的margin、重复padding或不匹配line-height，原生select保持语义和键盘操作。多选chips按行居中、允许按内容增高；多行Textarea沿用顶部padding与正常阅读行距，不强制整段居中。框外label、help与错误文字仍在原来的上下位置，placeholder不能替代可见标签。

禁止靠单独translateY／top、负margin、空格、绝对定位的假placeholder或把line-height直接写成整个字段高度凑位置。对自定义Select的独立显示文字span，如需精修字体内置留白，可在支持时使用text-box:trim-both cap alphabetic；仅作用于该文字节点，并检查中文、英文含下伸字母和数字，不强行用于原生input／placeholder或多行内容。不支持时保留正常行高与flex布局，不能裁字。

验收普通38px、登录42px及实际使用的紧凑／弹窗档：用“搜索来源 IP、尝试用户或事件类型”“请选择状态”“Agjp 0123”分别比较空值、填写、清空、聚焦与失焦，以及前后缀、禁用、只读、loading、浅深主题和100%／125%／200%缩放。测量文字行盒与图标盒中心，并放大检查可见字形的上下留白；行盒几何中心偏差应不超过1 CSS px，字形不得明显偏上／偏下或裁切。只证明input元素居中或只看英文空值不算通过；输入后与placeholder切换也须实测。

<a id="clean-admin-caret-alignment"></a>

### 输入光标与验证码格：检查实际插入点，不只检查外框

单行字段的验收同时包含**可见文字、原生插入光标、占位字、图标与实际边框**。空框聚焦时光标不能沉到下半区，输入一字、删除至空、自动回填、错误状态与字号切换后仍须与本行文字保持同一垂直位置。外壳居中不代表内部输入和caret已经居中；不得只用未聚焦截图验收。多行Textarea的插入点跟随实际文本行，不强制居中整个文本区。

- **原生单行输入。**保留原生caret，用实际input的计算字号、正常行高、对称上下padding、border-box与明确内高建立文本行；原生caret跟随这行字。逐层检查组件库wrapper、input、prefix／suffix及状态样式是否有旧高度、重复padding或不对称边框。外框变高时不能只拉高外壳，留下靠下的旧输入行；不能用整框高度作line-height、额外padding-top、负margin或translateY掩盖偏移，也不能隐藏原生caret或叠假光标修普通输入。
- **分格验证码。**格子等高，数字在每格内容区水平、垂直居中，行高约1–1.2；空当前格的可见caret也必须双轴居中。自绘caret以格子自身为定位容器，使用`position:absolute; left:50%; top:50%; transform:translate(-50%,-50%)`，宽1–2px、高约当前数字字号的0.9倍，并限制在格子内高减16px以内。它不得作为额外文本、Flex或Grid行参与排版；不能靠空格、换行、基线或固定top像素值定位。数字、caret与边框使用同一格子的几何，移动端或错误态不能另外下移。
- **只有一个有效输入焦点。**可以用一个真实文本输入呈现分格；可视格与caret仅是其装饰映射，视觉节点从读屏树隐藏。保留inputmode、autocomplete、整串粘贴、前导0和真实输入事件；真实输入不能display:none或禁用。自绘caret仅在真实输入聚焦且当前格为空、插入点未选区时显示，失焦后立即消失，填满后不在已填格继续闪烁。当前格由真实selectionStart／selectionEnd映射，按方向键、退格、粘贴或回填后同步更新，不能只按字符串长度画一个不随编辑位置变化的caret。真实输入与装饰层不能同时显示两个光标。

**几何和状态都要验收。**对普通输入、搜索、密码、Select搜索框及OTP，实际操作空值聚焦→输入→退格至空→粘贴／回填→再次编辑→失焦，另检查错误／禁用／只读、浅深主题、实际使用的字号档和100%／125%／200%缩放。原生文本行盒与前后缀中心误差沿用字段合同≤1 CSS px，原生caret随同一文字行且视觉上不明显偏上／偏下；自绘OTP光标与本格内容区中心的横纵偏差各≤1 CSS px，上下留白差≤2px。截图捕获caret可见的帧，不能把闪烁熄灭帧算通过；核对伪元素的实际top／left／尺寸及变换后中心，不只看CSS里是否写了center。桌面与移动分别核对，手机输入不少于16px，不为对齐缩小字体、裁掉字形或放大登录卡。

<a id="clean-admin-input-surface"></a>

### 一体式输入面：前后缀不能出现灰色拼接块

普通输入、搜索、密码、日期与可输入Select的内部图标区，应与文字区使用连续的一张表面。浅色是统一panel面，深色引用深色panel；外壳统一负责背景、1px边框、10px圆角和焦点强调，内部input、prefix、suffix、清除／显隐按钮的常态背景透明，无第二层边框、内阴影或独立胶囊。不能出现“灰色搜索图标底＋白色输入区＋灰色右端”、双圆角白色小内胆或两端月牙状色块；图标用muted／text-soft，不加独立浅灰方形底座。

接入组件库时检查实际wrapper、inner input、prefix／suffix容器、clear按钮以及::before／::after的background、border和box-shadow，修正当前字段组件的主题映射与规则优先级。不要只把input涂白，留下外壳两端原有灰底；不要靠overflow:hidden裁掉内层或全局input／button重置掩盖问题。搜索为空时不显示占位灰块，有值时清除按钮仍与输入面融合；内侧左右留白统一12px，图标16px、间距6–8，长文本可编辑且不盖住后缀。

**填写内容不改变字段底色。**手动输入、粘贴、浏览器自动填充、密码管理器回填、失焦再聚焦后，浅色可编辑字段始终是连续白面，深色始终是连续深色panel；不得按非空值、:valid、:placeholder-shown或库的filled状态给文字区增加灰蓝色背景。hover、focus、error、readonly也不另铺文字区色块。搜索左右的wrapper、prefix、suffix和清空按钮在这些状态下都必须与文字区连成一面，不能仅默认空值截图正常。

自动填充需单独适配：保留正确autocomplete，不用关闭自动填充、数小时background过渡或定时重置value绕开浏览器。浏览器可能用UA重要规则绘制底色，单写background:transparent不够；在字段内部用不透明panel色的inset填充覆盖该底色，显式同步文字与caret颜色。该填充只负责表面，唯一焦点边界仍由外壳绘制。保留可访问的回填状态，例如字段下固定说明位显示“已自动填充，可直接修改”，不要用对比突兀的蓝底表达。强制颜色模式撤销自定义覆盖并交回系统；未支持的回填选择器保留原生行为，不添加JS填色补丁。

**再次点击不能闪蓝底：瞬态与终态同样验收。**登录账号／密码和页面内输入、搜索在pointerdown、active、focus／focus-visible、失焦再进入、自动填充候选预览／确认／取消及回填后编辑时，文字区与整框都不能先闪蓝／灰蓝再恢复。字段外壳仅允许原边界的颜色变化，背景不补间；内部input的背景、background-image、填色用box-shadow及文字颜色不参与transition／animation，不用transition:all。特别排查库的is-focus／filled／active类、全局input:focus和自动填充阴影重置，避免遮盖层从none插值到不透明，或聚焦那一帧被移除。下方最小实现将同主题的不透明内填充在普通及回填状态持续保留，且不做过渡；prefix／suffix仍透明，不因修复重现两端拼接块。

点击只放置光标，不由业务脚本额外执行select()／setSelectionRange全选来制造整块蓝底。用户主动拖选、双击、键盘选择／全选时，正常文本选区高亮必须保留；不能用透明::selection、user-select:none、隐藏caret或强制blur消掉表面问题。原生密码管理器候选面板与页面输入底色是两回事：保留候选和正确autocomplete，不伪造／隐藏系统候选，不以禁用粘贴、回填或替换密码管理器解决闪色。仅凭录屏不能断定具体规则，修目标项目时需结合实际DOM／样式与浏览器回填检查。

**文字字重也必须稳定。**普通输入、已填写值、聚焦、自动填充、候选确认／取消、密码显隐和失焦再进入均沿用正文输入字重（默认400）与同一字体、字号、行高、字间距；不能因为非空／filled／focus／autofill给文字加粗、套系统粗体或改变字宽。需要强调字段状态时只改外壳边界，不改输入文字。真实产品若业务明确要求粗体，必须由该字段的设计合同单独说明，不能由浏览器或组件库状态隐式触发。

**明确禁止点击后出现内外两圈线框。**搜索／输入／Select／数字框在点击、按下、键盘聚焦和已有值再次点击时，不得出现“外壳一圈圆角线＋内部文字区又一圈圆角线”、嵌套蓝框、双focus ring或延迟消失的内框。整框唯一边界由一个指定外壳绘制，内部input及库wrapper不能同时承担边框。检查:active、:focus、:focus-visible、:focus-within、is-focus／data状态、ring变量、::before／::after；在实际字段作用域清除重复border／outline／焦点box-shadow及伪元素描边，不用裁切、遮挡或强制失焦隐藏。保留同色自动填充遮盖与可辨认的唯一键盘焦点。

有包装层的字段由外壳统一绘制1px border，聚焦仅将这条边变为可辨认的accent-link，厚度、圆角、位置与尺寸不变；内部input无边框／圆角框／outline／焦点shadow，同色自动填充遮盖持续保留。数字步进器只由整体外壳变色，数值区不得再套蓝色圆角框，加减按钮分区线也不得包围数值区。独立input没有包装层时自己承担唯一边界。清除／显隐等独立按钮可保留小范围键盘焦点，但不能覆盖文字区或给整框增加轮廓；不使用全局outline:none影响其他组件。

同一行可在已有布局容器设置如--row-control-height:38px，并将该变量映射到Select／InputNumber／选项框的真实外壳；下方输入示例已读取此变量，不能只修改input而遗漏相邻控件。

下方为无组件库时的最小表面实现；已有可靠库时映射到其结构，保留输入、搜索和清除行为。不额外创建前端工程。

移动登录另执行[聚焦尺寸稳定合同](admin-pages.md#clean-admin-login-focus-stability)：移动布局的16px及44px规则从初始态就生效，focus只变原边界颜色，不改字号、框高或卡片scale；检查库内实际input与password显隐态，不能只改外壳字体。键盘避让与主动缩放保留。

```css
.admin-input { display:flex; align-items:center; gap:8px; min-inline-size:0;
  --input-focus:var(--accent-link); --input-surface:var(--panel); --field-height:var(--row-control-height,38px);
  box-sizing:border-box; min-block-size:var(--field-height); padding:0 12px; border:1px solid var(--line); border-radius:10px;
  background:var(--input-surface); color:var(--text); transition:border-color 160ms ease; }
.admin-input > input { flex:1; min-inline-size:0; inline-size:100%; box-sizing:border-box;
  block-size:calc(var(--field-height) - 2px); min-block-size:0;
  margin:0; padding:0; border:0; border-radius:0; background:transparent;
  box-shadow:inset 0 0 0 100vmax var(--input-surface); transition:none; animation:none;
  color:inherit; caret-color:var(--text); font:400 13px/1.5 var(--sans);
  font-weight:400; font-synthesis:none; font-variation-settings:normal; letter-spacing:normal; }
.admin-input > input::placeholder { color:var(--faint); opacity:1; font:inherit; letter-spacing:inherit; }
.admin-input[data-size="login"] { --field-height:var(--row-control-height,42px); }
.admin-input > :is(.admin-input__prefix,.admin-input__suffix) {
  display:inline-flex; align-items:center; flex:0 0 auto; color:var(--muted);
  background:transparent; border:0; box-shadow:none; }
.admin-input svg { display:block; inline-size:16px; block-size:16px; flex-shrink:0; }
.admin-input .admin-input__action { display:grid; place-items:center; inline-size:24px; block-size:24px;
  padding:0; border:0; border-radius:5px; background:transparent; color:var(--muted); box-shadow:none; }
@media(hover:hover) and (pointer:fine) { .admin-input .admin-input__action:hover:not(:disabled) { background:transparent; color:var(--accent-link); } }
@media(hover:hover) and (pointer:fine) { .admin-input:hover:not(:focus-within):not(:has(input:disabled)) { border-color:var(--text-soft); } }
.admin-input:focus-within { border-color:var(--input-focus); outline:none; box-shadow:none; }
.admin-input > input:is(:hover,:active,:focus,:focus-visible) {
  background:transparent; background-image:none;
  box-shadow:inset 0 0 0 100vmax var(--input-surface); transition:none; animation:none;
  font-weight:400; font-synthesis:none; font-variation-settings:normal; letter-spacing:normal;
}
.admin-input > input:is(:focus,:focus-visible) { border:0; border-radius:0; outline:none; } /* 外壳提供唯一可见焦点，内填充不移除 */
.admin-input > input:is(:autofill, :-webkit-autofill) {
  box-shadow:inset 0 0 0 100vmax var(--input-surface); transition:none; animation:none;
  -webkit-text-fill-color:var(--text); caret-color:var(--text); font-weight:400;
  font-synthesis:none; font-variation-settings:normal; letter-spacing:normal;
} /* 回填与非回填同一不透明填充，无进入／离开补间；panel必须为纯色 */
.admin-input:has(input:disabled) > input:is(:autofill, :-webkit-autofill) {
  box-shadow:inset 0 0 0 100vmax var(--input-surface);
  -webkit-text-fill-color:var(--muted);
}
.admin-input .admin-input__action:focus-visible { outline:2px solid var(--accent-link); outline-offset:1px; }
.admin-input:has(input[aria-invalid="true"]) { --input-focus:var(--red); border-color:var(--red); }
.admin-input:has(input:disabled) { --input-surface:var(--panel-muted); color:var(--muted); cursor:not-allowed; }
.admin-input > input:disabled { color:inherit; opacity:1; cursor:not-allowed; }
@media(max-width:960px) {
  .admin-input,.admin-input[data-size="login"] {
    --field-height:max(44px,var(--row-control-height,44px),calc(max(16px,1rem) * 1.5 + 12px));
    min-block-size:var(--field-height); }
  .admin-input > input { block-size:calc(var(--field-height) - 2px); font-size:max(16px,1rem); }
  .admin-input .admin-input__action { flex:none; inline-size:44px; block-size:var(--field-height); margin-block:-1px; }
}
@media(forced-colors:active) {
  .admin-input { border-color:CanvasText; }
  .admin-input:focus-within { outline:2px solid Highlight; outline-offset:-2px; }
  .admin-input > input,.admin-input > input:is(:hover,:active,:focus,:focus-visible) {
    box-shadow:none; caret-color:auto;
  }
  .admin-input > input:is(:autofill, :-webkit-autofill) {
    box-shadow:none; -webkit-text-fill-color:FieldText; caret-color:auto;
  }
  .admin-input:has(input:disabled) > input:is(:autofill, :-webkit-autofill) {
    box-shadow:none; -webkit-text-fill-color:GrayText;
  }
}
```

disabled可让**整框**使用panel-muted，不能只让两端变灰；同时禁用清除／显隐按钮。readonly仍可聚焦、选择和复制；error保留真实错误说明，不只改红边。loading只替换后缀图标，不另加灰底、不改变高度。上述CSS面向直接子input，组件库嵌套结构必须映射到真实节点，不能假定选择器已命中。单位Select、步进器、明确的prepend／append操作属于有意分区，沿用对应组件合同，不强行移除必要边界。

最小实现中内部input的inset只负责持续遮盖UA填色，不是第二层焦点阴影；与外壳共用同一个input-surface，正常、聚焦、回填／退出回填均不可被库shadow重置清空。已有库使用其对应主题／样式入口，在该字段作用域检查最终优先级，不靠延时追加样式让首帧先露出蓝底。强制颜色模式交回系统绘制，不能为了截图强制抹除用户系统颜色。

验收时在浅色／深色下实际查看空值、有值、长值、hover、输入聚焦、清除按钮聚焦、清空、disabled、readonly、error和loading。登录账号与密码分别验证手动输入、粘贴、浏览器自动填充及回填后编辑；搜索验证空值／有值／聚焦／失焦时两端。分别检查左图标区、文字区、右后缀区及四个圆角的实际绘制；不能仅检查input的computed background，自动填充需看实际绘制与caret。确认全框底色连续、点击首帧、按住、稳定聚焦、键盘Tab及已有值再次点击都只有原有一圈字段边界，内部文字区无第二个圆角框、焦点清楚、无灰蓝文字底／灰色端盖／双圆角／内外套框／裁切，清除后焦点仍在输入，禁用动作不执行，390宽与浏览器缩放不挤出边界。伪状态强制只能验证CSS，不能冒充实际密码管理器回填测试；未运行状态须说明。

再执行“已有值→点空白失焦→再次点击账号→切密码→重复点击／Tab切换”，包括候选列表出现、选择、取消、回填后增删一字、密码显隐；录屏逐帧核对pointerdown起的首帧及随后约300ms，而非只截稳定后的画面。无主动选区时，文字之外的整块字段面在各帧持续保持当前主题底色；正常拖选、全选、caret、输入值与密码管理器仍可用。对比填写前、聚焦、候选打开、回填后和再次点击时的computed font-family／font-size／font-weight／line-height／letter-spacing，字重必须保持400且不能被filled／autofill规则改粗。浏览器可强制伪状态验证CSS覆盖，但真实候选预览与系统密码管理器必须单独实测并记录，不能据此承诺所有浏览器都已验证。

**表单提示词：**

```text
统一38px普通字段和42px登录字段，10px圆角，白面细灰边，标签13、正文13、
帮助12。同一行输入、选项框、数字步进器、下拉及单位框按同一个高度token实现，
可见边框同高、顶底对齐；内层输入与step按钮不能撑高外壳，标签/help不挤偏控件。
前后缀16px并预留空间；focus只改变原有1px边框颜色，不向内加粗、不画ring或内外套框，错误用红边和字段下
说明，disabled只读和loading各有真实区别。双列表单每列min-width:0、gap20，
手机单列；不要用placeholder代替标签或让红色校验文字遮住下一个字段。
按单行字段对齐合同，让框内placeholder、已填值、前后缀与下拉箭头垂直居中、文字左对齐；
占位和填写共用字体/字号/400字重/行高，外高与内高联动。核对输入、清空与各尺寸、缩放，
不能靠只调placeholder偏移或加粗凑齐；Textarea仍从顶部开始，多选按行居中。
普通输入和搜索按一体式输入面合同：外壳统一底色/边框/圆角/单层焦点强调，内部input、
图标前后缀及清除按钮透明，不出现两端灰色块或白色内胆；禁用整框统一变色。
填写、粘贴、自动填充、readonly及重新聚焦不改变文字区底色；按本节覆盖UA
自动填充底色并同步文字/caret，保留autocomplete、可访问回填说明和单层焦点。
再次点击、切换账号/密码及候选预览/取消时也不能先闪蓝再恢复；外壳只过渡边框，
内部填色不补间且不因focus被移除，不用transition:all或延时重置样式。逐帧检查
点击首帧到稳定态；输入字重保持400，不因filled/autofill/focus加粗；正常文本选区高亮、caret、密码管理器和粘贴保留。
```

## Switch、Checkbox、Radio与Segmented

| 控件 | 本风格默认 | 语义与状态 |
|---|---|---|
| Switch | 按最新16号：宽56、thumb29×22、位移21、320ms；设备控制按06号 | 保留项目库可访问实现；指示位置+名称表达值；saving时pending、失败回滚；表单保存型不伪称即时生效 |
| Checkbox | 可见框16，圆角4，选中accent白Check，框与标签gap8 | unchecked／checked／indeterminate／disabled／focus俱全；大命中区wrapper；半选不是另一项真实值 |
| Radio | 圆16，外边line、选中accent外环和中心圆点，标签gap8 | 单组选一，方向键；选中后不直接清空，允许无选择时提供明确选项；Select单选内部不用Radio圈 |
| Segmented | 按最新02号：padding4、外圆角16、字号13，共享浅色底面420ms移动 | 同组短文案，默认值有效；深色前景保持可读，不提前变白；键盘可达；结构和状态见admin-navigation及admin-lumen-motion |
| Toggle／Chip | 28–32高紧凑标签、左右8–10、圆角7，未选浅面／选中浅蓝蓝字 | 多选和单选通过实际语义表达；删除chip有独立按钮名称，不因hover才让触屏用户看到删除 |

<a id="clean-admin-checkbox-click-stability"></a>

### 勾选项点击边界与防闪烁

后台表单／弹窗中的Checkbox、Radio和Switch在点击周围空白、其他字段、按钮或非关联说明文字时，**控件及其短标签不得因这些点击闪选中蓝底、短暂显示标签选区、抖动、重播勾选动画或改变值**。尤其检查快速重复点击与双击：不能像录屏那样让勾选框旁的短标签文字被反复选中／取消选中，制造蓝色块闪烁。必须区分文字选区、:active／焦点涟漪和真实checked变化；仅凭视频不推定具体DOM或事件原因，修改目标项目时检查实际节点与事件。

- 命中范围是控件及其明确关联的label／选项卡；点击可见label切换一次是正常行为，不能将“框外不切换”误写成禁止label操作。普通短选项用inline-flex／fit-content标签和合理命中padding，不把label透明铺满整行／整张弹窗。明确整卡可选的选择卡按其卡片合同保留整卡命中，不能因此取消合法入口。标签里有帮助链接／按钮时独立放在label外，不冒泡切换选项。
- 使用原生input＋关联label或已有可靠库，并由同一个checked状态驱动；不同时在父行onClick、label点击和input change里分别取反，不在pointerdown预切换、blur回滚或用定时器复原。点击无关空白不focus／blur来回切换选项，不重挂载整行、不重置key、不重播入场／勾选动画；正常Tab离开只移除焦点反馈，不改变值。
- 仅短交互标签及其装饰在自身组件作用域设user-select:none（需要时含-webkit-user-select），避免双击／连击误出蓝色文字选区；可复制的字段值、长说明、帮助文字、错误消息、表格和正文仍保持可选择。不能全局user-select:none、透明::selection、每次点击removeAllRanges、阻止整个弹窗pointerdown默认行为或强制blur来掩盖闪烁。input保留原生键盘、触屏、屏幕阅读器与正常焦点。
- 不给整个label／父行套:active蓝色背景、focus-within大光晕、ripple或transition:all；普通选项文字不随checked／focus变粗、变宽或闪透明。选中反馈只在实际勾选变化时作用于小框／拇指和设计明确的选择面。自定义外观使用:focus-visible显示局部键盘焦点，不用:focus让鼠标点击每次闪一圈；保留原生焦点或库的可靠键盘焦点，不全局outline:none。

下例只展示普通短标签的命中与选择范围，无库时可直接映射；已有库将class映射到真实label／caption，不另套一层会重复切换的click处理。

```html
<label class="admin-check" for="show-in-directory">
  <input id="show-in-directory" type="checkbox" name="showInDirectory" />
  <span class="admin-check__caption">在列表中显示此项目</span>
</label>
<p class="admin-check-help">说明文字可正常选择和复制。</p>
```

```css
.admin-check {
  display:inline-flex; align-items:center; gap:8px;
  inline-size:fit-content; max-inline-size:100%; min-block-size:44px;
  margin:0; padding:0 4px; background:transparent; cursor:pointer;
  -webkit-user-select:none; user-select:none;
}
.admin-check > input {
  flex:0 0 16px; inline-size:16px; block-size:16px; margin:0;
  accent-color:var(--accent-link); cursor:inherit;
} /* 保留原生focus-visible，不另加父行涟漪或强制blur */
.admin-check__caption { color:var(--text); font:400 13px/1.5 var(--sans); }
.admin-check:has(input:disabled) { color:var(--muted); cursor:not-allowed; }
.admin-check:has(input:disabled) .admin-check__caption { color:inherit; }
.admin-check-help { -webkit-user-select:text; user-select:text; }
```

验收checked／unchecked／indeterminate／disabled、浅深主题：先勾选，再在label外右侧空白、上下说明、其他输入及弹窗空白处单击／双击／快速连击，逐帧检查pointerdown至稳定约300ms。非命中区域的操作前后checked与业务值不变、change事件为0、标签无选区蓝块、框／文字不闪色／位移；点击控件或关联label各只触发一次预期切换，Space可切换、Tab焦点仍清楚。长说明拖选／复制、独立帮助链接、表单提交仍正常；未操作实际业务页面时注明只验证了示例。

长说明选项使用纵向Radio或选择卡，每项边框面与标题说明成组，间距10–12、padding12，不强塞窄分段控件。选择卡属于同风格扩展，不使用四色统计卡表达选项状态。

## 面板、摘要卡、资源卡与图表

### 业务 Panel

主面panel、line-soft 1px边、圆角16、workspace-card-shadow；header左右20、上下18–20，标题16／600，右侧小计或次动作。body通常20，header/body分隔只在需要独立工具区时出现。嵌套信息用圆角12浅蓝／淡紫子面，不再包一张同样阴影的主卡；最多让业务层级清楚，避免“卡片套卡片套卡片”。

同排同类卡片的操作区按[信息排版合同](#clean-admin-information-layout)对齐；内部说明用间距和必要细线分组，保留资源卡已有蓝／紫子面的业务层级，不为扁平化删除有效内容。

所有并排业务卡，包括进度环／排行／图表与列表，先执行[等高面板空间合同](admin-workbench.md#clean-admin-equal-panel-density)：外框等高，顶部、底部、左右及内部间隔均按实际内容检查；清除重复内距与固定大高度，先收紧较高侧再协调共同高度和内容组合。不能靠居中、撑大gap或推远页脚转移空洞。“最近用户／发布／活动”等列表另按[列表密度合同](admin-workbench.md#clean-admin-equal-list-density)协调真实条数。不能将资源卡底部CTA的弹性留白直接用于概览面板；单列后恢复各自自然高度与必要图表尺寸。

<a id="clean-admin-card-insets"></a>

#### 业务卡内边距与尾部提示条

普通业务卡的标题、正文和末尾信息使用共同内边线。从卡片边框内缘到第一项内容、两侧正文及最后一项的可见外缘，桌面默认留20px；明确的紧凑卡或≤600px的窄屏卡可使用16px。标题分区沿用业务Panel的18–20px顶部规则；已有KPI、图表、全宽表格或媒体的专用布局按各自规范处理。

“近期事件”卡如果已有底部状态条、说明条或操作组，把它放在列表后面的正常文档流中，完整色面、描边和圆角都在内边线以内。分开量两段距离：

- **末条记录底边到提示条顶边**：12–16px，默认14px、窄屏12px。用列表与提示条之间一个gap管理；列表自身如有末尾margin或额外padding，先消除重复间距。
- **提示条外缘到卡片内边框**：左右与正文对齐，底部保留相同的基础内边距，桌面20px、紧凑／窄屏16px。提示条内部可用上下10px／左右12px、圆角8–12px，长文案自然换行增高。测量的是整块色面与边框，不能只看色面中的文字边距。

由卡片内壳或共享内容容器统一负责内边距。列表与提示条可以共用`display:grid; gap:14px`的内容容器；等高卡里使用`align-content:start`，避免网格把内容行拉开。禁止用负margin抵消内边距，或用`position:absolute; bottom:0`、`margin-top:auto`、`space-between`、空占位将说明条压到边框或推离末条。维持卡片等高时先按[列表密度规则](admin-workbench.md#clean-admin-equal-list-density)核对真实内容；不能靠拉大列表和提示条的间距来填满。

验收检查真实border box和卡片内边线，覆盖浅深主题、长提示换行、正常／稀疏／空列表和窄屏。单列或自然高度卡的底距等于基础内边距；等高且确有内容差异时，剩余空间只能留在提示条之后，超过一条正常记录高度则按列表密度规则复查。没有记录时测量空态区与提示条。已有信息条的用途和内容沿用业务定义。

### 独立面板之间保留区块间距

有各自背景、边框或圆角的相邻区块，按独立面板排列，外边界之间必须有清楚的间距；面板内部padding不能代替面板之间的gap。普通页面卡片默认20px，元信息／说明面等同属一组的紧凑区块16px；≤600px分别14px和12px。例如文档顶部“适用范围／接入标识／服务地址”信息面板与下面“API基地址／版本”条是两个面板，使用紧凑16px间距，不把下方条贴在上方圆角或边框上。

同一父布局使用Grid／Flex的gap统一管理，不逐项叠加margin；不使用负margin、绝对定位或translateY消掉间隙，也不要全局给所有带border的元素加margin。一个面板内部的标题／正文／页脚可以共用边界、用细线分隔；有意的按钮组、输入组合不按独立面板处理。

**上下相邻卡片也必须留外部间距。**普通上下两张业务卡沿用20px、≤600px时14px；说明卡／状态面与下方筛选或表格等同组紧凑区块沿用16px、窄屏12px。测量上一张卡背景／圆角／边框的最下缘到下一张卡背景／圆角／边框的最上缘，不能以内部正文间距代替，不能让两张圆角卡相切或重叠。例如“统计卡→凭据说明卡→账号表格”三段，说明卡上下均应有对应间距，不能只设margin-top而漏掉与下方表格的距离。

优先在实际承载这些卡片的父级设置row-gap；嵌套wrapper没有传递gap时修正对应层，普通文档流则由一处相邻区块margin管理，不与已有gap叠加。排查负margin、translateY、绝对定位及卡片自身遗留margin导致的贴合或双倍间距。展开／收起说明、筛选换行、空态、加载完成、响应式换列后都按实际可见卡片重算，隐藏卡片不留空槽。验收同时检查整张卡的边缘和阴影，浅深主题、长内容及手机均不能贴边；此处是卡片外部间距，不能拿来放大卡片内部留白。

```css
.admin-panel-stack { display:grid; min-inline-size:0; gap:20px; }
.admin-panel-stack--compact { gap:16px; }
@media(max-width:600px) {
  .admin-panel-stack { gap:14px; }
  .admin-panel-stack--compact { gap:12px; }
}
```

实际测量相邻面板的border box距离，而非只检查gap声明：排除子项margin、负偏移或transform使可见边框仍接触。检查长内容换行、展开收起、窄屏改列、错误说明增高和主题切换，边框／圆角始终分离，阴影低调、不因间距叠加形成大空洞；内容自然增高不覆盖下一面板。

### 大KPI与普通摘要

- 大KPI：四色115deg精确渐变、192高起、24圆角、padding24 24 18；label15、value38／650、单位12；右圆入口32、图标15。底部hint深色32%透明面、白字12、padding4 9、7圆角、5px白点。
- 装饰：主线框图标约118–135，右下超出画框，白30%透明、转角约−24deg；左下150px环、20px描边、13%白，再一圈7%白；右上星芒24、60%白与小空心点。装饰置于背景层、pointer-events:none、aria-hidden；不能用emoji或实心大图标替代。
- 普通摘要：142高、20圆角、padding20 22、标签12、数字32、单位11；小版装饰85px线框，不加大KPIhint和圆入口。它与大KPI是两个固定variant，不能随机混合；概览中需要跳转的指标采用大KPI，不能以“精简摘要”为由省掉右上入口。
- hover大KPI上移3、普通摘要上移2，阴影按tone，数字保持真实值；按动效规范处理入场占用transform的问题。
- 三指标设置摘要使用紫／珊瑚／青，130高、21px状态值。业务不足四项时减少数量，不创造“好看”的虚构指标；颜色不承担成功失败语义。

<a id="clean-admin-metric-contract"></a>

#### 大KPI的颜色与导航合同

| 顺序／tone | 使用的唯一渐变token | 115deg起点 → 终点 | 同色阴影 |
|---|---|---|---|
| 1／violet | --summary-violet | #923cd1 → #ba68df | rgba(147,60,209,.17) |
| 2／coral | --summary-coral | #db6a58 → #efa28a | rgba(219,106,88,.18) |
| 3／rose | --summary-rose | #d84f81 → #ed8ba5 | rgba(216,79,129,.17) |
| 4／cyan | --summary-cyan | #149dcc → #59c4e3 | rgba(20,157,204,.19) |

CSS定义复用admin-design的token，表中端点用于核对，不能再选“接近的紫／红／青”。不要对整卡使用filter:brightness、opacity、黑色蒙层、multiply混合，或用主题深色变量替代这些渐变；黑色半透明面仅用于局部hint与圆按钮。实测computed background-image，排查旧类名、组件库variant、行内样式与dark规则覆盖；不能只看到变量定义正确就认定最终卡面正确。tone用上述视觉名称，不用success／warning等业务状态推断颜色，也不沿用其他组件里含义不同的旧tone别名。

每张可导航的大KPI都有**始终可见**的右上圆入口，标题与入口在同一header行，不能换成标题左侧的图标方块。圆按钮桌面32×32、1px白28%边、黑15%面；与顶部和右边均隔24px。内部15×15图标是**无箭杆的细右尖括号形chevron**，使用下方基准SVG路径：未旋转时只有构成右尖括号的两条细边，默认旋转−40deg后呈右上折角。不能用完整的ArrowUpRight／带箭杆Right、外链图标、字符↗或加粗箭头替代，不能给基准填充路径额外描边。

四卡共用同一基准图标，不按业务更换右上入口形状；按业务变化的是右下背景图标。基准viewBox为0 0 1024 1024，fill=currentColor、stroke=none，不把1024坐标路径塞进24的viewBox，也不加stroke-width来模拟粗细。仅入口hover／focus-visible时旋回0deg，终态是细右尖括号，面变白24%；离开或失焦反向恢复。圆入口旋转200ms ease，卡片hover上移3px／180ms ease，二者独立，不移动数字与hint。≤600时圆入口40×40，内部图标仍为15×15，header内margin-block:-6px，移动触区扩至44×44，保持圆面原尺寸。

这是**导航链接**：接入目标页面的真实href或路由Link，保留键盘Enter、可访问名称与当前产品的导航机制；原项目使用视图切换时接同等动作。点击直接进入该指标对应的列表／详情，不弹提示、不打开菜单、不仅播放动画。各卡可以指向同页不同筛选；目标从业务对象与现有路由确定，不能照抄参考品牌或假造href="#"。只有箭头负责跳转，不把整卡包进链接或给外层添加与内部交互冲突的click。没有目标的纯统计采用明确的普通摘要variant，不生成看似可点却无行为的箭头。

每张卡的背景画元素是固定组成，不是可有可无的示意装饰。背景层由右下线框大图标、左下双层越界环、星芒、小空心点组成；前景层由标题、圆入口、数字单位和hint组成。右下图标按各卡业务分别选用同一图标体系，不把四卡全换成同一个大环或同一个图标；没有精确图标时用同含义线框图标适配，不能用品牌图片或emoji代替。

| tone | 右下线框图标（CSS px） | 星芒 | 其他固定装饰 |
|---|---|---|---|
| violet | 118×118、right−8、bottom4、旋转−24deg | right83、top27、24px、白60% | 左下环150、left−65、bottom−100、20px白13%边及20px白7%外环；小点right44、top65、10×10、3px白18%边 |
| coral | 135×135、right−15、bottom−5、旋转16deg | 同violet | 同violet，图标轮廓随业务变化 |
| rose | 135×135、right−11、bottom−9、旋转−20deg | 同位置、色#ffdf91 | 同violet |
| cyan | 同violet | right100、top34，其余同violet | 同violet |

图标为白30%透明线条，无实心底座；越界部分只在背景层裁切，避免装饰压住圆入口或hint。窄屏按片段缩小装饰与移动星芒、小点，仍保留这四种元素。下方图标是一个可替换的线框示例，其他tone的图标语义仍需按业务分别配置。

下面是目标项目的单卡结构示例，href、标题、数值、hint和右下线框图标按真实业务替换；其余卡切换tone、图标与数据。读取基础token后使用，不另建演示工程。

```html
<article class="admin-kpi" data-tone="violet">
  <div class="admin-kpi__art" aria-hidden="true">
    <i class="admin-kpi__ring"></i><span class="admin-kpi__star">✦</span><i class="admin-kpi__dot"></i>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
      <path d="M4 5h16v12H4zM9 21h6m-3-4v4" />
    </svg>
  </div>
  <header class="admin-kpi__header">
    <span>任务总量</span>
    <a class="admin-kpi__open" href="/tasks" aria-label="查看任务明细">
      <svg viewBox="0 0 1024 1024" fill="currentColor" stroke="none" aria-hidden="true" focusable="false">
        <path d="M340.864 149.312a30.59 30.59 0 0 0 0 42.752L652.736 512 340.864 831.872a30.59 30.59 0 0 0 0 42.752 29.12 29.12 0 0 0 41.728 0L714.24 534.336a32 32 0 0 0 0-44.672L382.592 149.376a29.12 29.12 0 0 0-41.728 0z" />
      </svg>
    </a>
  </header>
  <div class="admin-kpi__value"><strong>360</strong><small>项</small></div>
  <footer class="admin-kpi__hint"><i aria-hidden="true"></i><span>108项待处理</span></footer>
</article>
```

```css
.admin-kpi { --kpi-surface:var(--summary-violet); --kpi-shadow:rgba(147,60,209,.17);
  position:relative; isolation:isolate; min-inline-size:0; min-block-size:192px;
  padding:24px 24px 18px; border:0; border-radius:24px; overflow:hidden;
  color:#fff; background:var(--kpi-surface);
  box-shadow:0 4px 12px var(--kpi-shadow),inset 0 1px 0 rgb(255 255 255 / .25);
  transition:transform 180ms ease,box-shadow 180ms ease; }
.admin-kpi[data-tone="coral"] { --kpi-surface:var(--summary-coral); --kpi-shadow:rgba(219,106,88,.18); }
.admin-kpi[data-tone="rose"] { --kpi-surface:var(--summary-rose); --kpi-shadow:rgba(216,79,129,.17); }
.admin-kpi[data-tone="cyan"] { --kpi-surface:var(--summary-cyan); --kpi-shadow:rgba(20,157,204,.19); }
@media(hover:hover) and (pointer:fine) {
  .admin-kpi:hover { transform:translateY(-3px); box-shadow:0 10px 24px var(--kpi-shadow); }
  .admin-kpi__open:hover { background:rgb(255 255 255 / .24); }
  .admin-kpi__open:hover svg { transform:rotate(0deg); }
}
@media(width > 960px) {
  .admin-kpi:focus-within { transform:translateY(-3px); box-shadow:0 10px 24px var(--kpi-shadow); }
}
.admin-kpi__header,.admin-kpi__value,.admin-kpi__hint { position:relative; z-index:1; }
.admin-kpi__header { display:flex; align-items:center; justify-content:space-between; gap:6px; font:500 15px var(--sans); }
.admin-kpi__open { display:grid; place-items:center; flex:0 0 32px; inline-size:32px; block-size:32px;
  padding:0; border:1px solid rgb(255 255 255 / .28); border-radius:50%;
  background:rgb(0 0 0 / .15); color:#fff; text-decoration:none; }
.admin-kpi__open svg { display:block; inline-size:15px; block-size:15px;
  fill:currentColor; stroke:none; transform-origin:50% 50%;
  transform:rotate(-40deg); transition:transform 200ms ease; }
.admin-kpi__open svg path { fill:currentColor; stroke:none; }
.admin-kpi__open:focus-visible { background:rgb(255 255 255 / .24); }
.admin-kpi__open:focus-visible svg { transform:rotate(0deg); }
.admin-kpi__open:focus-visible { outline:2px solid #fff; outline-offset:3px; }
.admin-kpi__value { display:flex; align-items:baseline; gap:4px; min-block-size:75px; padding-block-start:31px; }
.admin-kpi__value strong { margin:0; font:650 38px/1.2 var(--sans); font-variant-numeric:tabular-nums; letter-spacing:-.03em; }
.admin-kpi__value small { font-size:12px; color:rgb(255 255 255 / .95); }
.admin-kpi__hint { display:flex; align-items:center; gap:5px; inline-size:fit-content; max-inline-size:100%;
  margin-block-start:10px; padding:4px 9px; border:1px solid rgb(255 255 255 / .19);
  border-radius:7px; background:rgb(0 0 0 / .32); font:400 12px/1.5 var(--sans); }
.admin-kpi__hint i { flex:0 0 5px; block-size:5px; border-radius:50%; background:#fff; }
.admin-kpi__art { position:absolute; inset:0; z-index:0; overflow:hidden; pointer-events:none; }
.admin-kpi__art > svg { position:absolute; right:-8px; bottom:4px; inline-size:118px; block-size:118px;
  transform:rotate(-24deg); color:rgb(255 255 255 / .3); }
.admin-kpi[data-tone="coral"] .admin-kpi__art > svg { inline-size:135px; block-size:135px;
  right:-15px; bottom:-5px; transform:rotate(16deg); }
.admin-kpi[data-tone="rose"] .admin-kpi__art > svg { inline-size:135px; block-size:135px;
  right:-11px; bottom:-9px; transform:rotate(-20deg); }
.admin-kpi__ring { position:absolute; left:-65px; bottom:-100px; inline-size:150px; block-size:150px;
  border:20px solid rgb(255 255 255 / .13); border-radius:50%; box-shadow:0 0 0 20px rgb(255 255 255 / .07); }
.admin-kpi__star { position:absolute; right:83px; top:27px; color:rgb(255 255 255 / .6); font:24px/1 var(--sans); }
.admin-kpi[data-tone="rose"] .admin-kpi__star { color:#ffdf91; }
.admin-kpi[data-tone="cyan"] .admin-kpi__star { right:100px; top:34px; }
.admin-kpi__dot { position:absolute; right:44px; top:65px; inline-size:10px; block-size:10px;
  border:3px solid rgb(255 255 255 / .18); border-radius:50%; }
@media(max-width:1280px) {
  .admin-kpi { min-block-size:185px; padding:20px 18px 16px; border-radius:20px; }
  .admin-kpi__header { font-size:13px; } .admin-kpi__value strong { font-size:34px; }
  .admin-kpi[data-tone] .admin-kpi__art > svg { inline-size:90px; block-size:90px; bottom:12px; opacity:.75; }
}
@media(max-width:960px) {
  .admin-kpi { min-block-size:190px; }
  .admin-kpi__header { font-size:15px; } .admin-kpi__value strong { font-size:38px; }
  .admin-kpi[data-tone] .admin-kpi__art > svg { inline-size:120px; block-size:120px; }
}
@media(max-width:600px) {
  .admin-kpi { min-block-size:164px; padding:16px 14px 12px; border-radius:18px; }
  .admin-kpi__header { font-size:12px; }
  .admin-kpi__open { flex-basis:40px; inline-size:40px; block-size:40px; margin-block:-6px; }
  .admin-kpi__value { min-block-size:57px; padding-block-start:22px; }
  .admin-kpi__value strong { font-size:30px; }
  .admin-kpi__hint { margin-block-start:8px; padding:4px 6px; }
  .admin-kpi[data-tone] .admin-kpi__art > svg { inline-size:82px; block-size:82px; right:-18px; bottom:10px; }
  .admin-kpi[data-tone] .admin-kpi__star { right:30px; top:45px; font-size:17px; }
  .admin-kpi[data-tone="cyan"] .admin-kpi__star { right:35px; }
  .admin-kpi__dot { right:15px; top:26px; }
}
@media(max-width:960px) {
  /* 数值区与标题原来同层，后绘制的数值区会截走入口下缘点击。 */
  .admin-kpi__header { z-index:2; }
  .admin-kpi__open { position:relative; box-sizing:border-box; }
  .admin-kpi__open::after { content:""; position:absolute; inset:50% auto auto 50%;
    inline-size:44px; block-size:44px; transform:translate(-50%,-50%); }
}
@media(prefers-reduced-motion:reduce) {
  .admin-kpi,.admin-kpi__open svg { transition:none; }
  .admin-kpi:is(:hover,:focus-within) { transform:none; }
}
```

overflow仅裁切有意越界的装饰，不用于掩盖文本；长标题允许换行，数值、单位和hint自然增高。不得让全局header/footer/article样式改掉这些命名类的最终结果。

**指标卡纠偏提示词：**

```text
当前概览卡颜色过深且缺少跳转入口。按admin-components的大KPI合同和参考图
修正共享组件：四卡依次使用115deg的summary-violet/coral/rose/cyan精确渐变，
检查最终computed background和祖先filter/opacity，去掉整卡变暗覆盖。
保留24圆角、192起高、38数值；每卡均有不同业务的右下半透明线框图标、左下
双层环、星芒、小空心点与左下hint，按tone配置位置，不只画统一大圆环。
背景aria-hidden且不接收点击，前景内容不被盖住，不改成普通142摘要。
每张卡右上始终显示32px圆形链接，内部15px的无箭杆细chevron用本节基准SVG，
不是完整↗、ArrowUpRight或加粗箭头。默认-40deg，hover/focus-visible时200ms
转到0deg成为细右尖括号并亮面；离开复原，卡片独立180ms上移3px。点击直接跳到
该指标的真实页面或带对应筛选的列表，保留键盘操作；不要换成三点菜单、
左侧图标块、蓝底铺满按钮或仅Toast。记录每张卡的目标路由并实际点击验证。
```

### ResourceCard

18圆角、padding22、白面细边。内部按 [目录页面](admin-pages.md) 的固定顺序；顶部短色条3×44，不延伸到整卡外缘；图标底座40／12圆角、主题色7%混panel与15%边，状态贴图标右、更多靠最右。ID11、标题18、说明12／1.7。能力面蓝、数量面紫、内圆角12；页脚有细线、34次按钮与11状态。整卡hover上移3，但只有实际入口负责导航，不能把菜单点击冒泡成整卡跳转。

### Badge／Avatar／Count

- StatusBadge：min-height24、padding3 8、gap5、11字，color按success／warning／danger／info／neutral；边为tone24%混透明，面为tone7%混panel，图标12；文本不换行，长状态考虑完整可访问名与更合适区域，不能把整行撑高。
- Count：数字tabular-nums，浅蓝小底、圆角4、padding1 5，导航选中时白字20%白底；未知数量不显示0。
- Avatar：侧栏30、顶栏26、列表32、身份hero66–72四档；小头像圆角8–10，大头像圆形。图片object-fit:cover且预留尺寸，缺图用姓名首字；不使用第三方真实头像作素材。

### 图表／进度

工作台里的两排图表、比例环、图标快捷卡和最近活动，按 [完整工作台规范](admin-workbench.md) 实现；本节只提供共享组件基线，不将下面几句概述当成全部图表要求。

图表背景透明；主要系列蓝，辅助青／薄荷／橙／紫等与真实legend一致；网格line-soft、虚线约5，轴文字10–12；标题14，图例10–12，小点8，坐标保持同口径。避免图表自带大toolbar、厚阴影、深灰默认绘图区与全蓝坐标轴。长标签可合理截断并提供完整值，不把所有类别缩成不可识别前缀。

环形图与进度环分开：生命周期环显示真实分项分布，中心29–30数值与12说明；细进度环r51、线6、圆端，value/total为真实比例。线性进度高5、圆角999、浅蓝轨道、accent填充。零总量用“暂无数据”，不能用100%让卡片显得完成。

<a id="clean-admin-data-table"></a>

## 表格、工具栏与分页

| 元素 | 视觉要求 | 交互要求 |
|---|---|---|
| 工具栏 | panel面，padding12 20，gap10；搜索／筛选同38高，右轻操作 | 查询和重置保留焦点，加载不清旧值；条件多时换行或展开 |
| 表头／行 | header44、单行56、双信息64；cell水平12；底线line-soft，无粗竖线 | 排序符号、选择框、动作可键盘；不能为视觉顺序破坏DOM顺序 |
| 单元格 | 名称13、说明12灰、ID11–12等宽，数字右对齐，单位同列规则 | 长值可读或展开，复制真实完整内容，不能只复制截断文本 |
| hover／选中 | hover蓝3%混panel，selected蓝6%；选中保留checkbox | 行hover不代表可点击整行；状态按钮不冒泡触发详情 |
| 状态／行操作 | badge与IconButton使用固定档位，actions列96–144 | 操作少时展示文字，多时More；危险动作确认，禁用有说明 |
| 分页 | 上细线，padding16–20，左计数右页码；数字32px命中起点 | active浅蓝蓝字或项目统一蓝面；禁用prev/next清楚；手机换行不能挤掉总量 |
| 选择操作栏 | 深色紧凑底、白字11–12、圆角12、动作34；浮动在内容区下方 | 仅选中显示，留安全间距；取消选择可键盘；进出按动效规范 |

**表格提示词：**

```text
请逐项实现表格头、每列密度、编号复制、数值对齐、状态、选择框、行hover、
选中面、更多菜单、空结果、失败重试与分页。使用本文件固定行高与字体，
让业务主字段容易扫读；不要通过大行距和超大圆角制造空旷感。表格横向
表格的横向滚动局限于table容器；竖向默认随页面增高，明确需要固定高度时才启用表内竖滚。按[滚动条与容器规范](admin-design.md#clean-admin-scrollbars)统一细度、主题和边界，滚动体留在圆角面板内；批量操作栏不遮挡最后一条记录或分页。
```

## Dialog、Drawer、Dropdown、Tooltip与反馈

移动端先按[浮层用途与退出顺序](admin-mobile.md#clean-admin-mobile-overlays)确定尺寸、滚动和返回目标。下表为桌面基线，详情抽屉与导航抽屉分别布局。涉及边缘裁切、长内容、固定栏遮挡或滚动后定位失效时，读取[026 浮层边界配方](recipes/overlay-boundaries.md)，在共享组件修根因；普通浮层与模态层使用各自可用区域，保留本后台已有Tooltip／图表提示的专用间距与主题。按已有授权实施，不将审查表变成日常小修的重复审批。

| 组件 | 几何／材质 | 内容与状态 |
|---|---|---|
| 普通表单Dialog | 默认520宽、最大calc(100vw−32px)、16圆角、panel面；头20 24、体20 24、脚16 24 | 标题18、说明13，关闭32；字段38；页脚取消在左、主操作在右、gap8；长内容体滚动，头脚不被裁掉 |
| 危险确认 | 默认440宽、20圆角；小图标底座36、标题16、正文13 | 删除必须按下方合同先确认对象／数量／后果，再通过真实二级身份认证；取消次按钮+red主动作，不能点一次直接删除；点遮罩不可执行确认，不承诺不存在的恢复能力 |
| 详情Drawer | 默认520、最大100vw、左侧圆角16；body浅底padding20、子面14圆角 | header标题20，独立关闭；内容分组小蓝条，ID／状态／事实项有层级；手机全宽可用 |
| Dropdown Menu | panel面、细边、10圆角、padding6、item32高、左右10、图标16／文字12–13 | hover浅蓝，危险red，disabled muted；键盘上下／Esc，触发器保持名字；主题／账户入口菜单优先按[顶部栏紧凑菜单](admin-topbar.md)的4px外壳padding、8px行padding及max-content收宽，不继承入口宽度；大段输入不放菜单 |
| Tooltip | panel混2%蓝、20%蓝边、圆角8、padding6 10、12字、max360宽 | 使用下方自定义气泡合同，禁止title触发浏览器默认提示；show180／hide100／offset8，hover及focus；无交互简短解释，箭头同色；触屏入口不能依赖hover |
| Popover | 12圆角、padding16、标题14、正文13、细边轻阴影 | 有交互则能移入与聚焦；依据职责关闭，不从timer误关内部焦点 |
| Toast | 自适应宽、max360、圆角10、padding12 16、图标16与13文字、轻阴影 | 成功短时反馈，失败持久行内为主，不堆重复通知；文案变长可换行；不固定显示截图里的偶然Toast |
| Inline Alert | 浅语义色面、细边、10–12圆角、padding12 16，图标20 | 标题13／600、说明12–13、有效重试；局部出错只影响对应区域 |
| Empty State | 正文区域居中，图标32–48、标题16、说明13、距操作16 | 真空、无结果、无权限与失败分别描述；没有恢复能力不画假按钮；不替换整套后台壳层 |
| Skeleton | 与最终卡／表格同列数、同外框、低对比块 | 未到数据不显示全0；默认静态、无shimmer，刷新失败可保留旧数据 |

弹层、Switch、Select、Checkbox等优先使用目标项目已有库的语义和焦点实现，再统一视觉。上表宽度／密度是本风格默认约定，不是要求重写库或新增依赖。库portal也读取主题，浮层方向箭头颜色一致；Dialog和Drawer只有一个层负责进出动画，遮罩不要变成夸张深黑或多重毛玻璃。

<a id="clean-admin-delete-step-up"></a>

### 删除：确认弹窗与二级身份认证必须同时具备

**后台中的真实删除统一视为高风险操作：展示删除确认弹窗 → 二级身份认证 → 服务端核验并执行 → 展示真实结果。**单条、批量、详情、行内菜单、快捷键及其他删除入口共用此流程；软删除也不默认豁免。移除筛选Chip、清空未提交输入等没有删除持久业务对象的界面动作不套此流程，避免误伤普通编辑。

1. **确认对象与影响。**弹窗明确对象名称／可辨识标识、准确数量、关联影响及实际可恢复性；批量删除说明选中记录还是筛选范围，不把当前页数量当作全部数量。默认440px、最大calc(100vw − 32px)、20px圆角，沿用panel／red／轻阴影与字段38px档；头体左右24px、区块gap16px、页脚gap8px，长名单正文局部滚动，标题和动作可达。左侧“取消”，右侧“继续验证”，不能把尚未认证的动作写成已执行删除。取消为初始焦点；不使用window.confirm、浏览器默认弹框或整页大红警告。
2. **二级认证是敏感操作再认证。**确认后在同一Dialog中进入“验证身份”步骤，保留删除对象摘要，聚焦认证入口；不层叠两个模态框。复用项目已有的当前密码复验、已绑定MFA／Passkey或身份提供方step-up流程；已有MFA要求不得降级为仅密码，SSO账号不凭空要求不存在的本地密码。按实际策略显示方法与字段，不能用再次点击确认、输入DELETE／对象名、普通勾选、滑动拼图、人机验证或登录态布尔值替代身份认证；密码复验本身也不称为双因素认证。验证成功后才可提交删除，可用明确的“验证并删除N项”动作发起同次流程；不得在输入完整或普通回车时跳过确认自动删除。
3. **服务端强制校验。**沿用真实再认证接口，凭证须短时有效、一次使用，并绑定当前用户／会话、删除动作及准确对象集合；最终删除接口重新校验权限、对象范围、凭证有效性并防止重放，不能只在前端拦截。改变对象／批量范围、会话变化或凭证过期即重新确认认证，不能复用为全站“已验证”开关。使用项目既有认证／CSRF防护与服务端限流；凭据与凭证不写日志、截图、示例、URL或localStorage，不为此样式新建认证供应商。
4. **取消、异常与执行状态。**取消／Esc／关闭在提交前结束流程，不发删除请求；清除临时认证输入和授权上下文，旧认证响应晚到不能继续删除。认证失败／过期／次数受限就地说明并提供合法重试，不能走失败兜底放行。验证／删除中锁定重复提交，按钮宽度和布局稳定；删除已发出后关闭界面不代表服务端撤销，不能承诺取消已生效。网络结果未知先查真实状态再决定重试，服务端保证同一操作不重复执行。批量部分成功逐项报告成功／失败并更新真实剩余选择；仅服务端成功才移除记录、更新计数与显示成功，无真实恢复能力不提供“撤销”。
5. **可访问与接入边界。**沿用已有可靠Dialog；无现成组件时使用原生dialog.showModal()，提供可访问标题、明确字段label和读屏可感知的错误／忙碌状态。原生模态的焦点约束与返回不重复接管；删除后触发节点已消失时，把焦点送到下一条合理记录或列表标题。回到确认步骤不挪动取消按钮位置；浅深主题、390px、键盘和触屏可用。缺少真实认证／删除服务时明确标注尚未接入并阻止实际删除，不能用假成功动画宣称保护已完成。

验收单条与批量成功、取消、身份验证错误／过期／限流、对象集合变化、无删除权限、重复点击、旧响应晚到、网络结果未知及批量部分失败；接口层另验证直接调用、缺失／伪造／过期／重放凭证、替换对象ID均不能绕过。**前端弹窗通过不等于服务端删除保护通过**，分别记录视觉、交互和真实接口验证结果。删除动画仅在服务端已确认成功后播放，不替代确认或认证。

<a id="clean-admin-custom-tooltips"></a>

### 悬停气泡统一设计，不使用浏览器默认title提示

**字段定位必查：**执行[气泡锚点与错位检查](admin-precision.md#admin-tooltip-anchor)，以当前记录／字段的实际文字或图标内容框为reference，普通字段默认上方居中；不绑定整列、整行或表头。日期＋时间两行作为一个紧凑锚点。最终placement与箭头同步，临边shift后仍回指内容；滚动、换行、缩放与侧栏变化后重定位或关闭。实际核对相邻列、不同记录及快速切换，不能只检查文案正确或气泡在视口内。

日期时间、截断名称／ID、版本、侧栏折叠项、图标按钮及帮助说明等后台自有提示，统一使用共享Tooltip组件；不能把完整内容只写入HTML的title／框架:title绑定，留给浏览器绘制灰色系统提示。沿用已有组件库可靠的Tooltip并映射本节主题，不要求从零重写；原生Popover可以承载自定义气泡，但必须自行落实外观与交互，不能保留UA默认外框。图表数值提示继续按[图表专节](admin-workbench.md#clean-admin-chart-tooltips)处理，不混用其6px数据锚点规则与本节普通标签offset8。

**外观合同：**浅色气泡采用panel混2%accent的近白面、accent20%混line-soft的1px细边；深色读取相同语义token得到协调的深面。正文text、12px／1.5、padding6px 10px、8px圆角，宽度按内容自然收紧，最大min(360px,视口−24px)，无固定最小宽或大面积空白。短日期时间保持一行，长文件名／解释可断行，不强制截成第二个省略文本。轻阴影沿用浮层token，无重灰渐变、系统黑框、厚阴影或毛玻璃。箭头12×7px，与气泡同色、根部无穿线／白缝，四向外轮廓连续；复用图表专节已验证的无接缝做法并映射气泡的背景／边框token，不能固定白色遮盖深色箭头。

**迁移title时保留语义：**检查实际触发节点、嵌套子节点、父级继承title，以及表格overflow-tooltip、日期格式化组件、图标组件自动透传的title。移除当前自定义提示重复的原生title来源，必要时在局部阻断继承；不要在应用挂载后全局遍历删除所有title。SVG的title可能承担可访问名称，先以正确aria-label／aria-labelledby等保留名称，再处理重复的浏览器提示；页面文档title、表单label、img alt和其他无关原生行为不删除。日期弹出完整时间，沿用产品既有时区和格式，不把演示日期硬编码；复制仍用完整原值。

**交互与可访问性：**

- **触发范围与定位分别检查：**按[字段气泡热区合同](admin-precision.md#admin-tooltip-anchor)，鼠标仅在实际文字／数值的紧凑包装框或明确图标入口停留时启动提示；整格、整行、父级hover及右对齐数值左侧空白不能触发。检查表格库真实事件wrapper，不只缩小定位span。离开内容热区立即取消待打开任务，实际停留空白超过显示延时仍不得新弹；保留合法键盘聚焦、触摸入口及已打开后的气泡阅读路径。
- 普通帮助提示初次停留180ms打开，实际截断文本的完整值提示按[029配方](recipes/text-overflow.md)使用300–500ms及组内热启动；最后离开触发器与气泡的联合区域100ms后关闭，仅采用库的一套延时。移入气泡正文继续可读，不能pointer-events:none导致一进入就消失；仍无按钮、链接或输入，有交互则按Popover处理。详细意图判断另按[悬停配方](recipes/hover-intent.md)，不叠两组timer。
- 键盘聚焦有意义的触发器可立即显示，不移走焦点；气泡role=tooltip、有唯一ID，额外说明通过aria-describedby关联。图标按钮始终有独立可访问名称，气泡若只重复该名称不再重复描述；不设aria-live、不对纯提示添加aria-haspopup或假展开状态，不覆盖已有描述。静态日期／文本不一律加Tab停靠点：完整值已可见时不必重复提示，截断或补充信息有需要才提供合适焦点／查看入口。
- Escape可在不移动鼠标／焦点时关闭并取消待打开任务；同一停留或聚焦周期内抑制自动重开，离开后重新进入才恢复。无自动几秒消失；指针或焦点仍在有效阅读区域时保持，离开、内容失效、路由卸载后清理。触摸提供可见完整文本、详情或有名称的信息按钮，不吞掉链接／按钮首次点击来展示提示，不依赖长按作为唯一入口。
- 优先上方或按组件职责放置，与实际触发器相邻且不遮挡触发器／焦点；边缘翻转后箭头同步回指，滚动／resize更新或关闭，不留悬空旧气泡。沿用已有portal与定位库，不被表格overflow裁切，也不滚动页面来迁就气泡。单一提示作用域最多显示一个气泡；自定义层与原生title不得同时出现。

若独立使用interestfor／popover=hint等平台能力，实施前按目标浏览器做功能检测与必要回退；已有库无需改为该API。缺少hint支持时不能把永不轻关闭的manual当完整回退，缺少anchor定位时由可靠定位回退保持贴近触发器，不能放到屏幕中央。不要为替换title新增依赖或用纯CSS伪元素代替完整语义和关闭逻辑。

验收鼠标移入后完全静止、快速掠过、显示后再停留至少3秒（检查无原生title叠层）、跨入气泡、离开、Escape原地关闭及重新进入；再查键盘聚焦、触屏等价入口、长文本、浅深主题、表格滚动和边缘翻转。检查目标及祖先／子节点是否仍透传title，确认只有一份设计后的气泡。实际业务项目未操作验证时标明未验证，不以静态截图证明悬停时序。

## 按业务启用的编辑、敏感字段与恢复反馈

仅当目标产品已包含或用户要求相应能力时使用下表，不据此自动创建业务页或增加审批步骤。

| 模式 | 适用边界与实现要求 |
|---|---|
| 敏感字段（Secret Field） | 密钥／令牌默认遮蔽；显示、隐藏、复制分别有明确名称和权限，显示后保持单一输入面、等宽字符与稳定占位。没有权限不把完整值先送到前端再遮住；已遮蔽响应不假装能还原，不能复制一串占位符并宣称成功。可查看何种前后缀按产品策略，不统一硬编码 |
| 行内编辑（Inline Edit） | 适合名称／备注等简短值；提供可发现且键盘可用的编辑入口，编辑时使用现有字段焦点规则。保存／取消语义明确，组合输入期间Enter不误提交，取消恢复原值，保存失败保留草稿和错误；复杂字段继续用正式表单，失焦不悄悄丢失内容 |
| 撤销反馈（Undo Toast） | 仅对后端确实支持恢复的归档／移除等动作提供撤销；撤销接真实逆操作、显示执行状态与失败原因，键盘与触摸可执行。不把不可逆删除改成先删后假撤销；时限按业务并让用户能读到和完成操作，重要结果不能只靠短暂Toast |
| 差异查看（Diff View） | 配置发布／版本比较／内容审核确有需要时显示前后差异，增删除颜色外保留标记／文字；接受／拒绝或保存接真实数据。若含凭据继续遵守遮蔽和权限，不能为了比较回显秘密 |
| AI输出与工具状态 | 只有包含AI业务时才添加流式输出、引用、工具状态或审批卡；状态来自真实执行，来源可追溯。不显示虚构推理或工具进度，不把通用后台操作都加审批。需要审批时按既有产品权限与明确业务规则展示影响范围和确认／取消 |

## 逐组件验收与反例

逐个打开该页面用到的组件，依次核对默认、hover、press、键盘focus、disabled；异步组件再看loading、success、error。状态之间bounding box尺寸保持稳定；必需的文本换行属于自然增高，不能为了截图一致裁掉错误。

以下情况属于样式偏离，需在目标项目修正：主按钮没有渐变／高光；所有圆角都变24；表单全部48–56高；导航选中只有一条蓝线而没有蓝色渐变面；图标变成emoji／实心杂色图；普通摘要错误采用大KPI结构；所有字段无标签；文字与图标基线不齐；select展开为另一套深色主题；loading改变按钮宽度；箭头按钮只变背景却不铺底；不同页相同状态色和字号不一致。

长表单、长名称、空数据与窄屏要处理真实内容压力；从同一组件与token调整，不能为通过一张静态图而硬编码文本、绝对定位所有字段或禁用浏览器缩放。
