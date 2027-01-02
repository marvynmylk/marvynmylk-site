/* The Long Way Home: the game itself. Words and pictures for the cards are in cards.js. */
(function(){
var W=window.LWH,H=W.help,SU=W.suits,SITE='https://marvynmylk.com/',$=function(i){return document.getElementById(i)};
var TEST=/[?&]fast/.test(location.search),calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
var wait=function(ms){return new Promise(function(r){setTimeout(r,TEST?Math.min(ms,5):ms)})};
var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return '&#'+c.charCodeAt(0)+';'})};
var rnd=function(n){return Math.floor(Math.random()*n)};
/* what this phone remembers: cards kept (and how many times), cards seen */
var KEY='mm-long-way-home',save={got:{},seen:{},snd:1};
try{var old=JSON.parse(localStorage.getItem(KEY));if(old&&old.got)save=old}catch(e){}
function store(){try{localStorage.setItem(KEY,JSON.stringify(save))}catch(e){}}
var have=function(b){return W.cards.filter(function(c){return (!b||c.b==b)&&save.got[c.id]}).length};

/* sound: made on the spot, no files */
var ac;
function note(f,at,len,type,vol){if(!save.snd||!ac)return;var o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.type=type||'triangle';o.frequency.value=f;g.gain.setValueAtTime(vol||.13,t);g.gain.exponentialRampToValueAtTime(.001,t+len);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+len)}
var SND={step:function(){note(330+rnd(60),0,.09)},roll:function(){for(var i=0;i<6;i++)note(140+rnd(120),i*.07,.05,'square',.04)},yes:function(){[523,659,784,1047].forEach(function(f,i){note(f,i*.08,.3)})},no:function(){note(220,0,.2);note(175,.14,.32)},win:function(){[392,523,659,784,659,1047].forEach(function(f,i){note(f,i*.12,.42)})},
 boom:function(){if(!save.snd||!ac)return;var n=ac.sampleRate*1.4,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0),l=0;for(var i=0;i<n;i++){l=l*.97+(Math.random()*2-1)*.03;d[i]=l*4*(1-i/n)}var s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);s.start()}};
addEventListener('pointerdown',function(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state=='suspended')ac.resume()}catch(e){}});

/* pieces */
var PC=[
 {n:'The truck',c:'#e2432f',s:'<path d="M4 30V20H20L25 11H36L40 20H44V30Z" fill="#e2432f"/><path d="M27 14H34L37 20H24Z" fill="#cfeaf5"/><circle cx="14" cy="31" r="5" fill="#14151c"/><circle cx="35" cy="31" r="5" fill="#14151c"/>'},
 {n:'The lightning bug',c:'#8bbf1f',s:H.bug(24,23,.95,'#c9ee3a')},
 {n:'The dog',c:'#a8743f',s:H.dog(23,26,.5,'#a8743f')},
 {n:'The saucer',c:'#3f7be0',s:H.saucer(24,27,.36)},
 {n:'The rocket',c:'#12808f',s:H.rocket(24,23,.38)},
 {n:'The turtle',c:'#2e7d54',s:H.g(22,28,.62,H.p('M-24 8A24 20 0 0 1 24 8Z','#2e7d54')+H.c(31,0,7,'#7ab857')+H.r(-20,7,9,7,'#7ab857',3)+H.r(10,7,9,7,'#7ab857',3))}];
var pcs=function(k){return '<svg viewBox="0 0 48 44" aria-hidden="true">'+PC[k].s+'</svg>'};
var suit=function(s){return '<svg viewBox="-17 -17 34 34" aria-hidden="true">'+SU[s].i+'</svg>'};

/* boards: 39 spaces and home. u = a lift forward, d = knocked back, g = glowing card */
var N=40,UP={5:3,21:3},DN={12:2,17:2,31:2},GL=[8,15,24,34],MIX=[0,1,2,1,0,2,2,0,1];
var BD={
 road:{name:'The Back Road',suits:['vote','bama','wild'],end:'Home',left:'till sunup',up:'Somebody gave you a ride. Up three.',dn:'Train’s coming. Back two.',win:'You beat the sun.',lose:'The sun beat you.',winp:'Porch light’s still on.',losep:'You still keep your cards.',start:'It’s late, and it’s a long way home.'},
 pod:{name:'The Long Fall',suits:['show','tv','sky'],end:'Huntsville',left:'of air left',up:'You caught some gravity. Up three.',dn:'Space junk. Back two.',win:'You made it down.',lose:'Out of air.',winp:'Right there in Huntsville.',losep:'You still keep your cards.',start:'America saved the other one. Time to go home.'}};
