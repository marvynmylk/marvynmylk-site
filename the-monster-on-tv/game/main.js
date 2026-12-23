/* Reality Check: the game. The season itself: ship time, challenge, Situation Room, pods, vote. */
(function(){
var D=window.RC_STORY,ART=window.RC_ART,GM=window.RC_GAMES,KEY='mmRealityCheckGame',TEST=window.RC_TEST||null;
var root,stage,ppl,hud,strip,mid,S,run=0,ac,mute=false,fast=TEST&&TEST.fast||matchMedia('(prefers-reduced-motion: reduce)').matches;
var TEAM={A:'Architects',P:'Protectors'},WORD={1:'one',2:'two',3:'three',4:'four',5:'five',6:'six',7:'seven',8:'eight'};
function rnd(a,b){return a+Math.random()*(b-a)}
function gs(){return(Math.random()+Math.random()+Math.random()-1.5)/1.5}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function esc(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function store(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){return{}}}
function save(o){try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function found(){var f=store().found;return Array.isArray(f)?f.filter(function(k){return D.endings[k]}):[]}

/* what this phone has already been asked, so a new season starts with questions it hasn't seen */
function seenOf(k){var o=SEEN||(SEEN=store().seen||{});return+o[k]||0}
var SEEN=null;
function saw(k){SEEN=SEEN||store().seen||{};SEEN[k]=seenOf(k)+1;if(TEST&&TEST.fast)return;var o=store();o.seen=SEEN;save(o)}
function least(pre,arr){return shuf(arr.map(function(q,i){return{q:q,k:pre+i}})).sort(function(a,b){return seenOf(b.k)-seenOf(a.k)})}
function open3(q){return q.c.filter(function(c){var x=c[4]||c[3];return!(x&&x.need)||P(x.need)&&P(x.need).in})}

/* sound: a few soft beeps, no files */
function sfx(k){if(mute||TEST)return;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
 var T={tap:[[520,.05]],tick:[[440,.08]],go:[[880,.18]],up:[[620,.08],[930,.12]],down:[[300,.1],[210,.16]],lights:[[1400,.05],[1900,.3]],red:[[92,.9],[88,.9]],launch:[[260,.2],[180,.3],[90,.7]],win:[[523,.12],[659,.12],[784,.12],[1046,.4]],bug:[[1200,.07],[1600,.07],[2100,.16]]}[k]||[],t=ac.currentTime;
 T.forEach(function(n){var o=ac.createOscillator(),g=ac.createGain();o.type=k==='red'||k==='launch'?'sawtooth':'sine';o.frequency.value=n[0];g.gain.setValueAtTime(k==='red'?.05:.07,t);g.gain.exponentialRampToValueAtTime(.0008,t+n[1]);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+n[1]);t+=n[1]*.8})}catch(e){}}
function wait(ms){return new Promise(function(r){setTimeout(r,fast?0:ms)})}

/* a new season cancels the old one */
function live(f){var me=run;return function(v){if(me===run)f(v)}}

/* people */
function P(id){return S.p[id]}
function N(id){return id==='you'?'You':P(id).n}
function nm(id){return id==='you'?S.name:P(id).n}
function col(id){var t=id==='you'?S.team:P(id)&&P(id).team;return S.merged&&false?'#f6c453':t==='A'?ART.A:t==='P'?ART.P:'#f6c453'}
function pic(id,eye){return id==='you'?ART.person('you',{hair:S.hair,team:S.team}):ART.person(id,{team:P(id).team,eye:id==='lora'?(eye||P('lora').eye||''):''})}
function face(id){return'<span class="rc-face" style="--c:'+col(id)+'">'+pic(id)+'</span>'}
function alive(f){return S.order.filter(function(id){return P(id).in&&(!f||f(id))})}
function others(f){return alive(function(id){return id!=='you'&&(!f||f(id))})}
function key(a,b){return a<b?a+'-'+b:b+'-'+a}
function rel(a,b){if(a==='you')return P(b).trust;if(b==='you')return P(a).trust;return S.rel[key(a,b)]||0}
function list(a){a=a.map(function(x){return x==='you'?'you':P(x).n});return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]}

/* screen */
function scene(name,who,eye){if(TEST&&TEST.fast)return;stage.innerHTML=ART.bg(name);ppl(who||[],eye)}
function setPeople(who,eye){if(TEST&&TEST.fast)return;var o=stage.querySelector('.rc-people');if(o)o.remove();if(!who.length)return;var d=document.createElement('div');d.className='rc-people';d.style.setProperty('--n',who.length);d.innerHTML=who.map(function(id){return'<div class="who" data-id="'+id+'">'+(id==='nete'?ART.nete():pic(id,eye))+'</div>'}).join('');stage.appendChild(d)}
ppl=setPeople;
function light(id){stage.querySelectorAll('.who').forEach(function(w){w.classList.toggle('dim',!!id&&w.dataset.id!==id&&!!stage.querySelector('.who[data-id="'+id+'"]'))})}
function panelH(){requestAnimationFrame(function(){var p=mid.querySelector('.rc-panel');if(p)root.style.setProperty('--ph',Math.min(p.offsetHeight-14,innerHeight*.6)+'px')})}
function bars(){if(TEST&&TEST.fast)return;hud.querySelector('.am').innerHTML='<span><b>America\u2019s love</b><b>'+Math.round(S.love)+'</b></span><i><b style="width:'+S.love+'%"></b></i>';
 strip.innerHTML=S.order.map(function(id){return'<span class="f'+(P(id).in?'':' out')+(id==='you'?' me':'')+'" style="--c:'+col(id)+'">'+pic(id)+'</span>'}).join('');strip.hidden=false;hud.querySelector('.who').hidden=!S.order.length}
