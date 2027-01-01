/* Note: tools/bookend.py rewrites ",Y=[...]" for the sign-up chips, so no variable here may be called Y.
   Builds the "Go down the rabbit hole" trail on the-monster-on-tv/index.html (between the <!--hole--> marks).
   The drawings come from the Reality Check game (the-monster-on-tv/game/art.js), so the cast always matches.
   Edit the words in STOPS, then run: node tools/rabbit_hole.js
   Each stop's `k` is the same key that page saves as its lightning bug (data-here on its #trail). */
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),page=path.join(root,'the-monster-on-tv/index.html');
global.window={};require(path.join(root,'the-monster-on-tv/game/art.js'));
const A=window.RC_ART;

const put=(svg,x,y,w)=>svg.replace('<svg ',`<svg x="${x}" y="${y}" width="${w}" height="${Math.round(w*248/212)}" `);
const who=(id,team,x,y,w,o)=>put(A.person(id,{team,...o}),x,y,w);
const scene=(bg,extra)=>A.bg(bg).replace(/<\/svg>$/,extra+'</svg>');
const live=svg=>svg.replace(/<g class="eyes"[\s\S]*?<\/g>/,'<g class="ey"><radialGradient id="hgl"><stop offset="0" stop-color="currentColor" stop-opacity=".85"/><stop offset=".3" stop-color="currentColor" stop-opacity=".38"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient><circle cx="82" cy="92" r="34" fill="url(#hgl)"/><circle cx="118" cy="92" r="34" fill="url(#hgl)"/><circle cx="82" cy="92" r="6.4"/><circle cx="118" cy="92" r="6.4"/><circle cx="82" cy="92" r="2.6" fill="#fff"/><circle cx="118" cy="92" r="2.6" fill="#fff"/></g>');
const mystery=(x,y,w)=>`<g opacity=".92">${put(A.person('you',{hair:'buzz'}).replace(/<circle cx="100" cy="225"[^>]*>/,'').replace(/stroke="#f6c453"/g,'stroke="#8d84a6"'),x,y,w)}<text x="${x+w/2}" y="${y+w*.54}" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="600" font-size="${w*.26}" fill="#fbefd8">?</text></g>`;
const pod=(x,inner,cls)=>`<g class="${cls}"><rect x="${x}" y="150" width="196" height="258" rx="34" fill="#9fd0ff" fill-opacity=".1"/><svg x="${x}" y="150" width="196" height="258"><g class="fl">${inner}</g></svg><rect class="rim" x="${x}" y="150" width="196" height="258" rx="34" fill="none" stroke-width="7"/><path d="M${x+24} 250V190Q${x+24} 174 ${x+42} 174" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".5"/></g>`;

