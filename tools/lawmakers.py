"""The lawmaker page (articles/who-represents-your-alabama-county.html): finds your state House and Senate district.
Adds the town search, "Use my location" and the two district maps between the <!--finder--> marks, and writes the title, questions and head data.
District lines: tools/districts.json (2024 Census lines, the map used in the November 2026 election). Lawmakers: data/alabama-legislature-2027.csv.
Run: python3 tools/lawmakers.py && node tools/lawmaker_maps.js (printable maps and the link preview), then more.py and page_end.py on the page. Needs shapely.
The location check happens on the visitor's phone and is never sent anywhere. Recheck the lines if a court or the Legislature changes the map."""
import os, re, json, csv, html, math
from shapely.geometry import Polygon, Point
from shapely.ops import unary_union
import geo
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); F = R+'/articles/who-represents-your-alabama-county.html'; e = html.escape
D = json.load(open(R+'/tools/districts.json')); CO = json.load(open(R+'/tools/storymap_base.json'))['counties']
M = json.loads(open(R+'/articles/tally/alabama-map.js').read().split('window.ALMAP=')[1].rstrip().rstrip(';'))
L = list(csv.DictReader(open(R+'/data/alabama-legislature-2027.csv'))); assert len(L) == 140
S = 10   # map units per story-map unit
def path(rs): return ''.join('M'+'L'.join(f'{x*S:.1f} {y*S:.1f}'.replace('.0', '') for x, y in r)+'Z' for r in rs if len(r) > 3)
G = {k: unary_union([Polygon(r).buffer(0) for r in v if len(r) > 3]) for k, v in D.items()}
def label(g):
    """A point with the most room around it."""
    g = max(getattr(g, 'geoms', [g]), key=lambda q: q.area); x0, y0, x1, y1 = g.bounds; n = 22
    return max(((Point(x0+(x1-x0)*i/n, y0+(y1-y0)*j/n)) for i in range(1, n) for j in range(1, n) if g.contains(Point(x0+(x1-x0)*i/n, y0+(y1-y0)*j/n))), key=lambda p: g.exterior.distance(p)*1.0), g
OUT = {}
for r in L:
    c = 'S' if r['chamber'] == 'Senate' else 'H'; k = ('sldu:' if c == 'S' else 'sldl:')+r['district']; p, g = label(G[k]); room = g.exterior.distance(p)
    OUT[c+r['district']] = [r['name'], r['party'], int(r['margin_votes_2026'] or 0), 1 if r['new_member'] == 'yes' else 0, r['counties'].replace('; ', ', '), path(D[k]), round(p.x*S), round(p.y*S), round(min(room*S*1.15, 26 if c == 'H' else 34), 1)]
def lonlat(x, y):   # undo tools/alabama_map.py's Mercator units
    merc = lambda a: math.degrees(math.log(math.tan(math.pi/4+math.radians(a)/2))); t = merc(35.6)-y/1000
    return x/1000-90, math.degrees(2*math.atan(math.exp(math.radians(t)))-math.pi/2)
KM = .2165   # story-map units in a kilometer
T = []
for n, x, y, pop, seat in M['towns']:
    p = Point(geo.to_map(*lonlat(x, y))); rad = math.sqrt(pop/350/math.pi)*KM; circ = p.buffer(max(rad, .25)); row = [n, round(p.x*S, 1), round(p.y*S, 1)]
    for pre, c in (('sldl:', 'H'), ('sldu:', 'S')):
        ks = [k for k in G if k.startswith(pre)]; here = min(ks, key=lambda k: G[k].distance(p))
        near = [k for k in ks if k != here and G[k].intersection(circ).area > .06*circ.area]
        row.append([int(here[5:])]+sorted(int(k[5:]) for k in near))
    T.append(row)
