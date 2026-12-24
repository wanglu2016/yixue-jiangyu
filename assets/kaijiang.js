"use strict";
(()=>{
const D=SHI.d,G=SHI.nat,n=D.length,GI=Object.fromEntries(G.map((g,i)=>[g[0],i]));
const FT=['#0c0a16','#143a45','#17806f','#74d98c','#fdfbd0'],TX=['还没有办法','能减轻','能长期控制','能治愈或预防','绝迹或接近绝迹'];
D.forEach(d=>{d.k1=1e4;d.k2=1e4;d.t=[0,1e4,1e4,1e4,1e4];for(const[y,s]of d.e){if(s==='K1')d.k1=Math.min(d.k1,y);if(s==='K2')d.k2=Math.min(d.k2,y);if(s[0]==='T')for(let q=1;q<=+s[1];q++)d.t[q]=Math.min(d.t[q],y)}d.k1=Math.min(d.k1,d.k2,...d.t.slice(1));d.vis=d.k1});
const lv=(d,y)=>{let q=0;for(let i=1;i<5;i++)if(d.t[i]<=y)q=i;return q};
// 时间轴：越近越疏
const K=[[1500,0],[1700,.07],[1800,.16],[1850,.25],[1900,.42],[1950,.66],[2000,.90],[2026,1]],Y0=1500,Y1=2026;
const y2x=y=>{y=Math.max(Y0,Math.min(Y1,y));for(let i=1;i<K.length;i++)if(y<=K[i][0])return K[i-1][1]+(K[i][1]-K[i-1][1])*(y-K[i-1][0])/(K[i][0]-K[i-1][0]);return 1},x2y=x=>{x=Math.max(0,Math.min(1,x));for(let i=1;i<K.length;i++)if(x<=K[i][1])return K[i-1][0]+(K[i][0]-K[i-1][0])*(x-K[i-1][1])/(K[i][1]-K[i-1][1]);return Y1};
const ERA=[
[1500,'黑屋子','欧洲人带着天花上了美洲的岸。医书里病名不少，却大多只是症状：发热、水肿、痨、疝。在这里点亮的几个细胞，多半靠运气和经验，比如戴眼镜，比如种人痘。'],
[1700,'第一批对照','1747 年，林德在军舰上把十二个坏血病人分成六组，只有吃柑橘的两人很快好了。1796 年，詹纳给一个八岁男孩种了牛痘。没有人知道为什么有效，但它们有效。'],
[1800,'听见和看见','雷奈克把纸卷成筒，第一次听清病人的胸腔。巴黎的医生把床边的症状和死后的解剖对起来，病开始有了确定的位置，一个接一个有了名字。能治的仍然极少。'],
[1846,'不痛，然后不烂','1846 年乙醚麻醉公开演示，1867 年李斯特发表消毒法。中间隔着塞麦尔维斯：他让医生洗手，产妇死得少了，同行却不信。外科从此能走进腹腔、胸腔。'],
[1876,'抓住元凶','科赫证明炭疽由细菌引起。此后二十多年，结核、霍乱、白喉、破伤风、鼠疫的病原一一现形。图上成片的核亮起来，细胞质却还是暗的：知道是谁干的，还拿它没有办法。'],
[1900,'血清、维生素与激素','白喉抗毒素、六〇六、胰岛素、吃生肝治恶性贫血。人们发现有些病不是多了什么，而是少了什么。脚气病、糙皮病、佝偻病，补上就好。'],
[1935,'神药年代','1935 年磺胺，1941 年青霉素第一次用于病人，1944 年链霉素。十来年里，细菌感染整片亮起。肺炎、产褥热、心内膜炎、梅毒，从死刑变成一张处方。'],
[1950,'机器、疫苗与随机试验','透析、人工心肺机、起搏器、监护室接连出现。脊灰疫苗试验动用了一百多万儿童。多尔和希尔证明吸烟致癌。医学学会了用随机对照来检验自己。'],
[1970,'慢下来的一仗','感染退下去，剩下的是心脏、血管、肿瘤和精神。它们没有单一的元凶，药多半只能压住，不能拔根。同一时期天花绝迹，靠的是一种一百八十年前的疫苗。'],
[1985,'艾滋病十五年','1981 年认出，1983 年找到病毒，1996 年三药联合。从未有一种病被这样快地追上。幽门螺杆菌同时改写了胃溃疡：原来它是一种传染病。'],
[2000,'按基因下药','伊马替尼让慢粒白血病人每天吃一片药活到老。丙肝可以治愈。靶向药、单抗、免疫治疗接连而来，但它们常常只对一部分人有效，也常常很贵。'],
[2015,'改写与反复','基因疗法让患脊髓性肌萎缩的婴儿学会走路，新冠疫苗不到一年问世。2026 年，乙肝第一次有了功能性治愈的药。同一年，刚果（金）的埃博拉死了六千多人，美国丢了麻疹消除资格：点亮过的地方，也会再暗下去。']];
const HOME={inf:[.13,.42],resp:[.27,.18],mat:[.25,.86],neo:[.1,.78],nut:[.3,.62],con:[.42,.9],psy:[.46,.1],neu:[.64,.12],sen:[.84,.2],cvd:[.48,.36],res:[.38,.3],onc:[.68,.44],end:[.62,.68],imm:[.88,.5],dig:[.48,.6],uro:[.6,.88],inj:[.82,.8]};
let M,WW,HH,V,Y=2026,sel=null,hov=null,tab='now';const flash=new Map();
{const h=new URLSearchParams(location.hash.slice(1));if(h.has('y'))Y=Math.max(Y0,Math.min(Y1,+h.get('y')||2026));if(h.has('d'))sel=D.findIndex(d=>d.id===h.get('d'));if(sel<0)sel=null}
const shape=()=>{const r=$('#stage').getBoundingClientRect();return r.width/r.height>1.02?[1000,660]:[760,760]};
function build(){[WW,HH]=shape();M=Atlas.make(WW,HH,G.map(g=>({id:g[0],x:HOME[g[0]][0],y:HOME[g[0]][1]})),D,{amp:WW>800?11:9,seed:8,exp:2.3});M.set(D.map(d=>.55+d.w*d.w*.16),0);M.solve(40);for(const c of M.C){c.O=Atlas.path(c.poly,M.W,Math.min(11,Math.sqrt(c.a)*.26),6);c.P=new Path2D();const O=c.O;c.P.moveTo(O[0],O[1]);for(let i=2;i<O.length;i+=2)c.P.lineTo(O[i],O[i+1]);c.P.closePath();c.p=Atlas.pole(c.poly);c.q=M.W.f(c.p.x,c.p.y)}
  for(const g of M.N){const O=Atlas.path(g.poly,M.W,7,8);g.P=new Path2D();g.P.moveTo(O[0],O[1]);for(let i=2;i<O.length;i+=2)g.P.lineTo(O[i],O[i+1]);g.P.closePath()}}
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mixc=(a,b,t)=>{const x=hex(a),y=hex(b);return x.map((v,i)=>Math.round(v+(y[i]-v)*t))};
// 某年的颜色：事件后几年内渐亮
const FADE=()=>playing?4:0;
function col(d,y){const q=lv(d,y);if(!q)return hex(FT[0]);const f=FADE(),t=f?Math.min(1,(y-d.t[q])/f+.15):1;let p=0;for(let i=1;i<q;i++)if(d.t[i]<d.t[q])p=i;return mixc(FT[p],FT[q],t)}
function draw(V,now){const x=V.ctx,D2=V.dpr,mob=V.w<600,pad=mob?10:28,top=mob?86:16,bot=mob?58:30,s=Math.min((V.w-2*pad)/WW,(V.h-top-bot)/HH);V.s=s*V.k;V.ox=(V.w-WW*s)/2*V.k+V.x;V.oy=(top+(V.h-top-bot-HH*s)/2)*V.k+V.y;
  x.setTransform(D2,0,0,D2,0,0);x.fillStyle='#07060d';x.fillRect(0,0,V.w,V.h);x.setTransform(D2*V.s,0,0,D2*V.s,D2*V.ox,D2*V.oy);x.lineJoin='round';const u=1/Math.sqrt(V.k),y=Y;
  for(const c of M.C){const d=D[c.i],k1=d.k1<=y,k2=d.k2<=y,rgb=col(d,y),q=lv(d,y);x.fillStyle=`rgb(${rgb})`;x.fill(c.P);
    if(k2){const r=Math.sqrt(c.a)*.30,g=x.createRadialGradient(c.q[0],c.q[1],0,c.q[0],c.q[1],r*1.55),al=q>=3?.62:.95;g.addColorStop(0,`rgba(96,132,255,${al})`);g.addColorStop(.5,`rgba(58,84,226,${al*.85})`);g.addColorStop(1,'rgba(30,40,150,0)');x.save();x.clip(c.P);x.fillStyle=g;x.beginPath();x.arc(c.q[0],c.q[1],r*1.6,0,7);x.fill();x.restore()}
    x.strokeStyle='#07060d';x.lineWidth=2*u;x.stroke(c.P);x.strokeStyle=k1?(q>=3?'rgba(200,255,214,.8)':'rgba(122,140,214,.75)'):'rgba(74,68,110,.34)';x.lineWidth=(k1?.9:.6)*u;x.stroke(c.P)}
  for(const g of M.N){x.strokeStyle='#07060d';x.lineWidth=4.4*u;x.stroke(g.P);x.strokeStyle='rgba(140,132,190,.38)';x.lineWidth=.8*u;x.stroke(g.P)}
  let more=false;x.globalCompositeOperation='lighter';for(const[i,t0]of flash){const t=(now-t0)/1300;if(t>=1){flash.delete(i);continue}more=true;const c=M.C[i],a=(1-t)**2;x.fillStyle=`rgba(190,255,210,${.55*a})`;x.fill(c.P);x.strokeStyle=`rgba(220,255,230,${.8*a})`;x.lineWidth=(2+16*t)*u;x.stroke(c.P)}x.globalCompositeOperation='source-over';
  for(const i of[hov,sel])if(i!=null){x.strokeStyle='#fff';x.lineWidth=2.2*u;x.stroke(M.C[i].P)}
  x.setTransform(D2,0,0,D2,0,0);x.textAlign='center';x.textBaseline='middle';const B=[],min=mob?8.6:9.6;
  for(const c of[...M.C].sort((a,b)=>b.a-a.a)){const d=D[c.i];if(d.k1>y)continue;if(!c.F||c.Fs!==V.s){c.F=fit(x,c.poly,d.n,V.s,mob?17:21,min);c.Fs=V.s}const f=c.F;if(!f)continue;const X=c.q[0]*V.s+V.ox,Y2=c.q[1]*V.s+V.oy;if(X<-40||X>V.w+40||Y2<-30||Y2>V.h+30)continue;const q=lv(d,y);x.font=`500 ${f.z.toFixed(1)}px NS,PingFang SC,sans-serif`;x.lineJoin='round';
    x.fillStyle=q>=3?'#06180f':q?'#f0fff8':d.k2<=y?'#fff':'#9aa0c4';if(q>=3){x.strokeStyle=q===4?'rgba(253,251,208,.7)':'rgba(150,232,170,.75)';x.lineWidth=3.2}else{x.strokeStyle='rgba(6,8,22,.72)';x.lineWidth=3.2}
    f.L.forEach((t,i)=>{const yy=Y2+(i-(f.L.length-1)/2)*f.z*1.13;x.strokeText(t,X,yy);x.fillText(t,X,yy)});B.push([X-f.w/2-2,Y2-f.L.length*f.z*.56-1,X+f.w/2+2,Y2+f.L.length*f.z*.56+1])}
  // 国名：沿国界找空处，找不到就不写
  for(const g of M.N){const nm=G[g.i][1],w0=tw(x,nm,F2)*1.14,xs=g.poly.map(p=>p.x),ys=g.poly.map(p=>p.y),x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys);let best=null;for(let z=mob?13.5:23;z>=(mob?11:12.5)&&!best;z*=.85){const w=w0*z+4,h=z*1.35;for(let a=0;a<11;a++)for(let b=0;b<15;b++){const p=x0+(x1-x0)*(a+.5)/11,v=y0+(y1-y0)*(b+.5)/15;if(!Atlas.inside(g.poly,p,v))continue;const q=M.W.f(p,v),X=q[0]*V.s+V.ox,Yy=q[1]*V.s+V.oy;if(V.k===1&&(X-w/2<4||X+w/2>V.w-4))continue;let o=0;for(const r of B){const ix=Math.min(r[2],X+w/2)-Math.max(r[0],X-w/2),iy=Math.min(r[3],Yy+h/2)-Math.max(r[1],Yy-h/2);if(ix>0&&iy>0)o+=ix*iy}if(o>w*h*.015)continue;const sc=o/(w*h)*3+Math.hypot(p-(x0+x1)/2,v-(y0+y1)/2)/(x1-x0+y1-y0);if(!best||sc<best.sc)best={sc,X,Y:Yy,z,w,h}}}
    if(!best)continue;x.font=`400 ${best.z.toFixed(1)}px ZQ,Songti SC,serif`;x.letterSpacing=best.z*.14+'px';x.strokeStyle='rgba(7,6,13,.85)';x.lineWidth=best.z*.26;x.strokeText(nm,best.X+best.z*.07,best.Y);x.fillStyle='#ffc9de';x.fillText(nm,best.X+best.z*.07,best.Y);x.letterSpacing='0px';B.push([best.X-best.w/2,best.Y-best.h/2,best.X+best.w/2,best.Y+best.h/2])}
  if(more)V.draw()}
// —— 年代条
const ax=$('#axis'),Wt=D.reduce((t,d)=>t+d.w,0);
function axis(){const r=ax.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);if(!r.width)return;ax.width=r.width*d;ax.height=r.height*d;const x=ax.getContext('2d');x.scale(d,d);const W=r.width-8,H=r.height,h0=20,h1=H-20,N=Math.min(400,W);x.fillStyle='#0c0a16';x.fillRect(4,h0,W,h1-h0);
  const Ys=[...Array(N+1)].map((_,i)=>x2y(i/N)),cum=Ys.map(y=>{const o=[0,0,0,0,0];let k=0;for(const q of D){o[lv(q,y)]+=q.w;if(q.k2<=y&&!lv(q,y))k+=q.w}return{o,k}});
  let base=cum.map(()=>0);const layer=(get,c)=>{x.beginPath();const nb=base.map((b,i)=>b+get(cum[i])/Wt);nb.forEach((b,i)=>x.lineTo(4+W*i/N,h1-(h1-h0)*b));for(let i=N;i>=0;i--)x.lineTo(4+W*i/N,h1-(h1-h0)*base[i]);x.fillStyle=c;x.fill();base=nb};
  layer(c=>c.o[4],FT[4]);layer(c=>c.o[3],FT[3]);layer(c=>c.o[2],FT[2]);layer(c=>c.o[1],'#1f5a69');layer(c=>c.k,'#3246c4');
  x.font='400 12px NS,sans-serif';x.textAlign='center';x.fillStyle='#8f94b4';for(const y of r.width<520?[1500,1800,1900,1950,2000]:[1500,1700,1800,1850,1900,1925,1950,1975,2000,2026]){const X=4+W*y2x(y);x.fillText(y,Math.max(16,Math.min(W-10,X)),H-5);x.fillRect(X,h1,1,3)}
  const X=4+W*y2x(Y);x.fillStyle='#fff';x.fillRect(X-1,h0-8,2,h1-h0+8);x.beginPath();x.arc(X,h0-9,5,0,7);x.fill();ax.setAttribute('aria-valuenow',Math.round(Y))}
