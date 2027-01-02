"""The site's sections, and the shared files behind the section tabs, the menu, the tap-through
stories and the 'Keep going' feed at the end of every page.

Run on its own (python3 tools/more.py) after adding or changing any page: it rewrites
assets/more-data.js and makes small thumbnails in images/t/. Every page loads that one file, so a new
page shows up in every feed, menu and story without rebuilding the others.
Look and behaviour live in assets/more.css and assets/more.js."""
import os, re, sys, json, html, hashlib
T = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(T)
sys.path.insert(0, T)
import stories as S

# key, name, page, one-liner, color, ink on that color
SECTIONS = [
    ('elections', 'Elections', 'elections/', 'Who won, by how much, and who stayed home.', '#2f5bff', '#ffffff'),
    ('town', 'Your Town', 'explore/', 'Find your town, your county and your district.', '#f3b37a', '#16121f'),
    ('know', 'Good to Know', 'good-to-know/', 'Voting, health insurance and holiday dinners, in plain English.', '#fbefd8', '#16121f'),
    ('reality', 'Reality TV', 'reality-tv/', 'For people who yell at the TV.', '#e0245e', '#ffffff'),
    ('books', 'Books', 'reading/', "What I'm writing, what I'm reading, and what to hand your friend.", '#c9a7e8', '#16121f'),
    ('play', 'Play', 'games/', 'Games and quizzes. Free, right here on your phone.', '#ffc93c', '#16121f'),
]
KEYS = [s[0] for s in SECTIONS]
LANDING = {'index.html', 'explore/index.html', 'about/index.html', 'articles/index.html', 'elections/index.html',
           'good-to-know/index.html', 'reality-tv/index.html', 'reading/index.html', 'games/index.html'}

# Pages whose section can't be told from their folder. First one is the page's main section.
PICK = {
    'articles/madison-county-closest-polling-places-2026.html': ['elections', 'town'],
    'articles/alabama-polling-places-100-votes-or-fewer-2026.html': ['elections', 'town'],
    'articles/alabama-closest-polling-places-2026.html': ['elections', 'town'],
    'articles/mobile-county-closest-polling-places-2026.html': ['elections', 'town'],
    'articles/baldwin-county-closest-polling-places-2026.html': ['elections', 'town'],
    'guides/early-voting-in-alabama.html': ['elections', 'know'],
    'guides/want-early-voting-do-this.html': ['elections', 'know'],
    'guides/tennessee-marriage-bill-hb41.html': ['elections', 'know'],
    'articles/how-to-run-for-office-in-alabama.html': ['know'],
    'articles/who-represents-your-alabama-county.html': ['know', 'town'],
    'articles/universal-healthcare-small-business.html': ['know'],
    'articles/alabama-universal-healthcare-small-business.html': ['know'],
    'articles/alabama-small-business-health-insurance-options.html': ['know'],
    'articles/holidays-family-votes-differently.html': ['know'],
    'articles/did-your-county-move-left-alabama-2026.html': ['town', 'elections'],
    'articles/is-huntsville-turning-blue.html': ['town', 'elections'],
    'articles/auburn-voted-against-tuberville.html': ['town', 'elections'],
    'articles/madison-county-precinct-shifts-2026.html': ['town'],
    'articles/morgan-county-dale-strong-andrew-sneed-2026.html': ['town'],
    'articles/closest-reality-tv-votes.html': ['reality'],
    'articles/how-audience-voting-works-on-reality-tv.html': ['reality'],
    'articles/reality-show-simulator.html': ['reality', 'play'],
    'articles/big-brother-simulator.html': ['reality', 'play'],
    'articles/survivor-simulator.html': ['reality', 'play'],
    'articles/traitors-simulator.html': ['reality', 'play'],
    'articles/reality-tv-bingo.html': ['reality', 'play'],
    'articles/how-to-play-big-brother-at-home.html': ['reality', 'play'],
    'articles/reality-game-planner.html': ['reality', 'play'],
    'articles/which-reality-contestant-are-you.html': ['reality', 'play'],
    'articles/alabama-county-map.html': ['town', 'know'],
    'articles/alabama-counties-you-have-been-to.html': ['town', 'play'],
    'articles/alabama-places-you-have-been-to.html': ['town', 'play'],
    'articles/reality-shows-you-have-watched.html': ['reality', 'play'],
    'articles/school-books-you-really-read.html': ['books', 'play'],
    'articles/huntsville-space-quiz.html': ['play'],
    'articles/what-book-should-i-give-a-friend.html': ['books', 'play'],
    'no-takebacks/index.html': ['books', 'play'],
    'the-monster-on-tv/reality-check-game.html': ['books', 'play', 'reality'],
    'the-monster-on-tv/would-america-save-you.html': ['books', 'play', 'reality'],
    'the-monster-on-tv/pop.html': ['books', 'play'],
    'the-monster-on-tv/reality-check.html': ['books', 'reality'],
}
# The Monster on TV and the pages that belong under it, in order: (page, short name). They all count as Books, carry a
# second row of tabs (subtabs), sit under the book on the Books page and get their own column in the site map.
MONSTER = [
    ('the-monster-on-tv/index.html', 'The book'),
    ('books/the-monster-on-tv.html', 'Read Chapter 1'),
    ('the-monster-on-tv/reality-check-game.html', 'Play a season'),
    ('the-monster-on-tv/reality-check.html', 'The show'),
    ('the-monster-on-tv/novus.html', 'Her eyes'),
    ('the-monster-on-tv/characters.html', 'The cast'),
    ('the-monster-on-tv/would-america-save-you.html', 'Would America save you?'),
    ('the-monster-on-tv/pop.html', 'Pop a bubble'),
    ('the-monster-on-tv/book-club.html', 'Book club'),
    ('the-monster-on-tv/press.html', 'Press kit'),
    ('articles/signed-copy-giveaway.html', 'Win a signed copy'),
]
BOOKISH = ('books/', 'the-monster-on-tv/', 'no-takebacks/')

