"""Ending for book review pages (books/*.html).
A page opts in with <meta name="mm:ending" content="review"> in its <head>.
Review pages end with the page's own 'Hi, I'm Marvyn' card (book covers + 'See my books'),
then the fine print and footer. page_end.py skips the 'Keep reading' strip for them, and
this removes the sign-up block it builds (no form on review pages, by Marvyn's choice)."""
import re
MARKS = ('<meta name="mm:ending" content="review">', '<meta name="mm:ending" content="reader">')

def is_review(s): return any(m in s for m in MARKS)

def apply(s):
    if not is_review(s): return s
    s = re.sub(r'/\*rvend\*/.*?/\*/rvend\*/', '', s, flags=re.S)
    s = re.sub(r'\n?<section class="join".*?</section>\n?', '\n', s, count=1, flags=re.S)
    return s