// —— 面板
const cnt=y=>{let a=0,b=0,c=[0,0,0,0,0];for(const d of D){if(d.k1<=y)a++;if(d.k2<=y)b++;c[lv(d,y)]++}return{a,b,c}};
function head(){const y=Math.round(Y),c=cnt(y);$('#head h1').textContent=y;$('#head p').innerHTML=`<span>${n} 种病，</span><span>认出 <b>${c.a}</b></span><span>找到病因 <b>${c.b}</b></span><span>能长期控制 <b>${c.c[2]}</b></span><span>能治愈或预防 <b>${c.c[3]+c.c[4]}</b></span>`}
$('#legend').innerHTML=[['#0c0a16','transparent','已认出'],['#0c0a16','#5a78ff','找到病因'],[FT[1],'transparent',TX[1]],[FT[2],'transparent',TX[2]],[FT[3],'transparent',TX[3]],[FT[4],'transparent',TX[4]]].map(([a,b,t])=>`<span><i class="cell" style="background:${a};--n:${b}"></i>${t}</span>`).join('');
const show=tabs(k=>{tab=k;pages()});
const tl=(d,hl)=>`<ul class="tl">${d.e.map(e=>`<li class="${e[1][0]==='K'?'k':e[1][0]==='T'?'t':''}"${e[0]>hl?' style="opacity:.45"':''}><time>${yr(e[0])}</time><span>${esc(e[2])}</span></li>`).join('')}</ul>`;
let lastE=-1;
function pNow(el){const y=Math.round(Y);let k=0;ERA.forEach((e,i)=>{if(e[0]<=y)k=i});const E=[];D.forEach((d,i)=>d.e.forEach(e=>{if(e[0]<=y)E.push([e,i])}));E.sort((a,b)=>b[0][0]-a[0][0]);const L=E.slice(0,14),e=ERA[k],nx=ERA[k+1]?ERA[k+1][0]:null;
  el.innerHTML=`<p class="note">${e[0]}${nx?'–'+nx:' 至今'}</p><h2>${e[1]}</h2><p>${e[2]}</p><h3>到此时为止最近的事</h3><ul class="tl">${L.map(([q,i])=>`<li class="${q[1][0]==='K'?'k':q[1][0]==='T'?'t':''}"><time>${yr(q[0])}</time><span><a href="#" data-d="${i}">${D[i].n}</a>　${esc(q[2])}</span></li>`).join('')}</ul>`}
