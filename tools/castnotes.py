"""Cast notes pages: scraps each player wrote before the launch, in their own handwriting.
In the light you read what they'd let someone find. Turn the light off and the rest shows.
Usage: python3 tools/castnotes.py            writes every page in CAST, then runs page_end.py on each
To add a player: add an entry to CAST (notes, fonts, colors) and set 'open' for them in WALL.
Eye colors for Novus players match the-monster-on-tv/novus.html."""
import html, json, os, random, subprocess, sys
T = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(T)
FEEL = dict(pink='#ff9ccb', softred='#ff8f86', red='#ff5a52', blue='#7db8ff', yellow='#ffd84d', green='#6df09a', plain='#f4f1e6')
FONT = {'Covered By Your Grace': 1, 'Rock Salt': .62, 'Homemade Apple': .74, 'Gochi Hand': .84, 'Reenie Beanie': 1.12, 'Nothing You Could Do': .8}

# paper: ruled, sticky, receipt, card, graph, kraft, napkin. night: (feeling, text)
CAST = {
 'lora': dict(
  file='loras-notes.html', font='Covered By Your Grace', ink='#1d2f78', share='share-loras-notes.jpg', novus=True,
  title="Lora's notes: what she wrote before Reality Check | The Monster on TV",
  desc="Lora has been cast on Reality Check and she can't tell anyone. Read the notes she wrote before launch, then turn off the light to see the rest.",
  h1="What Lora couldn't <b>tell anyone</b>", h1plain="What Lora couldn't tell anyone",
  lede="Six weeks before launch, Lora has a secret. She's been cast on Reality Check. If it gets out, she loses her spot. So she writes it down where nobody will look.",
  hint="Lora is Novus. She sees better in the dark. Turn off the light and read the rest.",
  notes=[
   dict(paper='ruled', day=["Reality Check called.", "They picked ME.", "I can't tell a single person."], night=('green', "I haven't stopped shaking. It's the good kind. Mostly.")),
   dict(paper='sticky', day=["Mom, Dad,", "The trash can was like that when I got home.", "Love, Lora"], night=('softred', "I hit it. I got THE CALL and forgot how driving works.")),
   dict(paper='receipt', day=["Where I'll be (for Tiff)", "~Jury duty", "~A cousin's wedding. A long one.", "A cave. No signal in there."], night=('green', "She's going to look up at the TV wall at work and there I'll be. She is going to SCREAM.")),
   dict(paper='card', day=["Pack:", "\u2713 pills", "\u2713 backup pills", "\u2713 everything blue"], night=('yellow', "I told the producers losing my pills is my number one fear. I told them a lot. Why did I tell them a lot?")),
   dict(paper='graph', day=["My rules", "1. Win.", "2. Don't stare at the cameras.", "3. No boys. I'm there for ten million dollars."], night=('pink', "Rule 3 will be easy.")),
   dict(paper='kraft', day=["Things they don't have in space:", "my hammock", "wind", "turf on my bare feet", "lightning bugs"], night=('blue', "They blink the same way my eyes do. Nobody ever yells at them to turn it off.")),
   dict(paper='sticky', day=["There's a thing I say when my eyes start.", "I'm not writing it down. Somebody could find this."], night=('softred', "It works. Usually."),
        after='<a href="index.html#trail">Her trick is hidden on this site. Find all five lightning bugs →</a>'),
   dict(paper='ruled', day=["If I go home first,", "I still went to space."], night=('yellow', "Please don't let me go home first.")),
  ],
  colors='<p class="key">The color is the feeling. <a href="novus.html">See what each one means →</a></p>',
  end_h="Then the ship takes off", end_p="A lot of the country doesn't want a Novus girl on their TVs. Every round, America votes on who to save.",
  nxt=('would-america-save-you.html', 'share-america-save-you.jpg', 'Would America save you?', 'Float in the pod. Wait for the vote.'),
  join=("Find out|what happens to her.", "I&#x27;m Marvyn. I&#x27;ll email you the day The Monster on TV is out."),
  faq=[("Are Lora's notes in the book?", "No. They're extras, set in the weeks before The Monster on TV begins. Nothing here gives away what happens on the ship."),
       ("Why do some of the notes glow?", "Lora is Novus, so her eyes glow with whatever she feels. On this page the hidden lines glow in the color of the feeling.")]),
 'jonah': dict(
  file='jonahs-notes.html', font='Rock Salt', ink='#2a2622', share='share-jonahs-notes.jpg', novus=False,
  title="Jonah's notes: what he wrote before Reality Check | The Monster on TV",
  desc="Jonah is a lineman from Tennessee who just got cast on Reality Check. Read what he wrote down before launch, then turn off the light for what he left out.",
  h1="What Jonah <b>left out</b>", h1plain="What Jonah left out",
  lede="Jonah gets the call on the side of a back road in Tennessee, on his break, with the other linemen a few feet away. He doesn't say much about it.",
  hint="Jonah isn't Novus. Nothing about him glows. You still have to turn off the light to get the rest.",
  notes=[
   dict(paper='sticky', day=["Break.", "Got a call.", "Took it down the road a ways."], night=('plain', "I'm on the show. Didn't want them to hear.")),
   dict(paper='kraft', day=["Guys asked who it was.", "Told them wrong number."], night=('plain', "I call them my buddies. They're what I've got.")),
   dict(paper='receipt', day=["Huntsville and back.", "Only store that had the part."], night=('plain', "There was a girl at the counter. Should've said something.")),
   dict(paper='napkin', day=["If they send me home,", "they send me home."], night=('plain', "I'd like to stay a while.")),
  ],
  colors='', end_h="He's about to meet her", end_p="They won't be on the same team. That won't stop him.",
  nxt=('loras-notes.html', 'share-loras-notes.jpg', "What Lora couldn't tell anyone", 'She got the same call.'),
  join=("Find out|how close they get.", "I&#x27;m Marvyn. I&#x27;ll email you the day The Monster on TV is out."),
  faq=[("Are Jonah's notes in the book?", "No. They're extras, set in the weeks before The Monster on TV begins. Nothing here gives away what happens on the ship.")]),
}
# where each player was when the call came (from "Meet the Cast" in the front of the book)
WALL = [('lora', 'Lora', 'Driving home. She hit the trash can.', 'Jan 26', 'Covered By Your Grace', 'ruled', 1),
        ('jonah', 'Jonah', 'On the side of a back road.', 'Feb 2', 'Rock Salt', 'kraft', 1),
        ('trianna', 'Trianna', "Told her friends. She wasn't supposed to.", 'Feb 9', 'Gochi Hand', 'sticky', 0),
        ('kelly', 'Kelly', 'Missed it. She was running the meeting.', 'Feb 16', 'Nothing You Could Do', 'napkin', 0),
        ('howie', 'Howie', 'Working on a launch pad.', 'Feb 23', 'Reenie Beanie', 'graph', 0),
        ('ruby', 'Ruby', 'Mid-sentence.', 'Mar 2', 'Homemade Apple', 'ruled', 0),
        ('two', 'The last two', "You'll meet them in the book.", 'Mar 9', 'Covered By Your Grace', 'kraft', 0)]

