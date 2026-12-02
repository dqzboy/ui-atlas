# 表单

静态图用于查看构图与可见状态，连续运动和短暂状态需在实际项目验证。按当前项目需求实现目标组件的交互与动效。

## 目录

- [浮动标签](#floating-label)
- [验证码输入框](#otp-input)
- [拖拽上传](#dropzone)
- [日期选择器](#date-picker)
- [滑块](#slider)
- [自动补全](#autocomplete)
- [级联选择](#cascader)
- [标签输入](#tag-input)
- [密码强度](#password-strength)
- [下拉选择](#select)
- [校验报错](#validation)
- [帮助文字](#helper-text)
- [必填星号](#required)
- [输入框和提交按钮](#input-submit)

<a id="floating-label"></a>
## 浮动标签 / Floating Label

- 标识：`forms/floating-label`；类型：组件／效果。
- 效果要点：聚焦后标签缩小并移到输入框上方，输入后仍保留；对比会消失的 Placeholder，强调字段名称应持续可辨。
- 指令例句：输入框使用浮动标签，填写后仍能看到字段名称。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　标签与真实输入关联，focused、已有值、自动填充均保持上浮；预留标签槽，placeholder只放可选示例并避开标签。
- **验收**　空值聚焦／失焦、填写、回填和报错不重字、不闪底，保存后名称仍可读。

<!-- ui-atlas:details forms/floating-label -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/forms/floating-label-hd-01.webp) · [02 · 1440×1610](../assets/details/forms/floating-label-hd-02.webp)。
- 多图用途：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![浮动标签：原尺寸独立参考](../assets/details/forms/floating-label-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="otp-input"></a>
## 验证码输入框 / OTP Input

- 标识：`forms/otp-input`；类型：组件／效果。
- 效果要点：示例六个格子；输入后自动前进，删除可回退，支持整串粘贴和设备可用的短信自动填充。
- 指令例句：验证码支持自动跳格、退格、整串粘贴和短信自动填充。
- 媒体取舍：保留静态效果图与实现说明；连续路径、触发顺序、节奏和短暂状态需在项目中实际验证。

- **实现步骤**　优先单个有名称的原生输入负责值、粘贴和one-time-code提示，视觉分格映射光标与当前值；只依挑战要求限制字符和长度。
- **验收**　整串粘贴、退格、短信自动填充、错误后重输和无障碍朗读不丢焦点。

<!-- ui-atlas:details forms/otp-input -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/forms/otp-input-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![验证码输入框：原尺寸独立参考](../assets/details/forms/otp-input-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="dropzone"></a>
## 拖拽上传 / Dropzone

- 标识：`forms/dropzone`；类型：组件／效果。
- 效果要点：虚线区域接收拖入文件；每个文件显示上传进度并可删除；上传前清楚写明类型和大小限制。
- 指令例句：拖拽上传区提前显示允许格式与大小，每个文件显示进度并可移除。
- 媒体取舍：区域、限制、进度、成功与失败状态均可由图片配合文字表达。

- **实现步骤**　复用同一文件选择器接收点击、键盘和拖入；先说明类型／体积，逐文件显示真实进度、成功、错误、移除或取消，服务端仍校验。
- **验收**　混合合法／非法文件、重复上传、取消、失败重试不会清空有效文件。

<!-- ui-atlas:details forms/dropzone -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/forms/dropzone-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![拖拽上传：原尺寸独立参考](../assets/details/forms/dropzone-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="date-picker"></a>
## 日期选择器 / Date Picker / Date Range

- 标识：`forms/date-picker`；类型：组件／效果。
- 效果要点：日历适合近期预约；日期范围选中起止日并连接中间日期；生日等远期年份宜直接输入年月日。
- 指令例句：预订用范围日历选入住离店，生日提供便捷年月日输入。
- 媒体取舍：单日、范围与直接输入的结构和状态由图片表达。

- **实现步骤**　选单日、范围或年月日直输按业务任务决定；显示时区／格式，范围从起点到终点使用统一数据，支持键盘选日和文本错误反馈。
- **验收**　月末、跨月、禁用日、日期输入无效和起止颠倒均有正确结果。

<!-- ui-atlas:details forms/date-picker -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/forms/date-picker-hd-01.webp) · [02 · 1440×1610](../assets/details/forms/date-picker-hd-02.webp)。
- 多图用途：单日、范围与直接输入的结构和状态由图片表达。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![日期选择器：原尺寸独立参考](../assets/details/forms/date-picker-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="slider"></a>
## 滑块 / Slider / Range Slider

- 标识：`forms/slider`；类型：组件／效果。
- 效果要点：单点选数，双端选择范围；适合价格等大概范围，精确值应有输入框或直接输入。
- 指令例句：价格区间用双端范围滑块，并允许直接输入精确数值。
- 媒体取舍：单点、双端和精确输入的状态图足够；惯性、吸附另有动态条目。

- **实现步骤**　采用原生或项目可访问滑块，绑定min／max／step与当前值；双端约束顺序并可逐个聚焦，精确输入复用同一验证和单位。
- **验收**　拖拽、键盘步进和直接输入同步，边界、双端交会、手势取消不出非法值。

<!-- ui-atlas:details forms/slider -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/forms/slider-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![滑块：原尺寸独立参考](../assets/details/forms/slider-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="autocomplete"></a>
## 自动补全 / Autocomplete

- 标识：`forms/autocomplete`；类型：组件／效果。
- 效果要点：输入少量文字后显示匹配选项；适合城市和学校等数量大、需要搜索的集合。
- 指令例句：城市选择支持输入检索和匹配建议。
- 媒体取舍：输入、候选和选中状态图足够，不把普通输入过程单独作为动效参考。

- **实现步骤**　输入与已选对象分离，等待简短防抖后取候选，按查询序列丢弃旧响应；复用combobox键盘规则，区分加载、无结果和错误。
- **验收**　快速输入、中文输入法、Enter选项、Esc收起、清空以及过期响应可预期。

<!-- ui-atlas:details forms/autocomplete -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/forms/autocomplete-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![自动补全：原尺寸独立参考](../assets/details/forms/autocomplete-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="cascader"></a>
## 级联选择 / Cascader

- 标识：`forms/cascader`；类型：组件／效果。
- 效果要点：选择上一层后展开下一层；示例为省、市、区等层级数据。
- 指令例句：地区用省市区级联选择，上一层变化时同步更新下一层。
- 媒体取舍：层级结构与逐级选择规则由状态图和文字表达。

- **实现步骤**　用稳定ID路径表示当前值，上层变化清空失效的下级；异步加载按父ID处理，层级面板支持键盘回到父层，指针按安全三角规则。
- **验收**　更换上层、末级无结果、部分树失败和取消不保留错配城市或区县。

<!-- ui-atlas:details forms/cascader -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/forms/cascader-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![级联选择：原尺寸独立参考](../assets/details/forms/cascader-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="tag-input"></a>
## 标签输入 / Tag Input

- 标识：`forms/tag-input`；类型：组件／效果。
- 效果要点：输入词并按回车后形成标签，可以添加多个并逐项删除；用于兴趣、技能、关键词。
- 指令例句：关键词输入回车生成标签，可添加多个并逐个移除。
- 媒体取舍：输入、成标签与移除的状态图足够，无独立运动要求。

- **实现步骤**　用原生输入承接输入法，组合结束后Enter才生成，按业务校验空白、重复和数量，已选标签提供有名称的移除控件。
- **验收**　中文组词不会误提交，重复、上限、逐项删除、粘贴和窄屏换行均可用。

<!-- ui-atlas:details forms/tag-input -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/forms/tag-input-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![标签输入：原尺寸独立参考](../assets/details/forms/tag-input-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="password-strength"></a>
## 密码强度 / Password Strength

- 标识：`forms/password-strength`；类型：组件／效果。
- 效果要点：密码框下的强度条随输入由红到绿变化，眼睛按钮切换明文以便核对。
- 指令例句：密码输入显示强度提示，并提供显示或隐藏密码按钮。
- 媒体取舍：强度分级、说明和明文开关由状态图片表达。

- **实现步骤**　分离实际密码规则与强度提示，实时从当前值计算级别和可改进项，显隐按钮保留焦点、光标和原文本，禁用态继承。
- **验收**　弱中强提示可凭文字识别，切换不提交、不清空，粘贴和密码管理器正常。

<!-- ui-atlas:details forms/password-strength -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/forms/password-strength-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![密码强度：原尺寸独立参考](../assets/details/forms/password-strength-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="select"></a>
## 下拉选择 / Select

- 标识：`forms/select`；类型：组件／效果。
- 效果要点：字段保存并显示选中值；约 2–5 个短选项优先分段、需要说明时用 Radio，更多或动态选项用 Select，大量选项可搜索。数量是起点，需结合比较与可读性。
- 指令例句：区分取值与执行动作，按选项数量、标签长度和单多选需求选型；诊断与实施边界读取 [020 完整配方](recipes/control-selection.md)。
- 媒体取舍：选项展开和选中结果由图片表达，重点是控件选型。

- **实现步骤**　值与显示标签分离，字段始终展示已选值；按数量和语义选原生select或可搜索组件，异步候选需保留已保存值的标签。
- **验收**　键盘导航、Esc、选中标记、清空、长标签和无结果匹配真实值。

<!-- ui-atlas:details forms/select -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/forms/select-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![下拉选择：原尺寸独立参考](../assets/details/forms/select-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="validation"></a>
## 校验报错 / Validation

- 标识：`forms/validation`；类型：组件／效果。
- 效果要点：用户填完字段后再检查，避免初次输入中持续打断；错误放字段下方，明确说明怎么修改。
- 指令例句：字段失焦后校验，错误说明写在下方，例如手机号需要 11 位。
- 媒体取舍：正常与报错状态由图片表达，失焦时机和校验结果仍需项目验证。

- **实现步骤**　提交校验全表，首次字段在合理失焦后校验，发生错误后允许输入修复；把简短纠错信息通过aria-describedby关联，保留服务端回传。
- **验收**　空值与非法值错误可区分，编辑时可消除已修错误，失败后焦点能定位且不清空输入。

<!-- ui-atlas:details forms/validation -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/forms/validation-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![校验报错：原尺寸独立参考](../assets/details/forms/validation-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="helper-text"></a>
## 帮助文字 / Helper Text

- 标识：`forms/helper-text`；类型：组件／效果。
- 效果要点：字段下方持续可见的说明，提前解释填写要求；不同于输入后消失的占位符。
- 指令例句：把填写规则放在字段下方作为持续可见的帮助文字。
- 媒体取舍：持续可见的帮助文字是静态排版参考。

- **实现步骤**　短说明固定在字段下方并用可访问描述关联，写单位、格式或具体限制；错误出现时优先明确怎么修，长文案允许换行。
- **验收**　placeholder消失后说明仍在，错误时不重复播报，缩放下不压到下一字段。

<!-- ui-atlas:details forms/helper-text -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/forms/helper-text-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![帮助文字：原尺寸独立参考](../assets/details/forms/helper-text-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="required"></a>
## 必填星号 / Required

- 标识：`forms/required`；类型：组件／效果。
- 效果要点：用星号标识必填；如果多数都必填，可改为只标选填，减少重复标记。
- 指令例句：统一说明必填规则，多数必填时明确标出选填字段。
- 媒体取舍：必填与选填标记是静态信息表达。

- **实现步骤**　采用一个一致的必填／选填标记策略，原生required或组件等价语义同步，表单上下文说明标记含义；按真实规则更新条件必填。
- **验收**　移除可选依赖时不留下必填报错，标记和提交校验一致且并非仅靠红色辨认。

<!-- ui-atlas:details forms/required -->
- 原尺寸图片：[01 · 1440×1610](../assets/details/forms/required-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![必填星号：原尺寸独立参考](../assets/details/forms/required-hd-01.webp)
<!-- /ui-atlas:details -->

<a id="input-submit"></a>
## 输入框和提交按钮 / Input & Submit

- 标识：`forms/input-submit`；类型：组件／效果。
- 效果要点：基础输入与提交作为对照；不要求额外的特殊效果。
- 指令例句：使用语义明确的基础输入框和提交按钮。
- 媒体取舍：基础输入框和提交按钮的结构即可，不要求额外效果。

- **实现步骤**　用真实form、可见label、明确提交动作与提交处理，输入和按钮在同排时共享高度，窄屏整体换行；有等待按请求状态处理。
- **验收**　Enter和点击各提交一次，错误保留原值，桌面同排和窄屏换行无溢出。

<!-- ui-atlas:details forms/input-submit -->
- 原尺寸图片：[01 · 1440×1500](../assets/details/forms/input-submit-hd-01.webp)。
- 清晰度边界：从 2160 像素高的原片按原像素裁切，WebP 质量 95，不放大、不锐化、不涂抹；静态帧不能证明完整运动。

![输入框和提交按钮：原尺寸独立参考](../assets/details/forms/input-submit-hd-01.webp)
<!-- /ui-atlas:details -->
