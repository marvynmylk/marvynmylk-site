/* The Long Way Home: how the game plays. Card words are in cards.js, art is baked by tools/longway/. */
(function(){
var W=window.LWH,SP=window.LWHspaces,DIR='the-long-way-home/art/',SITE=window.LWHsite||'../',$=function(i){return document.getElementById(i)};
var TEST=/[?&]fast/.test(location.search),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var wait=function(ms){return new Promise(function(r){setTimeout(r,TEST?Math.min(ms,5):ms)})};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})};
var rnd=function(n){return Math.floor(Math.random()*n)},now=function(){return performance.now()};
/* what this phone remembers: cards kept, cards seen, rules already explained */
var KEY='mm-long-way-home',save={got:{},seen:{},snd:1};
try{var old=JSON.parse(localStorage.getItem(KEY));if(old&&old.got)save=old}catch(e){}
save.told=save.told||{};
function store(){try{localStorage.setItem(KEY,JSON.stringify(save))}catch(e){}}
function tell(k,t){if(save.told[k])return '';save.told[k]=1;store();return t}
var have=function(b){return W.cards.filter(function(c){return c.b==b&&save.got[c.id]}).length};

var ac;
function note(f,at,len,type,vol){if(!save.snd||!ac)return;var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(vol||.13,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len)}
var SND={step:function(){note(330+rnd(60),0,.09)},roll:function(){for(var i=0;i<6;i++)note(140+rnd(120),i*.07,.05,'square',.04)},yes:function(){[523,659,784,1047].forEach(function(f,i){note(f,i*.08,.3)})},no:function(){note(220,0,.2);note(175,.14,.32)},win:function(){[392,523,659,784,659,1047].forEach(function(f,i){note(f,i*.12,.42)})},
 boom:function(){if(!save.snd||!ac)return;var n=ac.sampleRate*1.4,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0),l=0;for(var i=0;i<n;i++){l=l*.97+(Math.random()*2-1)*.03;d[i]=l*4*(1-i/n)}var s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.start()}};
addEventListener('pointerdown',function(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state=='suspended')ac.resume()}catch(e){}});

/* the two boards. Space numbers match tools/longway/art.js */
var N=26,ROLLS=6,BONUS=2,UP={4:9},DN={14:12},STAR=[5,11,17,22];
var NUM=['no','one','two','three','four','five','six'];
var BD={
 road:{suits:['vote','bama','wild'],pc:'truck',w:'19%',goal:'Get home before the sun comes up.',sub:'You’ve got six rolls.',far:function(n){return n+(n==1?' space':' spaces')+' from home'},left:function(n){return n==1?'Last roll. The sun’s almost up.':NUM[n][0].toUpperCase()+NUM[n].slice(1)+' rolls till the sun’s up'},
  up:'You cut behind the barn. Up five.',dn:'Train’s coming. Back two.',win:'You made it home.',winp:'And it’s still dark out.',lose:'The sun beat you.',losep:function(n){return 'You were '+n+(n==1?' space':' spaces')+' from home.'},
  all:'They’re about Alabama, voting and things that live outside.',o:'Get the truck home.',op:'Alabama, voting, and bugs that blink. Beat the sun.'},
 pod:{suits:['show','tv','sky'],pc:'pod',w:'13.5%',goal:'Get back to Earth before you run out of air.',sub:'You’ve got six rolls.',far:function(n){return n+(n==1?' space':' spaces')+' from Earth'},left:function(n){return n==1?'Last roll. Hold your breath.':'Enough air for '+NUM[n]+' more rolls'},
  up:'You swung around the Moon. Up five.',dn:'You hit an old satellite. Back two.',win:'You made it back.',winp:'You came down right outside Huntsville.',lose:'You ran out of air.',losep:function(n){return 'You were '+n+(n==1?' space':' spaces')+' from Earth.'},
  all:'They’re about space, reality TV and my book, The Monster on TV.',o:'Now fall out of a spaceship.',op:'Space, reality TV, and the show from my book.'}};
var G=null,run=0,board='road',people=null;

