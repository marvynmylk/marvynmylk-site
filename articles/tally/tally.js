/* Tap-and-post pages. The page sets window.TALLY (built by tools/tally.py); this file runs the taps,
   remembers them on the visitor's phone, and draws the picture they post.
   Facebook mostly shows posts without links, so the picture carries the page's short address. */
(function(){
var T=window.TALLY,box=document.getElementById('tally');if(!T||!box)return;
var KEY='mm-tally-'+T.key,N=T.items.length,W=1080,H=1350;
var state={};                                   // item name -> 1 (main) or 2 (second choice)
try{var sv=JSON.parse(localStorage.getItem(KEY)||'{}');T.items.forEach(function(it){if(sv[it.n]===1||sv[it.n]===2)state[it.n]=sv[it.n]})}catch(e){}
var mode=1,list=box.querySelector('.rows'),num=box.querySelector('.bar b'),go=box.querySelector('.go'),said=box.querySelector('.said'),live=null;
function count(v){return T.items.filter(function(it){return v?state[it.n]===v:state[it.n]}).length}
// "Lived there" and "I'd go on it" also count as been there / watched. "Faked it" does not count as read.
function score(){return T.secondCounts?count(0):count(1)}
function tier(n){var t=T.tiers[0][1];T.tiers.forEach(function(x){if(n>=x[0])t=x[1]});return t}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}

/* ---- taps ---- */
T.items.forEach(function(it,i){
  if(T.groups&&i%10===0){var gh=document.createElement('li');gh.className='gh';gh.textContent=T.groups[i/10];list.appendChild(gh)}
  var li=document.createElement('li'),b=document.createElement('button');b.type='button';b.className='m';b.dataset.i=i;
  b.innerHTML='<i aria-hidden="true"><svg viewBox="0 0 32 32"><path d="M5 16.5c2 2.2 3.6 5.2 5 9C13.6 17 19 9.500 28 3.500"/></svg></i><span></span>';
  var s=b.querySelector('span');s.textContent=it.n;
  if(it.by&&it.by!==it.n){var m=document.createElement('small');m.textContent=it.by;s.appendChild(m)}
  li.appendChild(b);
  if(T.second){var x=document.createElement('button');x.type='button';x.className='x';x.dataset.i=i;x.textContent=T.second;x.setAttribute('aria-label',T.second+': '+it.n);li.appendChild(x)}
  list.appendChild(li)});
function paint(){
  list.querySelectorAll('button').forEach(function(b){var v=state[T.items[b.dataset.i].n]||0;
    b.setAttribute('aria-pressed',b.className==='x'?v===2:(v===1||(v===2&&!!T.secondCounts)))});
  if(live)live.paint();
  num.textContent=score();go.disabled=!count(0)}
function set(name,v){if(state[name]===v)delete state[name];else state[name]=v;save();paint();
  if(navigator.vibrate)try{navigator.vibrate(10)}catch(e){}}
list.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var name=T.items[b.dataset.i].n;
  if(b.className==='x')set(name,2);else if(state[name]===2&&T.secondCounts){delete state[name];save();paint()}else set(name,1)});
if(T.map){
  live=window.liveMap(box.querySelector('.road'),state,function(name){set(name,mode);var v=state[name];
    said.textContent=name+' County: '+(v===2?'lived there':v===1?'been there':'taken off')});
  box.querySelectorAll('.mode button').forEach(function(b,i){b.addEventListener('click',function(){mode=i+1;
    box.querySelectorAll('.mode button').forEach(function(o,j){o.setAttribute('aria-pressed',i===j)})})})}
box.querySelector('.again').addEventListener('click',function(){var b=this;
  if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Tap again to clear everything';setTimeout(function(){delete b.dataset.sure;b.textContent='Start over'},3500);return}
  Object.keys(state).forEach(function(k){delete state[k]});save();paint();delete b.dataset.sure;b.textContent='Start over';if(said)said.textContent='';box.scrollIntoView()});

