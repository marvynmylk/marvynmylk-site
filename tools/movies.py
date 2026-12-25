"""The movie pages: scary movies of early 2027, books to read before the movie, and The Exorcist: Martyrs.
Release dates move. To change one, edit it here (FILMS or BOOKS), change CHECKED, then run:
  python3 tools/movies.py && python3 tools/rebuild.py
The pages count down by themselves and mark a movie "Out now" once its day comes. Pictures for link previews:
  node tools/movie_images.js
None of these pages use posters, stills or logos: all art is drawn here. Nothing on them is a review of a movie."""
import os, json, html, datetime as D
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CHECKED = D.date(2026, 12, 25)
BOOK = D.date(2027, 3, 9)
e = html.escape
day = lambda d: d.strftime('%B ') + str(d.day)
KINDS = [  # key, name, color, what it means
    ('ghost', 'Ghosts and demons', '#a97be0'), ('killer', 'Someone with a knife', '#e0405f'), ('screen', 'Do not press play', '#2f9fd0'),
    ('off', 'Something is off', '#c9812f'), ('giant', 'Giant monsters', '#3fa870')]
# date, title, kind, who, what it's about, small print
FILMS = [
    ('2027-01-01', 'Pendulum', 'off', 'Joseph Gordon-Levitt and Phoebe Dynevor', "A couple goes to a retreat in the New Mexico desert to heal. He starts to think his wife is being pulled into a cult. Or he's losing it.", ''),
    ('2027-01-15', 'River', 'killer', 'Jane Levy and Jessica Rothe', "Three siblings who don't really talk take their dad's ashes down a remote river. The boat breaks. There's no signal. Somebody's watching from the bank.", 'Rated R'),
    ('2027-01-22', 'The Third Parent', 'off', 'Crispin Glover and Rob Lowe', "Something that's almost a person moves in with a family and starts making the rules. It comes from a creepypasta, one of those scary stories people pass around online.", 'Rated R'),
    ('2027-01-29', 'Slayground', 'killer', 'Cory Michael Smith and Imogen Poots', "A man who scares people for a living wakes up inside his haunted house with his coworkers dead around him. He can't remember a thing, and the whole state is looking for him.", 'Rated R'),
    ('2027-02-05', 'Remain', 'ghost', 'Jake Gyllenhaal and Phoebe Dynevor', "A grieving architect goes to Cape Cod to design a house and meets a woman named Wren. M. Night Shyamalan came up with the story alongside Nicholas Sparks, so it's a ghost story and a love story.", 'There\'s a <a href="books-to-read-before-the-movie-2027.html">book to read first</a>'),
    ('2027-02-12', 'In a Violent Nature: Part 2', 'killer', 'Ry Barrett as Johnny', 'Johnny gets to a summer camp on the last night of the season. The first movie mostly followed the killer through the woods instead of the people running from him.', 'Second in the series'),
    ('2027-03-12', 'The Exorcist: Martyrs', 'ghost', 'Scarlett Johansson and Chiwetel Ejiofor', "A New York detective stopped a killer 13 years ago. Now somebody new has written her name on a church wall in blood.", 'Rated R. <a href="the-exorcist-martyrs-what-to-know.html">What to know before you go</a>'),
    ('2027-03-19', 'Wolf Cre3k', 'killer', 'John Jarratt as Mick Taylor', "Yes, that's how they spell it. An American family on vacation in Australia runs into Mick Taylor, and the kids have to get out on their own.", 'Third in the series'),
    ('2027-03-26', 'Godzilla x Kong: Supernova', 'giant', 'Dan Stevens and Kaitlyn Dever', 'Crystal meteors hit Earth, something from space gets into Kong, and Godzilla is nowhere to be found. Bring the friend who hates horror.', 'More monster movie than horror movie'),
    ('2027-04-02', 'Play House', 'screen', 'Will Harrison and James Urbaniak', "A man fixing up a run-down house finds tapes of a kids' puppet show nobody remembers. Then the show starts getting into the house.", ''),
    ('2027-04-16', 'Monitor', 'screen', "Brittany O'Grady", 'A disturbing video goes up online. Something in it moves from screen to screen and comes after whoever watched.', 'Rated R'),
    ('2027-05-07', 'Anything But Ghosts', 'ghost', 'Aaron Paul and Bryce Dallas Howard', "Two fake ghost hunters finally get a real one. It's from Curry Barker, who made Obsession.", ''),
    ('2027-05-21', 'The Revenge of La Llorona', 'ghost', 'Raymond Cruz and Jay Hernandez', "The weeping woman is back for another family, and the only one who can help is the grandfather they stopped talking to.", 'Just moved here from February 26'),
]
# date, title, author, year, pages, spine color, badge, about the book, about the movie
BOOKS = [
    ('2027-01-15', 'Children of Blood and Bone', 'Tomi Adeyemi', 2018, 544, '#b8542a', '', 'Magic used to run through the land of Orïsha until the king had it wiped out. Zélie gets one chance to bring it back, with a runaway princess at her side.', 'Thuso Mbedu plays Zélie. Viola Davis, Idris Elba and Cynthia Erivo are in it too.', 'Rated PG-13. Book one of three.'),
    ('2027-02-05', 'Remain', 'Nicholas Sparks with M. Night Shyamalan', 2025, 352, '#3f6f8f', '', "An architect who doesn't believe in much checks in to a bed-and-breakfast on Cape Cod and meets Wren. She's hiding something, and so is the town.", 'Jake Gyllenhaal and Phoebe Dynevor. The two men came up with the story together, then Sparks wrote the book and Shyamalan wrote the movie.', 'Stands alone.'),
    ('2027-02-12', "The Magician's Nephew", 'C. S. Lewis', 1955, 208, '#4d7a4a', '', 'Two kids in London get tricked into trying on magic rings. They end up watching Narnia get made. This one happens before the wardrobe.', "Greta Gerwig directs. Emma Mackey plays the witch, Daniel Craig plays the uncle, and Meryl Streep plays Aslan. It's in theaters first, then on Netflix April 2.", 'The shortest book here, and good to read out loud.'),
    ('2027-03-19', 'The Nightingale', 'Kristin Hannah', 2015, 440, '#8a3b4a', 'I read it: ★★★★★', 'Two sisters in France during World War II. One stays home with a German officer living in her house. The other joins the Resistance. When I finished it I called it "a long and heartbreaking journey of peace and love."', "Real-life sisters Dakota and Elle Fanning play Vianne and Isabelle.", 'Stands alone. Have tissues.'),
    ('2027-04-30', 'One Second After', 'William R. Forstchen', 2009, 352, '#6a6a3a', '', 'One attack shuts off everything with a circuit in it, all over the country. A dad in a small North Carolina mountain town has to help keep his neighbors alive.', 'Josh Holloway from Lost plays the dad.', 'First in a series.'),
    ('2027-05-07', 'Beach Read', 'Emily Henry', 2020, 384, '#d08a1f', '', "A romance writer who's stopped believing in love is stuck next door to a serious novelist she knew in college. They dare each other to swap genres for the summer.", 'Phoebe Dynevor and Patrick Schwarzenegger.', 'Stands alone. The happy one.'),
]
CSS = '''
:root{--ink:#16121f;--ink-2:#1f1a2b;--line:rgba(251,239,216,.14);--cream:#fbefd8;--muted:#bdb4c7;--grad:linear-gradient(90deg,#c9a7e8,#e8a3c3 55%,#f3b37a)}
*{box-sizing:border-box}html{background:var(--ink)}
body{margin:0;background:var(--ink);color:var(--cream);font:400 18px/1.6 Karla,"Helvetica Neue",Arial,sans-serif;padding:0 max(20px,env(safe-area-inset-left,0px)) 64px;overflow-x:hidden}
main{max-width:640px;margin:0 auto;display:flow-root}a{color:#e8a3c3}p{margin:0 0 14px}
h1{margin:56px 0 14px;font:800 clamp(50px,13.5vw,82px)/.92 "Barlow Condensed",Impact,sans-serif;text-transform:uppercase}
h2{font:600 clamp(26px,7vw,32px)/1.15 Fraunces,Georgia,serif;margin:44px 0 12px}
.lede{font-size:20px;color:#e9e0d0}
.art{display:block;width:calc(100% + 40px);margin:0 -20px 22px;height:auto}
.fineprint{margin-top:40px}.fine{font-size:13px;line-height:1.5;color:var(--muted)}
button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #f3b37a;outline-offset:2px}
.btn{display:inline-block;min-height:48px;padding:13px 20px;border:0;border-radius:14px;background:var(--cream);color:#16121f;font:700 17px/1.3 Karla,sans-serif;cursor:pointer;text-decoration:none}
.btn.o{background:none;color:var(--cream);box-shadow:inset 0 0 0 2px rgba(251,239,216,.35)}
.panel{margin:20px 0;padding:18px;border-radius:20px;background:var(--ink-2);border:1px solid var(--line)}
.mine{display:flex;gap:16px;align-items:center;margin:14px 0;padding:16px;border-radius:20px;border:1px solid #d41f55;background:radial-gradient(120% 90% at 0 0,rgba(212,31,85,.24),#1f1a2b 65%)}
.mine img{flex:none;width:92px;height:auto;border-radius:6px;box-shadow:0 10px 22px -8px #000}
.mine h3{margin:0 0 4px;font:600 22px/1.2 Fraunces,Georgia,serif}.mine p{font-size:16.5px;line-height:1.5;margin:0 0 10px}.mine p:last-child{margin:0}.mine a{font-weight:700}
.pick ul{margin:0;padding-left:18px}.pick li{margin:0 0 10px;font-size:17px;line-height:1.5}.pick b{color:#e8a3c3}
@media (min-width:680px){.art{width:100%;margin:0 0 22px;border-radius:22px}}
@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
'''
COUNT = '''function left(iso){var p=iso.split('-'),n=new Date();return Math.round((Date.UTC(p[0],p[1]-1,p[2])-Date.UTC(n.getFullYear(),n.getMonth(),n.getDate()))/864e5)}
function when(n){return n<0?'Out now':n===0?'Out today':n===1?'Tomorrow':'In '+n+' days'}
document.querySelectorAll('[data-d]').forEach(function(x){x.textContent=when(left(x.dataset.d))});'''

