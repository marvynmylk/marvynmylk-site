"""Non-political ending for book pages (Reality-TV Romantic audience).
A page opts in with <meta name="mm:ending" content="book"> in its <head>.
page_end.py builds the standard ending first; this then swaps the political parts:
no story map or election stories, an email-only sign-up about The Monster on TV,
Monster-only chips and book strip, other book reads, and a book line in the footer."""
import os, re, json, html
T = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(T)
MARK = '<meta name="mm:ending" content="book">'
ORB_YOU = ["Big Brother in orbit", "Her eyes glow with every feeling", "Eight players, one saucer",
           "America votes who stays", "Romance, strategy, danger", "They want her to hide",
           "She's done hiding", "For reality-TV obsessives", "Written by human hands"]
ORB_BOOKS = [("mo", "Big Brother in orbit."), ("mo", "Her eyes glow with every feeling."), ("mo", "Who decides who the monster is?")]
SLOGAN = '<p class="sl">They want her to hide. <b>She\'s done hiding.</b></p>'
CSS = '''/*bkend*/.bkr{margin:30px 0 0}.bkr h3{margin:0 0 10px;font:600 20px/1.2 "Fraunces",Georgia,serif}
.bkr a{display:flex;gap:12px;align-items:center;padding:9px 0;border-top:1px solid var(--line);color:var(--cream);text-decoration:none}
.bkr a img{flex:0 0 auto;width:96px;height:auto;aspect-ratio:1200/630;object-fit:cover;border-radius:9px}
.bkr a b{display:block;font:600 15.5px/1.25 "Fraunces",Georgia,serif}/*/bkend*/
'''

def is_book(s): return MARK in s

def _book_pages():
    out = []
    for sub in ('the-monster-on-tv', 'articles'):   # the Monster rabbit hole first, then book articles
      d = os.path.join(R, sub)
      for f in sorted(os.listdir(d)):
        if not f.endswith('.html'): continue
        s = open(os.path.join(d, f)).read()
        if MARK not in s: continue
        t = re.search(r'<h1[^>]*>(.*?)</h1>', s, re.S)
        img = re.search(r'og:image" content="[^"]*/images/([^"]+)"', s)
        out.append(dict(path=sub + '/' + f, t=html.unescape(re.sub(r'<[^>]+>', '', t.group(1))).strip().rstrip('.') if t else f,
                        img=img.group(1) if img else 'share.jpg'))
    return out

