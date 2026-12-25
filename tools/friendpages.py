"""Unlisted promo pages for other authors (friends/*.html). Each one is made for one author to look at first.
They are left out of the menu, the site map, search (noindex) and the 'Keep going' feed until the author says yes.
Edit PAGES, then run: python3 tools/friendpages.py
Rules: every fact comes from the author's own pages or the book's listing. Never say Marvyn has read a book he hasn't.
No covers or photos until the author sends them; the drawings are ours."""
import os, html
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); e = html.escape

def hot(i, label, inner): return f'<g class="h" role="button" tabindex="0" data-i="{i}" aria-label="{e(label)}">{inner}</g>'

def live():   # a wall of studio screens around one empty capsule
    o = '<rect width="360" height="380" fill="#0b1420"/><path d="M0 300h360v80H0z" fill="#101d2c"/><ellipse cx="180" cy="322" rx="120" ry="18" fill="#17324a"/>'
    o += '<rect x="138" y="118" width="84" height="196" rx="42" fill="#123a52" stroke="#7fe3ff" stroke-width="3"/><path d="M156 150q0-18 16-22" stroke="#d6f7ff" stroke-width="4" fill="none" stroke-linecap="round"/>'
    o += '<g fill="#c9d3dc"><circle cx="180" cy="178" r="15"/><path d="M160 288v-62q0-24 20-24t20 24v62z"/></g><text x="180" y="252" text-anchor="middle" font-size="15" font-weight="700" fill="#0b1420">?</text>'
    spots = [(14, 30, 'camera 1'), (246, 30, 'camera 2'), (14, 128, 'camera 3'), (246, 128, 'camera 4'), (130, 22, 'the vote count')]
    pics = ['<path d="M34 78l14-26 10 16 8-10 14 20z" fill="#ff4d6d"/>', '<g fill="#ffd166"><circle cx="280" cy="58" r="8"/><circle cx="302" cy="58" r="8"/><path d="M268 84q12-20 24 0zM290 84q12-20 24 0z"/></g>',
            '<path d="M36 178q20-40 42 0" stroke="#7fe3ff" stroke-width="5" fill="none"/><circle cx="57" cy="152" r="6" fill="#7fe3ff"/>', '<path d="M296 182c-26-16-20-36-8-36 6 0 8 6 8 6s2-6 8-6c12 0 18 20-8 36z" fill="#ff4d6d"/>',
            '<g fill="#7fe3ff"><rect x="146" y="58" width="12" height="16"/><rect x="164" y="46" width="12" height="28"/><rect x="182" y="52" width="12" height="22"/><rect x="200" y="38" width="12" height="36"/></g>']
    for i, (x, y, l) in enumerate(spots):
        w = 100
        o += hot(i, l, f'<rect class="b" x="{x}" y="{y}" width="{w}" height="70" rx="8" fill="#1c3247" stroke="#46708f" stroke-width="2.5"/>{pics[i]}<circle class="r" cx="{x+w-12}" cy="{y+12}" r="4.5" fill="#ff4d6d"/>')
    return o

def house():   # a desert mansion at night, six lit windows
    o = '<rect width="360" height="380" fill="#2a0d18"/><circle cx="292" cy="62" r="30" fill="#f4c9a0"/><path d="M0 270q90-26 180-8t180-10v128H0z" fill="#5a1f22"/><path d="M0 318q120-20 360 0v62H0z" fill="#3b1318"/>'
    o += '<path d="M40 292V150l50-46 50 46v-22l40-44 40 44v22l50-46 50 46v142z" fill="#12060b"/><path d="M160 292v-46q0-20 20-20t20 20v46z" fill="#7a1024"/><circle cx="192" cy="264" r="2.6" fill="#f4c9a0"/>'
    o += '<g fill="#5a1f22"><path d="M18 316v-52h8v52zM10 292v-16h6v10h12v-16h6v22H10z"/></g>'
    for i, (x, y) in enumerate([(62, 160), (100, 160), (62, 222), (240, 160), (278, 160), (278, 222)]):
        o += hot(i, f'window {i+1}', f'<rect x="{x-9}" y="{y-9}" width="44" height="58" fill="transparent"/><rect class="b" x="{x}" y="{y}" width="26" height="40" rx="2" fill="#e8a13a" stroke="#f4c9a0" stroke-width="2"/><path d="M{x+13} {y}v40M{x} {y+20}h26" stroke="#12060b" stroke-width="2.5"/>')
    return o

