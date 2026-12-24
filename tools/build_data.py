"""把取来的原始数据压成页面用的文件。用法 build_data.py 原始目录
   assets/d/国家.js  一国：[死亡,DALY][男,女][年][年龄][病因]，对数量化的 uint16，gzip 后 base64
   assets/w/年.js    全部国家该年死亡（两性合计）：[国][年龄][病因]
   assets/core.js    病因、国家、年份、年龄、人口、科研"""
import sys,os,glob,json,gzip,base64
import numpy as np, pandas as pd
RAW=os.path.abspath(sys.argv[1]); os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
AG=['D0T27','M1T11','Y1T4']+[f'Y{a}T{a+4}' for a in range(5,85,5)]+['Y_GE85']
YR=[2000,2005,2010,2015,2019,2020,2021,2022,2023]
DROP={261,262,831,832,1331,1332,1333,1334,1335,1336,1337,1339,661,662,663,664,1141,1142,1231,1232,1233,1234}
rows=[l.rstrip('\n').split('\t') for l in open('tools/src/causes.tsv',encoding='utf8')]
CA=[r for r in rows if int(r[0]) not in DROP]; code=[int(r[0]) for r in CA]; ci={c:i for i,c in enumerate(code)}
STEP=.006; LO=.005
def enc(a):
    a=np.asarray(a,float); q=np.where(a<LO,0,np.round(np.log(np.maximum(a,LO)/LO)/STEP)+1).astype('<u2')
    b=q.ravel(); s=(b&255).astype('u1').tobytes()+(b>>8).astype('u1').tobytes()
    return base64.b64encode(gzip.compress(s,9,mtime=0)).decode()
zh=json.load(open('tools/src/country_zh.json',encoding='utf8'))
F=sorted(glob.glob(RAW+'/ghe/*.csv.gz')); iso=[os.path.basename(f)[:3] for f in F]; assert all(c in zh for c in iso),[c for c in iso if c not in zh]
nY,nA,nC=len(YR),len(AG),len(code); ALL=np.zeros((len(iso),2,2,nY,nA,nC)); POP=np.zeros((len(iso),2,nY,nA)); LONG=np.zeros((len(iso),24,nC)); LP=np.zeros((len(iso),24))
seen=set(); ai={a:i for i,a in enumerate(AG)}; yi={y:i for i,y in enumerate(YR)}; si={'MALE':0,'FEMALE':1}; chk=[]
for k,f in enumerate(F):
    d=pd.read_csv(f); seen|=set(d.cause.unique())
    tot=d[(d.cause==0)&(d.age.isin(ai))&(d.sex.isin(si))].deaths.sum()
    d=d[d.age.isin(ai)&d.sex.isin(si)]
    c=d[d.cause.isin(ci)]; chk.append((iso[k],c.deaths.sum()/tot if tot else 1))
    l=c.groupby(['year','cause']).deaths.sum()
    LONG[k][[y-2000 for y,_ in l.index],[ci[x] for _,x in l.index]]=l.values
    p=d.drop_duplicates(['year','age','sex'])
    q=p.groupby('year')['pop'].sum(); LP[k][q.index.values-2000]=q.values
    p=p[p.year.isin(yi)]; POP[k][p.sex.map(si),p.year.map(yi),p.age.map(ai)]=p['pop']
    c=c[c.year.isin(yi)]; ix=(c.sex.map(si).values,c.year.map(yi).values,c.age.map(ai).values,c.cause.map(ci).values)
    ALL[k,0][ix]=c.deaths; ALL[k,1][ix]=c.daly
bad=[x for x in chk if abs(x[1]-1)>.004]; print('病因合计与总数不符:',bad[:20],len(bad))
par={0,10,20,40,120,185,210,330,380,490,540,600,610,620,690,760,810,820,870,910,940,1020,1100,1170,1210,1260,1270,1340,1400,1470,1510,1520,1600}|DROP
print('表里没有的编码:',sorted(seen-set(code)-par),' 数据里没有:',sorted(set(code)-seen))
zero=[code[i] for i in np.where(ALL.sum((0,1,2,3,4))==0)[0]]; print('全为零:',zero)
wb={}
if os.path.exists(RAW+'/worldbank.json'):
    for w in json.load(open(RAW+'/worldbank.json'))[1]: wb[w['id']]=(w['incomeLevel']['id'],w['region']['id'],float(w['longitude'] or 0),float(w['latitude'] or 0))
os.makedirs('assets/d',exist_ok=True); os.makedirs('assets/w',exist_ok=True)
for f in glob.glob('assets/[dw]/*.js'): os.remove(f)
def put(i,a): open(f'assets/d/{i}.js','w').write(f'YXD("{i}","{enc(a)}")')
for k,i in enumerate(iso): put(i,ALL[k])
G=[('WLD','全世界',list(range(len(iso))))]
for g,n in [('HIC','高收入国家'),('UMC','中高收入国家'),('LMC','中低收入国家'),('LIC','低收入国家')]:
    m=[k for k,i in enumerate(iso) if wb.get(i,('',))[0]==g]
    if m: G.append((g,n,m))
for i,n,m in G: put(i,ALL[m].sum(0))
for j,y in enumerate(YR): open(f'assets/w/{y}.js','w').write(f'YXW({y},"{enc(ALL[:,0,:,j].sum(1))}")')
P=[dict(i=i,n=n,g=1,p=enc(POP[m].sum(0)),t=enc(LONG[m].sum(0)),lp=enc(LP[m].sum(0))) for i,n,m in G]+[dict(i=i,n=zh[i],p=enc(POP[k]),t=enc(LONG[k]),lp=enc(LP[k]),**({'ll':wb[i][2:],'inc':wb[i][0]} if i in wb else {})) for k,i in enumerate(iso)]
R=json.load(open(RAW+'/research.json')) if os.path.exists(RAW+'/research.json') else None
NA=[['inf','传染病','a'],['resp','呼吸道感染','a'],['mat','孕产','a'],['neo','新生儿','a'],['nut','营养缺乏','a'],['onc','肿瘤','b'],['end','内分泌与血液','b'],['psy','精神','b'],['neu','神经','b'],['sen','眼耳','b'],['cvd','心脑血管','b'],['res','呼吸','b'],['dig','消化','b'],['uro','泌尿生殖','b'],['ski','皮肤','b'],['msk','骨骼肌肉','b'],['con','先天','b'],['ora','口腔','b'],['acc','意外伤害','c'],['vio','自杀与暴力','c']]
C=[dict(c=int(r[0]),n=r[1],g=r[2],t=int(r[3]),h=r[4].split(),**({'pm':R['pubmed'][r[0]],'ct':R['trials'].get(r[0])} if R and r[0] in R['pubmed'] else {})) for r in CA]
core=dict(ages=AG,years=YR,step=STEP,lo=LO,nat=NA,causes=C,places=P,research=R and R['date'])
open('assets/core.js','w',encoding='utf8').write('window.YX='+json.dumps(core,ensure_ascii=False,separators=(',',':'))+';')
np.savez_compressed(RAW+'/all.npz',ALL=ALL.astype('f4'),POP=POP,LONG=LONG,LP=LP,iso=iso,code=code)
sz=lambda g:sum(os.path.getsize(f) for f in glob.glob(g))//1024
print(len(iso),'国',nC,'病因; d',sz('assets/d/*'),'KB; w',sz('assets/w/*'),'KB; core',sz('assets/core.js'),'KB'); print('世界合计',dict(zip(YR,ALL[:,0].sum((0,1,3,4)).round())))
