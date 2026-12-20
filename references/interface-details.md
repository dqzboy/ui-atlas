# 界面排版与细节

用于精修已有界面的数字、圆角、标题、入场和阴影。保留任务所需的输入边界、焦点与真实状态，避免把局部技巧推广为整站硬规则。

参考图用于核对构图与可见状态；连续动作在实际项目中验证。像素值、技术栈与缓动由当前项目决定。

结构、等高、图标库、图标底座和纹理的完整说明见 [卡片质感指南](card-craft.md)。

## 目录

- [递进圆角与连续曲率](#continuous-corners)
- [中英文排版与稳定数字](#cjk-latin-typesetting)
- [消除布局偏移](#layout-stability)
- [文本溢出与完整信息访问](#text-overflow)
- [发光分割线](#glowing-divider)
- [卡片内高光](#inner-highlight)
- [卡片质感与结构选型](#card-craft)
- [滚动条的六个设计细节](#scrollbars)
- [复杂内容的四个布局技巧](#crowded-layouts)

<a id="continuous-corners"></a>
## 递进圆角与连续曲率 / Nested Radii and Continuous Corners

- 标识：`interface-details/continuous-corners`；类型：选型／纠错。
- 效果要点：等距嵌套采用内圆角 = 外圆角 − 内缩距离，再以 corner-shape: superellipse(1.25) 渐进增强，胶囊与圆保持全圆。
- 实现关注：从弹窗或卡片向内协调面板、输入、按钮与标签；示例外圆角 32、内缩 16，则内层 16。优先改现有 radius token；4px 网格与最小 4px 是本配方的风格起点，产品已有尺度优先。只在目标容器内应用 @supports 增强，普通 border-radius 始终保留。连续曲率和非等距内缩需检查视觉边距，不假定减法产生严格几何等距线。
- 验证重点：检查各层四角、边框与 clip-path 对齐；胶囊和圆不变形；目标浏览器不支持时仍有正常圆角。
- 指令例句：参考 interface-details/continuous-corners，等距嵌套采用内圆角 = 外圆角 − 内缩距离，再以 corner-shape: superellipse(1.25) 渐进增强，胶囊与圆保持全圆。
- [完整配方与效果参考](recipes/continuous-corners.md) · [效果图](../assets/recipes/continuous-corners.jpg)。
- 媒体取舍：重点是嵌套间距、曲率和圆角连接，高清示意图及状态对照足够；讲解镜头不需保留 GIF。

<a id="cjk-latin-typesetting"></a>
## 中英文排版与稳定数字 / CJK Latin Typesetting

- 标识：`interface-details/cjk-latin-typesetting`；类型：选型／纠错。
- 效果要点：标题 balance、正文 pretty、动态数字 tabular-nums、flex 文本 min-width:0；中文按 lang 处理自动间距、标点避头尾及分词断行。
- 实现关注：短标题平衡行长，正文减少末行孤词；数字与单位等不可分割组合用不换行空格。按钮不换行；flex 项 min-width:0 后再做 ellipsis，并为真实截断提供完整文本入口。中文正文两端对齐限于足够宽的文字列，窄列不强制；text-autospace 与 text-spacing-trim 渐进增强。中文标题采用分词断点后才用 keep-all；避免 line-break:anywhere 破坏标点禁则。
- 验证重点：检查长短标题、窄屏、长英文、混合数字单位、字体加载前后、价格计时器位数变化、截断文本的键盘与触摸入口；不支持的新 CSS 自然回退。
- 指令例句：参考 interface-details/cjk-latin-typesetting，标题 balance、正文 pretty、动态数字 tabular-nums、flex 文本 min-width:0；中文按 lang 处理自动间距、标点避头尾及分词断行。
- [完整配方与效果参考](recipes/cjk-latin-typesetting.md) · [效果图](../assets/recipes/cjk-latin-typesetting.jpg)。
- 媒体取舍：重点是换行、字距、标点与文本边界，清晰的中英文排版状态图足够。

<a id="layout-stability"></a>
## 消除布局偏移 / Layout Stability

- 标识：`interface-details/layout-stability`；类型：实现规则／稳定性审查。
- 效果要点：在媒体、数据、字体、数字、表单与控件状态变化时保留合理占位，消除推走在读内容或待点击目标的跳动；有意尺寸变化连续重排。
- 指令例句：读取028配方，先列出触发条件、受影响节点与位移、共享或局部根因及修复表，再按已选范围修复占位、字体、控件状态和锁滚动。
- [028 完整配方与实现提示词](recipes/layout-stability.md)。已知状态合理占位，按钮忙碌锁按下尺寸、换文案按实宽过渡；未知内容允许增长，不制造过量留白。
- **实现步骤**　先从真实入口记录加载与主流程，定位媒体／字体／插入内容等根因，优先修共享组件和token；复用现有依赖，保留稳定外观、焦点与业务语义。
- **验收**　节流加载、跨位数、最长翻译、表单错误、按钮换文案和弹窗开关分别测量，CLS与点击后的几何记录共同判断，区分意外跳动和有意重排。
- 媒体取舍：文字配方，不新增图片或GIF；静态图无法证明布局稳定，使用实际运行记录与位移测量。

<a id="text-overflow"></a>
## 文本溢出与完整信息访问 / Text Overflow and Full-Text Access

- 标识：`interface-details/text-overflow`；类型：实现规则／溢出审查。
- 效果要点：先按优先级让布局让位，再按语义选择中间省略、边缘渐隐、限行或尾省略；保留区别信息、完整数值与键盘／触摸／屏幕阅读器入口。
- 指令例句：读取029配方，诊断实际容器宽度、当前截断、丢失信息和共享根因；按所选范围处理长名称、文件版本、同前缀ID、滚动行、数字与完整文本提示。
- [029 完整配方与实现提示词](recipes/text-overflow.md)。不将所有文字尾省略；仅实际截断时出现完整值Tooltip，原值仍用于复制／搜索／提交，已有脱敏保持。
- **实现步骤**　按真实长数据、最长翻译和窄容器列诊断表；先修共享文本／行／表格／Tabs／菜单／Select，写明让位顺序与完整入口，复用现有格式化和浮层。
- **验收**　相近ID与文件版本最窄仍可区分，数值／日期／状态不裁字符；滚动渐隐只在有剩余内容时出现，选中与焦点清楚，截断检测随宽度／文案／字体更新，完整值可读可复制。
- 媒体取舍：文字配方，不增加图片或GIF；运行时截断、滚动端点和完整信息访问在目标项目验证。

<a id="glowing-divider"></a>
## 发光分割线 / Glowing Divider

- 标识：`interface-details/glowing-divider`；类型：组件／效果。
- 效果要点：分割线上中心略亮、两端渐隐，让价格与权益区自然分离。
- 实现提示词：将目标卡片内分割线改为中间微亮、两侧渐隐的细线，保持上下间距与文字层级。
- 核对要点：这是卡片内部细线局部参考；不把分割线扩大成霓虹外框，普通分区仍应可辨。
- 媒体取舍：仅保留一张无讲解文字的效果参考；该图展示局部细节。触发、时序、运动路径与减弱动态需在项目中验证。

- **实现步骤**　用容器宽度内的一条细渐变做分隔，从较亮中心渐隐到两端，正文上下用独立间距，颜色随主题。
- **验收**　不同长度都不盖文字，柔光不把线变成宽带，明暗主题均辨区域分界。

<!-- ui-atlas:details interface-details/glowing-divider -->
- 原尺寸图片：[01 · 450×75](../assets/details/interface-details/glowing-divider-effect.webp)。
- 清晰度边界：1440×2560 视频在播放器接近原尺寸呈现后，仅裁出 UI 效果区域；WebP 质量 98，未放大、未锐化、未涂抹。原画中的材质模糊和光晕属于效果；静态图只核对可见状态，连续运动在项目中验证。

![发光分割线：原尺寸独立参考](../assets/details/interface-details/glowing-divider-effect.webp)
<!-- /ui-atlas:details -->

<a id="inner-highlight"></a>
## 卡片内高光 / Inner Highlight

- 标识：`interface-details/inner-highlight`；类型：选型／实现规则。
- 效果要点：沿上缘和内侧保留细微亮边，配合轻阴影形成卡片厚度。
- 实现提示词：给当前卡片增加克制的内高光，统一光源方向、阴影和圆角，保留文字、线性图标与按钮的清晰轮廓。
- 核对要点：高光使用独立装饰层或 inset 阴影，不给正文加滤镜；在深浅主题与窄屏分别检查。
- 媒体取舍：仅保留一张无讲解文字的效果参考；触发、时序、运动路径与减弱动态需在项目中验证。

- **实现步骤**　沿内侧边或上缘叠1px低强度内高光，外部仅保留现有一层边框和轻阴影，使用同一圆角。
- **验收**　缩放和主题切换后无双线、亮角突起或表面变厚，控件尺寸稳定。

<!-- ui-atlas:details interface-details/inner-highlight -->
- 原尺寸图片：[01 · 1250×645](../assets/details/interface-details/inner-highlight-effect.webp)。
- 清晰度边界：1440×2560 视频在播放器接近原尺寸呈现后，仅裁出 UI 效果区域；WebP 质量 98，未放大、未锐化、未涂抹。原画中的材质模糊和光晕属于效果；静态图只核对可见状态，连续运动在项目中验证。

![卡片内高光：原尺寸独立参考](../assets/details/interface-details/inner-highlight-effect.webp)
<!-- /ui-atlas:details -->

<a id="card-craft"></a>
## 卡片质感与结构选型 / Card Craft and Structure

- 标识：`interface-details/card-craft`；类型：选型／实现规则。
- 效果要点：23 项卡片技巧：按需求选择玻璃、全息、金属、边框与光效，再统一结构、等高、图标、底座、渐变、纹理与圆角。
- 实现提示词：先读取 references/card-craft.md 中 23 项选型与组合提示词，选择一种主材质和少量重点效果；保留现有内容、组件接口与操作，再核对真实项目。
- 完整指南：[23 项技巧与组合提示词](card-craft.md)。
- 媒体取舍：复用已完成的卡片布局，展示结构、线性图标、底座、同色渐变与浅纹理；其他材质和交互以指南文字为准，该图不证明它们的外观或连续行为。

- **实现步骤**　按材质、结构、光效、响应式和展开方式拆出要选的属性，读取卡片指南对应行后把选定参数落到共享卡片变体；普通卡优先结构和密度。
- **验收**　同类卡骨架和图标槽一致，长内容、主题与窄屏验证完成；每种光效或展开分别实测。

<!-- ui-atlas:details interface-details/card-craft -->
- 原尺寸图片：[01 · 1250×645](../assets/details/interface-details/inner-highlight-effect.webp)。
- 清晰度边界：1440×2560 视频在播放器接近原尺寸呈现后，仅裁出 UI 效果区域；WebP 质量 98，未放大、未锐化、未涂抹。原画中的材质模糊和光晕属于效果；静态图只核对可见状态，连续运动在项目中验证。

![卡片质感与结构选型：原尺寸独立参考](../assets/details/interface-details/inner-highlight-effect.webp)
<!-- /ui-atlas:details -->

<a id="scrollbars"></a>
## 滚动条的六个设计细节 / Scrollbar Details / Overlay Scrollbars

- 标识：`interface-details/scrollbars`；类型：文字实现规则。
- 效果要点：032：保留原生滚动，可选细浅overlay；测实际占位模式、限制thumb长度、吸附横条及搜索和章节标记，保留高对比和触摸回退。
- 实现关注：先修实际共享组件，数值按当前设计系统适配；已有后台尺寸、浅深主题、触摸、键盘与安全流程优先，不为本期重做架构或引入新依赖。
- 验证重点：核对真实输入与中间状态、窄容器、取消恢复、主题与辅助模式；记录手机和电脑、真机和模拟结果，不以文字文档代替运行证据。
- 指令例句：读取032配方，诊断真实组件和共享影响，按已选范围实现，并记录实际验收与未验证项。
- [032完整配方与实现提示词](recipes/scrollbars.md)。
- 媒体取舍：文字规则，不新增图片或GIF；在目标项目实测行为与边界。

<a id="crowded-layouts"></a>
## 复杂内容的四个布局技巧 / Crowded Content Layout / Dense Layout Hierarchy

- 标识：`interface-details/crowded-layouts`；类型：文字实现规则。
- 效果要点：033：依次用留白、细线、浅底和边框分隔；稳定信息位置、短事实成块并匹配组件，保持全部信息、动作和后台专用视觉。
- 实现关注：先修实际共享组件，数值按当前设计系统适配；已有后台尺寸、浅深主题、触摸、键盘与安全流程优先，不为本期重做架构或引入新依赖。
- 验证重点：核对真实输入与中间状态、窄容器、取消恢复、主题与辅助模式；记录手机和电脑、真机和模拟结果，不以文字文档代替运行证据。
- 指令例句：读取033配方，诊断真实组件和共享影响，按已选范围实现，并记录实际验收与未验证项。
- [033完整配方与实现提示词](recipes/crowded-layouts.md)。
- 媒体取舍：文字规则，不新增图片或GIF；在目标项目实测行为与边界。
