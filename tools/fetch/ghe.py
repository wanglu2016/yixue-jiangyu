"""取 WHO 全球健康估计 2023 版：逐国、逐年、分年龄性别的死亡与 DALY。用法 ghe.py 组号 组数"""
import sys, os, gzip, csv, io, time
from concurrent.futures import ThreadPoolExecutor
from common import odata
i, n = int(sys.argv[1]), int(sys.argv[2])
os.makedirs('out', exist_ok=True)
C = sorted(r['DIM_COUNTRY_CODE'] for r in odata(apply='groupby((DIM_COUNTRY_CODE))') if r['DIM_COUNTRY_CODE'])
S = 'DIM_YEAR_CODE,DIM_AGEGROUP_CODE,DIM_SEX_CODE,DIM_GHECAUSE_CODE,VAL_DTHS_COUNT_NUMERIC,VAL_DALY_COUNT_NUMERIC,ATTR_POPULATION_NUMERIC'
def one(a):
    c, y = a
    r = odata(filter=f"DIM_COUNTRY_CODE eq '{c}' and DIM_YEAR_CODE eq {y}", select=S)
    if not r: print('缺', c, y, flush=True)
    return r or []
bad = 0
for c in C[i::n]:
    t = time.time()
    with ThreadPoolExecutor(3) as ex: R = list(ex.map(one, [(c, y) for y in range(2000, 2024)]))
    bad += sum(not r for r in R)
    with gzip.open(f'out/{c}.csv.gz', 'wt', compresslevel=6) as f:
        w = csv.writer(f); w.writerow(['year', 'age', 'sex', 'cause', 'deaths', 'daly', 'pop'])
        for r in R:
            for x in r: w.writerow([x['DIM_YEAR_CODE'], x['DIM_AGEGROUP_CODE'], x['DIM_SEX_CODE'], x['DIM_GHECAUSE_CODE'], *(('%.5g' % x[k]) if x[k] else 0 for k in ('VAL_DTHS_COUNT_NUMERIC', 'VAL_DALY_COUNT_NUMERIC', 'ATTR_POPULATION_NUMERIC'))])
    print(c, [len(r) for r in R], round(time.time() - t), 's', flush=True)
print('缺', bad)
