# 产品质感技巧配方

本组包含41份完整实现配方：001–036按序覆盖，另含Bento组件网格、清爽蓝白后台、柔彩圆角后台、iOS / macOS玻璃风格及28项后台视频动效。按目标读取配方中的参数、实现提示词与验收条件；有既存参考图的条目按需看图，文字规则直接在目标项目验证。后台专用几何、浅深主题和安全流程优先，不因通用技巧重新设计。

023包含安装／触摸／底栏／浏览器边缘细节；027补方向、体积、回弹和内容分层；028是布局偏移，029是文本溢出；030提供真实流缓冲和五种文字出现效果；031提供Agent五状态与十二种轨迹；032覆盖六项滚动细节；033整理复杂信息层级；034提供分层波光、完整公式、六组色盘与五项调参；035按变化来源选择六种数字动效；036整理三种侧栏层级、连续折叠与第二面板。这些条目采用文字配方，不增加下载媒体。其余配方沿用原有高清图和必要片段。

| 编号 | 技巧 | 检索 ID | 完整配方 | 效果参考 |
|---|---|---|---|---|
| 001 | 有点击手感的拟物按钮 | `buttons-controls/tactile-button` | [配方](recipes/tactile-button.md) | [JPG](../assets/recipes/tactile-button.jpg) |
| 002 | 带安全三角区的级联菜单 | `overlays/safe-cascade-menu` | [配方](recipes/safe-cascade-menu.md) | [JPG](../assets/recipes/safe-cascade-menu.jpg) |
| 003 | 可调 ASCII 与有序抖色 | `backgrounds/ascii-dither` | [配方](recipes/ascii-dither.md) | [JPG](../assets/recipes/ascii-dither.jpg) |
| 004 | 递进圆角与连续曲率 | `interface-details/continuous-corners` | [配方](recipes/continuous-corners.md) | [JPG](../assets/recipes/continuous-corners.jpg) |
| 005 | 拖拽插入线与递减让位 | `mobile-interactions/ripple-reorder` | [配方](recipes/ripple-reorder.md) | [JPG](../assets/recipes/ripple-reorder.jpg) |
| 006 | 像书一样翻开的卡片 | `cards-tables/book-open-card` | [配方](recipes/book-open-card.md) | [JPG](../assets/recipes/book-open-card.jpg) |
| 007 | 中英文排版与稳定数字 | `interface-details/cjk-latin-typesetting` | [配方](recipes/cjk-latin-typesetting.md) | [JPG](../assets/recipes/cjk-latin-typesetting.jpg) |
| 008 | Wiki 与帮助中心响应式框架 | `documentation-layouts/wiki-layout` | [配方](recipes/wiki-layout.md) | [JPG](../assets/recipes/wiki-layout.jpg) |
| 009 | 提示、跟随气泡与浮层决策 | `overlays/overlay-decision` | [配方](recipes/overlay-decision.md) | [JPG](../assets/recipes/overlay-decision.jpg) |
| 010 | 自适应液态玻璃材质 | `glass-materials/liquid-glass` | [配方](recipes/liquid-glass.md) | [JPG](../assets/recipes/liquid-glass.jpg) |
| 011 | 如何选择更合适的动画节奏？ | `motion/easing` | [配方（两段提示词）](recipes/easing.md) | [WebP](../assets/details/motion/easing-hd-01.webp) |
| 012 | 消息气泡的材质与动效（探索版） | `glass-materials/message-bubble-materials` | [配方](recipes/message-bubble-materials.md) | [六种材质](glass-materials.md#message-bubble-materials) |
| 013 | 有物理质感的冲击波（含扭曲与通道分离） | `motion/shockwave-halo` | [配方](recipes/shockwave-halo.md) | [深浅主题](motion.md#shockwave-halo) |
| 014 | 四种卡片删除效果：燃烧、柔焰、碎块和撕贴纸 | `motion/card-delete-effects` | [配方（完整提示词）](recipes/card-delete-effects.md) | [四种效果](motion.md#card-delete-effects) |
| 015 | 用好连续性，让产品更丝滑 | `motion/continuous-transitions` | [配方（完整提示词）](recipes/continuous-transitions.md) | [三类完成态](motion.md#continuous-transitions) |
| 016 | Toast 和 Notification 怎么选？ | `overlays/toast-vs-notification` | [配方（完整提示词）](recipes/toast-vs-notification.md) | [两类反馈](overlays.md#toast-vs-notification) |
| 017 | 巧用等待状态，让产品响应更丝滑 | `loading-errors/loading-states` | [配方（完整提示词）](recipes/loading-states.md) | [四种等待反馈](loading-errors.md#loading-states) |
| 018 | 会倾斜、能翻转的 3D 镭射卡片 | `cards-tables/holographic-card` | [配方（完整提示词）](recipes/holographic-card.md) | [六种材质](cards-tables.md#holographic-card) |
| 019 | 五种经典的卡片滚动交互 | `motion/scroll-card-interactions` | [配方（完整提示词）](recipes/scroll-card-interactions.md) | [五种模式](motion.md#scroll-card-interactions) |
| 020 | 选择控件选型 | `buttons-controls/control-selection` | [配方（完整提示词）](recipes/control-selection.md) | [已有组件参考](buttons-controls.md#control-selection) |
| 021 | 景深环形卡片与流体渐变 | `cards-tables/depth-card-ring` | [配方（完整提示词）](recipes/depth-card-ring.md) | [两种视角](cards-tables.md#depth-card-ring) |
| 022 | 空状态的三种画法 | `loading-errors/empty-state` | [配方（完整提示词）](recipes/empty-state.md) | [三种结构](loading-errors.md#empty-state) |
| 023 | 移动网页的原生体验细节 | `mobile-interactions/mobile-web` | [配方（完整提示词）](recipes/mobile-web.md) | 文字规则，以实际运行验收 |
| 024 | 程序化生成点阵与图片入场 | `loading-errors/generated-image-reveal` | [配方（完整提示词）](recipes/generated-image-reveal.md) | [点阵、过程与完成态](loading-errors.md#generated-image-reveal) |
| 025 | 悬停延时与切换意图 | `overlays/hover-intent` | [配方（完整提示词）](recipes/hover-intent.md) | [资料卡与大预览](overlays.md#hover-intent) |
| 026 | 浮层边界与自适应定位 | `overlays/overlay-boundaries` | [配方（完整提示词）](recipes/overlay-boundaries.md) | [复用菜单参考](overlays.md#dropdown-menu) |
| 027 | 让元素的入场更精致 | `motion/elastic-entrances` | [配方（完整提示词）](recipes/elastic-entrances.md) | 文字规则，以实际运行验收 |
| 028 | 消除布局偏移 | `interface-details/layout-stability` | [配方（完整提示词）](recipes/layout-stability.md) | 文字规则，以实际运行验收 |
| 029 | 文本溢出与完整信息访问 | `interface-details/text-overflow` | [配方（完整提示词）](recipes/text-overflow.md) | 文字规则，以实际运行验收 |
| 030 | AI流式文字的五种出现效果 | `text-effects/streaming-text` | [配方（完整提示词）](recipes/streaming-text.md) | 文字规则，以实际运行验收 |
| 031 | AI Agent的五种状态加载动画 | `loading-errors/agent-loaders` | [配方（完整提示词）](recipes/agent-loaders.md) | 文字规则，以实际运行验收 |
| 032 | 滚动条的六个设计细节 | `interface-details/scrollbars` | [配方（完整提示词）](recipes/scrollbars.md) | 文字规则，以实际运行验收 |
| 033 | 复杂内容的四个布局技巧 | `interface-details/crowded-layouts` | [配方（完整提示词）](recipes/crowded-layouts.md) | 文字规则，以实际运行验收 |
| 034 | 分层波光卡片 | `cards-tables/layered-card-light` | [配方（完整公式与提示词）](recipes/layered-card-light.md) | 文字规则，以实际运行验收 |
| 035 | 六种数字变化动效 | `motion/number-transitions` | [配方（完整提示词）](recipes/number-transitions.md) | 文字规则，以实际运行验收 |
| 036 | 三种侧栏层级与连续折叠 | `dashboard-navigation/sidebar-layers` | [配方（完整提示词）](recipes/sidebar-layers.md) | 文字规则，以实际运行验收 |
| — | Bento 组件网格与独立动效 | `design-composition/bento-motion-grid` | [配方与模板](recipes/bento-motion-grid.md) | [完整网格](design-composition.md#bento-motion-grid) |
| — | 清爽蓝白后台、登录与组件动效 | `enterprise-workbenches/clean-admin` | [配方与设计规范](recipes/clean-admin.md) | [页面与组件状态](enterprise-workbenches.md#clean-admin) |
| — | iOS / macOS 玻璃拟态风格 | `glass-materials/ios-macos-glass` | [配方与风格规范](recipes/ios-macos-glass.md) | [浅深主题](glass-materials.md#ios-macos-glass) |

参数是实现起点，按现有组件、主题、字号与设备调整。浮层选型先遵循产品的真实可逆性和保存语义；玻璃与连续圆角在目标浏览器中验证并保留回退。所有效果都需在项目实际状态中核对。
| — | 柔彩圆角后台、紫黄主卡与组件状态 | `enterprise-workbenches/pastel-admin` | [配方与风格规范](recipes/pastel-admin.md) | [浅深工作台](enterprise-workbenches.md#pastel-admin) |

| — | 28项后台视频逐帧组件 | `enterprise-workbenches/admin-video-motion` | [配方](recipes/admin-video-motion.md) | [原像素帧与片段](enterprise-workbenches.md#admin-video-motion) |
