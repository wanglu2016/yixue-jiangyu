"""先问清楚接口里有什么：病因、国家、年份、一国一年的样子。"""
import json, os, time
from common import odata, get, BASE
os.makedirs('data/raw', exist_ok=True)
o = {}
for k, f in [('ages', 'DIM_AGEGROUP_CODE'), ('years', 'DIM_YEAR_CODE'), ('sex', 'DIM_SEX_CODE'), ('countries', 'DIM_COUNTRY_CODE')]:
    o[k] = odata(apply=f'groupby(({f}))')
    print(k, json.dumps(o[k])[:3000], flush=True)
for y in ('2023', "'2023'"):
    t = time.time()
    r = odata(filter=f"DIM_COUNTRY_CODE eq 'CHN' and DIM_YEAR_CODE eq {y} and DIM_AGEGROUP_CODE eq 'TOTAL' and DIM_SEX_CODE eq 'TOTAL'")
    print(y, None if r is None else len(r), time.time() - t, flush=True)
    if r: o['chn'] = r; break
t = time.time()
r = odata(filter="DIM_COUNTRY_CODE eq 'CHN' and DIM_YEAR_CODE eq 2023", select='DIM_AGEGROUP_CODE,DIM_SEX_CODE,DIM_GHECAUSE_CODE,VAL_DTHS_COUNT_NUMERIC,VAL_DALY_COUNT_NUMERIC,ATTR_POPULATION_NUMERIC')
print('full', None if r is None else len(r), time.time() - t); o['full'] = r
json.dump(o, open('data/raw/probe.json', 'w'), ensure_ascii=False)