function toast(h,dn){if(TEST&&TEST.fast)return;root.querySelectorAll('.rc-toast').forEach(function(t){t.remove()});var t=document.createElement('div');t.className='rc-toast'+(dn?' dn':'');t.innerHTML=h;root.appendChild(t);setTimeout(function(){t.remove()},2600)}
function head(who){if(!who)return'';var n=who==='nete'?'Nete Charles':who==='autumn'?'Autumn, on the speaker':who==='prod'?'The producer':nm(who),c=who==='nete'?'#6fe3ff':who==='autumn'||who==='prod'?'#f3b37a':col(who);return'<span class="nm" style="--c:'+c+'">'+esc(n)+'</span>'}
function paras(t){return(Array.isArray(t)?t:[t]).map(function(x){return'<p>'+x+'</p>'}).join('')}
function tell(who,t){return new Promise(function(r){r=live(r);if(TEST&&TEST.fast)return r();light(who);mid.innerHTML='<div class="rc-panel"><button type="button" class="rc-say tap">'+head(who)+paras(t)+'</button></div>';panelH();var b=mid.querySelector('button');b.focus({preventScroll:true});var t0=Date.now();b.addEventListener('click',function(){if(Date.now()-t0<180)return;sfx('tap');r()})})}
/* options: {t, s (small text), f (face id), v (value), go} */
function ask(who,t,ops){return new Promise(function(r){r=live(r);if(TEST&&TEST.fast)return r(TEST.choose(ops,S));light(who);
 mid.innerHTML='<div class="rc-panel"><div class="rc-say" tabindex="-1">'+head(who)+paras(t)+'</div><div class="rc-op">'+ops.map(function(o,i){return'<button type="button" data-i="'+i+'"'+(o.f?' class="withf"':'')+'>'+(o.f?face(o.f):'')+'<span>'+esc(o.t)+(o.s?'<small>'+esc(o.s)+'</small>':'')+'</span></button>'}).join('')+'</div></div>';panelH();
 mid.querySelector('.rc-say').focus({preventScroll:true});var t0=Date.now();
 mid.querySelectorAll('.rc-op button').forEach(function(b){b.addEventListener('click',function(){if(Date.now()-t0<250)return;sfx('tap');var o=ops[+b.dataset.i];r(o.v===undefined?+b.dataset.i:o.v)})})})}

/* score changes */
function love(d,quiet){if(!d)return;S.love=clamp(S.love+(d>0?d*S.warm*clamp((96-S.love)/75,.1,.62):d*1.2),2,98);bars();if(!quiet){sfx(d>0?'up':'down');toast('\u201c'+pick(d>0?D.up:D.down)+'\u201d <b>'+(d>0?'\u25B2':'\u25BC')+' America</b>',d<0)}}
function trust(id,d){if(id&&id!=='you')P(id).trust=clamp(P(id).trust+d,-6,8)}
function nudge(id,d){if(id==='you')love(d,1);else P(id).love=clamp(P(id).love+d,15,90)}
function loveOf(id){return id==='you'?S.love:P(id).love}
function extra(x,id){if(!x)return;if(x.scheme)S.scheme+=x.scheme;if(x.match)S.match+=1;if(x.flirt)S.flirt[id]=(S.flirt[id]||0)+1}

/* the golden light: three a season, only if you look */
function bug(){if(TEST||S.bugs>=3||S.bugShown>=5||Math.random()<.35)return;S.bugShown++;var b=document.createElement('button');b.className='rc-bug';b.setAttribute('aria-label','A small golden light');b.style.left=rnd(8,72)+'%';b.style.top=rnd(26,44)+'%';var me=run;b.addEventListener('click',function(){if(me!==run)return;S.bugs++;b.remove();sfx('bug');toast(S.bugs<3?'A lightning bug. <b>'+S.bugs+' of 3</b>':'That\u2019s all three. <b>Your light is never too bright.</b>');if(S.bugs===3)love(5,1)});root.appendChild(b);setTimeout(function(){b.remove()},9000)}

/* ---------- a new season ---------- */
function fresh(){var f=S||{};run++;S={name:f.name||'You',hair:f.hair||'curls',team:'A',love:50,warm:1,steady:0,read:0,scheme:0,match:0,flirt:{},deals:0,broken:0,bugs:0,bugShown:0,podSaves:0,used:{},log:[],p:{},order:[],rel:{},merged:false,round:0};
 root.classList.remove('redl');root.querySelectorAll('.rc-toast,.rc-bug,.rc-flash,.rc-coach').forEach(function(x){x.remove()})}
function cast(){var spots={A:['spencer','alan'],P:['kelly','howie']},gone=pick(spots[S.team]);S.gone=gone;S.p.you={n:S.name,team:S.team,in:true};
 Object.keys(D.cast).forEach(function(id){if(id===gone)return;var c=D.cast[id];S.p[id]={n:c.n,team:c.team,in:true,love:c.love+gs()*13,trust:(c.team===S.team?1.2:0)+gs()*.8,ally:false}});
 var mine=Object.keys(S.p).filter(function(i){return i!=='you'&&S.p[i].team===S.team}),opp=Object.keys(S.p).filter(function(i){return i!=='you'&&S.p[i].team!==S.team});
 S.order=S.team==='A'?['you'].concat(mine,opp):['you'].concat(mine,opp);
 var k=Object.keys(S.p).filter(function(i){return i!=='you'});k.forEach(function(a,i){k.slice(i+1).forEach(function(b){var q=key(a,b);S.rel[q]=(D.rel[a+'-'+b]||D.rel[b+'-'+a]||0)+gs()*1.8+(S.p[a].team===S.p[b].team?1:0)})});
 S.games=shuf(['labyrinth','beam','signal','net','dock']);S.twists=shuf(['open','chain','long']).slice(0,2);S.diary=least('diary',D.diary);S.podq=least('pod',D.pod);S.calls=0;S.right=0}

/* ---------- who would they send? ---------- */
function heat(a,b){var s=-rel(a,b)+(loveOf(b)-50)*.045+gs()*1.5;if(b==='you'&&P(a).ally)s-=3;return s}
function wants(a,pool){pool=pool.filter(function(x){return x!==a});if(!pool.length)return a;return pool.map(function(b){return[heat(a,b),b]}).sort(function(x,y){return y[0]-x[0]})[0][1]}
function top(votes,k){var c={};votes.forEach(function(v){c[v[1]]=(c[v[1]]||0)+1});return Object.keys(c).sort(function(a,b){return c[b]-c[a]||Math.random()-.5}).slice(0,k||1)}
function count(votes,id){return votes.filter(function(v){return v[1]===id}).length}

