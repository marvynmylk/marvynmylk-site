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
CSS = '''
.tie{display:grid;grid-template-columns:1fr 1fr;gap:16px}.tie b{display:block;font:600 40px/1 "Fraunces",Georgia,serif;font-variant-numeric:lining-nums;margin-bottom:4px}.tie span{display:block;font-size:15px;margin-bottom:12px}.tie div div{display:grid;grid-template-columns:repeat(10,1fr);gap:4px}.tie i{aspect-ratio:1;border-radius:50%}
.sw{display:flex;gap:1px;height:224px;margin:14px 0 0;position:relative}.sw::after{content:"";position:absolute;left:0;right:0;top:var(--m);height:1px;background:rgba(251,239,216,.4)}
.sw span{flex:1}.sw span i{display:block;min-height:2px}.sw .me i{background:#ffd23f!important;min-height:14px;box-shadow:0 0 0 1px #ffd23f}
.swl{display:flex;justify-content:space-between;gap:12px;font-weight:700;font-size:15px}
.nb{margin:0}.nb li{list-style:none;padding:12px 0;border-top:1px solid var(--line)}.nb{padding:0}.nb li:first-child{border:0}.nb .a{display:flex;justify-content:space-between;gap:10px;font-weight:700;font-size:16px;margin-bottom:8px}.nb .a em{font-style:normal;color:#ffd23f}.nb .r{display:grid;grid-template-columns:repeat(22,1fr);gap:3px}.nb .r i{aspect-ratio:1;border-radius:50%;background:#514867}.nb .r i.y{background:#ffd23f}
.cb li{list-style:none;margin:0 0 14px}.cb{margin:0;padding:0}.cb .a{display:flex;justify-content:space-between;font-weight:700;font-size:16px;margin-bottom:6px}.cb .dt{display:flex;gap:6px}.cb .dt i{width:24px;height:24px;border-radius:50%;background:#ffd23f}
.one .vr{display:grid;grid-template-columns:86px 1fr 52px;align-items:center;gap:8px;margin:0 0 8px;font-size:15px}.one .vr i{display:block;height:30px;border-radius:0 6px 6px 0;transition:width .4s}.one .vr b{text-align:right;font-variant-numeric:tabular-nums}
.one .w{font:600 27px/1.2 "Fraunces",Georgia,serif;margin:18px 0;min-height:66px}.one .bt{display:grid;gap:10px}.one .bt button{padding:14px;border-radius:14px;border:0;font:700 17px/1.25 Karla,sans-serif;color:#fff;cursor:pointer}.one .bt .cl0{background:transparent;color:var(--cream);border:1px solid var(--line)}
.play select+select{margin-top:10px}.res .n.tie0{font-size:62px}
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
# dots(id, [[how many, color], ...], how many big yellow ones on top): fills in when it scrolls into view
DJS = '''function dots(id,G,big){var cv=$(id),x=cv.getContext('2d'),n=G.reduce(function(a,g){return a+g[0]},0),C=[],w0=0;G.forEach(function(g){for(var i=0;i<g[0];i++)C.push(g[1])});
function draw(k){var W=cv.clientWidth,q=Math.min(3,devicePixelRatio||1),c=Math.floor(W/Math.sqrt(W*W*1.15/n)),s=W/c,B=big?30:0,H=Math.ceil(n/c)*s+B;if(w0!==W){w0=W;cv.width=Math.round(W*q);cv.height=Math.round(H*q);cv.style.height=H+'px'}
x.setTransform(q,0,0,q,0,0);x.clearRect(0,0,W,H);C.forEach(function(col,z){x.fillStyle=z>k*n?'#241e31':col;x.beginPath();x.arc((z%c+.5)*s,B+(Math.floor(z/c)+.5)*s,s*.38,0,7);x.fill()});x.fillStyle='#ffd23f';for(var i=0;i<big;i++){x.beginPath();x.arc(11+i*26,11,9,0,7);x.fill()}}
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;draw(1);new IntersectionObserver(function(e,o){if(!e[0].isIntersecting)return;o.disconnect();if(rm)return;var t0;requestAnimationFrame(function st(t){t0=t0||t;var k=Math.min(1,(t-t0)/1300);draw(k);if(k<1)requestAnimationFrame(st)})},{threshold:.15}).observe(cv);addEventListener('resize',function(){if(cv.clientWidth!==w0)draw(1)})}
'''
BILLS = '''<p>Alabama lawmakers have filed at least seven early voting bills since 2021. A committee sat on every one and never took a vote. There's a new committee now, and <a href="../guides/want-early-voting-do-this.html">you can email the person who runs it</a>. It takes a couple of minutes and it's already written.</p>'''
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
G = lambda c, n: next(p for p in D[c] if p[0].startswith(n))
top = sorted(((sum(gap(p) <= 20 for p in L), c) for c, L in D.items()), key=lambda x: (-x[0], x[1]))[:5]
assert (N, n20, n100, sum(gap(p) == 0 for _, p in A)) == (1933, 88, 501, 3)
make('alabama-closest-polling-places-2026', 'The closest polling places in Alabama (2026): three ties, and how to find yours', 'Three Alabama polling places ended in a tie for governor',
 'Three Alabama polling places tied in the 2026 governor\'s race and 88 were decided by 20 votes or fewer. Pick your county and see how close yours was.', 'And 88 came down to 20 votes or fewer. Find out how close yours was.', 'share-closest-alabama.jpg', 'Alabama',
f'''<h1>Three Alabama polling places <span>ended in a tie.</span></h1>
<p class="lede">At Covin Baptist Church in Fayette County, 67 people voted for Doug Jones and 67 people voted for Tommy Tuberville. It happened in two more places too.</p>
<h2>The three ties</h2>
<p>One dot for each voter. Blue voted for Jones and red voted for Tuberville.</p>
<div class="four">{tie(G('Perry','OFS'),'Perry')}{tie(G('Fayette','Covin'),'Fayette')}{tie(G('Pickens','Spring Hill'),'Pickens')}</div>
<div class="answer"><b class="k">Short answer</b><p>In the 2026 governor's race, <b>three Alabama polling places tied</b>: OFS Fire Station in Perry County, Covin Baptist Church in Fayette County and Spring Hill in Pickens County. Three more were decided by 1 vote, and {n20} came down to 20 votes or fewer.</p></div>
<h2>These came down to one person</h2>
<p>The bars look the same length because they almost are. The yellow person is the whole difference.</p>
<div class="four">{card(G('Baldwin','Fairhope First'),'Baldwin')}{card(G('Franklin','Russellville Electric'),'Franklin')}{card(G('Pike','Williams Presbyterian Church #1'),'Pike')}</div>
<h2>How close was yours?</h2>
{finder(D, 'All 67 counties. Pick yours, then your polling place.')}
<h2>Every polling place in Alabama</h2>
<p>One dot for each. The yellow ones were decided by 20 votes or fewer. The pink ones were decided by 21 to 100. Together that's about 1 in every 4.</p>
<div class="play"><canvas id="cv" style="width:100%;display:block" role="img" aria-label="{N:,} dots: {n20} yellow, {n100-n20} pink, {N-n100:,} dark"></canvas>{key((YE,f'20 votes or fewer, {n20}'),('#e8a3c3',f'21 to 100 votes, {n100-n20}'),(DK,f'More than 100, {N-n100:,}'))}</div>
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
 ('What happens when a polling place ties?', 'Nothing special. Votes from every polling place are added together, so a tie at one place just adds the same number to both sides.'),
 ('How many polling places does Alabama have?', f'The state\'s 2026 general election files list {N:,}. A few buildings are listed more than once because they hold more than one precinct.'), EVQ],
