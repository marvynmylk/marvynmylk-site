"""Builds the "closest polling places" pages from tools/closest.json.
{county: [[name, Tuberville, Jones, registered or 0, ballots cast], ...]}, closest first, November 3, 2026,
from the Secretary of State's precinct files (absentee and provisional ballots are countywide, so left out).
Look and head come from the Madison County page. Run it, then page_end.py on each page it prints."""
import re, json, html, os
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))) + '/'
D = json.load(open(R + 'tools/closest.json')); E = html.escape
T = open(R + 'articles/madison-county-closest-polling-places-2026.html').read()
for m in ('menu', 'storymap'): T = re.sub(rf'<!--{m}-->.*?<!--/{m}-->\n?', '', T, flags=re.S)
BL, RD, YE, GR, DK = '#2d6eff', '#e24854', '#ffd23f', '#9a90ab', '#514867'
P = '<svg viewBox="0 0 24 34" aria-hidden="true"%s><circle cx="12" cy="7" r="6"/><path d="M1 34V24a9 9 0 0 1 9-9h4a9 9 0 0 1 9 9v10z"/></svg>'
ACT = re.search(r'<div class="acts">.*?</div>', T, re.S)[0]
NUDGE = '<p class="townnudge"><a href="#join" data-sheet>Get new maps by email →</a></p>'
SOS = '<a href="https://www.sos.alabama.gov/alabama-votes/voter/election-data" target="_blank" rel="noopener">Alabama Secretary of State\'s precinct files</a>'
who = lambda p: 'Jones' if p[2] > p[1] else 'Tuberville'
gap = lambda p: abs(p[1] - p[2])
key = lambda *a: '<div class="key">' + ''.join(f'<span><i style="background:{c}"></i>{t}</span>' for c, t in a) + '</div>'
CSS = '''.jam{display:block;width:100%;max-width:420px;margin:14px auto 16px;font-family:Karla,sans-serif;overflow:hidden}.jam.wait .car{visibility:hidden}.jam.go .car{animation:jamin 1.1s cubic-bezier(.2,.75,.3,1.12) backwards;animation-delay:calc(var(--n)*.5s)}.jam.go .red{animation:jamred 1.6s ease-in-out infinite}.ask{background:#ffd23f;color:#16121f;border-radius:24px;padding:24px 20px;margin:20px 0}.ask h3{font:600 clamp(30px,8.6vw,44px)/1.08 Fraunces,Georgia,serif;margin:0 0 10px;color:#16121f}.ask p{margin:0 0 18px;font-size:18px}.ask>svg{display:block;width:100%;max-width:440px;margin:0 auto;font-family:Karla,sans-serif;overflow:hidden}.ask .who{color:#16121f;font-weight:700;text-underline-offset:3px}.ask>a{display:block;margin-top:20px;background:#16121f;color:#fbefd8;text-align:center;text-decoration:none;font-weight:700;font-size:20px;padding:18px;border-radius:14px}.ask .wait .let{transform:translateY(150px)}.ask .wait .w{opacity:0}.ask .go .let{animation:letup 1s cubic-bezier(.2,.8,.3,1) backwards}.ask .go .w{animation:letin .45s ease backwards;animation-delay:calc(.8s + var(--n)*.4s)}@keyframes letup{from{transform:translateY(150px)}}@keyframes letin{from{opacity:0}}@keyframes jamin{from{transform:translateY(380px)}}@keyframes jamred{50%{opacity:.45}}

.tie{display:grid;grid-template-columns:1fr 1fr;gap:16px}.tie b{display:block;font:600 40px/1 "Fraunces",Georgia,serif;font-variant-numeric:lining-nums;margin-bottom:4px}.tie span{display:block;font-size:15px;margin-bottom:12px}.tie div div{display:grid;grid-template-columns:repeat(10,1fr);gap:4px}.tie i{aspect-ratio:1;border-radius:50%}
.sw{display:flex;gap:1px;height:224px;margin:14px 0 0;position:relative}.sw::after{content:"";position:absolute;left:0;right:0;top:var(--m);height:1px;background:rgba(251,239,216,.4)}
.sw span{flex:1}.sw span i{display:block;min-height:2px}.sw .me i{background:#ffd23f!important;min-height:14px;box-shadow:0 0 0 1px #ffd23f}
.swl{display:flex;justify-content:space-between;gap:12px;font-weight:700;font-size:15px}
.nb{margin:0}.nb li{list-style:none;padding:12px 0;border-top:1px solid var(--line)}.nb{padding:0}.nb li:first-child{border:0}.nb .a{display:flex;justify-content:space-between;gap:10px;font-weight:700;font-size:16px;margin-bottom:8px}.nb .a em{font-style:normal;color:#ffd23f}.nb .r{display:grid;grid-template-columns:repeat(22,1fr);gap:3px}.nb .r i{aspect-ratio:1;border-radius:50%;background:#514867}.nb .r i.y{background:#ffd23f}
.cb li{list-style:none;margin:0 0 14px}.cb{margin:0;padding:0}.cb .a{display:flex;justify-content:space-between;font-weight:700;font-size:16px;margin-bottom:6px}.cb .dt{display:flex;gap:6px}.cb .dt i{width:24px;height:24px;border-radius:50%;background:#ffd23f}
.one .vr{display:grid;grid-template-columns:86px 1fr 52px;align-items:center;gap:8px;margin:0 0 8px;font-size:15px}.one .vr i{display:block;height:30px;border-radius:0 6px 6px 0;transition:width .4s}.one .vr b{text-align:right;font-variant-numeric:tabular-nums}
.one .w{font:600 27px/1.2 "Fraunces",Georgia,serif;margin:18px 0;min-height:66px}.one .bt{display:grid;gap:10px}.one .bt button{padding:14px;border-radius:14px;border:0;font:700 17px/1.25 Karla,sans-serif;color:#fff;cursor:pointer}.one .bt .cl0{background:transparent;color:var(--cream);border:1px solid var(--line)}
.play select+select{margin-top:10px}
.big100{background:#ffd23f;color:#16121f;border-radius:24px;padding:22px 20px 24px;margin:28px 0}.big100 b{display:block;font:600 clamp(110px,34vw,190px)/.95 "Fraunces",Georgia,serif;letter-spacing:-.04em;font-variant-numeric:lining-nums}.big100 p{margin:10px 0 18px;font-size:18px}.big100 svg{display:block;width:100%;max-height:560px}.big100 a{display:block;margin-top:20px;background:#16121f;color:#fbefd8;text-align:center;text-decoration:none;font-weight:700;font-size:18px;padding:16px;border-radius:14px}.res .n.tie0{font-size:62px}
'''
OLD = re.search(r'/\*art\*/(.*?)/\*/art\*/', T, re.S)[1]

def card(p, c=''):
    n, t = gap(p), max(p[1], p[2])
    bar = lambda nm, v, k: f'<div class="vr"><span>{nm}</span><i style="width:{v/t*100:.2f}%;background:{k}"></i><b>{v:,}</b></div>'
    return f'<div class="cl"><h3>{E(p[0])}{", " + c + " County" if c else ""}</h3>{bar("Jones", p[2], BL)}{bar("Tuberville", p[1], RD)}<p>{who(p)} won by {"this" if n == 1 else "these"} <b>{n} {"person" if n == 1 else "people"}</b>:</p><div class="pp" role="img" aria-label="{n} {"person" if n == 1 else "people"}">{(P % "")*n}</div></div>'

