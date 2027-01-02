/* Reality Check, the show's site: pages, ship cameras, the Cutting Room, Save One, arcade, TV, team quiz, hidden channel. */
(function(){
var W=window.RCW,P=window.RCP,ART=window.RC_ART,GM=window.RC_GAMES,ids=Object.keys(W.cast),$=function(i){return document.getElementById(i)},mem={};
function load(k,d){try{var v=localStorage.getItem('rcs-'+k);return v===null?(k in mem?mem[k]:d):JSON.parse(v)}catch(e){return k in mem?mem[k]:d}}
function save(k,v){mem[k]=v;try{localStorage.setItem('rcs-'+k,JSON.stringify(v))}catch(e){}}
function all(s,f){[].forEach.call(document.querySelectorAll(s),f)}
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* sound */
var ac;function tone(a){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();var t=ac.currentTime;a.forEach(function(n){var o=ac.createOscillator(),g=ac.createGain();o.type=n[2]||'triangle';o.frequency.value=n[0];g.gain.setValueAtTime(.06,t);g.gain.exponentialRampToValueAtTime(.0008,t+n[1]);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+n[1]);t+=n[1]*.75})}catch(e){}}
var SND={tap:[[520,.05]],tick:[[440,.08]],go:[[880,.18]],snip:[[1500,.03],[900,.04]],win:[[523,.1],[659,.1],[784,.1],[1046,.3]],no:[[200,.14],[150,.2]],stat:[[90,.12,'sawtooth']],key:[[1200,.08],[1600,.08],[2100,.3]]};function sfx(k){tone(SND[k]||SND.tap)}
function toast(t){all('.toast',function(x){x.remove()});var d=document.createElement('div');d.className='toast';d.setAttribute('role','status');d.textContent=t;document.body.appendChild(d);setTimeout(function(){d.remove()},3600)}

/* the two missing numbers */
function keys(){return load('keys',{})}
function gotKey(pos,n){var k=keys();if(k[pos])return;k[pos]=n;save('keys',k);sfx('key');toast('You found a number: '+n);drawKey()}
function drawKey(){var k=keys(),full=k.a&&k.b;$('key').innerHTML='<button type="button" class="slot'+(k.a?' on':'')+'" aria-label="First number">'+(k.a||'?')+'</button><button type="button" class="slot'+(k.b?' on':'')+'" aria-label="Second number">'+(k.b||'?')+'</button><p>'+(full?'That’s a channel. It isn’t in the guide.':'There’s a channel that isn’t in the guide. Its two numbers are somewhere on this site.')+'</p>'+(full?'<button type="button" class="btn" data-tune>Tune in</button>':'<button type="button" class="btn b2" data-hint>Give me a hint</button>');
 var h=$('key').querySelector('[data-hint]');if(h)h.onclick=function(){toast(!k.a?'Somebody on the deck has been counting lights.':'One editor finished all eight cuts. Then there was a number.')};
 var t=$('key').querySelector('[data-tune]');if(t)t.onclick=function(){sfx('stat');location.hash='signal'}}

