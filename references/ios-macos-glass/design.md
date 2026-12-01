# 材质、主题与几何

下列材质值来自实际实现的最终覆盖层；尺寸以CSS像素计，参考图2倍设备像素不意味着将CSS放大一倍。工具按钮的命中区、适配断点和新增组合是落地约定；实际业务可按空间调整，不声称每一项都是系统原生规范。

## 材质按角色分开

| 角色 | 浅色 | 深色 | 几何 |
|---|---|---|---|
| 短Tooltip／页脚提示 | 银白不透明度.92–.96的五段中性渐变 | 中灰不透明度.92–.94的四段渐变 | 13半径、正文14／400／18、padding4 14、最小高26、宽随内容 |
| 主菜单／Popover | 165deg白.68→近白.48→冷白.50 | 冷灰.58→深蓝灰.48→深蓝灰.50 | 默认主体22半径，内容padding3 6，行32起，最大宽320或视口减32 |
| 系统短确认Dialog | 白.60→冷白.42 | 深冷灰.68→深蓝灰.54 | 360宽、34半径、padding24 22 22、图标76 |
| 普通浮动面／通知 | 同菜单，28半径 | 同菜单，28半径 | 按内容高度，不给所有面板固定高 |
| CSS磨砂 | blur18px、saturate1.15；旧式嵌套菜单可20px／.85 | 同角色滤镜 | 不将多个滤镜层叠在同一像素上 |
| 无滤镜／减弱透明回退 | #eceef3→#e0e3eb→#e7eaf0 | #6d717e→#565e6e→#626b7b | 几何、动作、正文保持 |

短提示最后的高密度基底是有意设计：不能使用原始早期的低透明度值，让后面的文章字句透出来。大弹窗更透，需依赖背景模糊与文字对比；忙碌背景导致不可读时增加该组件的着色密度，不能给前景文字阴影或整页黑蒙层来掩盖。

## 共享token起点

```css
[data-glass-theme] {
  --ig-ink:#252628; --ig-muted:#60646c; --ig-blue:#007aff;
  --ig-line:rgba(117,126,140,.19); --ig-rim:rgba(255,255,255,.65);
  --ig-paper:linear-gradient(180deg,#eceef3,#e0e3eb 55%,#e7eaf0);
  --ig-menu:linear-gradient(165deg,rgba(255,255,255,.68),rgba(247,250,254,.48) 56%,rgba(236,243,250,.5));
  --ig-dialog:linear-gradient(165deg,rgba(255,255,255,.6),rgba(246,250,255,.42));
  --ig-hint:linear-gradient(180deg,rgba(255,255,255,.96),rgba(248,249,251,.94) 20%,rgba(238,240,243,.92) 43%,rgba(242,244,247,.94) 62%,rgba(255,255,255,.96));
  --ig-hint-paper:linear-gradient(180deg,#fff,#f8f9fb 20%,#f1f2f4 43%,#f3f4f6 62%,#fbfcfd);
  --ig-inset:rgba(255,255,255,.2);
  --ig-shadow:0 14px 28px -9px rgba(30,34,46,.24),0 3px 7px -3px rgba(30,34,46,.12);
  --ig-filter:none; --ig-menu-material:var(--ig-paper); --ig-dialog-material:var(--ig-paper);
}
[data-glass-theme="dark"] {
  color-scheme:dark;
  --ig-ink:#fff; --ig-muted:#f0f1f3; --ig-line:rgba(255,255,255,.2);
  --ig-rim:rgba(228,233,246,.3);
  --ig-paper:linear-gradient(180deg,#6d717e,#565e6e 55%,#626b7b);
  --ig-menu:linear-gradient(165deg,rgba(86,99,117,.58),rgba(47,60,79,.48) 56%,rgba(38,50,68,.5));
  --ig-dialog:linear-gradient(165deg,rgba(60,70,87,.68),rgba(38,48,65,.54));
  --ig-hint:linear-gradient(180deg,rgba(142,145,151,.94),rgba(122,126,133,.92) 32%,rgba(118,122,130,.92) 58%,rgba(138,143,151,.94));
  --ig-hint-paper:linear-gradient(180deg,#81858c,#757980 30%,#73777e 58%,#80858d);
  --ig-inset:rgba(255,255,255,.07);
  --ig-shadow:0 14px 28px -9px rgba(0,0,0,.42),0 3px 7px -3px rgba(0,0,0,.26);
}
@supports ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))) {
  [data-glass-theme] { --ig-filter:blur(18px) saturate(1.15);
    --ig-menu-material:var(--ig-menu); --ig-dialog-material:var(--ig-dialog); }
}
@media(prefers-reduced-transparency:reduce),(prefers-contrast:more) {
  [data-glass-theme] { --ig-menu-material:var(--ig-paper); --ig-dialog-material:var(--ig-paper);
    --ig-filter:none; --ig-hint:var(--ig-hint-paper); }
}
@media(forced-colors:active) {
  [data-glass-theme] { --ig-ink:CanvasText; --ig-muted:CanvasText; --ig-rim:CanvasText;
    --ig-paper:Canvas; --ig-menu-material:Canvas; --ig-dialog-material:Canvas;
    --ig-hint:Canvas; --ig-filter:none; --ig-shadow:none; }
}
```

浅色主题明确设置color-scheme:light；系统主题在目标项目主题层解析为light／dark，portal宿主也获得同一属性和token。不同层级里重定义token时不要把子节点主题与祖先主题混用。字体用系统UI栈与中文回退，正文400，标题650；不依赖特定付费字体／图标字体。主按钮白字、非交互装饰aria-hidden；输入placeholder与填写值字重稳定。

## 单层亮边与透明底

浮动主体使用1px半透明亮边与共享轻阴影；顶部可略亮（白.85）。不叠2px外灰圈、白色内圈和凸起倒角，不做霓虹蓝轮廓。菜单有尾尖时用单一轮廓描边，不能再给完整矩形描边穿过尾尖根部。大弹窗标题、正文、页脚背景透明，均属于同一块材质，不出现蓝白条带或二次玻璃卡。

玻璃需要真实可见背景。新建独立界面可使用低对比内容、图片或柔和色块作为底；改造局部组件时保留已有背景，不为了炫玻璃擅加巨大彩色光球。全白背景上质感较轻是正常表现，不用增加几十层阴影补偿。

## 可选边缘折射

源码的增强只扭曲背景边缘，中心中性：圆角距离场、边带min(8px,radius,height/3)，位移图RG中心128、法线振幅118；地图最多512×384，最多缓存12张，同尺寸共享生成任务。桌面Chromium实际绘制验证后可用SVG背景链：GaussianBlur9→feImage位移图→feDisplacementMap(scale10，R/G通道)。不对正文或控件应用SVG filter，也不把背景图整张缩放冒充折射。

不要求每个组件开启增强。系统确认与资源类弹窗可只用稳定CSS材质，避免打开后空闲任务突然更换透镜造成闪色。Safari／Firefox、移动设备、不可读背景和实际绘制异常用CSS层；减弱透明、高对比、强制色关闭光学增强。不能用UA或CSS.supports结果代替真实背景绘制验证。尺寸变化／隐藏后释放滤镜并使旧任务失效，离屏或后台停止指针更新；小片生成每批约16行／3ms让出主线程，不运行永久满帧循环。