def tie(p, c):
    d = lambda k: '<div>' + f'<i style="background:{k}"></i>' * p[1] + '</div>'
    return f'<div class="cl"><h3>{E(p[0])}, {c} County</h3><div class="tie"><div><b>{p[2]}</b><span>for Jones</span>{d(BL)}</div><div><b>{p[1]}</b><span>for Tuberville</span>{d(RD)}</div></div></div>'

def rows(L, n):
    top = max(gap(p) for p in L[:n])
    return '<div class="play"><ol class="rk">' + ''.join(f'<li><div class="a"><span>{E(p[0])}</span><em class="{"d" if who(p)=="Jones" else "r"}">{who(p)} by {gap(p)}</em></div><div class="m" style="width:{gap(p)/top*100:.1f}%;background:{BL if who(p)=="Jones" else RD}"></div></li>' for p in L[:n]) + '</ol></div>'

def sweep(L, me):
    L = sorted(L, key=lambda p: p[1] - p[2]); o = ''
    up = max(gap(p) for p in L if who(p) == 'Jones'); dn = max(gap(p) for p in L if who(p) != 'Jones')
    k = 210 / (up + dn); mid = round(up * k)
    for p in L:
        j = who(p) == 'Jones'; h = gap(p) * k
        o += f'<span{" class=me" if p[0] == me else ""} style="padding-top:{max(mid - h, 0) if j else mid:.0f}px"><i style="height:{h:.1f}px;background:{BL if j else RD}"></i></span>'
    return f'<div class="sw" style="--m:{mid}px" role="img" aria-label="One bar for each polling place, from the biggest Jones win to the biggest Tuberville win">{o}</div>'

def days(L):
    o = ''
    for nm, a, b, txt in L:   # columns are October 13 to November 3
        o += f'<li><div class="a"><span>{nm}</span><em>{txt}</em></div><div class="r" role="img" aria-label="{nm}: {txt}">' + ''.join(f'<i{" class=y" if a <= d <= b or d == 34 else ""}></i>' for d in range(13, 35)) + '</div></li>'
    return f'<div class="play"><h3>Three weeks of voting</h3><p class="sub">Each dot is a day, from October 13 to November 3. The yellow ones are days people could vote early, plus Election Day.</p><ul class="nb">{o}</ul></div>'

def finder(L, sub):
    if isinstance(L, dict):
        s = '<select id="co" aria-label="Your county"><option value="">Pick your county</option>' + ''.join(f'<option>{E(c)}</option>' for c in L) + '</select><select id="pk" aria-label="Your polling place" hidden></select>'
    else: s = '<select id="pk" aria-label="Your polling place"><option value="">Pick one</option>' + ''.join(f'<option value="{i}">{E(p[0])}</option>' for i, p in sorted(enumerate(L), key=lambda x: x[1][0])) + '</select>'
    return f'<div class="play"><h3>Find your polling place</h3><p class="sub">{sub}</p>{s}<div class="res" id="rs" hidden aria-live="polite"><div class="n" id="rn"></div><p id="rt"></p><div class="vbar"><i id="vd" style="background:{BL}"></i><i id="vr" style="background:{RD}"></i></div><div class="vn"><span id="nd"></span><span id="nr"></span></div><p class="st" id="rz"></p><button class="btn" type="button" id="cp">Share mine</button></div></div>'

FJS = '''var $=function(i){return document.getElementById(i)},f=function(n){return n.toLocaleString()},L=D.length?D:[],CO='',line='';
function show(p){var m=p[2]-p[1],a=Math.abs(m);$('rs').hidden=false;$('rn').textContent=a?f(a):'Tied';$('rn').className='n'+(a?'':' tie0');$('rt').innerHTML='';$('rt').append(a?(a===1?'vote':'votes')+' decided it. '+(m>0?'Doug Jones':'Tommy Tuberville')+' won '+p[0]+'.':p[0]+' was a dead tie.');
$('vd').style.flex=p[2];$('vr').style.flex=p[1];$('nd').textContent='Jones '+f(p[2]);$('nr').textContent='Tuberville '+f(p[1]);
var c=L.filter(function(z){return Math.abs(z[1]-z[2])<a}).length,o=(c?(c===1?'One place in the county was closer.':c+' places in the county were closer.'):'Nowhere in the county was closer.');if(!D.length){var s=0;for(var k in D)D[k].forEach(function(z){if(Math.abs(z[1]-z[2])<=100)s++});o+=a<=100?' It\\u2019s one of '+f(s)+' in Alabama decided by 100 votes or fewer.':''}
$('rz').textContent=o+(p[3]?' '+f(p[3]-p[4])+' registered voters didn\\u2019t vote there on Election Day.':'');
line='My polling place, '+p[0]+', '+(a?'came down to '+f(a)+(a===1?' vote':' votes'):'was a tie')+' in the governor\\u2019s race. How close was yours?';$('cp').textContent='Share mine'}
$('pk').onchange=function(){if(this.value==='')return $('rs').hidden=true;show(L[+this.value])};
$('cp').onclick=function(){var u=location.href.split('#')[0];if(navigator.share)navigator.share({text:line,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(line+' '+u).then(function(){$('cp').textContent='Copied. Go paste it somewhere.'})};
if($('co'))$('co').onchange=function(){$('rs').hidden=true;CO=this.value;L=D[CO]||[];var s=$('pk');s.hidden=!CO;s.textContent='';var o=new Option('Pick your polling place','');s.add(o);L.map(function(p,i){return [p[0],i]}).sort(function(a,b){return a[0]<b[0]?-1:1}).forEach(function(x){s.add(new Option(x[0],x[1]))})};
'''
JAM = '''(function(){var j=$('jam');if(!j||matchMedia('(prefers-reduced-motion: reduce)').matches||!window.IntersectionObserver){if(j)$('jb').hidden=true;return}j.classList.add('wait');function go(){j.classList.remove('wait','go');void j.getBoundingClientRect();j.classList.add('go')}$('jb').onclick=go;new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();go()}},{threshold:.45}).observe(j);var m=$('ml');m.classList.add('wait');new IntersectionObserver(function(e,o){if(e[0].isIntersecting){o.disconnect();m.classList.remove('wait');m.classList.add('go')}},{threshold:.5}).observe(m)})();
'''
# dots(id, [[how many, color], ...], how many big yellow ones on top): fills in when it scrolls into view
DJS = '''function dots(id,G,big){var cv=$(id),x=cv.getContext('2d'),n=G.reduce(function(a,g){return a+g[0]},0),C=[],w0=0;G.forEach(function(g){for(var i=0;i<g[0];i++)C.push(g[1])});
function draw(k){var W=cv.clientWidth,q=Math.min(3,devicePixelRatio||1),c=Math.floor(W/Math.sqrt(W*W*1.15/n)),s=W/c,B=big?30:0,H=Math.ceil(n/c)*s+B;if(w0!==W){w0=W;cv.width=Math.round(W*q);cv.height=Math.round(H*q);cv.style.height=H+'px'}
x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,W,H);C.forEach(function(col,z){x.fillStyle=z>k*n?'#241e31':col;x.beginPath();x.arc((z%c+.5)*s,B+(Math.floor(z/c)+.5)*s,s*.38,0,7);x.fill()});x.fillStyle='#ffd23f';for(var i=0;i<big;i++){x.beginPath();x.arc(11+i*26,11,9,0,7);x.fill()}}
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;draw(1);new IntersectionObserver(function(e,o){if(!e[0].isIntersecting)return;o.disconnect();if(rm)return;var t0;requestAnimationFrame(function st(t){t0=t0||t;var k=Math.min(1,(t-t0)/1300);draw(k);if(k<1)requestAnimationFrame(st)})},{threshold:.15}).observe(cv);addEventListener('resize',function(){if(cv.clientWidth!==w0)draw(1)})}
'''
def jam():
    # the seven House bills that stopped in the elections committee, as cars at a red light (years from guides/early-voting-in-alabama.html)
    cars = ''.join(f'<g class="car" style="--n:{i}"><rect x="{34 if i%2==0 else 108}" y="{178+i//2*42}" width="62" height="32" rx="9" fill="#ffd23f"/><rect x="{(34 if i%2==0 else 108)+8}" y="{181+i//2*42}" width="46" height="5" rx="2.5" fill="#16121f" opacity=".35"/><text x="{(34 if i%2==0 else 108)+31}" y="{204+i//2*42}" text-anchor="middle" font-size="16" font-weight="700" fill="#16121f">{y}</text></g>'
                   for i, y in enumerate((2021, 2022, 2023, 2024, 2025, 2025, 2026)))
    stops = ''.join(f'<path d="M186 {y}h12" stroke="#6b5f83" stroke-width="2"/><text x="206" y="{y+5}" font-size="15" fill="#b9aecb">{t}</text>' for y, t in ((24, 'Governor signs'), (64, 'Senate votes'), (104, 'House votes')))
    return ('<div class="play"><h3>Seven bills, one red light</h3><p class="sub">Each car is a bill to let you vote early, with the year it was filed.</p>'
            '<svg class="jam" id="jam" viewBox="0 0 320 352" role="img" aria-label="Seven cars marked 2021, 2022, 2023, 2024, 2025, 2025 and 2026 stopped at a red light marked Committee. The road past it, to the House, the Senate and the governor, is empty.">'
            '<rect x="20" y="0" width="164" height="352" rx="12" fill="#0f0c16"/><path class="ln" d="M102 8V146M102 176V350" stroke="#6b5f83" stroke-width="3" stroke-dasharray="12 12"/>' + stops
            + '<rect x="24" y="162" width="156" height="5" rx="2" fill="#fbefd8"/><rect x="188" y="124" width="26" height="62" rx="9" fill="#0f0c16" stroke="#6b5f83" stroke-width="1.5"/><circle class="red" cx="201" cy="137" r="7.5" fill="#ff4d57"/><circle cx="201" cy="155" r="7.5" fill="#3a3148"/><circle cx="201" cy="173" r="7.5" fill="#3a3148"/>'
            '<text x="222" y="160" font-size="17" font-weight="700" fill="#fbefd8">Committee</text>' + cars
            + '<text x="200" y="272" font-size="64" font-weight="600" fill="#ffd23f" font-family="Fraunces,Georgia,serif" style="font-variant-numeric:lining-nums">0</text><text x="200" y="298" font-size="15" fill="#fbefd8">ever got a vote</text></svg>'
            '<button class="btn" type="button" id="jb">Watch it again</button></div>')