var ROLLS=7,BONUS=2;
function kind(b,i){return i==0?'start':i>=N?'end':UP[i]?'up':DN[i]?'dn':GL.indexOf(i)>=0?'glow':BD[b].suits[MIX[i%9]]}
/* a winding path: six rows, bottom to top on the road, top to bottom in the pod */
function pts(b){var raw=[],y0=490,gap=80;
 for(var row=0;row<6;row++){var dir=row%2?-1:1;for(var s=0;s<=40;s++){var x=180+dir*(-128+s*6.4);raw.push([x,y0-row*gap+Math.sin(s/40*Math.PI*2+row)*9])}
  if(row<5)for(var a=1;a<16;a++){var an=a/16*Math.PI,ly=raw[raw.length-a][1];raw.push([308*(dir>0)+52*(dir<0)+dir*Math.sin(an)*26,y0-row*gap-gap/2+Math.cos(an)*gap/2])}}
 var L=[0];for(var i=1;i<raw.length;i++)L[i]=L[i-1]+Math.hypot(raw[i][0]-raw[i-1][0],raw[i][1]-raw[i-1][1]);
 var out=[],k=0;for(i=0;i<=N;i++){var want=L[L.length-1]*i/N;while(k<L.length-1&&L[k]<want)k++;out.push(raw[k])}
 if(b=='pod'){raw=raw.map(function(p){return [360-p[0],540-p[1]]});out=out.map(function(p){return [360-p[0],540-p[1]]})}
 return {path:'M'+raw.map(function(p){return p[0].toFixed(1)+' '+p[1].toFixed(1)}).join('L'),at:out}}
var hills=function(y,f,k){var d='M-1000 900';for(var x=-1000;x<=1360;x+=20)d+='L'+x+' '+(y+Math.sin(x/47+k)*9+Math.sin(x/23+k*3)*4).toFixed(1);return H.p(d+'L1360 900Z',f)};
var pine=function(x,y,k,f){return H.g(x,y,k,H.p('M0-40L14-14H7L18 8H-18L-7-14H-14Z',f)+H.r(-3,8,6,8,f))};
function scene(b){
 if(b=='road'){var tr=[[12,420],[346,395],[178,410],[22,255],[340,235],[190,250],[14,90],[150,92],[232,172],[120,330],[260,330]];
  return hills(66,'#16394a',1)+hills(150,'#133243',2.3)+hills(232,'#102b3a',4)+hills(312,'#0d2532',.6)+hills(396,'#0b1f2b',3)+hills(470,'#091a24',5)
  +tr.map(function(t,i){return pine(t[0],t[1]+8,.8+(i%3)*.14,'#1f4f45')}).join('')
  +'<path class="twk" d="M250 262h9v12h-9zM66 176h8v10h-8z" fill="#ffc83d"/>'
  +H.rep(16,function(j){return '<circle class="twk" style="animation-delay:-'+(j*.7)+'s" cx="'+(j*83%350)+'" cy="'+(120+j*61%390)+'" r="1.9" fill="#dff56a"/>'})}
 return H.rep(190,function(j){return '<circle '+(j%5?'':'class="twk"')+' cx="'+((j+1)*.7548%1*1500-570).toFixed(1)+'" cy="'+((j+1)*.5698%1*480).toFixed(1)+'" r="'+((j%3)*.45+.6)+'" fill="#fff"/>'})
  +H.c(180,1120,640,'#9cc8ff22')+H.c(180,1120,626,'#2d6fd0')+H.p('M90 505Q140 496 180 510 240 500 290 522L300 560 60 560Z','#3f9560')+H.saucer(330,24,.55)+H.c(52,166,0,'#fff')
  +H.c(26,300,19,'#e9e4d4')+H.c(20,294,4,'#c9c2ad')+H.c(32,306,3,'#c9c2ad')}
function drawBoard(b){var P=pts(b),road=b=='road',s='<g id="scene">'+scene(b)+'</g><rect id="dawn" x="-1000" y="-300" width="2400" height="1200" fill="'+(road?'#ff9a4a':'#d41f35')+'" opacity="0" style="mix-blend-mode:soft-light;transition:opacity 1.2s;pointer-events:none"/>';
 s+='<path d="'+P.path+'" fill="none" stroke="'+(road?'#3a4450':'#ffffff22')+'" stroke-width="'+(road?25:3)+'" '+(road?'stroke-linecap="round"':'stroke-dasharray="3 7"')+'/>';
 if(road)s+='<path d="'+P.path+'" fill="none" stroke="#ffc83d99" stroke-width="2" stroke-dasharray="7 9"/>';
 for(var i=0;i<=N;i++){var k=kind(b,i),x=P.at[i][0],y=P.at[i][1],z=SU[k],c=z?z.c:k=='up'?'#8fd14f':k=='dn'?'#9aa3ae':'#fff3d6',ic='';
  if(z)ic=H.g(0,0,.82,z.i);else if(k=='up')ic=H.p('M0-9L9 1H4V9H-4V1H-9Z','#14151c');else if(k=='dn')ic=H.p('M0 9L9-1H4V-9H-4V-1H-9Z','#14151c');
  var end=i==N;if(end)ic=road?H.house(0,-4,.72,'#e2432f'):H.rocket(0,-6,.42);if(i==0)ic='';
  s+='<g class="tile" data-i="'+i+'" transform="translate('+x.toFixed(1)+' '+y.toFixed(1)+')">'+(k=='glow'?'<circle class="twk" r="23" fill="#ffc83d66"/>':'')+'<rect x="-15.5" y="-15.5" width="31" height="31" rx="9" fill="'+(end?'#ffc83d':c)+'" stroke="'+(k=='glow'?'#ffc83d':'#fff3d6')+'" stroke-width="2.6"/>'+ic+'<rect class="ring" x="-18" y="-18" width="36" height="36" rx="11"/><rect x="-24" y="-24" width="48" height="48" fill="transparent"/></g>'}
 $('board').innerHTML=s+'<g id="pcs"></g>';
 $('board').setAttribute('aria-label',BD[b].name+' board');
 G.at=P.at;$('play').style.setProperty('--bg',road?'#1b4358':'#0a1024')}
