"use strict";
(()=>{
const C=YX.causes,G=YX.nat,nC=C.length,nA=20,nY=YX.years.length,P=YX.places.filter(p=>!p.g),n=P.length,GN=Object.fromEntries(G.map(g=>[g[0],g[1]]));
const AGE=['出生头 28 天','满月到 1 岁','1–4 岁',...Array.from({length:16},(_,i)=>`${5+i*5}–${9+i*5} 岁`),'85 岁以上'],AX=['0','月','1',...Array.from({length:16},(_,i)=>''+(5+i*5)),'85+'];
// 笼统的“其他”不参加头号死因的排名
const RK=C.map(c=>!/^其他|未定|其他后果/.test(c.n));
const S={k:'top',d:220,y:2023,a:-1,c:''},DF={...S};
{const h=new URLSearchParams(location.hash.slice(1));for(const k in S)if(h.has(k))S[k]=typeof S[k]==='number'?+h.get(k):h.get(k);if(!C.some(c=>c.c===S.d))S.d=220;if(!YX.years.includes(S.y))S.y=2023;if(S.k!=='one')S.k='top';if(!(S.a>=-1&&S.a<nA))S.a=-1;if(!P.some(p=>p.i===S.c))S.c=''}
const POP=P.map(p=>DEC(p.p)),people=(k,y,a)=>{const yi=YX.years.indexOf(y);let t=0;for(const s of[0,1])for(let g=a<0?0:a;g<(a<0?nA:a+1);g++)t+=POP[k][(s*nY+yi)*nA+g];return t};
const death=(k,i,y,a)=>{const W=WD[y];let t=0;for(let g=a<0?0:a;g<(a<0?nA:a+1);g++)t+=W[(k*nA+g)*nC+i];return t};
// —— 摆位：先放在国土中心，再互相推开
const PT=P.reduce((t,_,k)=>t+people(k,2023,-1),0),R0=P.map((_,k)=>Math.max(3.2,Math.sqrt(people(k,2023,-1)/PT*GEO.w*GEO.h*.17/Math.PI))),N=P.map((p,k)=>{const q=GEO.c[p.i];return{k,x:q[0],y:q[1],hx:q[0],hy:q[1],r:R0[k]}});
for(let it=0;it<420;it++){for(const a of N){a.x+=(a.hx-a.x)*.035;a.y+=(a.hy-a.y)*.035}for(let i=0;i<n;i++)for(let j=0;j<i;j++){const a=N[i],b=N[j];let dx=a.x-b.x,dy=a.y-b.y,d=Math.hypot(dx,dy)||.01,m=a.r+b.r+1.3-d;if(m>0){const w=b.r*b.r/(a.r*a.r+b.r*b.r);dx/=d;dy/=d;a.x+=dx*m*w;a.y+=dy*m*w;b.x-=dx*m*(1-w);b.y-=dy*m*(1-w)}}}
for(const a of N){a.x=Math.max(a.r+2,Math.min(GEO.w-a.r-2,a.x));a.y=Math.max(a.r+2,Math.min(GEO.h-a.r-2,a.y));const p=new Path2D(),s=a.k*1.7,m=Math.max(14,Math.round(a.r*1.6));for(let i=0;i<=m;i++){const t=i/m*6.28319,q=a.r*(1+.035*Math.sin(3*t+s)+.025*Math.sin(5*t+s*2.3));p[i?'lineTo':'moveTo'](a.x+q*Math.cos(t),a.y+q*Math.sin(t))}p.closePath();a.P=p}
const LAND=new Path2D(GEO.land);
let V,hov=null,res=[],mx=1;
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),RAMP=['#efeaf3','#f1cdd8','#e592ae','#c54b80','#8a1f5e','#4a1140'];
const ramp=t=>{t=Math.max(0,Math.min(1,t))*(RAMP.length-1);const i=Math.min(RAMP.length-2,Math.floor(t)),a=hex(RAMP[i]),b=hex(RAMP[i+1]);return'#'+a.map((v,k)=>Math.round(v+(b[k]-v)*(t-i)).toString(16).padStart(2,'0')).join('')};
const lum=h=>{const[r,g,b]=hex(h);return(r*.3+g*.59+b*.11)/255};
// 头号死因要能分得开：每个死因一个固定颜色，同国取同一色系
const PAL={390:'#5aa6b8',1130:'#e0708a',1140:'#c44a5f',220:'#2f7f8c',100:'#7c5bb5',110:'#8fd0c4',500:'#a8d8c8',510:'#4f9d86',520:'#73bfae',530:'#c6e4d3',30:'#4a7fa8',1530:'#dcb04f',1610:'#b0703a',1620:'#7d4a24',1630:'#4d2f1c',1570:'#eacb85',680:'#a779ba',950:'#8d86d0',800:'#dc9fd0',1180:'#f0a48f',395:'#3d6b9c',1440:'#c9b2e4',770:'#8a5a9e',150:'#66c2c9',170:'#2d9a94',550:'#c9dd9a',420:'#7ab37f',700:'#d190cc',751:'#6f4b8f',1550:'#e6c27a',871:'#5e55a8',1230:'#f0bdc0',1120:'#eb9aa4',1273:'#d882a6',1272:'#e3a8c2',650:'#b99bd0',640:'#9a6bb0',710:'#e0b0dd',1590:'#cdaa66',970:'#aaa3e0'};
const cc=i=>PAL[C[i].c]||COL[C[i].g];
function calc(){const W=WD[S.y],di=C.findIndex(c=>c.c===S.d);res=P.map((p,k)=>{const pp=people(k,S.y,S.a);if(S.k==='one'){const d=death(k,di,S.y,S.a);return{i:di,d,r:d/pp*1e5,pp}}let b=-1,bv=0,t=0;for(let i=0;i<nC;i++){const v=death(k,i,S.y,S.a);t+=v;if(RK[i]&&v>bv){bv=v;b=i}}return{i:b,d:bv,r:bv/pp*1e5,s:t?bv/t:0,pp}});
  const q=res.filter(r=>r.pp>1e4).map(r=>r.r).sort((a,b)=>a-b);mx=Math.max(q[Math.floor(q.length*.985)]||0,1e-9)}
const color=k=>{const r=res[k];if(!r||r.i<0||!r.d&&S.k==='top')return'#e4e0ea';return S.k==='top'?cc(r.i):ramp(Math.sqrt(r.r/mx))};
const SHN={'刚果（金）':'刚果金','孟加拉国':'孟加拉','巴布亚新几内亚':'巴新','沙特阿拉伯':'沙特','乌兹别克斯坦':'乌兹别克','哈萨克斯坦':'哈萨克','印度尼西亚':'印尼','阿尔及利亚':'阿尔及利亚','布基纳法索':'布基纳'};
const SC={'缺血性心脏病':'冠心病','下呼吸道感染':'肺炎','阿尔茨海默病等痴呆':'痴呆','道路交通伤':'车祸','他杀与暴力':'他杀','战争与冲突':'战争','窒息与产伤':'窒息','先天性心脏病':'先心病','蛋白质–能量营养不良':'营养不良','阿片类使用障碍':'阿片类','其他慢性肾病':'肾病','高血压性心脏病':'高血压','新生儿感染':'感染'};
const short=s=>SC[s]||s;
function draw(V){const x=V.ctx,D=V.dpr,mob=V.w<600,top=mob?80:64,bot=mob?66:44,s=Math.min((V.w-(mob?6:30))/GEO.w,(V.h-top-bot)/GEO.h);V.s=s*V.k;V.ox=(V.w-GEO.w*s)/2*V.k+V.x;V.oy=(top+(V.h-top-bot-GEO.h*s)/2)*V.k+V.y;
  x.setTransform(D,0,0,D,0,0);x.fillStyle='#f3f2f8';x.fillRect(0,0,V.w,V.h);x.setTransform(D*V.s,0,0,D*V.s,D*V.ox,D*V.oy);x.fillStyle='#e5e1ed';x.fill(LAND,'evenodd');
  if(!res.length)return;const u=1/V.s;for(const a of N){x.fillStyle=color(a.k);x.fill(a.P);x.strokeStyle='rgba(66,28,74,.55)';x.lineWidth=.8*u;x.stroke(a.P)}
  for(const k of[hov,S.c?P.findIndex(p=>p.i===S.c):null])if(k!=null&&k>=0){x.strokeStyle='#2a1c3a';x.lineWidth=2.6*u;x.stroke(N[k].P)}
  x.setTransform(D,0,0,D,0,0);x.textAlign='center';x.textBaseline='middle';
  for(const a of N){const r=a.r*V.s;if(r<(mob?11:13))continue;const X=a.x*V.s+V.ox,Y=a.y*V.s+V.oy;if(X<-60||X>V.w+60||Y<-60||Y>V.h+60)continue;const nm=SHN[P[a.k].n]||P[a.k].n,q=res[a.k],sub=S.k==='top'?(q.i<0?'':short(C[q.i].n)):rate(q.r),f=color(a.k),dk=lum(f)<.52;let z=Math.min(23,r*1.72/Math.max(nm.length,2.4));const two=r>19&&sub;if(z<(mob?8.6:9.4))continue;x.fillStyle=dk?'#fff':'#23142f';
    x.font=`500 ${z}px NS,PingFang SC,sans-serif`;x.fillText(nm,X,Y-(two?z*.55:0));if(two){const z2=Math.min(z*.86,r*1.6/Math.max(sub.length*(S.k==='top'?1:.6),2));if(z2>=8.6){x.font=`400 ${z2}px NS,PingFang SC,sans-serif`;x.globalAlpha=.88;x.fillText(sub,X,Y+z*.62);x.globalAlpha=1}}}}
const rate=r=>r>=100?Math.round(r).toLocaleString('en-US'):r>=10?r.toFixed(0):r>=1?r.toFixed(1):r>=.01?r.toFixed(2):r>0?'<0.01':'0';
const inv=(x,y)=>[(x-V.ox)/V.s,(y-V.oy)/V.s],hit=(px,py)=>{const[x,y]=inv(px,py);let b=null,bd=1e9;for(const a of N){const d=Math.hypot(a.x-x,a.y-y)-Math.max(a.r,7/V.s);if(d<0&&d<bd){bd=d;b=a.k}}return b};
function hover(x,y){const k=x<0?null:hit(x,y);if(k!==hov){hov=k;$('#map').classList.toggle('on',k!=null);V.draw()}if(k==null)return tip();const r=res[k];tip(`<b>${esc(P[k].n)}</b><br>${r.i<0||!r.d?'几乎没有记录':S.k==='top'?`${C[r.i].n}<span>，占这个年纪死亡的 ${pct(r.s)}</span>`:`${C[r.i].n}<br><span>每十万人 ${rate(r.r)} 人，共 ${num(r.d)} 人</span>`}`,x,y)}
// —— 年龄条：全球各年龄里，以各死因为头号的人口占比
const ax=$('#axis');let axs={};
function axis(){const r=ax.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width||!WD[S.y])return;ax.width=r.width*d;ax.height=r.height*d;const x=ax.getContext('2d');x.scale(d,d);const W=r.width,H=r.height,h0=6,h1=H-20,w=W/nA,key=S.k+S.y+S.d;
  if(!axs[key]){const o=[];for(let a=0;a<nA;a++){if(S.k==='top'){const m=new Map();let t=0;P.forEach((_,k)=>{let b=-1,bv=0;for(let i=0;i<nC;i++){if(!RK[i])continue;const v=WD[S.y][(k*nA+a)*nC+i];if(v>bv){bv=v;b=i}}const pp=people(k,S.y,a);t+=pp;if(b>=0)m.set(b,(m.get(b)||0)+pp)});o.push([...m].map(([i,v])=>[i,v/t]).sort((p,q)=>p[0]-q[0]))}else{const i=C.findIndex(c=>c.c===S.d);let v=0,t=0;P.forEach((_,k)=>{v+=WD[S.y][(k*nA+a)*nC+i];t+=people(k,S.y,a)});o.push(v/t*1e5)}}axs={[key]:o}}
  const o=axs[key],m=S.k==='top'?1:Math.max(...o)||1;o.forEach((q,a)=>{const X=a*w,on=S.a<0||S.a===a;x.globalAlpha=on?1:.42;if(S.k==='top'){let y=h0;for(const[i,v]of q){x.fillStyle=cc(i);x.fillRect(X+.5,y,w-1,v*(h1-h0)+.4);y+=v*(h1-h0)}}else{const b=Math.max(.6,q/m*(h1-h0-4));x.fillStyle='#c54b80';x.fillRect(X+w*.12,h1-b,w*.76,b)}x.globalAlpha=1;const mob=w<24;x.fillStyle=S.a===a?'#b3245f':'#5d5270';x.textAlign='center';x.font=(S.a===a?'700':'400')+` ${mob?10.5:12}px NS,sans-serif`;if(!mob||a%2===0&&a!==2||a===19||S.a===a)x.fillText(mob&&a===19?'85':AX[a],X+w/2,H-5)});if(S.a>=0){x.strokeStyle='#2a1c3a';x.lineWidth=2;x.strokeRect(S.a*w+1,h0-1,w-2,h1-h0+2)}ax.setAttribute('aria-valuenow',S.a);ax.setAttribute('aria-valuetext',S.a<0?'全部年龄':AGE[S.a])}
