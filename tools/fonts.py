"""按页面实际用字裁剪字体。用法 fonts.py 思源黑体目录 朱雀仿宋分片目录"""
import sys,glob,os,io,re
from fontTools.ttLib import TTFont
from fontTools import subset
from fontTools.merge import Merger
sans,zq=map(os.path.abspath,sys.argv[1:3]); os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')); os.makedirs('assets/fonts',exist_ok=True)
T=''.join(open(f,encoding='utf8').read() for f in glob.glob('*.html')+[f for f in glob.glob('assets/*.js')]); base=set(chr(i) for i in range(32,127))|set('　，。、；：？！“”‘’（）《》【】—…–·×→←↑↓≈≤≥±°％−′')
A={c for c in set(T)|base if ord(c)>31}; L=set(open('tools/src/causes.tsv',encoding='utf8').read())|set(open('assets/shi.js',encoding='utf8').read() if 0 else '')|set('0123456789.%<')|base
def names():
    import json
    s=open('assets/shi.js',encoding='utf8').read(); return set(''.join(d['n'] for d in json.loads(s[len('window.SHI='):-1])['d']))
L|=names()
def sub(path,chars,out,fl='woff2'):
    f=TTFont(path,lazy=False) if isinstance(path,str) else path; o=subset.Options(); o.layout_features=['*'] if fl=='woff2' else []; o.flavor=fl if fl=='woff2' else None; o.name_IDs=[0,1,2,13,14]; o.hinting=False; o.notdef_outline=True
    s=subset.Subsetter(o); s.populate(unicodes=[ord(c) for c in chars]); s.subset(f)
    if fl=='woff2': f.flavor='woff2'
    f.save(out)
for n,c,o in [('Regular',A,'ns-400'),('Medium',L,'ns-500'),('Bold',A,'ns-700')]: sub(f'{sans}/NotoSansSC-{n}.otf',c,f'assets/fonts/{o}.woff2')
tmp=[];got=set()
for p in sorted(glob.glob(zq+'/*-400-*.woff2')):
    f=TTFont(p); u=(set(map(chr,f.getBestCmap()))&A)-got
    if not u: continue
    got|=u; f.flavor=None
    for t in('GSUB','GPOS'):
        if t in f: del f[t]
    q=f'/tmp/zq{len(tmp)}.ttf'; sub(f,u,q,'ttf'); tmp.append(q)
m=Merger().merge(tmp); m.flavor='woff2'; m.save('assets/fonts/zq-400.woff2')
print('仿宋缺字:',''.join(sorted(c for c in A-got if ord(c)>0x2e80)))
css=''.join(f"@font-face{{font-family:{f};font-weight:{w};font-display:swap;src:url({u}.woff2) format('woff2')}}\n" for f,w,u in [('NS',400,'ns-400'),('NS',500,'ns-500'),('NS',700,'ns-700'),('ZQ',400,'zq-400')])
open('assets/fonts/fonts.css','w').write(css)
for f in glob.glob('assets/fonts/*.woff2'): print(f,os.path.getsize(f)//1024,'KB')