def letter():
    # the ask: the first lines of the letter on guides/want-early-voting-do-this.html, coming out of an envelope
    L = ''.join(f'<text class="w" style="--n:{i}" x="60" y="{y}" font-size="{z}" {a}>{t}</text>' for i, (y, z, a, t) in enumerate((
        (36, 13.5, '', 'Dear Representative Wadsworth,'), (64, 17, 'font-weight="700"', 'Will you put an early'), (86, 17, 'font-weight="700"', 'voting bill on the agenda'),
        (108, 17, 'font-weight="700"', 'this session?'))))
    return ('<div class="ask"><h3>You can ask for a green light</h3><p><a class="who" href="../people/tim-wadsworth.html">Rep. Tim Wadsworth</a> runs the new committee. Your letter is already written. Add your name and send it.</p>'
            '<svg id="ml" viewBox="0 0 320 262" role="img" aria-label="A letter coming out of an envelope. It says: Dear Representative Wadsworth, will you put an early voting bill on the agenda this session? There is a line at the bottom for your name.">'
            '<path d="M14 136L160 40L306 136V256H14Z" fill="#0b0910"/><svg width="320" height="255" viewBox="0 0 320 255"><g class="let"><rect x="40" y="8" width="240" height="225" rx="6" fill="#fffdf7"/><g fill="#16121f">' + L +
            '</g><path class="w" style="--n:5" d="M60 146H190" stroke="#16121f" stroke-width="1.5"/><text class="w" style="--n:5" x="62" y="140" font-size="16" font-style="italic" font-family="Fraunces,Georgia,serif" fill="#2554d8">Your name here</text></g></svg>'
            '<path d="M14 136L160 214L306 136V250a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8Z" fill="#2a2338"/><path d="M16 254L126 196M304 254L194 196" stroke="#4a4160" stroke-width="2"/></svg>'
            '<a href="../guides/want-early-voting-do-this.html#write">Open my letter</a></div>')
BILLS = jam() + letter()
EVQ = [q for q in json.loads(re.findall(r'<script type="application/ld\+json">(.*?)</script>', T, re.S)[1])['mainEntity'] if 'early voting' in q['name']][0]
EVQ = (EVQ['name'], EVQ['acceptedAnswer']['text'])
PEN = '<a href="https://escambiavotes.gov/early-voting-locations" target="_blank" rel="noopener">Escambia County, Florida, Supervisor of Elections</a>'
KY = '<a href="https://www.aeaweb.org/research/early-voting-turnout-partisan-composition-ohio" target="_blank" rel="noopener">Kaplan and Yuan\'s 2020 study of Ohio</a>'

def end(sh): return NUDGE + '<h2>What you can do</h2>\n' + re.sub(r'(<small id="shrm">).*?(</small>)', lambda m: m[1] + sh + m[2], ACT)