T.sort(); one = sum(len(t[3]) == 1 and len(t[4]) == 1 for t in T); print(len(T), 'towns,', one, 'sit in one House and one Senate district')
for n in ('Huntsville', 'Madison', 'Decatur', 'Jasper', 'Fairhope', 'Athens'): print(n, [t[3:] for t in T if t[0] == n])
js = '/* Built by tools/lawmakers.py. m: lawmakers and district lines. t: towns. c: county lines. */\nwindow.LAW='+json.dumps(dict(m=OUT, t=T, c=''.join(re.sub(r'-?[\d.]+', lambda m: f'{float(m[0])*S:.0f}', c['d']).replace(',', ' ') for c in CO)), separators=(',', ':'), ensure_ascii=False)+';\n'
os.makedirs(R+'/articles/lawmakers', exist_ok=True); open(R+'/articles/lawmakers/districts.js', 'w').write(js); print(len(js)//1024, 'KB of map')
TITLE = 'Who is my Alabama state representative? Find your House and Senate district'
DESC = 'Find your Alabama state representative and state senator for 2027. Type your town or use your location, see the House and Senate district maps, and get the phone numbers.'
URL = 'https://marvynmylk.com/articles/who-represents-your-alabama-county.html'
QS = [('Who is my Alabama state representative?', 'It depends on your House district, which comes from your home address. Type your town or tap Use my location on this page to see your district, your state representative and your state senator.'),
 ('How many people represent me in the Alabama Legislature?', 'Two. Everyone in Alabama has one state senator and one state representative. Bigger counties are split between several districts, so your neighbor across the road might have different ones.'),
 ('How do I find my exact district?', "Use the Secretary of State's elected officials map and type in your address. Your voter registration on AlabamaVotes.gov lists your districts too."),
 ('Is there a map of Alabama House districts?', 'Yes. This page has a map of all 105 state House districts and one of all 35 state Senate districts. Both are free to print.'),
 ('Are these the newest district lines?', 'They are the lines used in the November 2026 election. A judge had ordered new lines for Senate Districts 25 and 26 around Montgomery, but in May 2026 a federal appeals court let Alabama keep using its 2021 map while the case goes on.'),
 ('What’s the difference between my state representative and my US representative?', 'Your state representative works in Montgomery on Alabama law. Your US representative works in Washington on federal law. Alabama has 105 of the first and seven of the second.'),
 ('When does the Alabama Legislature meet in 2027?', 'New members organize on January 12, 2027. The regular session starts February 2, 2027.'),
 ('How many lawmakers are there?', 'One hundred forty: 105 in the House and 35 in the Senate.'),
 ('Which party controls the Alabama Legislature?', 'Republicans control both chambers after the 2026 election. The House has 74 Republicans and 31 Democrats. The Senate has 24 Republicans, 10 Democrats and one independent.')]
s = open(F).read(); old = re.search(r'"@type": "FAQPage".*?</script>', s, re.S)[0]
last = re.search(r'<details><summary>Can I use this list\?</summary><p>(.*?)</p></details>', s, re.S)
if last: QS.append(('Can I use this list?', html.unescape(re.sub(r'<[^>]+>', '', last[1]))))
def sub(p, n, s): 
    s2, k = re.subn(p, lambda m: n, s, count=1, flags=re.S); assert k, p; return s2
s = sub(r'<title>.*?</title>', f'<title>{TITLE} | Marvyn Mylk</title>', s); s = sub(r'<meta name="description" content="[^"]*">', f'<meta name="description" content="{DESC}">', s)
s = sub(r'<meta property="og:title" content="[^"]*">', '<meta property="og:title" content="Who is my Alabama state representative?">', s); s = sub(r'<meta property="og:description" content="[^"]*">', '<meta property="og:description" content="Type your town. See your district and who speaks for it.">', s)
s = sub(r'<meta property="og:image" content="[^"]*">', '<meta property="og:image" content="https://marvynmylk.com/images/share-my-lawmaker.jpg">', s)
LD = [{"@context": "https://schema.org", "@type": "Article", "headline": "Who is my Alabama state representative?", "description": DESC, "datePublished": "2026-12-24", "dateModified": "2027-01-01", "image": ["https://marvynmylk.com/images/share-my-lawmaker.jpg", "https://marvynmylk.com/images/maps/alabama-house-districts-map.png", "https://marvynmylk.com/images/maps/alabama-senate-districts-map.png"], "author": {"@type": "Person", "name": "Marvyn Mylk", "url": "https://marvynmylk.com/about/"}, "mainEntityOfPage": URL},
 {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in QS]}]