def glass():   # a shattered pane: city on one side, the Wilds on the other
    o = '<defs><clipPath id="c"><rect x="24" y="24" width="312" height="332" rx="10"/></clipPath></defs><rect width="360" height="380" fill="#eaf3ee"/><g clip-path="url(#c)"><rect x="24" y="24" width="312" height="332" fill="#bfe3dc"/><circle cx="240" cy="96" r="30" fill="#ff7a4d"/>'
    o += '<g fill="#0f4a45"><path d="M24 356V210l22-44 22 44 16-30 24 48 14-24 30 56v96z"/></g><g fill="#2d6f86"><path d="M176 356V190h30v-40h26v64h20V118h30v96h22v-50h32v192z"/></g><g fill="#eaf3ee"><path d="M262 134h10v8h-10zM262 154h10v8h-10zM214 170h8v8h-8zM314 184h8v8h-8zM190 214h8v8h-8z"/></g></g>'
    P = [('24,24 180,24 168,178', 'top left shard'), ('180,24 336,24 336,130 168,178', 'top right shard'), ('24,24 168,178 24,236', 'left shard'), ('336,130 336,356 236,356 168,178', 'right shard'), ('24,236 168,178 236,356 24,356', 'bottom shard')]
    for i, (p, l) in enumerate(P): o += hot(i, l, f'<polygon class="b" points="{p}" fill="#ffffff" fill-opacity=".5" stroke="#ffffff" stroke-width="5" stroke-linejoin="round"/>')
    return o

def city():   # the last flying city at sunset
    o = '<rect width="360" height="380" fill="#f08a4b"/><rect width="360" height="110" fill="#c9503f"/><circle cx="84" cy="150" r="44" fill="#ffd9a0"/><g fill="#ffb27a"><ellipse cx="60" cy="330" rx="110" ry="22"/><ellipse cx="270" cy="352" rx="140" ry="26"/><ellipse cx="320" cy="300" rx="70" ry="13"/></g>'
    o += '<path d="M44 232h272l-44 44-40 8-22 34-26-26-50 2-46-20z" fill="#3a1a3a"/><g fill="#54254f"><path d="M60 232v-52h34v52zM98 232V140l20-24 20 24v92zM142 232v-70h30v70zM176 232V96l18-40 18 40v136zM216 232v-86h34v86zM254 232v-60h42v60z"/></g><path d="M194 56V34" stroke="#3a1a3a" stroke-width="3"/>'
    for i, (x, y) in enumerate([(77, 204), (118, 158), (157, 190), (194, 118), (233, 172), (275, 198)]):
        o += hot(i, f'lit window {i+1}', f'<circle cx="{x}" cy="{y}" r="19" fill="transparent"/><rect class="b" x="{x-8}" y="{y-11}" width="16" height="22" rx="8" fill="#ffd9a0" stroke="#3a1a3a" stroke-width="2"/>')
    return o