function draw(){ /* set the table */
 var X=BD[board],g=$('game');g.className=board;$('land').src=DIR+board+'.webp';
 $('big').textContent=X.goal;$('small').textContent=G.solo?X.sub:'First one there wins.';
 g.style.setProperty('--d',0);
 $('pcs').innerHTML='<i class="home"></i>'+G.pl.map(function(p){return '<div class="pc" style="--w:'+X.w+'"><img src="'+DIR+X.pc+p.k+'.webp" alt=""></div>'}).join('');
 G.pl.forEach(function(p,i){p.el=$('pcs').querySelectorAll('.pc')[i]});place();mine();other();
 $('over2').hidden=true}
function place(hop){var by={};G.pl.forEach(function(p){(by[p.pos]=by[p.pos]||[]).push(p)});
 G.pl.forEach(function(p){var a=SP[board][p.pos],m=by[p.pos],j=m.indexOf(p),n=m.length,b=SP[board][Math.min(N,p.pos+1)];
  if(b[0]!=a[0])p.el.classList.toggle('l',board=='road'&&b[0]<a[0]);
  p.el.style.left=a[0]+(j-(n-1)/2)*(n>3?4:7)+'%';p.el.style.top=a[1]+(n>1?(j%2)*1.6:0)+'%';p.el.style.setProperty('--r',board=='pod'?(p.pos%3-1)*7+'deg':'0deg');p.el.classList.toggle('hop',p===hop);p.el.classList.toggle('now',p===G.pl[G.who])})}
function status(){var X=BD[board],p=G.pl[G.who],n=N-p.pos;
 if(G.solo){$('big').textContent=X.far(n);$('small').textContent=X.left(ROLLS-G.turn);var d=G.turn/ROLLS;$('game').style.setProperty('--d',board=='road'?d.toFixed(2):(d*d*.8).toFixed(2))}
 else{$('big').textContent=p.name+', you’re '+(n==N?'up':X.far(n));$('small').innerHTML='<span class="sc">'+G.pl.map(function(q,i){return '<span class="'+(i==G.who?'on':'')+'">'+esc(q.name)+' '+q.cards.length+'</span>'}).join('')+'</span>'}}
function tap(root,sel){return new Promise(function(ok){function h(e){var b=e.target.closest(sel);if(!b||!root.contains(b)||b.disabled)return;root.removeEventListener('click',h);ok(b)}root.addEventListener('click',h)})}
function deal(star){var c=W.cards.filter(function(x){return x.b==board&&(x.s=='glow')==star&&!G.used[x.id]});
 if(!c.length)c=W.cards.filter(function(x){return x.b==board&&(x.s=='glow')==star});
 var rank=function(x){return (save.got[x.id]?2+Math.min(save.got[x.id],3):save.seen[x.id]?1:0)*10+(x.s==G.last&&!star?5:0)},lo=Math.min.apply(0,c.map(rank));
 c=c.filter(function(x){return rank(x)==lo});
 if(!save.told.card&&!star){var e=c.filter(function(x){return x.first});if(e.length)c=e}
 var x=c[rnd(c.length)];G.used[x.id]=1;G.last=x.s;return x}
var dieImg=function(n){return '<img src="'+DIR+'die'+n+'.webp" alt="'+n+'" width="187" height="187">'};