function pOne(el){if(sel==null){el.innerHTML='<h2>点一个细胞</h2><p>看这种病哪年被认出，哪年找到病因，哪年有了办法。也可以在上面搜索病名或人名。</p>';return}const d=D[sel],q=lv(d,2026),gp=d.k2<1e4&&d.t[3]<1e4?d.t[3]-d.k2:null;
  el.innerHTML=`<p class="note">${G[GI[d.g]][1]}</p><h2>${d.n}</h2><p><span class="chip" style="background:${TC[q]};color:${q>2?'#fff':'inherit'}">今天${TX[q]}</span></p>${tl(d,Y)}<p class="note" style="margin-top:14px"><b style="color:#4b3a8c">紫色年份</b>是认识上的一步，<b style="color:#b3245f">红色年份</b>是治疗或预防上了一级。${gp==null?(d.k2===1e4?'它的根本原因至今没有定论。':''):gp>0?`从找到病因到能治愈或预防，隔了 ${gp} 年。`:gp<0?`先有办法，${-gp} 年以后才明白病因。`:''}</p>`}
function pGap(el){const R=D.filter(d=>d.k2<1e4&&d.t[3]<1e4&&d.k2>1500&&d.t[3]>1500).map(d=>[d,d.t[3]-d.k2]);const a=[...R].sort((p,q)=>q[1]-p[1]).slice(0,10),b=[...R].sort((p,q)=>p[1]-q[1]).slice(0,10),un=D.filter(d=>d.k2<1950&&lv(d,2026)<3).sort((p,q)=>p.k2-q.k2).slice(0,10),mx=a[0][1],mn=-b[0][1];
  const med=(f)=>{const v=R.filter(f).map(r=>r[1]).sort((p,q)=>p-q);return v[v.length>>1]};
  const row=(d,v,w,c)=>`<li><button data-d="${D.indexOf(d)}"><span class="n">${d.n}</span><span class="b"><s style="width:${w*100}%;background:${c}"></s></span><span class="v">${v}</span></button></li>`;
  el.innerHTML=`<h2>知道和做到之间</h2><p>先找到病因、后来才能治愈或预防的有 ${R.filter(r=>r[1]>0).length} 种，先有办法、后来才懂的有 ${R.filter(r=>r[1]<0).length} 种。十九世纪找到病因的，中位数要再等 ${med(r=>r[1]>0&&r[0].k2>=1800&&r[0].k2<1900)} 年；1950 年以后找到的，是 ${med(r=>r[1]>0&&r[0].k2>=1950)} 年。后一个数字偏小，因为还在等的没有算进来。</p><h3>等得最久的<small>找到病因到能治愈或预防，年</small></h3><ul class="rows">${a.map(r=>row(r[0],r[1],r[1]/mx,'#7b5bb0')).join('')}</ul><h3>先会治，后来才懂的<small>早了多少年</small></h3><ul class="rows">${b.map(r=>row(r[0],-r[1],-r[1]/mn,'#c8447c')).join('')}</ul><h3>1950 年前就找到病因，今天仍不能根治也不能可靠预防</h3><ul class="rows two">${un.map(d=>`<li><button data-d="${D.indexOf(d)}"><span class="n">${d.n}</span><span class="v">${d.k2}</span></button></li>`).join('')}</ul>`}