def make(slug, title, og, desc, ogd, img, about, body, faq, js, fine):
    u = f'https://marvynmylk.com/articles/{slug}.html'; s = T
    old = 'madison-county-closest-polling-places-2026'
    s = re.sub(r'<title>.*?</title>', lambda m: f'<title>{E(title)} | Marvyn Mylk</title>', s, count=1)
    for k, v in (('name="description"', desc), ('property="og:title"', og), ('property="og:description"', ogd)):
        s = re.sub(rf'(<meta {k} content=").*?(">)', lambda m: m[1] + E(v) + m[2], s, count=1)
    ld = [json.loads(x) for x in re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S)][0]
    ld.update(headline=og, description=desc, mainEntityOfPage=u, image=f'https://marvynmylk.com/images/{img}', datePublished='2026-12-25', dateModified='2026-12-25'); ld['about']['name'] = about
    q = {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": a, "acceptedAnswer": {"@type": "Answer", "text": b}} for a, b in faq]}
    a = s.index('<script type="application/ld+json">'); b = s.index('<style>')
    s = s[:a] + ''.join(f'<script type="application/ld+json">{json.dumps(o, ensure_ascii=False)}</script>\n' for o in (ld, q)) + s[b:]
    s = s.replace('share-closest-polls.jpg', img)
    s = re.sub(r'/\*art\*/.*?/\*/art\*/', lambda m: '/*art*/' + OLD + CSS + '/*/art*/', s, count=1, flags=re.S)
    a = s.index('<article>') + 9; b = s.index('<section class="join"')
    s = s[:a] + '\n' + body + '<h2>Questions people ask</h2>\n<div class="faq">' + ''.join(f'<details><summary>{E(x)}</summary><p>{E(y, quote=False)}</p></details>' for x, y in faq) + '</div>\n' + s[b:]
    s = re.sub(r'<div class="fineprint">.*?</div>', lambda m: f'<div class="fineprint"><p class="fine">{fine}</p></div>', s, count=1, flags=re.S)
    s = re.sub(r'<script>/\*art\*/.*?</script>', lambda m: '<script>/*art*/\n(function(){' + js + '})();\n</script>', s, count=1, flags=re.S)
    s = s.replace(f'value="{old}"', f'value="{slug}"').replace(f'articles/{old}.html"', f'articles/{slug}.html"', 0)
    s = re.sub(r'(<link rel="canonical" href=").*?(")', lambda m: m[1] + u + m[2], s, count=1); s = re.sub(r'(<meta property="og:url" content=").*?(")', lambda m: m[1] + u + m[2], s, count=1)
    open(R + f'articles/{slug}.html', 'w').write(s); print(f'articles/{slug}.html')

J = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':'))
# ---------- all of Alabama
A = [(c, p) for c, L in D.items() for p in L]; N = len(A)
n20 = sum(gap(p) <= 20 for _, p in A); n100 = sum(gap(p) <= 100 for _, p in A)
import random
from shapely.geometry import Point, Polygon
from shapely.ops import unary_union
BASE = json.load(open(R + 'tools/storymap_base.json'))
def shapes(d):
    o = []
    for part in d.replace('Z', 'z').split('z'):
        n = [float(x) for x in re.findall(r'-?\d+\.?\d*', part)]
        if len(n) >= 6: o.append(Polygon(list(zip(n[::2], n[1::2]))).buffer(0))
    return unary_union(o)
GEO = {c['n'].replace('St Clair', 'St. Clair').replace('De Kalb', 'DeKalb'): shapes(c['d']) for c in BASE['counties']}
assert set(GEO) >= set(D), set(D) - set(GEO)
CL = [(c, p) for c, p in A if gap(p) <= 100]; random.seed(7); pts = []; x0, y0, x1, y1 = unary_union(list(GEO.values())).bounds
for c, L in D.items():   # each dot lands inside its county, spread out; it is not the exact address
    g = GEO[c].buffer(-1.1 * (x1 - x0) / 100) or GEO[c]; mine = []
    for p in (q for q in L if gap(q) <= 100):
        best, bd = None, -1
        for _ in range(40):
            a, b_, c_, d_ = g.bounds
            while True:
                z = Point(random.uniform(a, c_), random.uniform(b_, d_))
                if g.contains(z): break
            m = min([z.distance(k) for k in mine] or [9e9])
            if m > bd: best, bd = z, m
        mine.append(best); pts.append((round(best.x, 1), round(best.y, 1), p[2] - p[1]))
col = lambda m: BL if m > 0 else RD if m < 0 else YE
rr = round((x1 - x0) / 100 * .95, 2)
def almap(fill, line, dot):
    return f'<svg viewBox="{x0-1:.0f} {y0-1:.0f} {x1-x0+2:.0f} {y1-y0+2:.0f}" role="img" aria-label="Map of Alabama with {len(pts)} dots, one for each polling place decided by 100 votes or fewer"><g fill="{fill}" stroke="{line}" stroke-width="{rr*.22:.2f}">' + ''.join(f'<path d="{c["d"]}"/>' for c in BASE['counties']) + '</g><g class="dts">' + ''.join(f'<circle cx="{x}" cy="{y}" r="{rr}" fill="{dot(m)}"/>' for x, y, m in pts) + '</g></svg>'

G = lambda c, n: next(p for p in D[c] if p[0].startswith(n))
top = sorted(((sum(gap(p) <= 20 for p in L), c) for c, L in D.items()), key=lambda x: (-x[0], x[1]))[:5]
assert (N, n20, n100, sum(gap(p) == 0 for _, p in A)) == (1933, 88, 501, 3)
make('alabama-closest-polling-places-2026', 'The closest polling places in Alabama (2026): three ties, and how to find yours', '1 in 4 Alabama polling places came down to 100 votes or fewer',
 '501 Alabama polling places came down to 100 votes or fewer in the 2026 governor\'s race, and three tied. Pick your county and see how close yours was.', 'Three of them tied. Find out how close yours was.', 'share-closest-alabama.jpg', 'Alabama',
f'''<h1>1 in 4 Alabama polling places came down to <span>100 votes or fewer.</span></h1>
<p class="lede">There were 501 of them in the governor's race, all over the state. Three of them were dead ties.</p>
<div class="big100"><b>501</b><p>Every dot is a polling place decided by 100 votes or fewer. They're in the right county, but not at the exact address.</p>{almap('#f6c21c', '#ffd23f', lambda m: '#16121f')}<a href="alabama-polling-places-100-votes-or-fewer-2026.html">See what a few people could change</a></div>
<h2>That's 1 in every 4</h2>
<p>One dot for each polling place in Alabama. The yellow ones were decided by 20 votes or fewer. The pink ones were decided by 21 to 100.</p>
<div class="play"><canvas id="cv" style="width:100%;display:block" role="img" aria-label="{N:,} dots: {n20} yellow, {n100-n20} pink, {N-n100:,} dark"></canvas>{key((YE,f'20 votes or fewer, {n20}'),('#e8a3c3',f'21 to 100 votes, {n100-n20}'),(DK,f'More than 100, {N-n100:,}'))}</div>
<h2>The three ties</h2>
<p>At Covin Baptist Church, 67 people voted for Doug Jones and 67 voted for Tommy Tuberville. Each dot below is one voter. Blue voted for Jones and red voted for Tuberville.</p>
<div class="four">{tie(G('Perry','OFS'),'Perry')}{tie(G('Fayette','Covin'),'Fayette')}{tie(G('Pickens','Spring Hill'),'Pickens')}</div>
<div class="answer"><b class="k">Short answer</b><p>In the 2026 governor's race, <b>501 of Alabama's 1,933 polling places</b> came down to 100 votes or fewer, and {n20} came down to 20 or fewer. Three tied: OFS Fire Station in Perry County, Covin Baptist Church in Fayette County and Spring Hill in Pickens County. Three more were decided by 1 vote.</p></div>
<h2>These came down to one person</h2>
<p>The bars look the same length because they almost are. The yellow person is the whole difference.</p>
<div class="four">{card(G('Baldwin','Fairhope First'),'Baldwin')}{card(G('Franklin','Russellville Electric'),'Franklin')}{card(G('Pike','Williams Presbyterian Church #1'),'Pike')}</div>
<h2>How close was yours?</h2>
{finder(D, 'All 67 counties. Pick yours, then your polling place.')}
<h2>Where it was closest</h2>
<p>These five counties had the most places decided by 20 votes or fewer. Each yellow dot is one of them.</p>
<div class="play"><ul class="cb">{''.join(f'<li><div class="a"><span>{c} County</span><span>{n}</span></div><div class="dt">{"<i></i>"*n}</div></li>' for n, c in top)}</ul></div>
<p>A lot of these are small places where everybody knows everybody. If 40 people vote at your polling place, your family might be the deciding vote.</p>
<p class="punch">One more person in the truck <b>would've broken a tie.</b></p>
<h2>Your neighbors had weeks</h2>
<p>In Alabama, you got 12 hours on one Tuesday to vote in person. Here's what people across the state line got for the same election.</p>
{days([('Alabama',99,99,'1 day'),('Tennessee',14,29,'Oct. 14 to 29'),('Georgia',13,30,'Oct. 13 to 30'),('Pensacola, Florida',19,31,'Oct. 19 to 31')])}
<p>Early voting doesn't tell anybody who to pick. It just means a late shift or a sick kid doesn't pick for you.</p>
{BILLS}
{end('Send it to the person you’d ride to vote with.')}
''', [('Did any Alabama polling places tie in the 2026 governor\'s race?', 'Yes, three. OFS Fire Station in Perry County tied 76 to 76, Covin Baptist Church in Fayette County tied 67 to 67, and Spring Hill in Pickens County tied 20 to 20.'),
 ('Which Alabama polling places were decided by one vote in 2026?', 'Fairhope First Baptist in Baldwin County, Russellville Electric in Franklin County and one of the two precincts at Williams Presbyterian Church in Pike County. Tommy Tuberville won all three by a single vote.'),
 ('How many Alabama polling places were decided by 100 votes or fewer?', '501 of 1,933, or about 1 in 4, counting votes cast at polling places on Election Day.'),
 ('What happens when a polling place ties?', 'Nothing special. Votes from every polling place are added together, so a tie at one place just adds the same number to both sides.'),
 ('How many polling places does Alabama have?', f'The state\'s 2026 general election files list {N:,}. A few buildings are listed more than once because they hold more than one precinct.'), EVQ],
f'var D={J(D)};' + FJS + JAM + DJS + f"dots('cv',[[{n20},'{YE}'],[{n100-n20},'#e8a3c3'],[{N-n100},'{DK}']],0);",
f'Votes are from the {SOS} for all 67 counties, November 3, 2026. They only include votes cast at polling places on Election Day. Counties report absentee and provisional ballots as one total, so those aren\'t in here. Some names were shortened in the state\'s files, so we spelled them out the best we could. Some counties don\'t list registered voters by polling place. Early voting dates are from <a href="https://sos.tn.gov/elections/calendar" target="_blank" rel="noopener">Tennessee</a>, <a href="https://www.wsbtv.com/news/local/georgia-election-2026-early-voting-begins-tuesday-general-election/BFEO2SJGUNG5HDMXDI6WLYOUMM/" target="_blank" rel="noopener">WSB-TV in Atlanta</a> and the {PEN}. Some places close on Sundays.')