async function play(){
 var me=++run,alive=function(){return me==run},ps=people;
 $('over').hidden=true;
 G={turn:0,who:0,used:{},won:[],solo:!ps,last:'',pl:(ps||[{name:'You',k:0}]).map(function(p,i){return {name:p.name.trim()||'Player '+(i+1),k:p.k,pos:0,cards:[]}})};
 draw();var face=6,first=true;
 while(alive()){
  var p=G.pl[G.who],X=BD[board];if(!first)status();else if(!G.solo)$('small').textContent=p.name+' goes first.';
  $('acts').innerHTML='<button class="die" data-roll aria-hidden="true" tabindex="-1">'+dieImg(face)+'</button><button class="go" data-roll>'+(first?'Roll':'Roll again')+'</button>';
  if(!G.solo&&!first)$('acts').querySelector('.go').textContent='Roll';
  place();
  await tap($('acts'),'[data-roll]');if(!alive())return;
  $('say').textContent='';$('over2').hidden=false;SND.roll();
  for(var i=0;i<(calm?1:7);i++){$('acts').innerHTML='<div class="die roll">'+dieImg(1+rnd(6))+'</div>';await wait(90)}
  if(!alive())return;face=1+rnd(6);$('acts').innerHTML='<div class="die">'+dieImg(face)+'</div>';await wait(420);if(!alive())return;
  first=false;$('pcs').querySelector('.home').style.display='none';
  await walk(p,Math.min(N,p.pos+face));if(!alive())return;
  var hop=UP[p.pos]||DN[p.pos];
  if(hop){$('say').textContent=UP[p.pos]?X.up:X.dn;await wait(1500);if(!alive())return;await walk(p,hop);if(!alive())return;await wait(300)}
  G.turn++;
  if(p.pos<N){
   var star=STAR.indexOf(p.pos)>=0;await wait(250);
   var won=await ask(deal(star),p,alive,star);if(!alive())return;
   if(won===p){$('say').textContent='Right answer. Up two.';await walk(p,Math.min(N,p.pos+BONUS));if(!alive())return;await wait(350);if(p.pos<N)$('say').textContent=''}
  }
  if(!alive())return;
  if(p.pos>=N){SND.win();return finish(p)}
  if(G.solo&&G.turn>=ROLLS){$('game').style.setProperty('--d',1);await wait(900);if(alive())finish(null);return}
  G.who=(G.who+1)%G.pl.length;
 }}
async function walk(p,to){while(p.pos!=to){if(Math.abs(to-p.pos)>=5&&UP[p.pos]==to)p.pos=to;else p.pos+=to>p.pos?1:-1;SND.step();place(p);await wait(130);place();await wait(110)}}

