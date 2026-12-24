"use strict";
(()=>{
const C=YX.causes,G=YX.nat,P=YX.places,nC=C.length,nA=20,nY=YX.years.length,GI=Object.fromEntries(G.map((g,i)=>[g[0],i])),PI=Object.fromEntries(P.map((p,i)=>[p.i,i]));
const AGE=['出生头 28 天','满月到 1 岁','1–4 岁',...Array.from({length:16},(_,i)=>`${5+i*5}–${9+i*5} 岁`),'85 岁以上'],AX=['0','月','1',...Array.from({length:16},(_,i)=>''+(5+i*5)),'85+'];
const S={p:'WLD',y:2023,a:-1,s:0,m:0,c:'g',n:0,d:0};
(()=>{const h=new URLSearchParams(location.hash.slice(1));for(const k in S)if(h.has(k)){const v=h.get(k);S[k]=typeof S[k]==='number'?+v:v}if(!(S.p in PI))S.p='WLD';if(!YX.years.includes(S.y))S.y=2023;if(!C.some(c=>c.c===S.d))S.d=0;if(!(S.a>=-1&&S.a<nA))S.a=-1})();
const pop={};P.forEach(p=>pop[p.i]=DEC(p.p));
function vec(p,y,a,s,m){const D=PD[p],o=new Float64Array(nC),yi=YX.years.indexOf(y);if(!D)return o;for(const x of s?[s-1]:[0,1])for(let g=a<0?0:a;g<(a<0?nA:a+1);g++){let q=((((m*2+x)*nY+yi)*nA)+g)*nC;for(let i=0;i<nC;i++)o[i]+=D[q+i]}return o}
function people(p,y,a,s){const D=pop[p],yi=YX.years.indexOf(y);let t=0;for(const x of s?[s-1]:[0,1])for(let g=a<0?0:a;g<(a<0?nA:a+1);g++)t+=D[(x*nY+yi)*nA+g];return t}
const sum=v=>v.reduce((a,b)=>a+b,0);
const pmS=C.reduce((t,c)=>t+(c.pm?c.pm.slice(19,24).reduce((a,b)=>a+(b||0),0):0),0);C.forEach(c=>c.ps=c.pm&&pmS?c.pm.slice(19,24).reduce((a,b)=>a+(b||0),0)/pmS:null);
// —— 国的方位：头在北，脚在南；外来的病在西岸
const HOME={inf:[.12,.5],resp:[.2,.24],mat:[.27,.9],neo:[.1,.82],nut:[.3,.7],con:[.4,.86],psy:[.4,.1],neu:[.58,.1],sen:[.74,.12],ora:[.28,.1],cvd:[.45,.36],res:[.33,.28],onc:[.64,.42],end:[.62,.66],dig:[.48,.62],uro:[.56,.86],ski:[.87,.24],msk:[.9,.46],acc:[.86,.68],vio:[.76,.88]};
let M,WW,HH,V;const shape=()=>{const r=$('#stage').getBoundingClientRect();return r.width/r.height>1.02?[1000,660]:[760,790]};
const nat=G.map(g=>({id:g[0],x:HOME[g[0]][0],y:HOME[g[0]][1]}));
let val=new Float64Array(nC),tot=0,ref=null,hov=null;
function build(){[WW,HH]=shape();M=Atlas.make(WW,HH,nat,C,{amp:WW>800?10:8,seed:5});if(tot)M.set([...val],0)}
const hex=(h)=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mix=(a,b,t)=>{const x=hex(a),y=hex(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const dcol=r=>{const t=Math.max(-1,Math.min(1,Math.log2(r)/2));return t<0?mix('#f0ecf3','#2f8f97',-t):mix('#f0ecf3','#c02a62',t)};
const fill=i=>{const c=C[i];if(S.c==='t')return TC[c.t];if(S.c==='d'){if(!ref||!ref.r[i])return'#e6e2ec';return dcol(ref.r[i])}const j=(i*37%11)/11;return mix(COL[c.g],j<.5?'#ffffff':'#7a4b7c',j<.5?.14*(1-j*2):.10*(j*2-1))};
const lum=h=>{const[r,g,b]=hex(h);return(r*.3+g*.59+b*.11)/255};
const last={};
function draw(V,now){
  const mv=M.tick(now),x=V.ctx,pad=V.w<600?10:26,top=V.w<600?74:18,bot=V.w<600?34:26,s=Math.min((V.w-2*pad)/WW,(V.h-top-bot)/HH),ox=(V.w-WW*s)/2,oy=top+(V.h-top-bot-HH*s)/2;
  V.s=s*V.k;V.ox=ox*V.k+V.x;V.oy=oy*V.k+V.y;const D=V.dpr;
  x.setTransform(D,0,0,D,0,0);x.fillStyle='#f3f2f8';x.fillRect(0,0,V.w,V.h);
  x.setTransform(D*V.s,0,0,D*V.s,D*V.ox,D*V.oy);x.lineJoin='round';
  const tr=(O)=>{x.moveTo(O[0],O[1]);for(let i=2;i<O.length;i+=2)x.lineTo(O[i],O[i+1]);x.closePath()};
  const L=Atlas.path(M.L,M.W,0,9);x.beginPath();tr(L);for(const[w,c]of[[34,'#ebe8f3'],[19,'#e2ddec'],[7,'#f9e3ea']]){x.strokeStyle=c;x.lineWidth=w;x.stroke()}x.fillStyle='#f9e3ea';x.fill();
  const u=1/Math.sqrt(V.k);
  for(const c of M.C){if(!c.on||!c.poly.length)continue;const a=c.a,O=Atlas.path(c.poly,M.W,Math.min(11,Math.sqrt(a)*.24),7);if(O.length<6)continue;c.O=O;x.beginPath();tr(O);x.fillStyle=c.f=fill(c.i);x.fill();
    if(S.n&&C[c.i].ps!=null){const ra=C[c.i].ps*M.A,p=Atlas.pole(c.poly),q=M.W.f(p.x,p.y);x.save();x.beginPath();tr(O);x.clip();x.beginPath();const R=Math.sqrt(ra/Math.PI);x.ellipse(q[0],q[1],R*1.12,R/1.12,(c.i%7)*.45,0,7);x.fillStyle='rgba(84,62,168,.40)';x.fill();x.restore()}
    x.beginPath();tr(O);x.strokeStyle='rgba(94,40,92,.42)';x.lineWidth=.7*u;x.stroke();x.strokeStyle='#fbeaf0';x.lineWidth=Math.min(1.7,Math.sqrt(a)*.09)*u;x.stroke();x.strokeStyle='rgba(94,40,92,.30)';x.lineWidth=.45*u;x.stroke()}
  for(const n of M.N){if(!n.on||n.poly.length<3)continue;const O=Atlas.path(n.poly,M.W,7,8);x.beginPath();tr(O);x.strokeStyle='#fff6f9';x.lineWidth=4.6*u;x.stroke();x.strokeStyle='rgba(66,28,74,.75)';x.lineWidth=1.05*u;x.stroke()}
  for(const i of[hov,S.d?C.findIndex(c=>c.c===S.d):null]){if(i==null)continue;const c=M.C[i];if(!c||!c.on||!c.O)continue;x.beginPath();tr(c.O);x.strokeStyle='#2a1c3a';x.lineWidth=2.6*u;x.stroke()}
  // —— 文字
  x.setTransform(D,0,0,D,0,0);x.textAlign='center';x.textBaseline='middle';const B=[],mob=V.w<600,min=mob?9:10;
  const vis=M.C.filter(c=>c.on&&c.poly.length&&c.a*V.s*V.s>330).sort((a,b)=>b.a-a.a);
  for(const c of vis){const cc=C[c.i],f=fit(x,c.poly,cc.n,V.s,mob?22:31,min);if(!f)continue;const q=M.W.f(f.p.x,f.p.y),X=q[0]*V.s+V.ox,Y=q[1]*V.s+V.oy;if(X<-50||X>V.w+50||Y<-30||Y>V.h+30)continue;
    const big=f.z>14.5&&f.p.r*V.s>f.z*(f.L.length*.6+.75),h=f.L.length*f.z*1.13;let y0=Y-(f.L.length-1)*f.z*.565-(big?f.z*.4:0);
    const dark=S.c==='t'&&cc.t>=3;x.fillStyle=dark?'#fff':'#23142f';x.font=`500 ${f.z.toFixed(1)}px NS,PingFang SC,sans-serif`;if(S.n&&!dark){x.strokeStyle='rgba(255,247,252,.62)';x.lineWidth=2.6;x.lineJoin='round'}
    f.L.forEach((t,i)=>{if(S.n&&!dark)x.strokeText(t,X,y0+i*f.z*1.13);x.fillText(t,X,y0+i*f.z*1.13)});
    if(big){const z=Math.max(10,f.z*.56);x.font=`400 ${z}px NS,PingFang SC,sans-serif`;x.globalAlpha=.82;const t=pct(val[c.i]/tot);if(S.n&&!dark)x.strokeText(t,X,y0+(f.L.length-1)*f.z*1.13+f.z*.62+z*.58);x.fillText(t,X,y0+(f.L.length-1)*f.z*1.13+f.z*.62+z*.58);x.globalAlpha=1}
    B.push([X-f.w/2-3,Y-h/2-(big?f.z*.4:0)-1,X+f.w/2+3,Y+h/2+(big?f.z*.5:0)+1])}
  const Ns=M.N.filter(n=>n.on&&n.poly.length>2&&n.C.filter(c=>c.on).length>1).sort((a,b)=>b.t-a.t);
  for(const n of Ns){const A2=n.a*V.s*V.s;if(A2<2600)continue;const name=G[n.i][1],w0=tw(x,name,F2)*1.12;let z=Math.max(13,Math.min(mob?22:34,Math.sqrt(A2)*.115)),best=null;const xs=n.poly.map(p=>p.x),ys=n.poly.map(p=>p.y),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),lp=last[n.i];
    for(;z>=12.5&&!best;z*=.82){const w=w0*z,h=z*1.05;for(let a=0;a<9;a++)for(let b=0;b<11;b++){const u=x0+(x1-x0)*(a+.5)/9,v=y0+(y1-y0)*(b+.5)/11;if(Atlas.inr(n.poly,u,v)<h*.45/V.s)continue;const sp=Atlas.span(n.poly,u,v,h*.7/V.s);if((u-sp[0])*V.s<w/2||(sp[1]-u)*V.s<w/2)continue;const q=M.W.f(u,v),X=q[0]*V.s+V.ox,Y=q[1]*V.s+V.oy;let o=0;for(const r of B){const ix=Math.min(r[2],X+w/2)-Math.max(r[0],X-w/2),iy=Math.min(r[3],Y+h/2)-Math.max(r[1],Y-h/2);if(ix>0&&iy>0)o+=ix*iy}if(o>0)continue;let sc=0;if(lp)sc+=Math.hypot(X-lp[0],Y-lp[1])*.02;sc+=Math.hypot(u-(x0+x1)/2,(v-(y0+y1)/2))/(x1-x0+y1-y0);if(!best||sc<best.sc)best={sc,X,Y,z,w,h}}}
    if(!best){delete last[n.i];continue}last[n.i]=[best.X,best.Y];x.font=`400 ${best.z.toFixed(1)}px ZQ,Songti SC,serif`;x.letterSpacing=(best.z*.12).toFixed(1)+'px';x.strokeStyle='rgba(255,248,251,.92)';x.lineWidth=best.z*.2;x.lineJoin='round';x.strokeText(name,best.X+best.z*.06,best.Y);x.fillStyle='#5b1f57';x.fillText(name,best.X+best.z*.06,best.Y);x.letterSpacing='0px';B.push([best.X-best.w/2,best.Y-best.h/2,best.X+best.w/2,best.Y+best.h/2])}
  if(mv)V.draw()}
const inv=(px,py)=>[(px-V.ox)/V.s,(py-V.oy)/V.s];
function hover(px,py){if(px<0){hov=null;tip();V.draw();return}const c=M.at(...inv(px,py)),i=c?c.i:null;if(i!==hov){hov=i;$('#map').classList.toggle('on',i!=null);V.draw()}if(i==null)return tip();const cc=C[i];let t=`<b>${esc(cc.n)}</b><br>${num(val[i])}${unit()}<span>，${pct(val[i]/tot)}</span>`;if(S.c==='d'&&ref&&ref.r[i])t+=`<br><span>同龄人每十万人的数字是 2000 年的 ${ref.r[i].toFixed(ref.r[i]<.1?2:1)} 倍</span>`;if(S.c==='t')t+=`<br><span>${TN[cc.t]}</span>`;if(S.n&&cc.ps!=null)t+=`<br><span>论文占 ${pct(cc.ps)}</span>`;tip(t,px,py)}
const unit=()=>S.m?' 健康年':' 人';
// —— 年龄条
const ax=$('#axis');let AXV=null,axs=null;
function axis(){const r=ax.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width)return;ax.width=r.width*d;ax.height=r.height*d;const x=ax.getContext('2d');x.scale(d,d);const W=r.width,H=r.height,h0=26,h1=H-20,w=W/nA;AXV={W,w};
  if(!axs)return;const mx=Math.max(...axs.map(a=>a.t));x.font='400 11.5px NS,sans-serif';x.textAlign='center';
  axs.forEach((a,i)=>{const X=i*w;x.fillStyle='#b9b1c9';const b=a.t/mx*(h0-5);x.fillRect(X+w*.2,h0-3-b,w*.6,b);let y=h0;const on=S.a<0||S.a===i;x.globalAlpha=on?1:.42;for(let g=0;g<G.length;g++){const q=a.g[g]/a.t*(h1-h0);if(q>0){x.fillStyle=COL[G[g][0]];x.fillRect(X+.5,y,w-1,q+.4);y+=q}}x.globalAlpha=1;
    const mob=w<24;x.fillStyle=S.a===i?'#b3245f':'#5d5270';x.font=(S.a===i?'700':'400')+` ${mob?10.5:12}px NS,sans-serif`;if(!mob||i%2===0&&i!==2||i===19||S.a===i)x.fillText(mob&&i===19?'85':AX[i],X+w/2,H-5)});
  if(S.a>=0){x.strokeStyle='#2a1c3a';x.lineWidth=2;x.strokeRect(S.a*w+1,h0-1,w-2,h1-h0+2)}ax.setAttribute('aria-valuenow',S.a);ax.setAttribute('aria-valuetext',S.a<0?'全部年龄':AGE[S.a])}
function stats(){axs=[];for(let a=0;a<nA;a++){const v=vec(S.p,S.y,a,S.s,S.m),g=new Float64Array(G.length);v.forEach((q,i)=>g[GI[C[i].g]]+=q);axs.push({t:sum(v),g})}}
// —— 状态
let playing=0;
async function go(ch,o={}){Object.assign(S,ch);const p=S.p;if(!PD[p])await load(`assets/d/${p}.js`);if(S.p!==p)return;
  if(ch.p||ch.y||ch.s!=null||ch.m!=null||o.first)stats();
  val=vec(S.p,S.y,S.a,S.s,S.m);tot=sum(val);const v0=vec(S.p,2000,S.a,S.s,S.m),p1=people(S.p,S.y,S.a,S.s),p0=people(S.p,2000,S.a,S.s);ref={v0,p0,p1,r:val.map((v,i)=>v0[i]>5&&v>=0?v/p1/(v0[i]/p0):0)};
  if(o.geo!==false)M.set([...val],o.first||RM?0:o.ms||750);V.draw();axis();ui();hash()}
const hash=()=>{const h=[];const D={p:'WLD',y:2023,a:-1,s:0,m:0,c:'g',n:0,d:0};for(const k in S)if(S[k]!==D[k])h.push(k+'='+S[k]);history.replaceState(null,'',h.length?'#'+h.join('&'):location.pathname+location.search)};
const place=()=>P[PI[S.p]];
function ui(){
  $('#place').value=S.p;$('#year').value=S.y;for(const[k,q]of[['sex','s'],['meas','m'],['col','c']])$$(`#${k} button`).forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===String(S[q])));$('#nuc').checked=!!S.n;$('#allage').setAttribute('aria-pressed',S.a<0);
  $('#head h1').textContent=S.a<0?place().n:AGE[S.a];const pp=people(S.p,S.y,S.a,S.s),sx=['','男性','女性'][S.s];
  $('#head p').innerHTML=`${S.a<0?'':esc(place().n)+' '}${S.y} 年${sx?'，'+sx:''}<br><b>${num(tot)}</b>${S.m?'个健康年损失':'人死亡'}${S.a===0?'':`<br>每十万人 <b>${rate(tot/pp)}</b>${S.m?' 年':' 人'}`}`;
  const L=$('#legend');if(S.c==='g')L.innerHTML=`<span><i style="background:${COL.inf}"></i>传染、孕产、营养</span><span><i style="background:${COL.cvd}"></i>慢性病</span><span><i style="background:${COL.acc}"></i>伤害</span>`;
  else if(S.c==='t')L.innerHTML=TN.slice(0,4).map((t,i)=>`<span><i style="background:${TC[i]};${i?'':'border:1px solid #a9a1b8'}"></i>${t}</span>`).join('');
  else L.innerHTML=[[.25,'降到四分之一'],[.5,'减半'],[1,'没变'],[2,'翻倍'],[4,'四倍']].map(([r,t])=>`<span><i style="background:${dcol(r)}"></i>${t}</span>`).join('');
  if(S.n)L.innerHTML+=`<span><i style="background:#8f7fc4"></i>核：占全部论文的份额，与细胞同一把尺</span>`;
  pages()}