def _head(path):
    return open(os.path.join(R, path)).read()

def cats(path, book):
    if path in PICK: return PICK[path]
    if path.startswith('guides/'): return ['know']
    if '-county/' in path: return ['town']
    if path.startswith(('people/', 'districts/', 'play/')): return ['elections']
    return ['books'] if book else ['elections']

def main(path):
    """The section a page belongs to ('' for the home page and hubs that belong to none)."""
    for k, _, u, *_ in SECTIONS:
        if path == u + 'index.html': return k
    if path in LANDING: return ''
    return cats(path, path.startswith(BOOKISH) or 'name="mm:ending" content="book"' in _head(path))[0]

BLURB = {   # one-liners for pages whose description runs long
    'articles/madison-county-closest-polling-places-2026.html': 'One was decided by 6 votes. Find yours.',
    'articles/alabama-polling-places-100-votes-or-fewer-2026.html': 'About 1 in 4. Find yours on the list.',
    'articles/alabama-closest-polling-places-2026.html': 'And see which ones tied. Find yours.',
    'articles/mobile-county-closest-polling-places-2026.html': '3,068 people voted there. See how close yours was.',
    'articles/baldwin-county-closest-polling-places-2026.html': '985 to 984. See how close yours was.',
    'guides/tennessee-marriage-bill-hb41.html': 'What the bill says, and what you can do today.',
    'guides/want-early-voting-do-this.html': 'An email, a call and a share. And proof it works.',
    'guides/early-voting-in-alabama.html': 'Seven bills, no votes. Here’s how to change it.',
    'articles/books-like-k-pop-the-debut.html': 'A TV contest, a crowd, and nine books about both.',
    'articles/books-like-sunrise-on-the-reaping.html': 'You saw the movie. Here’s what to read now.',
    'articles/books-like-children-of-blood-and-bone.html': 'Eight books about being feared for how you were born.',
    'articles/books-like-dungeon-crawler-carl.html': 'A deadly show, aliens and jokes. Nine to read next.',
    'articles/books-like-1984.html': 'Eight more about people in charge who decide what’s true.',
    'articles/dystopian-romance-books.html': 'Nine love stories in worlds gone wrong.',
    'articles/books-like-divergent.html': 'Eight more, whether you’re a teen or you’re grown now.',
    'articles/books-like-red-rising.html': 'Eight to read while you wait for Red God.',
    'articles/books-like-the-giver.html': 'Nine more for kids, teens and adults.',
    'articles/books-like-the-handmaids-tale.html': 'Start with the sequel. Then try these seven.',
    'articles/books-like-not-alone-movie.html': 'Aliens, love stories and one for the kids.',
    'articles/books-like-the-hunger-games-for-adults.html': 'For people who read it in school and still miss it.',
    'articles/space-books-for-people-who-dont-read-sci-fi.html': 'Sorted by what you already like.',
    'articles/books-for-anyone-who-grew-up-different.html': 'For the quiet one, or the one who was too much.',
    'articles/what-book-should-i-give-a-friend.html': "Three books they'll actually finish.",
    'articles/how-to-host-a-book-swap-party.html': 'Three ways to run it, plus free printables.',
    'articles/closest-reality-tv-votes.html': '16 of 78 seasons came down to one vote.',
    'articles/huntsville-space-quiz.html': 'Twelve questions. Guess first.',
    'articles/signed-copy-giveaway.html': "At least five signed paperbacks. It's free to enter.",
    'articles/book-club-books-for-reality-tv-fans.html': 'Each with a question to get your club talking.',
    'articles/novels-set-in-huntsville-alabama.html': 'Nine books set in the Rocket City.',
    'articles/books-for-reality-tv-fans.html': 'Pick your show, find your next read.',
    'articles/how-to-play-big-brother-at-home.html': 'Everything you need to run a season in your living room.',
    'articles/alabama-county-map.html': 'Print it with names, cities, tag numbers, roads or blank.',
    'articles/alabama-counties-you-have-been-to.html': 'Tap the ones you know and save your map.',
    'articles/alabama-places-you-have-been-to.html': 'Forty places, from Little River Canyon to Dauphin Island.',
    'articles/reality-shows-you-have-watched.html': 'Check them off. Star the ones you’d go on.',
    'articles/school-books-you-really-read.html': 'Check the ones you read. Mark the ones you faked.',
    'articles/reality-game-planner.html': 'Your players, your hours, and a full schedule with ballots.',
    'articles/which-reality-contestant-are-you.html': 'Strategist, Floater or Showmance?',
    'articles/how-audience-voting-works-on-reality-tv.html': 'Sometimes it was never up to you.',
    'articles/have-your-own-gravity.html': "You don't have to orbit anybody.",
    'articles/reality-show-simulator.html': 'Type in your friends and watch a full season.',
    'articles/big-brother-simulator.html': 'Put your friends in the house and watch who wins.',
    'articles/survivor-simulator.html': 'Put your friends on the island and watch the votes.',
    'articles/traitors-simulator.html': 'Put your friends in the castle and find the liars.',
    'the-monster-on-tv/book-club.html': 'Ten questions, no spoilers.',
    'the-monster-on-tv/characters.html': 'Meet Lora, Jonah and the rest of the cast.',
    'the-monster-on-tv/novus.html': 'Their eyes glow with every feeling.',
    'the-monster-on-tv/reality-check.html': 'Eight players, one flying saucer.',
    'the-monster-on-tv/would-america-save-you.html': 'Five choices, then the vote.',
    'the-monster-on-tv/reality-check-game.html': 'Play a full season. 14 endings.',
    'the-monster-on-tv/pop.html': 'Every bubble has something inside.',
    'the-monster-on-tv/index.html': 'A reality show in orbit. America votes who stays.',
    'books/a-promised-land.html': 'My 5-star review.',
    'books/the-monster-on-tv.html': 'Who would you save, Lora or Kelly?',
    'books/index.html': 'The Monster on TV and The Purple South.',
}

