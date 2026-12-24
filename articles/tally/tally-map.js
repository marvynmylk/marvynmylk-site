/* The road map on the counties page. drawMap() paints both the map on the page and the picture people post.
   Data: alabama-map.js, built by tools/alabama_map.py. */
(function(){
var M=window.ALMAP,LAND='#fffdf6',FACE='Overpass, "Arial Narrow", Arial, sans-serif';
var P=function(d){return new Path2D(d)};
M.states=M.states.map(P);M.rivers=M.rivers.map(P);M.lakes=M.lakes.map(P);
M.counties=M.counties.map(function(c){return{n:c[0],p:P(c[1]),x:c[2],y:c[3],w:c[4],h:c[5]}});
M.roads=M.roads.map(function(r){return{k:r[0],n:r[1],p:P(r[2]),at:r[3]}});
var ORDER={s:0,u:1,i:2};M.roads.sort(function(a,b){return ORDER[a.k]-ORDER[b.k]});
/* v: {s: pixels per map unit, x, y: top-left offset in pixels}. u: size of type and lines (1 on a phone). */
window.drawMap=function(c,W,H,v,u,state,keep){
  var e=v.s*1000/u,z=Math.max(1,Math.min(1.9,e/96)),px=function(n){return n*u/v.s};
  c.save();c.beginPath();c.rect(0,0,W,H);c.clip();c.fillStyle='#c9dfea';c.fillRect(0,0,W,H);
  c.save();c.translate(v.x,v.y);c.scale(v.s,v.s);c.lineJoin=c.lineCap='round';
  c.fillStyle='#ece7da';M.states.forEach(function(p){c.fill(p)});
  c.fillStyle=LAND;M.counties.forEach(function(q){c.fill(q.p)});
  M.counties.forEach(function(q){var t=state[q.n];if(!t)return;c.fillStyle=t===2?'#ff9cc2':'#ffe14a';c.fill(q.p)});
  c.strokeStyle='#8dbbd2';c.lineWidth=px(1.3*z);M.rivers.forEach(function(p){c.stroke(p)});
  c.fillStyle='#a9cfe0';M.lakes.forEach(function(p){c.fill(p)});
  c.strokeStyle='#a4927a';c.lineWidth=px(.75);c.setLineDash([px(3.2),px(1.6)]);M.counties.forEach(function(q){c.stroke(q.p)});c.setLineDash([]);
  c.strokeStyle='#6d5f4c';c.lineWidth=px(1.5);M.states.forEach(function(p){c.stroke(p)});
  M.roads.forEach(function(r){
    if(r.k==='s'){c.strokeStyle='#b5ada0';c.lineWidth=px(.6*z);c.stroke(r.p)}
    else if(r.k==='u'){c.strokeStyle='#cf5548';c.lineWidth=px(.95*z);c.stroke(r.p)}});
  M.roads.forEach(function(r){if(r.k==='i'){c.strokeStyle='#22508f';c.lineWidth=px(2.9*z);c.stroke(r.p)}});
  M.roads.forEach(function(r){if(r.k==='i'){c.strokeStyle='#cfe0f5';c.lineWidth=px(.8*z);c.stroke(r.p)}});
  c.restore();
  // Names. The most important go first; anything that would sit on top of another name is left out until you zoom in.
  var taken=(keep||[]).slice(),named=0;
  function free(b){if(b[0]<2||b[1]<2||b[2]>W-2||b[3]>H-2)return false;return!taken.some(function(t){return b[0]<t[2]&&b[2]>t[0]&&b[1]<t[3]&&b[3]>t[1]})}
  function X(x){return v.x+x*v.s}function Y(y){return v.y+y*v.s}
  c.textBaseline='middle';c.textAlign='center';c.lineJoin='round';
  function shield(r){r.at.forEach(function(a){var x=X(a[0]),y=Y(a[1]),h=(r.k==='i'?13.5:12)*u,w=Math.max(h,(r.n.length*6.4+6)*u),b=[x-w/2-u,y-h/2-u,x+w/2+u,y+h/2+u];if(!free(b))return;taken.push(b);
    c.beginPath();var l=x-w/2,t=y-h/2;c.moveTo(l+w*.08,t);c.quadraticCurveTo(x,t+h*.16,l+w*.92,t);c.quadraticCurveTo(l+w*1.08,t+h*.66,x,t+h*1.1);c.quadraticCurveTo(l-w*.08,t+h*.66,l+w*.08,t);c.closePath();
    c.fillStyle=r.k==='i'?'#22508f':'#fff';c.fill();c.strokeStyle=r.k==='i'?'#fff':'#444';c.lineWidth=u*.9;c.stroke();
    c.fillStyle=r.k==='i'?'#fff':'#222';c.font='700 '+(r.k==='i'?8.6:7.8)*u+'px '+FACE;c.fillText(r.n,x,y+u*.6)})}
  function town(t,big){var f=(t[3]>9e4?12.5:t[3]>3e4?10.8:t[3]>8e3?9.8:9.2)*u,x=X(t[1]),y=Y(t[2]);if(x<0||y<0||x>W||y>H)return;
    var r=(t[3]>9e4?3:t[3]>3e4?2.5:1.9)*u;c.font=(t[3]>3e4?'700 ':'400 ')+f+'px '+FACE;var w=c.measureText(t[0]).width,g=r+2.4*u;
    var dot=[x-r,y-r,x+r,y+r];if(!free(dot))return;
    var spots=[[x+g,y],[x-g-w,y],[x-w/2,y-g-f*.42],[x-w/2,y+g+f*.42],[x+g*.7,y-g-f*.2],[x+g*.7,y+g+f*.2]];
    for(var i=0;i<spots.length;i++){var s=spots[i],b=[s[0]-u,s[1]-f*.5,s[0]+w+u,s[1]+f*.46];if(!free(b))continue;taken.push(b,dot);
      c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=t[4]?'#fff':'#222';c.fill();c.lineWidth=1.1*u;c.strokeStyle='#222';c.stroke();
      c.textAlign='left';c.strokeStyle='rgba(255,253,246,.92)';c.lineWidth=2.6*u;c.strokeText(t[0],s[0],s[1]);c.fillStyle='#1c1c1c';c.fillText(t[0],s[0],s[1]);c.textAlign='center';return}}
  function county(q){var t=q.n.toUpperCase(),x=X(q.x),y=Y(q.y),max=Math.min(12,8.2*Math.max(1,e/130)),tries=[0,-7,7,-13,13,-19,19,-25,25];if(x<-40||y<-20||x>W+40||y>H+20)return;
    for(var f=max;f>=6.4;f-=.6){c.font='700 '+f*u+'px '+FACE;var w=c.measureText(t).width;if(w>q.w*v.s*1.04&&f>6.5)continue;
      for(var j=0;j<tries.length*3;j++){var o=tries[j%tries.length]*u,k=[0,-1,1][Math.floor(j/tries.length)]*Math.max(5*u,(q.w*v.s-w)*.4),X2=x+k;if(Math.abs(o)>q.h*v.s*.46)continue;var b=[X2-w/2,y+o-f*u*.48,X2+w/2,y+o+f*u*.44];if(!free(b))continue;taken.push(b);
        c.strokeStyle=state[q.n]?'rgba(255,255,255,.55)':'rgba(255,253,246,.85)';c.lineWidth=2*u;c.strokeText(t,X2,y+o);c.fillStyle='#7c5b2e';c.fillText(t,X2,y+o);named++;return}}}
  var towns=M.towns,cut=e<125?3e4:e<190?11e3:e<290?4200:e<430?2200:0;
  var first=function(t){return t[3]>35500&&t[0]!=='Hoover'&&t[0]!=='Madison'&&t[0]!=='Phenix City'};
  towns.filter(first).forEach(town);
  M.counties.slice().sort(function(a,b){return a.w*a.h-b.w*b.h}).forEach(county);
  M.roads.filter(function(r){return r.k==='i'}).forEach(shield);
  towns.filter(function(t){return!first(t)&&t[3]*(t[4]?2:1)>cut}).forEach(town);
  M.roads.filter(function(r){return r.k==='u'}).forEach(shield);
  M.far.forEach(function(t){town([t[0],t[1],t[2],5e4,0])});
  if(e<200){c.font='italic 400 '+11*u+'px '+FACE;c.fillStyle='#8c8371';[['Mississippi',-88.95,33.1],['Georgia',-84.55,32.2],['Tennessee',-86.6,35.22],['Florida',-85.75,30.86]].forEach(function(s){var x=X((s[1]+90)*1000),y=Y(LAT(s[2])),w=c.measureText(s[0]).width;var b=[x-w/2,y-7*u,x+w/2,y+7*u];if(free(b)){taken.push(b);c.fillText(s[0],x,y)}})}
  c.restore();return named};
function merc(a){a=a*Math.PI/180;return Math.log(Math.tan(Math.PI/4+a/2))*180/Math.PI}
function LAT(a){return(merc(35.6)-merc(a))*1000}
/* The map on the page: tap a county, pinch or use the buttons to zoom. */
window.liveMap=function(box,state,onTap){
  var cv=box.querySelector('canvas'),c=cv.getContext('2d'),W=0,H=0,D=1,v={},fit={},B=M.box,raf=0;
  function clamp(){v.s=Math.max(fit.s,Math.min(fit.s*8,v.s));var w=(B[2]+500)*v.s,h=(B[3]+360)*v.s,l=(B[0]-250)*v.s,t=(B[1]-180)*v.s;
    v.x=w<=W?(W-w)/2-l:Math.min(-l,Math.max(W-w-l,v.x));v.y=h<=H?(H-h)/2-t:Math.min(-t,Math.max(H-h-t,v.y));
    cv.style.touchAction=v.s>fit.s*1.02?'none':'pan-y';box.classList.toggle('zoomed',v.s>fit.s*1.02)}
  function paint(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;c.setTransform(D,0,0,D,0,0);drawMap(c,W,H,v,W>560?1.25:1,state)})}
  function size(){var w=box.clientWidth;if(!w||w===W)return;W=w;H=Math.round(Math.min(w*1.6,900));D=Math.min(3,window.devicePixelRatio||1);cv.width=W*D;cv.height=H*D;cv.style.height=H+'px';
    fit.s=Math.min(W/(B[2]+240),H/(B[3]+240));v={s:fit.s,x:0,y:0};clamp();paint()}
  function zoom(k,x,y){var s=Math.max(fit.s,Math.min(fit.s*8,v.s*k)),r=s/v.s;v.x=x-(x-v.x)*r;v.y=y-(y-v.y)*r;v.s=s;clamp();paint()}
  var pts={},moved=0,gap=0;
  function at(e){var r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
  cv.addEventListener('pointerdown',function(e){pts[e.pointerId]=at(e);if(Object.keys(pts).length===1)moved=0;else moved=99;gap=0;if(v.s>fit.s*1.02||moved)try{cv.setPointerCapture(e.pointerId)}catch(x){}});
  cv.addEventListener('pointermove',function(e){var o=pts[e.pointerId];if(!o)return;var n=at(e),ids=Object.keys(pts);
    if(ids.length===2){pts[e.pointerId]=n;var a=pts[ids[0]],b=pts[ids[1]],g=Math.hypot(a[0]-b[0],a[1]-b[1]);if(gap)zoom(g/gap,(a[0]+b[0])/2,(a[1]+b[1])/2);gap=g;return}
    moved+=Math.hypot(n[0]-o[0],n[1]-o[1]);pts[e.pointerId]=n;if(v.s>fit.s*1.02&&moved>6){v.x+=n[0]-o[0];v.y+=n[1]-o[1];clamp();paint()}});
  function up(e){delete pts[e.pointerId];gap=0}cv.addEventListener('pointercancel',function(e){moved=99;up(e)});
  cv.addEventListener('pointerup',function(e){var p=at(e),had=pts[e.pointerId];up(e);if(!had||moved>8)return;var x=(p[0]-v.x)/v.s,y=(p[1]-v.y)/v.s;c.setTransform(1,0,0,1,0,0);
    var hit=M.counties.filter(function(q){return c.isPointInPath(q.p,x,y)})[0];if(hit)onTap(hit.n)});
  cv.addEventListener('touchmove',function(e){if(e.touches.length>1||v.s>fit.s*1.02)e.preventDefault()},{passive:false});
  cv.addEventListener('wheel',function(e){if(!e.ctrlKey&&v.s<=fit.s*1.02)return;e.preventDefault();var p=at(e);zoom(Math.exp(-e.deltaY*(e.ctrlKey?.01:.002)),p[0],p[1])},{passive:false});
  var bs=box.querySelectorAll('.zoom button');bs[0].addEventListener('click',function(){zoom(1.8,W/2,H/2)});bs[1].addEventListener('click',function(){zoom(1/1.8,W/2,H/2)});
  addEventListener('resize',size);size();if(document.fonts){document.fonts.load('700 12px Overpass').then(paint,paint);document.fonts.load('400 12px Overpass').then(paint,paint)}
  return{paint:paint,where:function(n){var q=M.counties.filter(function(q){return q.n===n})[0];return[v.x+q.x*v.s,v.y+q.y*v.s]}}};
window.mapCounties=M.counties.map(function(q){return q.n});
window.mapView=function(s,left,top){return{s:s,x:left-M.box[0]*s,y:top-M.box[1]*s}};
})();
