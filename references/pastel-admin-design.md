# 柔彩圆角后台：视觉、布局与主题

**视频更新入口：**先按[28项视频合同](admin-video-motion.md)查重并读取对应动作细则；实际布局尺寸优先，禁止照搬放大演示。蓝白侧栏使用[蓝渐变选中、独立浅色hover与平滑滑动](admin-sidebar-motion.md)，其余风格壳层保持。

非重叠组件再读[保留源码合同](admin-lumen-motion.md)，默认直接读取源码，参考浏览器按需；本页继续约束对应业务及可访问性。

仅用于 `enterprise-workbenches/pastel-admin`。先读[配方](recipes/pastel-admin.md)。本页固定该风格的视觉基准；下面的断点与页面尺寸是管理后台补充设计，可随真实内容按明确条件调整。变更前先说明会影响整体一致性的偏离。

同时执行[精细化实施与验收](admin-precision.md)：逐组件明确参数、状态和测点，运行代表页校准后逐页检查；不能把“紫黄圆角相近”当成完成标准。共用规范约束实施精度，本页仍独立决定柔彩视觉值。

## 1. 风格辨识与隔离

| 项目 | 柔彩圆角 | 清爽蓝白（不要混用） |
|---|---|---|
| 工作区 | 中性浅灰 | 浅蓝 |
| 重点 | 紫色主卡＋黄色胶囊操作 | 蓝色渐变主操作 |
| 指标 | 蓝／绿／粉／奶油实底＋深字＋小图表 | 四色渐变＋背景线框装饰 |
| 侧栏选中 | 柔彩本身淡紫面／紫字，复用连续滑动机制 | 蓝渐变白字、独立浅色hover；两套壳层不混用 |
| 卡片入口 | 黑圆、完整斜向箭头 | 半透明圆、旋转细chevron |
| 顶栏 | 标题／问候＋胶囊搜索＋紫主动作 | 面包屑、快捷搜索、状态与账户组合 |

在目标项目的主题根节点或风格模块使用 `data-admin-style="pastel"` 隔离变量。不要全局覆写所有button、input、SVG、dialog；支持多套样式的代码也只让选定的一套管理当前壳层。用户选另一种后台风格意味着生成时选型，不自动添加运行时切换和数据迁移。

## 2. 色板与表面

以下以 `--pa-*` 表示风格 token，可映射到项目现有命名。

| Token | 浅色 | 用途 |
|---|---|---|
| bg | `#f5f5f5` | 工作区，不能偏蓝 |
| surface | `#ffffff` | 侧栏、卡片、搜索、弹窗 |
| soft | `#f4f4f7` | 次级胶囊、图标底座、轻悬停 |
| ink | `#111114` | 标题、数据和主要文字 |
| ink-2 | `#55555f` | 正文和次级文字 |
| muted | `#8b8b95` | 装饰性辅助信息，不作白底小字号的关键标签 |
| line | `#ededf1` | 弱分隔线；字段边界可用 `#d9d9e1` |
| primary | `#7b60ed` | 紫主卡和主按钮 |
| primary-hover | `#7054df` | 白字按钮hover，保持文字对比 |
| purple-soft / purple-ink | `#efeafd` / `#5b41d6` | 当前侧栏／标签 |
| yellow / yellow-ink | `#fbd34d` / `#3d3200` | 紫卡上的暖黄行动按钮 |
| tile-blue | `#e4f2fe` | 浅蓝指标 |
| tile-green | `#eaf6d6` | 浅绿指标 |
| tile-pink | `#ffeced` | 浅粉指标 |
| tile-cream | `#ffefd8` | 奶油指标 |
| danger | `#c93d35` | 危险操作文字；错误底 `#ffe4e1` |
| success | `#197a44` | 关键成功文字；底 `#e3f6e9` |
| warning | `#875600` | 关键警示文字；底 `#ffeccc` |

颜色角色固定，具体KPI与业务绑定。红绿不能成为唯一状态信息。小字号重要标签用ink-2或更深，不能照搬浅灰导致看不清。大标题和按钮也实测对比；紫底白字不再叠透明白蒙层，hover不变淡到失去对比。浅柔彩卡默认使用ink，不因hover或选中改成白字。截图中的波浪只占卡片底部，文字与波浪区域的配色成对切换，不让白字悬在浅蓝空白处。

### 深色独立映射

