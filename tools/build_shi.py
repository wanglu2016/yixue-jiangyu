"""把 tools/src/shi-*.txt 校验后打包成 assets/shi.js"""
import re,json,glob,os,collections
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
nat=[];D=[];cur=None
for f in sorted(glob.glob('tools/src/shi-*.txt')):
    for ln in open(f,encoding='utf8'):
        ln=ln.rstrip('\n')
        if not ln.strip(): continue
        if ln[0]=='@': k,n=ln[1:].split(' ',1); nat.append([k,n]); continue
        if ln[0]=='#':
            i,n,w=ln[1:].split(' '); D.append(dict(id=i,n=n,w=int(w),g=nat[-1][0],e=[])); continue
        m=re.match(r'(-?\d+) (K1|K2|T1|T2|T3|T4|-) (.+)$',ln); assert m,ln
        D[-1]['e'].append([int(m[1]),m[2],m[3]])
ids=[d['id'] for d in D]; assert len(ids)==len(set(ids)),[x for x,c in collections.Counter(ids).items() if c>1]
for d in D:
    d['e'].sort(key=lambda e:(e[0],e[1]))
    t=0
    for y,s,x in d['e']:
        if s[0]=='T':
            if int(s[1])<=t: print('降为普通条目',d['n'],y,s)
            t=max(t,int(s[1]))
        if len(x)>58: print('偏长',len(x),d['n'],x)
        assert y<=2026
    t=0
    for e in d['e']:
        if e[1][0]=='T':
            v=int(e[1][1]); e[1]='-' if v<=t else e[1]; t=max(t,v)
    k1=[y for y,s,_ in d['e'] if s=='K1']; k2=[y for y,s,_ in d['e'] if s=='K2']
    if not k1 and not k2: print('缺识形',d['n'])
    if k1 and k2 and k2[0]<min(k1): print('病因早于识形',d['n'])
if __name__=='__main__':
    js='window.SHI='+json.dumps(dict(nat=nat,d=D),ensure_ascii=False,separators=(',',':'))+';'
    open('assets/shi.js','w',encoding='utf8').write(js)
    n=sum(len(d['e']) for d in D); print(len(D),'病',n,'条',len(js)//1024,'KB')
    def lv(d,y): return max([int(s[1]) for yy,s,_ in d['e'] if s[0]=='T' and yy<=y] or [0])
    for y in (1700,1800,1850,1900,1930,1950,1970,2000,2026):
        c=collections.Counter(lv(d,y) for d in D); print(y,[c[i] for i in range(5)],'知因',sum(any(s=='K2' and yy<=y for yy,s,_ in d['e']) for d in D))
    print('无病因:',' '.join(d['n'] for d in D if not any(s=='K2' for _,s,_ in d['e'])))
    print('至今 T<=1:',' '.join(d['n'] for d in D if lv(d,2026)<=1))