# ---------- 100 votes or fewer, statewide (and the homepage band, tools/closest-band.html)
nT = sum(m < 0 for *_, m in pts); nJ = sum(m > 0 for *_, m in pts); tT = sum(-m for *_, m in pts if m < 0)
assert (len(pts), nT, nJ, tT) == (501, 344, 154, 18918)
BINS = [sum(a <= gap(p) <= a + 9 + (a == 0) for _, p in CL) for a in (0, 11, 21, 31, 41, 51, 61, 71, 81, 91)]; assert sum(BINS) == 501
# name of the seat, winner, party, votes, runner-up, party, votes. From the same files, all counties added up; the Senate seat is the recount.
RACES = [('Marengo County Commission, District 5', 'Patrick Champion', 'D', 825, 'Michael Thompson', 'R', 812),
 ('Conecuh County Revenue Commissioner', 'Zebbie Nix', 'D', 2408, 'Danny Reed', 'R', 2393),
 ('Perry County Commission, District 1', 'Donald Bennett', 'D', 593, 'Write-ins', '', 573),
 ('Tallapoosa County Commission, District 4', 'Kevin Thweatt', 'D', 1698, 'Rod Siggers', 'R', 1663),
 ('Choctaw County School Superintendent', 'Jeremy Adams', 'R', 2725, 'T. Nichelle Blakley Johnson', 'D', 2665),
 ('Alabama Senate, District 10', 'Jesse Battles', 'I', 20402, 'Andrew Jones', 'R', 20333),
 ('Limestone County Commission, District 3', 'Chris Townsend', 'D', 5409, 'Derrick Gatlin', 'R', 5336),
 ('Wilcox County School Board, District 1', 'Fran Gaston Cook', 'I', 373, 'Marvin Carter', 'D', 298),
 ('Pickens County Commission, District 2', 'Jill Noland', 'D', 782, 'Bobby Ingram', 'I', 687)]
