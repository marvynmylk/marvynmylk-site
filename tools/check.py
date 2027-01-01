"""Run before anything goes live: python3 tools/check.py
Makes sure every page can be found and has its own working picture. tools/rebuild.py runs it at the end. Prints what's wrong and
exits with an error if a page is missing from the menu's data, its section page, the site map or the sitemap, or if its picture is
missing, the wrong size, or borrowed from another page."""
import os, re, sys, json, hashlib, collections
T = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(T); sys.path.insert(0, T)
import more
from PIL import Image
rd = lambda p: open(os.path.join(R, p)).read()
def run():
    bad = []; say = lambda p, m: bad.append(f'{p}: {m}')
    data = {p['p']: p for p in json.loads(rd('assets/more-data.js')[len('window.MM='):].rstrip().rstrip(';'))['pages']}
    sec = {k: rd(u + 'index.html') for k, _, u, *_ in more.SECTIONS}; home = rd('index.html'); smap = home[home.index('class="smap"'):]
    xml = rd('sitemap.xml'); made = json.loads(rd('images/t/made.json')); used = collections.defaultdict(list); v = more.version()
    pages = sorted(os.path.relpath(os.path.join(d, f), R) for d, _, fs in os.walk(R) if not any(b in d for b in ('/.git', '/tools', '/node_modules')) for f in fs if f.endswith('.html'))
    for p in pages:
        s = rd(p); link = p[:-10] if p.endswith('index.html') else p
        m = re.search(r'og:image" content="https://marvynmylk\.com/(images/[^"?]+)"', s); im = m and m[1]
        if not im or not os.path.exists(os.path.join(R, im)): say(p, 'has no picture')
        else:
            used[im].append(p)
            if Image.open(os.path.join(R, im)).size != (1200, 630): say(p, f'picture is not 1200x630 ({im})')
        if not re.search(r'name="description" content="[^"]{20,}', s): say(p, 'has no description')
        if 'https://marvynmylk.com/' + link + '<' not in xml: say(p, 'is not in sitemap.xml')
        if 'name="mm:ending" content="own"' not in s and f'more.js?v={v}' not in s: say(p, 'has an old menu')
        if p in more.LANDING: continue
        x = data.get(p)
        if not x: say(p, 'is not in the menu, search and feeds'); continue
        for k in x['c']:
            if link not in sec[k]: say(p, f'is not on the {k} page')
        if f'href="{link}"' not in smap: say(p, 'is not in the site map')
        n = x['i']
        if not os.path.exists(os.path.join(R, more.thumb(n))) or made.get(n) != hashlib.md5(open(os.path.join(R, 'images', n), 'rb').read()).hexdigest()[:10]: say(p, 'has an old small picture')
    for im, ps in used.items():
        if len(ps) > 1: say(', '.join(ps), f'share one picture ({im})')
    for x in more.newest(n=3):
        if f'href="{x["p"]}"' not in home[home.index('<!--new-->'):home.index('<!--/new-->')]: say(x['p'], 'is new but not under "Just added" on the home page')
    return pages, bad
if __name__ == '__main__':
    pages, bad = run()
    if bad: sys.exit('NOT READY TO GO LIVE\n' + '\n'.join(bad))
    print(len(pages), 'pages checked: every one has its own picture and can be found')