WORDS = {   # extra words the menu's search should find a page by, when its title and description don't say them
    'articles/who-represents-your-alabama-county.html': 'my lawmaker legislator state senator legislature who represents me county district map',
    'guides/tennessee-marriage-bill-hb41.html': 'gay lgbt lgbtq same-sex wedding bulso tennessee hb41 house bill 41',
    'books/the-monster-on-tv.html': 'chapter one first chapter sample excerpt read free lora kelly',
    'the-monster-on-tv/novus.html': 'her eyes glowing eyes lora',
}

def _swing(path, blurb, s):
    """2024 and 2026 margins for a place: minus is Republican, plus is Democratic."""
    m = re.search(r'(Trump|Harris) (?:\+|by )(\d+)%? in 2024\. (Tuberville|Jones) (?:\+|by )(\d+)%? in 2026', blurb)
    if m: return [int(m[2]) * (-1 if m[1] == 'Trump' else 1), int(m[4]) * (-1 if m[3] == 'Tuberville' else 1)]
    b = re.sub(r'<[^>]+>', '', s[s.index('<body>'):])
    m = re.search(r'in two years, ([RD])\+([\d.]+) to ([RD])\+([\d.]+)', b) if '-county/' in path else None
    if m: return [round(float(m[2])) * (-1 if m[1] == 'R' else 1), round(float(m[4])) * (-1 if m[3] == 'R' else 1)]

