"""Builds articles/alabama-county-map.html: the Alabama county map people can print (names, county seats, tag numbers, roads, blank, 2026 vote).
Map lines come from articles/tally/alabama-map.js (tools/alabama_map.py). Votes come from data/alabama-governor-2026-by-county.csv.
Run: python3 tools/countymap.py && node tools/countymap_files.js   (makes the PDFs and pictures in images/maps/), then more.py and page_end.py on the page.
Needs shapely (only to pick colors so neighbors differ). The page frame and styles are copied from who-represents-your-alabama-county.html."""
import os, re, json, html, csv
from shapely.geometry import Polygon
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); e = html.escape
M = json.loads(open(R+'/articles/tally/alabama-map.js').read().split('window.ALMAP=')[1].rstrip().rstrip(';'))
F = 'alabama-county-map.html'; CHECKED = 'December 31, 2026'
# seat, 2025 population (U.S. Census Bureau estimate). Two counties have two courthouses.
C = dict(l.split('|', 1) for l in """Autauga|Prattville|61920
Baldwin|Bay Minette|267761
Barbour|Clayton|24607
Bibb|Centreville|22262
Blount|Oneonta|60156
Bullock|Union Springs|9780
Butler|Greenville|18100
Calhoun|Anniston|115834
Chambers|LaFayette|34253
Cherokee|Centre|26413
Chilton|Clanton|47708
Choctaw|Butler|11904
Clarke|Grove Hill|22014
Clay|Ashland|14207
Cleburne|Heflin|15970
Coffee|Elba|56953
Colbert|Tuscumbia|59474
Conecuh|Evergreen|10899
Coosa|Rockford|10161
Covington|Andalusia|37947
Crenshaw|Luverne|13175
Cullman|Cullman|94009
Dale|Ozark|49912
Dallas|Selma|35140
DeKalb|Fort Payne|74085
Elmore|Wetumpka|91577
Escambia|Brewton|36665
Etowah|Gadsden|103886
Fayette|Fayette|15872
Franklin|Russellville|32449
Geneva|Geneva|27554
Greene|Eutaw|7067
Hale|Greensboro|15194
Henry|Abbeville|18394
Houston|Dothan|110318
Jackson|Scottsboro|54281
Jefferson|Birmingham|665742
Lamar|Vernon|13587
Lauderdale|Florence|97135
Lawrence|Moulton|33843
Lee|Opelika|189881
Limestone|Athens|122928
Lowndes|Hayneville|9359
Macon|Tuskegee|18132
Madison|Huntsville|433516
Marengo|Linden|18311
Marion|Hamilton|29097
Marshall|Guntersville|103537
Mobile|Mobile|411658
Monroe|Monroeville|18965
Montgomery|Montgomery|225891
Morgan|Decatur|126483
Perry|Marion|7425
Pickens|Carrollton|18221
Pike|Troy|33688
Randolph|Wedowee|23163
Russell|Phenix City|58898
Shelby|Columbiana|238552
St. Clair|Ashville|98206
Sumter|Livingston|11588
Talladega|Talladega|81603
Tallapoosa|Dadeville|40953
Tuscaloosa|Tuscaloosa|241368
Walker|Jasper|65140
Washington|Chatom|14822
Wilcox|Camden|9666
Winston|Double Springs|23829""".split('\n'))
TWO = {'Coffee': 'Enterprise', 'St. Clair': 'Pell City'}
# license plate numbers: the three biggest counties of 1941 first, then the alphabet (DeKalb between Dallas and Elmore, St. Clair after Shelby)
TAG = {n: i+1 for i, n in enumerate(['Jefferson', 'Mobile', 'Montgomery']+[n for n in C if n not in ('Jefferson', 'Mobile', 'Montgomery')])}
assert len(C) == 67 and TAG['Madison'] == 47 and TAG['Winston'] == 67 and TAG['DeKalb'] == 28 and TAG['St. Clair'] == 59
V = {r['county']: r for r in csv.DictReader(open(R+'/data/alabama-governor-2026-by-county.csv'))}
def rings(d):
    out = []
    for m in re.finditer(r'M(-?\d+) (-?\d+)l([^Mz]*)', d):
        x, y = int(m[1]), int(m[2]); pts = [(x, y)]; n = [int(t) for t in re.findall(r'-?\d+', m[3])]
        for a, b in zip(n[::2], n[1::2]): x += a; y += b; pts.append((x, y))
        out.append(pts)
    return out
