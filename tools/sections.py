"""Builds the section pages (elections/, good-to-know/, reality-tv/, reading/, games/) from the page list in
tools/more.py. Run after adding pages: python3 tools/sections.py. Your Town uses the Explore hub, which has the map.
Any page in a section that isn't named in a shelf below lands in the section's last shelf, so nothing gets lost."""
import os, sys, html, json, subprocess
T = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(T); sys.path.insert(0, T)
import more
A = 'articles/'; M = 'the-monster-on-tv/'
SHELVES = {
    'elections': [
        ('The big picture', [A+'alabama-polling-places-100-votes-or-fewer-2026.html', A+'alabama-governor-2026-tuberville-jones-county-results.html', A+'alabama-voter-report-2026.html', A+'is-alabama-turning-blue.html', A+'jones-won-no-democrat-ran-alabama-2026.html', A+'alabama-voters-who-stayed-home-2024.html', A+'did-your-county-move-left-alabama-2026.html']),
        ('Close races', [A+'alabama-closest-polling-places-2026.html', A+'madison-county-closest-polling-places-2026.html', A+'mobile-county-closest-polling-places-2026.html', A+'baldwin-county-closest-polling-places-2026.html', 'play/how-close-alabama-2026.html', 'districts/alabama-senate-district-7.html', 'districts/alabama-house-district-8.html', 'districts/alabama-house-district-21.html', 'districts/alabama-house-district-25.html', 'districts/alabama-house-district-10.html', A+'alabama-5th-congressional-district-2026.html']),
        ('The people who ran', ['people/%s.html' % n for n in ('doug-jones', 'tommy-tuberville', 'jared-sluss', 'marilyn-lands', 'allison-montgomery', 'andrew-sneed', 'dale-strong', 'tim-wadsworth', 'forrest-satterfield', 'janine-jordan', 'rex-reynolds', 'patrick-johnson', 'phillip-rigsby', 'sam-givhan', 'aaron-thomas')]),
        ('Tennessee', ['guides/tennessee-marriage-bill-hb41.html', A+'tennessee-governor-2026-blackburn-green.html', 'districts/tennessee-senate-district-31.html', 'people/jerri-green.html', 'people/marsha-blackburn.html']),
        ('Change how we vote', ['guides/want-early-voting-do-this.html', 'guides/early-voting-in-alabama.html']),
        ('More numbers', None)],
    'know': [
        ('Voting, and running', ['guides/how-to-vote-in-alabama.html', 'guides/early-voting-in-alabama.html', 'guides/alabama-election-dates-2027-2028.html', A+'who-represents-your-alabama-county.html', A+'alabama-county-map.html', A+'how-to-run-for-office-in-alabama.html']),
        ('Health insurance', [A+'alabama-small-business-health-insurance-options.html', A+'alabama-universal-healthcare-small-business.html', A+'universal-healthcare-small-business.html']),
        ('Family', None)],
    'reality': [
        ('Who gets to decide', [A+'closest-reality-tv-votes.html', A+'how-audience-voting-works-on-reality-tv.html', M+'reality-check.html']),
        ('Play along', [A+'reality-show-simulator.html', A+'big-brother-simulator.html', A+'survivor-simulator.html', A+'traitors-simulator.html', A+'which-reality-contestant-are-you.html', A+'reality-shows-you-have-watched.html', A+'reality-tv-bingo.html', A+'how-to-play-big-brother-at-home.html', A+'reality-game-planner.html']),
        ('A reality show in orbit', [M+'index.html', 'books/the-monster-on-tv.html', M+'reality-check-game.html', M+'would-america-save-you.html', M+'characters.html', M+'novus.html']),
        ('Read it instead', [A+'books-for-reality-tv-fans.html', A+'book-club-books-for-reality-tv-fans.html']),
        ('More', None)],
    'books': [
        ('Find your next one', [A+'what-book-should-i-give-a-friend.html', A+'space-books-for-people-who-dont-read-sci-fi.html', A+'books-for-reality-tv-fans.html', A+'books-for-anyone-who-grew-up-different.html', A+'novels-set-in-huntsville-alabama.html', 'books/a-promised-land.html']),
        ('Books like your favorite', [A+'books-like-1984.html', A+'dystopian-romance-books.html', A+'books-like-divergent.html', A+'books-like-red-rising.html', A+'books-like-the-giver.html', A+'books-like-the-handmaids-tale.html', A+'books-like-dungeon-crawler-carl.html', A+'books-like-the-hunger-games-for-adults.html']),
        ('Books like the movies', [A+'books-like-k-pop-the-debut.html', A+'books-like-sunrise-on-the-reaping.html', A+'books-like-children-of-blood-and-bone.html', A+'books-like-not-alone-movie.html']),
        ('Read it with people', [A+'how-to-host-a-book-swap-party.html', A+'book-club-books-for-reality-tv-fans.html', M+'book-club.html', A+'school-books-you-really-read.html']),
        ('Write your own', ['no-takebacks/index.html', A+'how-to-finish-writing-a-book.html', A+'have-your-own-gravity.html']),
        ('More', None)],
    'play': [
        ('Survive the vote', [M+'reality-check-game.html', M+'would-america-save-you.html', M+'pop.html']),
        ('Quizzes', [A+'which-reality-contestant-are-you.html', A+'huntsville-space-quiz.html', A+'what-book-should-i-give-a-friend.html']),
        ('Check your list', [A+'alabama-counties-you-have-been-to.html', A+'alabama-places-you-have-been-to.html', A+'school-books-you-really-read.html', A+'reality-shows-you-have-watched.html']),
        ('With friends', [A+'reality-show-simulator.html', A+'traitors-simulator.html', A+'reality-tv-bingo.html', A+'how-to-play-big-brother-at-home.html', A+'reality-game-planner.html', 'no-takebacks/index.html']),
        ('More', None)],
}
SHARE = {k: f'share-section-{k}.jpg' for k in SHELVES}   # drawn by tools/thumbs.js
TITLE = {'elections': 'Alabama and Tennessee election results', 'know': 'Voting, health insurance and family, explained', 'reality': 'Reality TV votes, games and quizzes', 'books': 'Book lists, book clubs and my novels', 'play': 'Free games and quizzes'}
CSS = '''
:root{--ink:#16121f;--ink-2:#1f1a2b;--line:rgba(251,239,216,.14);--cream:#fbefd8;--muted:#bdb4c7;--grad:linear-gradient(90deg,#c9a7e8,#e8a3c3 55%,#f3b37a)}
*{box-sizing:border-box}html{background:var(--ink)}
body{margin:0;background:var(--ink);color:var(--cream);font:400 18px/1.65 "Karla","Helvetica Neue",Arial,sans-serif}
.endw{max-width:680px;margin:40px auto 0;padding:0 20px}
.fineprint{margin:34px 0 0;font-size:13.5px;color:var(--muted)}
'''
def card(x):
    return (f'<a class="mm-card" data-p="{x["p"]}" href="../{x["p"]}"><span class="mm-pic"><img src="../{more.thumb(x["i"])}" alt="" loading="lazy" width="720" height="378"></span>'
            f'<b>{html.escape(x["t"])}</b><small>{html.escape(x["b"])}</small></a>')

