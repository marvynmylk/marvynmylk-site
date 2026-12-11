"""Ending for book review pages (books/*.html).
A page opts in with <meta name="mm:ending" content="review"> in its <head>.
page_end.py builds the standard ending first; this then trims it for readers:
no 'Keep reading' strip (page_end skips it), no floating photo chips, no town question,
and an email-only sign-up about new reviews and the books. The book covers live in the
page's own 'Hi, I'm Marvyn' card, so the covers card is taken out of the sign-up."""
import re
MARK = '<meta name="mm:ending" content="review">'
CSS = '/*rvend*/.join .orb{display:none}.join #jtown,.join label[for="jtown"]{display:none}.join{padding-top:34px}/*/rvend*/'
H2 = '<h2 id="join-h">Read along <span>with me.</span></h2>'
P = "<p>Get my next book review, plus a heads-up when my own books come out.</p>"

def is_review(s): return MARK in s

def apply(s):
    if not is_review(s): return s
    s = re.sub(r'/\*rvend\*/.*?/\*/rvend\*/', '', s, flags=re.S)
    s = s.replace('</style>', CSS + '</style>', 1)
    i = s.index('<section class="join"'); j = s.index('</section>', i)
    blk = s[i:j]
    blk = re.sub(r'<h2 id="join-h">.*?</h2>', H2, blk, count=1, flags=re.S)
    blk = re.sub(r'(</h2>\s*)<p>.*?</p>', r'\1' + P, blk, count=1, flags=re.S)
    blk = re.sub(r'<!--bks-->.*?<!--/bks-->', '', blk, flags=re.S)
    blk = re.sub(r'<datalist id="towns">.*?</datalist>', '', blk, flags=re.S)
    return s[:i] + blk + s[j:]
