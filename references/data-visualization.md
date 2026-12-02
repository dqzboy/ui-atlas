# 数据可视化与数字孪生

按监测对象、场景中心和周边数据的关系选择参考。图集覆盖工业设备、能源、建筑、地图、健康与安全态势。模型、材质和光照属于视觉证据，实时联动、设备控制和完整操作流程需要另行设计与验证。

## 证据与实现边界

- 静态总览按图片编号从左到右、从上到下阅读；编号代表独立图片，不代表时间或交互状态。单图链接保留裁切后的完整分辨率。
- “画面要点”描述已查看的素材；“实现补充”和“验证重点”是落地建议，不能当作原稿已具备的功能。
- 图中的品牌、示例数字、人物和业务文案只用于理解层级，不自动成为需求。按用户的产品对象、技术栈和设计系统改写。
- 只读本次相关图片；静态稿未呈现的联动、筛选、点击结果、权限和响应式行为需在实际项目中确认。

## 目录

- [人体模型与健康数据仪表盘](#health-body-metrics-dashboard)
- [机械臂监测与个人健康分析](#robotic-arm-pipeline-metrics)
- [园区建筑的深浅主题对照](#campus-light-dark-themes)
- [厂房剖面与楼层组态](#factory-section-floor-console)
- [楼宇分层与参数列表](#building-floor-parameter-view)
- [区域点位与数字信息看板](#regional-map-information-board)

<a id="health-body-metrics-dashboard"></a>
## 人体模型与健康数据仪表盘 / Health Body Metrics Dashboard

- 标识：`data-visualization/health-body-metrics-dashboard`；类型：组件／效果。
- 画面要点：浅色健康仪表盘结合人体模型、体征卡和心率柱图；预约管理与档案页面呈现业务记录。
- 指令例句：参考 data-visualization/health-body-metrics-dashboard，体征数据注明时间与单位，示意模型仅辅助定位，异常判断需按产品实际业务定义。
- 实现补充：体征数据注明时间与单位，示意模型仅辅助定位，异常判断需按产品实际业务定义。
- 验证重点：核对文字与图表对比、单位、图例、数据时间和异常状态；若有模型选择或数据联动，按真实数据操作验证。

- **实现步骤**　主区域放模型和指标，卡内固定指标名、值、单位与采样时间；数据图和预约记录按主体ID关联，模型仅辅助定位并给文本入口。
- **验收**　缺失／延迟数据、长单位、浅深主题可读，选择对象后记录有正确归属。

<!-- ui-atlas:details data-visualization/health-body-metrics-dashboard -->
- 原尺寸图片：[01 · 1740×1110](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/data-visualization/health-body-metrics-dashboard-01.png) · [02 · 1740×1110](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/data-visualization/health-body-metrics-dashboard-02.png)。
- 多图用途：保留不同页面的独立稿，移除重复包含这些页面的组合图。
- 清晰度边界：保留原尺寸与既有裁切，以无损 PNG 避免再次 JPEG 压缩；不能恢复源图已丢失的细节。

![人体模型与健康数据仪表盘：原尺寸独立参考](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/data-visualization/health-body-metrics-dashboard-01.png)
<!-- /ui-atlas:details -->

<a id="robotic-arm-pipeline-metrics"></a>
## 机械臂监测与个人健康分析 / Robotic Arm Pipeline Metrics

- 标识：`data-visualization/robotic-arm-pipeline-metrics`；类型：组件／效果。
- 画面要点：浅色机械臂页面呈现运行时间、连接和电流／电压／温度／扭矩；个人测试页面结合分子结构模型、健康指标与日程。
- 指令例句：参考 data-visualization/robotic-arm-pipeline-metrics，机械臂参数注明单位与设备状态；健康测试突出记录日期与指标含义，模型只辅助理解对象。
- 实现补充：机械臂参数注明单位与设备状态；健康测试突出记录日期与指标含义，模型只辅助理解对象。
- 验证重点：核对文字与图表对比、单位、图例、数据时间和异常状态；若有模型选择或数据联动，按真实数据操作验证。

- **实现步骤**　机械臂区与参数列采用同一设备ID，参数标明单位、采样时间和连接状态；另一类健康页面按记录时间显示项目与图表，保留静态回退。
- **验收**　掉线保留带时间的最近值，重新连接更新当前设备，切换对象时不串数据。

<!-- ui-atlas:details data-visualization/robotic-arm-pipeline-metrics -->
- 原尺寸图片：[01 · 1740×1110](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/data-visualization/robotic-arm-pipeline-metrics-01.png) · [02 · 1740×1110](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/data-visualization/robotic-arm-pipeline-metrics-02.png)。
- 多图用途：保留不同页面的独立稿，移除重复包含这些页面的组合图。
- 清晰度边界：保留原尺寸与既有裁切，以无损 PNG 避免再次 JPEG 压缩；不能恢复源图已丢失的细节。

![机械臂监测与个人健康分析：原尺寸独立参考](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/data-visualization/robotic-arm-pipeline-metrics-01.png)
<!-- /ui-atlas:details -->

<a id="campus-light-dark-themes"></a>
## 园区建筑的深浅主题对照 / Campus Light Dark Themes

- 标识：`data-visualization/campus-light-dark-themes`；类型：组件／效果。
- 画面要点：同类园区／建筑模型分别放在浅色与深色页面中，展示材质、光照和周边数据卡的主题差异。
- 指令例句：参考 data-visualization/campus-light-dark-themes，切换主题时保留指标层级与状态语义，对比文字、图表和模型在两套背景上的清晰度。
- 实现补充：切换主题时保留指标层级与状态语义，对比文字、图表和模型在两套背景上的清晰度。
- 验证重点：核对文字与图表对比、单位、图例、数据时间和异常状态；若有模型选择或数据联动，按真实数据操作验证。

- **实现步骤**　按页内主题token转换场景背景、模型光照、图例、卡面和标注；保持同一视角、选择对象与图表刻度。
- **验收**　往返切换时指标状态一致、模型边缘和小字均清楚，切换不重置当前视角。

<!-- ui-atlas:details data-visualization/campus-light-dark-themes -->
- 原尺寸图片：[01 · 1740×1110](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/data-visualization/campus-light-dark-themes-01.png) · [02 · 1740×1110](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/data-visualization/campus-light-dark-themes-02.png)。
- 多图用途：保留不同页面的独立稿，移除重复包含这些页面的组合图。
- 清晰度边界：保留原尺寸与既有裁切，以无损 PNG 避免再次 JPEG 压缩；不能恢复源图已丢失的细节。

![园区建筑的深浅主题对照：原尺寸独立参考](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/data-visualization/campus-light-dark-themes-01.png)
<!-- /ui-atlas:details -->

<a id="factory-section-floor-console"></a>
## 厂房剖面与楼层组态 / Factory Section Floor Console

- 标识：`data-visualization/factory-section-floor-console`；类型：组件／效果。
- 画面要点：深色厂房剖面和楼宇俯视模型占据中央，监测指标沿边排列，形成可定位的空间组态画布。
- 指令例句：参考 data-visualization/factory-section-floor-console，楼层和区域需有可辨认标签，选中对象的信息就近呈现且不遮挡场景。
- 实现补充：楼层和区域需有可辨认标签，选中对象的信息就近呈现且不遮挡场景。
- 验证重点：核对文字与图表对比、单位、图例、数据时间和异常状态；若有模型选择或数据联动，按真实数据操作验证。

- **实现步骤**　画布居中围绕楼层／区域布置标注，右侧或下方显示本层数据；用稳定区域ID同步列表和场景高亮，模型不可用时提供对象列表。
- **验收**　点击或键盘选择与指标一致，窄屏能收起侧栏，选中标签不遮关键区域。

<!-- ui-atlas:details data-visualization/factory-section-floor-console -->
- 原尺寸图片：[01 · 2750×1560](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/data-visualization/factory-section-floor-console-01.png) · [02 · 3328×1832](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/data-visualization/factory-section-floor-console-02.png)。
- 多图用途：保留不同页面的独立稿，移除重复包含这些页面的组合图。
- 清晰度边界：保留原尺寸与既有裁切，以无损 PNG 避免再次 JPEG 压缩；不能恢复源图已丢失的细节。

![厂房剖面与楼层组态：原尺寸独立参考](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/data-visualization/factory-section-floor-console-01.png)
<!-- /ui-atlas:details -->

<a id="building-floor-parameter-view"></a>
## 楼宇分层与参数列表 / Building Floor Parameter View

- 标识：`data-visualization/building-floor-parameter-view`；类型：组件／效果。
- 画面要点：浅色楼宇分层／建筑模型结合参数列表，独立稿补充模型与数据区的布局细节。
- 指令例句：参考 data-visualization/building-floor-parameter-view，分层结构与参数区建立明确对应，当前楼层及单位不能只靠颜色表达。
- 实现补充：分层结构与参数区建立明确对应，当前楼层及单位不能只靠颜色表达。
- 验证重点：核对文字与图表对比、单位、图例、数据时间和异常状态；若有模型选择或数据联动，按真实数据操作验证。

- **实现步骤**　楼层层级与参数共享楼层ID，当前层使用形状／标签与颜色，按实际选中对象更新参数面板，长参数局部滚动。
- **验收**　切层、复位、无参数和模型加载失败时状态一致，列表能找回当前层。

<!-- ui-atlas:details data-visualization/building-floor-parameter-view -->
- 原尺寸图片：[01 · 1920×2110](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/data-visualization/building-floor-parameter-view-01.png) · [02 · 1218×602](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/data-visualization/building-floor-parameter-view-02.png)。
- 多图用途：不同页面或布局方案各自保留，不按连续抽帧处理。
- 清晰度边界：保留原尺寸与既有裁切，以无损 PNG 避免再次 JPEG 压缩；不能恢复源图已丢失的细节。

![楼宇分层与参数列表：原尺寸独立参考](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/data-visualization/building-floor-parameter-view-01.png)
<!-- /ui-atlas:details -->

<a id="regional-map-information-board"></a>
## 区域点位与数字信息看板 / Regional Map Information Board

- 标识：`data-visualization/regional-map-information-board`；类型：组件／效果。
- 画面要点：浅色区域地图和点位配合右侧指标，另有数字滚牌／信息看板式排版；图集含地图独立稿。
- 指令例句：参考 data-visualization/regional-map-information-board，地图点位保持可辨认密度，数字展示需标明指标名称、单位和数据时间。
- 实现补充：地图点位保持可辨认密度，数字展示需标明指标名称、单位和数据时间。
- 验证重点：核对文字与图表对比、单位、图例、数据时间和异常状态；若有模型选择或数据联动，按真实数据操作验证。

- **实现步骤**　从实际地理位置绘制点位，与旁侧统计按ID对齐；缩放时聚合和标签让位，信息板独立组织重要数字与数据时间。
- **验收**　缩放、点位密集、边缘提示与地图失败时能从列表找到同一对象，数字不脱离时间口径。

<!-- ui-atlas:details data-visualization/regional-map-information-board -->
- 原尺寸图片：[01 · 1920×2110](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/data-visualization/regional-map-information-board-01.png) · [02 · 3840×2160](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/data-visualization/regional-map-information-board-02.png)。
- 多图用途：不同页面或布局方案各自保留，不按连续抽帧处理。
- 清晰度边界：保留原尺寸与既有裁切，以无损 PNG 避免再次 JPEG 压缩；不能恢复源图已丢失的细节。

![区域点位与数字信息看板：原尺寸独立参考](https://raw.githubusercontent.com/dqzboy/ui-atlas/4d61e1224c50685c02acae3ae67ebe9c217fa3b9/assets/details/data-visualization/regional-map-information-board-01.png)
<!-- /ui-atlas:details -->
