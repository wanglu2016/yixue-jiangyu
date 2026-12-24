"use strict";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const num=n=>n>=1e8?(n/1e8).toFixed(2)+' 亿':n>=1e6?Math.round(n/1e4).toLocaleString('en-US')+' 万':n>=1e5?(n/1e4).toFixed(1)+' 万':n>=1e4?(n/1e4).toFixed(2)+' 万':n>=10?Math.round(n).toLocaleString('en-US'):n>=1?n.toFixed(1):n>0?'不到 1':'0';
const pct=v=>{v*=100;return(v>=9.95?v.toFixed(0):v>=.995?v.toFixed(1):v>=.0995?v.toFixed(2):v>0?'<0.1':'0')+'%'};
const yr=y=>y<0?`前${-y}`:`${y}`;
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
(function(){const here=location.pathname.split('/').pop()||'index.html';
  const P=[['index.html','病域'],['kaijiang.html','开疆'],['fengtu.html','风土'],['dutu.html','读图']];
  const h=document.createElement('header');h.id='nav';h.innerHTML=`<a class="brand" href="index.html">医学疆域图</a><nav aria-label="页面">${P.map(([u,n])=>`<a href="${u}"${u===here?' aria-current="page"':''}>${n}</a>`).join('')}</nav><a class="src" href="https://github.com/wanglu2016/yixue-jiangyu">源码与数据</a>`;document.body.prepend(h)})();
const COL={inf:'#6fabbd',resp:'#93c4cd',mat:'#7fb8a6',neo:'#a3d1c6',nut:'#bcdcc6',onc:'#b48ac3',end:'#d6a0c9',psy:'#a59fd6',neu:'#938bcb',sen:'#c4bde4',cvd:'#e5869a',res:'#efb0a9',dig:'#f2c1c6',uro:'#e3a2bb',ski:'#f5d5d3',msk:'#d3b2da',con:'#c8b0e0',ora:'#eccbdd',acc:'#dcb56e',vio:'#c48d58'};
const TN=['还没有办法','能减轻','能长期控制','能治愈或预防','绝迹或接近绝迹'],TC=['#dedbe4','#eac4cf','#cf8db3','#8b57a6','#4a2f86'];
// —— 数据解码
const DEC=(()=>{let T=null;return b64=>{const s=atob(b64),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);const r=gunzip(u),n=r.length/2,o=new Float64Array(n);
  if(!T){T=new Float64Array(8192);for(let q=1;q<8192;q++)T[q]=YX.lo*Math.exp((q-1)*YX.step)}
  for(let i=0;i<n;i++)o[i]=T[r[i]|r[i+n]<<8];return o}})();
const PD={},WD={},wait={};
window.YXD=(i,b)=>{PD[i]=DEC(b)};window.YXW=(y,b)=>{WD[y]=DEC(b)};
const load=u=>wait[u]||(wait[u]=new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=()=>ok();s.onerror=()=>{delete wait[u];no(u)};document.head.append(s)}));
// —— 画布视图：缩放、拖动、双指
function view(cv,o){const V={w:0,h:0,k:1,x:0,y:0,dpr:1,ctx:cv.getContext('2d')},st=cv.parentElement;let q=0;
  V.draw=()=>{if(!q)q=requestAnimationFrame(t=>{q=0;o.draw(V,t)})};
  const lim=()=>{V.k=Math.max(1,Math.min(o.max||9,V.k));const mx=V.w*(V.k-1),my=V.h*(V.k-1);V.x=Math.min(0,Math.max(-mx,V.x));V.y=Math.min(0,Math.max(-my,V.y))};
  V.resize=()=>{const r=st.getBoundingClientRect();if(!r.width)return;V.w=r.width;V.h=r.height;V.dpr=Math.min(devicePixelRatio||1,2);cv.width=Math.round(V.w*V.dpr);cv.height=Math.round(V.h*V.dpr);lim();o.resize&&o.resize(V);V.draw()};
  V.zoom=(f,cx=V.w/2,cy=V.h/2)=>{const k0=V.k;V.k*=f;V.k=Math.max(1,Math.min(o.max||9,V.k));const g=V.k/k0;V.x=cx-(cx-V.x)*g;V.y=cy-(cy-V.y)*g;lim();V.draw()};
  V.reset=()=>{V.k=1;V.x=V.y=0;V.draw()};
  cv.addEventListener('wheel',e=>{e.preventDefault();const r=cv.getBoundingClientRect();V.zoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)),e.clientX-r.left,e.clientY-r.top)},{passive:false});
  const pt=new Map();let mv=0,pd=0;const pos=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
  cv.addEventListener('pointerdown',e=>{pt.set(e.pointerId,pos(e));mv=0;pd=0;cv.setPointerCapture(e.pointerId)});
  cv.addEventListener('pointermove',e=>{const p=pos(e);if(!pt.has(e.pointerId)){if(e.pointerType!=='touch')o.hover&&o.hover(...p);return}
    const a=pt.get(e.pointerId);if(pt.size===1){const dx=p[0]-a[0],dy=p[1]-a[1];mv+=Math.abs(dx)+Math.abs(dy);if(V.k>1&&mv>4){cv.classList.add('drag');V.x+=dx;V.y+=dy;lim();V.draw();o.hover&&o.hover(-1,-1)}else if(V.k===1&&e.pointerType==='touch'&&mv>6)scrollBy(0,-dy)}
    pt.set(e.pointerId,p);if(pt.size===2){const[u,v]=[...pt.values()],d=Math.hypot(u[0]-v[0],u[1]-v[1]);if(pd)V.zoom(d/pd,(u[0]+v[0])/2,(u[1]+v[1])/2);pd=d;mv=99}});
  const up=e=>{if(pt.has(e.pointerId)&&mv<7&&pt.size===1&&e.type==='pointerup')o.click&&o.click(...pos(e));pt.delete(e.pointerId);pd=0;cv.classList.remove('drag')};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('pointerleave',()=>o.hover&&o.hover(-1,-1));
  const z=$('.zoom',st);if(z){const[a,b,c]=z.children;a.onclick=()=>V.zoom(1.6);b.onclick=()=>V.zoom(1/1.6);c.onclick=V.reset}
  new ResizeObserver(V.resize).observe(st);return V}
