"""Tell me your town" sign-up. Idempotent; run by page_end.py on every page.
- Adds a town field to the one book-news form (Netlify emails every field, so the notification shows the town and the page).
- On article pages, the sign-up leads with "Want your town next?" (the home page keeps the author intro).
- A small sheet slides up on a reader's SECOND page (after some scrolling). It is not a second form: it fills in and
  sends the page's one book-news form. Closed = hidden for 30 days; never shown again after signing up.
- One quiet link under the big number on pages that have one opens the same sheet."""
import re
TOWNS = ['Huntsville', 'Madison', 'Decatur', 'Athens', 'Florence', 'Muscle Shoals', 'Sheffield', 'Tuscumbia', 'Hartselle',
         'Cullman', 'Scottsboro', 'Guntersville', 'Albertville', 'Arab', 'Boaz', 'Fort Payne', 'Harvest', 'Hazel Green',
         'Meridianville', 'Monrovia', 'Toney', 'New Market', 'Owens Cross Roads', 'Hampton Cove', 'Gurley', 'New Hope',
         'Triana', 'Moulton', 'Russellville', 'Rogersville', 'Killen', 'Priceville', 'Falkville', 'Ardmore', 'Elkmont',
         'Birmingham', 'Hoover', 'Tuscaloosa', 'Montgomery', 'Auburn', 'Opelika', 'Mobile', 'Gadsden', 'Anniston', 'Dothan',
         'Nashville', 'Franklin', 'Murfreesboro', 'Chattanooga', 'Knoxville', 'Memphis', 'Clarksville', 'Columbia',
         'Fayetteville', 'Lawrenceburg', 'Pulaski', 'Winchester', 'Tullahoma', 'Shelbyville', 'Hendersonville', 'Johnson City']
CSS = '''/*town*/.join input[name=town]{width:100%;text-align:center;padding:15px 16px;border-radius:14px;border:1px solid rgba(251,239,216,.25);background:#16121f;color:#fbefd8;font:500 17px Karla,sans-serif}
.townnudge{text-align:center;margin:28px 0 0}.townnudge a{color:#e8a3c3;font-weight:700;font-size:15px;text-decoration:none;border-bottom:1px dashed rgba(232,163,195,.5)}
.tsheet{position:fixed;left:10px;right:10px;bottom:10px;z-index:60;max-width:420px;margin:0 auto;border-radius:22px;overflow:hidden;background:linear-gradient(160deg,#ffe27a,#ffd23f 60%,#f9c22e);color:#1a1430;box-shadow:0 24px 60px rgba(0,0,0,.55);transform:translateY(130%);transition:transform .5s cubic-bezier(.2,.9,.3,1)}
.tsheet.up{transform:none}
.tsheet .in{padding:20px 18px 16px}
.tsheet .who{display:flex;align-items:center;gap:10px;margin:0 40px 12px 0;font:700 13.5px Karla,sans-serif;color:#4a3a12}
.tsheet .who img{width:34px;height:34px;border-radius:50%;object-fit:cover;border:2px solid #1a1430}
.tsheet h3{margin:0 0 6px;font:600 25px/1.12 Fraunces,Georgia,serif;color:#1a1430}
.tsheet p{margin:0 0 14px;font-size:15px;line-height:1.45;color:#3b2f10}
.tsheet .x{position:absolute;top:12px;right:12px;z-index:2;width:34px;height:34px;border:0;border-radius:50%;background:rgba(26,20,48,.12);color:#1a1430;font-size:20px;line-height:34px;cursor:pointer}
.tsheet input{width:100%;box-sizing:border-box;padding:14px 15px;border-radius:14px;border:2px solid rgba(26,20,48,.18);background:#fffaf0;color:#1a1430;font:600 17px Karla,sans-serif;margin-bottom:8px}
.tsheet input::placeholder{color:#8a7a52}
.tsheet input:focus{outline:none;border-color:#1a1430}
.tsheet button.go{width:100%;padding:15px;border:0;border-radius:14px;background:#1a1430;color:#ffe27a;font:800 16.5px Karla,sans-serif;cursor:pointer;margin-top:2px}
.tsheet button.go:disabled{opacity:.6}
.tsheet .fine{margin:9px 0 0;text-align:center;font-size:12.5px;color:#5c4b1c}
.tsheet .st{margin:8px 0 0;font-weight:700;color:#7a1f2b;text-align:center}.tsheet .st:empty{display:none}
.tsheet .step[hidden]{display:none}
.tsheet .done{text-align:center;padding:10px 0 4px}.tsheet .done b{display:block;font:600 24px/1.2 Fraunces,Georgia,serif;margin:4px 0 4px}
@media (prefers-reduced-motion:reduce){.tsheet{transition:none}}/*/town*/
'''
import json, os
def _map():
    T = os.path.dirname(os.path.abspath(__file__))
    B = json.load(open(os.path.join(T, 'storymap_base.json'))); P = json.load(open(os.path.join(T, 'pages.json')))
    c = ''.join(f'<path class="c" d="{x["d"]}"/>' for x in B['counties'])
    p = ''.join(f'<circle class="p" cx="{x["pin"][0]}" cy="{x["pin"][1]}" r="2.6"/>' for x in P if x.get('pin') and x['kind'] == 'point')
    q = ('<g transform="translate(385,40)"><circle class="ring" r="6"/><g class="q"><path d="M0,0 C-1.2,-2.6 -4.2,-4.6 -4.2,-8 A4.2,4.2 0 1 1 4.2,-8 C4.2,-4.6 1.2,-2.6 0,0Z" transform="scale(1.6)" fill="#ffd60a" stroke="#16121f" stroke-width=".5"/>'
         '<text y="-11.5" text-anchor="middle" font-family="Karla,sans-serif" font-weight="800" font-size="8" fill="#16121f">?</text></g></g>')
    return f'<svg viewBox="115 8 300 80" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{c}{p}{q}</svg>'
