"""Builds lightup/data.js for Light Up Alabama: county shapes, neighbors, who stayed home in 2026, the vote, lawmakers, seats, tag numbers and the short stories.
Votes: data/alabama-voter-report-2026.csv. Shapes: articles/tally/alabama-map.js. Seats and tags: tools/countymap.py. Needs shapely."""
import csv, json, os, re, math
from shapely.geometry import Polygon
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = json.loads(open(R+'/articles/tally/alabama-map.js').read().split('window.ALMAP=')[1].rstrip().rstrip(';'))
src = open(R+'/tools/countymap.py').read(); ns = {}
exec(src[src.index('C = dict('):src.index('assert len(C) == 67')], {'os': os, 're': re, 'json': json, 'csv': csv, 'R': R, 'M': M, 'html': __import__('html')}, ns)
C, TAG = ns['C'], ns.get('TAG')
def rings(d):
    out = []
    for part in re.findall(r'M[^M]+', d):
        n = [int(x) for x in re.findall(r'-?\d+', part.split('l')[0])]; x, y = n; p = [(x, y)]; r = [int(v) for v in re.findall(r'-?\d+', part.split('l', 1)[1])]
        for i in range(0, len(r)-1, 2): x += r[i]; y += r[i+1]; p.append((x, y))
        out.append(p)
    return out
SC = dict(rocket='Madison', furnace='Jefferson', beach='Baldwin Mobile', city='Montgomery Tuscaloosa Lee Shelby Russell',
 bridge='Dallas Lauderdale Colbert Morgan Limestone Lawrence Wilcox Choctaw Clarke Elmore Autauga Marengo',
 lake='Jackson Marshall DeKalb Cherokee Etowah Blount Cleburne Clay Calhoun Talladega St._Clair Randolph Coosa Tallapoosa Winston Cullman Chambers Walker',
 farm='Houston Geneva Henry Dale Coffee Covington Barbour Pike Crenshaw Bullock Macon Lowndes Perry Hale Greene Sumter Chilton')
scene = {c.replace('_', ' '): k for k, v in SC.items() for c in v.split()}
rows = {r['county']: r for r in csv.DictReader(open(R+'/data/alabama-voter-report-2026.csv'))}
pol = {c[0]: Polygon(max(rings(c[1]), key=len)).buffer(0) for c in M['counties']}
assert set(pol) == set(rows) == set(C) and len(pol) == 67 and not set(scene)-set(pol), (set(pol) ^ set(rows), set(scene)-set(pol))
out = {}
for c in M['counties']:
    n, r = c[0], rows[c[0]]; near = pol[n].buffer(14)
    nb = [m for m in pol if m != n and near.intersection(pol[m]).length > 260]
    q = pol[n].representative_point()
    out[n] = dict(p=c[1], x=round(q.x), y=round(q.y), b=[round(v) for v in pol[n].bounds], reg=int(r['registered_2026']), home=int(r['registered_2026'])-int(r['ballots_2026']), seat=C[n].split('|')[0], tag=TAG[n], nb=nb, sc=scene.get(n, 'pines'), v=[int(r['gov_2026_tuberville_r']), int(r['gov_2026_jones_d'])])
for n in out:
    for m in out[n]['nb']:
        if n not in out[m]['nb']: out[m]['nb'].append(n)
# pages on the site about each county, best one first: [path, title, line, picture]. Every other county falls back to FREE in light.js
EXTRA = {'articles/auburn-voted-against-tuberville.html': 'Lee', 'articles/is-huntsville-turning-blue.html': 'Madison', 'districts/alabama-house-district-25.html': 'Madison', 'districts/alabama-senate-district-7.html': 'Madison', 'districts/alabama-house-district-10.html': 'Madison',
 'articles/mobile-county-closest-polling-places-2026.html': 'Mobile', 'articles/baldwin-county-closest-polling-places-2026.html': 'Baldwin'}
pages = {n: [] for n in out}
for p in json.load(open(R+'/tools/pages.json')):
    d = p['path'].split('/')[0]; c = [d[:-7].replace('-', ' ').title()] if d.endswith('-county') else [EXTRA[p['path']]] if p['path'] in EXTRA else p.get('area') or p.get('counties') or []
    img = p['img'].rsplit('.', 1)[0]+'.webp'
    assert os.path.exists(R+'/'+p['path']) and os.path.exists(R+'/images/t/'+img), p['path']
    for n in c:
        if n in pages: pages[n].append([len(c) > 1, not d.endswith('-county'), p['path'], p['title'], p['blurb'], img])
