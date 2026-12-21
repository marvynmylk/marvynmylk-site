"""Build articles/closest-reality-tv-votes.html from tools/realityvotes.json.
After a finale: add one line to the JSON (season|name or year|winner|other finalists|votes[|tiebreak]),
update "checked", then run: python3 tools/realityvotes.py
Every count, table, chart dot and trivia question on the page is worked out from that file."""
import json, html, os, subprocess, sys
T = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(T)
OUT = 'articles/closest-reality-tv-votes.html'
URL = 'https://marvynmylk.com/' + OUT
D = json.load(open(T + '/realityvotes.json'))
e = html.escape

def rows(key):
    out = []
    for line in D[key]:
        p = line.split('|'); v = [int(x) for x in p[4].split('-')]
        names = [p[2]] + p[3].split(', ')
        assert len(names) == len(v), line
        title = (f'Survivor: {p[1]}' if p[1] and p[0] != '50' else f'Survivor {p[0]}') if key == 'survivor' else f'Big Brother {p[0]}'
        out.append(dict(id=('s' if key == 'survivor' else 'b') + p[0], n=int(p[0]), t=title, y=p[1], names=names, v=v, tb=len(p) > 5, m=v[0] - v[1]))
    return out
S, B = rows('survivor'), rows('bigbrother'); ALL = S + B
one = [x for x in ALL if x['m'] <= 1]; tie = [x for x in ALL if x['m'] == 0]; una = [x for x in ALL if x['v'][0] == sum(x['v'])]
s1, b1 = [x for x in S if x['m'] <= 1], [x for x in B if x['m'] <= 1]
assert len(tie) == 1 and tie[0]['id'] == 's36'
def vote(x): return '–'.join(map(str, x['v'])) + (', then a tiebreaker' if x['tb'] else '')
def tr(x):
    return (f'<tr><th scope="row">{e(x["t"])}</th><td><b>{e(x["names"][0])}</b> beat {e(" and ".join(x["names"][1:]))}</td>'
            f'<td><button type="button" data-go="{x["id"]}" aria-label="Count {e(x["t"])} on the wall">{vote(x).replace(", then a tiebreaker", "*")}</button></td></tr>')
def table(xs, cap): return f'<table class="vt"><caption>{cap}</caption><thead><tr><th scope="col">Season</th><th scope="col">Result</th><th scope="col">Jury vote</th></tr></thead><tbody>{"".join(map(tr, xs))}</tbody></table>'

# dots: one per season, stacked by winning margin
cols = ''
for m in range(0, max(x['m'] for x in ALL) + 1):
    dots = ''.join(f'<button type="button" class="{x["id"][0]}" data-go="{x["id"]}" title="{e(x["t"])}: {vote(x)}" aria-label="{e(x["t"])}, {vote(x)}"></button>' for x in ALL if x['m'] == m)
    cols += f'<div class="cl"><div class="st">{dots}</div><span>{"Tie" if m == 0 else m}</span></div>'

