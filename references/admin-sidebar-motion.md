# 蓝白侧栏：最新选中、悬停和连续切换合同

必须继续读[完整实现合同](templates/clean-admin/sidebar-contract.md)，读取[运动JS](templates/clean-admin/sidebar-motion.js)、[对应CSS](templates/clean-admin/sidebar-motion.css)后接入既有稳定导航宿主；[可操作参考](templates/clean-admin/sidebar-motion.html)按需预览，不要求先启动服务或参考浏览器。

用户确认的目标是浅深两种主题均保留蓝渐变选中面、白字/白图标、高光和短影；未选菜单hover必须另有浅色整行圆角背景。旧01浅蓝选中面已移除，不能覆盖此基准。hover不改路由、不移走当前蓝面，点击才连续滑动。

同一选中层从当前可见位置/速度接续，白色前景按蓝面覆盖同步裁切，不能提前变白、跳终点或重挂载侧栏。相邻/跨组/快速反向、滚动/折叠/刷新、浅深/移动分别验收。实际项目容器和字体决定大小，不照搬放大截图。详细几何、层级、裁切、状态和验收标准以上述完整合同为准，不能只按此摘要重写。
