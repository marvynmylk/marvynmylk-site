"""Give a page the standard ending: the moving sign-up (book-news Netlify form) and the wordmark footer with site map.
Usage: python3 tools/page_end.py <page.html>
Pages in subfolders (articles/, play/, madison-county/) link back with ../; the landing page (index.html) uses #read-h."""
import sys, os, re, json, subprocess
T=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0,T)
import orbit, footer, more, blogrows, chrome, candcolor, bookstrip, lockmap, shift, townsign, cametag
ns={}; exec(open(T+'/signup.py').read(),ns)
p=sys.argv[1]; landing=os.path.basename(p)=='index.html' and os.path.dirname(os.path.abspath(p))==os.path.dirname(T)
root='' if landing else '../'
s=open(p).read()
if 'name="mm:ending" content="own"' in s:   # branded pages with their own look and ending (No Takebacks): only tag the sign-up
    open(p,'w').write(cametag.apply(s)); print('own ending ok',p); sys.exit()
# 1. sign-up form (one per page)
if 'class="join"' not in s:
    spot=os.path.splitext(os.path.basename(p))[0]
    s=s.replace('</style>',ns['CSS']+'</style>',1)
    i=s.index('<div class="fineprint">') if '<div class="fineprint">' in s else s.index('</article>')
    s=s[:i]+ns['block'](spot)+s[i:]
    if "querySelectorAll('form.signup').forEach(function(f){var st=" not in s:   # never add the submit script twice (doubled entries)
        s=s.replace('<script data-goatcounter',ns['JS']+'<script data-goatcounter',1)
# 2. floating chips around the profile photo
if 'id="orb"' not in s:
    m=re.search(r'<img (?:class="jpic" )?src="'+re.escape(root)+r'images/profile\.webp" alt="Marvyn Mylk" width="76" height="76" loading="lazy">',s)
    s=s[:m.start()]+orbit.stage(root)+s[m.end():]
    s=s.replace('</style>',orbit.CSS+'</style>',1)
    if "getElementById('orb')" not in s: s=s.replace('<script data-goatcounter',orbit.JS%(json.dumps(root),json.dumps(orbit.YOU),json.dumps(orbit.BOOKS))+'<script data-goatcounter',1)
# 3. 'Keep going' feed above the sign-up (tools/more.py)
s=re.sub(r'<!--storymap-->.*?<!--/storymap-->\n?','',s,flags=re.S)
if 'data-hub="1"' not in s: s=re.sub(r'\n?(/\*smx\*/)?\.smx\{.*?(\.smx \.here\{animation:none\}\}(/\*/smx\*/)?)','',s,count=1,flags=re.S)
s=re.sub(r'\n?/\*sst\*/.*?/\*/sst\*/\n?','',s,flags=re.S)
cur=os.path.relpath(os.path.abspath(p),os.path.dirname(T)).replace(os.sep,'/')
s=lockmap.apply(s,cur)
s=shift.apply(s)
s=townsign.apply(s,landing)
s=cametag.apply(s)   # tag sign-ups with where the visitor came from (tools/cametag.py)
s=blogrows.apply(s,cur,root)   # blog page rows, newest first (tools/blogrows.py)
if landing: s=re.sub(r'<!--new-->.*?<!--/new-->',lambda m:more.new_strip(root),s,count=1,flags=re.S)   # 'Just added'
blk=more.block(cur,root)   # the full story map lives on the Explore hub
if landing: blk='<!--storymap--><div class="wrap narrow">'+blk.replace('<!--storymap-->','',1).replace('<!--/storymap-->','',1)+'</div><!--/storymap-->\n'
if 'data-hub="1"' not in s and 'name="mm:ending" content="review"' not in s and 'name="mm:ending" content="reader"' not in s and 'name="mm:feed" content="none"' not in s:   # section pages (tools/sections.py) list everything already; review pages (tools/reviewend.py) skip the strip
    i=s.index('<!--feedspot-->') if landing else s.index('<section class="join"'); s=s[:i]+blk+s[i:]   # the home page has its sign-up higher up, so its feed has its own spot
# 4. menu + FAQ styles
s=re.sub(r'\n?/\*chrome\*/.*?/\*/chrome\*/','',s,flags=re.S)
s=s.replace('</style>',chrome.CSS+'</style>',1)
s=re.sub(r'<!--menu-->.*?<!--/menu-->\n?','',s,flags=re.S)
s=s.replace('<body>','<body>\n'+chrome.menu(root,cur),1)
open(p,'w').write(s)
# 4b. book strip above the email box
s=open(p).read()
s=re.sub(r'/\*bks\*/.*?/\*/bks\*/\n?','',s,flags=re.S); s=s.replace('</style>',bookstrip.CSS+'</style>',1)
s=re.sub(r'<!--bks-->.*?<!--/bks-->','',s,flags=re.S)
j=s.index('<section class="join"'); k=s.index('<form class="signup"',j)
s=s[:k]+bookstrip.block(root,landing)+'\n'+s[k:]
open(p,'w').write(s)
# 5. party colors on candidate names in body copy
s=open(p).read()
s=re.sub(r'\n?/\*cand\*/.*?/\*/cand\*/\n?','',s,flags=re.S)
s=s.replace('</style>',candcolor.CSS+'</style>',1)
import bookend
if not bookend.is_book(s) and not any(d in '/'+p.replace(os.sep,'/') for d in ('/books/','/the-monster-on-tv/')):   # book pages, reviews and the Monster rabbit hole keep the author's text as written; so does any page with the book ending (Daisy Jones is not Doug Jones)
    s=candcolor.color(s)
    s=candcolor.avatars(s,root,os.path.relpath(os.path.abspath(p),os.path.dirname(T)).replace(os.sep,'/'))
    s=candcolor.link(s,root,os.path.relpath(os.path.abspath(p),os.path.dirname(T)).replace(os.sep,'/'))
open(p,'w').write(s)
# 5b. counters show their real numbers
import cntfix
s=open(p).read(); open(p,'w').write(cntfix.apply(s))
# 5c. book pages get a non-political ending (tools/bookend.py)
import bookend, reviewend
s=open(p).read(); open(p,'w').write(reviewend.apply(bookend.apply(s,root,cur)))
# 6. footer
subprocess.run([sys.executable,T+'/footer.py',p,'#read-h' if landing else '../'],check=True)
s=open(p).read(); open(p,'w').write(re.sub(r'\n{3,}','\n\n',bookend.footer(s)))   # each step leaves blank lines behind; don't let them pile up
# 7. his signature, used lightly (tools/signature.py)
import signature
s=open(p).read(); open(p,'w').write(signature.apply(s,root))
print('page end ok',p)