def torn(seed, w=100, amp=1.5):
    """clip-path with ripped top and bottom edges and nearly straight sides"""
    r = random.Random(seed); pts = []; tl, tr = r.uniform(0, 5), r.uniform(0, 5); n = 34
    for i in range(n + 1):
        x = i / n; pts.append(f'{x*100:.1f}% {tl+(tr-tl)*x+r.uniform(0, amp):.2f}%')
    for y in (30, 65): pts.append(f'{100-r.uniform(0, .9):.1f}% {y}%')
    bl, br = r.uniform(0, 4), r.uniform(0, 4)
    for i in range(n, -1, -1):
        x = i / n; pts.append(f'{x*100:.1f}% {100-(bl+(br-bl)*x+r.uniform(0, amp)):.2f}%')
    for y in (65, 30): pts.append(f'{r.uniform(0, .9):.1f}% {y}%')
    return 'polygon(' + ','.join(pts) + ')'

def note(who, i, n, tag='li'):
    c = CAST[who]; r = random.Random(f'{who}{i}'); rot = r.uniform(.6, 2.1) * (1 if i % 2 else -1)
    lines = ''.join(f'<span>{"<s>" if l[0]=="~" else ""}{html.escape(l.lstrip("~"), quote=False)}{"</s>" if l[0]=="~" else ""}</span>' for l in n['day'])
    f, t = n['night']
    return (f'<{tag} class="nt" style="--r:{rot:.2f}deg;--g:{FEEL[f]}"><div class="pp {n["paper"]}" style="clip-path:{torn(who+str(i))}"><p class="dy">{lines}</p></div>'
            f'<p class="ng"><i class="vh">In the dark: </i>{html.escape(t, quote=False)}</p></{tag}>')

