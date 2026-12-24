/* Tap-and-post pages. The page sets window.TALLY (built by tools/tally.py); this file runs the taps,
   remembers them on the visitor's phone, and draws the picture they post.
   Facebook mostly shows posts without links, so the picture carries the page's short address. */
(function(){
var T=window.TALLY,box=document.getElementById('tally');if(!T||!box)return;
var KEY='mm-tally-'+T.key,N=T.items.length,W=1080,H=1350;
var CREAM='#fbefd8',INK='#16121f',DIM='#8b819f';
var state={};                                   // item name -> 1 (main) or 2 (second choice)
try{var sv=JSON.parse(localStorage.getItem(KEY)||'{}');T.items.forEach(function(it){if(sv[it.n]===1||sv[it.n]===2)state[it.n]=sv[it.n]})}catch(e){}
var mode=1,list=box.querySelector('.rows'),num=box.querySelector('.bar b'),go=box.querySelector('.go'),said=box.querySelector('.said'),map=box.querySelector('.map');
function count(v){return T.items.filter(function(it){return v?state[it.n]===v:state[it.n]}).length}
// "Lived there" and "I'd go on it" also count as been there / watched. "Faked it" does not count as read.
function score(){return T.secondCounts?count(0):count(1)}
function tier(n){var t=T.tiers[0][1];T.tiers.forEach(function(x){if(n>=x[0])t=x[1]});return t}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}

/* ---- taps ---- */
T.items.forEach(function(it,i){
  var li=document.createElement('li'),b=document.createElement('button');b.type='button';b.className='m';b.dataset.i=i;
  b.innerHTML='<i aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M4 10.5l4 4 8-9"/></svg></i><span></span>';
  var s=b.querySelector('span');s.textContent=it.n;
  if(it.by){var m=document.createElement('small');m.textContent=it.by;s.appendChild(m)}
  li.appendChild(b);
  if(T.second){var x=document.createElement('button');x.type='button';x.className='x';x.dataset.i=i;x.textContent=T.second;x.setAttribute('aria-label',T.second+': '+it.n);li.appendChild(x)}
  list.appendChild(li)});
function paint(){
  list.querySelectorAll('button').forEach(function(b){var v=state[T.items[b.dataset.i].n]||0;
    b.setAttribute('aria-pressed',b.className==='x'?v===2:(v===1||(v===2&&!!T.secondCounts)))});
  if(map)map.querySelectorAll('path').forEach(function(p){var v=state[p.dataset.n];p.setAttribute('class',v===2?'b':v===1?'a':'')});
  num.textContent=score();go.disabled=!count(0)}
function set(name,v){if(state[name]===v)delete state[name];else state[name]=v;save();paint();
  if(navigator.vibrate)try{navigator.vibrate(10)}catch(e){}}
list.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;var name=T.items[b.dataset.i].n;
  if(b.className==='x')set(name,2);else if(state[name]===2&&T.secondCounts){delete state[name];save();paint()}else set(name,1)});
if(map){
  map.addEventListener('click',function(e){var p=e.target.closest('path');if(!p)return;set(p.dataset.n,mode);
    var v=state[p.dataset.n];said.textContent=p.dataset.n+' County'+(v===2?', lived there':v===1?', been there':', taken off')});
  box.querySelectorAll('.mode button').forEach(function(b,i){b.addEventListener('click',function(){mode=i+1;
    box.querySelectorAll('.mode button').forEach(function(o,j){o.setAttribute('aria-pressed',i===j)})})})}
box.querySelector('.again').addEventListener('click',function(){var b=this;
  if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Tap again to clear everything';setTimeout(function(){delete b.dataset.sure;b.textContent='Start over'},3500);return}
  state={};save();paint();delete b.dataset.sure;b.textContent='Start over';if(said)said.textContent='';box.scrollIntoView()});

/* ---- the picture ---- */
function font(px,f){return f==='k'?'700 '+px+'px Karla, Arial, sans-serif':'800 '+px+'px "Barlow Condensed", Impact, sans-serif'}
function fit(c,t,max,px,f){do{c.font=font(px,f);if(c.measureText(t).width<=max)break;px-=1}while(px>16);return px}
function wrap(c,t,max){var out=[],line='';t.split(' ').forEach(function(w){var n=line?line+' '+w:w;if(line&&c.measureText(n).width>max){out.push(line);line=w}else line=n});out.push(line);return out}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function mark(c,x,y,s,v,paper){
  rr(c,x,y,s,s,s*.24);
  if(v){c.fillStyle=v===2?T.k2:T.k;c.fill();c.strokeStyle=paper?'#fffaf0':INK;c.lineWidth=s*.15;c.lineCap=c.lineJoin='round';c.beginPath();
    if(v===2&&!T.secondCounts){c.moveTo(x+s*.28,y+s*.28);c.lineTo(x+s*.72,y+s*.72);c.moveTo(x+s*.72,y+s*.28);c.lineTo(x+s*.28,y+s*.72)}
    else{c.moveTo(x+s*.23,y+s*.53);c.lineTo(x+s*.43,y+s*.72);c.lineTo(x+s*.78,y+s*.3)}c.stroke()}
  else{c.strokeStyle=paper?'#a99a80':'#6a5f85';c.lineWidth=2.5;c.stroke()}}