const rate=r=>{r*=1e5;return r>=1000?Math.round(r).toLocaleString('en-US'):r>=100?r.toFixed(0):r>=10?r.toFixed(0):r>=1?r.toFixed(1):r.toFixed(2)};
let tab='now';const show=tabs(k=>{tab=k;pages()});
const li=(i,mx,v,txt)=>`<li><button data-c="${C[i].c}"><span class="n"><i style="background:${COL[C[i].g]}"></i>${esc(C[i].n)}</span><span class="b"><s style="width:${(v/mx*100).toFixed(1)}%;background:${COL[C[i].g]}"></s></span><span class="v">${txt}</span></button></li>`;
function pages(){const el=$(`.page[data-k=${tab}]`);({now:pNow,nat:pNat,one:pOne,about:pAbout})[tab](el)}
function pNow(el){if(!ref){el.innerHTML='<p class="note">正在读取数据</p>';return}const ord=[...val.keys()].sort((a,b)=>val[b]-val[a]).filter(i=>val[i]>0),W=WEN[S.a<0?'all':S.a],mx=val[ord[0]]||1;
  const ch=ord.filter(i=>Math.max(val[i],ref.v0[i]*ref.p1/ref.p0)/tot>.004&&ref.r[i]).map(i=>[i,ref.r[i]]).sort((a,b)=>a[1]-b[1]);const dn=ch.filter(c=>c[1]<.8).slice(0,5),up=ch.filter(c=>c[1]>1.2).slice(-5).reverse();
  const cl=[0,0,0,0,0];val.forEach((v,i)=>cl[C[i].t]+=v);
  const chl=(a)=>`<ul class="rows two">${a.map(([i,r])=>`<li><button data-c="${C[i].c}"><span class="n"><i style="background:${COL[C[i].g]}"></i>${esc(C[i].n)}</span><span class="v">${r<1?'降了 '+pct(1-r):r<2?'升了 '+pct(r-1):r.toFixed(1)+' 倍'}</span></button></li>`).join('')}</ul>`;
  el.innerHTML=`<h2>${W[0]}</h2><p>${W[1]}</p>${S.p!=='WLD'||S.y!==2023||S.s||S.m?`<p class="note">上面这段说的是全世界 2023 年的死亡。下面的数字随你的选择而变。</p>`:''}<h3>${S.m?'损失最多的':'死得最多的'}十种<small>${esc(place().n)}，${S.a<0?'全部年龄':AGE[S.a]}</small></h3><ul class="rows">${ord.slice(0,10).map(i=>li(i,mx,val[i],pct(val[i]/tot))).join('')}</ul>
  ${S.y>2000&&(dn.length||up.length)?`<h3>${S.a<0?'和 2000 年比':'和 2000 年的同龄人比'}<small>每十万人${S.a<0?'，未校正老龄化':''}</small></h3>${dn.length?chl(dn):''}${up.length?'<div style="height:12px"></div>'+chl(up):''}`:''}
  <h3>医学能做到哪一步</h3><p>这些${S.m?'损失':'死亡'}里，<b>${pct(cl[3]/tot)}</b> 出自已经能治愈或预防的病，${pct(cl[2]/tot)} 出自能长期控制的病，${pct((cl[0]+cl[1])/tot)} 出自还没有好办法的病。</p>
  ${S.a<0?'<a class="go" href="dutu.html">从这些地图里读出的几件事</a>':''}`}