faq = [
 ('What was the closest final vote in Survivor history?', 'Survivor: Ghost Island in 2018. The jury split 5–5 between Wendell Holland and Domenick Abbate, the only tie in the show\'s history. Third-place finalist Laurel Johnson cast the deciding vote for Wendell.'),
 ('How many Survivor winners won by one vote?', f'{len(s1) - 1} winners won the jury by a single vote, and Wendell Holland won on a tiebreaker. That\'s {len(s1)} of the first {len(S)} seasons.'),
 ('What was the closest Big Brother US finale?', f'{len(b1)} seasons were decided by one vote. Seasons 5, 6, 12 and 13 ended 4–3. Seasons 18, 19 and 20 ended 5–4.'),
 ('Who lost Big Brother by one vote twice?', 'Paul Abrahamian. He lost 5–4 to Nicole Franzel in season 18 and 5–4 to Josh Martinez in season 19.'),
 ('Who has won a unanimous jury vote?', f'It has happened {len(una)} times. On Survivor: ' + ', '.join(x['names'][0] for x in una if x['id'][0] == 's') + '. On Big Brother US: ' + ', '.join(x['names'][0] for x in una if x['id'][0] == 'b') + '.'),
]
ld = json.dumps({"@context": "https://schema.org", "@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in faq]}, ensure_ascii=False)
data = json.dumps([[x['id'], x['t'], x['names'], x['v'], int(x['tb'])] for x in ALL], ensure_ascii=False, separators=(',', ':'))
opts = lambda xs: ''.join(f'<option value="{x["id"]}">{e(x["t"])}{" (" + x["y"] + ")" if x["id"][0] == "b" else ""}</option>' for x in reversed(xs))
desc = f'Every Survivor and Big Brother US jury vote in one place. {len(one)} of {len(ALL)} seasons came down to a single vote. Count them yourself, flip a vote and play the trivia.'

CSS = open(T + '/realityvotes.css').read(); JS = open(T + '/realityvotes.js').read()
page = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>The closest votes in reality TV history: every Survivor and Big Brother jury vote | Marvyn Mylk</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{URL}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="mm:ending" content="book">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Marvyn Mylk">
<meta property="og:url" content="{URL}">
<meta property="og:title" content="The closest votes in reality TV">
<meta property="og:description" content="Count the votes one by one. Then flip one and change who won.">
<meta property="og:image" content="https://marvynmylk.com/images/share-closest-votes.jpg">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="../images/profile.webp" type="image/webp">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@800&family=Fraunces:opsz,wght@9..144,600&family=Karla:ital,wght@0,400;0,700;1,400&display=swap" rel="stylesheet">
<script type="application/ld+json">{ld}</script>
<style>
{CSS}</style>
</head>
<body>
<main>
<article>
<h1>The closest votes in <b>reality TV</b></h1>
<p class="lede">{len(one)} of {len(ALL)} Survivor and Big Brother seasons came down to a single vote. Pick one and count it like election night. Then flip a vote and see who could've won.</p>
<p class="sp">Spoilers for every season, all the way through Survivor {S[-1]['n']} and Big Brother {B[-1]['n']}.</p>

<section class="wall" id="wall" aria-label="Vote counting wall">
<div class="top"><label for="pick">Season</label><select id="pick"><optgroup label="Survivor">{opts(S)}</optgroup><optgroup label="Big Brother US">{opts(B)}</optgroup></select><button type="button" class="big" aria-pressed="false">Big screen</button></div>
<div class="fav" role="group" aria-label="Famous close votes"><button type="button" data-go="s36">The tie</button><button type="button" data-go="b19">Paul loses again</button><button type="button" data-go="s1">The first one</button><button type="button" data-go="s13">Yul vs. Ozzy</button></div>
<h2 class="wt"></h2>
<div class="cands"></div>
<p class="call" role="status"></p>
<div class="acts2"><button type="button" class="next">Count a vote</button><button type="button" class="all">Count them all</button><button type="button" class="share">Send this one</button></div>
</section>
<p class="fine wn">The totals are real. The order is mine, because the show saves the good ones for last too.</p>

<h2>How close was every final vote?</h2>
<p>Each dot is a season. Farther left means closer. Tap a dot to count it on the wall.</p>
<div class="key"><span style="--k:#f3b37a">Survivor</span><span style="--k:#8ec5ff">Big Brother US</span></div>
<div class="dots">{cols}</div>
<p class="ax">Votes between the winner and second place</p>

<h2>Call the race</h2>
<p>Ten questions, made fresh from {len(ALL)} real finales every time you play.</p>
<section class="quiz" id="quiz" aria-label="Reality TV vote trivia"><button type="button" class="go2">Start</button></section>

<h2>The {len(one)} closest jury votes</h2>
{table(sorted(one, key=lambda x: (x['m'], sum(x['v']) * -1, x['id'][0] != 's', x['n'])), 'Seasons where one vote decided the winner')}
<p class="fine">*The jury tied 5–5. Laurel Johnson, who finished third, broke the tie for Wendell Holland.</p>

<h2>When the audience votes, it gets closer</h2>
<p>A jury is a handful of people. These were decided by the public, and they came down to about one point or less.</p>
<div class="pv">
<div><b>0.54 points</b><p><strong>I'm a Celebrity (UK), 2020.</strong> Giovanna Fletcher 50.27%, Jordan North 49.73%.</p></div>
<div><b>0.56 points</b><p><strong>American Idol, 2003.</strong> Ruben Studdard 50.28%, Clay Aiken 49.72%, from more than 24 million votes.</p></div>
<div><b>1.03 points</b><p><strong>Big Brother (UK), 2026.</strong> Rochelle 37.65%, Twinks 36.62%, with six finalists splitting the vote.</p></div>
</div>
<p>Not sure which shows let you vote? <a href="how-audience-voting-works-on-reality-tv.html">Here's who really decides on each one</a>.</p>

<h2>What if one vote decided whether you got to stay?</h2>
<div class="bk1"><a class="cv" href="../the-monster-on-tv/"><img src="../images/the-monster-on-tv-cover.jpg" alt="The Monster on TV book cover" width="780" height="1245" loading="lazy"></a>
<div><p>I'm Marvyn, and I wrote a novel about that. In <a href="../the-monster-on-tv/">The Monster on TV</a>, eight players live on a flying saucer in orbit, and every round America votes on who stays.</p>
<p>Lora's eyes glow with every feeling she has, live on camera, so she can't even hide how she feels about it.</p>
<p><a class="cta" href="../the-monster-on-tv/would-america-save-you.html">Would America save you?</a></p></div></div>

<h2>Every final vote</h2>
<details class="full"><summary>All {len(S)} Survivor jury votes</summary>{table(S, 'Survivor (US) final jury votes, season 1 to ' + str(S[-1]['n']))}</details>
<details class="full"><summary>All {len(B)} Big Brother US jury votes</summary>{table(B, 'Big Brother (US) final jury votes, season 2 to ' + str(B[-1]['n']))}<p class="fine">Season 1 isn't here because viewers picked the winner that year, not a jury.</p></details>

<h2>Questions people ask</h2><div class="faq">
{''.join(f'<details><summary>{e(q, quote=False)}</summary><p>{e(a, quote=False)}</p></details>' for q, a in faq)}
</div>

<div class="fineprint"><p class="fine">Last checked {D['checked']}. Jury votes: Wikipedia's season tables for <a href="https://en.wikipedia.org/wiki/Survivor_(American_TV_series)">Survivor</a> and <a href="https://en.wikipedia.org/wiki/Big_Brother_(American_TV_series)">Big Brother</a>, checked against <a href="https://www.goldderby.com/gallery/survivor-winners-list/">Gold Derby</a> and <a href="https://screenrant.com/big-brother-every-jury-vote-result-seasons-list/">Screen Rant</a>, with <a href="https://www.tvline.com/2348859/survivor-51-finale-recap-episode-13-sharonda-wins/">TVLine</a> for Survivor 51 and <a href="https://www.tvinsider.com/1294447/who-won-big-brother-2026-season-28-rick-devens-finale-recap/">TV Insider</a> for Big Brother 28. Public votes: <a href="https://huffingtonpost.co.uk/entry/im-a-celebrity-2020-voting-figures-final_uk_5fd87dcbc5b690d5d306ec3f">HuffPost UK</a>, <a href="https://www2.ljworld.com/news/2003/may/22/ruben_wins_idol/">Lawrence Journal-World</a> and <a href="https://www.tvzoneuk.com/post/bigbrother-finalvotingpercentages-2026">TV Zone UK</a>. Fan-made. Not connected to these shows or the networks that air them.</p></div>
</article>
</main>
<script>var RV={data};
{JS}</script>
<script data-goatcounter="https://marvynmylk.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
'''
open(os.path.join(R, OUT), 'w').write(page)
subprocess.run([sys.executable, T + '/page_end.py', os.path.join(R, OUT)], check=True)
print(len(ALL), 'seasons,', len(one), 'by one vote,', len(una), 'unanimous')