let tab='now';const show=tabs(k=>{tab=k;pages()});
const hash=()=>{const h=[];for(const k in S)if(S[k]!==DF[k])h.push(k+'='+S[k]);history.replaceState(null,'',h.length?'#'+h.join('&'):location.pathname+location.search)};
async function go(ch){Object.assign(S,ch);const y=S.y;if(!WD[y])await load(`assets/w/${y}.js`);if(S.y!==y)return;calc();V.draw();axis();ui();hash()}
function ui(){$$('#mode button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===S.k));$('#cl').hidden=S.k==='top';$('#cause').value=S.d;$('#year').value=S.y;$('#allage').setAttribute('aria-pressed',S.a<0);
  const c=C.find(c=>c.c===S.d);$('#head h1').textContent=S.k==='top'?(S.a<0?'头号死因':AGE[S.a]):c.n;$('#head p').innerHTML=S.k==='top'?`${S.y} 年，${S.a<0?'全部年龄':'这个年纪的头号死因'}`:`${S.y} 年，${S.a<0?'全部年龄':AGE[S.a]}，每十万人死亡`;
  if(S.k==='top'){const m=new Map();res.forEach(r=>r.i>=0&&m.set(r.i,(m.get(r.i)||0)+r.pp));$('#legend').innerHTML=[...m].sort((a,b)=>b[1]-a[1]).slice(0,innerWidth<600?6:11).map(([i])=>`<span><i style="background:${cc(i)}"></i>${C[i].n}</span>`).join('')}else $('#legend').innerHTML=[0,.04,.16,.36,.64,1].map(t=>`<span><i style="background:${ramp(Math.sqrt(t))}"></i>${rate(t*mx)}${t===1?' 以上':''}</span>`).join('');pages()}
function pages(){({now:pNow,one:pOne,about:pAbout})[tab]($(`.page[data-k=${tab}]`))}
function pNow(el){if(S.k==='one'){const c=C.find(c=>c.c===S.d),R=res.map((r,k)=>[k,r]).filter(([,r])=>r.pp>(S.a<0?1e6:5e4)&&r.r>0).sort((a,b)=>b[1].r-a[1].r),T=R.reduce((t,[,r])=>t+r.d,0),mm=R.length?R[0][1].r:1;let cu=0,half=0;for(const[,r]of[...R].sort((a,b)=>b[1].d-a[1].d)){cu+=r.d;half++;if(cu>=T/2)break}
    const row=([k,r])=>`<li><button data-p="${P[k].i}"><span class="n">${esc(P[k].n)}</span><span class="b"><s style="width:${r.r/mm*100}%;background:#c54b80"></s></span><span class="v">${rate(r.r)}</span></button></li>`;
    el.innerHTML=`<p class="note">${GN[c.g]}</p><h2>${esc(c.n)}</h2>${R.length?`<p>${S.a<0?'':'在这个年纪，'}全世界死亡的一半集中在 <b>${half}</b> 个国家。${R.length>40?`最重的国家（${esc(P[R[0][0]].n)}）每十万人死 ${rate(R[0][1].r)} 人，排在中间的国家是 ${rate(R[R.length>>1][1].r)} 人。`:''}</p><h3>最重的十五国<small>每十万人死亡，${S.a<0?'人口过百万的国家':'该年龄人口过五万的国家'}</small></h3><ul class="rows">${R.slice(0,15).map(row).join('')}</ul>`:'<p>几乎没有人直接死于它。</p>'}<a class="go" href="index.html#d=${c.c}">在“病域”里看它</a>`;return}
  const m=new Map();res.forEach((r,k)=>{if(r.i<0||!r.d)return;const o=m.get(r.i)||{n:0,p:0,L:[]};o.n++;o.p+=r.pp;o.L.push(k);m.set(r.i,o)});const L=[...m].sort((a,b)=>b[1].n-a[1].n),mm=L.length?L[0][1].n:1;
  el.innerHTML=`<h2>${S.a<0?'同一颗星球，不同的死法':FT[S.a][0]}</h2><p>${S.a<0?'看全部年龄，大多数国家的头号死因都是心脏病或卒中。把年龄拖一拖，差别就出来了：同样是二十出头，有的国家最多死于车祸，有的死于他杀，有的死于自杀，还有的死于怀孕和分娩。':FT[S.a][1]}</p><h3>各种头号死因管着几个国家</h3><ul class="rows">${L.slice(0,14).map(([i,o])=>`<li><button data-c="${C[i].c}"><span class="n"><i style="background:${cc(i)}"></i>${esc(C[i].n)}</span><span class="b"><s style="width:${o.n/mm*100}%;background:${cc(i)}"></s></span><span class="v">${o.n} 国</span></button></li>`).join('')}</ul><p class="note" style="margin-top:8px">点一种病，看它在各国有多重。</p>`}
function pOne(el){const k=P.findIndex(p=>p.i===S.c);if(k<0){el.innerHTML='<h2>点一个国家</h2><p>看那里的人在一生的每个阶段最常死于什么。</p>';return}const yi=YX.years.indexOf(S.y);
  const R=AGE.map((g,a)=>{let v=[],t=0;for(let i=0;i<nC;i++){const q=WD[S.y][(k*nA+a)*nC+i];t+=q;if(RK[i])v.push([i,q])}v.sort((p,q)=>q[1]-p[1]);return{g,t,b:v[0],r:t/people(k,S.y,a)*1e5}});
  // 按这一年的死亡率走完一生；头 28 天按活产数估算：活到各年龄的比例
  const Wd=[28/365,337/365,4,...Array(16).fill(5)];let l=1;const sv=R.map((q,a)=>{const s=l;if(a===0)l*=1-q.t/((people(k,S.y,0)+people(k,S.y,1))*1.025);else if(a<19)l*=Math.exp(-q.r/1e5*Wd[a]);return s});
  el.innerHTML=`<h2>${esc(P[k].n)}</h2><p class="note">${S.y} 年，人口 ${num(people(k,S.y,-1))}</p><div class="kv"><div><b>${pct(1-sv[3])}</b>按这一年的死亡率，活不到 5 岁</div><div><b>${pct(sv[17])}</b>能活到 75 岁</div></div><h3>一生的头号死因<small>右边是占该年龄死亡的份额</small></h3><ul class="rows two">${R.map((q,a)=>`<li><button data-a="${a}" style="${a===S.a?'font-weight:700':''}"><span class="n"><i style="background:${cc(q.b[0])}"></i><span style="display:inline-block;width:98px;color:var(--mut)">${q.g}</span>${esc(C[q.b[0]].n)}</span><span class="v">${pct(q.b[1]/q.t)}</span></button></li>`).join('')}</ul><a class="go" href="index.html#p=${P[k].i}">在“病域”里看${esc(P[k].n)}的全图</a>`}
function pAbout(el){el.innerHTML=`<h2>怎么读这张图</h2><p>每个国家是一个细胞，面积大致等于 2023 年的人口，太小的国家放大到看得见。位置靠近它的国土，挤在一起时互相推开；底下的灰影只是陆地轮廓，不表示任何国界。</p><p>数据来自世界卫生组织 2026 年 10 月发布的《全球健康估计》，覆盖 2000–2023 年的 ${n} 个会员国和地区。世卫组织没有单独列出的地区，图上也没有。</p><p>排头号死因时，“其他传染病”“其他恶性肿瘤”这类笼统的条目不参加，否则许多国家的第一名会是“其他”。肿瘤按部位分开算，所以单个癌种很少排第一。</p><p>许多低收入国家没有完整的死亡登记，数字主要靠模型推算，误差很大。年龄越小、国家越小，越要当心。</p><p class="note">本站文字由 AI（Claude）撰写。</p>`}
function stop(){playing=0;$('#play').innerHTML=PLAY}let playing=0;
function play(){playing=1;$('#play').innerHTML=PAUSE;if(S.a>=nA-1)S.a=-1;const st=()=>{if(!playing)return;if(S.a>=nA-1)return stop();go({a:S.a+1});setTimeout(st,1500)};st()}
$('#play').onclick=()=>playing?stop():play();$('#allage').onclick=()=>{stop();go({a:-1})};
let dg=0;const axp=e=>{const r=ax.getBoundingClientRect(),a=Math.max(0,Math.min(nA-1,Math.floor((e.clientX-r.left)/r.width*nA)));if(a!==S.a){stop();go({a})}};ax.addEventListener('pointerdown',e=>{dg=1;ax.setPointerCapture(e.pointerId);axp(e)});ax.addEventListener('pointermove',e=>dg&&axp(e));ax.addEventListener('pointerup',()=>dg=0);ax.addEventListener('pointercancel',()=>dg=0);
addEventListener('keydown',e=>{if(/INPUT|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){stop();go({a:Math.max(-1,Math.min(nA-1,S.a+(e.key==='ArrowRight'?1:-1)))});e.preventDefault()}else if(e.key===' '&&e.target.tagName!=='BUTTON'){playing?stop():play();e.preventDefault()}else if(e.key==='Escape'){S.c='';V.reset();show('now');hash()}});
$('#mode').onclick=e=>{if(e.target.dataset.v){go({k:e.target.dataset.v});show('now')}};$('#year').innerHTML=[...YX.years].reverse().map(y=>`<option>${y}</option>`).join('');$('#year').onchange=e=>go({y:+e.target.value});
$('#cause').innerHTML=G.map(g=>`<optgroup label="${g[1]}">${C.filter(c=>c.g===g[0]).map(c=>`<option value="${c.c}">${c.n}</option>`).join('')}</optgroup>`).join('');$('#cause').onchange=e=>go({k:'one',d:+e.target.value});
$('#pages').addEventListener('click',e=>{const c=e.target.closest('[data-c]'),p=e.target.closest('[data-p]'),a=e.target.closest('[data-a]');if(c){go({k:'one',d:+c.dataset.c});show('now')}else if(p)pick(p.dataset.p);else if(a)go({a:+a.dataset.a})});
function pick(i){S.c=i;V.draw();hash();show('one');if(innerWidth<=860)$('#tabs').scrollIntoView({behavior:RM?'auto':'smooth'})}
finder(q=>[...P.filter(p=>p.n.includes(q)||p.i.toLowerCase()===q).map(p=>({n:p.n,s:'国家',p:p.i})),...C.filter(c=>c.n.toLowerCase().includes(q)).map(c=>({n:c.n,s:GN[c.g],c:c.c}))],r=>{if(r.p)pick(r.p);else{go({k:'one',d:r.c});show('now')}});
const FT=window.FT||AGE.map(a=>[a,'']);
V=view($('#map'),{draw,hover,click:(x,y)=>{const k=hit(x,y);if(k!=null)pick(P[k].i)},resize:axis,max:12});stop();
load(`assets/w/${S.y}.js`).then(()=>{calc();show(S.c?'one':'now');go({})});document.fonts&&Promise.all(['500 20px NS','400 20px ZQ'].map(f=>document.fonts.load(f,'病'))).then(()=>{V.draw();axis()});window.__go=go;
})();