NOTE_CSS = '''
.nt{position:relative;display:grid;list-style:none;transform:rotate(var(--r));filter:drop-shadow(0 10px 14px rgba(0,0,0,.5))}
.pp,.ng{grid-area:1/1}.pp{padding:1.5em 1.3em 1.45em;color:var(--ik);transition:filter .5s;font:var(--hs)/1.24 var(--hf),cursive}
.dy{margin:0}.dy span{display:block}.dy s{text-decoration-thickness:.09em}
.ng{position:relative;z-index:1;margin:0;align-self:center;padding:1.2em 1.1em;font:calc(var(--hs)*1.04)/1.2 var(--hf),cursive;color:var(--g);text-shadow:0 0 .5em color-mix(in srgb,var(--g) 65%,transparent),0 0 1.4em color-mix(in srgb,var(--g) 40%,transparent);opacity:0;transition:opacity .5s}
.dark .pp{filter:brightness(.13) saturate(.5)}.dark .dy{opacity:.22}.dark .ng{opacity:1;transition-delay:.18s}
.ruled{background:repeating-linear-gradient(#0000 0 1.5em,#8aa6c9aa 1.5em calc(1.5em + 1px)),#f8f3e4}
.sticky{background:linear-gradient(170deg,#ffeb9c,#f7dc74)}
.receipt{background:repeating-linear-gradient(90deg,#0000000a 0 1px,#0000 1px 5px),#f4f4f1}
.card{background:linear-gradient(#0000 2.9em,#d8566a99 2.9em calc(2.9em + 2px),#0000 calc(2.9em + 2px)),#fffdf6}
.graph{background:linear-gradient(#7fb0c955 1px,#0000 1px) 0 0/1em 1em,linear-gradient(90deg,#7fb0c955 1px,#0000 1px) 0 0/1em 1em,#f3f8f6}
.kraft{background:repeating-linear-gradient(3deg,#0000000b 0 2px,#0000 2px 7px),#cfa877}
.napkin{background:radial-gradient(#0000000d 1px,#0000 1.6px) 0 0/9px 9px,#f3eee6}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}'''.replace('.card{', '.pp.card{margin:0;border:0;border-radius:0;')

