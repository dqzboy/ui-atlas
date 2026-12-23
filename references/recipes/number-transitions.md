# 035 · 六种数字变化动效 / Number Transitions

用于余额、总计、数量、点赞、统计与倒计时的真实可见更新。按变化来源、方向、频率与格式选择Odometer、Count up、Slide、Pop、Blur morph、Flip或不动，不给所有数字套从0递增。静止外观、字体、数据精度、货币、单位和业务行为沿用目标项目。本条编号为库内续号。

## 先诊断，再按已选范围实现

列出实际数字位置、改变来源（点击／服务端／计时／筛选／首次加载）、频率、增减范围、现格式、现动画、建议效果及原因。检查当前共享formatter、字体数字特性、框架与动画、无障碍和减少动态处理。已有明确授权沿用，不重复确认；未选的数字范围与调参面板按完整提示词逐项确认。只改目标项目共享组件及调用处，不在skill创建演示工程或安装动画库。

[蓝白后台](clean-admin.md)的字体、字号、KPI布局与[数字基线](../admin-components.md#clean-admin-information-layout)优先；不因本条把所有数字放大加粗、换成等宽代码字体或改卡片尺寸。已有计数器动效按本条诊断复用，不叠第二套动画。

## 六种效果与停止条件

| 效果 | 适用变化与默认节奏 | 实现要点 |
|---|---|---|
| Odometer机械滚数 | 外部到达、增减本身重要的余额／总额；700ms、逐位45ms错峰 | 低位先动、右端位权稳定key，只动改变位；增减映射滚动方向、不逐个跑全部中间数，单列不满一圈；上下18%软mask，back-out c=.66 |
| Count up递增／递减 | 同组报告首次显现或范围切换；1200ms expo-out | 首次选择该效果才从0；以后从当前显示值起，数字／条／环同曲线与同一时间基准，每帧按原精度格式化 |
| Slide上下滑入 | 用户步进数量及受影响合计；380ms standard | 增加向上、减少向下，位移为承载槽高度70%、blur2px；旧值前60%退、新值20–80%入，数量与合计同步 |
| Pop轻弹 | 用户点赞／投票；420ms，轮廓600ms | 图标峰值1.3、数字1.21；外部变化只弹数字；颜色直接切，原轮廓扩至2.1并淡退／减半线宽，不加光晕 |
| Blur morph格式变换 | 9,999→10K、59s→1m等格式结构变化；460ms | 新旧值同中心，旧缩至.94、新从1.06回1，blur6px；各约2/3时长、重叠一半；不要强行逐位对齐 |
| Flip翻页 | 以时间流逝为重点的大倒计时；每秒一次、560ms | 上半旧数0→−90°、下半新数90→0°，perspective300，back-out c=.45；只翻改变位，静态两半与运动两瓣不露空 |
| 无动效 | 每秒数次的速度／毫秒计时、大表格、密集列表、一般首次渲染与重新进入视野 | 直接显示真实最终值与合适等宽数字；隐藏标签页停止动画并提交最终显示值，不补播历史 |

默认ease-out为cubic-bezier(0,0,.2,1)、standard为cubic-bezier(.4,0,.2,1)。其他完整曲线、透明度区间及调参范围见文末。默认总稳定时间约不超过1.2s，逐位错峰计入总时间；很长数值需压缩错峰或用静态回退。所有数字立即可操作，不等待动画后才提交。

## 数据、格式、布局与中断

- **真实值与显示值分离。**业务计算、提交、比较、复制和倒计时依据真实原值；动画中间值只用于表现。金额保留现有最小单位／十进制精度，不由浮点插值回写订单。未知／无数据不是0，变化量为0不重播。倒计时按截止时间与时钟差计算，不用逐秒减一累计后台暂停误差。
- **使用现有平台formatter。**Web按Intl.NumberFormat／formatToParts或项目等价方式取得本地化部分；不手工拼千分位。稳定的符号、分隔、小数点、单位不随数字滚动；新增／消失的分隔与位数明确开合，负号、货币或单位实际变化时也必须更新。compact格式／复数／单位结构变动转Blur morph，不能保留过时单位。位权按数字部分及小数位关联，不按整串字符下标重建。
- **等宽与比例数字有明确例外。**一般数字用tabular-nums并核对字体真实支持、font简写不重置；Odometer按完整提示词使用proportional-nums及逐列实测宽度，不把这一例外套到表格。列宽变化与位置mask都不裁字，基线／单位和周围控件保持原档位。
- **宽度变化是连续且局部的。**先测格式化终值，不在每帧反复读写全页面布局。可预留合理宽度稳定外部布局；必须按内容收宽时，只在数字内壳连续协调宽度，让邻项平滑让位，不跳、重叠或挤出按钮。完整提示词的宽度动画是“只用transform／opacity”建议的局部例外；不逐帧改全局网格或卡片宽度。
- **新值接管当前帧。**存当前显示值／逐位偏移／速度和最新目标，一套共享时钟更新正在运行项；中途新值从当前帧继续，取消旧动画／旧完成回调，不重置为旧值、排队追帧或让旧请求回写新值。快速往返、负数跨0、999→1000→998与改变小数位都需实测。
- **公式必须归一并准确落终值。**expo-out在t=1直接返回1；back-out的t夹在0–1。Pop峰值到回落段用u=0得到1.3、u=1得到1连续衔接；轮廓淡退式中的e是归一ease-out进度，不是常数。Blur morph两段区间换算后夹取，结束移除旧层／blur／transform并显示准确formatter终值，不能留近似金额或空半片。

## 可访问性、性能和调参

动效层aria-hidden，保留一个完整最终值的语义节点与纯文本复制结果。需要主动提示的有意义更新才礼貌播报一次，不能逐帧、逐位播报，也不能每秒给读屏报倒计时或直播计数；密集数据保持可读与可主动查询。不能隐藏唯一可访问数字。

减少动态时立即更新或不超过150ms淡变，不滚动、缩放、翻转、模糊；隐藏标签页和卸载停止RAF／计时器，恢复时直接用新值。以中档手机为性能验收目标记录实际掉帧与未测范围，不声称仅靠文字达到60fps。动态数字不能被临时层／提示遮挡。

涨跌颜色服从目标产品已有市场与语义，不从语言或所在地自动推断；同时提供符号／方向文字。没有既有语义就保持原色。调参面板只在用户选定时加入开发环境：按完整提示词保留独立范围、Replay／Reset，选定后固化命名token并按约定移除；不向生产或skill仓库塞临时页面。

## 验收与完整实现提示词

逐项检查增减1／大幅增减、跨位／千分位／小数／负号／compact切换、中途更新、首次／重入／隐藏标签页、复制与读屏、主题／减少动态。机械列方向正确且不满一圈；Flip只翻改变位且无空半片；数字最终值与图／汇总一致，业务值不由动效决定。交付列出改动文件、参数和实际检查范围。

以下保留完整实现提示词；具体执行遵循上方适配与现有授权，示例时长不覆盖目标项目明确要求。

```text
Animate the numbers in my product when they change: balances and totals, prices, quantities, counts, stats, countdowns. Most products either swap the old value for the new one in a single frame, so the change goes unseen, or use one count-up for everything. A number's change should show which way it went and roughly by how much, without slowing anyone down or moving the layout. Here each number gets the transition that suits who changed it and how, from six: Odometer, Count up, Slide, Pop, Blur morph and Flip, or none at all.

Work only on my product, with what it already has. This is a change to my code, not a demo or a redesign:
- Use my components, fonts, colours and number formatting. Do not add a dependency or an animation library unless I ask. A number at rest looks exactly as it does now.
- Every value below comes from a working demo and is a default, not a requirement.

0. Start from what exists
- Find every number that changes while it is on screen. For each: what changes it (the user's own tap, a value pushed from the server, a timer, a filter or range switch, a first load), how often, which way and by how much, and how it is formatted (currency, separators, decimals, units, compact forms such as 10K or 1.2万).
- Find the framework, where numbers are formatted, the fonts and whether they have tabular figures, and how the project handles reduced motion and screen readers.
- Report one row per number: where it is, what changes it, how it changes now, and the effect you suggest from section 1, with the reason in a few words.
- Then ask me, one at a time, with the recommended answer marked:
  1. Which rows to change: the ones where the change itself matters to the reader, such as a balance, a cart, a like or a report (recommended), every row, or the ones I name.
  2. Whether to add the tuning panel (section 5): in development only (recommended), or not at all.
  Change only what I approve.

1. Which effect where
Choose by three questions: who changed the number, which way it moved, and whether its format changed.
- A value that arrives from elsewhere and matters at any size (a balance, an order total, a live figure): Odometer. Each digit rolls up for a rise and down for a drop, so the direction reads at a glance and only the places that changed move.
- A set of figures that appear or change together (a report opening, a week to month switch): Count up, from zero on first view and from the old values after, with any bar or ring that shows them.
- A small number the user steps up or down (a quantity, a seat count, a page), and anything that follows from it (the total): Slide, up for more and down for less, both together.
- A count the user just changed with a tap (a like, a vote, a reaction): Pop on the icon and the count, so the tap is answered. When someone else changes it, Pop on the count alone.
- A value whose format changes (9,999 to 10K, 59s to 1m, 1 item to 2 items): Blur morph. The digits no longer line up, so rolling them one by one means nothing.
- A countdown shown large, where the passing of time is the point (a launch, an event, a sale ending): Flip, once a second.
- No motion: numbers that change several times a second (upload speed, a timer in milliseconds, scroll position), large tables and dense lists, and any number on its first render (except Count up). Give these tabular figures only.
Timing follows the same split: an answer to the user's own tap stays short (Pop 420ms, Slide 380ms); a change that comes from elsewhere may take longer to be noticed (Odometer 700ms, Count up 1200ms); nothing takes longer than about 1.2s to settle.

2. Rules for every effect
- Format with the platform's number formatter (Intl.NumberFormat and formatToParts, NumberFormatter, DecimalFormat), never by hand, so locales and compact forms come out right. Animate only the parts that change: currency signs, separators, the decimal point and units stay still.
- Tabular figures (font-variant-numeric: tabular-nums) on every number that counts or changes, so it does not shift sideways. Check that the font has them; a font shorthand later in the stylesheet can reset them. The Odometer is the exception (section 3).
- When a number gains or loses a place or changes width, its box eases to the new width over the effect's duration, so what sits beside it slides instead of jumping.
- If a new value arrives mid-animation, carry on from where the number is now to the newest value. Never jump back to the old value, restart, or queue the steps in between.
- Show a number at rest when it first renders or comes back into view; animate only changes the reader can see. In a hidden tab, set the final value at once.
- Reduced motion: show the new value at once, or crossfade over 150ms. No rolling, flipping, sliding, scaling or blur.
- Screen readers hear the final value once (aria-live polite on the number or its label), never the frames in between; the moving parts are hidden from them. Selecting and copying a number gives the plain value, not a column of 0123456789.
- If rises and drops are coloured, follow my market: red for a rise in mainland China, green for a rise in most other markets.

3. The six effects
Ease-out is cubic-bezier(0, 0, 0.2, 1); standard is cubic-bezier(0.4, 0, 0.2, 1); back-out is p = 1 + (c + 1)(t - 1)^3 + c(t - 1)^2.
- Odometer (a balance): each digit is a column of 0 to 9, repeated, clipped to one figure, with soft fades at the top and bottom (a mask from transparent to solid over 18% at each end). A column rolls to its new digit over 700ms on back-out with c = 0.66 (Bounce 30% x 2.2), up for a rise and down for a drop, by less than one full turn, never through every value in between. The lowest place moves first and each place to the left 45ms later. Key the columns by their place from the right, so a new leading digit does not move the others. A new place, and the separator that comes with it, opens from zero width and fades in; a lost place rolls to 0 as it closes. Use proportional figures here, and ease each column's width to its new digit, so a 1 leaves no gap.
- Count up (a report): the figures run from their old values (zero on first view) to the new ones over 1200ms on expo-out, 1 - 2^(-10t); bars and rings move on the same curve. Round to each figure's own precision on every frame, and keep the units still.
- Slide (a quantity): over 380ms on the standard curve, the old value moves out and the new one moves in from the other side, by 70% of the height of what holds it (the stepper's well, the button), with a 2px blur on the move: up for more, down for less. The old value fades out over the first 60% of the time, the new one in from 20% to 80%. Clip both at the edges of the holder, not at the text's own box. The quantity and the total move together, the same way.
- Pop (a like): over 420ms, the icon scales up to 1.3 in the first 30%, then settles with a small dip below 1: s = 1 + 0.3 (1 - u) cos(1.25 pi u), u being the time after the peak, from 0 to 1. The count swells 70% as much (to 1.21). The icon fills in its colour at once, never fading through another colour. Behind it, its own outline grows from 1 to 2.1 times its size over 600ms, eased out, fading as 1 - e^2 and thinning to half its line. No shadow or glow.
- Blur morph (a follower count): the old value and the new one share one place, centred on the same point. Over 460ms, the old one fades out, blurs to 6px and shrinks to 0.94; the new one fades in from 6px of blur and from 1.06 down to 1; both eased out, each taking two thirds of the time, overlapping by half of that. The box eases to the new width on the standard curve.
- Flip (a countdown): each digit is a card split across its middle at a hinge. Over 560ms: in the first half, the top flap, with the old digit, turns from 0 to -90deg about the hinge, eased in (cubic-bezier(0.5, 0, 0.85, 0.35)), uncovering the new digit's top half behind it; in the second half, the bottom flap, with the new digit, turns from 90deg to 0 on back-out with c = 0.45 and covers the old digit's bottom half. Use perspective(300px). Shade: the falling flap darkens to 45% as it turns away; the half it uncovers starts at 60% of that and clears; the old bottom half darkens to half of it under the coming flap. Turn only the cards whose digit changed, all at once. Draw the cards like a real split-flap: the top half a little lighter than the bottom, a dark hinge line with a pin at each end, a narrow condensed figure, and two or three leaves stacked beneath.

4. Where the number sits
- The number that carries a screen (a balance, a countdown) is large and heavy; a count beside an icon is the size of the text around it, and its icons' lines match its weight.
- Choose a face whose figures suit the place: a clean grotesk for money and counts, a condensed face for a split-flap. Check that its tabular figures and the digits 1, 4 and 7 are drawn well.
- Nothing covers the number while it moves: not the pointer, a toast or a tooltip.

5. A temporary tuning panel
- If I want it: a panel in development only, one row per value with a slider, the default marked and the value beside it, and Replay and Reset. Each effect keeps its own values.
- Rows and defaults:
  Odometer: Duration 700ms (200-1400), Stagger 45ms (0-120), Bounce 30% (0-100).
  Count up: Duration 1200ms (300-2500), Curve Expo (Linear, Ease out, Expo).
  Slide: Duration 380ms (100-900), Distance 70% (20-120), Blur 2px (0-10).
  Pop: Scale 1.3x (1-1.8), Duration 420ms (120-800), Outline 600ms (0-1500).
  Blur morph: Duration 460ms (150-1000), Blur 6px (0-20), Overlap 50% (0-100).
  Flip: Duration 560ms (200-900), Shade 45% (0-90), Depth 300px (120-800).
- Once I have chosen, write the values into my code as named constants or tokens, and remove the panel.

6. How to build it, by platform
These are suggestions; check them against my stack and versions.
- Web (as in the demo): one span per changing part, moved with transform and opacity only; one requestAnimationFrame loop for the page; clip with overflow: clip so nothing can be scrolled. Flip: two static halves and two flaps per card, backface-visibility hidden.
- iOS: SwiftUI contentTransition(.numericText(value:)) for Odometer and Slide; rotation3DEffect for Flip; scaleEffect in a spring or keyframe animation for Pop. Android: Compose AnimatedContent with slide and fade per digit, animateFloatAsState for Count up. Flutter: AnimatedSwitcher and TweenAnimationBuilder. React Native: Reanimated.

7. Check
- Change every number up and down, by one and by a lot, across a new place and a new separator, into a new format, and again mid-animation.
- Nothing shifts sideways while it counts; separators and units stay still; no box jumps in width; neighbours slide.
- Odometer columns never turn the wrong way or more than once; Flip turns only the changed cards and never shows a blank half.
- Light and dark, reduced motion, a screen reader, copy and paste, and a hidden tab checked; 60 fps on a mid-range phone.
```

关联：[007稳定数字](cjk-latin-typesetting.md)、[011缓动](easing.md)、[028布局稳定](layout-stability.md)、[015连续转场](continuous-transitions.md)。文字配方不新增媒体，时序与最终精度须在目标项目验证。