/* ---------- ship time ---------- */
var ROOMS=['kitchen','deck','living'],WHERE={kitchen:'In the kitchen',deck:'On the Observation Deck',living:'In the living room'};
function sceneFor(id){var u=S.used[id]||(S.used[id]=[]),o=D.scenes[id].map(function(s,i){return[s,i]}).filter(function(x){return u.indexOf(x[1])<0&&(!x[0].only||(P(x[0].only)&&P(x[0].only).in))});if(!o.length)return null;var m=Math.min.apply(0,o.map(function(x){return seenOf(id+x[1])}));return pick(o.filter(function(x){return seenOf(id+x[1])===m}))}
async function visit(id,room,nx){var s=nx&&nx[0];scene(room,[id],s&&s.e);bug();if(nx){S.used[id].push(nx[1]);saw(id+nx[1])}
 if(s){var cs=open3(s),i=await ask(null,s.t,cs.map(function(c){return{t:c[0],h:c[2]+c[1]*.5}})),c=cs[i];trust(id,c[1]);extra(c[4],id);if(id==='lora'&&c[4]&&c[4].eye)ppl([id],c[4].eye);love(c[2]);await tell(null,c[3])}
 else await tell(null,'You and '+N(id)+' have run out of things to say on camera. You sit together anyway.');
 var ops=[{t:'\u201cWho are you voting for?\u201d',s:'They might tell you the truth.',v:'ask'}];
 if(!P(id).ally)ops.push({t:'\u201cLet\u2019s make a deal. I won\u2019t vote for you.\u201d',s:'They\u2019ll remember if you break it.',v:'deal'});ops.push({t:'Leave it there.',v:'no'});
 var a=await ask(null,'Before you go\u2026',ops);
 if(a==='deal'){S.deals++;var ok=P(id).trust+gs()*1.4+(S.read?.6:0)>1.2;if(ok){P(id).ally=true;trust(id,1);if(id==='lora')ppl([id],'green');await tell(id,'\u201cDeal,\u201d says '+N(id)+'. You shake on it. A camera in the corner tilts down to look at your hands.')}else{trust(id,-.4);if(id==='lora')ppl([id],'yellow');await tell(id,'\u201cLet me think about it,\u201d says '+N(id)+'. That\u2019s a no. Everybody at home knows that\u2019s a no.')}}
 if(a==='ask'){var pool=S.merged?alive(function(x){return x!==id}):alive(function(x){return P(x).team!==P(id).team}),w=wants(id,pool),h=P(id).trust+(S.read?1.2:0)+gs();
  if(w==='you'){if(h>2.2)await tell(id,['\u201cHonestly?\u201d '+N(id)+' won\u2019t look at you. \u201cIt might be you.\u201d','That\u2019s worth knowing.']);else if(id==='lora'){ppl([id],'yellow');await tell(id,['\u201cI haven\u2019t decided,\u201d says Lora.','Her eyes go yellow. Yellow is fear. She\u2019s hiding something, and it\u2019s about you.'])}else await tell(id,['\u201cI haven\u2019t even thought about it,\u201d says '+N(id)+'.',S.read?'You\u2019re good at reading people. That was a lie.':'That was fast. Was it too fast?'])}
  else if(h>.6)await tell(id,'\u201cYou didn\u2019t hear it from me,\u201d says '+N(id)+'. \u201c'+N(w)+'.\u201d');
  else await tell(id,'\u201cNice try,\u201d says '+N(id)+', and that\u2019s all you get.')}}
async function diary(){scene('diary',[]);bug();var dq=S.diary.length?S.diary.pop():{q:pick(D.diary)},q=dq.q;if(dq.k)saw(dq.k);var i=await ask('prod',q.t,q.c.map(function(c){return{t:c[0],h:c[1]}})),c=q.c[i];love(c[1]);extra(c[3]);
 var fav=others().sort(function(a,b){return P(b).love-P(a).love}),t=[c[2]];if(fav.length>1)t.push('On your way out, the producer lets something slip. America is loving <b>'+N(fav[0])+'</b> right now. <b>'+N(fav[fav.length-1])+'</b>, not so much.');await tell(null,t)}
async function shipTime(){var left=2,seen={};while(left>0){var here=shuf(others(function(x){return!seen[x]})).slice(0,3);if(S.round===1&&left===2&&P('lora').in&&here.indexOf('lora')<0)here[2]='lora';
  scene('living',here);if(S.round===1&&left===2)await coach();var ops=here.map(function(id,i){var nx=sceneFor(id),rm=nx&&nx[0].at||ROOMS[i];return{t:N(id),s:WHERE[rm],f:id,v:[id,rm,nx]}});if(!seen.diary)ops.push({t:'The diary room',s:'Talk straight to America',v:['diary']});
  var g=await ask(null,left===2?'It\u2019s quiet on the ship. You have time to see <b>two people</b> before the challenge. Where do you go?':'Time for one more.',ops);left--;seen[g[0]]=1;if(g[0]==='diary')await diary();else await visit(g[0],g[1],g[2])}}

/* ---------- challenge ---------- */
async function play(){var id=S.games.pop()||pick(Object.keys(GM.list)),g=GM.list[id];S.lastGame=id;if(TEST&&TEST.fast)return TEST.skill();scene('space',[]);
 var i=await ask(null,['<span class="big">'+g.name+'</span>',g.how],[{t:'I\u2019m ready',v:1},{t:'Sit back and let luck decide',s:'Skips the mini-game',v:0}]);if(!i)return Math.round(rnd(30,62));
 mid.innerHTML='<div class="rc-card" id="rcgame"></div>';strip.hidden=true;root.querySelectorAll('.rc-bug').forEach(function(b){b.remove()});var me=run,s=await new Promise(function(r){GM.run(mid.querySelector('#rcgame'),id,col('you'),sfx).then(function(v){if(me===run)r(v)})});
 strip.hidden=false;if(S.steady)s=Math.min(100,s+10);sfx(s>55?'up':'down');return s}
async function showBars(rows,t){if(TEST&&TEST.fast)return;mid.innerHTML='<div class="rc-card"><h2>'+t+'</h2><div class="rc-bars">'+rows.map(function(r){return'<div style="--c:'+r[2]+'"><i></i><span><em style="font-style:normal">'+esc(r[0])+'</em><em style="font-style:normal">'+r[1]+'</em></span></div>'}).join('')+'</div><button type="button" class="rc-go">Go on</button></div>';
 requestAnimationFrame(function(){requestAnimationFrame(function(){mid.querySelectorAll('.rc-bars i').forEach(function(b,i){b.style.width=rows[i][1]+'%'})})});await new Promise(function(r){mid.querySelector('.rc-go').addEventListener('click',live(r))})}
async function teamChallenge(){var a=alive(function(x){return P(x).team==='A'}).length,p=alive(function(x){return P(x).team==='P'}).length;scene('space',['nete']);
 await tell('nete',S.round===1?'\u201cPlayers, welcome to your first challenge. The winning team enters the Situation Room and decides who goes into the evacuation pods.\u201d':pick(['\u201cPlayers, it\u2019s time for your next challenge. Win, and you hold the power.\u201d','\u201cArchitects. Protectors. One of you is about to have a very good day.\u201d']));
 if(a!==p)await tell('autumn','\u201cThe teams aren\u2019t even, so the '+TEAM[a>p?'A':'P']+' will sit '+(Math.abs(a-p)>1?'some players':'somebody')+' out.\u201d');
 var s=await play(),mine=Math.round(s*.6+rnd(30,82)*.4),opp=Math.round(rnd(30,78));if(mine===opp)mine++;var o=S.team==='A'?'P':'A',w=mine>opp?S.team:o;if(s>=75)love(2,1);
 await showBars([[TEAM[S.team],mine,S.team==='A'?'#2f6fd6':'#23844f'],[TEAM[o],opp,o==='A'?'#2f6fd6':'#23844f']],TEAM[w]+' win');return w}