/* cards */
var img=function(c,s){return '<img class="art" src="'+DIR+(s?'s/':'')+c.id+'.webp" alt="" width="1080" height="702">'};
function back(c,extra){return '<div class="card in '+(extra||'')+'">'+img(c)+'<div class="fx"><h3>'+c.t+'</h3><p>'+c.f+'</p><a target="_blank" rel="noopener" href="'+(c.l?SITE+c.l:c.u[1])+'">'+(c.l?'Read the whole thing':'I got this from '+c.u[0])+'</a></div></div>'}
function front(c,body,cls){return '<div class="card in '+(cls||'')+'"><div class="qq"><h3>'+c.q+'</h3></div>'+body+'</div>'}
var ST=$('stage');
function open(h){ST.onclick=null;ST.innerHTML=h;$('over').hidden=false;$('over').scrollTop=0;ST.focus({preventScroll:true})}
var tipp=function(t){return t?'<p class="tip">'+t+'</p>':''};
async function ask(c,p,alive,star){
 var ok,got=p,who=G.solo?'':esc(p.name)+(c.play?', this one’s yours.':', what’s your answer?'),pre;
 if(c.play){pre=who||tell('star','You hit a star. Stars are little games.');open(tipp(pre)+front(c,'<div id="mini"></div>','sg'));ok=await MINI[c.play]($('mini'),alive);if(!alive())return}
 else if(c.o){
  pre=who||tell('card','Take a guess. Get it right and you keep the card and move up two.');
  var or=c.o.map(function(_,i){return i}).sort(function(){return Math.random()-.5});
  open(tipp(pre)+front(c,'<div>'+or.map(function(i){return '<button class="op" data-o="'+i+'">'+c.o[i]+'</button>'}).join('')+'</div>'));
  var b=await tap(ST,'[data-o]');if(!alive())return;ok=+b.dataset.o==c.a;
  if(!ok&&!G.solo&&c.o.length>2){
   SND.no();b.classList.add('no');b.disabled=true;ST.querySelector('.tip').textContent='Nope. Does anybody want to steal it?';
   ST.querySelectorAll('.op').forEach(function(x){x.disabled=true});
   var bar=document.createElement('p');bar.className='gl';bar.innerHTML=G.pl.map(function(o,i){return o===p?'':'<button data-s="'+i+'">'+esc(o.name)+'</button>'}).join('')+'<button data-s="-1">Just show us</button>';
   ST.appendChild(bar);var s=await tap(bar,'[data-s]');if(!alive())return;bar.remove();
   if(+s.dataset.s>=0){got=G.pl[+s.dataset.s];ST.querySelector('.tip').textContent='Go ahead, '+got.name+'.';ST.querySelectorAll('.op:not(.no)').forEach(function(x){x.disabled=false});
    b=await tap(ST,'.op:not(.no)');if(!alive())return;ok=+b.dataset.o==c.a}}
 }else{
  pre=who||tell('num','Slide it to your guess. You just have to be close.');if(!who&&!save.told.card)tell('card','');
  var mid=Math.round((c.min+c.max)/2);
  open(tipp(pre)+front(c,'<div class="num" id="nv">'+mid+'</div><div class="pm"><button data-d="-1" aria-label="One less">−</button><input type="range" id="nr" min="'+c.min+'" max="'+c.max+'" value="'+mid+'" aria-label="Your guess"><button data-d="1" aria-label="One more">+</button></div><button class="op mid" data-lock>That’s my guess</button>'));
  var R=$('nr'),u=function(){$('nv').textContent=R.value};R.oninput=u;ST.querySelectorAll('[data-d]').forEach(function(x){x.onclick=function(){R.value=+R.value+ +x.dataset.d;u()}});
  await tap(ST,'[data-lock]');if(!alive())return;var off=Math.abs(R.value-c.n);ok=off<=c.near;c._=off==0?'That’s exactly it!':ok?'Close enough!':'You said '+R.value+'.'}
 save.seen[c.id]=1;var fresh=ok&&!save.got[c.id];
 if(ok){save.got[c.id]=(save.got[c.id]||0)+1;got.cards.push(c);G.won.push(c)}store();SND[ok?'yes':'no']();mine();
 var v=c.n!=null?c._:ok?['Yes!','You got it!','That’s right!'][rnd(3)]:['Not quite.','Nope.','Good guess, though.'][rnd(3)],n=have(board);
 open('<p class="vd">'+(ok&&!G.solo?esc(got.name)+' gets it!':v)+'</p>'+back(c,save.got[c.id]>1&&ok?'gold':'')+'<button class="go" data-next>'+(fresh?'Keep it':'Keep going')+'</button><p class="aft">'+(fresh?'That’s '+n+' of 30 cards.':ok?'You got it twice, so now it’s gold.':'You’ll get another shot at this one.')+'</p>');
 await tap(ST,'[data-next]');$('over').hidden=true;return ok?got:null}

