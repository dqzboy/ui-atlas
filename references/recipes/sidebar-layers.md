# 036 · 三种侧栏层级与连续折叠 / Sidebar Layers

用于在现有产品中选择Floating悬浮、Divided分隔或Inset内嵌的导航层级，再据此安排表面、边界、折叠、第二面板与手机入口。先判断页面内容与侧栏谁处在上层，而不是只给灰色侧栏换色。本条编号为库内续号。

保留已有导航项、顺序、名称、图标、路由、权限、主题和字体；修改一次共享壳层，不逐页重做。已有明确选择与范围授权就沿用；缺少样式／折叠结果／修复范围时按完整提示词逐项确认。整理本技能不授权变更用户的其他项目。

## 与默认后台的适用边界

**通用结构配方不覆盖已确定的设计系统。**采用[清爽蓝白后台](clean-admin.md)时，仍使用232px实际侧栏、桌面36px折叠按钮、[侧栏尺寸／彩图标／选中材质／折叠间距](../admin-components.md#clean-admin-sidebar)、[用户偏好记忆](../admin-components.md#clean-admin-sidebar-persistence)、[移动抽屉](../admin-mobile.md#clean-admin-mobile-drawer)与现有动效；不能把本配方的240px、全36px行高、灰色当前项、560–600ms时长、768断点或分组标题保留高度批量覆盖上去。

特别地，蓝白后台收起时分组标题／竖线及空标题行必须消失，不能采用Divided示例“标题淡出仍占高”。手机继续模态抽屉与260ms单层遮罩，不自动换底栏或把整页滑走；移动修改按[桌面保护](../admin-mobile.md#clean-admin-desktop-guard)回归。只有用户明确选择新的结构／交互模式时，才在获选范围做相应调整，保留现有安全和业务契约。

## 诊断与层级选型

| 结构 | 适合的主要内容 | 层级与边界 | 折叠与第二面板 |
|---|---|---|---|
| Floating悬浮 | 可平移／缩放且内容铺满的画布、地图、流程、图像编辑 | 侧栏浮在页面上；有同色内容经过下方时才用必要轻影 | 收为原角落标题条，页面位置／缩放不变；第二面板在对侧 |
| Divided分隔 | 密集表格、控制台、收件箱、代码 | 同一平面、同底色、一条1px分隔 | 收为图标轨道；第二面板是第三列与一条分隔 |
| Inset内嵌 | 列表＋详情、文档＋对话、看板＋运行记录 | 侧栏是地面，页面是其上的卡；侧栏自身无额外边 | 页面滑至离窗8px覆盖侧栏；第二面板是一张相邻卡 |

通常一个产品保持一种主结构；全窗编辑器可以使用明确局部变体。内容符合两种时优先成本／占地较小的Divided，但不强改既有清晰结构。Floating不能盖住表格首列或正文。先列壳层、全部页面类型、现折叠行为、按钮位置、刷新记忆、第二面板和移动问题表，再给理由与范围。

## 默认几何与连续折叠

- 示例桌面侧栏240px，行／按钮／字段／Logo行高36px、图标18；按现有spacing scale取相邻档位并保留关系。边缘距离对称，同心嵌套内圆角约外圆角减gap、示例下限4；不是所有独立控件都要强行同心。窗口28：Inset距窗8时页圆角20，页内按钮再内缩8时圆角12；Floating距窗12时面板16、行内缩8时行圆角8。
- Inset卡间与距窗示例都为8。优先一种分隔手段：同层可用1px线或填充差别，避免重复厚边／重底／重影；现有控件必要边界与焦点不得删。侧栏中部独立滚动、Logo和控制在头、账户在底，不遮末项。
- Divided示例轨道68px（图标中心距窗34px×2），图标折叠前后x／y不动；此模式可让标题淡出保留高度以锁住图标坐标，不能与蓝白后台收起清空标题占位规则混用。Floating页面不缩放／重心漂移；Inset侧栏保留原位置，由页面覆盖并淡退。
- 折叠按钮保持同一个稳定节点、同一高度，只移动到目标位置；焦点不中断、不重绘另一个按钮冒充连续。示例560–600ms、cubic-bezier(.32,.72,0,1)，标签收起前半退、展开后半入，快点可从当前帧反向；既有后台动效优先。内容内壳保持完整宽度，外壳裁切，标签不压缩换行。
- 重表格／图表不在每帧重排；先算终态尺寸并按现有FLIP／合成能力处理，最终用真实布局接回，不临时缩放文字、模糊正文或产生错位命中区。ResizeObserver和动画回调需取消过期状态。

## 第二面板、偏好与手机

第二面板默认宽288–328px；正文将小于约560px时，同次运动临时折侧栏，仍不足则覆盖式打开，不能把首列挤成半个字。列表源项保持真实标记，低优先列按已有响应式策略让位且完整信息仍可达。保存“用户偏好”“空间临时折叠”“面板打开前状态”分别管理：自动折叠可在面板关闭时恢复，用户手动收起不能被恢复逻辑展开。

首帧按用户有效偏好绘制、加载不播放折叠动画；存储失败保留可用默认值。窄窗自动折叠不覆盖桌面偏好，恢复宽窗回到用户选定状态。按钮aria-expanded与实际开关一致，导航landmark有名称，当前链接aria-current，隐藏标签仍有可访问名称；快捷键先查冲突，不覆盖编辑器加粗。

通用手机起点约768px，仅在没有既有断点时采用。频繁切换的少数主区可建议底部Tab栏，最多约7链接可建议84%屏宽／最大360px模态抽屉，更多分组可建议整屏菜单；这是**交互模式选择**，不能按链接数量偷偷重做既有导航。整屏菜单示例页向右移、菜单.72→1、680ms，固定Logo与菜单按钮同位转换；用户未选不实施。

手机行至少44px、避安全区、选中导航后关闭。系统返回优先关闭已有导航层，沿用宿主返回栈而不是插多条空历史或新增边缘滑动抢系统手势。模态时背景inert／锁滚动、焦点限制在菜单，Esc／关闭和退出后焦点恢复；减弱动态150ms淡变或立即切换，RTL同步镜像位置、方向、箭头与布局，不能只换键盘方向。

## 外观可选项与验收

完整提示词第7节只是缺省外观参考，不覆盖已稳定风格；结构变更与文字／表面调整分别报告。示例行14px／500、组标题12px／500、品牌16px／600、计数12px／600，图标距文字9，计数20px高／圆角6；蓝白后台继续专用12px／550菜单与蓝色高光选中面。正常／弱文字对所在背景足够清楚，细边不是重复线框，暗色层级仍可辨。

在表格、表单与最密集页面的1440／1024／390宽检查：键盘快速开合10次、途中反向、折叠刷新、长标签和长菜单、第二面板边界、角距／半径、主题、RTL、读屏和减弱动态。按所选模式检查图标静止／页面静止／按钮节点稳定，不把一种结构的行为当另一种的缺陷。表格列与操作不被剪半，手机导航不遮关闭和末项。交付“原问题／实际修改／位置／保留原因／实际验收”表；未运行的场景明确说明。

## 完整实现提示词

以下保留完整提示词。数字和外观均是可适配默认值，使用时按上方范围与现有授权执行。

```text
Rework the sidebar in my product. Most are a grey column with a border, whatever the page beside them holds; they jump when folded and are an afterthought on a phone. Decide one thing first: which layer is on top, the sidebar or the page? That answer sets its surface, its edges, how it folds and how a second pane opens. There are three: Floating (the sidebar lies on the page), Divided (both share one level) and Inset (the page is a card on top of the sidebar's ground).  Work only on my product, with what it already has. This is a change to my code, not a demo or a redesign: - Keep my navigation items, their order, names, icons and routes. Use my components, colours, fonts and tokens; no new dependency unless I ask. - Change the shared layout once, not each page. - The values below come from a working demo at desktop size. They are defaults; where my product has a spacing or radius scale, use its nearest step and keep the relations.

0. Look first, then ask - Find the layout that holds the sidebar, every page inside it, and what each page is: a canvas, a table, a form, a document, a dashboard, a list with a detail. - Note how it folds now, where the fold button goes, what the page does meanwhile, whether the state survives a reload, how a detail opens, and what happens on a phone. - Report in a few lines: what is there, which of the three you suggest and why, and the faults you found from section 8. - Then ask me, one at a time, with the recommended answer marked: 1. Which of the three. 2. What folding leaves: icons, a title bar or nothing. 3. Which faults to fix. Change only what I approve.

1. Which layer is on top Judge by what fills most pages, not by taste. One product uses one style; a full-window editor inside it may use Floating. - Floating, sidebar on top: content that runs edge to edge and is panned or zoomed, such as a canvas, a map, a flow or an image editor. Not for tables, forms or text: it covers their first column. - Divided, one level: dense pages read edge to edge, such as tables, consoles, inboxes and code. One 1px line does the separating; both sides keep the same background. - Inset, page on top: work that opens side by side, such as a list with a detail, a document with a chat, a dashboard with a run. The sidebar has no edge of its own; it is the ground, and the page is a card on it. If two fit, take Divided: it costs the least space.

2. Geometry - Sidebar 240px wide. Rows, buttons, fields and the logo are all 36px high with 18px icons, so everything lines up on one grid. - What sits in a corner keeps the same distance to both edges, and inner radius = outer radius - gap. Window 28: with a 16px gap, a row or button is 12; Inset, page 8px from the window is 20, and a button 8px inside it 12; Floating, panel 12px from the window is 16, and a row 8px inside it 8. If the result is below 4px, use 4px. - Inset: the gap between two cards equals the gap from a card to the window (8px). - Separate with one means: a 1px line or a change of fill. No shadow under a sidebar, no border and fill together. Add a soft shadow to a Floating panel only when what passes under it has the same colour as the panel. - The sidebar scrolls by itself. Logo and fold button stay at the top, the account at the bottom.

3. Folding - Floating folds into a small title bar in its own corner: logo, the name of what is open, fold button. The page does not move, resize or re-centre. - Divided folds into a rail of icons. Rail width = 2 x the distance from the window's edge to an icon's centre (34px, so 68px). Then every icon stays exactly where it was, across and down: group titles fade but keep their height. - Inset folds by the page sliding over the sidebar until it is 8px from the window. The sidebar stays where it is and fades. - The fold button is one element that is always there. It keeps its height and only slides sideways to its new place; it is never redrawn elsewhere, so the eye can follow it and keyboard focus stays on it. - 560-600ms on cubic-bezier(0.32, 0.72, 0, 1): quick to leave, long to settle. Labels fade out in the first half when folding and come in during the second half when opening. A press midway turns round from where it is. - The sidebar's contents keep their full width inside a clipped box, so labels never wrap or squeeze. If the page is heavy (charts, long tables), lay it out once for the final width instead of on every frame. - On the rail, each icon shows its name on hover and on keyboard focus, a count becomes a dot, and a nested group opens beside it.

4. A second pane - Divided: a third column behind another 1px line. Inset: a second card. Floating: another panel on the opposite side. - 288-328px wide. If the page would drop below about 560px, fold the sidebar in the same movement; if that is still too narrow, the pane covers the page instead of squeezing it. - A sidebar the product folded comes back when the pane closes. One that I folded stays folded. - The row that opened the pane stays marked. As the page narrows, the least important columns go first; nothing is cut in half.

5. On a phone (under about 768px) None of the three fits beside a page here. - A few main sections that people switch between all the time: a tab bar at the bottom, and no sidebar. Suggest this first when it fits. - Up to about seven links: a drawer, 84% of the screen and at most 360px, over a dimmed page. The strip left in view shows where you are and closes it. - More links, or groups: a full-screen menu under the page. The page slides off to the right like the cover of a slider phone (680ms, same curve) while the menu grows from 0.72 to 1. Logo and menu button hold still, and the button turns into a close button in the same spot. - Rows 44px high. Keep clear of the safe areas. Choosing a link closes the menu. The system's back gesture closes it first; do not add an edge swipe that competes with it.

6. State and access - Remember folded or open for each person, and draw the first frame that way: no flash of the other state and no animation on load. - When the window gets narrow, fold by itself; when it widens again, go back to what the person had chosen. - One keyboard shortcut to fold, shown in the button's tooltip. Check that it is free: Cmd/Ctrl+B is bold in any text editor. - The sidebar is a nav landmark with a name; the current page has aria-current="page"; the fold button has aria-expanded. Labels hidden by folding stay available to screen readers. - An open drawer or menu holds keyboard focus, closes on Esc and gives focus back to its button; the page behind cannot be scrolled or reached. - Reduced motion: a 150ms fade, no sliding or scaling. Right-to-left languages mirror everything.

7. Look, for reference only None of this is required, and section 8 does not check it. If my sidebar has a settled look, keep it. Where it has none, or something reads badly, start from these, in my own tokens. List such changes apart from the structural ones, so I can take either alone. - Text: rows 14px at weight 500; group titles 12px at 500; product name 16px at 600; counts 12px at 600. Labels sit 9px after the icon. Icons are one line set with one stroke width. - Three greys do the ranking: the current page and product name darkest, other rows a step lighter with their icon in the same colour, group titles and hints lightest, still at 4.5:1 against what is behind them. - Rows stack with no gap. A group title takes 32-36px, and that is all the space between groups; no lines between them. - Current page, one signal. Floating: a pale tint of my brand colour with brand-coloured text. Divided: a light neutral fill (#efeff3 on white) with dark text. Inset: a white row on the grey ground with brand-coloured text. No bar at the side, no bold. - Surfaces stay close. Floating: a white panel, a 1px line (#dfe1ea), the canvas a touch darker (#f8f9fc). Divided: white on both sides, line #e8e8ee. Inset: ground #f3f3f7, page white with a 1px line (#e3e3ea). - Counts: 20px high, radius 6, at the right end of the row, neutral; a tint only for what needs attention. - Account: a 36px round avatar, name over role, at the bottom on the same left edge as the rows. - Not in the demo, so judge by eye: hover is about half the strength of the current page's fill, keyboard focus is a 2px ring inside the row, and in dark mode the upper layer is the lighter one.

8. Check, and show me the result Go through these on a table, a form and the densest page, at 1440, 1024 and 390px wide: - Fold and open ten times quickly from the keyboard: no icon moves in Divided, the page does not move in Floating, no label wraps, the button stays on its line. - Reload while folded: no flash. - Open a detail with the sidebar open: the page stays at least 560px wide or is covered, never squeezed. - Corners: measure each gap and radius against section 2. - Keyboard only, a screen reader, reduced motion, light and dark, the longest item name, and a list long enough to scroll. Give me one table: what was wrong, what you changed, where. List anything you left alone and why.
```

关联：[后台导航](../dashboard-navigation.md)、[蓝白后台](clean-admin.md)、[015连续转场](continuous-transitions.md)、[023移动体验](mobile-web.md)。文字配方不新增媒体，不以静态图证明折叠、刷新或焦点行为。