PAGES = [
 dict(f='lucia-de-la-cal', who='Lucía De La Cal', first='Lucía', book='LIVE', kind='A finished dark sci-fi serial, free to read online. For adults.',
  hook='Win the audience or fight for your life on camera.', tap='Tap a screen.', art=live, bg='#0b1420', ink='#eaf6fc', hot='#7fe3ff', btn='#ff4d6d', btnink='#1a0308', font="Chakra Petch", w='700',
  facts=['It’s 2035, and <b>Live</b> has turned justice into a show. The contestants are people who were sentenced for a crime.', 'You stay safe by winning people over on social media. If you can’t, you fight, and that’s broadcast too.', 'Rebecca is the newest contestant. She used to be a ballet dancer, and she expected a prison cell.', 'Then there’s Reese, a self-made pop star who offers her an alliance. It gets complicated.', 'Millions of people are watching, and popularity scores decide who stays.'],
  like=['The Hunger Games, but the crowd has phones', 'Black Mirror', 'Alliances you shouldn’t trust, and a romance in the middle of one'],
  start=[('Start reading LIVE', 'https://luciasdystopia.substack.com/p/live'), ('It’s on Royal Road too', 'https://www.royalroad.com/fiction/102580/live')],
  lst=('Get Lucía’s next chapters', 'Lucía is posting a new serial now called Obedience, about a woman living under an AI that makes everybody’s decisions.', 'https://luciasdystopia.substack.com/'),
  why='I wrote a novel about a reality show where America votes on who stays. Then I found somebody who’d already finished one where the vote can kill you.', note='Royal Road lists graphic violence and sexual content, 18 and up.'),
 dict(f='katie-alyx', who='Katie Alyx', first='Katie', book='Reality', kind='A reality TV horror novel. For adults.',
  hook='Big Brother meets Paranormal Activity.', tap='Tap a window.', art=house, bg='#2a0d18', ink='#fdeee0', hot='#f0a93c', btn='#f0a93c', btnink='#23090f', font='Rubik', w='800',
  facts=['The show is called <b>Shut In</b>. Six contestants, six weeks, one mansion in the Mojave Desert.', 'There are cameras everywhere, all day and all night.', 'Every contestant gets cast as a character from a horror movie.', 'Sydney Monroe is a former child star whose career fell apart. She gets cast as the Final Girl.', 'The scares are supposed to be staged. Then they aren’t.', 'The crew disappears, and the doors lock.'],
  like=['Big Brother, if the house hated you', 'Reality TV from the 2000s', 'Final girls'],
  start=[('Find it on Katie’s site', 'https://katiealyx.com/'), ('Paperback at Barnes & Noble', 'https://www.barnesandnoble.com/w/reality-katie-alyx/1150459374')],
  lst=('Get a free story from Katie', 'Join Katie’s email list and you get Uncovered, a psychological horror short story.', 'https://katiealyx.com/'),
  why='I grew up making my family play Big Brother in the backyard, and I wrote a novel about a reality show in space. A haunted Big Brother house is exactly my kind of trouble.', note='Katie’s other books include explicit dark romance, so check the notes on each one.'),
 dict(f='cb-mason', who='CB Mason', first='CB', book='Shattered', kind='Book one of the Forged series. Young adult dystopian sci-fi.',
  hook='Everybody tells her she’s safe now. Her memories say something else.', tap='Tap a piece of the glass.', art=glass, bg='#eaf3ee', ink='#0c2f2d', hot='#b93a10', btn='#0f4a45', btnink='#ffffff', font='Archivo', w='800',
  facts=['It’s 2134, in what’s left of the Pacific Northwest.', 'After her family dies, 14-year-old Tessa Wright leaves the Wilds for Bannock, a high-tech capital city that promises everybody safety.', 'Her therapy sessions feel strange. The Elite students are a little too perfect.', 'Isaiah becomes a friend. Zeke seems to know something about her.', 'Her memories come back in pieces, and they don’t match what she’s been told.'],
  like=['The Hunger Games and Divergent', 'A government that says it’s keeping you safe', 'Girls who won’t be used by either side'],
  start=[('Get Shattered', 'https://bookshop.org/p/books/shattered-cb-mason/7cf2c278d81e5bc7'), ('Signed copies from CB', 'https://bycbmason.com')],
  lst=('Get CB’s letters', 'Subscribers get free companion stories from the Forged world. Book two, Merged, came out in August 2026, and book three is planned for 2027.', 'https://cbmason.substack.com/'),
  why='I wrote about a young woman the whole country is deciding whether to fear. Tessa has two sides trying to decide who she gets to be. I think their readers would get along.', note=''),
 dict(f='michael-g-williams', who='Michael G. Williams', first='Michael', book='A Fall in Autumn', kind='Sci-fi noir. Book one of The Flying City of Autumn, and it works on its own.',
  hook='A broke detective. The last great flying city. One more job.', tap='Tap a lit window.', art=city, bg='#3a1a3a', ink='#fff0dd', hot='#ffb27a', btn='#ffd9a0', btnink='#2a102a', font='Limelight', w='400',
  facts=['It’s the year 9172, and Autumn is the last of the great flying cities.', 'Valerius Bakhoum is a private eye who is out of money and nearly out of steam.', 'A mysterious stranger shows up with a job.', 'The case starts digging up things the city buried a long time ago.', 'It won the 2020 Manly Wade Wellman Award, for science fiction and fantasy by North Carolina writers.', 'There’s a second one, New Life in Autumn, if you don’t want to leave.'],
  like=['Old detective movies', 'Big strange cities in the sky', 'Queer sci-fi by a Southern writer'],
  start=[('Get A Fall in Autumn', 'https://falstaffbooks.com/catalog/a-fall-in-autumn/'), ('See all of Michael’s books', 'https://michaelgwilliamsbooks.com')],
  lst=('Get Michael’s monthly email', 'It has book news, exclusive stories and where to find Michael at conventions. Michael also co-hosts Arcane Carolinas, a podcast about the myths and legends of the Carolinas.', 'https://michaelgwilliamsbooks.com'),
  why='I’m a queer Southern writer who put a Huntsville girl on a flying saucer. Michael got there first with a whole flying city.', note=''),
]