/* ---------- the Situation Room ---------- */
async function teamVote(w){var l=w==='A'?'P':'A',win=alive(function(x){return P(x).team===w}),lose=alive(function(x){return P(x).team===l}),mineIn=w===S.team,vo=[],vt=[];
 if(mineIn){scene('situation',win.filter(function(x){return x!=='you'}).slice(0,3));
  await tell('nete','\u201c'+TEAM[w]+', you\u2019ve won the power. Each of you will vote in private: one player from the other team, and one from your own.\u201d');
  var mates=win.filter(function(x){return x!=='you'});
  if(mates.length){var m=pick(mates),mw=wants(m,lose);await tell(m,pick(['\u201cI\u2019m thinking '+N(mw)+',\u201d says '+N(m)+'. \u201cUnless somebody has a better idea.\u201d','\u201c'+N(mw)+',\u201d says '+N(m)+'. \u201cI\u2019m not even going to pretend I thought about it.\u201d']))}
  var x=await ask(null,'The table opens and a screen rises. Press a face. <b>Who goes from the '+TEAM[l]+'?</b>',lose.map(function(i){return{t:N(i),s:P(i).ally?'You have a deal':D.cast[i].bio,f:i,v:i}}));myVote(x);
  vo=win.filter(function(i){return i!=='you'}).map(function(i){return[i,lose.length>1?steer(i,wants(i,lose),x):lose[0]]}).concat([['you',x]]);
  if(win.length===1){await tell(null,'You\u2019re the only one left on your team. The rules are the rules. The other name on the screen is yours.');vt=[['you','you']]}
  else{var y=await ask(null,'The next screen shows your own team. <b>One of you has to go in, too.</b>',mates.map(function(i){return{t:N(i),s:P(i).ally?'You have a deal':'',f:i,v:i}}));myVote(y);
   vt=mates.map(function(i){return[i,steer(i,wants(i,win),y)]}).concat([['you',y]])}}
 else{scene('living',lose.filter(function(i){return i!=='you'}).slice(0,3));var t=pick(win),mt=lose.filter(function(i){return i!=='you'}),ops=[{t:'\u201cKeep me out of it. Please.\u201d',v:'me'}];if(mt.length)ops.push({t:'\u201cIf it has to be somebody, make it '+N(pickLeast(mt))+'.\u201d',s:'Throws your own teammate under the saucer',v:'mate'});ops.push({t:'Say nothing and go sit down.',v:'no'});
  scene('living',[t]);var a=await ask(null,'The door to the Situation Room only opens for the winners. <b>'+N(t)+'</b> is about to walk in. You have ten seconds.',ops);
  if(a==='me'){if(P(t).trust+gs()>.4){trust(t,1.3);await tell(t,'\u201cI\u2019ll see what I can do,\u201d says '+N(t)+'. The door slides shut.')}else await tell(t,N(t)+' looks at you like you\u2019re already in the pod. The door slides shut.')}
  if(a==='mate'){var z=pickLeast(mt);S.scheme++;win.forEach(function(i){if(i!=='you')S.rel[key(i,z)]=(S.rel[key(i,z)]||0)-2.6});if(Math.random()<.45){trust(z,-3);if(P(z).ally)breakDeal(z);love(-2);await tell(null,N(z)+' was standing right behind you.')}else await tell(t,'\u201cInteresting,\u201d says '+N(t)+'. The door slides shut.')}
  vo=win.map(function(i){return[i,wants(i,lose)]});vt=win.map(function(i){return[i,wants(i,win)]})}
 S.lastVotes=vo.concat(vt);var A1=top(vo)[0],B1=top(vt)[0];scene('living',[A1,B1].filter(function(i){return i!=='you'}));sfx('lights');
 await tell('nete','\u201cIt\u2019s time for me to reveal the vote. From the '+TEAM[l]+', with '+cnt(count(vo,A1))+'\u2026 <b>'+nm(A1)+'</b>. From the '+TEAM[w]+', with '+cnt(count(vt,B1))+'\u2026 <b>'+nm(B1)+'</b>.\u201d');return[A1,B1]}
function cnt(n){return WORD[n]+' vote'+(n===1?'':'s')}
function pickLeast(a){return a.slice().sort(function(x,y){return P(x).trust-P(y).trust})[0]}
function steer(i,own,want){return own!==want&&want!==i&&P(i).trust+gs()*2>2?want:own}
function breakDeal(i){P(i).ally=false;S.broken++;S.scheme+=2;P(i).burned=true;trust(i,-4)}
function myVote(i){if(P(i).ally)breakDeal(i)}

/* ---------- five and four left: everyone for themselves ---------- */
var TW={open:['The Open Ballot','Tonight, nobody votes in private. You\u2019ll each say a name out loud, to their face.'],chain:['The Chain','The winner sends one player to the pods. That player decides who goes with them.'],long:['The Long Night','Two pods aren\u2019t enough anymore. Tonight, there are three.']};
async function soloRound(){var tw=S.twists.pop();if(!S.merged){S.merged=true;scene('living',['nete']);await tell('nete',['\u201cPlayers, look around. Five of you are left.\u201d','\u201cAs of right now, there are no Architects. There are no Protectors. There\u2019s only you.\u201d'])}
 scene('living',['nete']);await tell('nete',['\u201cReality Check has many twists. This one is called <b>'+TW[tw][0]+'</b>.\u201d',TW[tw][1]]);
 var s=await play(),sc=others().map(function(i){return[i,Math.round(rnd(26,86))]});sc.push(['you',s]);sc.sort(function(a,b){return b[1]-a[1]||(a[0]==='you'?-1:1)});var w=sc[0][0];
 await showBars(sc.map(function(r){return[nm(r[0]),r[1],r[0]==='you'?'#a8174a':'#4b3d6b']}),nm(w)==='You'?'You win':nm(w)+' wins');
 var pool=alive(function(i){return i!==w}),pods=[];S.lastVotes=[];
 if(w==='you')await tell('nete','\u201cCongratulations, '+esc(S.name)+'. Nobody can touch you tonight.\u201d');else await tell('nete','\u201cCongratulations, '+N(w)+'. You\u2019re safe tonight. The rest of you are not.\u201d');
 if(tw==='chain'){var a;if(w==='you'){a=await ask(null,'<b>Who do you send to the pods?</b> They\u2019ll choose who goes with them.',pool.map(function(i){return{t:N(i),s:P(i).ally?'You have a deal':'',f:i,v:i}}));myVote(a);trust(a,-1.5)}else a=wants(w,pool);S.lastVotes.push([w,a]);
  var rest=pool.filter(function(i){return i!==a}),b;if(a==='you'){await tell(w,'\u201cI\u2019m sorry,\u201d says '+N(w)+'. \u201c<b>'+esc(S.name)+'</b>.\u201d');b=await ask(null,'You\u2019re going in, and you get to take somebody with you. <b>Who?</b>',rest.map(function(i){return{t:N(i),s:P(i).ally?'You have a deal':'',f:i,v:i}}));myVote(b);trust(b,-1.5)}
  else{b=wants(a,rest);S.lastVotes.push([a,b]);scene('living',[a]);await tell(a,b==='you'?'\u201cIf I\u2019m going,\u201d says '+N(a)+', turning around slowly, \u201cthen so are <b>you</b>.\u201d':N(a)+' points across the room without a word. <b>'+N(b)+'</b>.')}pods=[a,b]}
 else{var k=tw==='long'?3:2;if(pool.length<=k)pods=pool,await tell(null,'Four players. Three pods. One winner. Nobody has to vote for anything.');
  else{var x=await ask(null,tw==='open'?'The cameras swing to you first. <b>Say a name.</b>':'The table opens. <b>Press a face.</b>',pool.filter(function(i){return i!=='you'}).map(function(i){return{t:N(i),s:P(i).ally?'You have a deal':'',f:i,v:i}}));myVote(x);
   var v=others().map(function(i){return[i,wants(i,pool)]});if(tw==='open'){trust(x,-2);v.forEach(function(q){if(q[1]!=='you')S.rel[key(q[0],q[1])]=(S.rel[key(q[0],q[1])]||0)-1.5});await tell(null,'You say it: \u201c'+N(x)+'.\u201d Then, one by one: '+v.map(function(q){return N(q[0])+' says <b>'+(q[1]==='you'?'you':N(q[1]))+'</b>'}).join('. ')+'.')}
   v.push(['you',x]);S.lastVotes=v;pods=top(v,k);while(pods.length<k)pods.push(pick(pool.filter(function(i){return pods.indexOf(i)<0})))}
  await tell('nete','\u201cHeading to the evacuation pods tonight: <b>'+pods.map(nm).join('</b>, <b>')+'</b>.\u201d')}
 return pods}

