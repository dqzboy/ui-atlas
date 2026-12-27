# UI 参考索引

共 **216 条参考、18 个分类**：180 组组件／状态／设计规则静态参考（缓动、消息气泡、冲击波、卡片删除、连续转场、消息反馈选型、等待状态、镭射卡片、卡片滚动、选择控件选型、景深卡片环、空状态选型、点阵生图入场、悬停延时、浮层边界与 Bento 展示条目另附完整配方）、15 组精选页面／风格图集，11 组文字实现规则（含移动体验、精致入场、布局稳定、文本溢出、流式文字、Agent状态、滚动条、复杂布局、分层波光、数字动效与侧栏层级），以及 10 组独立配方条目；共提供 40 份完整实现配方。相同效果只保留代表图，必要状态和不同页面才使用多图。

新建后台未指定风格时默认采用清爽蓝白后台，完整后台与登录规范见 [清爽蓝白后台配方](recipes/clean-admin.md)，包括布局、主题、组件和动画规则。另可指定 [柔彩圆角后台](recipes/pastel-admin.md)，以紫黄主卡、柔彩指标和白色圆润侧栏建立另一套后台；两套风格分别选用。

玻璃拟态、玻璃效果、磨砂玻璃需求默认采用 [iOS / macOS 玻璃风格](recipes/ios-macos-glass.md)，配方内的浅深材质、组件与交互规范按需读取。

新增卡片材质与网页动效：按需读取 [23 项卡片质感指南](card-craft.md) 或 [20 种动效选型](motion-selection.md)，实现说明与效果图分开使用。

先按名称、意图与关键词筛选，再打开命中条目的“实现步骤”和“验收”，或读取其完整实现配方。按[通用实现与验收规范](implementation.md)确认固定规格、默认起点、适配方式和实测范围。

| 分类 | 条目数 | 按需读取 |
|---|---:|---|
| 弹窗与浮层 | 16 | [overlays.md](overlays.md) |
| 加载与错误页 | 16 | [loading-errors.md](loading-errors.md) |
| 背景特效 | 13 | [backgrounds.md](backgrounds.md) |
| 卡片与表格 | 18 | [cards-tables.md](cards-tables.md) |
| 表单 | 14 | [forms.md](forms.md) |
| 常见动效 | 32 | [motion.md](motion.md) |
| 按钮、状态与选项 | 43 | [buttons-controls.md](buttons-controls.md) |
| Web 微交互 | 10 | [web-interactions.md](web-interactions.md) |
| 移动端交互 | 2 | [mobile-interactions.md](mobile-interactions.md) |
| Dashboard 与后台导航 | 5 | [dashboard-navigation.md](dashboard-navigation.md) |
| 玻璃材质与背景 | 4 | [glass-materials.md](glass-materials.md) |
| 界面排版与细节 | 9 | [interface-details.md](interface-details.md) |
| 企业工作台与业务后台 | 6 | [enterprise-workbenches.md](enterprise-workbenches.md) |
| 数据可视化与数字孪生 | 6 | [data-visualization.md](data-visualization.md) |
| 移动端工作台与服务门户 | 3 | [mobile-workbenches.md](mobile-workbenches.md) |
| 文档与帮助中心布局 | 1 | [documentation-layouts.md](documentation-layouts.md) |
| 文字特效 | 13 | [text-effects.md](text-effects.md) |
| 页面与演示设计 | 5 | [design-composition.md](design-composition.md) |

## 查找与查看

```bash
python3 scripts/find_reference.py "长按确认"
python3 scripts/find_reference.py "文字镂空"
python3 scripts/find_reference.py "PPT"
python3 scripts/find_reference.py "动画节奏"
python3 scripts/find_reference.py "卡片删除"
python3 scripts/find_reference.py "布局偏移"
python3 scripts/find_reference.py "文本溢出"
python3 scripts/find_reference.py "033"
python3 scripts/find_reference.py "数字动效"
python3 scripts/find_reference.py "侧栏层级"
python3 scripts/find_reference.py "Agent状态"
python3 scripts/fetch_media.py text-effects/text-mask
python3 scripts/fetch_media.py loading-errors/loading-button --media images
```

- 布局稳定性与文本溢出等文字规则直接读取配方，无需下载媒体。
- 组件与文字特效的原片截图随包提供，其他页面图片按需下载并校验 SHA-256，重复使用读取缓存。
- 静态图显示构图与状态；触发、路径、速度、焦点、请求和响应式行为在真实项目中验证。5 份配方另有精选连续片段。
- [40 份质感配方](craft-recipes.md) · [机器索引](catalog.json) · [图片清晰度](media-quality.md) · [技能说明](../SKILL.md)