s = sub(r'(<script type="application/ld\+json">.*?</script>)+', ''.join(f'<script type="application/ld+json">{json.dumps(x, ensure_ascii=False)}</script>' for x in LD), s)
s = sub(r'<h1>.*?</h1>', '<h1>Who is my Alabama <b>state representative?</b></h1>', s)
s = sub(r'<p class="lede">.*?</p>', '<p class="lede">Type your town or use your location. You’ll see your House and Senate districts and the two people who speak for you in Montgomery.</p>', s)
CSS = """/*finder*/h1{font-size:clamp(46px,12.6vw,78px)}
.fd{margin:22px 0 0}.fd label{display:block;font-weight:700;margin-bottom:6px}.fd input{width:100%;min-height:56px;padding:12px 15px;border-radius:14px;border:1px solid rgba(251,239,216,.35);background:var(--ink-2);color:var(--cream);font:700 19px Karla,sans-serif}.fd input::placeholder{font-weight:500;color:#9d93aa}.fd .hit{list-style:none;margin:6px 0 0;padding:0}.fd .hit button{display:block;width:100%;min-height:48px;padding:10px 15px;border:0;border-bottom:1px solid var(--line);background:none;color:var(--cream);font:700 18px Karla,sans-serif;text-align:left;cursor:pointer}
#mine{scroll-margin-top:70px}#mine h2{margin:26px 0 8px}#mine .near{font-size:16.5px;color:#d9cfe6}
.dm{margin:12px 0 0}.dm .tog{display:flex;gap:8px;margin:0 0 10px}.dm .tog button,.dm .zo button{min-height:46px;padding:8px 16px;border-radius:999px;border:1px solid rgba(251,239,216,.35);background:transparent;color:var(--cream);font:700 16px Karla,sans-serif;cursor:pointer}.dm .tog button{flex:1}.dm button[aria-pressed=true]{background:#f3b37a;border-color:#f3b37a;color:#16121f}
.dm .zo{display:flex;gap:8px;overflow-x:auto;margin:10px -20px 0;padding:2px 20px 6px;scrollbar-width:none}.dm .zo::-webkit-scrollbar{display:none}.dm .zo button{flex:none}
.dm svg{display:block;width:100%;height:auto;aspect-ratio:7/8;background:#0f0b18;border-radius:20px}.dm .d{stroke:#fff;stroke-linejoin:round;cursor:pointer}.dm .d.R{fill:#c93a47}.dm .d.D{fill:#2d6eff}.dm .d.I{fill:#f3b37a}.dm .d.on{fill:#ffd23f}.dm .cl{fill:none;stroke:#16121f;opacity:.35;pointer-events:none}.dm text{fill:#fff;font-family:"Barlow Condensed",Impact,sans-serif;font-weight:800;text-anchor:middle;pointer-events:none}.dm text.I,.dm text.on{fill:#16121f}.dm .you{fill:#16121f;stroke:#fff;pointer-events:none}
.dm .pick{margin:12px 0 0}.pm{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:18px 0 0}.pm a{display:block;color:var(--cream);font-weight:700;text-align:center;font-size:16px;line-height:1.3}.pm img{display:block;width:100%;height:auto;margin-bottom:8px;border-radius:10px;background:#fff}/*/finder*/"""
s = re.sub(r'\n?/\*finder\*/.*?/\*/finder\*/', '', s, flags=re.S); s = sub(r'\n/\*chrome\*/', '\n'+CSS+'\n/*chrome*/', s)
pm = lambda f, a, t: f'<a href="../images/maps/{f}.pdf"><img src="../images/maps/{f}.png" alt="{a}" width="1000" height="1294" loading="lazy">{t}</a>'
FIND = f'''<!--finder--><section class="fd" aria-label="Find your district"><label for="town">Your town</label><input id="town" type="text" autocomplete="off" placeholder="Like Decatur or Fairhope"><ul class="hit" id="hit"></ul><button class="go2 main" id="loc" type="button">Use my location</button></section>
<section id="mine" aria-live="polite"></section>
<h2>The district map</h2>
<p>Red is a Republican, blue is a Democrat and orange is the one independent. Tap a district to see who won it.</p>
<div class="dm"><div class="tog" role="group" aria-label="Which map"><button type="button" data-c="H" aria-pressed="true">House districts</button><button type="button" data-c="S" aria-pressed="false">Senate districts</button></div>
<svg id="dmap" role="img" aria-label="Map of Alabama's state House and Senate districts"></svg>
<div class="zo" role="group" aria-label="Zoom to">{"".join(f'<button type="button" data-z="{z}" aria-pressed="{"true" if i == 0 else "false"}">{n}</button>' for i, (n, z) in enumerate((('Whole state', ''), ('Huntsville', 'Huntsville'), ('Birmingham', 'Birmingham'), ('Montgomery', 'Montgomery'), ('Mobile', 'Mobile'))))}</div><div class="pick" id="pick" aria-live="polite"></div></div>
<div class="pm">{pm('alabama-house-districts-map', 'Map of all 105 Alabama House districts with district numbers', 'Print the House map')}{pm('alabama-senate-districts-map', 'Map of all 35 Alabama Senate districts with district numbers', 'Print the Senate map')}</div>
<h2>Or pick your county</h2>
<!--/finder-->'''
s = re.sub(r'<!--finder-->.*?<!--/finder-->', '', s, flags=re.S); s = sub(r'<section class="mp"', FIND+'<section class="mp"', s)
s = sub(r'(?<=<h2>Questions people ask</h2>)<div class="faq">.*?</div>', '<div class="faq">'+''.join(f'<details><summary>{e(q,0)}</summary><p>{e(a,0)}</p></details>' for q, a in QS)+'</div>', s)
s = re.sub(r'<div class="fineprint"><p class="fine">.*?</p></div>', '<div class="fineprint"><p class="fine">Winners and margins come from county results posted by the Alabama Secretary of State and the Alabama Reporter, checked December 24, 2026. This isn\'t the state\'s certified list. District lines are the Census Bureau\'s 2024 lines, drawn a little simpler, so check the state\'s map if you live near an edge. The <a href="https://alabamareflector.com/2026/05/29/federal-appeals-court-allows-alabama-to-use-2021-state-senate-map/" target="_blank" rel="noopener">court case over the Senate map</a> isn\'t finished. Your location stays on your phone.</p></div>', s, flags=re.S)
JS = r'''<!--finderjs--><script src="lawmakers/districts.js?v=__V__"></script><script>(function(){
var L=window.LAW,ch='H',sel=null,you=null,sv=document.getElementById('dmap'),inp=document.getElementById('town'),hit=document.getElementById('hit'),mine=document.getElementById('mine'),pick=document.getElementById('pick'),NS='http://www.w3.org/2000/svg',ALL=[-40,-15,780,1180],PN={R:'Republican',D:'Democrat',I:'Independent'},OFF='https://www.sos.alabama.gov/alabama-votes/elected-official-map',vb=ALL;
function $(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function G(t,a){var e=document.createElementNS(NS,t);for(var k in a)e.setAttribute(k,a[k]);return e}
function view(b){/* keep the frame's 7 by 8 shape */var w=Math.max(b[2],b[3]*7/8),h=w*8/7;vb=[b[0]-(w-b[2])/2,b[1]-(h-b[3])/2,w,h];sv.setAttribute('viewBox',vb.join(' '));draw()}
function draw(){var k=vb[2]/350;sv.innerHTML='';var tx=[];Object.keys(L.m).forEach(function(d){if(d[0]!==ch)return;var m=L.m[d],on=d===sel,p=G('path',{d:m[5],'class':'d '+m[1]+(on?' on':''),'stroke-width':k*.9,'data-d':d});sv.appendChild(p);var fs=Math.min(m[8]*1.5,17*k);if(fs/k>6.5||on){fs=Math.max(fs,on?12*k:0);var t=G('text',{x:m[6],y:m[7]+fs*.35,'font-size':fs,'class':m[1]+(on?' on':'')});t.textContent=d.slice(1);tx.push(t)}});
sv.appendChild(G('path',{d:L.c,'class':'cl','stroke-width':k*.8}));tx.forEach(function(t){sv.appendChild(t)});if(you)sv.appendChild(G('circle',{cx:you[0],cy:you[1],r:5*k,'stroke-width':2*k,'class':'you'}))}
function card(d){var m=L.m[d],l=$('li',m[1]),b=$('b','',m[0]);if(m[3])b.appendChild($('em','','New'));l.appendChild(b);l.appendChild($('span','',(d[0]==='H'?'State representative':'State senator')+', '+(d[0]==='H'?'House':'Senate')+' District '+d.slice(1)));l.appendChild($('span','',PN[m[1]]+'. '+(m[2]?'Won by '+m[2].toLocaleString('en-US')+' votes in 2026.':'Had no opponent in 2026.')));l.appendChild($('span','','Covers '+(m[4].indexOf(',')<0?m[4]+' County':'parts of '+m[4].replace(/, ([^,]*)$/,' and $1')+' counties')+'.'));return l}
function bounds(ds){var x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;ds.forEach(function(d){L.m[d][5].replace(/(-?[\d.]+) (-?[\d.]+)/g,function(_,x,y){x=+x;y=+y;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)})});var p=Math.max(x1-x0,y1-y0)*.12;return[x0-p,y0-p,x1-x0+2*p,y1-y0+2*p]}
function press(s,f){document.querySelectorAll(s).forEach(function(b){b.setAttribute('aria-pressed',f(b))})}
function chamber(c){ch=c;press('.tog button',function(b){return b.dataset.c===c})}
function choose(d,z){chamber(d[0]);sel=d;press('.zo button',function(){return false});if(z)view(bounds([d]));else draw()}
function ring(s){return s.slice(1,-1).split('ZM').map(function(r){return r.split('L').map(function(p){return p.split(' ').map(Number)})})}
function at(c,x,y){var best=null,bd=1e9;Object.keys(L.m).forEach(function(d){if(d[0]!==c)return;var ins=false,dist=1e9;ring(L.m[d][5]).forEach(function(r){for(var i=0,j=r.length-1;i<r.length;j=i++){var a=r[i],b=r[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])ins=!ins;var dx=b[0]-a[0],dy=b[1]-a[1],q=dx||dy?Math.max(0,Math.min(1,((x-a[0])*dx+(y-a[1])*dy)/(dx*dx+dy*dy))):0;dist=Math.min(dist,Math.hypot(x-a[0]-q*dx,y-a[1]-q*dy))}});if(ins)best=[d,dist]});return best}
/* longitude and latitude to the map (same math as tools/geo.py) */
function proj(lo,la){var r=Math.PI/180,p0=29.5*r,p1=45.5*r,n=(Math.sin(p0)+Math.sin(p1))/2,c=1+Math.sin(p0)*(2*n-Math.sin(p0)),r0=Math.sqrt(c)/n;function w(a,b){var l=(a+96)*r,z=Math.sqrt(c-2*n*Math.sin(b*r))/n;return[z*Math.sin(l*n),r0-z*Math.cos(l*n)]}var o=w(-96.6,38.7),q=w(lo,la);return[(487.5+1300*(q[0]-o[0])-641.5328387127381)*__S__,(305-1300*(q[1]-o[1])-379.66026956948264)*__S__]}
function off(t){var a=$('a','go2',t);a.href=OFF;a.target='_blank';a.rel='noopener';return a}
function two(h,s){var u=$('ul','mem');u.appendChild(card(h));u.appendChild(card(s));return u}
function result(title,hs,ss,note,sure){mine.innerHTML='';mine.appendChild($('h2','',title));
 if(hs.length===1&&ss.length===1)mine.appendChild(two('H'+hs[0],'S'+ss[0]));
 else{mine.appendChild($('p','near',note));[[hs,'H',hs.length>1?'One of these is your representative':'Your representative'],[ss,'S',ss.length>1?'One of these is your senator':'Your senator']].forEach(function(x){mine.appendChild($('h3','',x[2]));var u=$('ul','mem');x[0].forEach(function(n){u.appendChild(card(x[1]+n))});mine.appendChild(u)})}
 if(sure)mine.appendChild($('p','near',sure));mine.appendChild(off('Check your exact address'));
 chamber('H');sel=hs.length===1?'H'+hs[0]:null;press('.zo button',function(){return false});view(bounds(hs.map(function(n){return'H'+n})));pick.innerHTML='';
 mine.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})}
function town(t){inp.value=t[0];hit.innerHTML='';you=[t[1],t[2]];result(t[0],t[3],t[4],t[0]+' is split between districts, so it depends on your street.',t[3].length===1&&t[4].length===1?'If you live outside of town, yours could be different.':'')}
function find(q){q=q.trim().toLowerCase().replace(/^(mt|ft)\.? /,function(m){return m[0]==='m'?'mount ':'fort '}).replace(/,? al(abama)?$/,'');return q?L.t.filter(function(t){return t[0].toLowerCase().indexOf(q)===0}):[]}
inp.addEventListener('input',function(){hit.innerHTML='';var f=find(inp.value).slice(0,6);if(inp.value.trim().length<2)return;f.forEach(function(t){var l=$('li'),b=$('button','',t[0]);b.type='button';b.addEventListener('click',function(){town(t)});l.appendChild(b);hit.appendChild(l)});if(!f.length)hit.appendChild($('li','','I don\'t have that town. Try a bigger one close to you, or use your location.'))});
inp.addEventListener('keydown',function(e){if(e.key==='Enter'){var f=find(inp.value);if(f.length){e.preventDefault();town(f[0]);inp.blur()}}});
var lb=document.getElementById('loc');lb.addEventListener('click',function(){function no(t){lb.disabled=false;lb.textContent='Use my location';mine.innerHTML='';mine.appendChild($('p','near',t))}if(!navigator.geolocation)return no('Your browser can\'t share a location. Type your town instead.');lb.disabled=true;lb.textContent='Finding you…';
 navigator.geolocation.getCurrentPosition(function(p){lb.disabled=false;lb.textContent='Use my location';var q=proj(p.coords.longitude,p.coords.latitude),h=at('H',q[0],q[1]),s=at('S',q[0],q[1]);if(!h||!s)return no('It looks like you\'re outside Alabama right now. Type your town instead.');you=q;var slack=2.2+p.coords.accuracy/1000*2.165;/* map units: about a kilometer, plus how unsure the phone is */
 result('Where you are right now',[+h[0].slice(1)],[+s[0].slice(1)],'',Math.min(h[1],s[1])<slack?'You\'re close to a district line, so check your address to be sure.':'This goes by where you are right now. If you\'re not at home, check your address.')},function(){no('I couldn\'t get your location. Type your town instead.')},{timeout:12000,maximumAge:60000})});
document.querySelectorAll('.tog button').forEach(function(b){b.addEventListener('click',function(){var c=b.dataset.c;sel=null;pick.innerHTML='';chamber(c);draw()})});
document.querySelectorAll('.zo button').forEach(function(b){b.addEventListener('click',function(){press('.zo button',function(x){return x===b});var t=L.t.filter(function(t){return t[0]===b.dataset.z})[0];view(t?[t[1]-62,t[2]-70,124,140]:ALL)})});
sv.addEventListener('click',function(ev){var d=ev.target.getAttribute&&ev.target.getAttribute('data-d');if(!d)return;choose(d);pick.innerHTML='';var u=$('ul','mem');u.appendChild(card(d));pick.appendChild(u)});
view(ALL)})();</script><!--/finderjs-->'''.replace('__S__', str(S)).replace('__V__', str(abs(hash(js)) % 10**6) if False else __import__('hashlib').md5(js.encode()).hexdigest()[:8])
s = re.sub(r'<!--finderjs-->.*?<!--/finderjs-->', '', s, flags=re.S); i = s.index('<script>', s.index('</footer>')); s = s[:i]+JS+s[i:]
open(F, 'w').write(s)