function pNat(el){if(!ref)return;const g=new Float64Array(G.length);val.forEach((v,i)=>g[GI[C[i].g]]+=v);const o=[...g.keys()].sort((a,b)=>g[b]-g[a]);el.innerHTML=`<h2>二十国</h2><p class="note">按得病的来处和器官分。地图上头在北，脚在南；从外面来的病在西岸，伤害在东南。</p><ul class="rows">${o.map(k=>`<li><div class="r"><span class="n"><i style="background:${COL[G[k][0]]}"></i>${G[k][1]}</span><span class="b"><s style="width:${g[k]/g[o[0]]*100}%;background:${COL[G[k][0]]}"></s></span><span class="v">${pct(g[k]/tot)}</span></div></li>`).join('')}</ul>`}
const line=(vs,xl,o={})=>{const W=350,H=o.h||116,l=0,b=18,mx=Math.max(...vs.flat())*1.08||1,X=i=>l+4+(W-l-8)*i/(vs[0].length-1),Y=v=>H-b-(H-b-16)*v/mx;return`<svg class="mini" viewBox="0 0 ${W} ${H}" role="img"><path d="M0 ${H-b}H${W}" stroke="#cfc9dc"/>${vs.map((v,k)=>`<path d="${v.map((q,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(q).toFixed(1)).join('')}" fill="none" stroke="${o.c[k]}" stroke-width="2.2" stroke-linejoin="round"/>`).join('')}${xl.map(([i,t,a])=>`<text x="${X(i)}" y="${H-3}" font-size="11.5" fill="#7b718c" text-anchor="${a||'middle'}">${t}</text>`).join('')}${o.t||''}</svg>`};
function pOne(el){if(!PD[S.p]){el.innerHTML='<p class="note">正在读取数据</p>';return}const i=C.findIndex(c=>c.c===S.d);if(i<0){el.innerHTML='<h2>点一座城</h2><p>点地图上的任意一种病，看它在什么年纪来、这些年是涨是落、哪些国家最重，以及医学是怎样一步步追上它的。</p>';return}
  const c=C[i],pl=place(),rk=[...val].filter(v=>v>val[i]).length+1,D=PD[S.p],yi=YX.years.indexOf(S.y);
  const by=[0,1].map(s=>AGE.map((_,a)=>{const n=pop[S.p][(s*nY+yi)*nA+a];return n?D[((((S.m*2+s)*nY+yi)*nA)+a)*nC+i]/n*1e5:0}));
  if(!pl.T){pl.T=DEC(pl.t);pl.L=DEC(pl.lp)}const tr=Array.from({length:24},(_,y)=>pl.T[y*nC+i]/pl.L[y]*1e5),hasD=Math.max(...tr)>.0005;
  const sh=c.h.map(h=>SHI.d.find(d=>d.id===h)).filter(Boolean);
  el.innerHTML=`<h2>${esc(c.n)}</h2><p><span class="chip" style="background:${COL[c.g]}">${G[GI[c.g]][1]}</span><span class="chip" style="background:${TC[c.t]};color:${c.t>2?'#fff':'inherit'}">${TN[c.t]}</span></p>
  <div class="kv"><div><b>${num(val[i])}</b>${S.m?'个健康年损失':'人死亡'}，${S.a<0?'全部年龄':AGE[S.a]}</div><div><b>${val[i]?pct(val[i]/tot):'0'}</b>${val[i]?`占${esc(pl.n)}此时全部的份额，排第 ${rk}`:'此时此地没有记录'}</div></div>
  <h3>什么年纪来<small>每十万人${S.m?'损失的健康年':'死亡'}，${esc(pl.n)} ${S.y}</small></h3>${line(by,[[0,'出生','start'],[6,'20'],[10,'40'],[14,'60'],[19,'85+','end']],{c:['#4b3a8c','#c8447c']})}<p class="note" style="margin-top:2px"><b style="color:#4b3a8c">男</b>　<b style="color:#c8447c">女</b></p>
  ${hasD?`<h3>二十四年里的涨落<small>每十万人死亡，未按年龄校正</small></h3>${line([tr],[[0,'2000','start'],[10,'2010'],[20,'2020'],[23,'2023','end']],{c:['#b3245f'],h:96,t:`<text x="4" y="11" font-size="11.5" fill="#7b718c">${rate(tr[0]/1e5)}</text><text x="346" y="11" font-size="11.5" fill="#7b718c" text-anchor="end">${rate(tr[23]/1e5)}</text>`})}`:''}
  <h3>最重的十个国家<small>每十万人死亡，全部年龄，${S.y}</small></h3><div id="top10"><p class="note">正在读取各国数据</p></div>
  ${c.ps!=null?`<h3>研究得多不多</h3><p>2019–2023 年 PubMed 里以它为主题的论文有 ${num(c.pm.slice(19,24).reduce((a,b)=>a+(b||0),0))} 篇${c.ct!=null?`，其中临床试验报告 ${num(c.ct)} 篇`:''}。它占图上全部病种论文的 ${pct(c.ps)}。</p>`:''}
  ${sh.length?`<h3>医学怎样追上它</h3>${sh.slice(0,4).map(d=>`${sh.length>1?`<p style="margin:12px 0 0"><b>${d.n}</b></p>`:''}<ul class="tl">${d.e.map(e=>`<li class="${e[1][0]==='K'?'k':e[1][0]==='T'?'t':''}"><time>${yr(e[0])}</time><span>${esc(e[2])}</span></li>`).join('')}</ul>`).join('')}<a class="go" href="kaijiang.html#d=${sh[0].id}">在“开疆”里看它亮起来的那一年</a>`:''}
  ${c.c===1610?'<p class="note" style="margin-top:18px">如果你或身边的人正处在难关里，请找可信的人说一说，或拨打当地的心理援助热线。中国大陆可拨 12356。</p>':''}`;
  top10(i)}
