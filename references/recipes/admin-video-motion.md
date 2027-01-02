# 后台视频动效：28项逐帧组件

这是现有UI Atlas中的后台动效配方，不是独立技能或完整应用。两套后台共用动作合同，所选风格的公共壳层、真实业务和权限仍保持。

先读[逐组件实现合同](../admin-video-motion.md)，按实际功能选择A01–A10／B01–B18，再读取[采样清单](../templates/admin-video-motion/scenes.json)、[实现JS](../templates/admin-video-motion/motion.js)、[样式CSS](../templates/admin-video-motion/motion.css)和该项原像素WebP。无需先启动服务或打开浏览器。[查看器](../templates/admin-video-motion/index.html)只按需展示。

重复动效以本组视频为准；旧重复实现和入口迁走，不保留并行版本。主侧栏以[蓝渐变与浅色hover合同](../admin-sidebar-motion.md)为准，不能套旧浅蓝选中面。

**强制按实际项目布局适配尺寸。**先量容器、字号/行高、表格行/列、卡片内距和断点，再把局部运动归一化；演示放大尺寸、镜头zoom和DPR不是CSS规格。紧凑行内开关可见30–34×16–18px，触区另行保证，不撑高行。不得用全页缩放塞画板，不改变桌面布局解决手机问题。

代码为视频反推参考，视频优先于代码初值；没有原始源码，不把近似demo称为原片1:1。目标项目逐帧校准结构/比例/遮挡/时序、快速反向、真实失败和locale，记录实际路由及未验证项。媒体只是证据，不能嵌入视频或动图冒充交互组件。