function back(c,paper,top,gap){
  if(paper){c.fillStyle='#fdf6e6';c.fillRect(0,0,W,H);c.strokeStyle='#c9dcec';c.lineWidth=2;
    for(var y=top;y<H-140;y+=gap){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke()}
    c.strokeStyle='#eba9a9';c.beginPath();c.moveTo(56,0);c.lineTo(56,H);c.stroke();return}
  c.fillStyle=INK;c.fillRect(0,0,W,H);
  var g=c.createRadialGradient(W*.82,H*.12,30,W*.82,H*.12,900);g.addColorStop(0,'#4b2f78');g.addColorStop(1,'rgba(22,18,31,0)');c.fillStyle=g;c.fillRect(0,0,W,H)}
function foot(c,paper,ask){
  c.fillStyle=paper?INK:CREAM;rr(c,56,H-112,W-112,76,38);c.fill();
  c.textBaseline='middle';c.textAlign='left';c.fillStyle=paper?CREAM:INK;
  var a=ask,u=T.url,px=40;do{c.font=font(px);px-=1}while(c.measureText(a+'   '+u).width>W-190);
  c.fillText(a,94,H-73);c.textAlign='right';c.fillText(u,W-94,H-73);c.textAlign='left'}
function draw(cv,poster){                         // poster: nothing ticked, for posting as a "what's your number?" picture
  cv.width=W;cv.height=H;var c=cv.getContext('2d'),paper=!!T.paper,txt=paper?INK:CREAM,n=score(),two=count(2);
  var rows=Math.ceil(N/(T.cols||1)),top=poster?292:388,gap=(H-146-top)/rows;
  back(c,paper,top,gap);c.textBaseline='alphabetic';
  if(T.map)drawMap(c,poster,n,two);else drawList(c,poster,n,two,paper,txt,rows,top,gap);
  foot(c,paper,poster?'Tap yours here:':'What’s yours?')}
function drawList(c,poster,n,two,paper,txt,rows,top,gap){
  var L=paper?80:56,R=W-56,cols=T.cols,cw=(R-L)/cols;
  c.fillStyle=txt;
  if(poster){
    fit(c,T.title.toUpperCase(),R-L,112);c.fillText(T.title.toUpperCase(),L,152);
    c.fillStyle=T.k;fit(c,T.ask.toUpperCase(),R-L,64);c.fillText(T.ask.toUpperCase(),L,234)}
  else{
    c.fillStyle=T.k;c.font=font(330);var s=String(n);c.fillText(s,L-8,296);var nw=c.measureText(s).width,x=L+nw+26;
    c.fillStyle=txt;fit(c,('of '+N+' '+T.unit).toUpperCase(),R-x,74);c.fillText(('of '+N+' '+T.unit).toUpperCase(),x,118);
    c.fillStyle=T.k2;c.font=font(58);var ls=wrap(c,tier(n),R-x).slice(0,2);
    ls.forEach(function(t,i){fit(c,t,R-x,58);c.fillText(t,x,196+i*58)});
    if(T.second&&two){c.fillStyle=txt;var y=196+ls.length*58;fit(c,T.secondSay.replace('#',two),R-x,42,'k');c.fillText(T.secondSay.replace('#',two),x,y)}}
  var ms=Math.min(28,gap*.76),fs=Math.min(33,gap*.86);
  T.items.forEach(function(it){fs=Math.min(fs,fit(c,it.n,cw-ms-26,fs))});c.font=font(fs);
  T.items.forEach(function(it,i){var col=Math.floor(i/rows),x=L+col*cw,y=top+(i%rows)*gap,v=poster?0:state[it.n]||0;
    mark(c,x,y+(gap-ms)/2,ms,v,paper);
    c.textBaseline='middle';c.fillStyle=v?(v===2&&!T.secondCounts?T.k2:txt):poster?txt:(paper?'#8d8069':DIM);
    c.fillText(it.n,x+ms+12,y+gap/2+1);c.textBaseline='alphabetic'})}