```css
[data-admin-style="pastel"][data-theme="dark"] {
  color-scheme: dark;
  --pa-bg: oklch(.165 .018 293);
  --pa-surface: oklch(.215 .024 293);
  --pa-soft: oklch(.265 .026 293);
  --pa-line: oklch(.295 .024 293);
  --pa-ink: oklch(.955 .008 293);
  --pa-ink-2: oklch(.8 .016 293);
  --pa-muted: oklch(.66 .02 293);
  --pa-purple-soft: oklch(.33 .085 290);
  --pa-purple-ink: oklch(.83 .1 290);
  --pa-tile-blue: color-mix(in oklab, oklch(.74 .12 245) 21%, var(--pa-surface));
  --pa-tile-green: color-mix(in oklab, oklch(.78 .15 150) 19%, var(--pa-surface));
  --pa-tile-pink: color-mix(in oklab, oklch(.74 .14 20) 20%, var(--pa-surface));
  --pa-tile-cream: color-mix(in oklab, oklch(.82 .13 80) 18%, var(--pa-surface));
}
```

旧浏览器需要回退时提供经检查的实色，不能回退到浅色卡。深色的指标大数字可用对应亮蓝／绿／珊瑚／金色，正文仍用ink；黄色按钮始终深字。普通卡只有极弱顶部亮边，禁止厚紫框、发光阴影和把浅色整图反色。深色菜单用soft形成层级，边界用line。主题偏好持久化；初始化在首帧前确定，不能先白闪再黑。

## 3. 字体、图标、圆角

- 拉丁正文优先 Plus Jakarta Sans；中文使用 `PingFang SC / Microsoft YaHei / system-ui`，无可用字体时系统回退。只有目标项目已具备或已合法引入字体才使用，字体文件自行按许可管理；技能不捆绑字体和外部加载器。字体加载不能阻塞首屏或造成布局跳变。
- 品牌、紫主卡短标题、精选卡短标题／展示数字及主卡仪表数值可用 Bagel Fat One 的圆润展示字；中文用600–700系统字，不伪造中文显示字体。展示字仅限这些展示槽位，不能覆盖菜单、普通指标、表格、按钮、交易金额和长正文。不能把整个后台变成卡通字体。

| 角色 | CSS字号／行高／字重 |
|---|---|
| 页面问候标题 | 30／1.15／400，重点词700；手机24 |
| 主卡短标题 | 34–40／1.1／400展示字；中文32／1.25／700 |
| 品牌 | 22／1.2／展示字或700 |
| 卡片标题 | 16／24／600 |
| 指标大值 | 26–32／1.15／700，等宽数字 |
| 正文 | 14／1.45／400 |
| 菜单 | 13.5／20／500，选中600 |
| 按钮 | 13–14／20／600 |
| 辅助／标签 | 12／18／400–500，状态标签600 |
| 输入 | 桌面14／20／400；手机至少16／24 |

SVG图标同一家族、20×20、线宽1.75–2、`display:block; flex:none`，槽位用grid/flex水平垂直居中。别用字形箭头、emoji当通用界面图标；品牌演示可用自绘几何形。每个主要菜单选独立语义（概览网格、项目文件夹、报表柱图、人员双人、记录时钟、设置齿轮）；同一语义跨页保持一致。图标与文字gap8–10。卡片24圆角，嵌套块18，图标底座12，状态标签7，按钮／输入和搜索用胶囊。普通卡不叠大阴影；仅精选卡、菜单、模态使用浮层阴影。

## 4. 桌面壳层与工作台