def apply(s, root, cur):
    if not is_book(s): return s
    # 1. no story map / election stories
    s = re.sub(r'<!--storymap-->.*?<!--/storymap-->\n?', '', s, flags=re.S)
    s = re.sub(r'<!--bkr-->.*?<!--/bkr-->\n?', '', s, flags=re.S)
    others = [p for p in _book_pages() if p['path'] != cur]
    if others:
        rows = ''.join(f'<a href="{root}{p["path"]}"><img src="{root}images/{p["img"]}" alt="" loading="lazy" width="1200" height="630"><b>{html.escape(p["t"])}</b></a>' for p in others)
        blk = f'<!--bkr--><div class="bkr"><h3>More to read</h3>{rows}</div><!--/bkr-->\n'
        i = s.index('<section class="join"'); s = s[:i] + blk + s[i:]
    s = re.sub(r'\n?/\*bkend\*/.*?/\*/bkend\*/\n?', '', s, flags=re.S)
    s = s.replace('</style>', CSS + '</style>', 1)
    # 2. email-only sign-up about the book; drop the town field, nudge and second-page slide-up
    s = re.sub(r'<label for="jtown"[^>]*>.*?</label><input id="jtown"[^>]*>', '', s)
    s = re.sub(r'<datalist id="towns">.*?</datalist>', '', s, flags=re.S)
    s = re.sub(r'<!--tsheet-->.*?<!--/tsheet-->\n?', '', s, flags=re.S)
    s = re.sub(r'<!--tsjs-->.*?<!--/tsjs-->\n?', '', s, flags=re.S)
    s = re.sub(r'<p class="townnudge">.*?</p>', '', s)
    s = re.sub(r'<h2 id="join-h">.*?</h2>', '<h2 id="join-h">Be first to read <span>The Monster on TV.</span></h2>', s, count=1, flags=re.S)
    s = re.sub(r'(<h2 id="join-h">.*?</h2>\s*)<p>.*?</p>', r"\1<p>I'm Marvyn. My novel puts eight players on a reality show aboard a flying saucer, and America votes who stays. Get a heads-up the day it's out.</p>", s, count=1, flags=re.S)
    # optional per-page sign-up wording: <meta name="mm:join-h" content="First part|gradient part"> and <meta name="mm:join-p" content="...">
    jh = re.search(r'<meta name="mm:join-h" content="([^"]*)">', s); jp = re.search(r'<meta name="mm:join-p" content="([^"]*)">', s)
    if jh:
        a, _, b = jh.group(1).partition('|')
        s = re.sub(r'<h2 id="join-h">.*?</h2>', lambda m: f'<h2 id="join-h">{a} <span>{b}</span></h2>', s, count=1, flags=re.S)
    if jp:
        s = re.sub(r'(<h2 id="join-h">.*?</h2>\s*)<p>.*?</p>', lambda m: m.group(1) + '<p>' + jp.group(1) + '</p>', s, count=1, flags=re.S)
    s = re.sub(r'(<form class="signup".*?<button type="submit">)[^<]*(</button>)', r'\1Count me in\2', s, count=1, flags=re.S)
    # optional book club interest form instead of the email sign-up: <meta name="mm:join-form" content="book-club"> (still one form per page)
    if re.search(r'<meta name="mm:join-form" content="book-club">', s):
        s = re.sub(r'(<form class="signup") name="book-news"', r'\1 name="book-club"', s, count=1)
        s = s.replace('<input type="hidden" name="form-name" value="book-news">', '<input type="hidden" name="form-name" value="book-club">', 1)
        if 'id="jname"' not in s:
            hid = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)'
            nm = f'<label for="jname" style="{hid}">Your name</label><input id="jname" name="name" type="text" placeholder="Your name" autocomplete="name">'
            more = (f'<label for="jclub" style="{hid}">Book club and town (optional)</label><input id="jclub" name="club" type="text" placeholder="Book club and town (optional)">'
                    f'<label for="jnote" style="{hid}">Anything else (optional)</label><textarea id="jnote" name="note" rows="3" placeholder="Anything you want me to know (optional)"></textarea>')
            s = re.sub(r'(<form class="signup" name="book-club".*?)(<label for="jemail")', lambda m: m.group(1) + nm + m.group(2), s, count=1, flags=re.S)
            s = re.sub(r'(<form class="signup" name="book-club".*?<input id="jemail"[^>]*>)', lambda m: m.group(1) + more, s, count=1, flags=re.S)
        s = re.sub(r'(<form class="signup" name="book-club".*?<button type="submit">)[^<]*(</button>)', r'\1Send\2', s, count=1, flags=re.S)
        s = s.replace('<p class="fine2">No spam. I\'ll never sell your email.</p>', '<p class="fine2">No dates needed yet. I\'ll write back.</p>', 1)
    # optional press contact form instead of the email sign-up: <meta name="mm:join-form" content="press"> (still one form per page)
    if re.search(r'<meta name="mm:join-form" content="press">', s):
        s = re.sub(r'(<form class="signup") name="book-news"', r'\1 name="press"', s, count=1)
        s = s.replace('<input type="hidden" name="form-name" value="book-news">', '<input type="hidden" name="form-name" value="press">', 1)
        if 'id="jname"' not in s:
            hid = 'position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)'
            nm = f'<label for="jname" style="{hid}">Your name</label><input id="jname" name="name" type="text" placeholder="Your name" autocomplete="name" required>'
            more = (f'<label for="joutlet" style="{hid}">Outlet or show</label><input id="joutlet" name="outlet" type="text" placeholder="Outlet, show or podcast">'
                    f'<label for="jnote" style="{hid}">What you need</label><textarea id="jnote" name="note" rows="3" placeholder="Interview, review copy, photos..."></textarea>')
            s = re.sub(r'(<form class="signup" name="press".*?)(<label for="jemail")', lambda m: m.group(1) + nm + m.group(2), s, count=1, flags=re.S)
            s = re.sub(r'(<form class="signup" name="press".*?<input id="jemail"[^>]*>)', lambda m: m.group(1) + more, s, count=1, flags=re.S)
        s = re.sub(r'(<form class="signup" name="press".*?<button type="submit">)[^<]*(</button>)', r'\1Send\2', s, count=1, flags=re.S)
        s = s.replace('<p class="fine2">No spam. I\'ll never sell your email.</p>', '<p class="fine2">I\'ll write back.</p>', 1)
    # 3. Monster-only chips and book strip
    s = re.sub(r'(,Y=)\[.*?\](,B=)\[\[.*?\]\]', lambda m: m.group(1) + json.dumps(ORB_YOU) + m.group(2) + json.dumps(ORB_BOOKS), s, count=1, flags=re.S)
    s = re.sub(r'<!--bks-->.*?<!--/bks-->', f'<!--bks--><a class="bks" href="{root}about/"><span class="cv2"><img src="{root}images/the-monster-on-tv-cover.jpg" alt="The Monster on TV" width="38" height="57" loading="lazy"></span><span><b>The Monster on TV</b><small>A sci-fi thriller. Coming soon.</small></span></a><!--/bks-->', s, count=1, flags=re.S)
    return s

def footer(s):
    if not is_book(s): return s
    return re.sub(r'<p class="sl">.*?</p>', SLOGAN, s, count=1, flags=re.S)