/* ---------- pods and the vote ---------- */
function podScene(ids){if(TEST&&TEST.fast)return;stage.innerHTML=ART.bg('space')+'<div class="rc-pods'+(ids.length>2?' three':'')+'">'+ids.map(function(i){return'<div class="rc-pod" data-id="'+i+'"><div class="in">'+pic(i,'yellow')+'</div><span class="tag">'+esc(nm(i))+'</span></div>'}).join('')+'</div>'}
function pods(){return stage.querySelector('.rc-pods')||document.createElement('i')}
function flash(){if(TEST&&TEST.fast)return;var f=document.createElement('div');f.className='rc-flash';root.appendChild(f);setTimeout(function(){f.remove()},900);sfx('lights')}
function tally(ids){var raw=ids.map(function(i){return Math.max(8,loveOf(i)+gs()*9)}),m=raw.reduce(function(a,b){return a+b})/ids.length;raw=raw.map(function(r){return Math.max(6,100/ids.length+(r-m)*(ids.length>2?.55:.8))});var sum=raw.reduce(function(a,b){return a+b}),o=ids.map(function(i,k){return[i,Math.round(raw[k]/sum*1000)/10]});var d=100-o.reduce(function(a,b){return a+b[1]},0);o[0][1]=Math.round((o[0][1]+d)*10)/10;o.sort(function(a,b){return b[1]-a[1]});if(o[0][1]===o[1][1]&&ids.length===2){o[0][1]=50.1;o[1][1]=49.9}if(ids.length>2&&o[ids.length-1][1]===o[ids.length-2][1]){o[ids.length-2][1]=Math.round((o[ids.length-2][1]+.1)*10)/10;o[ids.length-1][1]=Math.round((o[ids.length-1][1]-.1)*10)/10}return o}
async function inPod(ids){var foe=nm(ids.filter(function(i){return i!=='you'})[0]);podScene(ids);pods().classList.add('lit');flash();for(var z=0;z<2;z++){var pq=S.podq.length?S.podq.pop():{q:pick(D.pod)},q=pq.q;if(pq.k)saw(pq.k);var i=await ask(null,q.t.replace('{foe}',foe),q.c.map(function(c){return{t:c[0].replace('{foe}',foe),h:c[1]}})),c=q.c[i];love(c[1]);extra(c[3]);await tell(null,c[2].replace('{foe}',foe))}}
async function onCouch(ids){podScene(ids);pods().classList.add('lit');flash();var f=ids.map(function(i){return{t:'Stand by '+N(i)+'\u2019s pod',f:i,v:i}});f.push({t:'Stay on the couch',s:'Play it safe',v:null});
 var g=await ask(null,'You\u2019re safe. The live broadcast has started, and the whole country can see where you\u2019re standing.',f);
 if(g){trust(g,2);nudge(g,4);ids.forEach(function(i){if(i!==g){trust(i,-1.2)}});love(2);await tell(null,'You put your hand on the glass. '+N(g)+' sees you. So does America.'+(ids.length===2?' So does '+N(ids[0]===g?ids[1]:ids[0])+'.':''))}else await tell(null,'You sit on your hands. Nobody at home will remember where you were.')}