CSS = """*{box-sizing:border-box}html{background:var(--bg)}body{margin:0;background:var(--bg);color:var(--ink);font:400 18px/1.55 Karla,"Helvetica Neue",Arial,sans-serif;overflow-x:hidden}
.pv{margin:0;padding:12px 20px;background:var(--ink);color:var(--bg);font-size:15.5px;line-height:1.4;text-align:center}
main{max-width:1000px;margin:0 auto;padding:0 20px 56px}a{color:var(--hot)}p{margin:0 0 14px}
.top{display:grid;gap:22px;padding-top:26px}h1{margin:0;font:var(--w) clamp(52px,14vw,92px)/.95 var(--f),Impact,sans-serif;text-wrap:balance}
.by{margin:10px 0 0;font-size:20px}.hook{margin:16px 0 0;font-size:23px;line-height:1.3;font-weight:700;color:var(--hot)}.kind{margin:10px 0 0;font-size:16.5px}
.scene svg{display:block;width:100%;height:auto;border-radius:18px}.h{cursor:pointer;outline:none}.h .b{transition:opacity .25s,stroke .25s}.h:focus-visible .b,.h:hover .b{stroke:#fff}.h.on .b{stroke:#fff;stroke-width:5}.h.seen:not(.on) .b{opacity:.62}
.say{min-height:112px;margin:14px 0 0;font-size:19px;line-height:1.45}.say b{color:var(--hot)}
h2{margin:44px 0 10px;font:var(--w) clamp(26px,7vw,36px)/1.1 var(--f),Impact,sans-serif}ul{margin:0;padding:0;list-style:none}li{padding:11px 0;border-top:1px solid color-mix(in srgb,var(--ink) 25%,transparent)}
.go{display:flex;flex-wrap:wrap;gap:12px;margin:18px 0 0}.go a{display:inline-flex;align-items:center;min-height:50px;padding:12px 20px;border-radius:12px;font-weight:700;text-decoration:none;border:2px solid var(--btn);color:var(--ink)}.go a:first-child{background:var(--btn);color:var(--bi)}
.r{animation:b 1.4s steps(2) infinite}@keyframes b{50%{opacity:.2}}a:focus-visible{outline:3px solid var(--hot);outline-offset:3px}.me{max-width:640px}.sm{font-size:15px}
@media(min-width:800px){.top{grid-template-columns:1fr 1fr;align-items:center;gap:44px;padding-top:44px}.two{display:grid;grid-template-columns:1fr 1fr;gap:44px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}"""
JS = """(function(){var F=%s,say=document.getElementById('say'),H=[].slice.call(document.querySelectorAll('.h'));function go(g){H.forEach(function(x){x.classList.remove('on')});g.classList.add('on','seen');say.innerHTML=F[+g.dataset.i]}H.forEach(function(g){g.addEventListener('click',function(){go(g)});g.addEventListener('keydown',function(k){if(k.key==='Enter'||k.key===' '){k.preventDefault();go(g)}})})})()"""

