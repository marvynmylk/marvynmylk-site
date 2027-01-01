"""Non-political ending for book pages (Reality-TV Romantic audience).
A page opts in with <meta name="mm:ending" content="book"> in its <head>.
page_end.py builds the standard ending first; this then swaps the political parts:
no story map or election stories, an email-only sign-up about The Monster on TV,
Monster-only chips and book strip, a 'Keep going' feed with no politics in it, and a book line in the footer."""
import os, re, json, html
T = os.path.dirname(os.path.abspath(__file__)); R = os.path.dirname(T)
MARK = '<meta name="mm:ending" content="book">'
ORB_YOU = ["Big Brother in orbit", "Her eyes glow with every feeling", "Eight players, one saucer",
           "America votes who stays", "Romance, strategy, danger", "They want her to hide",
           "She's done hiding", "For reality-TV obsessives", "Written by human hands"]
ORB_BOOKS = [("mo", "Big Brother in orbit."), ("mo", "Her eyes glow with every feeling."), ("mo", "Who decides who the monster is?")]
SLOGAN = '<p class="sl">They want her to hide. <b>She\'s done hiding.</b></p>'
def is_book(s): return MARK in s

def apply(s, root, cur):
    if not is_book(s): return s
    # 1. no story map / election stories
    s = re.sub(r'<!--storymap-->.*?<!--/storymap-->\n?', '', s, flags=re.S)
    s = re.sub(r'<!--bkr-->.*?<!--/bkr-->\n?', '', s, flags=re.S)
    if 'name="mm:feed" content="none"' not in s:
        import more
        i = s.index('<section class="join"'); s = s[:i] + more.block(cur, root, book=True) + s[i:]
    s = re.sub(r'\n?/\*bkend\*/.*?/\*/bkend\*/\n?', '', s, flags=re.S)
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
    s = re.sub(r'<!--bks-->.*?<!--/bks-->', f'<!--bks--><a class="bks" href="{root}about/"><span class="cv2"><img src="{root}images/the-monster-on-tv-cover-small.jpg" alt="The Monster on TV" width="38" height="57" loading="lazy"></span><span><b>The Monster on TV</b><small>A sci-fi thriller. Out March 9, 2027.</small></span></a><!--/bks-->', s, count=1, flags=re.S)
    return s

def footer(s):
    if not is_book(s): return s
    return re.sub(r'<p class="sl">.*?</p>', SLOGAN, s, count=1, flags=re.S)
