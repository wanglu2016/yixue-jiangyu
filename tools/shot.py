"""截图检查：shot.py 输出.png 地址 [宽 高 [等待毫秒 [js]]]"""
import sys
from playwright.sync_api import sync_playwright
o,u=sys.argv[1:3]; w,h=(int(sys.argv[3]),int(sys.argv[4])) if len(sys.argv)>4 else (1440,900); t=int(sys.argv[5]) if len(sys.argv)>5 else 1500; js=sys.argv[6] if len(sys.argv)>6 else ''
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport=dict(width=w,height=h),device_scale_factor=2 if w<600 else 1,has_touch=w<600,is_mobile=w<600)
    g.on('console',lambda m:m.type in('error','warning') and print('!',m.text[:300])); g.on('pageerror',lambda e:print('!!',str(e)[:600]))
    g.goto(u); g.wait_for_timeout(t)
    if js: print(g.evaluate(js)); g.wait_for_timeout(1500)
    g.screenshot(path=o); b.close()