SUGG = ['Hartselle', 'Albertville', 'Fort Payne', 'Cullman', 'Nashville']
SHEET = ('<!--tsheet--><div class="tsheet" id="tsheet" role="dialog" aria-labelledby="tsh-h" hidden>'
 '<button class="x" type="button" aria-label="Close">×</button><div class="in">'
 '<div class="step" data-s="1"><div class="who"><img src="{R}images/profile.webp" alt="" width="34" height="34">Marvyn Mylk, author of The Purple South</div>'
 '<h3 id="tsh-h">Never miss an Alabama election.</h3>'
 "<p>I'll email you before every one, plus new maps when they drop. That's it.</p>"
 '<input type="email" id="tsh-e" placeholder="Your email" autocomplete="email" aria-label="Email address">'
 '<input type="text" id="tsh-t" placeholder="Your town (optional)" list="towns" autocomplete="address-level2" aria-label="Your town (optional)">'
 '<button class="go sb" type="button">Remind me</button><p class="fine">Free. No spam. Unsubscribe anytime.</p></div>'
 '<div class="step done" data-s="3" hidden><div style="font-size:30px">🗳️</div><b class="dh">You\'re in.</b><p>I\'ll email you before the next election.</p></div>'
 '<p class="st" role="status"></p></div></div><!--/tsheet-->\n')
