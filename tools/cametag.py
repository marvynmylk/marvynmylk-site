"""Tag each sign-up with where the visitor came from (field `came-from`).
Uses ?from=... in the link (e.g. ?from=youtube) or, failing that, the site that sent them (e.g. youtube.com).
Remembered for the visit, so a viewer who lands on one page and signs up on another is still counted.
Run by page_end.py; safe to run more than once."""
import re
INPUT='<input type="hidden" name="came-from" value="">'
JS='''<script>/*cametag*/(function(){try{var k='mm-from',v=sessionStorage.getItem(k);if(!v){var q=new URLSearchParams(location.search).get('from');if(q)v=q.slice(0,40);else if(document.referrer){var h=new URL(document.referrer).hostname.replace(/^www\\./,'');if(h&&h!==location.hostname)v=h;}if(v)sessionStorage.setItem(k,v);}if(v)document.querySelectorAll('input[name="came-from"]').forEach(function(i){i.value=v});}catch(e){}})();</script>
'''
def apply(s):
    if 'name="form-name"' not in s: return s
    if INPUT not in s:
        s=re.sub(r'(<input type="hidden" name="form-name" value="[a-z-]+">)',r'\1'+INPUT,s)
    if '/*cametag*/' not in s:
        s=s.replace('<script data-goatcounter',JS+'<script data-goatcounter',1) if '<script data-goatcounter' in s else s.replace('</body>',JS+'</body>',1)
    return s
if __name__=='__main__':
    import sys
    for p in sys.argv[1:]:
        t=open(p).read(); u=apply(t)
        if u!=t: open(p,'w').write(u)