/* the star games */
function press(b){return new Promise(function(r){b.addEventListener('pointerdown',function h(e){e.preventDefault();b.removeEventListener('pointerdown',h);r(now())});b.addEventListener('keydown',function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();r(now())}})})}
function bars(a,b,l,m){var w=Math.max(a,b,.5);return '<div class="res"><div><i style="width:'+Math.max(2,a/w*50)+'%"></i>You, '+a.toFixed(1)+' sec</div><div class="r"><i style="width:'+b/w*50+'%"></i>'+l+', '+m+' sec</div></div>'}
async function done(el,ok,html){el.insertAdjacentHTML('beforeend',html);await wait(2000);return ok}
var scene=function(k,svg){return '<div class="mini" id="mb"><img src="'+DIR+k+'.webp" alt=""><svg viewBox="0 0 200 130"><defs><radialGradient id="gw"><stop offset="0" stop-color="#fffbe0"/><stop offset=".16" stop-color="#ffe27a"/><stop offset=".4" stop-color="#e6c84a" stop-opacity=".35"/><stop offset="1" stop-color="#e6c84a" stop-opacity="0"/></radialGradient></defs>'+svg+'</svg></div><button class="op mid" id="bt">'};
var MINI={
 thunder:async function(el,alive){
  el.innerHTML=scene('g-storm','<path id="bo" d="M48 60H66L56 84H67L40 118 50 90H38Z" fill="#ffd75e" opacity="0"/>')+'I’m ready</button>';
  var b=$('bt');await press(b);b.textContent='Wait for the flash…';b.disabled=true;await wait(900+rnd(900));if(!alive())return;
  $('mb').classList.add('flash');$('bo').setAttribute('opacity',1);b.disabled=false;b.textContent='Boom!';var t=now();
  setTimeout(function(){var q=$('bo');if(q)q.setAttribute('opacity',0)},500);
  var s=(await press(b)-t)/1000;b.remove();if(!alive())return;SND.boom();return done(el,Math.abs(s-5)<=1,bars(s,5,'Thunder','5.0'))},
 blink:async function(el,alive){
  el.innerHTML=scene('g-field','<circle id="he" r="22" fill="url(#gw)" opacity=".1"/><circle id="she" cx="146" cy="98" r="22" fill="url(#gw)" opacity=".06"/>')+'I’m ready</button>';
  var he=$('he'),b=$('bt');he.setAttribute('transform','translate(44 56)');await press(b);b.textContent='Watch him…';b.disabled=true;await wait(800+rnd(1200));if(!alive())return;
  for(var i=0;i<=14;i++){he.setAttribute('opacity',1);he.setAttribute('transform','translate('+(44+i*3)+' '+(56+Math.sin(i/14*Math.PI)*16-i*1.6)+')');await wait(32)}
  he.setAttribute('opacity','.08');if(!alive())return;b.disabled=false;b.textContent='Blink back';var t=now(),s=(await press(b)-t)/1000;b.remove();if(!alive())return;$('she').setAttribute('opacity',1);note(880,0,.3);
  return done(el,s>=.9&&s<=2.15,bars(s,1.5,'Her','1 to 2'))},
 crowd:async function(el,alive){
  el.innerHTML='<div class="mini"><svg viewBox="0 0 200 130" id="cr"></svg></div><button class="op mid" id="bt">I’m ready</button>';
  var b=$('bt');await press(b);b.remove();
  var spot=function(x0,f){var o=[];for(var t=0;o.length<67&&t<9000;t++){var a=x0+7+Math.random()*80,y=8+Math.random()*114;if(o.every(function(q){return Math.hypot(q[0]-a,q[1]-y)>7.2}))o.push([a,y])}for(t=0;o.length<67;t++)o.push([x0+8+(t*7)%80,66]);return o.map(function(q){return '<ellipse cx="'+q[0]+'" cy="'+q[1]+'" rx="2.9" ry="2.6" fill="'+f+'"/>'}).join('')};
  $('cr').innerHTML=spot(0,'#6d9bd0')+spot(106,'#d8604a')+'<path d="M100 0V130" stroke="#efdcb8" stroke-width="1.5"/>';await wait(2000);if(!alive())return;
  $('cr').innerHTML='';el.insertAdjacentHTML('beforeend','<div><button class="op" data-c="l">The left one</button><button class="op" data-c="r">The right one</button><button class="op" data-c="t">They’re the same</button></div>');
  var x=await tap(el,'[data-c]');return x.dataset.c=='t'},
 moon:async function(el,alive){
  el.innerHTML=scene('g-moonshot','<path id="be" d="M42 92L158 36" stroke="#ffd75e" stroke-width="3" stroke-linecap="round" stroke-dasharray="9 300" opacity="0"/>')+'Shine it</button>';
  var b=$('bt');await press(b);var t=now(),be=$('be');be.setAttribute('opacity',1);b.textContent='It landed!';
  setTimeout(function(){be.setAttribute('opacity',0)},160);await wait(80);
  var s=(await press(b)-t)/1000;b.remove();if(!alive())return;be.removeAttribute('stroke-dasharray');be.setAttribute('opacity',1);return done(el,Math.abs(s-1.3)<=.4,bars(s,1.3,'Light','1.3'))},
 coin:async function(el,alive){
  el.innerHTML='<div class="mini"><img id="co" src="'+DIR+'g-heads.webp" alt=""><img id="ct" src="'+DIR+'g-tails.webp" alt="" style="opacity:0"></div><div><button class="op mid" data-c="1">Heads</button><button class="op mid" data-c="0">Tails</button></div>';
  var f=function(h,w){$('ct').style.opacity=h?0:1;$('co').style.transform=$('ct').style.transform='scaleX('+w+')'},x=await tap(el,'[data-c]'),h=rnd(2);x.parentNode.remove();
  for(var i=0;i<(calm?2:26);i++){if(!alive())return;f(i%4<2,Math.abs(Math.cos(i*.8))||.1);if(i%4==0)SND.step();await wait(50+i*2)}
  f(h,1);return done(el,h==+x.dataset.c,'<p class="num" style="font-size:38px;margin:4px 0 10px">'+(h?'Heads':'Tails')+'</p>')},
 breathe:async function(el,alive){
  el.innerHTML='<div class="mini"><img src="'+DIR+'lora-shut.webp" alt=""><img id="lo" src="'+DIR+'lora-open.webp" alt="Lora, with her eyes glowing"></div><button class="op mid" id="bt" style="touch-action:none;user-select:none;-webkit-user-select:none">Hold to breathe in</button>';
  var b=$('bt'),g=$('lo'),t;b.oncontextmenu=function(e){e.preventDefault()};
  t=await press(b);b.textContent='Breathe in…';g.style.transition='opacity 4s linear';requestAnimationFrame(function(){g.style.opacity=0});
  var e=await new Promise(function(r){['pointerup','pointercancel','keyup'].forEach(function(v){addEventListener(v,function(){r(now())},{once:true})})}),s=(e-t)/1000;b.remove();if(!alive())return;
  var ok=Math.abs(s-4)<=.7;g.style.transition='opacity .3s';g.style.opacity=ok?0:1;return done(el,ok,bars(s,4,'Four seconds','4.0'))}
};

