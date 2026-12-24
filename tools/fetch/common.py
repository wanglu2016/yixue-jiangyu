import json, time, urllib.request, urllib.parse, sys
UA = {'User-Agent': 'Mozilla/5.0 (yixue-jiangyu; https://github.com/wanglu2016/yixue-jiangyu)', 'Accept': 'application/json'}
def get(url, tries=6, timeout=180, raw=False):
    for k in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=timeout) as r:
                b = r.read()
            return b if raw else json.loads(b)
        except Exception as e:
            print('retry', k, repr(e)[:200], url[:160], file=sys.stderr, flush=True)
            time.sleep(4 * (k + 1) ** 1.5)
    return None
BASE = 'https://xmart-api-public.who.int/DEX_CMS/GHE_FULL'
def odata(**kw):
    q = '&'.join('$' + k + '=' + urllib.parse.quote(str(v), safe="(),'") for k, v in kw.items())
    url = BASE + '?' + q
    out = []
    while url:
        d = get(url)
        if d is None: return None
        out += d.get('value', [])
        url = d.get('@odata.nextLink')
    return out
