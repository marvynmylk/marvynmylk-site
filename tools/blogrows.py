"""The A Better Argument blog page (articles/index.html): the hero slides and story rows.
Built from every page on the site (tools/stories.py), newest first by the dates in
tools/added.json. page_end.py fills the
<!--blogrows--> ... <!--/blogrows--> block on articles/index.html every run, so new pages
show up on the blog automatically after the usual rebuild."""
import os, re, html, json, time
import stories as S

HERO_N, NEW_N = 3, 10
DATES = os.path.join(S.T, 'added.json')
def added():
    """When each page was added (seconds). Kept in tools/added.json, newest first. A page not listed yet gets the current time the
    first time this runs, so a new page goes straight to the top of every "Just added" list. To bring a page back to the top
    (a big update, or a held page that finally goes live), delete its line in that file and rebuild."""
    d = json.load(open(DATES)) if os.path.exists(DATES) else {}
    have = {x['path'] for x in S.ALL}; new = sorted(have - set(d))
    if new or set(d) - have:
        for i, p in enumerate(new): d[p] = int(time.time()) - i
        d = dict(sorted(((p, t) for p, t in d.items() if p in have), key=lambda r: -r[1]))
        json.dump(d, open(DATES, 'w'), indent=0)
    return d

def blurb(x):
    import more
    if x['path'] in more.BLURB: return more.BLURB[x['path']]
    if x['b']: return x['b']
    k = x['k'].strip()
    m = re.match(r'(.+?[.!?])(\s|$)', k)
    return (m.group(1) if m else k)[:120]

def channel(x):
    import more
    return more.main(x['path'])

def label(x):
    import more
    return 'The Monster on TV' if x['path'].startswith('the-monster-on-tv/') else {k: n for k, n, *_ in more.SECTIONS}[channel(x)]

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
    import more
    for k, n, *_ in more.SECTIONS:
        ys = [x for x in xs if channel(x) == k]
        if ys: out += row(n, ys, root)
    return '<!--blogrows-->' + out + '<!--/blogrows-->'

def apply(s, cur, root):
    if cur != 'articles/index.html' or '<!--blogrows-->' not in s: return s
    return re.sub(r'<!--blogrows-->.*?<!--/blogrows-->', lambda m: block(root), s, count=1, flags=re.S)