for n in pages: out[n]['pg'] = [x[2:] for x in sorted(pages[n], key=lambda x: x[:2])][:5]
# the short version of each page, in the page's own words, so a story opens inside the game: first paragraph, then its first questions
import html
txt = lambda x: re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', '', x))).strip()
FREE = ['articles/alabama-voter-report-2026.html', 'articles/did-your-county-move-left-alabama-2026.html', 'articles/alabama-closest-polling-places-2026.html']
ST = {}
LEAD = {  # first lines that don't make sense without the picture above them
 'articles/alabama-closest-polling-places-2026.html': "501 of Alabama's 1,933 polling places came down to 100 votes or fewer in the governor's race. Three of them were dead ties.",
 'articles/baldwin-county-closest-polling-places-2026.html': "At Fairhope First Baptist, 985 people voted for Tommy Tuberville for governor and 984 voted for Doug Jones. If you live in Fairhope, you probably know somebody who could've changed that."}
for q in sorted({x[0] for o in out.values() for x in o['pg']} | set(FREE)):
    h = open(R+'/'+q).read(); b = re.sub(r'<(script|style|svg|nav)\b.*?</\1>', '', h, flags=re.S); b = b[b.index('<h1'):]
    lead = next(t for t in map(txt, re.findall(r'<p\b[^>]*>(.*?)</p>', b, re.S)) if len(t) > 30)
    qa = [(txt(x['name']), txt(x['acceptedAnswer']['text'])) for j in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S) for d in [json.loads(j)] for g in (d.get('@graph', [d]) if isinstance(d, dict) else d) if g.get('@type') == 'FAQPage' for x in g['mainEntity']]
    ST[q] = [LEAD.get(q) or re.sub(r" Here's your precinct,.*$", '', lead), qa[1:4]]
# every county's lawmakers, from the early voting page's letter writer: [Rep. or Sen., name, district]
LAW = json.loads(re.search(r'var L=(\{.*?\]\]\})', open(R+'/guides/early-voting-in-alabama.html').read(), re.S)[1])
assert set(LAW) == set(out)
for n in out: out[n]['law'] = LAW[n]
# one lawmaker to email in every county, a different one wherever there are enough. Addresses are only the ones two printed 2026 directories agree on
# (Business Alabama and the Alabama League of Municipalities) for members still in office. Recheck when the 2027 directories come out.
MEM = {(m['chamber'], m['district']): m for m in csv.DictReader(open(R+'/data/alabama-legislature-2027.csv'))}
WHO = {}
for e in csv.DictReader(open(R+'/tools/lawmaker-emails.csv')):
    m = MEM[e['chamber'], e['district']]; last = lambda s: re.sub(r',? Jr\.$', '', s).split()[-1]
    assert last(m['name']) == last(e['name']), (m['name'], e['name'])
    for n in m['counties'].split('; '): WHO.setdefault(n, []).append((e['chamber'] == 'Senate', '@al' not in e['email'], len(m['counties'].split('; ')), e['name'], e['email']))
took = {}
def seat(n, seen):   # nobody twice if it can be helped
    for w in sorted(WHO.get(n, [])):
        if w[4] in seen: continue
        seen.add(w[4])
        if w[4] not in took or seat(took[w[4]][0], seen): took[w[4]] = (n, w); return True
    return False
left = [n for n in sorted(out, key=lambda n: len(WHO.get(n, []))) if not seat(n, set())]
for n, w in took.values(): out[n]['who'] = ['Sen.' if w[0] else 'Rep.', w[3], w[4]]
used = [o['who'][2] for o in out.values() if 'who' in o]
for n in left:   # rural districts cover several counties, so some lawmakers stand for two or three
    if n not in WHO: out[n]['who'] = ['Speaker', 'Nathaniel Ledbetter', 'nathaniel.ledbetter@alhouse.gov']; continue
    w = min(WHO[n], key=lambda w: (used.count(w[4]), w)); used.append(w[4]); out[n]['who'] = ['Sen.' if w[0] else 'Rep.', w[3], w[4]]
assert [n for n in out if n not in WHO] == ['Washington'] and out['DeKalb']['who'][1] != 'Nathaniel Ledbetter' and max(map(used.count, used)) < 4   # both of Washington's lawmakers are brand new, so that one goes to the Speaker, who runs the House
assert all('who' in o for o in out.values())
print('counties with their own page:', [n for n in pages if pages[n]])
assert sum(o['home'] for o in out.values()) == 2160270
open(R+'/lightup/data.js', 'w').write('/* Built by tools/lightup.py. Don\'t hand-edit. */\nwindow.LU='+json.dumps(dict(box=M['box'], c=out, s=ST), separators=(',', ':'), ensure_ascii=False)+';\n')
print({n: out[n]['nb'] for n in ('Cullman', 'Madison', 'Baldwin')}, max(len(n) for n in out), os.path.getsize(R+'/lightup/data.js'))
