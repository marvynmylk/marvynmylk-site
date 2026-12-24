"""The A Better Argument blog page (articles/index.html): the hero slides and story rows.
Built from every page on the site (tools/stories.py), newest first by the date each page was
first committed (pages not committed yet count as newest). page_end.py fills the
<!--blogrows--> ... <!--/blogrows--> block on articles/index.html every run, so new pages
show up on the blog automatically after the usual rebuild."""
import os, re, html, subprocess, time
import stories as S

HERO_N, NEW_N = 3, 10
# Hand-picked channels. Anything not listed still shows in "Newest" and the town and district rows.
CH = [('numbers', 'The numbers'), ('ideas', 'Big ideas'), ('howto', 'How-to')]
PICK = {
    'ideas': ['articles/have-your-own-gravity.html', 'articles/books-for-reality-tv-fans.html', 'articles/books-like-the-hunger-games-for-adults.html', 'articles/space-books-for-people-who-dont-read-sci-fi.html', 'articles/books-for-anyone-who-grew-up-different.html', 'articles/universal-healthcare-small-business.html', 'articles/alabama-universal-healthcare-small-business.html'],
    'howto': ['no-takebacks/index.html', 'articles/what-book-should-i-give-a-friend.html', 'articles/how-to-host-a-book-swap-party.html', 'articles/reality-show-simulator.html', 'articles/who-represents-your-alabama-county.html', 'articles/how-to-finish-writing-a-book.html', 'articles/how-to-play-big-brother-at-home.html', 'articles/reality-game-planner.html', 'articles/alabama-small-business-health-insurance-options.html', 'articles/holidays-family-votes-differently.html', 'articles/how-to-run-for-office-in-alabama.html',
              'guides/early-voting-in-alabama.html', 'guides/how-to-vote-in-alabama.html', 'guides/alabama-election-dates-2027-2028.html', 'play/how-close-alabama-2026.html'],
}
CHN = {'numbers': 'The numbers', 'ideas': 'Big ideas', 'howto': 'How-to', 'towns': 'Your town', 'districts': 'Districts'}

def added():
    try:
        out = subprocess.run(['git', '-C', S.R, 'log', '--diff-filter=A', '--name-only', '--format=@%at'],
                             capture_output=True, text=True).stdout
    except Exception:
        out = ''
    d, t = {}, 0
    for line in out.splitlines():          # newest commit first, so the last time we see a path is when it was added
        if line.startswith('@'): t = int(line[1:])
        elif line.strip(): d[line.strip()] = t
    return d

def blurb(x):
    if x['b']: return x['b']
    k = x['k'].strip()
    m = re.match(r'(.+?[.!?])(\s|$)', k)
    return (m.group(1) if m else k)[:120]

def channel(x):
    for k, ps in PICK.items():
        if x['path'] in ps: return k
    if x['path'].startswith('books/'): return 'ideas'   # book reviews
    if x['path'].startswith('districts/'): return 'districts'
    if '-county/' in x['path']: return 'towns'
    return 'numbers'

def label(x):
    return 'The Monster on TV' if x['path'].startswith('the-monster-on-tv/') else CHN[channel(x)]

def items():
    A = added(); now = int(time.time()) + 1
    BOOKS = {'books/index.html', 'the-monster-on-tv/index.html', 'books/the-monster-on-tv.html', 'books/the-purple-south.html'}   # book landing pages aren't articles
    xs = [x for x in S.ALL if x['g'] != 'people' and x['path'] != 'articles/index.html' and x['path'] not in BOOKS]
    for x in xs: x['when'] = A.get(x['path'], now)
    return sorted(xs, key=lambda x: (-x['when'], -x['o'], x['path']))

def card(x, root):
    return (f'<a class="nc2" href="{root}{x["path"]}"><span class="im"><img src="{root}images/{x["img"]}" alt="" loading="lazy" width="1200" height="630"></span>'
            f'<b>{html.escape(x["t"])}</b><small>{html.escape(blurb(x))}</small></a>')

def row(title, xs, root):
    return (f'<section class="rw"><div class="rh"><h2>{title}</h2><span class="ar"><button type="button" aria-label="Scroll back" data-d="-1">‹</button><button type="button" aria-label="Scroll forward" data-d="1">›</button></span></div>'
            f'<div class="tr2">{"".join(card(x, root) for x in xs)}</div></section>')

def block(root='../'):
    xs = items()
    hero = ''.join(f'<a href="{root}{x["path"]}"><img src="{root}images/{x["img"]}" alt="" width="1200" height="630"{"" if i == 0 else " loading=lazy"}>'
                   f'<span class="cap"><em>{label(x)}</em><b>{html.escape(x["t"])}</b><small>{html.escape(blurb(x))}</small><span>{"Play it" if x["path"].endswith("-game.html") else "Read it"} →</span></span></a>'
                   for i, x in enumerate(xs[:HERO_N]))
    out = (f'<div class="hero2"><div class="sl" id="hs">{hero}</div><div class="dots" id="hd">{"<i></i>" * min(HERO_N, len(xs))}</div></div>'
           + row('Newest', xs[:NEW_N], root))
    for k, n in CH:
        ys = [x for x in xs if channel(x) == k]
        if ys: out += row(n, ys, root)
    for k, n in (('towns', 'Towns and counties'), ('districts', 'Districts')):
        ys = [x for x in xs if channel(x) == k]
        if ys: out += row(n, ys, root)
    return '<!--blogrows-->' + out + '<!--/blogrows-->'

def apply(s, cur, root):
    if cur != 'articles/index.html' or '<!--blogrows-->' not in s: return s
    return re.sub(r'<!--blogrows-->.*?<!--/blogrows-->', lambda m: block(root), s, count=1, flags=re.S)