async function reveal(ids,o){var r=tally(ids),out=r[r.length-1],gap=Math.round((r[r.length-2][1]-out[1])*10)/10;podScene(ids);pods().classList.add('lit');
 var three=ids.length>2,call=null;root.querySelectorAll('.rc-toast').forEach(function(t){t.remove()});if(!o){call=await ask(null,'The phones are closed. Millions of votes are in. <b>'+(three?'Who do you think America is sending home?':'Which way did America go? Who did they save?')+'</b>',ids.map(function(i){return{t:i==='you'?(three?'Me':'They saved me'):nm(i),f:i,v:i}}))}
 await tell('nete','\u201cPlayers, I can go ahead and reveal some interesting news. '+(gap<4?'The vote was painfully close. Only '+gap+' percentage point'+(gap===1?'':'s')+' made the difference.':gap<16?'The vote was close. The difference was '+gap+' percentage points.':'It wasn\u2019t close.')+' Please prepare yourself for evacuation.\u201d');
 pods().classList.remove('lit');pods().classList.add('red');root.classList.add('redl');sfx('red');mid.innerHTML='<div class="rc-panel"><div class="rc-say"><p class="big">\u201cThe player with the least amount of votes is\u2026\u201d</p></div></div>';panelH();
 var me=run;await wait(2700);if(me!==run)return new Promise(function(){});root.classList.remove('redl');pods().classList.remove('red');
 if(!(TEST&&TEST.fast))r.forEach(function(x){var d=stage.querySelector('.rc-pod[data-id="'+x[0]+'"]');d.insertAdjacentHTML('beforeend','<span class="pc">'+x[1]+'%</span>');d.classList.add(x[0]===out[0]?'gone':'safe')});sfx('launch');
 P(out[0]).in=false;P(out[0]).place=alive().length+1;S.log.push({r:S.round,ids:ids.slice(),res:r,out:out[0]});ids.forEach(function(i){if(i!==out[0]&&i==='you')S.podSaves++});bars();
 if(out[0]==='you')await tell('nete',['<span class="big">\u201c'+esc(S.name)+'.\u201d</span>','Your pod shakes. Small streams of gas push you away from the saucer. The faces in the glass get smaller and smaller.']);
 else if(ids.indexOf('you')>-1)await tell('nete',['<span class="big">\u201c'+N(out[0])+'.\u201d</span>','Your pod rides back inside, and your feet find the floor. America saved you.']);
 else await tell('nete',['<span class="big">\u201c'+N(out[0])+'.\u201d</span>',(!o?'The pod drifts off toward Earth. The ten million dollars is out of reach for good. ':'The pod drifts off toward Earth. ')+cap(WORD[alive().length])+' player'+(alive().length===1?' is':'s are')+' left.']);
 var hit=o?null:call===(three?out[0]:r[0][0]),wy=gap<5?'close':loveOf(r[0][0])>=60?'love':'cold',line=pick(D.why[wy]).replace('{n}',esc(nm(r[0][0]))).replace('{o}',esc(nm(out[0])));if(hit!==null){S.calls++;if(hit){S.right++;if(out[0]!=='you')love(2,1)}}
 await tell(null,['<span class="big">'+(o?(o!==out[0]?'You voted with America.':'America went the other way.'):hit?'You called it.':'You read America wrong.')+'</span>',line+(hit&&out[0]!=='you'?' You know these people, and it shows. America likes that.':'')]);
 return out[0]}
function cap(s){return s.charAt(0).toUpperCase()+s.slice(1)}

/* ---------- finale ---------- */
async function finale(){var ids=alive();scene('living',['nete']);await tell('nete',['\u201cThree of you are left. Tonight, all three go to the pods, and they leave one at a time.\u201d','\u201cThe last player standing wins ten million dollars.\u201d']);
 podScene(ids);pods().classList.add('lit');flash();var talk=shuf(['heart','scheme','trust','fun'].map(function(k){return pick(D.speeches.filter(function(s){return s[2]===k}))}));var i=await ask('nete','\u201c'+esc(S.name)+', this is your last chance to talk to America. What do you want them to know?\u201d',talk.map(function(s){return{t:s[0]}})),s=talk[i],v=s[1];
 if(s[2]==='scheme')v=S.scheme>=4?11:-4;if(s[2]==='trust')v=others(function(x){return P(x).ally||P(x).trust>3}).length?9:-2;if(s[2]==='heart')v=S.scheme>=5?0:8;if(s[2]==='fun')v=6;love(v);
 await tell(null,v>5?'For a second the whole ship is silent. Then, very faintly, you can hear the control room cheering.':v>0?'It lands. Not like a bomb. Like a feather. Maybe that\u2019s enough.':'You hear yourself say it. You can tell they don\u2019t quite believe you.');
 var o=await reveal(ids);if(o==='you')return;ids=alive();await tell(null,'One pod left next to yours. <b>'+N(ids.filter(function(x){return x!=='you'})[0])+'</b> looks over and holds up two fingers. Final two.');return await reveal(ids)}

/* after you're launched, you become America */
async function fromHome(){scene('deck',['you']);var a=await ask(null,['You splash down in the ocean. Somebody hands you a towel and a phone.','The season isn\u2019t over, and now you\u2019re one of the people at home. <b>Want to vote on the rest of it?</b>'],[{t:'Give me that phone',s:'You decide who gets saved',v:1},{t:'Just show me my ending',v:0}]);
 while(alive().length>1){var al=shuf(alive()),ids=al.length<=3?al:al.slice(0,2);S.round++;if(a){podScene(ids);var g=await ask(null,'<b>'+(al.length===2?'The final vote. Who wins the ten million?':'Who do you save?')+'</b>',ids.map(function(i){return{t:N(i),f:i,v:i}}));nudge(g,16);await reveal(ids,g)}else{var r=tally(ids),o=r[r.length-1][0];P(o).in=false;P(o).place=alive().length+1;S.log.push({r:S.round,ids:ids,res:r,out:o})}}}

/* ---------- endings ---------- */
function ending(){var win=P('you').in,pl=win?1:P('you').place,lj=P('lora')&&P('jonah')&&P('lora').in&&P('jonah').in,myExit=S.log.filter(function(l){return l.out==='you'})[0],flirt=Object.keys(S.flirt).some(function(k){return S.flirt[k]>=1&&P(k)&&P(k).trust>2.5});
 if(win){if(S.broken>=1&&S.scheme>=4)return'master';if(S.podSaves>=5)return'float';if(S.deals===0)return'gravity';if(S.love>=76)return'sweet';return'quiet'}
 if(S.match>=2||S.match&&lj)return'match';if(S.blind)return'blind';if(pl===8)return'first';if(S.broken&&(S.lastOutVotes||[]).some(function(i){return P(i).burned}))return'karma';if(flirt)return'show';if(pl===2)return'second';if(pl===3)return'third';return'gone'}
