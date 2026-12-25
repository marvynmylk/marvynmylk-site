"""Every story on the site, with its title, picture and map spot (used by tools/more.py and tools/blogrows.py).
Built by walking the site's pages (same rules as sitemap.py). Titles come from tools/pages.json
when listed there, otherwise from the page's <h1>. Thumbnails are each page's og:image."""
import os, re, json, html, math
T = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(T)
PAGES = {p['path']: p for p in json.load(open(T + '/pages.json'))}
ORDER = list(PAGES)
SKIP = {'index.html', 'explore/index.html', 'about/index.html', 'elections/index.html', 'good-to-know/index.html', 'reality-tv/index.html', 'reading/index.html', 'games/index.html'}

def _group(path, p):
    if path.startswith('people/'): return 'people'
    if path.startswith('districts/'): return 'districts'
    if '-county/' in path: return 'towns'
    if p and p['kind'] in ('point', 'area') and 'District' not in p.get('label', ''): return 'towns'
    return 'state'

def _load():
    out = []
    for d, _, fs in os.walk(R):
        if any(x in d for x in ('/.git', '/tools', '/node_modules', '/friends')): continue
        for f in fs:
            if not f.endswith('.html'): continue
            path = os.path.relpath(os.path.join(d, f), R)
            if path in SKIP: continue
            s = open(os.path.join(d, f)).read()
            p = PAGES.get(path)
            h1 = re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S)
            t = p['title'] if p else (html.unescape(re.sub(r'<[^>]+>', '', h1.group(1))).strip().rstrip('.') if h1 else f)
            img = re.search(r'og:image" content="[^"]*/images/([^"]+)"', s)
            desc = re.search(r'name="description" content="([^"]*)"', s)
            out.append(dict(path=path, t=t, img=img.group(1) if img else 'share.jpg', g=_group(path, p),
                            b=(p or {}).get('blurb') or '', pin=(p or {}).get('pin'),
                            k=html.unescape(desc.group(1)) if desc else '',
                            o=ORDER.index(path) if path in PAGES else -1))
    return out

ALL = _load()

def nearby(cur, n=6):
    me = next((x for x in ALL if x['path'] == cur), None)
    rest = [x for x in ALL if x['path'] != cur and x['g'] != 'people']
    if me and me['pin']:
        loc = sorted([x for x in rest if x['pin']], key=lambda x: math.dist(x['pin'], me['pin']))
        return loc[:n - 1] + sorted([x for x in rest if not x['pin'] and x['o'] >= 0], key=lambda x: -x['o'])[:1]
    return sorted([x for x in rest if x['o'] >= 0], key=lambda x: -x['o'])[:n]