G = {c[0]: c for c in M['counties']}; POLY = {n: max((Polygon(r).buffer(0) for r in rings(c[1]) if len(r) > 3), key=lambda p: p.area) for n, c in G.items()}
assert set(G) == set(C) == set(V), set(G) ^ set(C)
NEAR = {a: [b for b in POLY if b != a and POLY[a].buffer(12).intersects(POLY[b])] for a in POLY}
PASTEL = ['#d8c6f0', '#f7cbd8', '#fcdcb4', '#cfe5c6', '#c7dcf6']; TINT = {}
while len(TINT) < 67:   # most boxed-in county next
    n = max((n for n in POLY if n not in TINT), key=lambda n: (len({TINT.get(b) for b in NEAR[n]}-{None}), len(NEAR[n])))
    used = [TINT.get(b) for b in NEAR[n]]; TINT[n] = min((p for p in PASTEL if p not in used), key=lambda p: list(TINT.values()).count(p))
def spot(n):
    """The middle of the roomiest east-west strip in a county, so a name fits inside it."""
    p = POLY[n]; x0, y0, x1, y1 = p.bounds; best = None
    for k in range(25, 76, 3):
        y = y0+(y1-y0)*k/100
        xs = [x for x in range(int(x0), int(x1), 12) if p.contains(Polygon([(x, y-50), (x+12, y-50), (x+12, y+50), (x, y+50)]))]
        run = []; bestrun = []
        for x in xs:
            run = run+[x] if run and x-run[-1] == 12 else [x]
            if len(run) > len(bestrun): bestrun = run
        if bestrun:
            w = bestrun[-1]+12-bestrun[0]; sc = w-abs(y-p.centroid.y)*.35
            if not best or sc > best[0]: best = (sc, (bestrun[0]+bestrun[-1]+12)/2, y, w)
    return best[1:]
SPOT = {n: spot(n) for n in POLY}; CW = .43   # Barlow Condensed, about .43 em a letter
def size(n, mx=118): return min(mx, SPOT[n][2]*.97/(len(n)*CW))
T = {t[0]: t for t in M['towns']}
SEATS = {n: v.split('|')[0] for n, v in C.items()}; assert not [s for s in SEATS.values() if s not in T], [s for s in SEATS.values() if s not in T]
def names(k=1, dy=0): return ''.join(f'<text x="{SPOT[n][0]:.0f}" y="{SPOT[n][1]+size(n)*k*.34+dy:.0f}" font-size="{size(n)*k:.0f}">{n}</text>' for n in C)
def places(ts, fs, blocked=()):
    """Dots with names beside them. Each name takes the free side with the least overlap."""
    boxes = [*blocked]; dots = ''; bad = 0
    for t in ts: boxes.append((t[1]-24, t[2]-24, t[1]+24, t[2]+24))
    for t, seat in [(t, t[0] in SEATS.values()) for t in ts]:
        w = len(t[0])*fs*CW; best = None; x, y = t[1], t[2]
        for dx, dyy, an in ((38, fs*.34, 'start'), (-38, fs*.34, 'end'), (0, -34, 'middle'), (0, fs*.8+26, 'middle'), (34, -28, 'start'), (34, fs*.75+18, 'start'), (-34, -28, 'end'), (-34, fs*.75+18, 'end')):
            lx = x+dx; ly = y+dyy; x0 = lx if an == 'start' else lx-w if an == 'end' else lx-w/2; b = (x0-6, ly-fs*.74, x0+w+6, ly+fs*.12)
            ov = sum(max(0, min(b[2], q[2])-max(b[0], q[0]))*max(0, min(b[3], q[3])-max(b[1], q[1])) for q in boxes if not (abs((q[0]+q[2])/2-x) < 1 and abs((q[1]+q[3])/2-y) < 1 and q[2]-q[0] == 48))
            out = max(0, M['box'][0]-150-b[0])+max(0, b[2]-M['box'][0]-M['box'][2]-150)
            if not best or ov+out*90 < best[0]: best = (ov+out*90, lx, ly, an, b)
        boxes.append(best[4]); bad += best[0] > 700
        dots += f'<circle cx="{x}" cy="{y}" r="20"/><text x="{best[1]:.0f}" y="{best[2]:.0f}" text-anchor="{best[3]}" font-size="{fs}">{t[0]}</text>'
    return dots, bad
