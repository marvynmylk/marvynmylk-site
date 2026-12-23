/* Reality Check: the game. Five challenges on one canvas. Each resolves with a score from 0 to 100. */
(function(){
var W=360,H=420,INK='#fbefd8',MUT='#bdb4c7',GOLD='#f6c453',RED='#ff2d45';
function rnd(a,b){return a+Math.random()*(b-a)}
function clamp(v,a,b){return Math.max(a,Math.min(b,v))}
function star(x,seed){for(var i=0;i<46;i++){var a=(i*97+seed*13)%W,b=(i*61+seed*7)%H;x.fillStyle='rgba(255,255,255,'+(.15+(i%5)*.09)+')';x.fillRect(a,b,i%7?1.2:2,i%7?1.2:2)}}
function text(x,s,px,py,size,col,al){x.fillStyle=col||INK;x.textAlign=al||'center';x.font='800 '+size+'px "Barlow Condensed",Impact,sans-serif';x.fillText(s,px,py)}
function tbar(x,f){x.fillStyle='rgba(255,255,255,.14)';x.fillRect(16,14,W-32,6);x.fillStyle=f<.25?RED:GOLD;x.fillRect(16,14,(W-32)*clamp(f,0,1),6)}

/* 1. The labyrinth: no gravity, so once you push off you drift until you hit a wall */
function maze(){var C=8,R=9;
 function make(){var g=[],r,c;for(r=0;r<R;r++){g.push([]);for(c=0;c<C;c++)g[r].push(Math.random()<.2?1:0)}g[R-1][3]=0;return g}
 function slide(g,p,d){var c=p[0],r=p[1],path=[];while(true){var a=c+d[0],b=r+d[1];if(a<0||b<0||a>=C||b>=R||g[b][a])break;c=a;r=b;path.push([c,r])}return path}
 var D=[[0,-1],[1,0],[0,1],[-1,0]];
 function reach(g,s){var seen={},cells={},q=[s];seen[s]=1;while(q.length){var p=q.pop();D.forEach(function(d){var pa=slide(g,p,d);pa.forEach(function(k){cells[k]=1});var e=pa[pa.length-1];if(e&&!seen[e]){seen[e]=1;q.push(e)}})}return{stops:Object.keys(seen),cells:cells}}
 for(var t=0;t<400;t++){var g=make(),s=[3,R-1],a=reach(g,s);if(a.stops.length<9)continue;
  var common=Object.keys(a.cells);a.stops.forEach(function(k){var o=reach(g,k.split(',').map(Number)).cells;common=common.filter(function(c){return o[c]})});
  common=common.filter(function(k){var q=k.split(',');return Math.abs(q[0]-3)+Math.abs(q[1]-(R-1))>3});if(common.length<8)continue;
  var pick=[];while(pick.length<4&&common.length){var i=Math.floor(Math.random()*common.length),k=common.splice(i,1)[0].split(',').map(Number);if(pick.every(function(p){return Math.abs(p[0]-k[0])+Math.abs(p[1]-k[1])>2}))pick.push(k)}
  if(pick.length===4)return{g:g,s:s,pick:pick,slide:slide,C:C,R:R}}
 var e=[];for(var r=0;r<R;r++){e.push([]);for(var c=0;c<C;c++)e[r].push(0)}return{g:e,s:[3,8],pick:[[0,0],[7,0],[0,8],[7,8]],slide:slide,C:C,R:R}}

var G={
labyrinth:{name:'The Labyrinth',how:'Gravity is off. Swipe, or use the arrows, to push off a wall. You\u2019ll drift until you hit another one. Grab all four puzzle pieces before gravity comes back.',pad:1,
 make:function(col){var m=maze(),T=45,t=T,p=m.s.slice(),pos=p.slice(),path=[],got=0,left=m.pick.slice(),S=40,ox=(W-m.C*S)/2,oy=36;
  return{dir:function(d){if(path.length)return;path=m.slide(m.g,p,d)},
  step:function(dt){t-=dt;if(path.length){var n=path[0],dx=n[0]-pos[0],dy=n[1]-pos[1],v=16*dt,l=Math.hypot(dx,dy);if(l<=v){pos=n.slice();p=n;path.shift();left=left.filter(function(k){if(k[0]===n[0]&&k[1]===n[1]){got++;return false}return true})}else{pos[0]+=dx/l*v;pos[1]+=dy/l*v}}
   if(got===4)return clamp(74+Math.round(t/T*40),74,100);if(t<=0)return got*17},
  draw:function(x){tbar(x,t/T);x.fillStyle='rgba(20,14,34,.82)';x.fillRect(ox-6,oy-6,m.C*S+12,m.R*S+12);for(var r=0;r<m.R;r++)for(var c=0;c<m.C;c++)if(m.g[r][c]){x.fillStyle='#4b3d6b';x.fillRect(ox+c*S+1,oy+r*S+1,S-2,S-2);x.fillStyle='#65548c';x.fillRect(ox+c*S+1,oy+r*S+1,S-2,5)}
   x.strokeStyle=col;x.lineWidth=3;x.strokeRect(ox-6,oy-6,m.C*S+12,m.R*S+12);
   left.forEach(function(k,i){var a=ox+(k[0]+.5)*S,b=oy+(k[1]+.5)*S,z=9+Math.sin(t*5+i)*1.5;x.fillStyle=GOLD;x.shadowColor=GOLD;x.shadowBlur=14;x.fillRect(a-z,b-z,z*2,z*2);x.beginPath();x.arc(a+z,b,4.5,0,7);x.fill();x.shadowBlur=0});
   var a=ox+(pos[0]+.5)*S,b=oy+(pos[1]+.5)*S;x.fillStyle='#fff';x.beginPath();x.arc(a,b-6,9,0,7);x.fill();x.fillStyle=col;x.beginPath();x.roundRect(a-8,b,16,14,5);x.fill();x.fillStyle='#16121f';x.beginPath();x.roundRect(a-6,b-10,12,7,3);x.fill()}}}},
beam:{name:'The Beam',how:'Keep the pole level. Hold the left or right side of the screen, or the arrow keys, to push back. Let it tip too far and the spiked ball breaks the glass.',hold:1,
 make:function(col){var T=24,t=0,a=.04*(Math.random()<.5?-1:1),v=0,h=0,w=0,done=0;
  return{hold:function(d){h=d},step:function(dt){t+=dt;w+=dt*rnd(-1,1)*9;w*=.985;var k=1.5+t*.11;v+=(a*k+w*(.17+t*.016)+h*(1.55+t*.045))*dt;v*=1-.75*dt;a+=v*dt;
    if(Math.abs(a)>.62){done+=dt;a=.62*Math.sign(a);v=0;if(done>.7)return Math.round(clamp(t/T*92,8,92))}if(t>=T)return 100},
  draw:function(x){tbar(x,1-t/T);var cx=W/2,cy=170;
   x.fillStyle='#2c2142';x.fillRect(30,356,W-60,10);x.fillStyle='#4b3d6b';x.fillRect(30,350,W-60,7);
   [-46,0,46].forEach(function(o,i){var top=cy+Math.tan(a)*o;x.strokeStyle=i===1?'#fff':col;x.lineWidth=7;x.lineCap='round';x.beginPath();x.moveTo(cx+o,262);x.lineTo(cx+o,320);x.stroke();x.lineWidth=5;x.beginPath();x.moveTo(cx+o,270);x.lineTo(cx+o-10,top+30);x.lineTo(cx+o-7,top+8);x.moveTo(cx+o,270);x.lineTo(cx+o+10,top+30);x.lineTo(cx+o+7,top+8);x.moveTo(cx+o,320);x.lineTo(cx+o-9,350);x.moveTo(cx+o,320);x.lineTo(cx+o+9,350);x.stroke();x.fillStyle='#fff';x.beginPath();x.arc(cx+o,246,11,0,7);x.fill()});
   x.save();x.translate(cx,cy);x.rotate(a);x.fillStyle='#c4cbe2';x.fillRect(-150,-7,300,14);x.fillStyle='#8c95b5';x.fillRect(-150,1,300,6);x.restore();
   [-1,1].forEach(function(s){var ex=cx+s*142,ey=cy+Math.sin(a)*s*150,bx=ex+a*90,by=ey+62;x.strokeStyle=MUT;x.lineWidth=2;x.beginPath();x.moveTo(ex,ey);x.lineTo(bx,by);x.stroke();x.fillStyle=Math.abs(a)>.4?RED:'#8c95b5';for(var i=0;i<8;i++){var q=i*Math.PI/4;x.beginPath();x.moveTo(bx+Math.cos(q)*20,by+Math.sin(q)*20);x.lineTo(bx+Math.cos(q+.35)*10,by+Math.sin(q+.35)*10);x.lineTo(bx+Math.cos(q-.35)*10,by+Math.sin(q-.35)*10);x.fill()}x.beginPath();x.arc(bx,by,12,0,7);x.fill()});
   if(done){x.strokeStyle='#fff';x.lineWidth=2;for(var i=0;i<12;i++){x.beginPath();x.moveTo(cx,90);x.lineTo(cx+Math.cos(i*.52)*150*Math.min(1,done*3),90+Math.sin(i*.52)*90*Math.min(1,done*3));x.stroke()}text(x,'CRACK',cx,100,54,RED)}
   text(x,'\u25C0',28,400,26,h<0?GOLD:'#6a5f7d');text(x,'\u25B6',W-28,400,26,h>0?GOLD:'#6a5f7d');text(x,Math.max(0,Math.ceil(T-t))+' seconds left',cx,402,20,MUT)}}}},
signal:{name:'Mission Signal',how:'Watch the panels light up, then tap them back in the same order. Every round adds one more.',
 make:function(){var C=['#ff5d7a','#5b9dff','#f6c453','#4fd08a'],B=[[30,56],[190,56],[30,216],[190,216]],S=140,seq=[],round=0,mode='show',i=0,tm=.7,lit=-1,lt=0,msg='Watch';
  function next(){round++;seq=[];for(var k=0;k<round+2;k++){var z;do{z=Math.floor(Math.random()*4)}while(k&&z===seq[k-1]&&Math.random()<.7);seq.push(z)}mode='show';i=0;tm=.6;msg='Watch'}next();
  var out;return{tap:function(px,py){if(mode!=='play')return;for(var k=0;k<4;k++)if(px>B[k][0]&&px<B[k][0]+S&&py>B[k][1]&&py<B[k][1]+S){lit=k;lt=.22;if(seq[i]===k){i++;if(i===seq.length){if(round===5)out=100;else{mode='ok';tm=.6;msg='Got it'}}}else{msg='Wrong panel';mode='end';tm=.9}return}},
   key:function(k){var m={ArrowUp:0,ArrowRight:1,ArrowLeft:2,ArrowDown:3}[k];if(m!=null)this.tap(B[m][0]+9,B[m][1]+9)},
   step:function(dt){if(out)return out;lt-=dt;if(lt<=0)lit=-1;tm-=dt;if(mode==='show'&&tm<=0){if(i<seq.length){lit=seq[i++];lt=.36-.03*round;tm=.56-.05*round}else{mode='play';i=0;msg='Your turn'}}else if(mode==='ok'&&tm<=0)next();else if(mode==='end'&&tm<=0)return 12+(round-1)*20},
   draw:function(x){text(x,msg,W/2,40,28,msg==='Wrong panel'?RED:INK);B.forEach(function(b,k){x.globalAlpha=lit===k?1:.3;x.fillStyle=C[k];x.shadowColor=C[k];x.shadowBlur=lit===k?30:0;x.beginPath();x.roundRect(b[0],b[1],S,S,20);x.fill();x.shadowBlur=0;x.globalAlpha=lit===k?1:.75;x.fillStyle=lit===k?'#fff':C[k];x.strokeStyle=x.fillStyle;x.lineWidth=6;var cx=b[0]+S/2,cy=b[1]+S/2;x.beginPath();if(k===0)x.arc(cx,cy,22,0,7);if(k===1){x.moveTo(cx,cy-24);x.lineTo(cx+24,cy+18);x.lineTo(cx-24,cy+18);x.closePath()}if(k===2)x.rect(cx-20,cy-20,40,40);if(k===3){x.moveTo(cx,cy-26);x.lineTo(cx+24,cy);x.lineTo(cx,cy+26);x.lineTo(cx-24,cy);x.closePath()}x.stroke();x.globalAlpha=1});for(var k=0;k<5;k++){x.fillStyle=k<round-1||out?GOLD:k===round-1?'#fff':'#4a4258';x.beginPath();x.arc(W/2-48+k*24,390,6,0,7);x.fill()}}}}},
net:{name:'Loose Cargo',how:'The net broke and everything is floating. Tap the glowing gold crates. Leave the red ones alone.',
 make:function(){var T=20,t=T,it=[],sp=0,hit=0,miss=0,fx=[];
  return{tap:function(px,py){for(var i=it.length-1;i>=0;i--){var o=it[i];if(Math.hypot(o.x-px,o.y-py)<o.s+13){it.splice(i,1);if(o.g)hit++;else miss++;fx.push({x:o.x,y:o.y,t:.5,s:o.g?'+1':'\u22122',c:o.g?GOLD:RED});return}}},
  step:function(dt){t-=dt;sp-=dt;if(sp<=0){sp=rnd(.3,.5)*(t<8?.75:1);var L=Math.random()<.5,sd=rnd(70,130)*(1+(T-t)*.022);it.push({x:L?-24:W+24,y:rnd(60,370),vx:(L?1:-1)*sd,vy:rnd(-22,22),a:0,va:rnd(-2,2),s:rnd(17,23),g:Math.random()<.62})}
   it.forEach(function(o){o.x+=o.vx*dt;o.y+=o.vy*dt;o.a+=o.va*dt});it=it.filter(function(o){return o.x>-40&&o.x<W+40});fx.forEach(function(f){f.t-=dt});fx=fx.filter(function(f){return f.t>0});if(t<=0)return Math.round(clamp((hit-miss*2)*4.4,0,100))},
  draw:function(x){tbar(x,t/T);it.forEach(function(o){x.save();x.translate(o.x,o.y);x.rotate(o.a);var c=o.g?GOLD:RED;x.shadowColor=c;x.shadowBlur=14;x.fillStyle=o.g?'#f6c453':'#7d1329';x.beginPath();if(o.g)x.roundRect(-o.s,-o.s,o.s*2,o.s*2,5);else{for(var i=0;i<16;i++){var q=i*Math.PI/8,r=i%2?o.s*.7:o.s*1.2;x.lineTo(Math.cos(q)*r,Math.sin(q)*r)}x.closePath()}x.fill();x.shadowBlur=0;x.strokeStyle=o.g?'#8a5f12':'#ff5d7a';x.lineWidth=3;x.stroke();if(o.g){x.beginPath();x.moveTo(-o.s,0);x.lineTo(o.s,0);x.moveTo(0,-o.s);x.lineTo(0,o.s);x.stroke()}x.restore()});
   fx.forEach(function(f){x.globalAlpha=f.t*2;text(x,f.s,f.x,f.y-(.5-f.t)*50,26,f.c);x.globalAlpha=1});text(x,String(Math.max(0,hit-miss*2)),W/2,404,30)}}}},
dock:{name:'Dock the Pod',how:'The ship never stops spinning. Tap when the open dock swings around to the bottom, and get five pods home.',
 make:function(col){var n=0,ok=0,a=rnd(1,5),sp=1.5,p=null,end=0,fl=0,fc='';var gap=.44;
  return{tap:function(){if(!p&&n<5&&!end)p={y:380}},key:function(k){if(k===' '||k==='Enter'||k.indexOf('Arrow')===0)this.tap()},
  step:function(dt){a=(a+sp*dt)%(Math.PI*2);fl-=dt;if(p){p.y-=640*dt;if(p.y<=274){var d=Math.abs(Math.atan2(Math.sin(a-Math.PI/2),Math.cos(a-Math.PI/2)));n++;if(d<gap){ok++;fc=GOLD}else fc=RED;fl=.4;p=null;sp=(1.5+n*.42)*(n%2?-1:1);gap-=.025;if(n===5)end=.8}}if(end){end-=dt;if(end<=0)return ok*20}},
  draw:function(x){var cx=W/2,cy=170;x.strokeStyle='#5d6690';x.lineWidth=26;x.beginPath();x.arc(cx,cy,92,a+gap,a-gap+Math.PI*2);x.stroke();x.strokeStyle='#8d97b8';x.lineWidth=5;x.beginPath();x.arc(cx,cy,104,a+gap,a-gap+Math.PI*2);x.stroke();x.strokeStyle=col;x.shadowColor=col;x.shadowBlur=16;x.lineWidth=5;x.beginPath();x.arc(cx,cy,92,a-gap,a+gap);x.stroke();x.shadowBlur=0;
   var g=x.createRadialGradient(cx-14,cy-18,4,cx,cy,60);g.addColorStop(0,'#dff3ff');g.addColorStop(1,'#3d6fb4');x.fillStyle=g;x.beginPath();x.arc(cx,cy,54,0,7);x.fill();if(fl>0){x.globalAlpha=fl*2;x.fillStyle=fc;x.beginPath();x.arc(cx,cy,54,0,7);x.fill();x.globalAlpha=1}
   var y=p?p.y:380;if(n<5){x.fillStyle='#fff';x.beginPath();x.roundRect(cx-13,y-18,26,34,9);x.fill();x.fillStyle=col;x.beginPath();x.arc(cx,y-4,7,0,7);x.fill();if(p){x.fillStyle=GOLD;x.beginPath();x.moveTo(cx-7,y+17);x.lineTo(cx,y+38);x.lineTo(cx+7,y+17);x.fill()}}
   for(var i=0;i<5;i++){x.fillStyle=i<ok?GOLD:i<n?'#7d1329':'#4a4258';x.beginPath();x.arc(28+i*22,34,7,0,7);x.fill()}}}}}
};
function run(box,id,col,sfx){return new Promise(function(done){var d=G[id];
 box.innerHTML='<div class="gwrap"><canvas tabindex="0" aria-label="'+d.name+'"></canvas>'+(d.pad?'<div class="dpad"><button data-d="0,-1" aria-label="Up">\u25B2</button><button data-d="-1,0" aria-label="Left">\u25C0</button><button data-d="1,0" aria-label="Right">\u25B6</button><button data-d="0,1" aria-label="Down">\u25BC</button></div>':'')+'</div>';
 var cv=box.querySelector('canvas'),k=Math.min(3,window.devicePixelRatio||1);cv.width=W*k;cv.height=H*k;var x=cv.getContext('2d');x.scale(k,k);
 var g=d.make(col),last=0,raf,over=false,sx,sy,ready=3.0;
 function pt(e){var r=cv.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H]}
 function down(e){e.preventDefault();cv.focus({preventScroll:true});var p=pt(e);sx=e.clientX;sy=e.clientY;try{cv.setPointerCapture(e.pointerId)}catch(_){}if(ready>0)return;if(g.tap){g.tap(p[0],p[1]);sfx('tap')}if(g.hold)g.hold(p[0]<W/2?-1:1)}
 function move(e){if(sx==null||!g.dir||ready>0)return;var dx=e.clientX-sx,dy=e.clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))>22){g.dir(Math.abs(dx)>Math.abs(dy)?[Math.sign(dx),0]:[0,Math.sign(dy)]);sfx('tap');sx=null}}
 function up(){sx=null;if(g.hold)g.hold(0)}
 var K={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
 function kd(e){if(!K[e.key]&&e.key!==' '&&e.key!=='Enter')return;if(e.target.closest&&e.target.closest('button'))return;e.preventDefault();if(ready>0)return;if(g.dir&&K[e.key])g.dir(K[e.key]);else if(g.hold&&K[e.key])g.hold(K[e.key][0]);else if(g.key&&!e.repeat)g.key(e.key)}
 function ku(e){if(g.hold&&K[e.key])g.hold(0)}
 cv.addEventListener('pointerdown',down);cv.addEventListener('pointermove',move);cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('contextmenu',function(e){e.preventDefault()});
 document.addEventListener('keydown',kd);document.addEventListener('keyup',ku);
 box.querySelectorAll('.dpad button').forEach(function(b){b.addEventListener('pointerdown',function(e){e.preventDefault();if(ready<=0)g.dir(b.dataset.d.split(',').map(Number))});b.addEventListener('click',function(e){if(!e.detail&&ready<=0)g.dir(b.dataset.d.split(',').map(Number))})});
 function fin(s){over=true;cancelAnimationFrame(raf);document.removeEventListener('keydown',kd);document.removeEventListener('keyup',ku);done(s)}
 function loop(ts){if(over)return;if(!cv.isConnected){fin(0);return}var dt=Math.min(.04,(ts-last)/1000||0);last=ts;var paused=window.RC_PAUSED;
  x.fillStyle='#0b0815';x.fillRect(0,0,W,H);star(x,3);var r;
  if(paused){}else if(ready>0){var b=Math.ceil(ready);ready-=dt*1.4;if(Math.ceil(ready)!==b)sfx(ready>0?'tick':'go')}else r=g.step(dt);
  g.draw(x);if(ready>0){x.fillStyle='rgba(11,8,21,.6)';x.fillRect(0,0,W,H);text(x,String(Math.ceil(ready)),W/2,H/2+40,130,GOLD)}
  if(r!=null&&r!==undefined){fin(r);return}raf=requestAnimationFrame(loop)}
 cv.focus({preventScroll:true});raf=requestAnimationFrame(loop)})}
window.RC_GAMES={run:run,list:G,maze:maze};
})();