- 默认桌面 `padding:20px; gap:20px; grid-template-columns:228px minmax(0,1fr)`，工作区占满可用宽度。大屏可给内容统一上限1600并整体居中；顶栏、主卡、下方图表／表格的左右边界共用容器，不每区单设max-width。
- 侧栏白色24圆角，内距16px 12px，保持整列高度；品牌40高与下方导航间隔14。分组标题9.5–11、字距.08em，和前一组间隔14；普通行34，行间4，主要触摸模式44。选中保留本风格淡紫面／紫色前景，复用连续滑动机制，不加蓝白壳层的彩色分组竖线。
- 侧栏底部可放紫色容量／配额小卡（18圆角、14内距、8高进度条、黄按钮），必须对应真实业务。不适用时放紧凑账户卡或不显示，不复制磁盘清理功能。短屏先保导航可达，小卡移至对应业务页，不挤扁菜单。
- 顶栏无额外白色大容器，标题、伸展的胶囊搜索、紫主操作及圆形账户／主题在同排中心对齐。搜索最小220；不足时换下一行，不压缩标题。搜索框高44、左右16、图标20，清除与过滤按钮有独立可点区域；只有现有命令搜索模式才加快捷键。不擅自引入大搜索弹窗。
- 信息提示条在顶栏下20处，白面24圆角、16内距、语义色42图标、标题14.5／600和辅助13。1–2个克制动作靠右，手机下排；无相关通知时不占空位。
- 主栅格12等列、gap20。工作台：主卡8列／精选详情4列；主卡下面四指标占8列且每卡等宽；精选卡跨这两行。下面三组各4列；某组两张短卡用20垂直gap，不能两个外框挨着。业务不需要精选卡时改为主卡满宽，指标独占下一行，不能保留空列。
- 紫主卡28×30内距、标题与说明10、说明与动作20，右侧176宽半环／业务图示。软圆装饰透明白8%，从卡边裁出，不覆盖标题或数据；装饰 `pointer-events:none; aria-hidden`。主要动作黄胶囊，次动作紫底白线；主卡最多一个主操作，文字按真实业务改写。
- 四柔彩指标至少150高、16内距；顶部名称14／600，中部50–60高小图表，底部26–32大值及12说明。数字不得与箭头或图形重叠；单位12–14。图表可为波浪、折线、半环和数字组合，但都绑定实际指标，不能每卡复用同一装饰。
- 精选卡14内距，内部高160左右的暖色内容图块20圆角，下面标题22–24、说明14、状态标签与等宽外描边动作。只能展示用户需要的业务对象；展示字体非必需。图像没有来源时用自绘几何／业务图表，不擅自拉外部图片。

### 等高与密度

所有卡默认22内距，标题与内容16，子区12，列表行间8，页脚前16，内容距任何卡边至少16。外框等高依靠grid stretch、内部flex，不能靠巨大固定min-height。左列表长而右图表短时：先用同语义小计／图例／时间范围补足有用信息，再增大可读的图表区；仍无法合理填充时改独立行或对短卡分组。不要加假任务、无意义说明或夸大圆环塞满。

三环＋柱图组合使用明确标题行、图例和实际绘图区：环直径72–96、组间16–24，圆环下标签8；柱图高度180–240且左右轴距满足完整文字。卡内可消除的空白不得超过邻区常规gap的2倍；若业务必须留白，说明用途，不通过均匀分散把空洞藏到四边。上下两卡至少16，桌面默认20；内部相邻输入至少12。卡片底部不贴边，也不把所有页脚推到远离内容的位置。

## 5. 响应式与移动补充

响应式基于可用内容宽度，不把“收起侧栏”误当手机：内容≤1040时改6列，主卡／四指标各整行，业务两组并排；≤760指标2×2；≤620业务单列，图表移到主卡文字后或摘要化，保留全部数值访问。没有container query时用等效媒体查询。

视口≤960启用独立移动导航抽屉，桌面228／72侧栏不占内容宽度；移动顶栏只放菜单、短标题、主题／账户，搜索另行满宽。抽屉宽 `min(304px,100vw - 32px)`、不透明surface、头体脚分离、单层黑色遮罩约24%，240ms淡入／退出；关闭按钮44可点、图标20、无常驻边框／外框。保持焦点困住、背景inert、关闭返回入口。退出结束再卸载遮罩，不能灰底闪一下、关闭动画中透出下层。

手机页面左右16、区块gap16、卡内16–20，按钮及输入至少44，表格局部横滚／语义卡片化，不能隐藏关键字段。两列指标最窄可用列宽132，放不下则一列。顶部和下方内容边界相同；安全区加在底部操作，页面不整体横滚。抽屉与账户菜单不超出视口，键盘弹起时只滚动可视区，不放大登录卡、不禁用户缩放。

只改移动端时规则必须放在对应断点或移动组件内，桌面尺寸、图标和动画原样保留。至少实测320、390、768、960、1440及短屏；触摸模拟不等于真机通过。

## 许可说明

部分主题色值与几何基准依据 Sweepy 的 MIT 许可源码整理（核对版本 `1c6b670c65f1226dde0bc07cc66e22c894d9dbc5`）；本技能的后台页面规范和虚构参考图独立编写／绘制，不包含原应用运行代码或字体文件。主题映射改写保留以下许可声明：

```text
MIT License

Copyright (c) 2026 Ankit Aglawe

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