/* the end, the cards you've kept, and friends */
var small=function(c){return '<button class="mc '+(save.got[c.id]>1?'gold':'')+'" data-card="'+c.id+'"><img src="'+DIR+'s/'+c.id+'.webp" alt="" width="238" height="154" loading="lazy">'+c.t+'</button>'};
function finish(w){var X=BD[board],cards=G.solo?G.won:w.cards,n=have(board),p=G.pl[0];
 status();if(w&&G.solo){$('big').textContent=X.win;$('small').textContent=X.winp}if(!w)$('small').textContent=X.lose;
 $('acts').innerHTML='<button class="go" data-again>Play again</button>';$('say').textContent='';$('acts').querySelector('button').onclick=play;
 open('<p class="vd">'+(w?(G.solo?X.win:esc(w.name)+' made it first!'):X.lose)+'</p><p class="aft">'+(w?(G.solo?X.winp:G.pl.map(function(q){return esc(q.name)+' got '+q.cards.length+(q.cards.length==1?' card':' cards')}).join(', ')+'.'):X.losep(N-p.pos))+'</p>'+(cards.length?'<div class="fan">'+cards.map(small).join('')+'</div>':'')+'<p class="aft">'+(n==30?'<b>You found all 30 cards.</b>':'You’ve found <b>'+n+' of 30</b> cards here.'+(w?'':' You keep those.'))+'</p><button class="go" data-a="again">'+(w?'Play again':'Try again')+'</button><p class="gl"><button data-a="other">'+(board=='road'?'Now fall out of a spaceship':'Now get the truck home')+'</button><button data-a="cards">See my cards</button></p>');
 var hold=ST.innerHTML,hook=function(){ST.onclick=function(e){var c=e.target.closest('[data-card]'),a=e.target.closest('[data-a]');
  if(c)return peek(c.dataset.card,function(){open(hold);hook()});if(!a)return;ST.onclick=null;$('over').hidden=true;
  if(a.dataset.a=='again')play();else if(a.dataset.a=='other')go(board=='road'?'pod':'road');else $('mine').scrollIntoView({behavior:calm?'auto':'smooth'})}};hook()}