function placePieces(hop){var by={};G.pl.forEach(function(p){(by[p.pos]=by[p.pos]||[]).push(p)});
 $('pcs').innerHTML=G.pl.map(function(p){var q=G.at[p.pos],m=by[p.pos],j=m.indexOf(p),dx=(j-(m.length-1)/2)*13,up=p===hop?-9:0;
  return '<g transform="translate('+(q[0]+dx-19)+' '+(q[1]-36+up)+')"><circle cx="19" cy="17" r="18" fill="#fff3d6" stroke="'+PC[p.k].c+'" stroke-width="3"/><g transform="translate(3 2) scale(.67)">'+PC[p.k].s+'</g></g>'}).join('')}

/* screens */
var G=null,run=0;
function show(id){['home','setup','play','binder'].forEach(function(s){$(s).hidden=s!=id});$('over').hidden=true;scrollTo(0,0)}
function home(){run++;G=null;show('home');
 document.querySelectorAll('.bd').forEach(function(b){var k=b.dataset.board,n=have(k);b.querySelector('i').textContent=n+' of 30 cards';b.querySelector('i').style.setProperty('--p',n/30*100+'%')});
 $('total').textContent=have()+' of '+W.cards.length}
var people=[{name:'',k:0}],pick='road';
function setup(b){pick=b;$('setname').textContent=BD[b].name;show('setup');drawWho()}
function drawWho(){var solo=people.length==1;
 $('who').innerHTML=people.map(function(p,i){return '<div class="pl"><button class="pc" data-p="'+i+'" aria-label="Change piece. Now: '+PC[p.k].n+'">'+pcs(p.k)+'</button><input id="n'+i+'" maxlength="14" autocomplete="off" aria-label="Name for player '+(i+1)+'" placeholder="'+(solo?'Just me':'Player '+(i+1))+'" value="'+esc(p.name)+'">'+(solo?'':'<button class="x" data-x="'+i+'" aria-label="Remove player '+(i+1)+'">×</button>')+'</div>'}).join('');
 $('addp').hidden=people.length>5;
 $('tip').textContent=solo?'By yourself, you’ve got '+ROLLS+' rolls to make it. Tap your piece to change it.':'First one home wins. Share your screen and have everybody yell out their answer. Miss one, and somebody else can steal the card.'}
$('who').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
 if(b.dataset.p){var p=people[b.dataset.p];do{p.k=(p.k+1)%PC.length}while(people.some(function(o){return o!==p&&o.k==p.k}))}
 if(b.dataset.x)people.splice(b.dataset.x,1);drawWho()});
$('who').addEventListener('input',function(e){people[e.target.id.slice(1)].name=e.target.value});
$('addp').onclick=function(){var k=0;while(people.some(function(o){return o.k==k}))k++;people.push({name:'',k:k});drawWho();$('n'+(people.length-1)).focus()};
document.querySelectorAll('.bd').forEach(function(b){b.onclick=function(){setup(b.dataset.board)}});
document.addEventListener('click',function(e){if(e.target.closest('[data-home]'))home();if(e.target.closest('[data-quit]'))home()});
$('opencards').onclick=binder;
$('snd').onclick=function(){save.snd=save.snd?0:1;store();snd()};function snd(){$('snd').textContent=save.snd?'Sound on':'Sound off';$('snd').setAttribute('aria-pressed',!!save.snd)}snd();
$('start').onclick=function(){play(pick)};

/* wait for a tap on one of several things. Gives up quietly if the player quits. */
function tap(root,sel){return new Promise(function(ok){function h(e){var b=e.target.closest(sel);if(!b||!root.contains(b))return;root.removeEventListener('click',h);ok(b)}root.addEventListener('click',h)})}

function deal(s){ /* new cards first, then ones you missed, then ones you own */
 var c=W.cards.filter(function(x){return x.b==G.b&&x.s==s&&!G.used[x.id]});
 if(!c.length)c=W.cards.filter(function(x){return x.b==G.b&&x.s==s});
 var rank=function(x){return save.got[x.id]?2+Math.min(save.got[x.id],3):save.seen[x.id]?1:0},lo=Math.min.apply(0,c.map(rank));
 c=c.filter(function(x){return rank(x)==lo});var x=c[rnd(c.length)];G.used[x.id]=1;return x}