PC = {'D': BL, 'R': RD, 'I': '#b48cf2', '': GR}
race = lambda r: f'<li><div class="a"><span>{E(r[0])}</span><em>{r[3]-r[6]}</em></div><div class="tk"><i style="width:{r[3]-r[6]}%;background:{PC[r[2]]}"></i></div><small>{E(r[1])} {r[3]:,}, {E(r[4])} {r[6]:,}</small></li>'
CSS += """
.alm{margin:20px 0 0}.alm svg{display:block;width:100%;max-height:76vh}
.hs{display:flex;align-items:flex-end;gap:5px;height:210px;margin:10px 0 0}.hs div{flex:1;display:flex;flex-direction:column;justify-content:flex-end;height:100%;text-align:center;font-weight:700;font-size:14px}.hs i{display:block;background:#ffd23f;border-radius:5px 5px 0 0;margin-top:4px}
.hx{display:flex;gap:5px;margin-top:6px;font-size:12px;color:var(--muted)}.hx span{flex:1;text-align:center}
.p100{display:grid;grid-template-columns:repeat(20,1fr);gap:7px 3px}.p100 svg{width:100%;fill:#ffd23f}
.rcs{list-style:none;margin:0;padding:0}.rcs li{padding:14px 0;border-top:1px solid var(--line)}.rcs li:first-child{border:0;padding-top:0}.rcs .a{display:flex;justify-content:space-between;gap:12px;font-weight:700;font-size:17px;line-height:1.3}.rcs .a em{font:600 26px/1 "Fraunces",Georgia,serif;font-variant-numeric:lining-nums;color:#ffd23f}
.rcs .tk{height:16px;border-radius:8px;background:rgba(251,239,216,.09);margin:8px 0 6px;overflow:hidden}.rcs .tk i{display:block;height:100%;border-radius:8px}.rcs small{font-size:15px;color:var(--muted)}
.fl .big6{min-height:0}.fl input{width:100%;height:40px;margin:4px 0 14px;accent-color:#ffd23f}.fl .d5{display:grid;grid-template-columns:repeat(24,1fr);gap:3px;margin-top:4px}.fl .d5 i{aspect-ratio:1;border-radius:50%;transition:background .25s}
.fl .bt{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 16px}.fl .bt button{padding:12px 8px;border-radius:12px;border:1px solid var(--line);background:transparent;color:var(--cream);font:700 16px/1.2 Karla,sans-serif;cursor:pointer}.fl .bt button[aria-pressed=true]{background:var(--cream);color:var(--ink)}
.fl label{display:block;font-weight:700;font-size:17px;line-height:1.35}
.gp .vr{display:grid;grid-template-columns:1fr;gap:6px;margin-bottom:18px}.gp .vr:last-child{margin:0}.gp .vr span{font-weight:700;font-size:16px;line-height:1.35}.gp .vr i{display:block;height:30px;border-radius:0 6px 6px 0}
"""
TT = '<a href="https://tuscaloosathread.com/perry-county-commissioner-race-decided/" target="_blank" rel="noopener">'
make('alabama-polling-places-100-votes-or-fewer-2026', '501 Alabama polling places came down to 100 votes or fewer in 2026', '501 Alabama polling places came down to 100 votes or fewer',
 "About 1 in 4 Alabama polling places came down to 100 votes or fewer in the 2026 governor's race. See the map, find yours, and see the nine real races that were just as close.", 'That\'s about 1 in 4. Find yours, and see the nine races that were just as close.', 'share-100-votes.jpg', 'Alabama',
f"""<h1>501 Alabama polling places came down to <span>100 votes or fewer.</span></h1>
<p class="lede">That's about 1 in every 4, in 64 of the state's 67 counties.</p>
<div class="play"><h3>All 501 of them</h3><p class="sub">Each dot is a polling place where the governor's race came down to 100 votes or fewer. Doug Jones won the blue ones, Tommy Tuberville won the red ones, and the yellow ones tied. Dots are in the right county, but not at the exact address.</p><div class="alm">{almap('#2a2338', '#4a4160', col)}</div>{key((RD, f'Tuberville, {nT}'), (BL, f'Jones, {nJ}'), (YE, 'Tied, 3'))}</div>
<div class="answer"><b class="k">Short answer</b><p>In the 2026 governor's race, <b>501 of Alabama's 1,933 polling places</b> were decided by 100 votes or fewer. Of those, 88 came down to 20 votes or fewer, and 3 were ties.</p></div>
<h2>Is yours one of them?</h2>
{finder(D, 'All 67 counties. Pick yours, then your polling place.')}
<h2>How close were the rest?</h2>
<p>The first bar is every place decided by 10 votes or fewer. There were 46 of those. The next bar is 11 to 20 votes, and so on up to 100.</p>
<div class="play"><h3>How many votes decided it</h3><div class="hs" role="img" aria-label="Polling places by margin, in groups of ten votes: {', '.join(map(str, BINS))}">{''.join(f'<div>{n}<i style="height:{n/max(BINS)*165:.0f}px"></i></div>' for n in BINS)}</div><div class="hx">{''.join(f'<span>{t}</span>' for t in ('0-10','20','30','40','50','60','70','80','90','100'))}</div></div>
<h2>What if a few people changed their minds?</h2>
<p>When one person switches sides, the gap shrinks by 2. So 51 people can flip a place that was decided by 100. Move the slider and watch how many change color.</p>
<div class="play fl"><div class="bt" role="group" aria-label="Who people switch to"><button type="button" data-s="1" aria-pressed="true">Switch to Jones</button><button type="button" data-s="-1" aria-pressed="false">Switch to Tuberville</button></div><label for="sw">At each polling place, <span id="sn">0 people switch</span></label><input id="sw" type="range" min="0" max="51" value="0"><p class="big6" id="so" aria-live="polite"></p><div class="d5" id="d5" role="img" aria-label="501 dots, one for each polling place"></div>{key((RD, 'Tuberville'), (BL, 'Jones'), (YE, 'Tied'))}</div>
<h2>Would that have changed who's governor?</h2>
<p>Not by itself. A polling place doesn't pick the governor. Every vote goes into one statewide pile, and Tuberville won that pile by 66,042.</p>
<div class="play gp"><div class="vr"><span>What Tuberville won the state by: 66,042</span><i style="width:100%;background:{RD}"></i></div><div class="vr"><span>What he won his 344 closest places by, all added up: 18,918</span><i style="width:{18918/660.42:.1f}%;background:{YE}"></i></div></div>
<p>So these 501 places aren't the whole answer. But they're where a few neighbors talking to each other shows up in the numbers. And some races only have a few places like this in them.</p>
<h2>These nine races really were that close</h2>
<p>These aren't pieces of a bigger race. Each one is somebody's actual job, decided by 100 votes or fewer in November. The longer the bar, the more votes decided it.</p>
<div class="play"><h3>Votes that decided the whole race</h3><p class="sub">If a bar went all the way across, that would be 100 votes. The color is the winner's party.</p><ol class="rcs">{''.join(map(race, RACES))}</ol>{key((BL, 'Democrat'), (RD, 'Republican'), ('#b48cf2', 'Independent'))}</div>
<p>One of those is a seat in the Alabama Senate. More than 40,000 people voted in it, and after a recount, 69 votes decided it. That person votes on your schools, your taxes and whether you ever get early voting.</p>
<h2>And one was a tie</h2>
<p>Look at Perry County again. That commission seat had a primary in May. After a recount, it was 398 to 398.</p>
<div class="play"><div class="tie"><div><b>398</b><span>for Donald Bennett</span><div>{f'<i style="background:{BL}"></i>'*398}</div></div><div><b>398</b><span>for Albert Turner Jr.</span><div>{f'<i style="background:#fbefd8"></i>'*398}</div></div></div></div>
<p>The county party chair got to break the tie, so {TT}one person's vote picked the winner</a>. If one more person had shown up in May, it wouldn't have come to that.</p>
<p class="punch">Somebody you know <b>was going to go after work.</b></p>
<h2>You had 12 hours</h2>
<p>If you wanted to vote in person, you had 12 hours on one Tuesday. People in every state that touches Alabama except Mississippi could vote early.</p>
{days([('Alabama',99,99,'1 day'),('Tennessee',14,29,'Oct. 14 to 29'),('Georgia',13,30,'Oct. 13 to 30'),('Pensacola, Florida',19,31,'Oct. 19 to 31')])}
{BILLS}
{end('Send it to the friend who says one vote doesn’t matter.')}
""", [("How many Alabama polling places were decided by 100 votes or fewer in 2026?", "501 of 1,933 in the governor's race, counting votes cast at polling places on Election Day. That's about 1 in 4."),
 ("Would flipping those polling places have changed the governor's race?", "Not by itself. The governor is picked by the statewide total, and Tommy Tuberville won that by 66,042 votes. His margins at the 344 closest places he won add up to 18,918."),
 ("Which 2026 Alabama races were decided by 100 votes or fewer?", "Nine in the November general election: Alabama Senate District 10, county commission seats in Limestone, Marengo, Perry, Pickens and Tallapoosa counties, Conecuh County revenue commissioner, Choctaw County school superintendent and a Wilcox County school board seat."),
 ("What was the closest race for the Alabama Legislature in 2026?", "Senate District 10. After a recount, Jesse Battles, an independent, beat Republican Andrew Jones by 69 votes, 20,402 to 20,333."), EVQ],
f'var D={J(D)};' + FJS + JAM + 'var M=' + J(sorted((m for *_, m in pts))) + """,dir=1,b5=$('d5');M.forEach(function(){b5.appendChild(document.createElement('i'))});
function flip(){var k=+$('sw').value,j=0,t=0,e=0,c=0;M.forEach(function(m,i){var z=m+2*k*dir;if(k&&((m<=0&&z>0&&dir>0)||(m>=0&&z<0&&dir<0)))c++;z>0?j++:z<0?t++:e++;b5.children[i].style.background=z>0?'#2d6eff':z<0?'#e24854':'#ffd23f'});
$('sn').textContent=k+(k===1?' person switches':' people switch');$('so').innerHTML=k?'<b>'+c+'</b> of the 501 flip to '+(dir>0?'Jones':'Tuberville')+'.':'This is how it really went: Tuberville '+t+', Jones '+j+', tied '+e+'.'}
$('sw').oninput=flip;document.querySelectorAll('.fl .bt button').forEach(function(b,i,a){b.onclick=function(){dir=+b.dataset.s;a.forEach(function(x){x.setAttribute('aria-pressed',x===b)});flip()}});flip();""",
f"Polling place votes are from the {SOS} for all 67 counties, November 3, 2026. They only include votes cast at polling places on Election Day, because counties report absentee and provisional ballots as one total. The nine races do include absentee and provisional ballots, added up from the same files, which were posted before results were certified, so county totals could be off by a few. The Senate District 10 numbers are from <a href=\"https://www.alreporter.com/2026/11/26/jesse-battles-senate-district-10-recount\" target=\"_blank\" rel=\"noopener\">the November 25 recount</a>. In the Perry County race, the second number is every write-in vote put together. The tie is from {TT}Tuscaloosa Thread</a>. The switching slider is simple math, not a forecast.")
BAND = f"""<section class="cl100" aria-labelledby="c100"><div class="wrap"><div class="m">{almap('#f6c21c', '#ffd23f', lambda m: '#16121f')}</div><div class="t"><h2 id="c100">501 Alabama polling places came down to 100 votes or fewer.</h2><p>Every dot is one of them, from November's race for governor. One might be yours.</p><a href="articles/alabama-polling-places-100-votes-or-fewer-2026.html">Find yours</a></div></div></section>"""
h = open(R + 'index.html').read(); BCSS = ".cl100{background:#ffd23f;color:#16121f;margin-top:44px;padding:44px 0}.cl100 .wrap{display:grid;gap:26px}.cl100 svg{display:block;width:100%;max-height:520px}.cl100 h2{font:600 clamp(36px,10vw,60px)/1.04 \"Fraunces\",Georgia,serif;letter-spacing:-.02em;margin:0 0 14px;text-wrap:balance}.cl100 p{font-size:19px;margin:0 0 22px;max-width:34ch}.cl100 a{display:inline-block;background:#16121f;color:#fbefd8;font-weight:700;font-size:19px;text-decoration:none;padding:15px 30px;border-radius:999px}@media(min-width:700px){.cl100 .wrap{grid-template-columns:1fr 1.1fr;align-items:center}}"
h = re.sub(r'/\*100\*/.*?/\*/100\*/|<!--100-->.*?<!--/100-->\n?', '', h, flags=re.S)
h = h.replace('</style>', f'/*100*/{BCSS}/*/100*/</style>', 1).replace('</header>', f'</header>\n<!--100-->{BAND}<!--/100-->', 1); open(R + 'index.html', 'w').write(h)