async function top10(i){const y=S.y,d=S.d;if(!WD[y])await load(`assets/w/${y}.js`);const el=$('#top10');if(!el||S.y!==y||S.d!==d)return;const N0=P.findIndex(p=>!p.g),yi=YX.years.indexOf(y),W=WD[y],R=[];for(let k=N0;k<P.length;k++){const q=(k-N0)*nA*nC;let t=0,n=0;for(let a=0;a<nA;a++){t+=W[q+a*nC+i];n+=pop[P[k].i][yi*nA+a]+pop[P[k].i][(nY+yi)*nA+a]}R.push([k,t/n,t,n])}
  R.sort((a,b)=>b[1]-a[1]);const T=R.filter(r=>r[2]>=1&&r[3]>1e6).slice(0,10);if(!T.length){el.innerHTML='<p class="note">几乎没有人直接死于它。换“健康损失”看，更能看出它的分量。</p>';return}
  const cn=R.findIndex(r=>P[r[0]].i==='CHN')+1;el.innerHTML=`<ul class="rows">${T.map(r=>`<li><button data-p="${P[r[0]].i}"><span class="n">${esc(P[r[0]].n)}</span><span class="b"><s style="width:${r[1]/T[0][1]*100}%;background:${COL[C[i].g]}"></s></span><span class="v">${rate(r[1])}</span></button></li>`).join('')}</ul><p class="note" style="margin-top:6px">只列人口过百万的国家。老龄化的国家在老年病上自然靠前。</p>`}