async function finish(){var e=ending(),win=P('you').in,pl=win?1:P('you').place,champ=alive()[0],f=found(),add=[e];if(S.bugs>=3)add.push('bug');var isNew=f.indexOf(e)<0;add.forEach(function(k){if(f.indexOf(k)<0)f.push(k)});var st=store();st.found=f;st.name=S.name;st.hair=S.hair;st.plays=(st.plays||0)+1;save(st);S.end=e;
 if(TEST&&TEST.fast)return e;document.dispatchEvent(new CustomEvent('rc-end'));
 stage.innerHTML=ART.bg('space');strip.hidden=true;hud.querySelector('.who').hidden=true;sfx(win?'win':'down');var E=D.endings[e],nth=['','first','second','third','fourth','fifth','sixth','seventh','eighth'][pl];
 var who=S.lastOutVotes&&S.lastOutVotes.length?'<p>The players who sent you to that pod: <b>'+esc(list(S.lastOutVotes))+'</b>.</p>':'';
 mid.innerHTML='<div class="rc-card" tabindex="-1"><div class="rc-me">'+pic('you')+(e==='match'?pic('lora','pink')+pic('jonah'):'')+'</div><h2 class="huge"><span class="grad">'+E[0]+'</span></h2><p class="lead">'+E[1]+'</p>'
 +'<p class="lead"><b>You finished '+nth+' of eight.</b> '+(win?'America gave you ten million dollars.':(champ==='you'?'':esc(nm(champ))+' won the season.'))+'</p>'+who+(S.calls?'<p>You called America\u2019s vote right <b>'+S.right+' out of '+S.calls+'</b> time'+(S.calls===1?'':'s')+'.</p>':'')
 +'<div class="rc-two"><button type="button" class="rc-go" data-a="again">Play a new season</button><button type="button" class="rc-btn" data-a="share">Share my ending</button></div>'
 +'<div class="rc-book"><img src="../images/the-monster-on-tv-cover.jpg" alt="The Monster on TV" width="70" height="112"><div><p><b>This was your season. Lora\u2019s is in the book.</b></p><p style="margin-top:4px">Her first vote was 57% to 43%. Find out which side she lands on.</p><button type="button" class="rc-lnk" data-a="join" style="padding:0">Tell me when it\u2019s out</button></div></div>'
 +'<h3>'+(isNew?'New ending. ':'')+f.length+' of '+Object.keys(D.endings).length+' found</h3><div class="rc-ends">'+endGrid(f)+'</div>'
 +'<h3>How America voted</h3><ul class="rc-log">'+S.log.map(function(l){return'<li'+(l.out==='you'?' class="me"':'')+'><span>'+l.res.map(function(r){return esc(nm(r[0]))+' '+r[1]+'%'}).join(', ')+'</span><b>'+esc(nm(l.out))+' out</b></li>'}).join('')+'</ul></div>';
 mid.firstChild.focus({preventScroll:true});mid.onclick=function(ev){var b=ev.target.closest('[data-a]');if(!b)return;var a=b.dataset.a;if(a==='again'){mid.onclick=null;start()}if(a==='join'){close();var j=document.getElementById('join');if(j)j.scrollIntoView({behavior:'smooth'})}if(a==='share'){var t='I played a season of Reality Check and got \u201c'+E[0]+'.\u201d I finished '+nth+' of eight. How long would you last?',u=(document.querySelector('link[rel=canonical]')||location).href;if(navigator.share)navigator.share({title:'Survive Reality Check',text:t,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(t+' '+u).then(function(){b.textContent='Copied'},function(){b.textContent='Copy didn\u2019t work'})}};return e}
function endGrid(f){return Object.keys(D.endings).map(function(k){var e=D.endings[k],g=f.indexOf(k)>-1;return'<div class="'+(g?'got':'')+'"><b>'+(g?e[0]:'Not found yet')+'</b>'+e[2]+'</div>'}).join('')}

/* ---------- opening ---------- */
async function setup(){var st=store();S.name=st.name||'';S.hair=ART.YOU.indexOf(st.hair)>-1?st.hair:'curls';if(TEST&&TEST.fast){S.name='Test';S.team=pick(['A','P']);var tr=pick(['steady','warm','read']);if(tr==='warm')S.warm=1.35;else S[tr]=1;cast();return}
 stage.innerHTML=ART.bg('space');strip.hidden=true;hud.querySelector('.who').hidden=true;hud.querySelector('.am').innerHTML='';
 mid.innerHTML='<div class="rc-card"><h2 class="huge">You got <span class="grad">the call</span></h2><p class="lead">Eight players. One flying saucer. Ten million dollars. Reality Check wants you on the ship.</p><label>What should America call you?<input id="rcname" maxlength="14" autocomplete="off" placeholder="Your first name" value="'+esc(S.name)+'"></label><div><b>Which one\u2019s you?</b><div class="rc-hair">'+ART.YOU.map(function(h,i){return'<button type="button" data-h="'+h+'" aria-label="Look '+(i+1)+'" aria-pressed="'+(h===S.hair)+'">'+ART.person('you',{hair:h})+'</button>'}).join('')+'</div></div><button type="button" class="rc-go">Launch me</button></div>';
 mid.querySelectorAll('.rc-hair button').forEach(function(b){b.addEventListener('click',function(){S.hair=b.dataset.h;mid.querySelectorAll('.rc-hair button').forEach(function(x){x.setAttribute('aria-pressed',x===b)})})});
 await new Promise(function(r){r=live(r);function go(){S.name=mid.querySelector('#rcname').value.trim().slice(0,14)||'Rookie';r()}mid.querySelector('.rc-go').addEventListener('click',go);mid.querySelector('#rcname').addEventListener('keydown',function(e){if(e.key==='Enter')go()})});
 var ss=store();ss.name=S.name;ss.hair=S.hair;save(ss);sfx('go');
 S.order=[];S.p={you:{n:S.name,team:'',in:true}};
 mid.innerHTML='<div class="rc-card"><h2>Pick your team</h2><p class="lead">The winning team chooses who goes up for elimination. That\u2019s the whole game, until it isn\u2019t.</p><div class="rc-teams">'+[['A','Lora and Ruby\u2019s team. Smart, close, a little nervous.'],['P','Jonah and Trianna\u2019s team. Strong, loud, already whispering.']].map(function(t){var ids=Object.keys(D.cast).filter(function(i){return D.cast[i].team===t[0]});return'<button type="button" class="rc-team" data-t="'+t[0]+'" style="--c:'+ART[t[0]]+'"><h3>'+TEAM[t[0]]+'</h3><span class="row">'+ids.map(function(i){return'<span class="rc-face" style="--c:'+ART[t[0]]+'">'+ART.person(i,{team:t[0]})+'</span>'}).join('')+'</span><small>'+t[1]+'</small></button>'}).join('')+'</div></div>';
 S.team=await new Promise(function(r){r=live(r);mid.querySelectorAll('.rc-team').forEach(function(b){b.addEventListener('click',function(){sfx('up');r(b.dataset.t)})})});
 S.p.you.team=S.team;var tr=await ask(null,'<b>What are you bringing with you?</b>',[{t:'Steady hands',s:'A boost in every challenge',v:'steady'},{t:'A big heart',s:'America warms up to you faster',v:'warm'},{t:'A good read on people',s:'You can tell when somebody\u2019s lying',v:'read'}]);if(tr==='warm')S.warm=1.35;else S[tr]=1;cast()}
async function season(){fresh();await setup();bars();scene('ext',[]);
 await tell('autumn','\u201cGame faces on, everybody. Anything you say or do could be broadcast live to millions of viewers. Look alive!\u201d');
 scene('living',['nete']);await tell('nete',['\u201cGood evening, players. Reality Check has many twists, but one rule will never change.\u201d','\u201c<b>Every round, America votes to save a player.</b> Whoever they don\u2019t save gets launched back down to Earth.\u201d']);
 if(D.cast[S.gone]&&!(TEST&&TEST.fast))await tell(null,'You\u2019re taking '+D.cast[S.gone].n+'\u2019s spot this season. Everybody else is already on the couch, sizing you up.');
 while(alive().length>3&&P('you').in){S.round++;bars();await shipTime();var ids;if(alive().length>5)ids=await teamVote(await teamChallenge());else ids=await soloRound();
  var sent=S.lastVotes.filter(function(v){return v[1]==='you'&&v[0]!=='you'}).map(function(v){return v[0]}),allies=others(function(i){return P(i).ally});
  if(ids.indexOf('you')>-1){await inPod(ids)}else await onCouch(ids);
  if(ids.indexOf('you')>-1&&sent.some(function(i){return allies.indexOf(i)>-1}))S.blindNow=true;else S.blindNow=false;
  var o=await reveal(ids);if(o==='you'){S.lastOutVotes=sent;S.blind=S.blindNow}
  others().forEach(function(i){P(i).love=clamp(P(i).love+3.3+gs()*5,20,92)});if(o==='jonah'&&P('lora')&&P('lora').in)P('lora').eye='blue'}
 if(P('you').in)await finale();if(!P('you').in&&alive().length>1)await fromHome();return finish()}

/* ---------- open, close, menus ---------- */
/* once per phone: dim the room and point at the Who's who button */
function coach(){var b=hud.querySelector('.who');if(TEST&&TEST.fast||store().tip||b.hidden)return Promise.resolve();return new Promise(function(r){r=live(r);
 var q=b.getBoundingClientRect(),o=document.createElement('div');o.className='rc-coach';
 o.innerHTML='<button type="button" class="hole" aria-label="Open Who\u2019s who" style="left:'+(q.left-7)+'px;top:'+(q.top-7)+'px;width:'+(q.width+14)+'px;height:'+(q.height+14)+'px"></button><div class="tip" role="dialog" aria-label="Who\u2019s who" style="top:'+(q.bottom+24)+'px;--x:'+(q.left+q.width/2)+'px"><h3>Not sure who to trust?</h3><p>Tap <b>Who\u2019s who</b> any time to see who likes you, who doesn\u2019t, and how the game works.</p><button type="button" class="ok">Got it</button></div>';
 root.appendChild(o);o.querySelector('.ok').focus({preventScroll:true});
 function done(e){var st=store();st.tip=1;save(st);o.remove();if(e.target.className==='hole')help();r()}
 o.querySelectorAll('button').forEach(function(x){x.addEventListener('click',done)})})}
function help(){var old=root.querySelector('.rc-over');if(old){old.remove();window.RC_PAUSED=false;return}window.RC_PAUSED=true;var o=document.createElement('div');o.className='rc-over';o.style.cssText='position:absolute;inset:0;z-index:20;background:rgba(9,6,17,.97);display:flex';
 o.innerHTML='<div class="rc-card" tabindex="-1" style="margin-top:0"><h2>Who\u2019s on the ship</h2><div class="rc-ppl">'+S.order.filter(function(i){return i!=='you'}).map(function(i){var t=P(i).trust,w=!P(i).in?'Back on Earth':P(i).ally?'You have a deal':t>3?'Trusts you':t>1?'Likes you':t>-1?'Not sure about you':'Does not like you';return'<div class="r'+(P(i).in?'':' out')+'">'+face(i)+'<div><b>'+D.cast[i].full+'</b><br>'+D.cast[i].bio+'<br><em>'+w+'</em></div></div>'}).join('')+'</div><h2>The rules</h2><p class="lead">Two teams of four. Every round starts with a challenge. The winning team votes in private for one player from the other team and one of their own. Those two go into the evacuation pods, and America has 24 hours to vote. The player with the fewest saves goes home. The last player standing wins $10 million.</p><p>The rules don\u2019t stay the same for long. The twists here were made up for this game. The ones in the book are their own surprise.</p><button type="button" class="rc-go">Back to the game</button></div>';
 root.appendChild(o);o.querySelector('.rc-card').focus({preventScroll:true});o.querySelector('.rc-go').addEventListener('click',help)}
var going=false,lastFocus;
function build(){if(root)return;document.body.insertAdjacentHTML('beforeend',ART.defs+'<div class="rcg" id="rcg" role="dialog" aria-modal="true" aria-label="Reality Check, the game" hidden><div class="rc-stage"></div><div class="rc-shade"></div><div class="rc-hud"><button type="button" class="am" aria-label="Players and rules"></button><button type="button" class="who" data-h="help" hidden>Who\u2019s who</button><button type="button" class="ib" data-h="snd" aria-label="Sound" aria-pressed="true"><svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg></button><button type="button" class="ib" data-h="x" aria-label="Close the game"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div><div class="rc-strip"></div><div class="rc-mid" style="position:relative;z-index:6;flex:1;min-height:0;display:flex;flex-direction:column"></div></div>');
 root=document.getElementById('rcg');stage=root.querySelector('.rc-stage');hud=root.querySelector('.rc-hud');strip=root.querySelector('.rc-strip');mid=root.querySelector('.rc-mid');
 hud.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;if(b.dataset.h==='x')close();else if(b.dataset.h==='snd'){mute=!mute;b.setAttribute('aria-pressed',!mute);b.style.opacity=mute?.45:1}else if(S&&S.order.length&&!S.end)help()});
 strip.addEventListener('click',function(){if(S&&S.order.length&&!S.end)help()});
 document.addEventListener('keydown',function(e){if(root.hidden)return;if(e.key==='Escape'){var tip=root.querySelector('.rc-coach .ok');if(tip)tip.click();else if(root.querySelector('.rc-over'))help();else close()}
  if(e.key==='Tab'){var a=[].slice.call((root.querySelector('.rc-over,.rc-coach')||root).querySelectorAll('button,input,canvas')).filter(function(x){return x.offsetParent});if(!a.length)return;var f=a[0],l=a[a.length-1];if(e.shiftKey&&document.activeElement===f){e.preventDefault();l.focus()}else if(!e.shiftKey&&document.activeElement===l){e.preventDefault();f.focus()}}})}
function start(){going=true;season().catch(function(e){console.error(e)})}
function open(){build();lastFocus=document.activeElement;root.hidden=false;document.documentElement.style.overflow='hidden';window.RC_PAUSED=!!root.querySelector('.rc-over');if(!going)start();else panelH()}
function close(){root.hidden=true;window.RC_PAUSED=true;document.documentElement.style.overflow='';if(S&&S.end)going=false;document.querySelectorAll('[data-rc-open]').forEach(function(b){if(going)b.textContent='Back to my season'});if(lastFocus&&lastFocus.focus)lastFocus.focus({preventScroll:true})}
window.RC={open:open,close:close,endGrid:endGrid,found:found,sim:function(){build();return season().then(function(e){return{e:e,place:P('you').in?1:P('you').place,love:S.love,round:S.round,win:alive()[0],match:S.match,broken:S.broken}})},state:function(){return S}};
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-rc-open]');if(b){e.preventDefault();open()}});
})();