# ---------- Mobile County
M = D['Mobile']; b = M[0]; assert b[1:] == [1522, 1520, 0, 3068] and sum(who(p) == 'Jones' for p in M) == 39 and len(M) == 78
jw = sum(gap(p) for p in M if who(p) == 'Jones'); tw = sum(gap(p) for p in M if who(p) != 'Jones')
make('mobile-county-closest-polling-places-2026', 'The closest polling places in Mobile County, Alabama (2026): find yours', 'Baker High School came down to 2 votes',
 'Baker High School in Mobile was decided by 2 votes in the 2026 governor\'s race. See how close all 78 Mobile County polling places were, and find yours.', '3,068 people voted there for governor in 2026. See how close your Mobile County polling place was.', 'share-closest-mobile.jpg', 'Mobile County, Alabama',
f'''<h1>Baker High School came down to <span>two votes.</span></h1>
<p class="lede">On Election Day, 3,068 people voted at Baker High School in Mobile. For governor, 1,522 of them picked Tommy Tuberville and 1,520 picked Doug Jones.</p>
<h2>Everybody who voted at Baker</h2>
<p>Each dot is one person who voted there. The two big yellow dots are the difference.</p>
<div class="play"><canvas id="cv" style="width:100%;display:block" role="img" aria-label="3,068 dots, two of them yellow"></canvas>{key((YE,'The 2 votes'),(BL,'Jones'),(RD,'Tuberville'),(GR,'Someone else or blank'))}</div>
<div class="answer"><b class="k">Short answer</b><p>The closest polling place in Mobile County was <b>Baker High School</b>, where Tommy Tuberville beat Doug Jones by 2 votes, 1,522 to 1,520. Abba Shrine Temple came down to 11, and Covenant Academy came down to 30.</p></div>
<h2>The three closest</h2>
<p>The yellow people are how many votes decided each one.</p>
<div class="four">{''.join(card(p) for p in M[:3])}</div>
<h2>Mobile County split right down the middle</h2>
<p>There are 78 polling places. Jones won 39 and Tuberville won 39.</p>
<div class="play"><h3>One bar for each polling place</h3><p class="sub">Blue bars go up for Jones. Red bars go down for Tuberville. Longer bars mean a bigger win. The yellow one in the middle is Baker.</p><div class="swl"><span style="color:#a9c2ff">Jones, 39</span></div>{sweep(M, 'Baker High School')}<div class="swl" style="justify-content:flex-end;margin-top:8px"><span style="color:#ff9aa2">Tuberville, 39</span></div></div>
<p>So how did Jones win the county? His wins were bigger. Add up his 39 and he came out {jw:,} votes ahead. Add up Tuberville's 39 and he came out {tw:,} ahead.</p>
<div class="play"><h3>How far ahead each one got</h3><div class="cl" style="padding:14px 0 0;border:0;background:none"><div class="vr"><span>Jones</span><i style="width:100%;background:{BL}"></i><b>{jw:,}</b></div><div class="vr"><span>Tuberville</span><i style="width:{tw/jw*100:.1f}%;background:{RD}"></i><b>{tw:,}</b></div></div></div>
<h2>How close was yours?</h2>
{finder(M, 'All 78 in Mobile County.')}
<h2>The 10 closest</h2>
{rows(M, 10)}
<p class="punch">Two votes is a couple who <b>almost didn't stop on the way home.</b></p>
<h2>An hour away, people had 13 more days</h2>
<p>Pensacola voted in the same election on the same day. But if you lived there, you could also vote early, any day from October 19 to October 31.</p>
{days([('Mobile',99,99,'1 day'),('Pensacola',19,31,'14 days')])}
<p>In Mobile, you had 12 hours on one Tuesday. If you were on a shift, or your car wouldn't start, that was it.</p>
{BILLS}
<p>Want the whole county? <a href="../mobile-county/mobile-county-2026.html">Here are the full Mobile County results</a>.</p>
{end('Send it to somebody who votes at Baker.')}
''', [('What was the closest polling place in Mobile County in 2026?', 'Baker High School. Tommy Tuberville beat Doug Jones there by 2 votes in the governor\'s race, 1,522 to 1,520.'),
 ('How many Mobile County polling places did Doug Jones win?', '39 of 78, counting votes cast at the polling places on Election Day. Tommy Tuberville won the other 39.'),
 ('Who won Mobile County in the 2026 governor\'s race?', 'Doug Jones, 69,994 votes to 57,879 for Tommy Tuberville, including absentee ballots.'), EVQ,
 ('Are absentee votes counted by polling place?', 'No. Mobile County reports absentee and provisional ballots as countywide totals, so polling place margins only include votes cast there on Election Day.')],
f'var D={J(M)};' + FJS + JAM + DJS + f"dots('cv',[[1520,'{BL}'],[1520,'{RD}'],[{3068-3042},'{GR}']],2);",
f'Polling place votes are from the {SOS} for Mobile County, November 3, 2026. They only include votes cast at polling places on Election Day. The state\'s file doesn\'t list registered voters by polling place for Mobile County. Pensacola\'s early voting dates are from the {PEN}.')