function meter(){if(!G.solo){$('meter').innerHTML='<b>First one home wins</b>';return}
 var left=ROLLS-G.turn;$('meter').innerHTML=H.rep(ROLLS,function(j){return '<i class="'+(j<left?'':'off')+'"></i>'})+'<span>'+left+(left==1?' roll ':' rolls ')+BD[G.b].left+'</span>';$('meter').setAttribute('aria-label',left+' rolls left');
 var d=G.turn/ROLLS;$('dawn').setAttribute('opacity',(d*d*.95).toFixed(2));
 $('play').style.setProperty('--bg',G.b=='road'?['#1b4358','#1f4a5f','#2b5266','#45606c','#70696a','#a9755a','#d98a4c','#f0a04e'][G.turn]:'#0a1024')}
function folks(){$('people').hidden=G.solo;$('people').innerHTML=G.solo?'':G.pl.map(function(p,i){return '<li class="'+(i==G.who?'on':'')+'">'+pcs(p.k)+esc(p.name)+' · '+p.cards.length+'</li>'}).join('')}
var PIP={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,1],[-1,1],[1,-1]],5:[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],6:[[-1,-1],[1,1],[-1,1],[1,-1],[-1,0],[1,0]]};
function die(n,r){return '<svg class="die'+(r?' roll':'')+'" viewBox="0 0 50 50" role="img" aria-label="'+n+'"><rect x="2" y="2" width="46" height="46" rx="11" fill="#14151c"/>'+PIP[n].map(function(p){return H.c(25+p[0]*12,25+p[1]*12,4.6,'#ffc83d')}).join('')+'</svg>'}

async function play(b){
 var me=++run,alive=function(){return me==run};
 G={b:b,turn:0,who:0,used:{},solo:people.length==1,won:[],pl:people.map(function(p,i){return {name:p.name.trim()||(people.length==1?'You':'Player '+(i+1)),k:p.k,pos:0,cards:[]}})};
 show('play');drawBoard(b);placePieces();meter();folks();
 var first=true;
 while(alive()){
  var p=G.pl[G.who],X=BD[b];folks();
  $('say').textContent=first?X.start:G.solo?(N-p.pos)+' spaces to go.':p.name+', you’re up.';first=false;
  $('acts').innerHTML='<button class="go" data-roll>Roll</button>';
  await tap($('acts'),'[data-roll]');if(!alive())return;
  SND.roll();var d=[1+rnd(6),1+rnd(6)];
  for(var i=0;i<(calm?1:6);i++){$('acts').innerHTML=die(1+rnd(6),1)+die(1+rnd(6),1);await wait(85)}
  if(!alive())return;
  d.sort();var mv=d[0]==d[1]?[d[0],d[0]*2]:d.slice().sort();
  $('say').textContent=d[0]==d[1]?'Doubles! Go '+mv[0]+' or go '+mv[1]+'.':'Pick one. Where do you want to land?';
  var opt=mv.map(function(m){var to=Math.min(N,p.pos+m),k=kind(b,to),z=SU[k];return {m:m,to:to,l:z?z.n:k=='end'?'Home!':k=='up'?'Move up three':'Back two',c:z?z.c:k=='dn'?'#9aa3ae':k=='up'?'#8fd14f':'#ffc83d',k:z?z.k:'#14151c'}});
  $('acts').innerHTML=die(d[0])+opt.map(function(o,j){return '<button class="mv" data-to="'+j+'" style="--c:'+o.c+';--k:'+o.k+'"><b>Go '+o.m+'</b>'+o.l+'</button>'}).join('')+die(d[1]);
  opt.forEach(function(o,j){var t=document.querySelector('.tile[data-i="'+o.to+'"]');t.classList.add('can');t.dataset.to=j});
  var ch=await tap($('play'),'[data-to]');if(!alive())return;
  var go=opt[+ch.dataset.to];
  document.querySelectorAll('.tile.can').forEach(function(t){t.classList.remove('can');delete t.dataset.to});
  $('acts').innerHTML='';$('say').textContent='';
  await walk(p,go.to);if(!alive())return;
  var k=kind(b,p.pos);
  if(k=='up'||k=='dn'){$('say').textContent=k=='up'?X.up:X.dn;await wait(1100);await walk(p,p.pos+(k=='up'?UP[p.pos]:-DN[p.pos]));if(!alive())return;k=kind(b,p.pos);await wait(250)}
  G.turn++;
  if(k!='end'){
   var c=deal(k),won=await ask(c,p,alive);if(!alive())return;
   if(won){folks();if(won===p){$('say').textContent='Got it. Up two more.';await walk(p,Math.min(N,p.pos+BONUS));if(!alive())return;await wait(200)}}
  }
  meter();
  if(p.pos>=N){SND.win();return finish(p)}
  if(G.solo&&G.turn>=ROLLS)return finish(null);
  G.who=(G.who+1)%G.pl.length;
 }}
async function walk(p,to){while(p.pos!=to){p.pos+=to>p.pos?1:-1;SND.step();placePieces(p);await wait(110);placePieces();await wait(70)}}