def showcase(by):
    """Marvyn's own books at the top of the Books page, with the Monster pages under their book."""
    inside = ''.join(card(dict(by[p], t=n)) for p, n in more.MONSTER if p in by and p != M + 'index.html')
    return f'''<section class="mm-bk mon"><div class="top"><button type="button" class="b3" aria-label="Watch her eyes"><span class="b3in"><img src="../images/the-monster-on-tv-cover.jpg" alt="The Monster on TV by Marvyn Mylk" width="780" height="1245"><i class="ey"></i><i class="ey r"></i></span></button>
<div class="tx"><h2>The Monster on TV</h2><p>Some people are born with eyes that glow with whatever they're feeling. Lora is one of them, and she goes on the biggest reality show in America.</p><p class="mood" aria-live="polite">Tap the cover. Watch her eyes.</p><p class="when">Out March 9, 2027.</p><div class="bt"><a href="../the-monster-on-tv/">Go inside the book</a><button type="button" data-open="monster">Tap through the story</button></div></div></div>
<h3>Inside The Monster on TV</h3><div class="tr">{inside}</div></section>
<section class="mm-bk pur"><div class="top"><span class="b3"><span class="b3in"><img src="../images/purple-south-cover.jpg" alt="The Purple South by Marvyn Mylk" width="520" height="830"></span></span>
<div class="tx"><h2>The Purple South</h2><p>They say your vote doesn't matter down here. States flip all the time. This book shows how.</p><p class="when">Fall 2027.</p><div class="bt"><a href="../books/#purple">See the book</a></div></div></div></section>'''

