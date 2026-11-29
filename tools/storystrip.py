"""'Keep reading' block above the sign-up on every page (replaces the old story map).
One big related story, then two rows of story cards that drift slowly in opposite directions.
Readers can swipe either row; it pauses while touched and on hover. Built from tools/stories.py,
so new pages show up after page_end.py runs on every page."""
import html, math
import stories as S

CSS = '''/*sst*/.sst{margin:34px 0 8px}
.sst h2{margin:0 0 4px}.sst .sub{margin:0 0 14px;color:var(--muted);font-size:15px}
.sst .hero{position:relative;display:block;border-radius:20px;overflow:hidden;color:#fbefd8;text-decoration:none;background:#0b0918;box-shadow:0 20px 44px rgba(0,0,0,.45)}
.sst .hero img{display:block;width:100%;height:auto;aspect-ratio:1200/630;object-fit:cover;transition:transform 6s ease}
.sst .hero:hover img,.sst.on .hero img{transform:scale(1.06)}
.sst .hero span{display:block;padding:12px 16px 16px;background:linear-gradient(180deg,#241d33,#1a1526)}
.sst .hero b{display:block;font:600 21px/1.2 "Fraunces",Georgia,serif}.sst .hero small{display:block;margin-top:4px;color:#e8a3c3;font:700 13.5px Karla,sans-serif}
.sst .row{display:flex;gap:12px;overflow-x:auto;margin:14px -16px 0;padding:2px 16px 6px;scrollbar-width:none;-webkit-overflow-scrolling:touch}
.sst .row::-webkit-scrollbar{display:none}
.sst .c{flex:0 0 220px;color:#fbefd8;text-decoration:none}
.sst .c i{display:block;border-radius:14px;overflow:hidden;border:1px solid var(--line);background:#0b0918}
.sst .c img{display:block;width:100%;height:auto;aspect-ratio:1200/630;object-fit:cover;transition:transform .4s ease}.sst .c:hover img{transform:scale(1.05)}
.sst .c b{display:block;margin-top:7px;font:600 15px/1.25 "Fraunces",Georgia,serif}
.sst .all{display:block;width:100%;margin:16px 0 0;padding:13px;border-radius:14px;border:1px solid rgba(232,163,195,.5);background:rgba(232,163,195,.08);color:#fbefd8;font:700 15px Karla,sans-serif;cursor:pointer}
@media (prefers-reduced-motion:reduce){.sst .hero img,.sst .c img{transition:none}}
/*/sst*/'''

JS = '''<script>(function(){var s=document.querySelector('.sst');if(!s)return;
var rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){s.classList.add('on');o.disconnect()}})},{threshold:.2}).observe(s);
if(rm)return;
s.querySelectorAll('.row').forEach(function(r,i){var dir=i%2?-1:1,hold=0,vis=false,acc=0;
var half=function(){return r.scrollWidth/2};if(dir<0)r.scrollLeft=half();
new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(r);
['pointerdown','touchstart','wheel','mouseenter'].forEach(function(ev){r.addEventListener(ev,function(){hold=Date.now()+(ev=='mouseenter'?1e9:3000)},{passive:true})});
r.addEventListener('mouseleave',function(){hold=Date.now()+600});
var last=performance.now();(function f(t){var dt=Math.min(50,t-last);last=t;
if(vis&&Date.now()>hold&&!document.hidden){acc+=dir*dt*0.035;var st=Math.trunc(acc);if(st){r.scrollLeft+=st;acc-=st}
var h=half();if(r.scrollLeft>=h)r.scrollLeft-=h;else if(r.scrollLeft<=0)r.scrollLeft+=h}
requestAnimationFrame(f)})(last)})})();</script>'''

def _card(x, root):
    return (f'<a class="c" href="{root}{x["path"]}"><i><img src="{root}images/{x["img"]}" alt="" loading="lazy" width="1200" height="630"></i>'
            f'<b>{html.escape(x["t"])}</b></a>')

def block(cur, root):
    rest = [x for x in S.ALL if x['path'] != cur and x['g'] != 'people']
    if len(rest) < 4: return ''
    rel = S.nearby(cur, 9)
    hero, rel = rel[0], rel[1:]
    used = {hero['path']} | {x['path'] for x in rel}
    newest = [x for x in sorted(rest, key=lambda x: -x['o']) if x['path'] not in used][:10]
    if len(newest) < 6: newest += [x for x in rest if x['path'] not in used and x not in newest][:6 - len(newest)]
    r1 = ''.join(_card(x, root) for x in rel); r2 = ''.join(_card(x, root) for x in newest)
    dup = lambda r: r.replace('<a ', '<a tabindex="-1" aria-hidden="true" ')   # second copy makes the loop seamless
    sub = f'<small>{html.escape(hero["b"])}</small>' if hero['b'] else ''
    return (f'<!--storymap--><section class="sst" aria-labelledby="sst-h"><h2 id="sst-h">Keep reading</h2>'
            f'<p class="sub">Swipe the rows, or tap a story.</p>'
            f'<a class="hero" href="{root}{hero["path"]}"><img src="{root}images/{hero["img"]}" alt="" loading="lazy" width="1200" height="630"><span><b>{html.escape(hero["t"])}</b>{sub}</span></a>'
            f'<div class="row" aria-label="Related stories">{r1}{dup(r1)}</div>'
            f'<div class="row" aria-label="Newest stories">{r2}{dup(r2)}</div>'
            f'<button type="button" class="all" data-allstories>See all {len(S.ALL)} stories</button></section>{JS}<!--/storymap-->\n')