JS = '''<!--tsjs--><script>(function(){
var K='mm_pages',ls=function(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}};
var f=document.querySelector('form.signup'),sh=document.getElementById('tsheet');if(!f||!sh)return;
var gc=function(p){try{window.goatcounter&&window.goatcounter.count({path:p,title:p,event:true})}catch(e){}};
f.addEventListener('submit',function(){ls('mm_signed','1');gc('signup-bottom')});
var st=sh.querySelector('.st'),t=document.getElementById('tsh-t'),e=document.getElementById('tsh-e');
function step(n){sh.querySelectorAll('.step').forEach(function(x){x.hidden=x.dataset.s!=n});st.textContent='';var i=sh.querySelector('.step[data-s="'+n+'"] input');if(i&&sh.classList.contains('up'))setTimeout(function(){i.focus()},50)}
function open(src){if(!sh.hidden&&sh.classList.contains('up'))return;if(src=='auto')ls('mm_sheet','1');sh.hidden=false;requestAnimationFrame(function(){sh.classList.add('up')});gc('sheet-shown-'+src)}
function close(){sh.classList.remove('up');setTimeout(function(){sh.hidden=true},500);ls('mm_closed',String(Date.now()))}
sh.querySelector('.x').addEventListener('click',close);
document.querySelectorAll('[data-sheet]').forEach(function(a){a.addEventListener('click',function(ev){ev.preventDefault();open('link')})});
t.addEventListener('keydown',function(ev){if(ev.key=='Enter'){ev.preventDefault();sh.querySelector('.sb').click()}});
e.addEventListener('keydown',function(ev){if(ev.key=='Enter'){ev.preventDefault();sh.querySelector('.sb').click()}});
sh.querySelector('.sb').addEventListener('click',async function(){var b=this;
if(!e.value||!e.checkValidity()){st.textContent='Add your email so I can send them.';e.focus();return}
f.querySelector('[name=email]').value=e.value;var ft=f.querySelector('[name=town]');if(ft)ft.value=t.value;var sp=f.querySelector('[name=signup-spot]');if(sp&&sp.value.indexOf('sheet:')!==0)sp.value='sheet:'+sp.value;
b.disabled=true;st.textContent='Sending…';
try{var r=await fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()});if(!r.ok)throw 0;
step(3);ls('mm_signed','1');gc('signup-sheet');setTimeout(function(){sh.classList.remove('up')},3200)}
catch(x){st.textContent='Something went wrong. Please try again.'}b.disabled=false});
var seen=[];try{seen=JSON.parse(ls(K)||'[]')}catch(x){}var here=location.pathname;if(seen.indexOf(here)<0){seen.push(here);ls(K,JSON.stringify(seen.slice(-50)))}
var AUTO=false;  // automatic pop-up is off for now; the link near the end still opens it
if(!AUTO||ls('mm_signed')||ls('mm_sheet')||seen.length<2)return;  // when on: once per reader, ever
var done=false;function chk(){if(done)return;var y=window.scrollY+innerHeight,h=document.documentElement.scrollHeight;var j=document.getElementById('join');
if(j&&j.getBoundingClientRect().top<innerHeight)return;if(y/h>.4){done=true;open('auto')}}
addEventListener('scroll',chk,{passive:true});addEventListener('scroll',function(){var j=document.getElementById('join');if(j&&sh.classList.contains('up')&&j.getBoundingClientRect().top<innerHeight*.8)sh.classList.remove('up')},{passive:true});setTimeout(chk,12000)})();</script><!--/tsjs-->
'''
DATALIST = '<datalist id="towns">' + ''.join(f'<option value="{t}">' for t in TOWNS) + '</datalist>'

def apply(s, landing):
    s = re.sub(r'\n?/\*town\*/.*?/\*/town\*/\n?', '', s, flags=re.S)
    s = re.sub(r'<!--tsheet-->.*?<!--/tsheet-->\n?', '', s, flags=re.S)
    s = re.sub(r'<!--tsjs-->.*?<!--/tsjs-->\n?', '', s, flags=re.S)
    s = re.sub(r'<p class="townnudge">.*?</p>', '', s)
    if 'form class="signup"' not in s: return s
    # town field + datalist
    s = re.sub(r'<label for="jtown"[^>]*>.*?</label><input id="jtown"[^>]*>', '', s)
    s = re.sub(r'<datalist id="towns">.*?</datalist>', '', s)
    s = s.replace('autocomplete="email" required>',
                  'autocomplete="email" required><label for="jtown" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">Your town</label><input id="jtown" name="town" type="text" placeholder="Your town" list="towns" autocomplete="address-level2">' + DATALIST, 1)
    s = re.sub(r'(<form class="signup".*?<button type="submit">)[^<]*(</button>)', r'\1Sign me up\2', s, count=1, flags=re.S)
    if not landing:
        s = re.sub(r'<h2 id="join-h">.*?</h2>', '<h2 id="join-h">Want <span>your town next?</span></h2>', s, count=1, flags=re.S)
        s = re.sub(r'(<h2 id="join-h">.*?</h2>\s*)<p>.*?</p>', r"\1<p>Sign up and tell me your town. I'll send you its story when I dig into it, plus a heads-up when my books come out.</p>", s, count=1, flags=re.S)
        # one quiet link under the big number
        s = re.sub(r'(<h2>What you can do</h2>)', r'<p class="townnudge"><a href="#join" data-sheet>Get new maps by email →</a></p>\1', s, count=1)
    s = s.replace('</style>', CSS + '</style>', 1)
    m = re.search(r'src="((?:\.\./)*)images/profile\.webp"', s); root = m.group(1) if m else ''
    s = s.replace('</body>', SHEET.replace('{R}', root) + JS + '</body>', 1)
    return s