def pages():
    import blogrows
    A = blogrows.added(); out = []
    for x in S.ALL:
        if x['path'] in LANDING: continue
        s = _head(x['path']); book = x['path'].startswith(BOOKISH) or 'name="mm:ending" content="book"' in s
        c = cats(x['path'], book)
        e = dict(p=x['path'], t=x['t'], b=BLURB.get(x['path']) or blogrows.blurb(x), i=x['img'], c=c)
        if not book or x['path'] == 'books/a-promised-land.html': e['pol'] = 1    # never shown on the book pages
        if x['path'].startswith('people/'):
            e['who'] = 1; m = re.match(r'(?:(?:Rep|Sen|Gov)\. )?(.+?(?<!Rep)(?<!Sen)(?<!Gov)\.)(\s|$)', html.unescape(x['k']))
            if m: e['b'] = m[1]
        if x['path'] in QUIET: e['q'] = 1
        if x['pin']: e['pin'] = x['pin']
        sw = _swing(x['path'], x['b'], s)
        if sw: e['s'] = sw; e['n'] = S.PAGES.get(x['path'], {}).get('label', x['t']).replace(' turning blue?', '')
        if 'play' in c or x['path'].startswith('play/'): e['play'] = 1
        e['k'] = html.unescape(x['k'])[:150] + (' ' + WORDS[x['path']] if x['path'] in WORDS else '')
        out.append((-A.get(x['path'], 9e12), -x['o'], x['path'], e))
    return [e for *_, e in sorted(out, key=lambda r: r[:3])]

def thumbs(names):
    """Small copies of the share images, so a long feed stays light on phones."""
    from PIL import Image
    d = os.path.join(R, 'images/t'); os.makedirs(d, exist_ok=True); mf = os.path.join(d, 'made.json')
    made = json.load(open(mf)) if os.path.exists(mf) else {}
    for n in sorted(set(names)):
        src = os.path.join(R, 'images', n); h = hashlib.md5(open(src, 'rb').read()).hexdigest()[:10]
        o = os.path.join(d, os.path.splitext(n)[0] + '.webp')
        if made.get(n) == h and os.path.exists(o): continue
        Image.open(src).convert('RGB').resize((720, 378), Image.LANCZOS).save(o, quality=74, method=5); made[n] = h
    json.dump(made, open(mf, 'w'), indent=0, sort_keys=True)

def thumb(img): return 'images/t/' + os.path.splitext(img)[0] + '.webp'

def version():
    h = hashlib.md5()
    for f in ('more.css', 'more.js', 'more-data.js'):
        p = os.path.join(R, 'assets', f)
        if f != 'more-data.js' and os.path.exists(p): h.update(open(p, 'rb').read())
    return h.hexdigest()[:8]

def files(root):
    v = version()
    return (f'<!--mmf--><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&display=swap">'
            f'<link rel="stylesheet" href="{root}assets/more.css?v={v}">'
            f'<script defer src="{root}assets/more-data.js"></script><script defer src="{root}assets/more.js?v={v}"></script><!--/mmf-->')

def tabs(root, cur):
    k = main(cur)
    li = ''.join(f'<a href="{root}{u}" style="--c:{c}"{" aria-current=true" if key == k else ""}>{n}</a>' for key, n, u, _, c, _ in SECTIONS)
    return f'<nav class="mm-tabs" aria-label="Sections">{li}</nav>'