/* the card */
function face(c,extra){var z=SU[c.s];return '<div class="card in f '+(extra||'')+'" style="--c:'+z.c+'"><svg class="art" viewBox="0 0 200 130" aria-hidden="true">'+c.art+'</svg><div class="tx"><div class="su">'+suit(c.s)+z.n+'</div><h3>'+c.t+'</h3><p>'+c.f+'</p><a target="_blank" rel="noopener" href="'+(c.l?SITE+c.l:c.u[1])+'">'+(c.l?'Read the whole story':'From '+c.u[0])+'</a></div></div>'}
function front(c,body,cls){var z=SU[c.s];return '<div class="card in"><div class="q '+(z.k=='#fff'||c.s=='glow'?'dk ':'')+(cls||'')+'" style="--c:'+z.c+';--k:'+(c.s=='glow'?'#fff3d6':z.k)+'"><div class="su">'+suit(c.s)+z.n+'</div><h3>'+c.q+'</h3>'+body+'</div></div>'}
var ST=$('stage');
function open(h,cls){ST.className=cls||'';ST.innerHTML=h;$('over').hidden=false;$('over').scrollTop=0;ST.focus({preventScroll:true})}
async function ask(c,p,alive){
 var who=G.solo?'':'<p class="who">'+esc(p.name)+(c.play?', this one’s yours':', what do you think?')+'</p>',ok,got=p;
 if(c.play){open(who+front(c,'<div id="mini"></div>','glowq'));ok=await MINI[c.play]($('mini'),alive);if(!alive())return}
 else if(c.o){
  /* shuffle the answers, so the same card isn't the same tap */
  var or=c.o.map(function(_,i){return i}).sort(function(){return Math.random()-.5});
  open(who+front(c,or.map(function(i){return '<button class="op" data-o="'+i+'">'+c.o[i]+'</button>'}).join('')));
  var b=await tap(ST,'[data-o]');if(!alive())return;ok=+b.dataset.o==c.a;
  if(!ok&&!G.solo&&c.o.length>2){
   SND.no();b.classList.add('no');b.disabled=true;
   ST.querySelector('.who').textContent='Nope. Anybody want to steal it?';
   ST.querySelectorAll('.op').forEach(function(x){x.disabled=true});
   var bar=document.createElement('div');bar.className='minis';bar.innerHTML=G.pl.map(function(o,i){return o===p?'':'<button class="ghost" style="margin:0" data-s="'+i+'">'+esc(o.name)+'</button>'}).join('')+'<button class="ghost" style="margin:0" data-s="-1">Just show us</button>';
   ST.appendChild(bar);bar.scrollIntoView({block:'nearest'});var s=await tap(bar,'[data-s]');if(!alive())return;bar.remove();
   if(+s.dataset.s>=0){got=G.pl[+s.dataset.s];ST.querySelector('.who').textContent=got.name+', go.';ST.querySelectorAll('.op:not(.no)').forEach(function(x){x.disabled=false});
    b=await tap(ST,'.op:not(.no)');if(!alive())return;ok=+b.dataset.o==c.a}}
 }else{
  var mid=Math.round((c.min+c.max)/2);
  open(who+front(c,'<div class="num" id="nv">'+mid+'</div><div class="pm"><button data-d="-1" aria-label="One less">−</button><input type="range" id="nr" min="'+c.min+'" max="'+c.max+'" value="'+mid+'" aria-label="Your guess"><button data-d="1" aria-label="One more">+</button></div><button class="op mid" data-lock>That’s my guess</button>'));
  var R=$('nr'),u=function(){$('nv').textContent=R.value};R.oninput=u;ST.querySelectorAll('[data-d]').forEach(function(x){x.onclick=function(){R.value=+R.value+ +x.dataset.d;u()}});
  await tap(ST,'[data-lock]');if(!alive())return;var off=Math.abs(R.value-c.n);ok=off<=c.near;c._=off==0?'Exactly right.':ok?'Close enough.':'You said '+R.value+'.'}
 save.seen[c.id]=1;var fresh=ok&&!save.got[c.id];
 if(ok){save.got[c.id]=(save.got[c.id]||0)+1;got.cards.push(c);G.won.push(c)}store();SND[ok?'yes':'no']();
 var v=c.n!=null?c._:ok?['That’s right.','You got it.','Yep.'][rnd(3)]:['Not quite.','Good guess, though.','Nope.'][rnd(3)];
 var n=have(c.b);
 open('<p class="verdict">'+(ok&&!G.solo?esc(got.name)+' gets it.':v)+'</p>'+face(c,ok&&save.got[c.id]>1||ok&&c.s=='glow'?'gold':'')+'<button class="go" data-next>'+(ok?(fresh?'Keep it':'Got it'):'Put it back')+'</button><p class="who" style="margin-top:12px">'+(fresh?'New card. That’s '+n+' of 30.':ok?'You already had this one, so now it’s gold.':'It’ll come back around.')+'</p>');
 await tap(ST,'[data-next]');$('over').hidden=true;return ok?got:null}