function pAbout(el){el.innerHTML=`<h2>怎么读这张图</h2><p>一个细胞是一种病。蓝色的核亮起，表示找到了病因；细胞质由暗转绿、转亮，表示治疗或预防上了一级。</p><p>级别按得到当时最好照顾的病人算：${TX.slice(1).map(t=>'“'+t+'”').join('、')}。“能治愈或预防”指多数病人及时用上就能治好，或者有可靠的办法不让它发生。</p><p>细胞的大小是它在历史上害人的分量，分五档，由编者估计。今天各种病的准确分量请看<a href="index.html">病域</a>。</p><h3>边界</h3><p>${n} 种病、${D.reduce((t,d)=>t+d.e.length,0)} 个条目由 AI（Claude）选定和撰写，2026 年的进展逐条查过新闻与官方公告，更早的条目凭其知识整理，没有请专家逐条核对。归功于谁、哪一年算“找到病因”，医学史上常有争论，这里只取一种说法。发现错误请到 <a href="https://github.com/wanglu2016/yixue-jiangyu/issues">Issues</a> 指出。</p><p>一种病整体点亮，不等于每个病人都能得救，更不等于每个国家都用得上。这件事在<a href="dutu.html">读图</a>里细说。本站不能代替看病。</p>`}
function pages(){({now:pNow,one:pOne,gap:pGap,about:pAbout})[tab]($(`.page[data-k=${tab}]`))}
let lp=0;function set(y,quiet){const o=Y;Y=Math.max(Y0,Math.min(Y1,y));if(playing)D.forEach((d,i)=>{for(const[yy,s]of d.e)if(s[0]==='T'&&yy>o&&yy<=Y&&d.t[+s[1]]===yy)flash.set(i,performance.now())});V.draw();axis();head();const t=performance.now();if(tab==='now'&&(!quiet||t-lp>260)){lp=t;pages()}else if(tab==='one'&&!quiet)pages();if(!quiet)hash()}
const hash=()=>{const h=[];if(Math.round(Y)!==2026)h.push('y='+Math.round(Y));if(sel!=null)h.push('d='+D[sel].id);history.replaceState(null,'',h.length?'#'+h.join('&'):location.pathname+location.search)};
let playing=0;function stop(){if(playing){playing=0;pages();hash()}$('#play').innerHTML=PLAY;V&&V.draw()}
function play(){playing=1;$('#play').innerHTML=PAUSE;if(Y>=Y1)Y=Y0;let t0=performance.now(),p0=y2x(Y);if(tab!=='now')show('now');const st=t=>{if(!playing)return;const p=p0+(t-t0)/52000;set(x2y(p),true);if(p>=1){stop();return}requestAnimationFrame(st)};requestAnimationFrame(st)}
$('#play').onclick=()=>playing?stop():play();$('#today').onclick=()=>{stop();set(2026)};
let dg=0;const axp=e=>{const r=ax.getBoundingClientRect();stop();set(Math.round(x2y((e.clientX-r.left-4)/(r.width-8))));};ax.addEventListener('pointerdown',e=>{dg=1;ax.setPointerCapture(e.pointerId);axp(e)});ax.addEventListener('pointermove',e=>dg&&axp(e));ax.addEventListener('pointerup',()=>dg=0);ax.addEventListener('pointercancel',()=>dg=0);
function pick(i){sel=i;V.draw();hash();show('one');if(innerWidth<=860)$('#tabs').scrollIntoView({behavior:RM?'auto':'smooth'})}
$('#pages').addEventListener('click',e=>{const a=e.target.closest('[data-d]');if(a){e.preventDefault();pick(+a.dataset.d)}});
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const st=e.shiftKey?10:1;if(e.key==='ArrowRight'||e.key==='ArrowLeft'){stop();set(Math.round(Y)+(e.key==='ArrowRight'?st:-st));e.preventDefault()}else if(e.key===' '&&e.target.tagName!=='BUTTON'){playing?stop():play();e.preventDefault()}else if(e.key==='Escape'){sel=null;V.reset();show('now');hash()}});
finder(q=>{const R=[];D.forEach((d,i)=>{if(d.n.toLowerCase().includes(q))R.unshift({n:d.n,s:G[GI[d.g]][1],i});else{const e=d.e.find(e=>e[2].toLowerCase().includes(q));if(e)R.push({n:d.n,s:yr(e[0])+' '+(e[2].length>14?e[2].slice(0,14)+'…':e[2]),i})}});return R},r=>pick(r.i));
const inv=(px,py)=>[(px-V.ox)/V.s,(py-V.oy)/V.s];
function hover(px,py){const c=px<0?null:M.at(...inv(px,py)),i=c?c.i:null;if(i!==hov){hov=i;$('#map').classList.toggle('on',i!=null);V.draw()}if(i==null)return tip();const d=D[i],y=Math.round(Y),q=lv(d,y),l=d.e.filter(e=>e[0]<=y).pop();tip(d.k1>y?`<b>还没有被认出的病</b>`:`<b>${d.n}</b><br>${TX[q]}${d.k2<=y?'，病因已明':'，病因未明'}${l?`<br><span>${yr(l[0])}　${esc(l[2])}</span>`:''}`,px,py)}
build();V=view($('#map'),{draw,hover,click:(x,y)=>{const c=M.at(...inv(x,y));if(c&&D[c.i].k1<=Y)pick(c.i)},resize:()=>{const[a]=shape();if(a!==WW)build();axis()},max:10});stop();head();show(sel!=null?'one':'now');
document.fonts&&Promise.all(['500 20px NS','400 20px ZQ'].map(f=>document.fonts.load(f,'病'))).then(()=>{MW.clear();M.C.forEach(c=>c.F=0);V.draw();axis()});window.__set=set;window.__M=()=>M;window.__D=D;
})();