def faq(qs):
    return '<h2>Questions people ask</h2><div class="faq">' + ''.join(f'<details><summary>{e(q)}</summary><p>{e(a)}</p></details>' for q, a in qs) + '</div>'

def page(f, title, desc, og, ogd, share, css, body, js, qs, items, fine):
    ld = [{'@context': 'https://schema.org', '@type': 'FAQPage', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': a}} for q, a in qs]}]
    if items: ld.insert(0, {'@context': 'https://schema.org', '@type': 'ItemList', 'name': og, 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'item': x} for i, x in enumerate(items)]})
    ld = ''.join('<script type="application/ld+json">' + json.dumps(x, ensure_ascii=False) + '</script>\n' for x in ld)
    open(os.path.join(R, 'articles', f), 'w').write(f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(title)} | Marvyn Mylk</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="https://marvynmylk.com/articles/{f}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="mm:ending" content="book">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Marvyn Mylk">
<meta property="og:url" content="https://marvynmylk.com/articles/{f}">
<meta property="og:title" content="{e(og)}">
<meta property="og:description" content="{e(ogd)}">
<meta property="og:image" content="https://marvynmylk.com/images/{share}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../images/profile.webp" type="image/webp">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Fraunces:opsz,wght@9..144,600&family=Karla:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
{ld}<style>{CSS}{css}</style>
</head>
<body>
<main>
<article>
{body}
{faq(qs)}
<div class="fineprint"><p class="fine">{fine}</p></div>
</article>
</main>
<script>
{COUNT}
{js}
</script>
<script data-goatcounter="https://marvynmylk.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
''')
    print(f)

def mine(h, p):
    return f'<div class="mine"><img src="../images/the-monster-on-tv-cover.jpg" alt="The Monster on TV by Marvyn Mylk" width="92" height="147"><div><h3>{h}</h3>{p}</div></div>'
link = lambda u, t: f'<a href="{u}" target="_blank" rel="noopener">{t}</a>'

# ---------- 1. scary movies ----------
CINEMA = '''<svg class="art" viewBox="0 0 400 230" role="img" aria-label="Two glowing eyes looking out of a dark movie screen at a full theater"><defs><radialGradient id="sg" cx=".5" cy=".42" r=".7"><stop offset="0" stop-color="#5a1236"/><stop offset=".6" stop-color="#260a24"/><stop offset="1" stop-color="#0c0712"/></radialGradient><radialGradient id="eg"><stop offset="0" stop-color="#fff3b0"/><stop offset=".45" stop-color="#ffc93c"/><stop offset="1" stop-color="#ff5d3c"/></radialGradient><filter id="bl" x="-1" y="-1" width="3" height="3"><feGaussianBlur stdDeviation="9"/></filter></defs>
<rect width="400" height="230" fill="#0e0a16"/><path d="M0 0h52q-14 90 0 178H0zM400 0h-52q14 90 0 178h52z" fill="#7a1530"/><path d="M14 0q-7 90 0 178M32 0q-9 90 0 178M386 0q7 90 0 178M368 0q9 90 0 178" stroke="#4b0b1d" stroke-width="5" fill="none"/>
<path d="M52 16h296v140H52z" fill="url(#sg)"/><path d="M52 156h296l44 74H8z" fill="#ff5d7a" opacity=".08"/>
<g class="eyes"><g fill="#ff9a3c" opacity=".55" filter="url(#bl)"><ellipse cx="158" cy="84" rx="32" ry="16"/><ellipse cx="242" cy="84" rx="32" ry="16"/></g><path d="M128 78q30-22 60 14-34 16-60-14zM272 78q-30-22-60 14 34 16 60-14z" fill="url(#eg)"/><ellipse cx="161" cy="84" rx="4" ry="11" fill="#1a0610"/><ellipse cx="239" cy="84" rx="4" ry="11" fill="#1a0610"/></g>
<g fill="#07050c">''' + ''.join(f'<g transform="translate({x} {y})"><circle r="{r}"/><rect x="{-r*1.5:.0f}" y="{r*.8:.0f}" width="{r*3:.0f}" height="60" rx="{r*.8:.0f}"/></g>' for x, y, r in [(30,184,13),(76,180,13),(122,185,13),(168,181,13),(214,185,13),(262,180,13),(310,184,13),(362,181,13)]) + '</g><g fill="#030206">' + ''.join(f'<g transform="translate({x} {y})"><circle r="17"/><rect x="-26" y="13" width="52" height="60" rx="13"/></g>' for x, y in [(8,212),(66,210),(126,214),(190,208),(252,213),(318,209),(384,213)]) + '</g></svg>'

def lanes():
    x0, x1, a, b = 8, 352, D.date(2027, 1, 1), D.date(2027, 6, 1)
    X = lambda d: x0 + 8 + (d - a).days / (b - a).days * (x1 - x0 - 8); H = 46; top = 44; bot = top + H * 5
    o = ''
    for m in range(1, 6):
        x = X(D.date(2027, m, 1)) - 8
        o += f'<path d="M{x:.1f} 22V{bot}" stroke="#fbefd8" stroke-opacity=".13"/><text x="{x+4:.1f}" y="32" class="ax">{D.date(2027, m, 1):%b}</text>'
    bx = X(BOOK)
    o += f'<path d="M{bx:.1f} 38V{bot}" stroke="#ffc93c" stroke-width="2" stroke-dasharray="4 4"/><text x="{bx:.1f}" y="12" text-anchor="middle" class="bk">My book, March 9</text>'
    for i, (k, n, c) in enumerate(KINDS):
        y = top + i * H
        o += f'<text x="{x0+4}" y="{y+13}" class="ln">{n}</text><path d="M{x0} {y+30}H{x1}" stroke="{c}" stroke-opacity=".35" stroke-width="2"/>'
        for d, t, kk, *_ in FILMS:
            if kk == k:
                dd = D.date.fromisoformat(d)
                o += f'<a href="#m-{d}" class="dot" data-k="{k}" data-t="{e(t)}, {day(dd)}" aria-label="{e(t)}, {day(dd)}"><circle cx="{X(dd):.1f}" cy="{y+30}" r="15" fill="transparent"/><circle class="v" cx="{X(dd):.1f}" cy="{y+30}" r="7.5" fill="{c}" stroke="#1f1a2b" stroke-width="2"/></a>'
    return f'<svg class="cal" viewBox="0 0 360 {bot+4}" role="group" aria-label="Calendar of {len(FILMS)} movies from January to May 2027, sorted by kind">{o}</svg>'

def films():
    K = {k: (n, c) for k, n, c in KINDS}; out = ''; done = False
    for d, t, k, who, what, small in FILMS:
        dd = D.date.fromisoformat(d)
        if dd > BOOK and not done:
            done = True
            out += mine('Three days earlier: my book', '<p>The Monster on TV isn’t horror. It’s a sci-fi thriller about eight players on a flying saucer, and a girl whose eyes glow with whatever she’s feeling. Out March 9.</p><p><a href="../the-monster-on-tv/">See what’s in it</a></p>')
        out += f'''<article class="tk" id="m-{d}" data-k="{k}" style="--c:{K[k][1]}"><div class="dt"><span>{dd:%b}</span><b>{dd.day}</b><small data-d="{d}">{dd:%A}</small></div><div class="tx"><h3>{e(t)}</h3><p class="who">{e(who)}</p><p>{e(what)}</p>{f'<p class="sm">{small}</p>' if small else ''}<button type="button" class="go" data-i="{d}" aria-pressed="false">I want to see it</button></div></article>'''
    return out

def scary():
    n = len(FILMS)
    qs = [('What horror movies are coming out in March 2027?', 'The Exorcist: Martyrs opens March 12 and Wolf Cre3k opens March 19. Godzilla x Kong: Supernova opens March 26, though it is more of a monster movie.'),
          ('What horror movies are coming out in January 2027?', 'Pendulum on January 1, River on January 15, The Third Parent on January 22 and Slayground on January 29.'),
          ('What horror movies are coming out in February 2027?', 'Remain, from M. Night Shyamalan, on February 5, and In a Violent Nature: Part 2 on February 12.'),
          ('When does The Revenge of La Llorona come out?', 'May 21, 2027. It was set for February 26 until the week of Christmas 2026, when it moved.'),
          ('Is Paranormal Activity 8 coming out in May 2027?', 'No. It moved from May 21 to October 22, 2027.'),
          ('Which one is best if I scare easily?', 'Godzilla x Kong: Supernova is the big, loud monster movie of the bunch. Remain is a ghost story with a romance in it.')]
    css = '''