seat_t = [T[SEATS[n]] for n in C]
cities, b1 = places(seat_t, 84)
SKIP = 'Homewood,Mountain Brook,Hueytown,Helena,Pelham,Vestavia Hills,Center Point,Millbrook,Northport,Prichard,Oxford,Albertville,Daphne'.split(',')   # too close to a bigger city to label
big = [t for t in M['towns'] if t[3] >= 14000 and t[0] not in SKIP or t[0] in ('Hamilton', 'Monroeville', 'Eufaula', 'Greenville', 'Demopolis', 'Andalusia', 'Atmore')]
IC = {'i': ('#2f5bff', 26), 'u': ('#c9503c', 14)}
roads = ''.join(f'<path d="{r[2]}" stroke="{IC[r[0]][0]}" stroke-width="{IC[r[0]][1]}"/>' for k in 'ui' for r in M['roads'] if r[0] == k)
shield = ''; done = []
for r in M['roads']:
    for x, y in r[3]:
        if r[0] != 'i' or any(abs(x-a)+abs(y-b) < 260 for a, b in done) or any(abs(x-t[1]) < 130 and abs(y-t[2]) < 110 for t in big): continue
        done.append((x, y)); w = 62+len(r[1])*30; shield += f'<g><rect x="{x-w/2:.0f}" y="{y-46}" width="{w}" height="92" rx="30" fill="#2f5bff" stroke="#fff" stroke-width="10"/><text x="{x}" y="{y+27}" style="fill:#fff" font-size="78" text-anchor="middle">{r[1]}</text></g>'
road_t, b2 = places(big, 92, [(x-75, y-50, x+75, y+50) for x, y in done])
print('crowded labels:', b1, b2, '| cities on the road map:', len(big))
rivers = ''.join(f'<path d="{p}"/>' for p in M['rivers']); lakes = ''.join(f'<path d="{p}"/>' for p in M['lakes'])
def shade(m):   # margin: + is Tuberville
    a = min(1, abs(m)/60); lo, hi = ((0xf6, 0xb9, 0xb3), (0xb4, 0x1f, 0x2e)) if m > 0 else ((0xbc, 0xd0, 0xfb), (0x1f, 0x4f, 0xc9))
    return '#%02x%02x%02x' % tuple(round(p+(q-p)*a) for p, q in zip(lo, hi))
MARG = {n: float(V[n]['margin_2026']) for n in C}; JONES = [n for n in C if MARG[n] < 0]
bx, by, bw, bh = M['box']; VB = f'{bx-60} {by-60} {bw+120} {bh+120}'
shapes = ''.join(f'<path d="{G[n][1]}" data-c="{n}" style="--p:{TINT[n]};--v:{shade(MARG[n])}"><title>{n} County</title></path>' for n in C)
def layer(k, body): return f'<g class="L {k}">{body}</g>'
votenames = names()
for n in C:
    if abs(MARG[n]) > 42: votenames = votenames.replace(f'>{n}</text>', f' style="fill:#fff">{n}</text>', 1)
SVG = (f'<svg class="almap names" id="almap" viewBox="{VB}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Map of Alabama and its 67 counties"><clipPath id="alclip">{"".join(f'<path d="{G[n][1]}"/>' for n in C)}</clipPath><g class="co">{shapes}</g>'
  + layer('w', f'<g clip-path="url(#alclip)"><g class="lk">{lakes}</g><g class="rv2">{rivers}</g></g>') + layer('r', f'<g class="rd" clip-path="url(#alclip)">{roads}</g>{shield}<g class="ct">{road_t}</g>') + layer('n', names()) + layer('v', votenames) + layer('s', f'<g class="ct">{cities}</g>')
  + layer('t', ''.join(f'<text x="{SPOT[n][0]:.0f}" y="{SPOT[n][1]+62:.0f}" font-size="180">{TAG[n]}</text>' for n in C)) + '</svg>')