/* glowing cards: each one is a tiny game */
var now=function(){return performance.now()};
function press(b){return new Promise(function(r){b.addEventListener('pointerdown',function h(e){e.preventDefault();b.removeEventListener('pointerdown',h);r(now())});b.addEventListener('keydown',function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();r(now())}})})}
function bars(a,b,l,m){var w=Math.max(a,b,.5);return '<div class="res"><div><i style="width:'+Math.max(2,a/w*52)+'%"></i>You, '+a.toFixed(1)+' sec</div><div class="r"><i style="width:'+b/w*52+'%"></i>'+l+', '+m+' sec</div></div>'}
async function done(el,ok,html){el.insertAdjacentHTML('beforeend',html);await wait(1900);return ok}
var MINI={
 thunder:async function(el,alive){
  el.innerHTML='<div class="mini" id="mb"><svg viewBox="0 0 320 210"><path d="M40 92a34 34 0 0 1 12-64 44 44 0 0 1 84 0 32 32 0 0 1 12 64Z" fill="#4d5b70"/><path id="bo" d="M86 92H112L96 130H114L70 190 84 142H66Z" fill="#ffc83d" opacity="0"/>'+H.house(262,164,1.2,'#fff3d6')+H.r(0,194,320,16,'#1f4f45')+'</svg></div><button class="op big" id="bt">Ready</button>';
  var b=$('bt');await press(b);b.textContent='Wait for it…';b.disabled=true;await wait(900+rnd(900));if(!alive())return;
  $('mb').classList.add('flash');$('bo').setAttribute('opacity',1);b.disabled=false;b.textContent='Boom!';var t=now();
  setTimeout(function(){var q=$('bo');if(q)q.setAttribute('opacity',0)},450);
  var s=(await press(b)-t)/1000;b.remove();if(!alive())return;SND.boom();return done(el,Math.abs(s-5)<=1,bars(s,5,'Thunder','5.0'))},
 blink:async function(el,alive){
  el.innerHTML='<div class="mini"><svg viewBox="0 0 320 210">'+H.rep(14,function(j){return H.c(j*73%320,j*31%120,1.1,'#fff')})+'<path d="M0 210V176Q80 156 160 176T320 172V210Z" fill="#1f4f45"/><g id="he" opacity=".25"><circle cx="0" cy="0" r="30" fill="#d7ff5a55"/><circle cx="0" cy="0" r="9" fill="#e9ff9a"/></g><g id="she" opacity=".12"><circle cx="228" cy="150" r="30" fill="#d7ff5a55"/><circle cx="228" cy="150" r="9" fill="#e9ff9a"/></g></svg></div><button class="op big" id="bt">Ready</button>';
  var he=$('he'),b=$('bt');he.setAttribute('transform','translate(70 90)');he.setAttribute('opacity','.12');await press(b);b.textContent='Watch him…';b.disabled=true;await wait(800+rnd(1200));if(!alive())return;
  for(var i=0;i<=14;i++){he.setAttribute('opacity',1);he.setAttribute('transform','translate('+(70+i*5)+' '+(90+Math.sin(i/14*Math.PI)*26-i*2.6)+')');await wait(32)}
  he.setAttribute('opacity','.1');if(!alive())return;b.disabled=false;b.textContent='Blink back';var t=now(),s=(await press(b)-t)/1000;b.remove();if(!alive())return;$('she').setAttribute('opacity',1);note(880,0,.3);
  return done(el,s>=.9&&s<=2.15,bars(s,1.5,'Her','1 to 2'))},
 crowd:async function(el,alive){
  el.innerHTML='<div class="mini"><svg viewBox="0 0 320 210" id="cr"></svg></div><button class="op big" id="bt">Ready</button>';
  var b=$('bt');await press(b);b.remove();
  var spot=function(x0,f){var o=[];for(var t=0;o.length<67&&t<9000;t++){var a=x0+10+Math.random()*130,y=12+Math.random()*186;if(o.every(function(q){return Math.hypot(q[0]-a,q[1]-y)>11.5}))o.push([a,y])}for(t=0;o.length<67;t++)o.push([x0+12+(t*11)%130,104]);return o.map(function(q){return H.c(q[0],q[1],4.4,f)}).join('')};
  $('cr').innerHTML=spot(0,'#6da2ff')+spot(168,'#ff7a66')+H.r(159,0,2,210,'#fff6');await wait(2000);if(!alive())return;
  $('cr').innerHTML='';el.insertAdjacentHTML('beforeend','<button class="op" data-c="l">The left one</button><button class="op" data-c="r">The right one</button><button class="op" data-c="t">Neither one</button>');
  var x=await tap(el,'[data-c]');return x.dataset.c=='t'},
 moon:async function(el,alive){
  el.innerHTML='<div class="mini"><svg viewBox="0 0 320 210">'+H.stars(20)+H.c(40,190,46,'#3f7be0')+H.c(276,44,26,'#e9e4d4')+H.c(268,38,6,'#c9c2ad')+'<path id="be" d="M70 158L254 56" stroke="#ffc83d" stroke-width="4" stroke-dasharray="14 300" opacity="0"/></svg></div><button class="op big" id="bt">Shine it</button>';
  var b=$('bt');await press(b);var t=now(),be=$('be');be.setAttribute('opacity',1);b.textContent='It landed!';
  setTimeout(function(){be.setAttribute('opacity',0)},160);await wait(80);
  var s=(await press(b)-t)/1000;b.remove();if(!alive())return;be.removeAttribute('stroke-dasharray');be.setAttribute('opacity',1);return done(el,Math.abs(s-1.3)<=.4,bars(s,1.3,'Light','1.3'))},
 coin:async function(el,alive){
  el.innerHTML='<div class="mini"><svg viewBox="0 0 320 210"><g id="co"></g></svg></div><button class="op big" data-c="1">Heads</button><button class="op big" data-c="0">Tails</button>';
  var f=function(h,w){$('co').innerHTML='<ellipse cx="160" cy="105" rx="'+78*w+'" ry="78" fill="#ffc83d"/><ellipse cx="160" cy="105" rx="'+64*w+'" ry="64" fill="#ffe08a"/>'+(w>.5?(h?H.g(160,108,2.1,H.c(0,-10,13,'#a87708')+H.p('M-20 22a20 18 0 0 1 40 0Z','#a87708')):H.g(160,108,1,H.saucer(0,0,.85))):'')};f(1,1);
  var x=await tap(el,'[data-c]'),h=rnd(2);el.querySelectorAll('button').forEach(function(q){q.remove()});
  for(var i=0;i<(calm?2:26);i++){if(!alive())return;f(i%4<2,Math.abs(Math.cos(i*.8))||.1);if(i%4==0)SND.step();await wait(50+i*2)}
  f(h,1);return done(el,h==+x.dataset.c,'<p class="verdict" style="text-align:center">'+(h?'Heads.':'Tails.')+'</p>')},
 breathe:async function(el,alive){
  el.innerHTML='<div class="mini" style="background:#0b0508"><svg viewBox="0 0 320 210">'+[98,222].map(function(x){return '<path d="M'+(x-52)+' 106Q'+x+' 56 '+(x+52)+' 106 '+x+' 144 '+(x-52)+' 106Z" fill="#f7e7e0"/>'+H.c(x,104,23,'#4a2b22')+H.c(x,104,11,'#120806')}).join('')+'<g id="gl" style="transition:fill .6s" fill="#ffc83d">'+[98,222].map(function(x){return '<circle cx="'+x+'" cy="104" r="62" opacity=".16"/><circle cx="'+x+'" cy="104" r="36" opacity=".34"/><circle cx="'+x+'" cy="104" r="12" fill="#fffbe6"/>'}).join('')+'</g></svg></div><button class="op big" id="bt" style="touch-action:none">Hold to breathe in</button>';
  var b=$('bt'),g=$('gl'),t,cols=['#ffc83d','#ff8fbf','#6dff9a','#ff8d5c'],ci=0,iv=setInterval(function(){if(!document.contains(g))return clearInterval(iv);g.setAttribute('fill',cols[++ci%4])},700);
  b.oncontextmenu=function(e){e.preventDefault()};
  t=await press(b);b.textContent='Breathe in…';g.style.transition='opacity 4s linear, fill .6s';g.setAttribute('opacity','1');requestAnimationFrame(function(){g.style.opacity=.05});
  var e=await new Promise(function(r){['pointerup','pointercancel','keyup'].forEach(function(v){addEventListener(v,function(){r(now())},{once:true})})}),s=(e-t)/1000;clearInterval(iv);b.remove();if(!alive())return;
  var ok=Math.abs(s-4)<=.7;g.style.transition='opacity .4s';g.style.opacity=ok?0:1;return done(el,ok,bars(s,4,'Four seconds','4.0'))}
};