/* ---- the picture ---- */
var F={cond:'"Barlow Condensed", Impact, sans-serif',slab:'"Zilla Slab", Rockwell, Georgia, serif',type:'"Courier Prime", "Courier New", monospace',pen:'"Nanum Pen Script", "Comic Sans MS", cursive',road:'Overpass, Arial, sans-serif'};
var L=T.look;
function font(px,f,w){return(w||700)+' '+px+'px '+F[f]}
function put(c,t,x,y,px,f,col,max,w){c.font=font(px,f,w);while(max&&c.measureText(t).width>max&&px>14){px--;c.font=font(px,f,w)}c.fillStyle=col;c.fillText(t,x,y);return c.measureText(t).width}
// Pen marks. Each one is a little different, the way a person's would be, but the same every time the picture is made.
function rnd(i,k){var v=Math.sin(i*12.9898+k*78.233)*43758.5453;return(v-Math.floor(v))-.5}
function pen(c,col,w){c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round'}
function tick(c,x,y,s,i){var j=function(k,m){return rnd(i,k)*s*m};c.beginPath();c.moveTo(x+j(1,.2),y+s*.5+j(2,.2));c.quadraticCurveTo(x+s*.18+j(3,.1),y+s*.66,x+s*.34+j(4,.12),y+s*.94+j(5,.12));c.quadraticCurveTo(x+s*.55+j(6,.2),y+s*.34,x+s*1.12+j(7,.32),y-s*.14+j(8,.3));c.stroke()}
function cross(c,x,y,s,i){var j=function(k){return rnd(i,k)*s*.26};c.beginPath();c.moveTo(x+s*.08+j(1),y+s*.08+j(2));c.quadraticCurveTo(x+s*.5+j(3),y+s*.5+j(4),x+s*.92+j(5),y+s*.95+j(6));c.moveTo(x+s*.94+j(7),y+s*.04+j(8));c.quadraticCurveTo(x+s*.5+j(9),y+s*.46,x+s*.06+j(10),y+s*.92+j(11));c.stroke()}
function star(c,x,y,s,i){c.beginPath();for(var k=0;k<=5;k++){var a=-Math.PI/2+k*4*Math.PI/5+rnd(i,k)*.12,q=s*.66*(1+rnd(i,k+9)*.16);c[k?'lineTo':'moveTo'](x+s*.5+Math.cos(a)*q,y+s*.5+Math.sin(a)*q)}c.stroke()}
function ring(c,x,y,rx,ry){c.beginPath();for(var k=0;k<=46;k++){var a=-2.2+k/46*Math.PI*2.16,g=1+k*.0016+rnd(3,Math.floor(k/9))*.03;c[k?'lineTo':'moveTo'](x+Math.cos(a)*rx*g,y+Math.sin(a)*ry*g+(k>40?(k-40)*1.6:0))}c.stroke()}
function draw(cv,poster){                         // poster: nothing marked, for posting as a question
  cv.width=W;cv.height=H;var c=cv.getContext('2d'),n=score(),two=count(2);c.textBaseline='alphabetic';c.textAlign='left';
  c.fillStyle=L.bg;c.fillRect(0,0,W,H);DRAW[L.kind](c,poster,n,two)}
var DRAW={
  map:function(c,poster,n,two){
    var b=[430,1052,1050,1322],x=b[0]+30;
    window.drawMap(c,W,H,window.mapView(.205,150,30),2.15,poster?{}:state,[[b[0]-8,b[1]-8,b[2]+8,b[3]+8]]);
    c.fillStyle='#fffdf6';c.fillRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);c.strokeStyle='#3b3327';c.lineWidth=3;c.strokeRect(b[0]+7,b[1]+7,b[2]-b[0]-14,b[3]-b[1]-14);
    if(poster){put(c,'How many of Alabama’s',x,b[1]+66,46,'road','#1c1c1c',560,800);put(c,'67 counties have you',x,b[1]+116,46,'road','#1c1c1c',560,800);put(c,'been to?',x,b[1]+166,46,'road','#1c1c1c',560,800)}
    else{var w=put(c,String(n),x,b[1]+136,128,'road','#1c1c1c',0,800);put(c,'of Alabama’s',x+w+22,b[1]+84,44,'road','#1c1c1c',0,700);put(c,'67 counties',x+w+22,b[1]+134,44,'road','#1c1c1c',0,700);
      var kx=x;[['#ffe14a','Been there',n-two],['#ff9cc2','Lived there',two]].forEach(function(r){if(!r[2])return;c.fillStyle=r[0];c.fillRect(kx,b[1]+164,38,26);c.strokeStyle='#a4927a';c.lineWidth=2;c.strokeRect(kx,b[1]+164,38,26);kx+=50+put(c,r[1]+' '+r[2],kx+50,b[1]+187,29,'road','#1c1c1c',0,400)+34})}
    put(c,T.url,x,b[3]-30,34,'road','#22508f',560,700)},
  places:function(c,poster,n){
    var g='#1f4d3a',l=64,r=W-64;
    put(c,'Alabama places',l,132,104,'slab',g,0,700);
    if(poster)put(c,'How many have you been to?',l,200,52,'slab','#222',0,500);
    else{put(c,'I’ve been to',l,200,52,'slab','#222',0,500);c.font=font(52,'slab',500);var q=l+c.measureText('I’ve been to ').width;pen(c,'#1d3fa8',6);var w=put(c,String(n),q+8,212,104,'pen','#1d3fa8',0,400);put(c,'of 40.',q+w+22,200,52,'slab','#222',0,500)}
    c.fillStyle=g;c.fillRect(l,232,r-l,4);
    T.groups.forEach(function(h,k){var x=l+(k%2)*492,y=290+Math.floor(k/2)*496;put(c,h,x,y,38,'slab',g,0,700);
      T.items.slice(k*10,k*10+10).forEach(function(it,j){var yy=y+46+j*42,i=k*10+j;c.strokeStyle='#777';c.lineWidth=2;c.strokeRect(x+2,yy-22,24,24);
        put(c,it.s||it.n,x+44,yy,30,'slab','#222',430,500);if(!poster&&state[it.n]){pen(c,'#1d3fa8',5.5);tick(c,x+3,yy-24,25,i)}})});
    put(c,T.url,l,H-52,36,'slab',g,0,700)},
  books:function(c,poster,n,two){
    var l=70,ink='#2b2b2b',top=poster?330:350,gap=(H-128-top)/20;
    c.fillStyle='#3a3a3a';put(c,'Name ____________________   Date __________',l,86,31,'type',ink,0,400);
    put(c,'Books you had to read',l,186,poster?58:50,'type',ink,0,700);
    if(poster){put(c,'Check the ones you really read.',l,240,34,'type',ink,0,400);put(c,'Put an X by the ones you faked.',l,282,34,'type',ink,0,400)}
    else{put(c,'Check = I really read it.',l,240,32,'type',ink,0,400);put(c,'X = I faked it.',l,280,32,'type',ink,0,400);
      pen(c,'#cf2b2b',6);var t=n+'/40';c.font=font(118,'pen',400);var w=c.measureText(t).width;c.save();c.translate(916,232);c.rotate(-.07);put(c,t,-w/2,38,118,'pen','#cf2b2b',0,400);ring(c,0,6,Math.max(106,w*.58),70);c.restore()}
    T.items.forEach(function(it,i){var x=l+(i>19?492:0),y=top+(i%20)*gap+gap*.7,v=poster?0:state[it.n];
      c.fillStyle='#555';c.fillRect(x,y+3,44,2);put(c,(i+1)+'.',x+(i<9?68:52),y,27,'type',ink,0,400);put(c,it.s||it.n,x+112,y,27,'type',ink,372,400);
      pen(c,'#1d3fa8',5);if(v===1)tick(c,x+8,y-25,25,i);else if(v===2)cross(c,x+9,y-24,24,i)});
    put(c,T.url,l,H-52,33,'type',ink,0,700)},
  shows:function(c,poster,n,two){
    var l=56,r=W-56,top=poster?290:352,rows=16,gap=(H-116-top)/rows,cw=(r-l)/3;
    if(poster){put(c,'HOW MANY HAVE YOU WATCHED?',l,146,112,'cond',L.ink,r-l,800);put(c,'One full episode counts.',l,224,60,'cond',L.k,0,800)}
    else{var w=put(c,String(n),l-6,272,300,'cond',L.k,0,800),x=l+w+24;put(c,'OF 48 REALITY SHOWS',x,114,78,'cond',L.ink,r-x,800);put(c,tier(n),x,184,56,'cond',L.k2,r-x,800);
      if(two){pen(c,L.k2,5);star(c,x+2,214,38,2);put(c,'I’d go on '+two,x+58,250,46,'cond',L.ink,0,800)}}
    T.items.forEach(function(it,i){var x=l+Math.floor(i/rows)*cw,y=top+(i%rows)*gap+gap*.66,v=poster?0:state[it.n];
      if(!v){c.strokeStyle=poster?'#b9a6d8':'#66558a';c.lineWidth=2.5;c.strokeRect(x+2,y-23,24,24)}
      put(c,it.n,x+42,y,31,'cond',v||poster?L.ink:'#8f80ad',cw-54,800);
      if(v===1){pen(c,L.k,6);tick(c,x+1,y-25,27,i)}else if(v===2){pen(c,L.k2,4.5);star(c,x-1,y-26,31,i)}});
    put(c,T.url,l,H-44,40,'cond',L.ink,0,800)}};