f'var D={J(D)};' + FJS + DJS + f"dots('cv',[[{n20},'{YE}'],[{n100-n20},'#e8a3c3'],[{N-n100},'{DK}']],0);",
f'Votes are from the {SOS} for all 67 counties, November 3, 2026. They only include votes cast at polling places on Election Day. Counties report absentee and provisional ballots as one total, so those aren\'t in here. Some names were shortened in the state\'s files, so we spelled them out the best we could. Some counties don\'t list registered voters by polling place. Early voting dates are from <a href="https://sos.tn.gov/elections/calendar" target="_blank" rel="noopener">Tennessee</a>, <a href="https://www.wsbtv.com/news/local/georgia-election-2026-early-voting-begins-tuesday-general-election/BFEO2SJGUNG5HDMXDI6WLYOUMM/" target="_blank" rel="noopener">WSB-TV in Atlanta</a> and the {PEN}. Some places close on Sundays.')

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
f'var D={J(M)};' + FJS + DJS + f"dots('cv',[[1520,'{BL}'],[1520,'{RD}'],[{3068-3042},'{GR}']],2);",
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
f'var D={J(B)};' + FJS + DJS + f"dots('cv',[[984,'{BL}'],[984,'{RD}'],[{1988-1969},'{GR}'],[2148,'{DK}']],1);" + '''document.querySelectorAll('.one button').forEach(function(b){b.onclick=function(){var v=b.dataset.v,j=984+(v==='j'),t=985+(v==='t');$('nj').textContent=j;$('nt').textContent=t;$('bj').style.width=j/987*100+'%';$('bt').style.width=t/987*100+'%';$('w').textContent=v==='j'?'Now it\\u2019s a tie. You did that.':v==='t'?'Tuberville wins by 2. You doubled it.':'Tuberville wins by 1. Same as it happened.'}});''',
f'Polling place votes, registered voters and ballots cast are from the {SOS} for Baldwin County, November 3, 2026. "Didn\'t vote there" is registered voters minus ballots cast at that polling place. Pensacola\'s early voting dates are from the {PEN}. The early voting estimate applies the average from {KY} to Fairhope First Baptist\'s registered voters; it\'s a rough illustration, not a forecast.')
