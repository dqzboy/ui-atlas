/* Transfer mountAdminSidebarMotion into the existing stable navigation host.
 * Host children stay mounted across routes. update(current) is called by the router.
 */
function mountAdminSidebarMotion(nav){
 const items=()=>[...nav.querySelectorAll('.admin-nav__item')],visualRows=()=>[...nav.querySelectorAll('.admin-nav__item,.admin-nav__label')],reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const viewport=document.createElement('div'),indicator=document.createElement('div'),foreground=document.createElement('div');
 viewport.className='nav-indicator-viewport';indicator.className='nav-indicator';foreground.className='nav-foreground';
 viewport.setAttribute('aria-hidden','true');foreground.setAttribute('aria-hidden','true');viewport.inert=foreground.inert=true;
 viewport.append(indicator);nav.append(viewport,foreground);
 let clones=[],current=null,state=null,target=null,velocity=[0,0,0,0],raf=0,last=0,destroyed=false;
 function rect(e){const a=e.getBoundingClientRect(),b=nav.getBoundingClientRect();return[a.left-b.left+nav.scrollLeft,a.top-b.top+nav.scrollTop,a.width,a.height]}
 function rebuild(){foreground.replaceChildren();clones=visualRows().map(e=>{const c=document.createElement('div');c.className=e.matches('.admin-nav__label')?'nav-white-label':'nav-white-item';for(const child of e.childNodes)c.append(child.cloneNode(true));c.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));c.querySelectorAll('[tabindex]').forEach(n=>n.removeAttribute('tabindex'));foreground.append(c);return {e,c}})}
 function draw(){if(!state)return;const[x,y,w,h]=state;indicator.style.transform=`translate3d(${x}px,${y}px,0)`;indicator.style.width=w+'px';indicator.style.height=h+'px';
  // One rounded mask follows the complete pill; never intersect the blue
  // surface with a union of menu rows (that cuts it into horizontal strips).
  const radius=Math.min(parseFloat(getComputedStyle(indicator).borderTopLeftRadius)||0,w/2,h/2);
  const mask=`M${x+radius} ${y}H${x+w-radius}A${radius} ${radius} 0 0 1 ${x+w} ${y+radius}V${y+h-radius}A${radius} ${radius} 0 0 1 ${x+w-radius} ${y+h}H${x+radius}A${radius} ${radius} 0 0 1 ${x} ${y+h-radius}V${y+radius}A${radius} ${radius} 0 0 1 ${x+radius} ${y}Z`;
  foreground.style.clipPath='path("'+mask+'")';
  for(const {e,c} of clones){if(!e.getClientRects().length){c.hidden=true;e.removeAttribute('data-covered');continue}const[a,b,cw,ch]=rect(e);Object.assign(c.style,{left:a+'px',top:b+'px',width:cw+'px',height:ch+'px'});const left=Math.max(a,x),right=Math.min(a+cw,x+w),top=Math.max(b,y),bottom=Math.min(b+ch,y+h);e.toggleAttribute('data-covered',left<=a+.1&&right>=a+cw-.1&&top<=b+.1&&bottom>=b+ch-.1);c.hidden=left>=right||top>=bottom;}
  // Group labels are non-interactive visual copies in the same foreground
  // mask, so they stay readable during a crossing without cutting the pill.
 }
 function frame(now){if(destroyed)return;const dt=Math.min(.064,Math.max(.001,(now-last)/1000));last=now;let settling=true;
  for(let i=0;i<4;i++){const omega=18,d=state[i]-target[i],j=velocity[i]+omega*d,exp=Math.exp(-omega*dt);state[i]=target[i]+(d+j*dt)*exp;velocity[i]=(velocity[i]-omega*j*dt)*exp;if(Math.abs(state[i]-target[i])>.08||Math.abs(velocity[i])>.2)settling=false}
  draw();if(!settling)raf=requestAnimationFrame(frame);else{state=[...target];velocity=[0,0,0,0];raf=0;draw()}
 }
 function update(item,{immediate=false}={}){if(destroyed||!item)return;current=item;indicator.hidden=false;items().forEach(e=>{if(e===item)e.setAttribute('aria-current','page');else e.removeAttribute('aria-current')});target=rect(item);if(!state||immediate||reduced.matches){cancelAnimationFrame(raf);raf=0;state=[...target];velocity=[0,0,0,0];draw()}else if(!raf){last=performance.now();raf=requestAnimationFrame(frame)}}
 function measure(){if(current?.isConnected)update(current,{immediate:!raf});else{indicator.hidden=true;clones.forEach(({c})=>c.hidden=true)}}
 const ro=new ResizeObserver(measure);ro.observe(nav);items().forEach(e=>ro.observe(e));nav.addEventListener('scroll',measure,{passive:true});window.addEventListener('resize',measure);reduced.addEventListener('change',measure);
 rebuild();document.fonts.ready.then(()=>{if(!destroyed)measure()});
 return{update,rebuild(){rebuild();items().forEach(e=>ro.observe(e));measure()},destroy(){destroyed=true;cancelAnimationFrame(raf);ro.disconnect();nav.removeEventListener('scroll',measure);window.removeEventListener('resize',measure);reduced.removeEventListener('change',measure);visualRows().forEach(e=>e.removeAttribute('data-covered'));viewport.remove();foreground.remove()},get geometry(){return state&&[...state]}};
}
// Everything below is demonstration wiring, not application router code.
if(document.querySelector('.demo-shell')){
 const nav=document.querySelector('.admin-nav');
 const svg=paths=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths+'</svg>';
 const groups=[{name:'工作台',tone:'blue',items:[['运行概览','<rect x="3" y="3" width="18" height="13" rx="2"/><path d="M8 21h8m-4-5v5"/>']]},{name:'业务运营',tone:'violet',items:[['产品目录','<path d="M5 8h14v13H5zM4 8l3-5h10l3 5M9 3v10h6V3"/>','3'],['业务记录','<circle cx="8" cy="16" r="5"/><path d="M8 11V3h9m-9 4h7"/>','12']]},{name:'开发者工具',tone:'coral',items:[['接口文档','<path d="M5 2h9l5 5v15H5zM14 2v6h5M8 12h8m-8 4h8"/>'],['组件与动效','<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>']]},{name:'系统设置',tone:'cyan',items:[['系统配置','<path d="m12 2 3 3h4v4l3 3-3 3v4h-4l-3 3-3-3H5v-4l-3-3 3-3V5h4z"/><circle cx="12" cy="12" r="4"/>'],['用户中心','<circle cx="12" cy="7" r="4"/><path d="M5 22v-3a7 7 0 0 1 14 0v3"/>']]}];
 let n=0;nav.innerHTML=groups.map(g=>'<section class="admin-nav__group" data-tone="'+g.tone+'"><h2 class="admin-nav__label">'+g.name+'</h2>'+g.items.map(([name,path,count])=>'<a href="#menu-'+n+++'" class="admin-nav__item"><span class="admin-nav__icon">'+svg(path)+'</span><span class="admin-nav__copy">'+name+'</span>'+(count?'<span class="admin-nav__count">'+count+'</span>':'')+'</a>').join('')+'</section>').join('');
 const motion=mountAdminSidebarMotion(nav),links=[...nav.querySelectorAll('a')];let selected=links[0];motion.update(selected,{immediate:true});links.forEach(a=>a.onclick=e=>{e.preventDefault();selected=a;motion.update(a);document.querySelector('main h1').textContent=a.querySelector('.admin-nav__copy').textContent});
 document.querySelector('#theme').onclick=()=>document.documentElement.dataset.theme=document.documentElement.dataset.theme==='dark'?'light':'dark';document.querySelector('#collapse').onclick=()=>{document.body.classList.toggle('collapsed');motion.update(selected,{immediate:true})};
 window.sidebarMotion=motion;
}