def subtabs(root, cur):
    """Second row of tabs on every page that belongs to The Monster on TV."""
    if cur not in dict(MONSTER): return ''
    href = lambda p: root + (p[:-10] if p.endswith('/index.html') else p)
    li = ''.join(f'<a href="{href(p)}"{" aria-current=page" if p == cur else ""}>{n}</a>' for p, n in MONSTER)
    return (f'<nav class="mm-sub" aria-label="The Monster on TV"><a class="cv" href="{root}the-monster-on-tv/" aria-label="The Monster on TV">'
            f'<img src="{root}images/the-monster-on-tv-cover-small.jpg" alt="" width="32" height="51"></a>{li}</nav>')

QUIET = {'the-monster-on-tv/press.html'}   # never shown as "Just added"
def newest(k='', n=8):
    """The latest pages, newest first: everywhere, or in one section."""
    return [x for x in all_pages() if x['p'] not in QUIET and 'who' not in x and (not k or k in x['c'])][:n]

def new_strip(root):
    """'Just added' on the home page, between the <!--new--> marks. page_end.py refills it on every build."""
    c = ''.join(f'<a class="mm-card" href="{root}{x["p"]}"><span class="mm-pic"><img src="{root}{thumb(x["i"])}" alt="" width="720" height="378"></span><b>{html.escape(x["t"])}</b></a>' for x in newest())
    return (f'<!--new--><section class="mm-new wrap" aria-labelledby="new-h"><div class="hd"><h2 id="new-h">Just added</h2><a href="{root}articles/">See all</a></div><div class="tr">{c}</div></section><!--/new-->')

def row(x, root):
    return (f'<a class="mm-r" href="{root}{x["p"]}"><img src="{root}{thumb(x["i"])}" alt="" loading="lazy" width="720" height="378">'
            f'<span><b>{html.escape(x["t"])}</b><small>{html.escape(x["b"])}</small></span></a>')

# The home page's 'Keep going' feed starts with these eight, in this order: two on voting, two on reality TV,
# two on Alabama, two on books. more.js keeps this order for the home page.
HOME = ['articles/alabama-voter-report-2026.html', 'articles/which-reality-contestant-are-you.html',
        'articles/alabama-places-you-have-been-to.html', 'articles/space-books-for-people-who-dont-read-sci-fi.html',
        'guides/early-voting-in-alabama.html', 'articles/closest-reality-tv-votes.html',
        'articles/school-books-you-really-read.html', 'articles/huntsville-space-quiz.html']

_P = None
def all_pages():
    global _P
    if _P is None: _P = pages()
    return _P

def block(cur, root, book=False):
    """The 'Keep going' area. The links here work without scripts; more.js turns them into the full feed."""
    P = [x for x in all_pages() if x['p'] != cur and 'who' not in x and not (book and 'pol' in x)]
    k = main(cur); by = {x['p']: x for x in P}
    first = [by[x['path']] for x in S.nearby(cur, 9) if x['path'] in by] if not book else []
    first = (first + [x for x in P if x['c'][0] == k and x not in first] + [x for x in P if x['c'][0] != k])[:8]
    if cur == 'index.html': first = [by[p] for p in HOME]
    return (f'<!--storymap--><section class="mm-more" aria-labelledby="mm-h" data-cur="{cur}" data-book="{int(book)}"><h2 id="mm-h">Keep going</h2>'
            f'<div class="mm-rings"></div><div class="mm-feed">{"".join(row(x, root) for x in first)}</div>'
            f'<a class="mm-btn" href="{root}articles/">See everything</a></section><!--/storymap-->\n')

def build():
    P = pages(); thumbs([x['i'] for x in P])
    from moreslides import SLIDES
    paths = {x['p']: x for x in P}
    for k, sl in SLIDES.items():
        for q in sl:
            assert q['p'] in paths, q['p']
            assert q['k'] != 'swing' or 's' in paths[q['p']], q['p']
    D = dict(sections=[dict(k=k, n=n, u=u, d=d, c=c, ink=i) for k, n, u, d, c, i in SECTIONS], pages=P, slides=SLIDES)
    os.makedirs(R + '/assets', exist_ok=True)
    open(R + '/assets/more-data.js', 'w').write('window.MM=' + json.dumps(D, ensure_ascii=False, separators=(',', ':')).replace('},{"p"', '},\n{"p"') + ';\n')
    print('more-data.js:', len(P), 'pages,', sum(len(v) for v in SLIDES.values()), 'story slides')

if __name__ == '__main__': build()
