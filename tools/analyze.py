"""读图页的全部数字。用法 analyze.py 原始目录；写 assets/dutu-data.js，并把要点打印出来供撰文核对"""
import sys,os,json,re
import numpy as np
RAW=os.path.abspath(sys.argv[1]); os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
Z=np.load(RAW+'/all.npz',allow_pickle=True); A=Z['ALL'].astype(float); POP=Z['POP']; LONG=Z['LONG']; LP=Z['LP']; iso=list(Z['iso'])
s=open('assets/core.js',encoding='utf8').read(); Y=json.loads(s[len('window.YX='):-1]); C=Y['causes']; n=len(C); yr=Y['years']; y0,y1=yr.index(2000),yr.index(2023); nm=[c['n'] for c in C]; T=np.array([c['t'] for c in C]); ix={c['c']:i for i,c in enumerate(C)}
rk=np.array([not re.match('^其他|.*未定|.*其他后果',x) for x in nm]); inc=np.array([next((p.get('inc') for p in Y['places'] if p['i']==i),None) for i in iso],dtype=object); O={}
D,L=A[:,0],A[:,1]  # 国,性,年,龄,因
P0,P1=POP[:,:,y0],POP[:,:,y1]; rate0=D[:,:,y0]/P0[...,None]
exp=(rate0*P1[...,None]).sum((0,1,2)); act=D[:,:,y1].sum((0,1,2)); av=exp-act; o=np.argsort(-av)
O['avert']=dict(total=av.sum(),exp=exp.sum(),act=act.sum(),down=[[nm[i],av[i],exp[i],act[i],C[i]['g']] for i in o[:14]],up=[[nm[i],-av[i],exp[i],act[i],C[i]['g']] for i in o[::-1][:8]])
u5e=(rate0*P1[...,None])[:,:,:3].sum(); O['avert']['u5']=[u5e,D[:,:,y1,:3].sum(),D[:,:,y0,:3].sum()]
print('避免死亡',{k:(v if not isinstance(v,list) else '') for k,v in O['avert'].items()}); [print('  ',x[0],round(x[1]),round(x[2]),round(x[3])) for x in O['avert']['down']+O['avert']['up']]; print(' 五岁以下',O['avert']['u5'])
G=['LIC','LMC','UMC','HIC']; O['inc']=[]
for g in G:
    m=inc==g
    if not m.any(): continue
    d=D[m][:,:,y1].sum((0,1)); u=d[:16].sum(0); t=d.sum(0); O['inc'].append(dict(g=g,n=int(m.sum()),pop=P1[m].sum(),all=[t[T==k].sum()/t.sum() for k in range(4)],u70=[u[T==k].sum() for k in range(4)],rate70=u.sum()/P1[m][:,:,:16].sum()*1e5)); print(g,m.sum(),[round(x,3) for x in O['inc'][-1]['all']])
hi=inc=='HIC'
if not hi.any(): hi=np.isin(iso,['USA','JPN','DEU','FRA','GBR','CAN','AUS','KOR'])
rh=D[hi][:,:,y1].sum(0)/P1[hi].sum(0)[...,None]; ex=D[:,:,y1]-rh[None]*P1[...,None]; ex70=ex[:,:,:16]; e=ex70.sum((0,1,2)); o=np.argsort(-e); tot70=D[:,:,y1,:16].sum(); pos=e[e>0].sum(); O['gap']=dict(net=e.sum(),d70=tot70,top=[[nm[i],e[i],D[:,:,y1,:16,i].sum(),C[i]['g'],int(T[i])] for i in o[:14]],t3=float(e[(T==3)&(e>0)].sum()/pos)); print('若70岁以下死亡率同高收入国家',e.sum(),tot70,'T3占',O['gap']['t3']); [print('  ',x[0],round(x[1]),round(x[2])) for x in O['gap']['top']]
print('None inc',[iso[k] for k in range(len(iso)) if inc[k] not in G])
dd=D[:,:,y1].sum((0,1,2)); ll=L[:,:,y1].sum((0,1,2)); O['daly']=[[nm[i],ll[i]/ll.sum(),dd[i]/dd.sum(),C[i]['g']] for i in np.argsort(-ll)[:60]]; O['tot']=dict(d=dd.sum(),l=ll.sum(),pop=P1.sum()); print('总',O['tot']); [print('  ',x[0],'DALY%.2f%% 死%.2f%%'%(x[1]*100,x[2]*100)) for x in O['daly'][:30]]
if 'pm' in next(c for c in C if c['c']==30):
    ys=[yr.index(y) for y in(2019,2020,2021,2022,2023)]; l5=L[:,:,ys].sum((0,1,3)).mean(0); R=[]
    for i,c in enumerate(C):
        if c.get('pm') and l5[i]>1e6: p=sum(x or 0 for x in c['pm'][19:24]); R.append([nm[i],p,l5[i],p/(l5[i]*5/1e6),c['g'],c.get('ct')])
    R.sort(key=lambda r:-r[3]); med=sum(r[1] for r in R)/sum(r[2]*5/1e6 for r in R); O['res']=dict(rows=R,avg=med); print('每百万健康年论文 平均',med); [print('  ',r[0],r[1],round(r[2]),round(r[3])) for r in R]