KEEP = '.almap{display:block;width:100%;height:auto}.almap .co path{fill:var(--p);stroke:#5b4f6d;stroke-width:9;stroke-linejoin:round}.almap text{font-family:"Barlow Condensed","Arial Narrow",Arial,sans-serif;font-weight:700;fill:#1d1729;pointer-events:none}.almap .n text,.almap .v text,.almap .t text{text-anchor:middle}.almap .L{display:none}.almap .L *{pointer-events:none}.almap .ct circle{fill:#1d1729;stroke:#fff;stroke-width:7}.almap .ct text{paint-order:stroke;stroke:#fff;stroke-width:22;stroke-linejoin:round}.almap .rd path{fill:none;stroke-linejoin:round;stroke-linecap:round}.almap .lk path{fill:#8fc3e8}.almap .rv2 path{fill:none;stroke:#8fc3e8;stroke-width:14}.almap.names .n,.almap.cities .s,.almap.tags .t,.almap.roads .r,.almap.roads .w,.almap.vote .v{display:block}.almap.vote .co path{fill:var(--v);stroke:#fff}.almap.blank .co path,.almap.roads .co path{fill:#fff}.almap.roads .co path{fill:#fbf7ee;stroke:#b9aec6}'
VERS = [('names', 'With names', 'Alabama county map with county names', 'All 67 counties, labeled.', 'Alabama county map with all 67 county names'),
 ('cities', 'With county seats', 'Alabama county map with cities', 'A dot on every county seat.', 'Alabama county map with the county seat cities labeled'),
 ('tags', 'With tag numbers', 'Alabama county map with numbers', 'The county number on Alabama license plates.', 'Alabama county map with county numbers from license plates'),
 ('roads', 'With roads', 'Alabama county map with cities and roads', 'Interstates, US highways and bigger cities.', 'Alabama county map with cities, interstates and US highways'),
 ('blank', 'Blank', 'Blank Alabama county map', 'Just the lines. Good for school.', 'Blank Alabama county map outline to print'),
 ('vote', '2026 vote', 'Alabama counties, 2026 governor vote', 'Red counties voted for Tuberville, blue for Jones.', 'Alabama county map of the 2026 governor election results')]
OUT = dict(svg=SVG, css=KEEP, vb=[bw+120, bh+120], vers=[[k, h, d] for k, _, h, d, _ in VERS])
json.dump(OUT, open('/tmp/countymap.json', 'w'))
pop = lambda n: int(C[n].split('|')[1]); fmt = lambda x: f'{x:,}'
big5 = sorted(C, key=pop, reverse=True); PAGEOF = {d.split('-county')[0].title(): f'{d}/{d}-2026.html' for d in os.listdir(R) if d.endswith('-county') and os.path.exists(f'{R}/{d}/{d}-2026.html')}
def res(n):
    m = MARG[n]; return ('Tommy Tuberville' if m > 0 else 'Doug Jones')+f' won it by {abs(m):.1f} points'
DATA = {n: [SEATS[n], TWO.get(n, ''), pop(n), TAG[n], 'R' if MARG[n] > 0 else 'D', round(abs(MARG[n]), 1), PAGEOF.get(n, '')] for n in C}
QS = [('How many counties are in Alabama?', '67. The biggest by population is Jefferson County, home of Birmingham, with about 666,000 people. The smallest is Greene County, with about 7,000.'),
 ('Can I print this Alabama county map for free?', 'Yes. Every version is a free one-page PDF that fits normal letter paper, plus a picture you can save. Use them for school, work or anything else.'),
 ('What do the county numbers on Alabama license plates mean?', 'The first number on a standard plate tells you the county where the car was registered. Jefferson is 1, Mobile is 2 and Montgomery is 3, because they were the biggest counties when the numbers were handed out in 1941. The other 64 go in alphabetical order, from Autauga at 4 to Winston at 67.'),
 ('What county is Huntsville, Alabama in?', 'Madison County. Huntsville is the county seat. Parts of the city also reach into Limestone and Morgan counties.'),
 ('What county is Birmingham, Alabama in?', 'Jefferson County, and Birmingham is the county seat. Part of the city is in Shelby County.'),
 ('Which Alabama counties have two county seats?', 'Coffee County has courthouses in Elba and Enterprise, and St. Clair County has them in Ashville and Pell City.'),
 ('How did Alabama counties vote in 2026?', f'In the governor’s race, Tommy Tuberville won {67-len(JONES)} counties and Doug Jones won {len(JONES)}. Tap 2026 vote on the map to see which ones.')]
