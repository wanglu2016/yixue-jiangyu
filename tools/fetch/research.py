"""每种病的论文数（PubMed，逐年）和其中的临床试验报告数（2019–2023），另取美国 1900 年以来的死因死亡率。"""
import json, os, sys, time, urllib.parse
from common import get
os.makedirs('out', exist_ok=True)
rows = [l.rstrip('\n').split('\t') for l in open('tools/src/causes.tsv', encoding='utf8')]
only = set(sys.argv[1:])  # 可只查几个编码
rows = [r for r in rows if not only or r[0] in only]
pm, ct = {}, {}
for r in rows:
    code, q = r[0], r[5]
    if q:
        pm[code] = []
        for y in list(range(2000, 2026)):
            u = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?' + urllib.parse.urlencode(dict(db='pubmed', retmode='json', rettype='count', term=q, datetype='pdat', mindate=y, maxdate=y, tool='yixue-jiangyu', email='github-actions@users.noreply.github.com'))
            d = get(u); pm[code].append(int(d['esearchresult']['count']) if d and 'count' in d.get('esearchresult', {}) else None); time.sleep(.36)
        u = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?' + urllib.parse.urlencode(dict(db='pubmed', retmode='json', rettype='count', term=f'({q}) AND "Clinical Trial"[Publication Type]', datetype='pdat', mindate=2019, maxdate=2023, tool='yixue-jiangyu', email='github-actions@users.noreply.github.com'))
        d = get(u); ct[code] = int(d['esearchresult']['count']) if d and 'count' in d.get('esearchresult', {}) else None; time.sleep(.36)
    print(code, r[1], pm.get(code, [None])[-3:], ct.get(code), flush=True)
json.dump(dict(pubmed=pm, trials=ct, years=[2000, 2025], date=time.strftime('%Y-%m-%d')), open('out/research.json', 'w'))
if only: sys.exit()
for k, u in [('worldbank', 'https://api.worldbank.org/v2/country?format=json&per_page=400'), ('us_causes', 'https://data.cdc.gov/resource/6rkc-nb2q.json?$limit=50000'), ('us_leading', 'https://data.cdc.gov/resource/bi63-dtpu.json?$limit=50000'), ('us_le', 'https://data.cdc.gov/resource/w9j2-ggv5.json?$limit=50000')]:
    d = get(u); print(k, d and len(d), d and d[:2]); json.dump(d, open(f'out/{k}.json', 'w'))