/* pages */
var cur='';
function show(){var v=location.hash.slice(1)||'home';if(v==='team'){v='cast'}if(!$('v-'+v))v='home';if(v==='signal'&&!(keys().a&&keys().b)){location.hash='tv';return}
 closeOv(true);if(cur==='tv'&&v!=='tv')stopTv();
 all('.view',function(x){x.hidden=x.id!=='v-'+v});all('.nav a',function(a){if(a.hash==='#'+v&&!a.classList.contains('lg'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(v!==cur)scrollTo(0,0);cur=v;
 document.title={home:'Reality Check',ship:'The ship: Reality Check',play:'Play: Reality Check',tv:'TV: Reality Check',cast:'The cast: Reality Check',signal:'. . .'}[v];
 if(v==='tv'){drawKey();tune(ch)}if(v==='ship'&&!$('cam').innerHTML)watch('deck');if(v==='play')arcade();
 if(v==='signal')dispatchEvent(new Event('resize'));
 if(location.hash==='#team')$('team').scrollIntoView()}
addEventListener('hashchange',show);
document.addEventListener('click',function(e){var a=e.target.closest('[data-to]');if(a){e.preventDefault();location.hash='team'}});

/* overlay */
var ov=$('ov'),last;
function openOv(t){last=document.activeElement;ov.innerHTML='<div class="bar"><b></b><button type="button" class="x">Close</button></div><div class="mid"></div>';ov.querySelector('b').textContent=t;ov.setAttribute('aria-label',t);ov.hidden=false;ov.scrollTop=0;document.documentElement.style.overflow='hidden';ov.querySelector('.x').onclick=function(){closeOv()};ov.querySelector('.x').focus({preventScroll:true});return ov.querySelector('.mid')}
function closeOv(q){if(ov.hidden)return;ov.hidden=true;ov.innerHTML='';document.documentElement.style.overflow='';if(!q&&last&&last.focus)last.focus({preventScroll:true});if(cur==='play')arcade()}
addEventListener('keydown',function(e){if(ov.hidden)return;if(e.key==='Escape')closeOv();if(e.key==='Tab'){var f=[].filter.call(ov.querySelectorAll('button,a,canvas'),function(x){return x.offsetParent&&!x.disabled});if(!f.length)return;var a=document.activeElement;if(e.shiftKey&&a===f[0]){e.preventDefault();f[f.length-1].focus()}else if(!e.shiftKey&&a===f[f.length-1]){e.preventDefault();f[0].focus()}}});

/* cast */
all('[data-crew]',function(c){c.innerHTML=ids.map(function(i){return'<button type="button" class="card" data-who="'+i+'">'+P.pr(i)+'<b>'+W.cast[i].n+'</b></button>'}).join('')});
document.addEventListener('click',function(e){var b=e.target.closest('[data-who]');if(b)profile(b.dataset.who)});
function profile(i){var c=W.cast[i],m=openOv(W.teams[c.t].n),k=(ids.indexOf(i)+1)%8;sfx('tap');
 m.innerHTML='<div class="prof">'+P.pr(i)+'<div class="b"><h2>'+c.n+', '+c.age+'</h2><p>'+c.from+'</p><q>'+c.line+'</q><dl><dt>Back home</dt><dd>'+c.job+'</dd><dt>Packed for space</dt><dd>'+c.bag+'</dd></dl></div></div><div class="row"><button type="button" class="btn">Next: '+W.cast[ids[k]].n+'</button></div>';m.querySelector('.btn').onclick=function(){var l=last;profile(ids[k]);last=l}}

/* the ship */
$('map').innerHTML=P.map();document.body.insertAdjacentHTML('beforeend',ART.defs);
var room='deck',at={},line=0;
all('#map g[role]',function(g){function go(){sfx('tap');if(room===g.dataset.room)at[room]=(at[room]||0)+1;watch(g.dataset.room);var r=$('cam').getBoundingClientRect();if(r.bottom>innerHeight-60)scrollBy({top:r.bottom-innerHeight+80,behavior:still?'auto':'smooth'})}g.addEventListener('click',go);g.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}})});
function watch(r){room=r;line=0;var R=W.rooms[r],s=R.scenes[(at[r]||0)%R.scenes.length];all('#map g[role]',function(g){g.setAttribute('aria-pressed',g.dataset.room===r)});
 $('cam').innerHTML=ART.bg(R.bg)+'<div class="ppl">'+s.who.map(function(i){return'<div data-p="'+i+'">'+ART.person(i,{team:W.cast[i].t})+'</div>'}).join('')+'</div>'+(s.key?'<i class="bl"></i>':'')+'<div class="top"><span><i class="tw"></i>Live</span><span>'+R.n+'</span></div><button type="button" class="cap" aria-live="polite"></button>';
 $('cam').querySelector('.cap').onclick=function(){if(line<s.l.length-1){line++;sfx('tap');say()}else{at[room]=(at[room]||0)+1;sfx('stat');watch(room)}};
 function say(){var l=s.l[line],w=l[0],end=line===s.l.length-1,c=$('cam').querySelector('.cap');c.innerHTML=(w?'<b style="--nc:'+(W.cast[w].t==='A'?'#8fc0ff':'#74e0a5')+'">'+W.cast[w].n+'</b>'+l[1]:'<em>'+l[1]+'</em>')+'<span class="nx">'+(end?'Switch the camera':'Keep watching')+'</span>';
  all('#cam [data-p]',function(p){p.classList.toggle('dim',!!w&&p.dataset.p!==w)});if(s.key&&end)gotKey('a',s.key)}say();
 $('camGo').textContent=R.go[1];$('camGo').onclick=function(){play(R.go[0])}}
$('camNext').onclick=function(){at[room]=(at[room]||0)+1;sfx('stat');watch(room)};

/* the Cutting Room */
function norm(s){return s.toLowerCase().replace(/[^a-z’ ]/g,'').replace(/ +/g,' ').trim()}
function room2(box,i,home){var c=W.cuts[i],w=c.say.split(' '),off={},miss=0;
 box.innerHTML='<div class="cut"><div class="hdz"><div>'+P.pr(c.who)+'</div><p>The producer wants:<b>'+c.want+'</b></p></div><div class="tiles">'+w.map(function(x,k){return'<button type="button" aria-pressed="false" data-k="'+k+'">'+x+'</button>'}).join('')+'</div><div class="air"><small><i></i>What America will hear</small><p></p></div><div class="ft"><p class="msg" role="status">Tap a word to cut it. Tap again to put it back.</p><div class="row"><button type="button" class="btn red a">Air it</button><button type="button" class="btn b2 h" hidden>Hint</button></div><div class="dots">'+W.cuts.map(function(_,k){return'<i class="'+(k<i?'on':'')+'"></i>'}).join('')+'</div></div></div>';
 var q=function(s){return box.querySelector(s)};
 function kept(){return w.filter(function(_,k){return!off[k]}).join(' ')}
 function out(){var t=kept().replace(/[.,!]+(?= )/g,'').replace(/\bDr\b/,'Dr.');q('.air p').textContent=t?'“'+t.charAt(0).toUpperCase()+t.slice(1).replace(/[.,!]*$/,'.')+'”':'(dead air)'}out();
 q('.tiles').onclick=function(e){var b=e.target.closest('button');if(!b||b.disabled)return;var k=b.dataset.k;off[k]=!off[k];b.setAttribute('aria-pressed',!!off[k]);b.classList.remove('hint');sfx('snip');out()};
 q('.h').onclick=function(){var s=c.ok[0].split(' '),z=0,cutk=-1,bad=-1;w.forEach(function(x,k){if(z<s.length&&norm(x)===s[z]){z++;if(off[k]&&bad<0)bad=k}else if(!off[k]&&cutk<0)cutk=k});var t=bad>=0?bad:cutk;if(t<0)return;q('.tiles').children[t].classList.add('hint');q('.msg').textContent=bad>=0?'You’ll want that one back.':'Lose that one.'};
 q('.a').onclick=function(){var k=norm(kept());if(c.ok.indexOf(k)<0){miss++;sfx('no');q('.msg').textContent='“'+(k===norm(c.say)?'That’s just what they said. Who’s going to watch that?':!k?'I can’t air nothing.':W.cutNo[(miss-1)%W.cutNo.length])+'”';q('.h').hidden=false;return}
  save('cut',Math.max(load('cut',0),i+1));[].forEach.call(box.querySelectorAll('.tiles button'),function(b){b.disabled=true});q('.dots').children[i].classList.add('on');
  if(c.key){box.innerHTML='<div class="cut dark"><div class="ft"><p class="big">'+c.aired+'</p></div></div>';sfx('stat');setTimeout(function(){if(!box.isConnected||!box.querySelector('.dark'))return;box.querySelector('.ft').insertAdjacentHTML('beforeend','<p class="num">2</p><div class="row"><a class="btn" href="#tv">What’s the number for?</a></div>');gotKey('b',c.key)},still?0:1900);return}
  sfx('win');q('.msg').innerHTML='<strong>It aired.</strong> '+c.aired;q('.h').hidden=true;var b=q('.a');b.classList.remove('red');b.textContent=home?'Ruin somebody else':'Next: '+W.cast[W.cuts[i+1].who].n;b.onclick=function(){if(home){play('cut',i+1)}else{room2(box,i+1);ov.scrollTop=0}}}}
room2($('cutHome'),0,true);

/* Save One */
function saveOne(box,i,got){if(i>=W.votes.length){save('save',got);box.innerHTML='<div class="score">'+got+' of 5</div><p class="lead">'+(got===0?'The edit never got you. The producers would like a word.':got<3?'The edit got you '+(got===1?'once':'twice')+'. It gets everybody.':'The edit got you '+got+' times. You’re exactly who they make this show for.')+'</p><p class="lead">Somebody is cutting these clips, though. Want to see how it’s done?</p><div class="row"><button type="button" class="btn c">Go to the Cutting Room</button><button type="button" class="btn b2 s">Copy my score</button></div>';
  box.querySelector('.c').onclick=function(){play('cut')};box.querySelector('.s').onclick=function(){var t='The edit fooled me '+got+' out of 5 times on Reality Check. realitycheck.marvynmylk.com';(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(function(){toast('Copied')},function(){toast(t)})};sfx('win');return}
 var v=W.votes[i];box.innerHTML='<p class="lead" style="margin-top:4px">This is what America saw. Who do you save?</p><div class="duel">'+['a','b'].map(function(k,j){var p=v[k];return'<button type="button" data-s="'+p+'">'+P.pr(p)+'<p>'+v.clip[j]+'</p><b>Save '+W.cast[p].n+'</b></button>'}).join('')+'</div>';
 [].forEach.call(box.querySelectorAll('.duel button'),function(b){b.onclick=function(){var s=b.dataset.s,f=v.fool===s;if(f)got++;[].forEach.call(box.querySelectorAll('.duel button'),function(x){x.disabled=true;if(x!==b)x.classList.add('no')});sfx(f?'no':'go');
  box.insertAdjacentHTML('beforeend','<div class="uncut" tabindex="-1"><strong>'+(!v.fool?'The tape runs out here.':v.hon?(f?'You went looking for a trick.':'You trusted your eyes.'):f?'The edit got you.':'You didn’t buy it.')+'</strong>'+v.un+'</div><div class="row"><button type="button" class="btn">'+(i<5?'Next clip':'How did I do?')+'</button></div>');
  var n=box.querySelector('.row .btn');n.onclick=function(){saveOne(box,i+1,got);ov.scrollTop=0};n.scrollIntoView({block:'nearest',behavior:still?'auto':'smooth'});box.querySelector('.uncut').focus({preventScroll:true})}})}

/* arcade */
var GAMES=[['cut','The Cutting Room','Cut up what the players said until it sounds terrible.','#ffc93c'],['save','Save One','Two players, one clip. Then see what they cut out.','#ff86a8'],['labyrinth',0,'No gravity. Push off a wall and hope.','#4fa8ea'],['dock',0,'The ship won’t stop spinning. Park five pods.','#fff1d8'],['signal',0,'Remember the lights. Then remember more.','#ff86a8'],['net',0,'Grab the gold crates. Not the red ones.','#ffc93c'],['beam',0,'Keep the pole level. It doesn’t want to be.','#fff1d8']];
function arcade(){$('games').innerHTML=GAMES.map(function(g){var b=load('best-'+g[0],0),d=load('cut',0),h=g[0]==='cut'?(d?d+' of 8 aired':''):g[0]==='save'?'':b?'Your best: '+b:'';return'<button type="button" class="gm" style="--c:'+g[3]+'" data-play="'+g[0]+'">'+P.ICO[g[0]]+'<span><h3>'+(g[1]||GM.list[g[0]].name)+'</h3><p>'+g[2]+(h?' <span class="hs">'+h+'</span>':'')+'</p></span></button>'}).join('')+[['season','Play a whole season','Get on the ship. See if America saves you.','#4fa8ea','https://marvynmylk.com/play'],['sim','Cast your friends','Put in their names. Find out who betrays who.','#ffc93c','https://marvynmylk.com/simulator']].map(function(g){return'<a class="gm" style="--c:'+g[3]+'" href="'+g[4]+'" target="_blank" rel="noopener">'+P.ICO[g[0]]+'<span><h3>'+g[1]+'</h3><p>'+g[2]+'</p></span></a>'}).join('')}
document.addEventListener('click',function(e){var b=e.target.closest('[data-play]');if(b)play(b.dataset.play)});
function play(g,i){sfx('tap');var from=ov.hidden?null:last;
 if(g==='cut'){var m=openOv('The Cutting Room');if(i==null){i=load('cut',0);if(i>7)i=0}room2(m,i)}
 else if(g==='save')saveOne(openOv('Save One'),0,0);
 else{var d=GM.list[g],m2=openOv(d.name);m2.innerHTML='<p class="lead">'+d.how+'</p><div class="row"><button type="button" class="btn">Start</button></div>';m2.querySelector('.btn').onclick=function(){go(m2,g)}}
 if(from)last=from}
function go(m,g){m.innerHTML='';var t=load('team','');GM.run(m,g,t==='P'?ART.P:ART.A,sfx).then(function(s){if(!m.isConnected)return;var b=load('best-'+g,0),n=s>b;if(n)save('best-'+g,s);
 var k=GAMES.map(function(x){return x[0]}),nx=k[2+(k.indexOf(g)-1)%5];
 m.innerHTML='<div class="score">'+s+'</div><p class="lead">'+(s>=90?'Howie nodded. That has never happened.':s>=60?'Good enough to walk into the Situation Room.':s>=30?'You’re not in a pod. Yet.':'Your team is being very nice about it.')+(n&&b?' That’s your best so far.':b>s?' Your best is '+b+'.':'')+'</p><div class="row"><button type="button" class="btn a">Play again</button><button type="button" class="btn b2 n">Try '+GM.list[nx].name+'</button></div>';sfx(s>=60?'win':'no');
 m.querySelector('.a').onclick=function(){go(m,g)};m.querySelector('.n').onclick=function(){play(nx)}})}

/* TV */
var CH=Object.keys(W.tv).map(Number),ch=load('ch',3),tim,tl=0;if(CH.indexOf(ch)<0)ch=3;
function stopTv(){clearInterval(tim);var v=$('scr').querySelector('video');if(v)v.pause();$('scr').innerHTML=''}
function tune(c,noise){stopTv();ch=c;save('ch',c);tl=0;var T=W.tv[c],S=$('scr');$('chN').textContent=T.n;
 S.innerHTML=(T.yt?'<img src="../images/monster-trailer.jpg" alt="" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">':P.tv(c))+'<div class="sub"><span></span></div><div class="chn">'+c+'</div>';
 all('.guide button',function(b){if(+b.dataset.ch===c)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')});
 var sub=S.querySelector('.sub span');function nx(){sub.textContent=T.l[tl++%T.l.length]}nx();
 if(T.yt){sub.parentNode.remove();var live=/marvynmylk\.com$/.test(location.hostname);S.insertAdjacentHTML('beforeend','<a class="play" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v='+T.yt+'"><span>Play on YouTube</span></a>');if(live)S.querySelector('.play').onclick=function(e){e.preventDefault();S.innerHTML='<iframe style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="autoplay;fullscreen" allowfullscreen title="Season trailer" src="https://www.youtube-nocookie.com/embed/'+T.yt+'?autoplay=1&playsinline=1"></iframe>'};return}
 if(T.film){S.insertAdjacentHTML('beforeend','<button type="button" class="play" style="background:none"><span>Watch it</span></button>');S.querySelector('.play').onclick=function(){clearInterval(tim);S.innerHTML='<video src="signal.mp4" controls autoplay playsinline></video>'}}
 if(!still)tim=setInterval(nx,3300);else{sub.textContent=T.l.join(' ')}
 if(noise&&!still)snow(S)}
function snow(S){sfx('stat');var c=document.createElement('canvas');c.className='stat';c.width=100;c.height=82;S.appendChild(c);var x=c.getContext('2d'),d=x.createImageData(100,82),k=0;(function f(){for(var i=0;i<d.data.length;i+=4){var v=70+Math.random()*90;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}x.putImageData(d,0,0);if(k++<5)setTimeout(f,55);else c.remove()})()}
function flip(d){tune(CH[(CH.indexOf(ch)+d+CH.length)%CH.length],1)}$('chU').onclick=function(){flip(1)};$('chD').onclick=function(){flip(-1)};
all('[data-guide]',function(g){g.innerHTML=CH.map(function(c){return'<button type="button" data-ch="'+c+'"><span class="c">'+c+'</span>'+W.tv[c].n+'</button>'}).join('')});
document.addEventListener('click',function(e){var b=e.target.closest('[data-ch]');if(!b)return;var c=+b.dataset.ch;if(cur==='tv'){tune(c,1);$('scr').scrollIntoView({block:'center',behavior:still?'auto':'smooth'})}else{ch=c;location.hash='tv'}});

/* team */
function team(){var t=load('team','');document.documentElement.style.setProperty('--team',t==='A'?'#4fa8ea':'#ffc93c');var q=$('qz');
 if(t){var T=W.teams[t];q.innerHTML='<div class="badge">'+P.badge(t)+'<div><h3>'+T.n+'</h3><p>With '+T.who+'</p></div></div><p class="lead">'+T.say+'</p><div class="row"><a class="btn" href="#play">Win one for the team</a><button type="button" class="btn b2">Ask me again</button></div>';q.querySelector('button').onclick=function(){save('team','');ask(0,0)};return}ask(0,0)}
function ask(i,a){var q=$('qz');if(i>=W.quiz.length){save('team',a>=3?'A':'P');sfx('win');team();return}var Q=W.quiz[i],o=i%2?[Q[2],Q[1]]:[Q[1],Q[2]];q.innerHTML='<p class="q">'+Q[0]+'</p><div class="op">'+o.map(function(x){return'<button type="button" data-t="'+x[1]+'">'+x[0]+'</button>'}).join('')+'</div>';[].forEach.call(q.querySelectorAll('button'),function(b){b.onclick=function(){sfx('tap');ask(i+1,a+(b.dataset.t==='A'?1:0))}})}
team();
$('hero').insertAdjacentHTML('afterbegin',P.hero());$('podArt').innerHTML=P.pod();
/* visitor counts, live site only */
if(/marvynmylk\.com$/.test(location.hostname)){var gc=document.createElement('script');gc.async=true;gc.src='//gc.zgo.at/count.js';gc.dataset.goatcounter='https://marvynmylk.goatcounter.com/count';document.head.appendChild(gc)}
/* eyes.js sets up the hidden channel as it loads, so wait for it before hiding the page */
show();
})();