function tip(h,x,y){const t=$('#tip');if(!h){t.hidden=true;return}t.innerHTML=h;t.hidden=false;const s=t.parentElement.getBoundingClientRect(),w=t.offsetWidth,g=t.offsetHeight;t.style.left=Math.max(6,Math.min(s.width-w-6,x+14))+'px';t.style.top=(y+16+g>s.height?Math.max(6,y-g-12):y+16)+'px'}
function tabs(fn){const b=$$('#tabs button');const show=k=>{b.forEach(x=>x.setAttribute('aria-selected',x.dataset.k===k));$$('.page').forEach(p=>p.hidden=p.dataset.k!==k);$('#pages').scrollTop=0;fn&&fn(k)};b.forEach(x=>x.onclick=()=>show(x.dataset.k));return show}
const PLAY='<svg viewBox="0 0 16 16"><path d="M4 2l10 6-10 6z"/></svg>',PAUSE='<svg viewBox="0 0 16 16"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>';
function finder(list,pick){const i=$('#find input'),u=$('#find ul');let cur=[];
  i.oninput=()=>{const q=i.value.trim().toLowerCase();if(!q){u.hidden=true;return}cur=list(q).slice(0,12);u.innerHTML=cur.map((r,k)=>`<li><button data-k="${k}">${esc(r.n)}<span>${esc(r.s||'')}</span></button></li>`).join('')||'<li><button disabled>没有找到，换个说法试试</button></li>';u.hidden=false};
  u.onclick=e=>{const b=e.target.closest('button[data-k]');if(b){pick(cur[+b.dataset.k]);i.value='';u.hidden=true}};i.onkeydown=e=>{if(e.key==='Enter'&&cur[0]&&!u.hidden){pick(cur[0]);i.value='';u.hidden=true}if(e.key==='Escape')u.hidden=true};document.addEventListener('pointerdown',e=>{if(!e.target.closest('#find'))u.hidden=true})}
// 文字排进细胞：返回 {lines,size}
const MW=new Map();function tw(ctx,s,font){const k=font+s;let w=MW.get(k);if(w===undefined){ctx.font=`${font}`;w=ctx.measureText(s).width/100;MW.set(k,w)}return w}
const SPL=new Map(),SEG=typeof Intl!=='undefined'&&Intl.Segmenter?new Intl.Segmenter('zh',{granularity:'word'}):null;
function split(s){if(SPL.has(s))return SPL.get(s);const R=[[s]],n=s.length;if(n>3){const wb=new Set();if(SEG)for(const g of SEG.segment(s))wb.add(g.index);const brk=new Map();
    for(let i=1;i<n;i++){const a=s[i-1],b=s[i];if(/[\w–]/.test(a)&&/[\w–]/.test(b)||'，、）'.includes(b)||a==='（')continue;let g=wb.has(i)?1.6:SEG?-1.5:0;if('与和'.includes(b)||a==='、')g+=1;else if('与和'.includes(a))g-=3;if(b==='性'||b==='类'||b==='儿'||b==='病'&&i===n-1||b==='癌'&&i===n-1)g-=3;if(a==='性'||a==='类')g+=1;brk.set(i,g)}
    const pick=k=>{let best=null;const rec=(ps,from)=>{if(ps.length===k){let m=0,l=0,g=0;for(const c of[...ps,n]){m=Math.max(m,c-l);l=c}for(const c of ps)g+=brk.get(c);const sm=Math.min(...[...ps,n].map((c,i)=>c-(i?ps[i-1]:0)));const v=m*1.5-g+(sm<2?5:0);if(!best||v<best.v)best={v,ps};return}for(const i of brk.keys())if(i>from)rec([...ps,i],i)};rec([],0);if(best){const p=[0,...best.ps,n];R.push(p.slice(1).map((c,i)=>s.slice(p[i],c)))}};
    pick(1);if(n>6)pick(2)}
  SPL.set(s,R);return R}
const F1='500 100px NS,PingFang SC,sans-serif',F2='400 100px ZQ,Songti SC,serif';
function fit(ctx,P,s,k,cap,min){const p=Atlas.pole(P);let best=null;for(const L of split(s)){const w=Math.max(...L.map(t=>tw(ctx,t,F1)));for(let z=Math.min(cap,p.r*2.6*k/(L.length*1.1));z>=min;z*=.94){if(best&&z<=best.z*1.1)break;const[a,b]=Atlas.span(P,p.x,p.y,L.length*1.08*z/k);if(Math.min(p.x-a,b-p.x)*2*k*.93>=w*z){best={L,z,p,w:w*z};break}}}return best}
