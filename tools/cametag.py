"""Tag each sign-up with where the visitor came from (field `came-from`)
and which pages of this site they read before signing up (field `pages-read`, oldest first, up to 12).
Uses ?from=... in the link (e.g. ?from=youtube) or, failing that, the site that sent them (e.g. youtube.com).
Remembered for the visit, so a viewer who lands on one page and signs up on another is still counted.
Run by page_end.py; safe to run more than once."""
import re
INPUT='<input type="hidden" name="came-from" value="">'
INPUT2='<input type="hidden" name="pages-read" value="">'
JS='''<script>/*cametag*/(function(){try{var k='mm-from',v=sessionStorage.getItem(k);if(!v){var q=new URLSearchParams(location.search).get('from');if(q)v=q.slice(0,40);else if(document.referrer){var h=new URL(document.referrer).hostname.replace(/^www\\./,'');if(h&&h!==location.hostname)v=h;}if(v)sessionStorage.setItem(k,v);}if(v)document.querySelectorAll('input[name="came-from"]').forEach(function(i){i.value=v});}catch(e){}})();</script>
'''
# Remembers the last 12 pages this browser opened on the site (localStorage, this site only) and puts them in the form.
JS2='''<script>/*pagesread*/(function(){try{var k='mm-trail',a=JSON.parse(localStorage.getItem(k)||'[]'),h=location.pathname.replace(/index\\.html$/,'');if(a[a.length-1]!==h)a.push(h);a=a.slice(-12);localStorage.setItem(k,JSON.stringify(a));document.querySelectorAll('input[name="pages-read"]').forEach(function(i){i.value=a.join(' > ').slice(0,600)});}catch(e){}})();</script>
'''
def apply(s):
    if 'name="form-name"' not in s:   # no form here, but still remember the page for the trail
        if '/*pagesread*/' not in s:
            s=s.replace('<script data-goatcounter',JS2+'<script data-goatcounter',1) if '<script data-goatcounter' in s else s.replace('</body>',JS2+'</body>',1)
        return s
    if INPUT not in s:
        s=re.sub(r'(<input type="hidden" name="form-name" value="[a-z-]+">)',r'\1'+INPUT,s)
    if INPUT2 not in s:
        s=s.replace(INPUT,INPUT+INPUT2)
    if '/*cametag*/' not in s:
        s=s.replace('<script data-goatcounter',JS+'<script data-goatcounter',1) if '<script data-goatcounter' in s else s.replace('</body>',JS+'</body>',1)
    if '/*pagesread*/' not in s:
        s=s.replace('<script>/*cametag*/',JS2+'<script>/*cametag*/',1)
    return s
if __name__=='__main__':
    import sys
    for p in sys.argv[1:]:
        t=open(p).read(); u=apply(t)
        if u!=t: open(p,'w').write(u)