function peek(id,then){var c=W.cards.find(function(x){return x.id==id});open(back(c,save.got[id]>1?'gold':'')+'<button class="go" data-close>Close</button>');ST.querySelector('[data-close]').onclick=function(e){e.stopPropagation();then()}}
function mine(){var n=have(board),c=W.cards.filter(function(x){return x.b==board});c.sort(function(a,b){return !!save.got[b.id]-!!save.got[a.id]});
 $('mh').textContent=n==30?'You found all 30 cards':n?'You’ve found '+n+' of 30 cards':'There are 30 cards on this board';$('mp').textContent=n==30?'Get one right twice and it turns gold.':BD[board].all;
 $('grid').innerHTML=c.slice(0,n).map(small).join('');$('left').innerHTML=c.slice(n).map(function(){return '<div class="un"></div>'}).join('')}
$('grid').addEventListener('click',function(e){var c=e.target.closest('[data-card]');if(c)peek(c.dataset.card,function(){$('over').hidden=true})});
function other(){var o=board=='road'?'pod':'road',a=$('other');a.href='#'+o;a.querySelector('img').src=DIR+o+'.webp';a.querySelector('img').style.objectPosition=o=='road'?'100% 14%':'0 24%';a.querySelector('b').textContent=BD[o].o;a.querySelector('small').textContent=BD[o].op}
function go(b){if(b!=board){board=b;try{history.replaceState(null,'','#'+b)}catch(e){}}play();scrollTo({top:0})}
$('other').onclick=function(e){e.preventDefault();go(board=='road'?'pod':'road')};
addEventListener('hashchange',function(){var h=location.hash.slice(1);if(BD[h]&&h!=board)go(h)});
function snd(){$('snd').textContent=save.snd?'Turn sound off':'Turn sound on'}snd();$('snd').onclick=function(){save.snd=save.snd?0:1;store();snd()};
$('over2').onclick=function(){play();scrollTo({top:0,behavior:calm?'auto':'smooth'})};
$('friends').onclick=function(){var l=(people||[{name:'',k:0},{name:'',k:1}]).slice();
 (function show(){open('<p class="vd">Who’s playing?</p><div class="card">'+l.map(function(p,i){return '<div class="pl"><img src="'+DIR+BD[board].pc+p.k+'.webp" alt=""><input id="n'+i+'" maxlength="12" autocomplete="off" aria-label="Player '+(i+1)+'" placeholder="Player '+(i+1)+'" value="'+esc(p.name)+'">'+(l.length>2?'<button class="x" data-x="'+i+'" aria-label="Take out player '+(i+1)+'">×</button>':'')+'</div>'}).join('')+(l.length<6?'<button class="tx" data-add>Add somebody</button>':'')+'</div><p class="aft">Share your screen and yell out your answers. If somebody misses, you can steal their card.</p><button class="go" data-go>Start</button><p class="gl"><button data-solo>'+(people?'Just me this time':'Never mind')+'</button></p>');
  ST.oninput=function(e){l[+e.target.id.slice(1)].name=e.target.value};
  ST.onclick=function(e){var b=e.target.closest('button');if(!b)return;
   if(b.dataset.x){l.splice(+b.dataset.x,1);show()}
   else if('add' in b.dataset){var k=0;while(l.some(function(o){return o.k==k}))k++;l.push({name:'',k:k});show();$('n'+(l.length-1)).focus()}
   else if('go' in b.dataset){ST.onclick=ST.oninput=null;people=l;play();scrollTo({top:0})}
   else if('solo' in b.dataset){ST.onclick=ST.oninput=null;$('over').hidden=true;if(people){people=null;play()}}}})()};
if(BD[location.hash.slice(1)])board=location.hash.slice(1);
play();
if(TEST)window.LWHtest={cards:W.cards,save:save,MINI:MINI,open:open,G:function(){return G}};
})();