const STOPS=[
 {k:'show',href:'reality-check.html',h:'How do you vote someone off a spaceship?',p:'America gets 24 hours to save one of two players. Then they float outside the glass to find out.',go:'Tour the ship',
  art:scene('ext','<g class="pdl"><rect x="-17" y="-22" width="34" height="44" rx="9" fill="#2a1020" stroke="#ff2d45" stroke-width="5"/><circle cy="-5" r="6" fill="#fbefd8"/><rect x="-6" y="2" width="12" height="13" rx="5" fill="#fbefd8"/></g>')},
 {k:'eyes',href:'novus.html',h:'Why do her eyes glow?',p:"Every feeling Lora has shows up in her eyes. She's about to be on live TV.",go:'Look closer',
  art:scene('space',live(who('lora','A',-10,70,620,{eye:'green'})))},
 {k:'players',href:'characters.html',h:'Who is on the ship?',p:"Eight players, and a host who shows up as a hologram. Two of the players I'm keeping secret for now.",go:'Meet the cast',
  art:scene('living',put(A.nete(),205,95,190)+mystery(-15,235,215)+mystery(400,235,215)+who('jonah','P',310,285,270)+who('kelly','P',30,290,260)+who('lora','A',165,335,270,{eye:'soft'}))},
 {k:'vote',href:'would-america-save-you.html',h:'Would America save you?',p:"Now it's your turn in the pod. Make five choices, then hear the vote.",go:'Get in the pod',
  art:scene('space',pod(88,who('you','',8,34,180,{hair:'curls'}),'pa')+pod(316,who('kelly','P',8,34,180),'pb')+'<rect x="128" y="446" width="344" height="26" rx="13" fill="#bdb4c7"/><svg x="128" y="446" width="344" height="26"><rect class="vb" width="344" height="26" rx="13" fill="#f6c453"/></svg><rect x="298" y="438" width="4" height="42" fill="#fff"/>')}
];
const BUG='<svg viewBox="0 0 40 40" aria-hidden="true"><ellipse class="tail" cx="20" cy="27" rx="7" ry="8"/><ellipse class="bd" cx="20" cy="15" rx="5" ry="6"/><circle class="bd" cx="20" cy="8" r="3.4"/><path d="M15 13c-6-4-10-3-11 0 2 3 7 3 11 1M25 13c6-4 10-3 11 0-2 3-7 3-11 1" fill="#bdb4c733"/></svg>';
const NAMES=[['hub','index.html','Start here'],['show','reality-check.html','The show'],['eyes','novus.html','The eyes'],['players','characters.html','The players'],['vote','would-america-save-you.html','Your turn']];
const CAST=[['howie','P'],['trianna','P'],['ruby','A','pink'],['jonah','P'],['lora','A','red'],['kelly','P'],['alan','A'],['spencer','A']];