def build(d, preview=True):
    import json
    btn = ''.join(f'<a href="{e(u)}">{e(t)}</a>' for t, u in d['start'])
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{e(d['book'])} by {e(d['who'])} | Marvyn Mylk</title>
<meta name="description" content="{e(d['book'])} by {e(d['who'])}. {e(d['hook'])}">
<meta name="robots" content="noindex,nofollow">
<meta name="mm:ending" content="own">
<link rel="icon" href="../images/profile.webp" type="image/webp">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family={d['font'].replace(' ', '+')}:wght@{d['w']}&family=Karla:wght@400;700&display=swap" rel="stylesheet">
<style>:root{{--bg:{d['bg']};--ink:{d['ink']};--hot:{d['hot']};--btn:{d['btn']};--bi:{d['btnink']};--f:"{d['font']}";--w:{d['w']}}}
{CSS}</style>
</head>
<body>
<p class="pv">Hi {e(d['first'])}. This is a draft I made for you. It isn’t in my menu or in search, and I won’t share it unless you say yes.</p>
<main>
<div class="top"><div><h1>{e(d['book'])}</h1><p class="by">by {e(d['who'])}</p><p class="hook">{e(d['hook'])}</p><p class="kind">{e(d['kind'])}</p><div class="go">{btn}</div></div>
<div class="scene"><svg viewBox="0 0 360 380" role="group" aria-label="{e(d['tap'])}" font-family="Karla,sans-serif">{d['art']()}</svg><p class="say" id="say" aria-live="polite">{e(d['tap'])}</p><noscript><ul>{''.join(f'<li>{x}</li>' for x in d['facts'])}</ul></noscript></div></div>
<div class="two"><section><h2>Pick it up if you like</h2><ul>{''.join(f'<li>{e(x)}</li>' for x in d['like'])}</ul>{f'<p class="sm" style="margin-top:12px">{e(d["note"])}</p>' if d['note'] else ''}</section>
<section><h2>{e(d['lst'][0])}</h2><p>{e(d['lst'][1])}</p><div class="go"><a href="{e(d['lst'][2])}">Join the list</a></div></section></div>
<section class="me"><h2>Why it’s on my site</h2><p>{e(d['why'])}</p><p>I haven’t read it yet, so this isn’t a review. Everything here comes from {e(d['first'])}’s own pages and the book’s listing.</p><p class="sm">I’m <a href="../about/">Marvyn Mylk</a>. My novel, <a href="../the-monster-on-tv/">The Monster on TV</a>, comes out March 9, 2027.</p></section>
</main>
<script>{JS % json.dumps(d['facts'], ensure_ascii=False)}</script>
<script data-goatcounter="https://marvynmylk.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
"""
if __name__ == '__main__':
    os.makedirs(R + '/friends', exist_ok=True)
    for d in PAGES: open(f"{R}/friends/{d['f']}.html", 'w').write(build(d)); print('friends/' + d['f'] + '.html')