def build(k, n, u, d, c, ink):
    P = more.all_pages(); by = {x['p']: x for x in P}; used = set(); out = ''
    named = {p for _, ps in SHELVES[k] if ps for p in ps}
    if k == 'books': out = showcase(by); named |= set(dict(more.MONSTER))
    out += f'<section><h2>Just added</h2><div class="tr">{"".join(card(x) for x in more.newest(k, 6))}</div></section>'   # always the latest, whatever the shelves below say
    for i, (name, ps) in enumerate(SHELVES[k]):
        if ps is None: xs = [x for x in P if x['c'][0] == k and x['p'] not in used and x['p'] not in named]
        else: xs = [by[p] for p in ps if p in by]
        if not xs: continue
        used |= {x['p'] for x in xs}
        out += f'<section><h2>{name}</h2><div class="{"grid" if (i == 0 and k != "books") or len(xs) == 1 else "tr"}">{"".join(card(x) for x in xs)}</div></section>'
        if i == 0 and k != 'books': out += '<div data-ask style="margin-top:34px"></div>'
    book = k in ('reality', 'books', 'play'); url = 'https://marvynmylk.com/' + u
    ld = json.dumps({'@context': 'https://schema.org', '@type': 'CollectionPage', 'name': n, 'description': d, 'url': url, 'author': {'@type': 'Person', 'name': 'Marvyn Mylk'}})
    s = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{n}: {TITLE[k]} | Marvyn Mylk</title>
<meta name="description" content="{html.escape(TITLE[k] + ' from author Marvyn Mylk. ' + d)}">
<link rel="canonical" href="{url}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Marvyn Mylk">
<meta property="og:url" content="{url}">
<meta property="og:title" content="{n}">
<meta property="og:description" content="{html.escape(d)}">
<meta property="og:image" content="https://marvynmylk.com/images/{SHARE[k]}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="mm:feed" content="none">
{'<meta name="mm:ending" content="book">' if book else ''}
<link rel="icon" href="../images/profile.webp" type="image/webp">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Karla:ital,wght@0,400;0,500;0,700;1,400&display=swap">
<script type="application/ld+json">{ld}</script>
<style>{CSS}</style>
</head>
<body>
<main>
<article>
<div class="mm-sec" data-k="{k}" style="--c:{c};--k:{ink}"><header class="hero"><div class="in" data-art="{k}"><h1>{n}</h1><p>{html.escape(d)}</p><button type="button">Tap through the stories</button></div></header>
<div class="in2">{out}</div></div>
<div class="endw"><div class="fineprint"></div></div>
</article>
</main>
<script data-goatcounter="https://marvynmylk.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
'''
    os.makedirs(os.path.join(R, u), exist_ok=True); p = os.path.join(R, u, 'index.html'); open(p, 'w').write(s)
    subprocess.run([sys.executable, T + '/page_end.py', p], check=True)

if __name__ == '__main__':
    for s in more.SECTIONS:
        if s[0] in SHELVES: build(*s)