PAGE_CSS = '''
html{transition:background-color .6s}body{background:none}body:before{transition:opacity .8s;opacity:.35}
body:after{content:"";position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(90% 60% at 50% 0,#6b4a2a88,#0000 75%);transition:opacity .5s}
html.dark{background:#07050d}.dark:before{opacity:1}.dark:after{opacity:0}
article{padding-top:186px}h1{margin-top:0}
.lamp{position:absolute;left:50%;top:0;width:90px;height:170px;margin-left:-45px;padding:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
.lamp svg{display:block;width:100%;height:100%;overflow:visible}.lamp .gl{fill:#ffdf9a;filter:drop-shadow(0 0 16px #ffc65c) drop-shadow(0 0 44px #ffb347);transition:.4s}.dark .lamp .gl{fill:#2c2638;filter:none}
.lamp:focus-visible,.sw:focus-visible{outline:3px solid var(--gold);outline-offset:4px;border-radius:14px}
.hint{font-size:18px;color:var(--gold)}
.sw{font:700 17px Karla,sans-serif;min-height:52px;padding:14px 24px;border:0;border-radius:999px;background:#ffdf9a;color:#1d1408;cursor:pointer;box-shadow:0 8px 30px rgba(0,0,0,.55),0 0 40px #ffb34755}
.dark .sw{background:#251f33;color:#fbefd8;box-shadow:0 0 0 1.5px #fbefd844,0 8px 30px #000}
.sw.fx{position:fixed;left:50%;bottom:calc(18px + env(safe-area-inset-bottom,0px));transform:translate(-50%,90px);opacity:0;visibility:hidden;transition:transform .35s,opacity .35s,visibility .35s;z-index:20;white-space:nowrap}
.sw.fx.on{transform:translate(-50%,0);opacity:1;visibility:visible}
.notes{margin:44px 0 0;padding:0;display:grid;gap:34px}.nt{width:min(100%,500px)}.nt:nth-child(even of .nt){justify-self:end}
.aft{list-style:none;margin:-14px 0 0;font-size:16px}
.key{margin:34px 0 0;min-height:1.6em;opacity:0;visibility:hidden;transition:.5s}.dark .key{opacity:1;visibility:visible}
.wall{margin:18px 0 0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:18px 14px}
.wn{list-style:none;transform:rotate(var(--r));filter:drop-shadow(0 7px 9px rgba(0,0,0,.45));display:grid}.wn .pp{padding:24px 16px 22px;color:#2a2435;height:100%}.dark .wn .pp{filter:brightness(.72)}
.wn:last-child{grid-column:1/-1}.wn b{display:block;font:var(--s)/1.15 var(--f),cursive}.wn small{display:block;margin-top:6px;font:400 15px/1.35 Karla,sans-serif}.wn em{display:block;margin-top:8px;font:700 14px Karla,sans-serif}.wn a{color:inherit;text-decoration:none;display:contents}.wn a em{text-decoration:underline}
.nx{display:block;margin:26px 0 0;border-radius:22px;overflow:hidden;background:var(--ink-2);border:1px solid var(--line);color:var(--cream);text-decoration:none}.nx img{display:block;width:100%;height:auto}.nx span{display:block;padding:14px 16px 16px}.nx b{display:block;font:600 23px/1.2 Fraunces,Georgia,serif}.nx small{display:block;margin-top:4px;font-size:15px;color:var(--muted)}
@media (prefers-reduced-motion:reduce){.nt *,.nt,.sw,body,body:before,body:after{transition:none!important}}'''

JS = '''<script>(function(){var b=document.body,sw=document.querySelectorAll('.sw,.lamp'),fx=document.querySelector('.sw.fx'),ns=document.querySelector('.notes'),seen=true;
function set(d){b.classList.toggle('dark',d);document.documentElement.classList.toggle('dark',d);sw.forEach(function(s){s.setAttribute('aria-pressed',d);if(s.classList.contains('sw'))s.textContent=d?'Turn the light back on':'Turn off the light'});if(window.goatcounter&&goatcounter.count&&d&&!set.c){set.c=1;goatcounter.count({path:'lights-off-'+location.pathname.split('/').pop(),title:'Turned off the light',event:true})}}
sw.forEach(function(s){s.addEventListener('click',function(){set(!b.classList.contains('dark'))})});
function on(){var r=ns.getBoundingClientRect();fx.classList.toggle('on',r.top<innerHeight*.75&&r.bottom>innerHeight*.35)}addEventListener('scroll',on,{passive:true});addEventListener('resize',on);on()})();</script>'''

def wall(cur):
    out = ''
    for i, (k, nm, tx, d, f, p, op) in enumerate(WALL):
        rot = random.Random(k).uniform(.5, 2) * (1 if i % 2 else -1); live = op and k != cur
        inner = f'<div class="pp {p}" style="clip-path:{torn("w"+k)}"><b>{nm}</b><small>{html.escape(tx, quote=False)}</small><em>{"You are here" if k == cur else "Read the notes →" if op else d}</em></div>'
        out += f'<li class="wn" style="--r:{rot:.2f}deg;--f:\'{f}\';--s:{34*FONT[f]:.0f}px">' + (f'<a href="{CAST[k]["file"]}">{inner}</a>' if live else inner) + '</li>'
    return out