const css=`<style>
.hole{position:relative;margin:56px calc(50% - 50vw) 0;padding:56px max(20px,calc(50vw - 320px)) 64px;overflow:hidden;background:linear-gradient(180deg,rgba(9,6,17,0),#0c0815 14%,#07040d 60%,#0d0710 84%,rgba(22,18,31,0))}
.hole .in{position:relative}
.hole h2{margin:0 0 14px;max-width:8.6em;font-size:clamp(40px,11.5vw,60px);line-height:1.02;letter-spacing:-.015em}
.hole .say{max-width:31em;font-size:18.5px;color:#e9e0d0}
.hole .bugs{max-width:420px;margin:22px 0 0 -8px}.hole .bugn{text-align:left}
.hole .way{position:absolute;inset:0;width:100%;height:100%;overflow:visible;pointer-events:none}
.hole .way path{fill:none;stroke-linecap:round}.hole .w0{stroke:#f6c453;stroke-opacity:.34;stroke-width:3;stroke-dasharray:.1 11}
.hole .w1{stroke:#f6c453;stroke-width:3}.hole .fly circle{fill:#f6c453}
.stop{position:relative;display:block;margin-top:84px;color:var(--cream);text-decoration:none}
.hole .port{position:relative;width:min(80%,300px);aspect-ratio:1;border-radius:50%;box-shadow:0 0 0 1px rgba(251,239,216,.3),0 0 0 9px #1f1a2b,0 0 0 10px rgba(251,239,216,.2),0 0 0 26px rgba(201,167,232,.07),0 0 0 48px rgba(201,167,232,.035),0 30px 60px 10px #000;transition:transform .35s}
.hole .port>.bg{display:block;width:100%;height:100%;border-radius:50%;background:#090611}
.stop:hover .port{transform:scale(1.02)}
.stop.r .port{margin-left:auto}
.stop .bug{position:absolute;right:3%;bottom:3%;width:52px;height:52px;border-radius:50%;background:#1f1a2b;border:1px solid rgba(251,239,216,.25);display:grid;place-items:center}
.stop.r .bug{right:auto;left:3%}
.stop .bug svg{width:34px;height:34px;overflow:visible}.stop .bug .tail{fill:#3a3347}.stop .bug .bd{fill:#4a4258}
.stop.lit .bug{border-color:#f6c453}.stop.lit .bug .tail{fill:#f6c453;filter:drop-shadow(0 0 6px #f6c453)}.stop.lit .bug .bd{fill:#8a7a5c}
.stop .tx{position:relative;z-index:1;display:block;margin-top:30px;padding-right:40px}.stop.r .tx{padding:0 0 0 40px}
.stop b{display:block;font:600 clamp(27px,7.4vw,34px)/1.12 Fraunces,Georgia,serif}
.stop .d{display:block;margin-top:8px;font-size:17px;line-height:1.5;color:#d9cfe2}
.stop .g,.hole .play .g{display:inline-block;margin-top:16px;padding:12px 20px;border-radius:999px;border:1.5px solid rgba(246,196,83,.6);color:#f6c453;font:700 16px/1.25 Karla,sans-serif}
.stop.next .g,.hole .play .g{border-color:transparent;background:#f6c453;color:#16121f}
.hole .secret{display:flex;flex-direction:column;align-items:center;justify-content:center;width:min(100%,370px);aspect-ratio:1;margin:96px auto 0;padding:34px;border:0;border-radius:50%;background:radial-gradient(circle,#2b1d16 0,#120b12 58%,#07040d 100%);box-shadow:0 0 0 1px rgba(246,196,83,.55),0 0 0 14px rgba(246,196,83,.08),0 0 0 32px rgba(246,196,83,.045),0 0 90px 10px rgba(246,196,83,.16)}
.hole .secret h3{margin:0 0 12px;font-size:28px}.hole .secret .lock{max-width:15.5em;font-size:16.5px;color:#e9e0d0}
.hole .secret .poem{margin:2px 0 12px;font-size:clamp(23px,6.6vw,28px)}.hole .secret .after{max-width:16em;font-size:15.5px;line-height:1.45}
.hole .blr{display:grid;gap:12px;justify-items:center;margin:0 0 18px;filter:blur(5px)}.hole .blr i{display:block;width:170px;height:13px;border-radius:9px;background:linear-gradient(90deg,#fff6d0 0 14%,transparent 14% 19%,#fff6d0 19% 47%,transparent 47% 52%,#fff6d0 52% 66%,transparent 66% 71%,#fff6d0 71%);opacity:.85}.hole .blr i+i{width:205px}
.hole .secret.open .blr{display:none}
.hole .play{display:block;margin-top:92px;color:var(--cream);text-decoration:none;text-align:center}
.hole .play .row{position:relative;display:flex;justify-content:center;height:clamp(82px,23vw,160px);margin:0 calc(50% - min(50vw,360px));overflow:hidden;background:radial-gradient(60% 90% at 20% 100%,rgba(196,138,50,.55),transparent),radial-gradient(60% 90% at 80% 100%,rgba(63,134,232,.6),transparent);border-bottom:2px solid rgba(251,239,216,.3)}
.hole .play .pp{flex:0 0 auto;width:clamp(56px,16.4vw,118px);height:auto;margin:12px clamp(-13px,-2vw,-7px) 0;align-self:flex-start}
.hole .play b{display:block;margin-top:22px;font:600 clamp(28px,7.8vw,38px)/1.1 Fraunces,Georgia,serif}.hole .play .d{display:block;margin-top:8px;color:#d9cfe2}
.hole .ey{color:#6dff9a;fill:currentColor}
.hole .pdl{transform:translate(462px,330px) scale(1.5)}.hole .rim{stroke:#9fd0ff}.hole .vb{transform:translateX(-172px)}
.hole.on .ey{animation:hEy 15s linear infinite}
.hole.on .pdl{animation:hPd 7s ease-in infinite}
.hole.on .fl{animation:hFl 5s ease-in-out infinite alternate}.hole.on .pb .fl{animation-delay:-2.4s}
.hole.on .vb{animation:hVb 9s ease-in-out infinite}.hole.on .pa .rim{animation:hR 9s ease-in-out infinite}.hole.on .pb .rim{animation:hR 9s ease-in-out -4.5s infinite}
@keyframes hEy{0%,13%{color:#6dff9a}17%,30%{color:#ff8fcf}34%,46%{color:#ffd84a}50%,63%{color:#6db4ff}67%,79%{color:#ff8d86}83%,96%{color:#ff3b4e}100%{color:#6dff9a}}
@keyframes hPd{0%{transform:translate(400px,262px) scale(.8);opacity:0}12%{opacity:1}100%{transform:translate(590px,650px) rotate(80deg) scale(2.4)}}
@keyframes hFl{from{transform:translateY(-9px) rotate(-3deg)}to{transform:translateY(11px) rotate(3deg)}}
@keyframes hVb{0%,100%{transform:translateX(-140px)}25%{transform:translateX(-190px)}50%{transform:translateX(-206px)}75%{transform:translateX(-160px)}}
@keyframes hR{0%,25%,100%{stroke:#9fd0ff}50%,70%{stroke:#ff2d45}}
@media (min-width:640px){.hole h2{max-width:none}.stop{display:flex;align-items:center;gap:52px;margin-top:96px}.stop.r{flex-direction:row-reverse}.stop .port,.stop.r .port{flex:0 0 300px;margin:0}.stop .tx,.stop.r .tx{flex:1;margin:0;padding:0}}
</style>`;