.calw{margin:18px -8px 8px;padding:14px 8px 8px;border-radius:20px;background:var(--ink-2);border:1px solid var(--line)}.cal{display:block;width:100%;height:auto;overflow:visible}
.cal .ax{font:700 12px Karla,sans-serif;fill:#bdb4c7}.cal .ln{font:700 13px Karla,sans-serif;fill:#fbefd8}.cal .bk{font:700 12px Karla,sans-serif;fill:#ffd977}
.dot{cursor:pointer;outline:none}.dot .v{transition:r .15s}.dot:hover .v,.dot:focus-visible .v{r:11px}.dot:focus-visible .v{stroke:#fff}
.tip{min-height:26px;margin:6px 8px 4px;font-size:15.5px;color:#e9e0d0}
.chips{position:sticky;top:0;z-index:5;margin:18px -20px;padding:10px 20px;background:rgba(22,18,31,.94);display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}.chips::-webkit-scrollbar{display:none}
.chips button{flex:none;min-height:44px;padding:9px 14px;border-radius:999px;border:1px solid var(--line);background:var(--ink-2);color:var(--cream);font:700 15px Karla,sans-serif;cursor:pointer}
.chips i{display:inline-block;width:10px;height:10px;border-radius:50%;margin-right:7px}.chips button[aria-pressed=true]{background:var(--cream);color:#16121f}
.tk{display:flex;margin:0 0 14px;border-radius:18px;background:var(--ink-2);scroll-margin-top:80px;overflow:hidden}.tk[hidden]{display:none}
.tk .dt{flex:none;width:92px;padding:16px 6px;background:var(--c);color:#fff;text-align:center;border-right:3px dashed #16121f;font:700 17px/1 Karla,sans-serif}
.tk .dt span{display:block}.tk .dt b{display:block;margin:3px 0 7px;font:800 56px/.9 "Barlow Condensed",Impact,sans-serif}.tk .dt small{display:block;font-size:13.5px;line-height:1.2}
.tk .tx{flex:1;min-width:0;padding:15px 16px 16px}.tk h3{margin:0 0 2px;font:600 22px/1.2 Fraunces,Georgia,serif}.tk p{margin:0 0 9px;font-size:16.5px;line-height:1.5}
.tk .who{font-size:15px;color:var(--muted)}.tk .sm{font-size:15px;color:#e8a3c3;font-weight:700}
.go{min-height:44px;padding:9px 15px;border-radius:12px;border:0;background:none;box-shadow:inset 0 0 0 2px rgba(251,239,216,.3);color:var(--cream);font:700 15.5px Karla,sans-serif;cursor:pointer}.go[aria-pressed=true]{background:#ffc93c;color:#16121f;box-shadow:none}
.list h2{margin:0 0 8px}.list ol{margin:0 0 14px;padding:0;list-style:none}.list li{padding:8px 0;border-bottom:1px solid var(--line)}.list .b{display:flex;flex-wrap:wrap;gap:10px}.list .st{margin:10px 0 0;font-size:15.5px}.list .st:empty{display:none}
.eyes{animation:blink 6s infinite;transform-origin:200px 84px}@keyframes blink{0%,93%,100%{transform:none}96%{transform:scaleY(.05)}}
'''
    body = f'''{CINEMA}
<h1>{n} scary movies coming out in early 2027</h1>
<p class="lede">Killers, cursed tapes, a demon or two, and Godzilla. Here’s what’s hitting theaters from New Year’s Day to the end of May.</p>
<p>None of these are out yet, so this isn’t me telling you which ones are good. It’s what they’re about and when to clear your night.</p>
<h2>March is busy</h2>
<p>Each dot is a movie, and the color is the kind of scary. Tap one to jump to it.</p>
<div class="calw">{lanes()}<p class="tip" id="tip" aria-live="polite">The yellow line is the day my book comes out.</p></div>
<div class="chips" role="group" aria-label="Pick a kind of scary"><button type="button" data-f="" aria-pressed="true">All {n}</button>{''.join(f'<button type="button" data-f="{k}" aria-pressed="false"><i style="background:{c}"></i>{nm}</button>' for k, nm, c in KINDS)}</div>
<div id="films">{films()}</div>
<section class="panel list" id="list" aria-labelledby="lh"><h2 id="lh">Your movie list</h2><p id="empty">Tap “I want to see it” on a few and they’ll show up here, ready to send to whoever’s going with you.</p><ol id="ol"></ol><div class="b" id="lb" hidden><button type="button" class="btn" id="copy">Copy my list</button><button type="button" class="btn o" id="ics">Add to my calendar</button></div><p class="st" id="st" role="status"></p></section>
<h2>If you’re only going to one</h2>
<div class="panel pick"><ul>
<li><b>Going with somebody who hates horror:</b> Godzilla x Kong: Supernova.</li>
<li><b>Date night:</b> Remain. It’s the one with a love story.</li>
<li><b>You own a VCR and shouldn’t:</b> Play House.</li>
<li><b>You want the big one:</b> The Exorcist: Martyrs.</li>
</ul></div>
<p>Rather read? Try the <a href="books-to-read-before-the-movie-2027.html">books to finish before their movies come out</a>.</p>'''
    js = 'var F=' + json.dumps([[d, t] for d, t, *_ in FILMS], ensure_ascii=False) + r''';
var $=function(i){return document.getElementById(i)},K='mm-movies-27',mine={};try{mine=JSON.parse(localStorage.getItem(K))||{}}catch(x){}
var all=function(q){return [].slice.call(document.querySelectorAll(q))};
function nice(d){return new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'long',day:'numeric'})}
function picked(){return F.filter(function(f){return mine[f[0]]})}
function draw(){var p=picked();$('ol').textContent='';p.forEach(function(f){var l=document.createElement('li');l.textContent=nice(f[0])+': '+f[1];$('ol').append(l)});$('lb').hidden=!p.length;$('empty').hidden=!!p.length;
 all('.go').forEach(function(b){var on=!!mine[b.dataset.i];b.setAttribute('aria-pressed',on);b.textContent=on?'On your list':'I want to see it'})}
all('.go').forEach(function(b){b.onclick=function(){if(mine[b.dataset.i])delete mine[b.dataset.i];else mine[b.dataset.i]=1;try{localStorage.setItem(K,JSON.stringify(mine))}catch(x){}$('st').textContent='';draw()}});
function filter(k){all('.chips button').forEach(function(o){o.setAttribute('aria-pressed',o.dataset.f===k)});all('.tk').forEach(function(t){t.hidden=!!k&&t.dataset.k!==k})}
all('.chips button').forEach(function(b){b.onclick=function(){filter(b.dataset.f);var y=$('films').getBoundingClientRect().top+scrollY-80;if(scrollY>y)scrollTo(0,y)}});
all('.dot').forEach(function(a){a.addEventListener('click',function(){filter('')});['mouseenter','focus'].forEach(function(v){a.addEventListener(v,function(){$('tip').textContent=a.dataset.t})})});
$('copy').onclick=function(){var t='Movies I want to see:\n'+picked().map(function(f){return nice(f[0])+': '+f[1]}).join('\n')+'\n\nmarvynmylk.com/scary';
 (navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){$('st').textContent='Copied. Paste it in a text.'},function(){$('st').textContent="Your browser wouldn't let me copy it. Press and hold the list instead."})};
$('ics').onclick=function(){var s=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//marvynmylk.com//movies//EN'];picked().forEach(function(f){var a=f[0].replace(/-/g,''),n=new Date(f[0]+'T12:00:00Z');n.setUTCDate(n.getUTCDate()+1);
 s.push('BEGIN:VEVENT','UID:'+a+'@marvynmylk.com','DTSTAMP:20261225T120000Z','DTSTART;VALUE=DATE:'+a,'DTEND;VALUE=DATE:'+n.toISOString().slice(0,10).replace(/-/g,''),'SUMMARY:'+f[1]+' opens in theaters','DESCRIPTION:Dates can move. marvynmylk.com/scary','END:VEVENT')});s.push('END:VCALENDAR');
 var u=URL.createObjectURL(new Blob([s.join('\r\n')],{type:'text/calendar'})),l=document.createElement('a');l.href=u;l.download='scary-movies.ics';document.body.append(l);l.click();l.remove();setTimeout(function(){URL.revokeObjectURL(u)},5e3);$('st').textContent='Open the file to add the dates.'};
draw();'''
    fine = f'''Release dates are for US theaters and were checked {day(CHECKED)}, {CHECKED.year}. They move a lot, so look before you buy. Dates and details come from {link('https://www.the-numbers.com/movies/release-schedule/2027', 'The Numbers')}, {link('https://www.fangoria.com/new-horror-movies-2027/', 'Fangoria')}, {link('https://bloody-disgusting.com/movie/3977794/godzilla-x-kong-supernova-teaser-trailer-godzilla-faces-an-infected-king-kong-in-march-2027/', 'Bloody Disgusting')}, {link('https://www.dreadcentral.com/trailer/599995/slayground-full-trailer/', 'Dread Central')} and {link('https://screenrant.com/the-conjuring-revenge-of-la-llorona-2027-release-date-delayed/', 'Screen Rant')}. I don’t work for any of these studios. The Monster on TV is my own novel.'''
    page('scary-movies-coming-out-2027.html', 'New horror movies in 2027: 13 release dates, January to May', 'New horror movies coming out in early 2027, with release dates: River, Slayground, Remain, The Exorcist: Martyrs, Wolf Cre3k, Play House, Monitor and more. Pick yours and save the dates.',
         f'{n} scary movies coming out in early 2027', 'What they’re about and when to clear your night.', 'share-scary-movies.jpg', css, body, js, qs,
         [{'@type': 'Movie', 'name': t, 'datePublished': d, 'url': f'https://marvynmylk.com/articles/scary-movies-coming-out-2027.html#m-{d}'} for d, t, *_ in FILMS], fine)

# ---------- 2. read the book first ----------
SHELF = '''<svg class="art" viewBox="0 0 400 210" role="img" aria-label="An open book with a movie projector beam shining up out of its pages"><defs><linearGradient id="bm" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd977" stop-opacity=".9"/><stop offset="1" stop-color="#ffd977" stop-opacity=".08"/></linearGradient></defs><rect width="400" height="210" fill="#1b2340"/><path class="beam" d="M186 156L60 0h280L214 156z" fill="url(#bm)"/>
<g class="fl" fill="#fbefd8"><path d="M118 34l24-8 6 20-24 8z"/><path d="M252 26l26 6-5 21-26-6z"/><path d="M178 58l22-3 3 19-22 3z"/><path d="M222 88l16 5-5 14-16-5z"/><path d="M160 98l15-4 4 14-15 4z"/></g>
<path d="M200 160c-34-22-92-24-140-10v34c48-12 106-10 140 12 34-22 92-24 140-12v-34c-48-14-106-12-140 10z" fill="#fbefd8"/><path d="M200 160v36" stroke="#b9a988" stroke-width="3"/><path d="M82 158q56-9 100 9M82 169q56-9 100 9M318 158q-56-9-100 9M318 169q-56-9-100 9" stroke="#b9a988" stroke-width="2.5" fill="none"/><path d="M54 154v38c50-13 110-10 146 12 36-22 96-25 146-12v-38" fill="none" stroke="#d41f55" stroke-width="7" stroke-linejoin="round"/></svg>'''

def readfirst():
    rows = cards = ''
    top = 40
    for d, t, a, y, pg, c, badge, about, film, small in BOOKS:
        dd = D.date.fromisoformat(d); n = (dd - CHECKED).days; per = -(-pg // n)
        rows += f'<div class="r" data-r="{d}" data-p="{pg}"><span class="n">{e(t)}</span><span class="t"><i style="width:{min(100, per/top*100):.0f}%"></i><b>{per} a day</b></span></div>'
        cards += f'''<article class="bk2"><div class="sp" style="--c:{c}" aria-hidden="true"><b{" style=font-size:15px" if max(map(len, t.split())) > 9 else ""}>{e(t)}</b><i>{e(a.split(' with ')[0])}</i></div><div class="tx">{f'<p class="bd">{badge}</p>' if badge else ''}<h3>{e(t)}</h3><p class="au">{e(a)}, {y}. {pg} pages.</p><p>{e(about)}</p><p><b>The movie:</b> {e(film)}</p><p class="sm">In theaters {day(dd)}. <span data-d="{d}"></span></p><p class="au">{e(small)}</p></div></article>'''
        if d == '2027-02-12':
            cards += mine('No movie yet: The Monster on TV', '<p>This one’s mine. It’s about a reality show on a flying saucer where America votes on who stays, so you’ll have to picture the TV part yourself. Out March 9.</p><p><a href="../the-monster-on-tv/">Meet the players</a></p>')
    qs = [('What books are being made into movies in 2027?', "Children of Blood and Bone (January 15), Remain (February 5), The Magician's Nephew (February 12), The Nightingale (March 19), One Second After (April 30) and Beach Read (May 7) all have theater dates in the first five months. Later in the year, Tomorrow, and Tomorrow, and Tomorrow is set for November 12 and The Housemaid's Secret for December 17."),
          ('When does The Nightingale movie come out?', 'March 19, 2027, in US theaters. Dakota Fanning plays Vianne and Elle Fanning plays Isabelle.'),
          ('Do I need to read the other Narnia books first?', "No. The Magician's Nephew happens before all the others, so you can start there. It was the sixth one published."),
          ('When will the Narnia movie be on Netflix?', "Narnia: The Magician's Nephew opens in theaters February 12, 2027, and comes to Netflix April 2."),
          ('Was Remain a book first?', 'The book came out first, in October 2025, but the two were made together. Nicholas Sparks and M. Night Shyamalan came up with the story, then Sparks wrote the novel and Shyamalan wrote the movie.')]
    css = '''
.spd{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:0 0 6px;font-size:18px}.spd output{font:800 38px/1 "Barlow Condensed",Impact,sans-serif;color:#ffd977;white-space:nowrap}
input[type=range]{width:100%;height:44px;margin:0;accent-color:#ffc93c}
.r{margin:0 0 13px}.r .n{display:block;font-size:16px;margin:0 0 3px}.r .t{position:relative;display:flex;align-items:center;gap:9px;height:24px}
.r i{display:block;height:20px;min-width:4px;border-radius:0 4px 4px 0;background:#7a7288;transition:width .3s,background .3s}.r.ok i{background:#ffc93c}.r b{flex:none;position:relative;z-index:1;padding-right:5px;background:var(--ink-2);font-size:15px}.r .mk{position:absolute;top:-3px;bottom:-3px;width:2px;background:#fbefd8;transition:left .15s}
.ans{margin:16px 0 0;font-size:18px}
.bk2{display:flex;gap:16px;padding:18px 0;border-top:1px solid var(--line)}
.sp{flex:none;width:92px;height:140px;border-radius:5px 9px 9px 5px;background:linear-gradient(135deg,var(--c),color-mix(in srgb,var(--c) 50%,#000));box-shadow:inset 6px 0 0 rgba(0,0,0,.22),0 10px 22px -10px #000;padding:11px 8px 10px 14px;display:flex;flex-direction:column;justify-content:space-between}
.sp b{font:800 17px/1.03 "Barlow Condensed",Impact,sans-serif;text-transform:uppercase;color:#fff}.sp i{font:700 11.5px/1.2 Karla,sans-serif;color:#fff}
.bk2 .tx{min-width:0}.bk2 h3{margin:0 0 2px;font:600 22px/1.2 Fraunces,Georgia,serif}.bk2 p{margin:0 0 9px;font-size:16.5px;line-height:1.5}.bk2 .au{font-size:15px;color:var(--muted)}.bk2 .sm{color:#ffd977;font-weight:700}
.bd{display:inline-block;padding:3px 10px;border-radius:999px;background:rgba(243,179,122,.18);color:#f3b37a;font:700 13.5px Karla,sans-serif!important}
.beam{animation:fl 3.4s infinite}@keyframes fl{0%,100%{opacity:1}42%{opacity:.86}46%{opacity:1}70%{opacity:.8}74%{opacity:.97}}.fl path{animation:up 4s ease-in-out infinite alternate}.fl path:nth-child(2n){animation-delay:-2s}@keyframes up{to{transform:translateY(-9px)}}
'''
    body = f'''{SHELF}
<h1>Read the book before the movie</h1>
<p class="lede">Six books are about to be movies, and there’s still time to be the person who read it first.</p>
<h2>Can you finish in time?</h2>
<div class="panel"><label class="spd" for="ppd"><span>I read about this many pages a day</span><output id="ppo" for="ppd">25</output></label><input type="range" id="ppd" min="1" max="40" value="25">
<p style="margin:14px 0">Each bar is how many pages a day it takes to finish by opening night, if you start today. Yellow means you’ll make it. The white line is you.</p>
<div id="rows">{rows}</div><p class="ans" id="ans" aria-live="polite"></p></div>
<h2>In the order they hit theaters</h2>
{cards}
<h2>If you’re only reading one</h2>
<div class="panel pick"><ul>
<li><b>You want to cry:</b> The Nightingale. I gave it five stars.</li>
<li><b>You’ve got a kid with you:</b> The Magician’s Nephew.</li>
<li><b>You want magic and a fight:</b> Children of Blood and Bone.</li>
<li><b>You want to feel good after:</b> Beach Read.</li>
</ul></div>
<p>More of a scary movie person? Here are <a href="scary-movies-coming-out-2027.html">13 of them coming out in early 2027</a>.</p>'''
    js = '''var R=[].slice.call(document.querySelectorAll('.r')),top_=40,s=document.getElementById('ppd');
R.forEach(function(r){var m=document.createElement('span');m.className='mk';r.querySelector('.t').append(m)});
function go(){var v=+s.value,ok=0,open=0;document.getElementById('ppo').textContent=v;R.forEach(function(r){var n=left(r.dataset.r),out=n<=0,need=out?0:Math.ceil(r.dataset.p/n),i=r.querySelector('i'),b=r.querySelector('b'),m=r.querySelector('.mk');
 i.style.display=m.style.display=out?'none':'';if(out){b.textContent='Out now. Read it after.';r.classList.remove('ok');return}
 open++;i.style.width=Math.min(100,need/top_*100)*.74+'%';m.style.left=v/top_*74+'%';b.textContent=need>top_?need+' a day. Good luck.':need+' a day';if(need<=v)ok++;r.classList.toggle('ok',need<=v)});
 document.getElementById('ans').textContent=!open?'They’re all out now.':ok===open?'You can make any one of them.':ok?'Pick one. At that speed, '+ok+' of the '+open+' are doable.':'You’d miss all of them at that speed. Audiobook?'}
s.oninput=go;go();'''
    fine = f'''Release dates are for US theaters and were checked {day(CHECKED)}, {CHECKED.year}. They can move. Page counts are for one common US edition, so yours may be a little different. Details come from {link('https://www.the-numbers.com/movies/release-schedule/2027', 'The Numbers')}, {link('https://kristinhannah.com/trailer-for-the-nightingale-in-theatres-march-19th/', 'Kristin Hannah')}, {link('https://www.netflix.com/tudum/articles/narnia-release-date', 'Netflix')}, {link('https://www.penguinrandomhouse.com/books/802749/remain-by-nicholas-sparks-with-m-night-shyamalan/9798217154043', 'Penguin Random House')}, {link('https://publishersweekly.com/9781250170972', 'Publishers Weekly')} and {link('https://bloody-disgusting.com/movie/3978083/one-second-after-teaser-trailer-josh-holloway/', 'Bloody Disgusting')}. The Monster on TV is my own novel.'''
    page('books-to-read-before-the-movie-2027.html', 'Books becoming movies in 2027: what to read before each one', 'Books being made into movies in 2027, with release dates and page counts: The Nightingale, Remain, Narnia, Children of Blood and Bone, One Second After and Beach Read. See if you can finish in time.',
         'Read the book before the movie', 'Six books, six opening nights. Can you finish in time?', 'share-book-before-movie.jpg', css, body, js, qs,
         [{'@type': 'Book', 'name': b[1], 'author': {'@type': 'Person', 'name': b[2].split(' with ')[0]}, 'numberOfPages': b[4]} for b in BOOKS], fine)

# ---------- 3. The Exorcist: Martyrs ----------
def crypt():
    c = ''
    for i, (x, h) in enumerate([(44, 34), (74, 52), (104, 26), (296, 30), (326, 56), (356, 38)]):
        c += f'<g class="cd" style="--i:{i}"><rect x="{x-9}" y="{214-h}" width="18" height="{h}" rx="3" fill="#e9dcc0"/><path d="M{x-9} {214-h+8}q4 12 7 0t11-2v-6h-18z" fill="#fff6e0"/><g class="fm"><circle cx="{x}" cy="{200-h}" r="24" fill="#ff9a3c" opacity=".2"/><path d="M{x} {186-h}q10 13 7 20a7 7 0 0 1-14 0q-2-7 7-20z" fill="#ffc93c"/><path d="M{x} {197-h}q4 6 3 9a3 3 0 0 1-6 0q0-3 3-9z" fill="#fff"/></g></g>'
    return f'''<svg class="art" id="crypt" viewBox="0 0 400 230" role="img" aria-label="A stone doorway in a dark church crypt with candles on both sides. The candles go out when you tap."><rect width="400" height="230" fill="#141a22"/><g stroke="#232c38" stroke-width="3" fill="none"><path d="M0 40h400M0 84h400M0 128h400M0 172h400M50 0v40M150 0v40M250 0v40M350 0v40M100 40v44M300 40v44M40 84v44M360 84v44M100 128v44M300 128v44"/></g>
<path d="M132 214V104a68 68 0 0 1 136 0v110z" fill="#39434f"/><path d="M146 214V104a54 54 0 0 1 108 0v110z" fill="#05070a"/><g class="look"><ellipse cx="184" cy="118" rx="7" ry="4.5" fill="#ff4d4d"/><ellipse cx="216" cy="118" rx="7" ry="4.5" fill="#ff4d4d"/></g><path d="M0 214h400v16H0z" fill="#0b0f14"/><path d="M132 214h136l14 16H118z" fill="#2a333e"/>{c}</svg>'''

SERIES = [(1973, 'The Exorcist', 'The one that started it. A mother, a daughter and two priests.', 's'), (1977, 'Exorcist II: The Heretic', 'A priest looks into what happened to Regan. You can skip it.', ''), (1990, 'The Exorcist III', 'A detective works murders that look like a dead killer did them. William Peter Blatty, who wrote the first book, directed it.', 's'),
          (2004, 'Exorcist: The Beginning', 'A prequel about Father Merrin when he was young.', ''), (2005, 'Dominion', 'The same prequel, made first by a different director and put out second.', ''), (2023, 'The Exorcist: Believer', 'Two girls go missing and come back wrong. Martyrs doesn’t carry on its story.', ''), (2027, 'The Exorcist: Martyrs', 'Number seven. In theaters March 12.', 'n')]

def exorcist():
    X = lambda y: 14 + (y - 1970) / 60 * 332
    dots = ''.join(f'<path d="M{X(y):.1f} 40v10" stroke="#8d97a5"/><text x="{X(y):.1f}" y="66" text-anchor="middle">{y}</text>' for y in (1970, 1980, 1990, 2000, 2010, 2020, 2030)) + \
        ''.join(f'<circle cx="{X(y):.1f}" cy="{45 if y != 2005 else 29}" r="7.5" fill="{dict(s="#ffc93c", n="#ff5d5d").get(k, "#8d97a5")}" stroke="#1b232d" stroke-width="2"><title>{e(t)}, {y}</title></circle>' for y, t, _, k in SERIES)
    lis = ''.join(f'<li class="{k}"><b>{y}</b><div><strong>{e(t)}</strong><p>{e(w)}</p></div></li>' for y, t, w, k in SERIES)
    qs = [('When does The Exorcist: Martyrs come out?', 'March 12, 2027, in US theaters.'),
          ('Is The Exorcist: Martyrs a sequel?', "It isn't a remake, and it doesn't continue The Exorcist: Believer. The December trailer has the detective's father working a similar case about 40 years earlier, which has people guessing it ties back to The Exorcist III. I couldn't find the studio confirming that."),
          ('What is The Exorcist: Martyrs rated?', 'R, for bloody violent content, grisly images, language and some sexual references.'),
          ('Who is in The Exorcist: Martyrs?', 'Scarlett Johansson, Chiwetel Ejiofor, Sasha Calle, Laurence Fishburne, John Leguizamo, Diane Lane and Jacobi Jupe. Mike Flanagan wrote and directed it.'),
          ('Is The Exorcist based on a book?', 'Yes. William Peter Blatty wrote The Exorcist in 1971. His follow-up, Legion, from 1983, became The Exorcist III.')]
    css = '''
:root{--ink-2:#1b232d}html,body{background:#10151c}
h1 span{display:block;font-size:.62em;color:#ff7a6b}
.cdn{display:flex;align-items:baseline;gap:12px;margin:0 0 18px}.cdn b{white-space:nowrap;font:800 34px/1 "Barlow Condensed",Impact,sans-serif;color:#ffc93c}
.cast{margin:0;padding:0;list-style:none}.cast li{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:12px;padding:11px 0;border-bottom:1px solid var(--line);font-size:17px;line-height:1.4}.cast b{color:#ffd977}
.time{display:grid;gap:9px;margin:16px 0}.time button{min-height:50px;padding:12px 16px;border-radius:14px;border:1px solid rgba(251,239,216,.25);background:var(--ink-2);color:var(--cream);font:700 17px Karla,sans-serif;text-align:left;cursor:pointer}.time button[aria-pressed=true]{background:#ffc93c;color:#16121f}
.plan h3{margin:0 0 6px;font:600 21px/1.25 Fraunces,Georgia,serif}.plan p:last-child{margin:0}.plan[hidden]{display:none}
.ln{display:block;width:100%;height:auto;margin:10px 0 4px}.ln text{font:700 12px Karla,sans-serif;fill:#c3ccd8}
.ser{margin:14px 0 0;padding:0;list-style:none}.ser li{display:flex;gap:16px;padding:12px 0;border-top:1px solid var(--line)}.ser li>b{flex:none;width:58px;font:800 28px/1 "Barlow Condensed",Impact,sans-serif;color:#aab4c1}.ser .s>b{color:#ffc93c}.ser .n>b{color:#ff7a6b}.ser p{margin:2px 0 0;font-size:16.5px;line-height:1.45}
#crypt{cursor:pointer}.fm{transform-box:fill-box;transform-origin:50% 100%;animation:fk 1.7s ease-in-out infinite alternate;animation-delay:calc(var(--i)*-.37s);transition:opacity .25s}@keyframes fk{to{transform:scale(.93,1.07) skewX(3deg)}}.look{opacity:0;transition:opacity 1.4s .7s}
#crypt.out .fm{opacity:0;transition-delay:calc(var(--i)*.09s)}#crypt.out .look{opacity:1}
'''
    body = f'''{crypt()}
<h1>The Exorcist: Martyrs, <span>before you go</span></h1>
<p class="cdn"><b data-d="2027-03-12">March 12</b><span>In theaters March 12, 2027</span></p>
<p class="lede">It’s a murder case first. Thirteen years ago, New York detective Julie Miller stopped a killer called Father Sunday and watched him die for it. Now somebody’s written her name in blood on the wall of a church crypt.</p>
<p>Scarlett Johansson plays her. Mike Flanagan wrote and directed it. He also made The Haunting of Hill House, Midnight Mass and Doctor Sleep.</p>
<h2>Who’s who</h2>
<ul class="cast"><li><b>Scarlett Johansson</b><span>Julie Miller, the detective</span></li><li><b>Chiwetel Ejiofor</b><span>Father William, the prison chaplain who heard the killer’s last confession</span></li><li><b>Sasha Calle</b><span>Gina Restrepo, Julie’s new partner</span></li><li><b>John Leguizamo</b><span>Father Sunday, the killer</span></li><li><b>Laurence Fishburne</b><span>Father Nichol</span></li></ul>
<h2>Do you need to see the others?</h2>
<p>There are six before this one. You don’t need them all. How much time do you have?</p>
<div class="time" role="group" aria-label="How much time do you have?"><button type="button" data-p="1" aria-pressed="false">One night</button><button type="button" data-p="2" aria-pressed="false">A weekend</button><button type="button" data-p="3" aria-pressed="false">Until March, and I like to read</button></div>
<div class="panel plan" id="p1"><h3>Watch The Exorcist from 1973</h3><p>Everything after it is answering that one. It’s about two hours.</p></div>
<div class="panel plan" id="p2"><h3>The Exorcist, then skip to The Exorcist III</h3><p>The third one is the detective story, so it’s the closest to what Martyrs sounds like. You won’t miss anything by jumping over the second.</p></div>
<div class="panel plan" id="p3"><h3>Read the books they came from</h3><p>The Exorcist by William Peter Blatty came out in 1971. His follow-up, Legion, is the one that became The Exorcist III.</p><p>If you want to know why the first movie hit people so hard, try Scream With Me by Eleanor Johnson. It’s about six horror movies, from Rosemary’s Baby to The Shining, with The Exorcist in there. I gave it four stars.</p></div>
<h2>Fifty-four years of The Exorcist</h2>
<p>Each dot is a movie. The yellow ones are the two to watch first, and the red one is Martyrs.</p>
<svg class="ln" viewBox="0 0 360 74" role="img" aria-label="Timeline of seven Exorcist movies: 1973, 1977, 1990, 2004, 2005, 2023 and 2027"><path d="M8 45h344" stroke="#8d97a5" stroke-width="2"/>{dots}</svg>
<ol class="ser">{lis}</ol>
<h2>And three days before that</h2>
{mine('The Monster on TV', '<p>My novel comes out March 9. No demons in it. Just a girl whose eyes glow with every feeling she has, stuck on a reality show in orbit while America decides if she’s the monster.</p><p><a href="../the-monster-on-tv/">Go inside the book</a></p>')}
<p>Want more to be scared of? Here are <a href="scary-movies-coming-out-2027.html">13 scary movies coming out in early 2027</a>.</p>'''
    js = '''var B=[].slice.call(document.querySelectorAll('.time button'));
function pick(n){B.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.p===n);document.getElementById('p'+b.dataset.p).hidden=b.dataset.p!==n})}
B.forEach(function(b){b.onclick=function(){pick(b.dataset.p)}});pick('1');
document.getElementById('crypt').onclick=function(){this.classList.toggle('out')};'''
    fine = f'''Checked {day(CHECKED)}, {CHECKED.year}. The movie isn’t out, so this isn’t a review. Details come from {link('https://bloody-disgusting.com/movie/3971230/the-exorcist-martyrs-full-trailer-scarlett-johansson-mike-flanagan/', 'Bloody Disgusting')}, {link('https://www.cbr.com/the-exorcist-martyrs-new-trailer-mike-flanagan/', 'CBR')}, {link('https://www.joblo.com/the-exorcist-martyrs-rating/', 'JoBlo')} and {link('https://www.yahoo.com/entertainment/movies/trailers/articles/exorcist-martyrs-trailer-seemingly-confirms-170800339.html', 'Yahoo')}. This page isn’t connected to Universal, Blumhouse or Morgan Creek. The Monster on TV is my own novel.'''
    page('the-exorcist-martyrs-what-to-know.html', 'The Exorcist: Martyrs release date, cast and what to watch first', 'The Exorcist: Martyrs opens March 12, 2027. Who is in it, what it is about, how it is rated, and which Exorcist movies to watch before you go.',
         'The Exorcist: Martyrs, before you go', 'Who’s in it, and which of the other six to watch first.', 'share-exorcist-martyrs.jpg', css, body, js, qs, None, fine)

if __name__ == '__main__': scary(); readfirst(); exorcist()
