"""Ending for book review pages (books/*.html).
A page opts in with <meta name="mm:ending" content="review"> in its <head>.
Review pages end with the page's own 'Hi, I'm Marvyn' card (book covers + 'See my books'),
then the fine print and footer. page_end.py skips the 'Keep reading' strip for them, and
this removes the sign-up block it builds (no form on review pages, by Marvyn's choice)."""
import re, os, sys
T = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, T)
import orbit
_ns = {}; exec(open(T + '/signup.py').read(), _ns)
_ORBJS = re.compile(r'<script>\n\(function\(\)\{var o=document\.getElementById\(\'orb\'\).*?</script>\n?', re.S)

def _keep_one(s, block):
    """page_end.py adds the sign-up and chip styles/scripts on every run; keep only the first copy."""
    i = s.find(block)
    if i < 0: return s
    j = i + len(block)
    return s[:j] + s[j:].replace(block, '')
MARKS = ('<meta name="mm:ending" content="review">', '<meta name="mm:ending" content="reader">', '<meta name="mm:join-form" content="own">')

def is_review(s): return any(m in s for m in MARKS)

def apply(s):
    if not is_review(s): return s
    s = re.sub(r'/\*rvend\*/.*?/\*/rvend\*/', '', s, flags=re.S)
    s = re.sub(r'\n?<section class="join".*?</section>\n?', '\n', s, count=1, flags=re.S)
    for b in (_ns['CSS'], orbit.CSS, _ns['JS']): s = _keep_one(s, b)
    m = _ORBJS.search(s)
    if m: s = s[:m.end()] + _ORBJS.sub('', s[m.end():])
    return s