function drawMap(c,poster,n,two){
  var L=56,B=T.bbox,sc=(poster?880:1050)/B[3],ox=W-(poster?90:44)-B[2]*sc,oy=poster?320:110;
  c.save();c.translate(ox-B[0]*sc,oy-B[1]*sc);c.scale(sc,sc);
  T.items.forEach(function(it){var p=new Path2D(it.d),v=poster?0:state[it.n]||0;c.fillStyle=v===2?T.k2:v===1?T.k:'#2b2440';c.fill(p);c.lineWidth=.3;c.strokeStyle=v?INK:'#75698f';c.stroke(p)});
  c.restore();
  c.fillStyle=CREAM;
  if(poster){[['How many Alabama counties',CREAM,150],['have you been to?',T.k,266]].forEach(function(t){c.fillStyle=t[1];fit(c,t[0].toUpperCase(),W-2*L,112);c.fillText(t[0].toUpperCase(),L,t[2])});
    c.fillStyle=CREAM;c.font=font(50);wrap(c,'There are 67. Driving through doesn’t count unless you stopped.',300).forEach(function(t,i){c.fillText(t,L,560+i*56)});return}
  c.font=font(66);['Alabama','counties'].forEach(function(t,i){c.fillText(t.toUpperCase(),L,140+i*62)});
  c.fillStyle=T.k;c.font=font(400);c.fillText(String(n),L-10,530);
  c.fillStyle=CREAM;c.font=font(92);c.fillText('OF 67',L,630);
  c.fillStyle=T.k2;c.font=font(60);wrap(c,tier(n),370).forEach(function(t,i){c.fillText(t,L,770+i*60)});
  var y=1080;c.textBaseline='middle';c.font=font(40);
  [[T.k,'Been there',n-two],[T.k2,'Lived there',two]].forEach(function(r){if(!r[2])return;c.fillStyle=r[0];rr(c,L,y-17,34,34,8);c.fill();c.fillStyle=CREAM;c.fillText(r[1]+': '+r[2],L+50,y+2);y+=54});
  c.textBaseline='alphabetic'}
function ready(){return document.fonts&&document.fonts.load?Promise.race([Promise.all([document.fonts.load('800 60px "Barlow Condensed"'),document.fonts.load('700 40px Karla')]),new Promise(function(r){setTimeout(r,2500)})]).catch(function(){}):Promise.resolve()}

/* ---- posting it ---- */
var dlg=document.getElementById('pic'),img=dlg.querySelector('img'),st=dlg.querySelector('.st2'),post=dlg.querySelector('.post'),sv2=dlg.querySelector('.save'),hint=dlg.querySelector('.hint'),file=null;
var inApp=/FBAN|FBAV|FB_IAB|Instagram|Barcelona|TikTok|musical_ly/i.test(navigator.userAgent);   // these browsers block saving and sharing files
function words(){var n=score(),two=count(2);return T.say.replace('#',n)+(T.second&&two?' '+T.secondSay.replace('#',two)+'.':'')+' '+T.askBack+' '+T.url}
go.addEventListener('click',function(){go.disabled=true;ready().then(function(){
  var cv=document.createElement('canvas');draw(cv,false);
  var url=cv.toDataURL('image/jpeg',.92),bin=atob(url.split(',')[1]),a=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);
  file=null;try{file=new File([a],T.key+'.jpg',{type:'image/jpeg'})}catch(e){}
  img.src=url;img.alt=words();sv2.href=url;sv2.download=T.key+'.jpg';st.textContent='';
  var can=false;try{can=!inApp&&!!file&&!!navigator.canShare&&navigator.canShare({files:[file]})}catch(e){}
  post.hidden=!can;sv2.hidden=inApp;sv2.classList.toggle('main',!can);
  hint.textContent=inApp?'Press and hold the picture to save it. Then post it.':can?'Tap the button and pick Facebook, or save it and post it anywhere.':'Save it, then post it anywhere.';
  go.disabled=false;if(dlg.showModal)dlg.showModal();else dlg.setAttribute('open','');dlg.scrollTop=0;
  if(window.goatcounter&&window.goatcounter.count)window.goatcounter.count({path:'picture-'+T.key,title:'Made a picture: '+T.title,event:true})})});
post.addEventListener('click',function(){navigator.share({files:[file]}).catch(function(e){if(e&&e.name!=='AbortError'){post.hidden=true;sv2.hidden=false;sv2.classList.add('main');st.textContent='That didn’t open. Save the picture instead.'}})});
dlg.querySelector('.copy').addEventListener('click',function(){var t=words();
  function old(){var a=document.createElement('textarea');a.value=t;dlg.appendChild(a);a.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();st.textContent=ok?'Copied. Paste it with your picture.':t}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(function(){st.textContent='Copied. Paste it with your picture.'},old);else old()});
function shut(){if(dlg.close)dlg.close();else dlg.removeAttribute('open')}
dlg.querySelector('.cl').addEventListener('click',shut);
dlg.addEventListener('click',function(e){if(e.target===dlg)shut()});
T.draw=function(cv,poster){return ready().then(function(){draw(cv,poster)})};   // used by tools/tally_images.js
paint();
})();