/* the end */
function mini(c){var z=SU[c.s];return '<button class="mc '+(save.got[c.id]>1||c.s=='glow'?'gold':'')+'" data-card="'+c.id+'" style="--c:'+z.c+'"><svg viewBox="0 0 200 130" aria-hidden="true">'+c.art+'</svg><span>'+c.t+'</span></button>'}
function finish(w){var X=BD[G.b],b=G.b,cards=G.solo?G.won:w.cards,n=have(b);
 var art=b=='road'?'<svg viewBox="0 0 360 150"><rect width="360" height="150" fill="'+(w?'#1b4358':'#f0a04e')+'"/>'+(w?H.stars(30):H.c(180,104,46,'#ffe9a8'))+'<g transform="translate(0 40)">'+H.p('M0 70Q90 44 180 62T360 58V120H0Z',w?'#0b1f2b':'#7a4a34')+'</g>'+(w?H.c(250,84,44,'#ffc83d22'):'')+H.house(250,80,1.1,'#e2432f')+H.g(w?170:70,w?72:82,1.1,PC[w?w.k:G.pl[0].k].s)+'</svg>'
  :'<svg viewBox="0 0 360 150"><rect width="360" height="150" fill="#0a1024"/>'+H.stars(40)+H.c(180,420,310,w?'#2d6fd0':'#26477e')+H.saucer(310,28,.5)+H.g(w?158:160,w?74:36,1.1,PC[w?w.k:G.pl[0].k].s)+'</svg>';
 open('<div class="endart">'+art+'</div><h2>'+(w?(G.solo?X.win:esc(w.name)+' made it home.'):X.lose)+'</h2><p>'+(w?X.winp:X.losep)+(G.solo?'':' '+G.pl.map(function(p){return esc(p.name)+' got '+p.cards.length}).join(', ')+'.')+'</p>'+(cards.length?'<div class="minis">'+cards.map(mini).join('')+'</div>':'')+'<p><b>'+(n==30?'You have all 30 cards from this board.':'You have '+n+' of 30 cards from this board.')+'</b></p><button class="go" data-a="again">Play again</button><button class="ghost" data-a="other">Try '+BD[b=='road'?'pod':'road'].name+'</button><button class="ghost" data-a="cards">My cards</button>','end');
 var me=run,hold=ST.innerHTML;
 ST.onclick=function(e){if(me!=run){ST.onclick=null;return}var c=e.target.closest('[data-card]'),a=e.target.closest('[data-a]');
  if(c){peek(c.dataset.card,function(){open(hold,'end')});return}
  if(!a)return;ST.onclick=null;if(a.dataset.a=='again')play(b);else if(a.dataset.a=='other')setup(b=='road'?'pod':'road');else binder()}}
