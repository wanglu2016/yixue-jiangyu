"""打离线包 download/yixue-jiangyu-site.zip"""
import os,zipfile
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
T='解压后双击 index.html 即可使用，不需要联网。请不要在压缩包里直接打开。\n推荐用新版 Chrome、Edge、Safari 或 Firefox。\n'
with zipfile.ZipFile('download/yixue-jiangyu-site.zip','w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
    z.writestr('yixue-jiangyu/使用说明.txt',T)
    for f in [x for x in os.listdir('.') if x.endswith('.html')]+['README.md']: z.write(f,'yixue-jiangyu/'+f)
    for d,_,fs in os.walk('assets'):
        for f in fs: z.write(os.path.join(d,f),'yixue-jiangyu/'+os.path.join(d,f))
print(os.path.getsize('download/yixue-jiangyu-site.zip')//1024//1024,'MB')