# ---------- Baldwin County
B = D['Baldwin']; b = B[0]; assert b[1:] == [985, 984, 4136, 1988] and [p[0] for p in B if who(p) == 'Jones'] == ['Tensaw VFD', 'Douglasville Boykin'] and len(B) == 63
F = [p for p in B if p[0].startswith('Fairhope')]
def pair(p):
    t = 1969; return f'<div class="cl"><h3>{E(p[0])}</h3><div class="vr"><span>Jones</span><i style="width:{p[2]/t*100:.1f}%;background:{BL}"></i><b>{p[2]:,}</b></div><div class="vr"><span>Tuberville</span><i style="width:{p[1]/t*100:.1f}%;background:{RD}"></i><b>{p[1]:,}</b></div><p style="margin-bottom:0">Tuberville won by <b>{gap(p):,}</b>.</p></div>'
make('baldwin-county-closest-polling-places-2026', 'The closest polling places in Baldwin County, Alabama (2026): find yours', 'Fairhope First Baptist came down to 1 vote',
 'Fairhope First Baptist was decided by 1 vote in the 2026 governor\'s race. See how close all 63 Baldwin County polling places were, and find yours.', '985 to 984. See how close your Baldwin County polling place was.', 'share-closest-baldwin.jpg', 'Baldwin County, Alabama',
f'''<h1>Fairhope First Baptist came down to <span>one vote.</span></h1>
<p class="lede">For governor, 985 people there voted for Tommy Tuberville and 984 voted for Doug Jones. If you live in Fairhope, you probably know somebody who could've changed that.</p>
<h2>Say you'd shown up</h2>
<p>It's five minutes to 7. You make it to the door. Tap one.</p>
<div class="play one"><div class="vr"><span>Jones</span><i id="bj" style="width:99.7%;background:{BL}"></i><b id="nj">984</b></div><div class="vr"><span>Tuberville</span><i id="bt" style="width:99.8%;background:{RD}"></i><b id="nt">985</b></div><p class="w" id="w" aria-live="polite">Tuberville wins by 1.</p><div class="bt"><button type="button" data-v="j" style="background:#1f55e0">I vote for Jones</button><button type="button" data-v="t" style="background:#c9283c">I vote for Tuberville</button><button type="button" data-v="0" class="cl0">I stay home</button></div></div>
<div class="answer"><b class="k">Short answer</b><p>The closest polling place in Baldwin County was <b>Fairhope First Baptist</b>, where Tommy Tuberville beat Doug Jones by 1 vote, 985 to 984. The next closest was Tensaw VFD, where Jones won by 36.</p></div>
<h2>Look who was missing</h2>
<p>Each dot is one person who's registered to vote at Fairhope First Baptist. The dark dots, 2,148 of them, didn't vote there on Election Day. The big yellow dot is the one vote that decided it.</p>
<div class="play"><canvas id="cv" style="width:100%;display:block" role="img" aria-label="4,136 dots, one of them yellow"></canvas>{key((YE,'The 1 vote'),(BL,'Jones'),(RD,'Tuberville'),(GR,'Someone else or blank'),(DK,'Didn’t vote there'))}</div>
<p>Some of those people voted absentee, which the county counts in one big pile instead of by polling place.</p>
<h2>Same town, three very different places</h2>
<p>Fairhope has three polling places. Tuberville won all of them, but look at the difference.</p>
<div class="four">{''.join(map(pair, F))}</div>
<h2>Baldwin County wasn't close. This church was.</h2>
<p>Tuberville won 61 of the county's 63 polling places. Jones won two: Douglasville Boykin and Tensaw. One more vote and he would've tied a third.</p>
<div class="play"><h3>One bar for each polling place</h3><p class="sub">Blue bars go up for Jones. Red bars go down for Tuberville. Longer bars mean a bigger win. The yellow one is Fairhope First Baptist.</p><div class="swl"><span style="color:#a9c2ff">Jones, 2</span></div>{sweep(B, 'Fairhope First Baptist')}<div class="swl" style="justify-content:flex-end;margin-top:8px"><span style="color:#ff9aa2">Tuberville, 61</span></div></div>
<h2>How close was yours?</h2>
{finder(B, 'All 63 in Baldwin County.')}
<h2>The 10 closest</h2>
{rows(B, 10)}
<p class="punch">One vote is whoever <b>said “it won't matter.”</b></p>
<h2>Across the state line, they had 13 more days</h2>
<p>In Pensacola, people could vote early any day from October 19 to October 31, and then again on Election Day. In Fairhope, you had 12 hours on one Tuesday.</p>
{days([('Fairhope',99,99,'1 day'),('Pensacola',19,31,'14 days')])}
<h2>What one more day could do</h2>
<p>A study of Ohio found that each extra day of early voting brought out about 2 more voters for every 1,000. Fairhope First Baptist has 4,136 registered voters. If it worked the same way there, that's about 8 more people.</p>
<div class="play"><h3>Votes that decided it: 1</h3><div class="pp" role="img" aria-label="1 person" style="margin:12px 0 24px">{P % ''}</div><h3>Voters one extra day might add: 8</h3><div class="pp wh" role="img" aria-label="8 people" style="margin-top:12px">{(P % '')*8}</div></div>
<p>Nobody knows who those 8 would've picked. But they'd have had a say.</p>
{BILLS}
<p>Want the whole county? <a href="../baldwin-county/baldwin-county-2026.html">Here are the full Baldwin County results</a>.</p>
{end('Send it to somebody in Fairhope.')}
''', [('What was the closest polling place in Baldwin County in 2026?', 'Fairhope First Baptist. Tommy Tuberville beat Doug Jones there by 1 vote in the governor\'s race, 985 to 984.'),
 ('Which Baldwin County polling places did Doug Jones win?', 'Two of 63: Douglasville Boykin, by 271 votes, and Tensaw VFD, by 36, counting votes cast at the polling places on Election Day.'),
 ('Who won Baldwin County in the 2026 governor\'s race?', 'Tommy Tuberville, 59,534 votes to 26,199 for Doug Jones, including absentee ballots.'), EVQ,
 ('Are absentee votes counted by polling place?', 'No. Baldwin County reports absentee and provisional ballots as countywide totals, so polling place margins only include votes cast there on Election Day.')],
f'var D={J(B)};' + FJS + JAM + DJS + f"dots('cv',[[984,'{BL}'],[984,'{RD}'],[{1988-1969},'{GR}'],[2148,'{DK}']],1);" + '''document.querySelectorAll('.one button').forEach(function(b){b.onclick=function(){var v=b.dataset.v,j=984+(v==='j'),t=985+(v==='t');$('nj').textContent=j;$('nt').textContent=t;$('bj').style.width=j/987*100+'%';$('bt').style.width=t/987*100+'%';$('w').textContent=v==='j'?'Now it\\u2019s a tie. You did that.':v==='t'?'Tuberville wins by 2. You doubled it.':'Tuberville wins by 1. Same as it happened.'}});''',
f'Polling place votes, registered voters and ballots cast are from the {SOS} for Baldwin County, November 3, 2026. "Didn\'t vote there" is registered voters minus ballots cast at that polling place. Pensacola\'s early voting dates are from the {PEN}. The early voting estimate applies the average from {KY} to Fairhope First Baptist\'s registered voters; it\'s a rough illustration, not a forecast.')
