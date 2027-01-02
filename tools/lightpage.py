"""Gives Light Up Alabama the site's real menu, section tabs and footer. Run after tools/more.py or tools/footer.py change.
Usage: python3 tools/lightpage.py            fills lightup/index.html
       python3 tools/lightpage.py <folder>   also writes a stand-alone private preview there, with its own copies of the files"""
import os, re, shutil, sys
T = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(T); sys.path.insert(0, T)
import chrome, footer
p = R+'/lightup/index.html'; s = open(p).read()
s = re.sub(r'<style>.*?</style>', lambda m: '<style>'+chrome.CSS+footer.CSS+'</style>', s, count=1, flags=re.S)
s = re.sub(r'<!--menu-->.*?<!--/menu-->\n?', '', s, flags=re.S)
s = s.replace('<body>\n', '<body>\n'+chrome.menu('../', 'elections/index.html'), 1)
s = re.sub(r'<!--foot-->.*?<!--/foot-->', lambda m: '<!--foot-->'+footer.block('../')+'<!--/foot-->', s, flags=re.S)
open(p, 'w').write(s)
if len(sys.argv) > 1:
    O = sys.argv[1]; shutil.rmtree(O, ignore_errors=True); shutil.copytree(R+'/lightup', O); os.makedirs(O+'/assets')
    for f in ('more.css', 'more.js', 'more-data.js'): shutil.copy(R+'/assets/'+f, O+'/assets/')
    s = re.sub(r'<link[^>]*fonts.googleapis[^>]*>', '', s).replace('../assets/', 'assets/').replace('../images/', 'img/')
    # the preview has no other pages in it, so menu and footer links open the real site in a new tab
    s = s.replace('<script src="data.js">', """<script>window.PREVIEW=1;addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var h=a.getAttribute('href');if(/^(https?:|#|tel:|sms:|mailto:)/.test(h))return;a.href='https://marvynmylk.com/'+h.replace(/^(\\.\\.?\\/)+/,'');a.target='_blank'},true)</script><script src="data.js">""")
    open(O+'/index.html', 'w').write(s)
    j = open(O+'/assets/more.js').read().replace("'images/", "'img/"); open(O+'/assets/more.js', 'w').write(j)
    need = set(re.findall(r'img/([\w./-]+)', s)) | {'purple-south-cover.jpg', 'the-monster-on-tv-cover.jpg', 'profile.webp'} | {'t/'+x for x in re.findall(r'"([\w-]+\.webp)"', open(O+'/data.js').read())} | {'t/'+x for x in re.findall(r"'(share-[\w-]+\.webp)'", open(O+'/light.js').read())}
    import more; need |= {more.thumb(x['i']).replace('images/', '') for x in more.newest('', 30)}   # the menu's "Just added"
    for f in need: os.makedirs(os.path.dirname(O+'/img/'+f), exist_ok=True); shutil.copy(R+'/images/'+f, O+'/img/'+f)
    print('preview', sum(len(f) for _, _, f in os.walk(O)), 'files')