def page(who):
    c = CAST[who]; e = html.escape; url = 'https://marvynmylk.com/the-monster-on-tv/' + c['file']; img = 'https://marvynmylk.com/images/' + c['share']
    base = open(os.path.join(R, 'the-monster-on-tv', 'characters.html')).read()
    css = base[base.index(':root{'):base.index('/*trail*/')].replace('.card{', '.cardx{')
    goat = base[base.index('<script data-goatcounter'):]; goat = goat[:goat.index('</script>') + 9]
    signup_js = base[base.index("<script>\ndocument.querySelectorAll('form.signup')"):]; signup_js = signup_js[:signup_js.index('</script>') + 9]
    fams = '&'.join('family=' + f.replace(' ', '+') for f in FONT)
    author = {"@type": "Person", "name": "Marvyn Mylk", "url": "https://marvynmylk.com/about/"}
    ld = [{"@context": "https://schema.org", "@type": "Article", "headline": c['h1plain'], "description": c['desc'], "author": author, "image": img, "mainEntityOfPage": url, "about": {"@type": "Book", "name": "The Monster on TV", "author": author}},
          {"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in c['faq']]}]
    items = ''.join(note(who, i, n) + (f'<li class="aft">{n["after"]}</li>' if n.get('after') else '') for i, n in enumerate(c['notes']))
    faq = ''.join(f'<details><summary>{e(q, quote=False)}</summary><p>{e(a, quote=False)}</p></details>' for q, a in c['faq'])
    n = c['nxt']; hs = 31 * FONT[c['font']]
    return f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{e(c["title"], quote=False)}</title>
<meta name="description" content="{e(c["desc"])}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="mm:ending" content="book">
<meta name="mm:join-h" content="{c["join"][0]}">
<meta name="mm:join-p" content="{c["join"][1]}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Marvyn Mylk">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{e(c["h1plain"])}">
<meta property="og:description" content="{e(c["desc"])}">
<meta property="og:image" content="{img}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../images/profile.webp" type="image/webp">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@800&family=Fraunces:ital,opsz,wght@0,9..144,600;1,9..144,400&family=Karla:ital,wght@0,400;0,700;1,400&{fams}&display=swap" rel="stylesheet">
{"".join('<script type="application/ld+json">' + json.dumps(x) + "</script>" + chr(10) for x in ld)}<style>
{css}{NOTE_CSS}{PAGE_CSS}
</style>
</head>
<body style="--hf:'{c["font"]}';--hs:{hs:.1f}px;--ik:{c["ink"]}">
<main>
<article>
<button class="lamp" type="button" aria-pressed="false" aria-label="Turn off the light"><svg viewBox="0 0 90 170" aria-hidden="true"><path d="M45 0v92" stroke="#6a5f77" stroke-width="3"/><rect x="36" y="88" width="18" height="20" rx="4" fill="#8b7f99"/><path class="gl" d="M37 108c0 8-14 14-14 32a22 22 0 0 0 44 0c0-18-14-24-14-32z"/></svg></button>
<h1>{c["h1"]}</h1>
<p class="lede">{e(c["lede"], quote=False)}</p>
<p class="hint">{e(c["hint"], quote=False)}</p>
<button class="sw" type="button" aria-pressed="false">Turn off the light</button>
<ul class="notes">{items}</ul>
{c["colors"]}
<h2>Everyone got the call</h2>
<p>Where were they when the phone rang? One player's notes open every Tuesday until launch.</p>
<ul class="wall">{wall(who)}</ul>
<h2>{e(c["end_h"], quote=False)}</h2>
<p>{e(c["end_p"], quote=False)}</p>
<a class="nx" href="{n[0]}"><img src="../images/{n[1]}" alt="" width="1200" height="630" loading="lazy"><span><b>{e(n[2], quote=False)}</b><small>{e(n[3], quote=False)}</small></span></a>
<h2>Questions people ask</h2>
<div class="faq">{faq}</div>
<div class="fineprint"><p class="fine">The Monster on TV is a work of fiction. These notes are extras and don't appear in the book.</p></div>
</article>
</main>
<button class="sw fx" type="button" aria-pressed="false">Turn off the light</button>
{JS}
{goat}
</body>
</html>
'''

if __name__ == '__main__':
    for who, c in CAST.items():
        p = os.path.join(R, 'the-monster-on-tv', c['file']); open(p, 'w').write(page(who))
        subprocess.run([sys.executable, os.path.join(T, 'page_end.py'), p], check=True)
        s = open(p).read().replace(', "Written by human hands"', ''); open(p, 'w').write(s)   # that line is about the book, not these extras