function peek(id,back){var c=W.cards.find(function(x){return x.id==id});open(face(c,save.got[id]>1||c.s=='glow'?'gold':'')+'<button class="go" data-close>Close</button>');ST.querySelector('[data-close]').onclick=function(e){e.stopPropagation();back()}}
function binder(){run++;show('binder');var n=have();$('bcount').textContent=n?'You have '+n+' of '+W.cards.length+'. Tap one to read it again. Get a card right twice and it turns gold.':'Nothing yet. Play a board, get a card right, and it shows up here.';
 $('sets').innerHTML=['road','pod'].map(function(b){return BD[b].suits.concat('glow').map(function(s){var c=W.cards.filter(function(x){return x.b==b&&x.s==s}),g=c.filter(function(x){return save.got[x.id]}).length,z=SU[s];
  return '<div class="st"><h3>'+(s=='glow'?'Glowing, '+BD[b].name:z.n)+'</h3><span>'+g+' of '+c.length+'</span></div><div class="grid">'+c.map(function(x){return save.got[x.id]?mini(x):'<div class="mc un" style="--c:'+z.c+'" aria-label="Not found yet">'+suit(s)+'</div>'}).join('')+'</div>'}).join('')}).join('')}
$('sets').addEventListener('click',function(e){var c=e.target.closest('[data-card]');if(c)peek(c.dataset.card,function(){$('over').hidden=true})});

/* pictures on the front page */
$('heroart').innerHTML='<rect x="-600" width="1600" height="300" fill="#0e2230"/>'+H.rep(60,function(j){return '<circle class="'+(j%4?'':'twk')+'" cx="'+((j+1)*.7548%1*1500-550).toFixed(1)+'" cy="'+((j+1)*.5698%1*215).toFixed(1)+'" r="'+(j%3*.4+.7)+'" fill="#fff"/>'})+H.saucer(318,128,.62)+H.p('M290 140L346 140 372 226 262 226Z','#ffc83d1f')+H.p('M-600 236Q-300 196 0 226T400 216 1000 226V300H-600Z','#16394a')+H.p('M-600 262Q-250 236 60 254T420 244 1000 258V300H-600Z','#0b1f2b')+H.p('M150 300Q190 268 150 254 120 244 168 232L176 232Q140 246 176 256 236 272 222 300Z','#55616e')+H.c(70,214,44,'#ffc83d22')+H.house(70,222,1)+pine(20,240,1.1,'#1f4f45')+pine(112,244,.9,'#1f4f45')+pine(300,250,1.2,'#1f4f45')+pine(376,244,1,'#1f4f45')+H.g(178,246,.9,PC[0].s)+H.rep(8,function(j){return '<circle class="twk" style="animation-delay:-'+j*.8+'s" cx="'+(30+j*47)+'" cy="'+(200+j*29%50)+'" r="2.2" fill="#dff56a"/>'});
document.querySelector('.road svg').innerHTML='<rect x="-400" width="1000" height="110" fill="#1b4358"/>'+H.g(-300,0,1,H.p('M0 70Q150 44 300 66T600 60 900 70V120H0Z','#0b1f2b'))+H.p('M70 110Q110 86 84 74L92 73Q128 86 112 110Z','#55616e')+H.c(150,62,34,'#ffc83d22')+H.house(150,62,.9,'#e2432f')+pine(30,72,1,'#1f4f45')+pine(52,78,.8,'#1f4f45')+H.bug(100,34,.55,'#d7ff5a','#0a1410')+H.g(70,54,.8,PC[0].s);
document.querySelector('.pod svg').innerHTML='<rect x="-400" width="1000" height="110" fill="#0a1024"/>'+H.stars(30)+H.c(100,260,180,'#2d6fd0')+H.p('M60 90Q90 84 118 92L140 110H40Z','#3f9560')+H.saucer(150,34,.6)+H.l('M108 32L84 54','#ff8a3d',7)+H.c(78,60,11,'#cfd6e4')+H.c(77,61,7,'#9fd8ea');
window.LWHtest={save:save,MINI:MINI,cards:W.cards,G:function(){return G},face:face,open:open};
home();
})();