w=P1.sum((0,1)); w=w/w.sum(); r=D[:,:,y1].sum(0)/P1.sum(0)[...,None]; asr=(r*w[None,:,None]).sum(1)*1e5; q=[[nm[i],asr[0,i],asr[1,i],asr[0,i]/asr[1,i],C[i]['g'],dd[i]] for i in range(n) if min(asr[:,i])>0 and dd[i]>1e5 and rk[i]]; q.sort(key=lambda x:-x[3]); O['sex']=q; print('男女比',asr.sum(1)); [print('  ',x[0],round(x[3],2)) for x in q]
def topc(a): v=D[:,:,y1][:,:,a].sum((1,2)); v=np.where(rk,v,0); return v.argmax(1)
import collections
for a,l in [([0],'新生儿'),([2],'1-4'),([5,6,7],'15-29'),([9,10],'35-44'),([15],'65-69'),([19],'85+')]: t=topc(a); print(l,collections.Counter(nm[i] for i in t).most_common(9))
t=topc([5,6,7]); O['young']=[[nm[i],k] for i,k in collections.Counter(int(x) for x in t).most_common()]; O['youngL']={nm[i]:[iso[k] for k in range(len(iso)) if t[k]==i] for i in set(t)}; 
for k,v in O['youngL'].items(): print(k,v)
W=LONG.sum(0); O['years']={nm[ix[c]]:[float(x) for x in W[:,ix[c]]] for c in(390,395,30,100,220,110,150,950,1130,1140) if c in ix}; O['yt']=[float(x) for x in W.sum(1)]; print({k:[round(x/1e4) for x in v[16:]] for k,v in O['years'].items()}); print('总',[round(x/1e4) for x in O['yt']])
aw=[]; WD=D.sum(0); WP=POP.sum(0); 
for a in range(20):
    v=WD[:,y1,a].sum(0); s2=np.where(rk,v,0).argsort()[::-1][:6]; print(Y['ages'][a],round(v.sum()/1e4,1),'万 每十万',round(v.sum()/WP[:,y1,a].sum()*1e5),[(nm[i],round(v[i]/v.sum()*100,1)) for i in s2])
def le(k,s,y):
    wd=[28/365,337/365,4]+[5]*16; l=1;e=0
    for a in range(20):
        m=(D[k][s,y,a].sum() if not isinstance(k,slice) else D[:,s,y,a].sum())/(POP[k][s,y,a] if not isinstance(k,slice) else POP[:,s,y,a].sum())
        if a==19: e+=l/m
        elif a==0:
            dt=(D[k][s,y,0].sum() if not isinstance(k,slice) else D[:,s,y,0].sum()); b=(POP[k][s,y,:2].sum() if not isinstance(k,slice) else POP[:,s,y,:2].sum())*1.025; q=1-dt/b; e+=l*28/365; l*=q
        else: q=np.exp(-m*wd[a]); e+=l*(1-q)/m if m>0 else l*wd[a]; l*=q
    return e
print('世界预期寿命',{y:[round(le(slice(None),s,yr.index(y)),1) for s in(0,1)] for y in yr})
f=RAW+'/us_causes.json'
if os.path.exists(f):
    u=json.load(open(f)); print(u[:1] if u else u)
    if u:
        k=[x for x in u[0]]; O['us']={}
        for x in u:
            c=x.get('leading_causes') or x.get('cause') or x.get('leading_cause'); O['us'].setdefault(c,[]).append([int(x['year']),float(x.get('age_adjusted_death_rate') or x.get('age_adjusted_rate') or 0)])
        for c in O['us']: O['us'][c].sort(); print(c,O['us'][c][0],O['us'][c][-1])
json.dump(O,open(RAW+'/analysis.json','w'),ensure_ascii=False)
open('assets/dutu-data.js','w',encoding='utf8').write('window.DT='+json.dumps(O,ensure_ascii=False,separators=(',',':'),default=float)+';')