function pAbout(el){el.innerHTML=ABOUT}
$('#pages').addEventListener('click',e=>{const c=e.target.closest('[data-c]'),p=e.target.closest('[data-p]');if(c)pick(+c.dataset.c);else if(p)go({p:p.dataset.p})});
function pick(code){S.d=code;V.draw();hash();show('one');if(innerWidth<=860)$('#tabs').scrollIntoView({behavior:RM?'auto':'smooth'})}
// —— 播放
function stop(){playing=0;$('#play').innerHTML=PLAY;$('#play').setAttribute('aria-label','从出生播放到老')}
function play(){playing=1;$('#play').innerHTML=PAUSE;$('#play').setAttribute('aria-label','暂停');if(S.a===nA-1)S.a=-1;const step=()=>{if(!playing)return;if(S.a>=nA-1)return stop();go({a:S.a+1},{ms:1050});if(tab!=='now')show('now');setTimeout(step,1900)};step()}
$('#play').onclick=()=>playing?stop():play();$('#allage').onclick=()=>{stop();go({a:-1})};
let dg=0;const axp=e=>{const r=ax.getBoundingClientRect(),a=Math.max(0,Math.min(nA-1,Math.floor((e.clientX-r.left)/r.width*nA)));if(a!==S.a){stop();go({a},{ms:480});if(tab==='nat'||tab==='about')show('now')}};
ax.addEventListener('pointerdown',e=>{dg=1;ax.setPointerCapture(e.pointerId);axp(e)});ax.addEventListener('pointermove',e=>dg&&axp(e));ax.addEventListener('pointerup',()=>dg=0);ax.addEventListener('pointercancel',()=>dg=0);
addEventListener('keydown',e=>{if(/INPUT|SELECT/.test(e.target.tagName))return;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){stop();go({a:Math.max(-1,Math.min(nA-1,S.a+(e.key==='ArrowRight'?1:-1)))},{ms:480});e.preventDefault()}else if(e.key===' '&&e.target.tagName!=='BUTTON'){playing?stop():play();e.preventDefault()}else if(e.key==='Escape'){S.d=0;V.reset();show('now');hash()}});
$('#place').innerHTML=`<optgroup label="世界">${P.filter(p=>p.g).map(p=>`<option value="${p.i}">${p.n}</option>`).join('')}</optgroup><optgroup label="国家">${P.filter(p=>!p.g).sort((a,b)=>a.n.localeCompare(b.n,'zh-CN')).map(p=>`<option value="${p.i}">${p.n}</option>`).join('')}</optgroup>`;
$('#year').innerHTML=[...YX.years].reverse().map(y=>`<option>${y}</option>`).join('');
$('#place').onchange=e=>go({p:e.target.value});$('#year').onchange=e=>go({y:+e.target.value});
$('#sex').onclick=e=>e.target.dataset.v&&go({s:+e.target.dataset.v});$('#meas').onclick=e=>e.target.dataset.v&&go({m:+e.target.dataset.v},{ms:1100});$('#col').onclick=e=>e.target.dataset.v&&go({c:e.target.dataset.v},{geo:false});$('#nuc').onchange=e=>go({n:+e.target.checked},{geo:false});
if(!pmS)$('#nuc').closest('label').hidden=true;
finder(q=>[...C.filter(c=>c.n.toLowerCase().includes(q)||c.h.some(h=>(SHI.d.find(d=>d.id===h)||{n:''}).n.toLowerCase().includes(q))).map(c=>({n:c.n,s:G[GI[c.g]][1],c:c.c})),...P.filter(p=>p.n.includes(q)||p.i.toLowerCase()===q).map(p=>({n:p.n,s:'地方',p:p.i}))],r=>r.p?go({p:r.p}):pick(r.c));
build();V=view($('#map'),{draw,hover,click:(x,y)=>{const c=M.at(...inv(x,y));if(c)pick(C[c.i].c)},resize:()=>{const[a]=shape();if(a!==WW)build();axis()},max:10});stop();show(S.d?'one':'now');
const boot=()=>go({},{first:1});boot();document.fonts&&Promise.all(['500 20px NS','400 20px ZQ','700 20px NS'].map(f=>document.fonts.load(f,'病'))).then(()=>{MW.clear();V.draw();axis()});
window.__S=S;window.__go=go;window.__M=()=>M;
})();