title = 'Alabama county map: free to print, with names, cities, numbers or blank'
desc = 'Free Alabama county map with all 67 counties. Print it with county names, cities and county seats, license plate numbers, roads, or blank. One-page PDFs, plus a list of every county seat.'
url = 'https://marvynmylk.com/articles/'+F
btns = ''.join(f'<button type="button" data-v="{k}" aria-pressed="{"true" if k == "names" else "false"}">{b}</button>' for k, b, *_ in VERS)
gal = ''.join(f'<figure><a href="../images/maps/alabama-county-map-{k}.pdf"><img src="../images/maps/alabama-county-map-{k}.png" alt="{a}" width="1000" height="1294" loading="lazy"></a><figcaption><b>{h}</b><span>{d}</span><span class="dl"><a href="../images/maps/alabama-county-map-{k}.pdf">Print the PDF</a><a href="../images/maps/alabama-county-map-{k}.png" download>Save the picture</a></span></figcaption></figure>' for k, _, h, d, a in VERS)
rows = ''.join(f'<tr data-q="{n.lower()} {SEATS[n].lower()} {TWO.get(n, "").lower()} {TAG[n]}"><td><b>{n}</b><span>{SEATS[n]}{" and "+TWO[n] if n in TWO else ""}</span></td><td>{TAG[n]}</td><td>{fmt(pop(n))}</td></tr>' for n in C)
mx = pop(big5[0]); bars = ''.join(f'<div class="bar"><span>{n}</span><i><u style="width:{pop(n)/mx*100:.1f}%"></u></i><b>{fmt(round(pop(n), -3))}</b></div>' for n in big5[:8]); half = 0; k = 0
while half < sum(map(pop, C))/2: half += pop(big5[k]); k += 1
WORD = {8: 'eight', 9: 'nine', 10: 'ten', 11: 'eleven', 12: 'twelve'}
CSS = KEEP+""".paper{margin:18px 0 0;padding:14px 10px;border-radius:22px;background:#fff;color:#1d1729}.almap .co path{cursor:pointer;transition:fill .25s}.almap .co path.on{fill:#f6c453!important;stroke:#1d1729;stroke-width:20}
.almap.vote .co path.on{fill:var(--v)!important}.say{margin:10px 6px 0;font-size:16px;line-height:1.4;font-weight:700}.say:empty{display:none}
.pickv{display:flex;gap:8px;overflow-x:auto;margin:20px -20px 0;padding:2px 20px 6px;scrollbar-width:none}.pickv::-webkit-scrollbar{display:none}.pickv button{flex:none;min-height:46px;padding:8px 16px;border-radius:999px;border:1px solid rgba(251,239,216,.35);background:transparent;color:var(--cream);font:700 16px Karla,sans-serif;cursor:pointer}.pickv button[aria-pressed=true]{background:#f3b37a;border-color:#f3b37a;color:#16121f}
.info{margin:12px 0 0;padding:16px 18px;border-radius:18px;background:var(--ink-2);border:1px solid var(--line);min-height:132px}.info h2{margin:0 0 6px;font:800 32px/1 "Barlow Condensed",Impact,sans-serif;text-transform:uppercase}.info p{margin:0 0 6px;font-size:17px;line-height:1.4}.info a{font-weight:700}.info .R{color:#ffaab0}.info .D{color:#b7ccff}
.pr{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0 0}.pr .go2{margin:0}
.gal{display:grid;grid-template-columns:1fr 1fr;gap:12px}.gal figure{margin:0;border-radius:18px;overflow:hidden;background:var(--ink-2);border:1px solid var(--line)}.gal img{display:block;width:100%;height:auto;background:#fff}.gal figcaption{padding:12px}.gal b{display:block;font-size:16.5px;line-height:1.25}.gal span{display:block;font-size:15px;line-height:1.35;color:#d5ccdc;margin-top:4px}.gal .dl a{display:block;padding:9px 0 0;font-weight:700}
.bar{display:grid;grid-template-columns:104px 1fr 70px;gap:10px;align-items:center;margin:0 0 8px;font-size:16px}.bar i{display:block}.bar u{display:block;height:20px;border-radius:4px;background:#f3b37a}.bar b{text-align:right;font-variant-numeric:tabular-nums}
.tw th{position:sticky;top:0;background:#2a2338;text-align:left;padding:10px;font-weight:700}.tw td:first-child{white-space:normal;color:var(--cream)}.tw td:last-child{text-align:right;font-variant-numeric:tabular-nums}.tw th:last-child{text-align:right}"""
main = f'''<article>
<h1>Alabama <b>county map</b></h1>
<p class="lede">All 67 counties. Pick the version you need and print it for free, or tap a county to see its seat and tag number.</p>
<div class="pickv" role="group" aria-label="Pick a map">{btns}</div>
<div class="paper">{SVG}<p class="say" id="say" role="status"></p></div>
<div class="pr"><a class="go2 main" id="pdf" href="../images/maps/alabama-county-map-names.pdf">Print this map</a><a class="go2" id="png" href="../images/maps/alabama-county-map-names.png" download>Save the picture</a></div>
<section class="info" id="info" aria-live="polite"><h2>Tap a county</h2><p>You'll see its county seat, how many people live there, its tag number and how it voted for governor in 2026.</p></section>
<h2>Every version, ready to print</h2>
<div class="gal">{gal}</div>
<h2>Half of Alabama lives in {WORD.get(k, k)} counties</h2>
<p>The other {67-k} share the rest. Each bar is how many people live there.</p>
<div class="figs">{bars}</div>
<h2>All 67 counties and their seats</h2>
<input class="fnd" type="search" placeholder="Search a county, a town or a tag number" aria-label="Search a county, a town or a tag number">
<div class="tw" tabindex="0" aria-label="All 67 counties"><table><thead><tr><th>County and seat</th><th>Tag</th><th>People</th></tr></thead><tbody>{rows}</tbody></table></div>
<h2>More about your county</h2>
<a class="go2" href="who-represents-your-alabama-county.html">See who represents it in the Legislature</a>
<a class="go2" href="alabama-governor-2026-tuberville-jones-county-results.html">See how it voted in 2026</a>
<a class="go2" href="alabama-counties-you-have-been-to.html">Mark the counties you've been to</a>
<h2>Questions people ask</h2><div class="faq">{"".join(f"<details><summary>{e(q,0)}</summary><p>{e(a,0)}</p></details>" for q, a in QS)}</div>
<div class="fineprint"><p class="fine">County lines from the U.S. Census Bureau. Roads and rivers from Natural Earth. Towns from GeoNames. Population is the Census Bureau’s 2025 estimate. Votes are from county results for the 2026 governor’s race. Checked {CHECKED}. For exact boundaries, use your county’s own maps.</p></div>
'''
JS = '''<script>/*cmap*/(function(){var D=__D__,m=document.getElementById('almap'),I=document.getElementById('info'),v='names',bs=document.querySelectorAll('.pickv button');
var S={cities:'Each dot is the county seat.',tags:'This is the county number on an Alabama license plate.',roads:'Blue lines are interstates. Red lines are US highways.',vote:'Red counties voted for Tommy Tuberville. Blue counties voted for Doug Jones. Darker means a bigger win.'};
function set(k){v=k;document.getElementById('say').textContent=S[k]||'';m.setAttribute('class','almap '+k);bs.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.v===k)});['pdf','png'].forEach(function(t){document.getElementById(t).href='../images/maps/alabama-county-map-'+k+'.'+t})}
bs.forEach(function(b){b.addEventListener('click',function(){set(b.dataset.v)})});
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;e.textContent=x;return e}
m.addEventListener('click',function(ev){var p=ev.target.closest('path[data-c]');if(!p)return;m.querySelectorAll('.on').forEach(function(x){x.classList.remove('on')});p.classList.add('on');var n=p.dataset.c,d=D[n];I.innerHTML='';
I.appendChild(el('h2','',n+' County'));I.appendChild(el('p','',(d[1]?'County seats: '+d[0]+' and '+d[1]:'County seat: '+d[0])+'. About '+(Math.round(d[2]/100)*100).toLocaleString('en-US')+' people. Tag number '+d[3]+'.'));
I.appendChild(el('p',d[4],(d[4]==='R'?'Tommy Tuberville':'Doug Jones')+' won it by '+d[5]+' points in 2026.'));if(d[6]){var a=el('a','','See every '+n+' County race');a.href='../'+d[6];I.appendChild(a)}});
var f=document.querySelector('.fnd'),r=document.querySelectorAll('.tw tbody tr');f.addEventListener('input',function(){var q=f.value.trim().toLowerCase();r.forEach(function(x){x.hidden=q&&(/^\\d+$/.test(q)?x.dataset.q.split(' ').pop()!==q:x.dataset.q.indexOf(q)<0)})})})();</script>'''.replace('__D__', json.dumps(DATA, separators=(',', ':')))
s = open(R+'/articles/who-represents-your-alabama-county.html').read()
s = re.sub(r'<!--finder-->.*?<!--/finder-->|<!--finderjs-->.*?<!--/finderjs-->|\n?/\*finder\*/.*?/\*/finder\*/', '', s, flags=re.S)   # leave out the lawmaker page's own district finder
s = re.sub(r'<div class="fineprint"><p class="fine">.*?</p></div>', lambda m: '<div class="fineprint"><p class="fine">County lines from the U.S. Census Bureau. Roads and rivers from Natural Earth. Towns from GeoNames. Population is the Census Bureau’s 2025 estimate. Votes are from county results for the 2026 governor’s race. Checked December 31, 2026. For exact boundaries, use your county’s own maps.</p></div>', s, flags=re.S)
def sub(p, n, s): 
    s2, k = re.subn(p, lambda m: n, s, count=1, flags=re.S); assert k, p; return s2