const stops=STOPS.map((s,i)=>`<a class="stop${i%2?' r':''}${i?'':' next'}" href="${s.href}" data-k="${s.k}"><div class="port">${s.art}<span class="bug">${BUG}</span></div><span class="tx"><b>${s.h}</b><span class="d">${s.p}</span><span class="g">${s.go} →</span></span></a>`).join('\n');
const html=`${css}
<section class="hole" id="trail" data-here="hub">${A.defs}<div class="in"><svg class="way" aria-hidden="true"><path class="w0"/><path class="w1"/><g class="fly"><circle r="17" opacity=".16"/><circle r="10" opacity=".3"/><circle r="5"/></g></svg>
<h2>Go down the rabbit hole</h2>
<p class="say">On the ship, a golden lightning bug means right now, live, on camera. I hid five of them. This page is the first, and there's one at every stop below. Find them all and you'll learn the trick Lora uses to hide her eyes.</p>
<div class="bugs">${NAMES.map(([k,h,n])=>`<a href="${h}" data-k="${k}"${k==='hub'?' aria-current=page':''}>${BUG}${n}</a>`).join('')}</div><p class="bugn">You've found <b class="bc">1</b> of 5 lightning bugs.</p>
${stops}
<div class="secret" id="secret"><h3>Lora's secret</h3><div class="blr" aria-hidden="true"><i></i><i></i></div><p class="lock">Find all five lightning bugs and it opens right here.</p><p class="poem">To hide, no need<br>If you just breathe</p><p class="after">She tells herself that over and over while she waits for the vote. It usually keeps her eyes hidden. Usually.</p></div>
<a class="play" href="reality-check-game.html"><div class="row">${CAST.map(([id,team,eye])=>A.person(id,{team,eye})).join('')}</div><b>Could you win Reality Check?</b><span class="d">Play a whole season. Make deals, beat the challenges, survive the vote.</span><span class="g">Play a season →</span></a>
</div></section>
<script>(function(){var H=document.getElementById('trail'),I=H.querySelector('.in'),S=[].slice.call(H.querySelectorAll('.stop')),sec=document.getElementById('secret'),w0=H.querySelector('.w0'),w1=H.querySelector('.w1'),fly=H.querySelector('.fly'),rm=matchMedia('(prefers-reduced-motion: reduce)').matches,ys=[],L=0,tick=0;
/* which stops have been visited; the next one gets the filled button */
function mark(){var v=['hub'];try{v=JSON.parse(localStorage.getItem('mmMonsterTrail')||'[]')}catch(e){}if(v.indexOf('hub')<0)v.push('hub');var nx=0;S.forEach(function(s){var f=v.indexOf(s.dataset.k)>-1;s.classList.toggle('lit',f);s.classList.toggle('next',!f&&!nx);if(!f)nx=1});
H.querySelectorAll('.bugs a').forEach(function(a){a.classList.toggle('lit',v.indexOf(a.dataset.k)>-1)});H.querySelector('.bc').textContent=Math.min(v.length,5);
var left=5-v.length;sec.classList.toggle('open',left<=0);if(left>0&&left<4)sec.querySelector('.lock').textContent=left===1?'One more lightning bug and it opens right here.':left+' more lightning bugs and it opens right here.'}
/* the dotted trail: into the top of each window, out of its side, around the words, down to the next */
function draw(){var b=I.getBoundingClientRect(),W=b.width,q=function(e){var r=e.getBoundingClientRect();return{l:r.left-b.left,r:r.right-b.left,t:r.top-b.top,b:r.bottom-b.top,x:(r.left+r.right)/2-b.left,y:(r.top+r.bottom)/2-b.top}},n=q(H.querySelector('.bugn')),x=W*.42,y=n.b+10,d='M'+x+' '+y;
S.concat(sec).forEach(function(s,i){var c=q(s.querySelector('.port')||s),m=(y+c.t)/2;d+='C'+x+' '+m+' '+c.x+' '+m+' '+c.x+' '+c.t;if(s===sec)return;var t=q(s.querySelector('.tx')),R=i%2===0;if(t.t>c.b){var e=R?W-6:6;x=e;y=t.b-20;d+='L'+(R?c.r:c.l)+' '+c.y+'C'+e+' '+c.y+' '+e+' '+(c.y+50)+' '+e+' '+(c.y+110)+'L'+x+' '+y}else{x=c.x;y=c.b;d+='L'+x+' '+y}});
w0.setAttribute('d',d);w1.setAttribute('d',d);L=w1.getTotalLength();w1.style.strokeDasharray=L+' '+L;ys=[];for(var k=0,mx=-1e9;k<=240;k++){mx=Math.max(mx,w1.getPointAtLength(L*k/240).y);ys.push(mx)}move()}
function move(){tick=0;if(rm){w1.style.display=fly.style.display='none';return}var y=innerHeight*.6-I.getBoundingClientRect().top,k=0;while(k<240&&ys[k+1]<=y)k++;var f=k<240&&y>ys[k]?(y-ys[k])/(ys[k+1]-ys[k]):0,at=L*Math.min(1,(k+f)/240),p=w1.getPointAtLength(at);w1.style.strokeDashoffset=L-at;fly.setAttribute('transform','translate('+p.x+' '+p.y+')')}
mark();draw();addEventListener('pageshow',mark);addEventListener('scroll',function(){if(!tick)tick=requestAnimationFrame(move)},{passive:true});
if('ResizeObserver' in window)new ResizeObserver(draw).observe(I);else addEventListener('resize',draw);
if(!rm&&'IntersectionObserver' in window)new IntersectionObserver(function(e){H.classList.toggle('on',e[0].isIntersecting)}).observe(H)})();</script>`;

let s=fs.readFileSync(page,'utf8');const block='<!--hole-->\n'+html+'\n<!--/hole-->';
if(s.includes('<!--hole-->'))s=s.replace(/<!--hole-->[\s\S]*<!--\/hole-->/,()=>block);
else{const a=s.indexOf('<h2>Go down the rabbit hole</h2>'),z=s.indexOf('<h2>Why I wrote it</h2>');if(a<0||z<0)throw Error('section not found');s=s.slice(0,a)+block+'\n'+s.slice(z);
 s=s.replace(/<section class="trail" id="trail" data-here="hub">[\s\S]*?<\/section>\n?/,'')}
fs.writeFileSync(page,s);console.log('built',(block.length/1024).toFixed(0)+' KB');
