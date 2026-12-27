<p align="right">
  <a href="README.md">English</a> | <strong>简体中文</strong>
</p>

# UI Atlas

给 AI 编程助手用的 UI 参考技能，帮助你把“让按钮更有手感”“加一点动效”“优化后台布局”等想法，落成具体的界面与交互。

内置 **216 条参考、18 个分类**，覆盖常用组件、交互动效、页面布局、材质与排版。提供精选参考图和文字实现配方，帮助 AI 选择合适的方案，在现有项目中实现并核对效果。

新建后台管理系统且未指定风格时，默认采用[清爽蓝白后台](references/recipes/clean-admin.md)，包含登录、布局、按钮与组件动效。也可指定 [柔彩圆角后台](references/recipes/pastel-admin.md)，采用紫黄主视觉、柔彩指标卡与白色圆润面板。

<table>
  <tr>
    <td width="50%" align="center">
      <a href="assets/details/enterprise-workbenches/clean-admin-overview.webp"><img src="assets/details/enterprise-workbenches/clean-admin-overview.webp" alt="浅色后台：侧栏、顶部栏、四色指标卡与工作台" width="100%" /></a>
      <br /><sub>浅色模式</sub>
    </td>
    <td width="50%" align="center">
      <a href="assets/details/enterprise-workbenches/clean-admin-overview-dark.webp"><img src="assets/details/enterprise-workbenches/clean-admin-overview-dark.webp" alt="深色后台：侧栏、顶部栏、四色指标卡与工作台" width="100%" /></a>
      <br /><sub>深色模式</sub>
    </td>
  </tr>
</table>

<p align="center">
  <img src="assets/details/enterprise-workbenches/clean-admin-interactions.webp" alt="后台动效参考：报告卡连续切换、清单补位和热力图展开" width="100%" />
  <br /><sub>报告卡切换 · 清单补位 · 热力图展开</sub>
</p>

[34 项可操作参考](references/templates/clean-admin/index.html) · 下载 HTML 后在本地浏览器打开。

<p align="center"><sub>柔彩圆角后台</sub></p>
<table>
  <tr>
    <td width="50%" align="center">
      <a href="assets/details/enterprise-workbenches/pastel-admin-light.webp"><img src="assets/details/enterprise-workbenches/pastel-admin-light.webp" alt="柔彩圆角后台 · 浅色" width="100%" /></a>
    </td>
    <td width="50%" align="center">
      <a href="assets/details/enterprise-workbenches/pastel-admin-dark.webp"><img src="assets/details/enterprise-workbenches/pastel-admin-dark.webp" alt="柔彩圆角后台 · 深色" width="100%" /></a>
    </td>
  </tr>
</table>

要求玻璃拟态、玻璃效果或磨砂玻璃时，默认采用 [iOS / macOS 玻璃风格](references/recipes/ios-macos-glass.md)，内置材质、组件与动效规范，并附浅深高清参考。

<table>
  <tr>
    <td width="50%" align="center">
      <a href="assets/details/glass-materials/ios-macos-glass/light.webp"><img src="assets/details/glass-materials/ios-macos-glass/light.webp" alt="浅色玻璃风格：磨砂菜单、圆角确认弹窗、工具按钮与连续尾尖气泡" width="100%" /></a>
      <br /><sub>玻璃风格 · 浅色模式</sub>
    </td>
    <td width="50%" align="center">
      <a href="assets/details/glass-materials/ios-macos-glass/dark.webp"><img src="assets/details/glass-materials/ios-macos-glass/dark.webp" alt="深色玻璃风格：磨砂菜单、圆角确认弹窗、工具按钮与连续尾尖气泡" width="100%" /></a>
      <br /><sub>玻璃风格 · 深色模式</sub>
    </td>
  </tr>
</table>

## 安装

直接告诉你的 AI 编程助手：

```text
帮我安装 ui-atlas 这个 skill：github.com/dqzboy/ui-atlas
```

也可以运行：

```bash
npx skills add dqzboy/ui-atlas
```

## 使用

安装后，在需求中加上 `使用 $ui-atlas`，说明要改的界面和期望效果即可。

**选择后台样式**

```text
使用 $ui-atlas，以柔彩圆角后台风格创建管理系统，包含深色模式与手机适配。
```

可选：**清爽蓝白（默认）** · **柔彩圆角（可选）**。

**调整组件细节**

```text
使用 $ui-atlas，让现有按钮更有点击手感。
按下时轻微下沉，阴影同步收拢，保持现有按钮尺寸和主次层级。
```

**添加交互动效**

```text
使用 $ui-atlas，为推荐套餐卡片添加沿边框移动的流光。
保持卡片内容不变，动效克制，并检查实际效果。
```

**优化页面布局**

```text
使用 $ui-atlas，优化这个后台首页的信息层级。
突出核心指标和待办任务，保留现有业务功能，并适配窄屏。
```

## 参考内容

- **基础组件**：按钮、表单、卡片、表格、浮层、加载与错误状态。
- **交互动效**：滚动、拖拽、磁吸、回弹、错峰、流光、文字与背景效果。
- **页面布局**：Dashboard、清爽蓝白后台、柔彩圆角后台、企业工作台、移动服务门户、文档中心，以及官网与演示页面的设计方法。
- **质感细节**：卡片材质、统一图标、圆角、阴影、中英文排版，以及 [40 份实现配方](references/craft-recipes.md)。

查看 [全部参考](references/index.md) · [技能说明](SKILL.md)