s = sub(r'<title>.*?</title>', f'<title>{title} | Marvyn Mylk</title>', s); s = sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{desc}">', s)
s = sub(r'<link rel="canonical" href="[^"]*">', f'<link rel="canonical" href="{url}">', s)
for k2, v2 in (('og:url', url), ('og:title', 'Alabama county map'), ('og:description', 'Print it free: names, cities, tag numbers, roads or blank.'), ('og:image', 'https://marvynmylk.com/images/share-alabama-county-map.jpg')): s = sub(rf'<meta property="{k2}" content="[^"]*">', f'<meta property="{k2}" content="{v2}">', s)
img = lambda k: 'https://marvynmylk.com/images/maps/alabama-county-map-'+k+'.png'
LD = [{"@context": "https://schema.org", "@type": "Article", "headline": "Alabama county map", "description": desc, "datePublished": "2026-12-31", "dateModified": "2026-12-31", "image": ["https://marvynmylk.com/images/share-alabama-county-map.jpg"]+[img(k) for k, *_ in VERS], "author": {"@type": "Person", "name": "Marvyn Mylk", "url": "https://marvynmylk.com/about/"}, "mainEntityOfPage": url},
 {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in QS]}]
s = sub(r'(<script type="application/ld\+json">.*?</script>)+', ''.join(f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>' for x in LD), s)
s = sub(r'</style>', '\n/*cmapcss*/'+CSS+'/*/cmapcss*/</style>', s)
s = sub(r'<article>.*?(?=<!--storymap-->|<section class="join")', main, s)
s = sub(r'</main>\s*(?=.*?<script>)', '</main>\n', s) if False else s
i = s.index('<script>', s.index('</footer>') if '</footer>' in s else s.index('</main>')); j = s.index('</script>', i)+9
assert 'data-c' in s[i:j] or "getElementById('cs')" in s[i:j], s[i:i+200]
s = s[:i]+JS+s[j:]
s = re.sub(r'name="signup-spot" value="[^"]*"', 'name="signup-spot" value="alabama-county-map"', s)
open(R+'/articles/'+F, 'w').write(s); print(F, len(s)//1024, 'KB; half the state in', k, 'counties; Jones won', len(JONES))