function ready(){return document.fonts&&document.fonts.load?Promise.race([Promise.all(T.fonts.map(function(f){return document.fonts.load(f)})),new Promise(function(r){setTimeout(r,2500)})]).catch(function(){}):Promise.resolve()}

/* ---- posting it ---- */
var dlg=document.getElementById('pic'),img=dlg.querySelector('img'),st=dlg.querySelector('.st2'),post=dlg.querySelector('.post'),sv2=dlg.querySelector('.save'),hint=dlg.querySelector('.hint'),file=null;
var inApp=/FBAN|FBAV|FB_IAB|Instagram|Barcelona|TikTok|musical_ly/i.test(navigator.userAgent);   // these browsers block saving and sharing files
function words(){var n=score(),two=count(2);return T.say.replace('#',n)+(T.second&&two?' '+T.secondSay.replace('#',two):'')+' '+T.askBack+' '+T.url}
go.addEventListener('click',function(){go.disabled=true;ready().then(function(){
  var cv=document.createElement('canvas');draw(cv,false);
  var url=cv.toDataURL('image/jpeg',.92),bin=atob(url.split(',')[1]),a=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);
  file=null;try{file=new File([a],T.key+'.jpg',{type:'image/jpeg'})}catch(e){}
  img.src=url;img.alt=words();sv2.href=url;sv2.download=T.key+'.jpg';st.textContent='';
  var can=false;try{can=!inApp&&!!file&&!!navigator.canShare&&navigator.canShare({files:[file]})}catch(e){}
  post.hidden=!can;sv2.hidden=inApp;sv2.classList.toggle('main',!can);
  hint.textContent=inApp?'Press and hold the picture to save it.':'';
  go.disabled=false;if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');dlg.scrollTop=0;
  if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:'picture-'+T.key,title:'Made a picture: '+T.title,event:true})})});
post.addEventListener('click',function(){navigator.share({files:[file]}).catch(function(e){if(e&&e.name!=='AbortError'){post.hidden=true;sv2.hidden=false;sv2.classList.add('main');st.textContent='That didn’t open. Save it instead.'}})});
dlg.querySelector('.copy').addEventListener('click',function(){var t=words();
  function old(){var a=document.createElement('textarea');a.value=t;dlg.appendChild(a);a.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();st.textContent=ok?'Copied. Paste it with your post.':t}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){st.textContent='Copied. Paste it with your post.'},old);else old()});
function shut(){if(dlg.close)dlg.close();else dlg.removeAttribute('open')}
dlg.querySelector('.cl').addEventListener('click',shut);
dlg.addEventListener('click',function(e){if(e.target===dlg)shut()});
T.draw=function(cv,poster){return ready().then(function(){draw(cv,poster)})};   // used by tools/tally_images.js
paint();
})();
