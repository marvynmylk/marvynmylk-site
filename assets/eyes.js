/* The glowing eyes. Everything is drawn live by the phone's graphics chip: no photo, no video.
   window.MMEyes(canvas) makes a pair; the homepage opening and the sign-up pair are set up at the bottom.
   The colors are never explained: no "pink means this" anywhere on the site (Marvyn's rule). They drift and the words come from the book.
   Purple is saved for the book, so never add it, and never fade between pink or red and blue (that passes through purple): change those behind shut lids.
   Safety: a blink goes dark once, at most every 1.8 seconds, and never with reduced motion on. */
(function(){
var COLOR={ember:[1,.30,.24],orange:[1,.36,.04],pink:[1,.16,.50],gold:[1,.67,.05],red:[1,.035,.02],blue:[.10,.36,1],green:[.12,1,.36]};
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;

var VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
var FS=`
precision highp float;
uniform vec2 R;uniform vec3 V,C;uniform vec2 G;uniform float T,O,P,B,I,S,K;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return ns(p)*.5+ns(p*2.03+7.)*.27+ns(p*4.1+3.)*.15;}
float g1(float x,float w){x/=w;return exp(-x*x);}
/* lids, in eye space: inner corner at x=-.5, outer at +.52 */
float tt(float x){return clamp((x+.5)/1.02,0.,1.);}
float lo(float x){float t=tt(x);return mix(-.055,.035,t)-.125*pow(sin(3.1416*t)+1e-4,.8);}
float up(float x,float o){float t=tt(x);float s=pow(sin(3.1416*pow(t,.86))+1e-4,.72);
 float hi=mix(-.055,.035,t)+.27*s*o;return mix(lo(x)+.012,hi,smoothstep(0.,.5,o));}
float hgt(vec2 p){vec2 q=vec2(abs(p.x)-1.,p.y)/1.22;float h=0.;
 h+=.50*g1(p.x,.30)*smoothstep(1.3,-1.6,p.y)+.10*g1(p.x,.55);
 h-=.30*exp(-dot(q*vec2(1.1,1.5),q*vec2(1.1,1.5))*1.5);
 h+=.13*g1(q.y-.60+.10*q.x*q.x,.26)*smoothstep(-.95,-.5,q.x);
 h+=.17*exp(-dot(q*vec2(1.5,2.5),q*vec2(1.5,2.5)));
 float cr=.10+.25*pow(sin(3.1416*tt(q.x*.92))+1e-4,.7);
 h-=.035*g1(q.y-cr,.026)*smoothstep(.62,.35,abs(q.x));
 h-=.03*g1(q.y+.30-.12*q.x*q.x,.05)*smoothstep(.55,.1,abs(q.x+.1));
 h+=.25*exp(-dot(q-vec2(.15,-1.15),q-vec2(.15,-1.15))*1.3);
 return h;}
void main(){
 vec2 p=(gl_FragCoord.xy-V.xy)/V.z;float px=1.4/V.z;
 float s=p.x<0.?-1.:1.;vec2 q=vec2(abs(p.x)-1.,p.y)/1.22;px/=1.22;
 vec2 g=vec2(G.x*s,G.y);                       /* gaze, mirrored into this eye's space */
 vec2 c=vec2(g.x*.155,g.y*.075+.005);          /* pupil centre */
 float vis=smoothstep(0.,.45,O);
 vec3 col=vec3(0.),hot=mix(C,vec3(1.),.72),deep=C*C*vec3(.9,.75,.85);
 float yl=lo(q.x),yu=up(q.x,O),top=up(q.x,1.)+.055*smoothstep(.55,.2,abs(q.x));
 float inx=smoothstep(.0,.03,min(q.x+.5,.52-q.x));
 if(S>.002){
  float n=fb(p*9.),e=.012;float h0=hgt(p);
  vec3 N=normalize(vec3(h0-hgt(p+vec2(e,0.)),h0-hgt(p+vec2(0.,e)),e*.95));
  N.xy+=(vec2(ns(p*70.),ns(p*70.+9.))-.5)*.16;N=normalize(N);
  float li=0.;
  for(int i=0;i<2;i++){float sx=i==0?-1.:1.;
   vec3 L=vec3(sx+G.x*.15,G.y*.07,.86)-vec3(p,h0);float d2=dot(L,L);
   float fc=1.-.35*clamp(-G.x*sx,0.,1.);
   li+=fc*max(dot(N,L/sqrt(d2)),0.)*1.9/(1.+d2*d2*2.6)*smoothstep(1.9,.1,length((p-vec2(sx,-.04))*vec2(.82,1.)));}
  float lit=pow(li,1.35)*.92*I*(.13+.87*vis);
  vec3 sk=(C*.50+deep*.22+vec3(.03,.018,.015))*(.60+.62*n);
  col+=sk*lit*.86;
  col+=vec3(.010,.013,.030)*(.3+.9*max(N.y*.6+N.z*.4,0.))*smoothstep(2.3,.3,length(p*vec2(.8,1.)));
  /* eyebrow */
  float bx=q.x+.02,by=.60+.10*sin(2.3*(bx+.55))-.10*bx*bx*1.6-B*.17*smoothstep(.5,-.6,bx)+(O-1.)*.06;
  float th=.088*smoothstep(-.66,-.42,bx)*(1.-.72*smoothstep(-.1,.72,bx))*smoothstep(.80,.62,bx);
  float ang=mix(1.1,-.25,smoothstep(-.6,.3,bx));vec2 bq=vec2(q.x*cos(ang)+(q.y-by)*sin(ang),-q.x*sin(ang)+(q.y-by)*cos(ang));
  float hair=ns(vec2(bq.x*9.,bq.y*85.));
  float bm=smoothstep(th+.035,th-.035,abs(q.y-by)+(hair-.5)*.07)*step(.001,th);
  col*=1.-bm*(.62+.35*hair);
  /* lid, with light coming through it */
  float lid=inx*smoothstep(-px,px,top-q.y)*smoothstep(-px,px,q.y-yu);
  float cl=1.-smoothstep(.05,.75,O);
  vec2 lq=q-vec2(c.x*.8,-.01);float r2=dot(lq*vec2(1.,1.25),lq*vec2(1.,1.25));
  float vn=abs(fb(q*vec2(6.,4.)+s*3.7)-.46);float vein=1.-.26*smoothstep(.05,.0,vn);
  vec3 tr=(deep*1.5*exp(-r2*9.)+C*.95*exp(-r2*26.))*vein*(.82+.3*n);
  col+=lid*tr*I*cl;
  col*=1.-.5*g1(q.y-top,.018)*inx*(.3+.7*cl);
 }
 /* the open eye */
 float ins=inx*smoothstep(-px,px,yu-q.y)*smoothstep(-px,px,q.y-yl);
 if(ins>0.){
  vec2 d=q-c;float r=length(d),a=atan(d.y,d.x);
  float bl=dot(q,q)*2.3;float ir0=.25;
  vec3 ey=(C*.20+vec3(.018))*I*(1.-.75*bl)*(.75+.4*fb(q*12.));
  ey+=C*.85*I*exp(-r*5.6);ey*=1.-.55*smoothstep(ir0+.05,ir0,r)*smoothstep(ir0-.03,ir0,r);
  float ir=.25,pu=.082*P;
  float fib=ns(vec2(a*17.,r*9.))*.55+ns(vec2(a*41.,r*14.+5.))*.45;
  float im=smoothstep(ir+px,ir-.014,r);
  vec3 ic=C*I*(.22+1.35*fib*fib)*(.35+1.5*smoothstep(ir,pu,r))*smoothstep(ir+.012,ir-.06,r);
  ic+=hot*I*.55*smoothstep(.055,.0,abs(r-pu-.018))*fib;
  ey=mix(ey,ic,im);
  float core=smoothstep(pu+.02,pu-.03,r);
  ey=mix(ey,hot*2.6*I,core);
  ey+=hot*I*.9*exp(-r*r/(pu*pu*2.6));
  ey*=1.-.72*smoothstep(.11,.0,yu-q.y);       /* shade under the lid */
  ey+=vec3(.75)*smoothstep(.022,.010,length(d-vec2(-.085*s,.085)))*.55*S;
  ey+=C*.5*I*smoothstep(.02,.0,abs(q.y-yl-.012))*S; /* wet line */
  col=mix(col,ey,ins);
 }
 if(S>.002){
  col*=1.-S*inx*.85*smoothstep(.022,.006,abs(q.y-yu-.008));  /* lash line */
  if(abs(q.x)<.85&&abs(q.y)<.62){
   float m=0.;
   for(int i=0;i<34;i++){float f=(float(i)+.5)/34.;float rn=h1(vec2(float(i),2.));float x=mix(-.43,.515,f)+.022*(rn-.5);
    vec2 o=vec2(x,up(x,O));float w=smoothstep(.0,.55,O);
    vec2 dr=normalize(vec2(mix(-.55,1.35,f)+.42*(h1(vec2(float(i),9.))-.5),mix(-1.,.95,w)));
    vec2 v=q-o;float u=dot(v,dr),l=(.075+.125*f)*(.62+.62*rn);
    float k=dot(v,vec2(-dr.y,dr.x))-mix(-1.,1.,w)*u*u*1.5;
    m=max(m,step(0.,u)*step(u,l)*smoothstep(px,-px*.3,abs(k)-.0088*(1.-u/l)));}
   for(int i=0;i<15;i++){float f=(float(i)+.5)/15.;float x=mix(-.30,.49,f);
    vec2 o=vec2(x,lo(x)-.004);vec2 dr=normalize(vec2(mix(-.35,.9,f)+.5*(h1(vec2(float(i),4.))-.5),-1.));
    vec2 v=q-o;float u=dot(v,dr),l=.03+.045*h1(vec2(float(i),5.));
    float k=dot(v,vec2(-dr.y,dr.x))-u*u*1.2;
    m=max(m,.6*step(0.,u)*step(u,l)*smoothstep(px,-px*.3,abs(k)-.0048*(1.-u/l)));}
   col*=1.-.96*m*S;
  }
 }
 /* light in the air */
 vec2 w=q-c;float d=length(w);
 vec3 air=C*(.34*exp(-d*3.1)+.10*exp(-d*1.25))+hot*.50*exp(-d*13.);
 air+=C*.16*exp(-abs(w.y)*34.)*exp(-abs(w.x)*2.1);
 float sm=S>.002?.45+1.15*fb(p*1.15+vec2(T*.035,-T*.06)+fb(p*.8-T*.03)*1.6):1.;
 col+=air*I*vis*mix(1.5,1.,S)*mix(1.,sm,smoothstep(.15,1.2,d));
 col+=C*.045*sm*S*I*(.3+.7*vis)*smoothstep(4.5,.3,length(p*vec2(.7,1.)));
 col+=C*.07*exp(-d*2.2)*I*(1.-vis)*S;
 col=1.-exp(-col*1.55);
 col*=K;
 col+=(fract(sin(dot(gl_FragCoord.xy+fract(T)*97.,vec2(12.9898,78.233)))*43758.5453)-.5)*.024*K;
 float al=clamp(max(col.r,max(col.g,col.b))*1.15,0.,1.);
 gl_FragColor=vec4(max(col,0.),1.);
}`;

function MMEyes(cv,opt){
 opt=opt||{};
 var gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'low-power',preserveDrawingBuffer:!!opt.keep});
 if(!gl)return null;
 function sh(t,s){var o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);
  if(!gl.getShaderParameter(o,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(o));return null}return o}
 var vs=sh(gl.VERTEX_SHADER,VS),fs=sh(gl.FRAGMENT_SHADER,FS);if(!vs||!fs)return null;
 var pr=gl.createProgram();gl.attachShader(pr,vs);gl.attachShader(pr,fs);gl.linkProgram(pr);
 if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;gl.useProgram(pr);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'a');gl.vertexAttribPointer(gl.getAttribLocation(pr,'a'),2,gl.FLOAT,false,0,0);
 var U={};'R V C G T O P B I S K'.split(' ').forEach(function(k){U[k]=gl.getUniformLocation(pr,k)});
 var q=1,E={gl:gl,w:0,h:0,
  now:{c:COLOR.ember.slice(),gx:0,gy:0,o:0,p:1,b:0,i:0,s:1,x:.5,y:.5,z:.25},
  to:{c:COLOR.ember.slice(),gx:0,gy:0,o:0,p:1,b:0,i:0,s:1,x:.5,y:.5,z:.25},   // x,y: 0..1 from top left; z: half the gap between pupils, in CSS pixels
  lid:1,black:1,
  size:function(){var d=Math.min(devicePixelRatio||1,1.75)*q;E.w=cv.clientWidth;E.h=cv.clientHeight;cv.width=Math.max(1,Math.round(E.w*d));cv.height=Math.max(1,Math.round(E.h*d));E.d=d},
  softer:function(){if(q>.5){q-=.17;E.size()}},
  draw:function(t){var n=E.now;gl.viewport(0,0,cv.width,cv.height);
   gl.uniform2f(U.R,cv.width,cv.height);gl.uniform3f(U.V,n.x*cv.width,(1-n.y)*cv.height,Math.max(1,n.z*E.d));
   gl.uniform3f(U.C,n.c[0],n.c[1],n.c[2]);gl.uniform2f(U.G,n.gx,n.gy);gl.uniform1f(U.T,still?1:t%900);
   gl.uniform1f(U.O,Math.max(0,n.o*E.lid));gl.uniform1f(U.P,n.p);gl.uniform1f(U.B,n.b);gl.uniform1f(U.I,n.i);gl.uniform1f(U.S,n.s);gl.uniform1f(U.K,E.black);
   gl.drawArrays(gl.TRIANGLES,0,3)},
  step:function(dt,rate){var k=still?1:1-Math.exp(-dt*(rate||6)),g=still?1:1-Math.exp(-dt*11),n=E.now,t=E.to;
   for(var j=0;j<3;j++)n.c[j]+=(t.c[j]-n.c[j])*k;
   n.gx+=(t.gx-n.gx)*g;n.gy+=(t.gy-n.gy)*g;'opbis'.split('').forEach(function(f){n[f]+=(t[f]-n[f])*k})}};
 E.size();return E;
}
window.MMEyes=MMEyes;window.MMEyeColors=COLOR;

/* ---------- the homepage opening ---------- */
var px=null,py=null,lastMove=-1e9;
function seen(e){var t=e.touches?e.touches[0]:e;if(!t)return;px=t.clientX;py=t.clientY;lastMove=performance.now()}
addEventListener('pointermove',seen,{passive:true});addEventListener('pointerdown',seen,{passive:true});
addEventListener('touchstart',seen,{passive:true});addEventListener('touchmove',seen,{passive:true});
var FACE={ // what the face is doing: lids, pupils, brow, brightness
 calm:{o:.9,p:1,b:0,i:.95},low:{o:.7,p:1,b:.35,i:.9},wide:{o:1.16,p:.72,b:-.5,i:1.15},soft:{o:.84,p:1.4,b:-.15,i:1.05},hard:{o:.62,p:.9,b:.95,i:1.25},shut:{o:0,p:1,b:0,i:.75}};
function wear(E,face,color){var m=FACE[face];if(color)E.to.c=(COLOR[color]||COLOR.ember).slice();E.to.o=m.o;E.to.p=m.p;E.to.b=m.b;E.to.i=m.i}
function snap(E){var n=E.now,m=E.to;n.c=m.c.slice();n.p=m.p;n.b=m.b;n.o=m.o;n.i=m.i}
/* words come up out of the dark one at a time */
function split(el){var i=0;el.innerHTML=el.textContent.trim().split(/\s+/).map(function(w){return '<span style="--n:'+(i++)+'">'+w+'</span>'}).join(' ')}

function opening(){
 var sec=document.getElementById('eyes');if(!sec||!sec.classList.contains('ey'))return;
 /* someone who has already seen it gets the short version: one look, then the book */
 try{if(!sec.hasAttribute('data-always')){if(localStorage.getItem('mm-eyes')){sec.classList.add('short');[].slice.call(sec.querySelectorAll('.ey-say')).slice(1,-1).forEach(function(l){l.remove()})}else localStorage.setItem('mm-eyes','1')}}catch(e){}
 var stage=sec.querySelector('.ey-stage'),cv=sec.querySelector('canvas'),lines=[].slice.call(sec.querySelectorAll('.ey-say')),
  book=sec.querySelector('.ey-book'),cover=sec.querySelector('.ey-cover'),N=lines.length,
  B=lines.map(function(l){var c=l.dataset.colors.split(' ');return{face:l.dataset.face,c:c,z:+l.dataset.near,one:l.hasAttribute('data-one')}});
 var E=MMEyes(cv);if(!E){sec.classList.add('flat');return}
 lines.forEach(split);sec.classList.add('live');
 var cur=-1,want=0,born=performance.now(),prev=born,on=true,blinkAt=-1e9,since=born,swapped=true,slow=0,frames=0,idle={x:0,y:0,t:0},dart={x:0,y:0,t:0},near=0,found=0;
 var SHUT=170,HOLD=300,BL=900;       // one blink, in milliseconds: shut, dark, slowly open
 var base={y:.4,z:100};
 function place(){E.size();var w=E.w,h=E.h;base.z=Math.min(w*.285,h*.25,270);base.y=w>h?.40:.36}
 function show(i){cur=i;since=performance.now();lines.forEach(function(l,j){l.classList.toggle('on',j===i)});sec.classList.toggle('at-book',i===N);
  book.toggleAttribute('inert',i!==N);
  if(i<N){wear(E,B[i].face,B[i].c[0]);var c=COLOR[B[i].c[0]].map(function(v){return Math.round(70+v*185)});stage.style.setProperty('--eye','rgb('+c+')');near=B[i].z}
  else{wear(E,'soft','pink');E.to.o=1;found=still?1:0}}
 function coverEyes(){var r=cover.getBoundingClientRect(),s=stage.getBoundingClientRect();
  return{x:(r.left-s.left+r.width*.378)/E.w,y:(r.top-s.top+r.height*.4197)/E.h,z:r.width*.068}}
 /* it plays by itself, one line at a time, so nobody has to scroll for it. A tap moves it along. It waits while it is off screen. */
 var HOLDS=lines.map(function(l){return +l.dataset.secs||3}),clock=0;
 function blink(t){if(still||t-blinkAt<1800)return false;blinkAt=t;swapped=false;return true}
 place();addEventListener('resize',place);
 new IntersectionObserver(function(e){on=e[0].isIntersecting;if(on){prev=performance.now();requestAnimationFrame(tick)}}).observe(stage);
 stage.addEventListener('click',function(e){if(e.target.closest('a,button')||cur<0||cur>=N||!swapped)return;var s=0;for(var i=0;i<=cur;i++)s+=HOLDS[i];clock=Math.max(clock,s)});
 var run=false;
 function tick(t){if(run)return;run=true;loop(t)}
 function loop(t){
  if(!on||document.hidden){run=false;if(on)setTimeout(function(){requestAnimationFrame(tick)},300);return}
  var dt=Math.min(.05,(t-prev)/1000),raw=t-prev;prev=t;frames++;
  if(frames>20&&frames<400){if(raw>30)slow++;else slow=Math.max(0,slow-.5);if(slow>14){E.softer();slow=0}}
  clock+=Math.min(raw,250)/1000;want=0;for(var s=0;want<N&&clock>=(s+=HOLDS[want]);)want++;if(still)want=N;
  var age=(t-born)/1000,held=(t-since)/1000;
  if(cur<0&&(still||age>.1||want>0)){show(want);if(!still&&want===0){E.now.o=0;E.now.i=0}}
  if(cur>=0&&want!==cur&&swapped){if(!blink(t))show(want)}
  /* a blink: shut, dark, and when she opens them she is closer */
  var b=t-blinkAt;E.lid=1;E.black=1;
  if(b<BL){var a=b<SHUT?b/SHUT:b<SHUT+HOLD?1:1-(b-SHUT-HOLD)/(BL-SHUT-HOLD);a=a*a*(3-2*a);E.lid=1-a;E.black=1-a;
   }
  if(!swapped&&b>=SHUT){swapped=true;if(want!==cur){show(want);snap(E)}}   // outside the blink, so a very slow phone still moves on
  stage.style.setProperty('--k',E.black.toFixed(3));
  /* first look: light through shut lids, a peek, then open */
  if(!still&&cur===0&&want===0&&age<4){var d=E.to;d.i=age<.3?0:.85;d.o=age<1.7?0:age<2.2?.34:age<2.5?.06:B[0]&&FACE[B[0].face].o;if(age>2.5)d.i=1}
  /* the color never sits still */
  if(!still&&cur<N&&B[cur]&&B[cur].c[1]){var m=.5-.5*Math.cos(held*.62),A=COLOR[B[cur].c[0]],Z=COLOR[B[cur].c[1]];E.to.c=A.map(function(v,j){return v+(Z[j]-v)*m})}
  /* how close: a jump at every blink, and a slow creep while you read */
  var n=E.now,one=cur<N&&B[cur]&&B[cur].one;
  if(cur<N){var z=base.z*near*(still?1:1+.07*(1-Math.exp(-held*.16)));n.z=z;n.y=base.y;n.x=one?.5-z/E.w:.5;n.s=1;cover.style.opacity=0}
  /* where they look */
  var ex=n.x*E.w+(one?n.z:0),ey=n.y*E.h,fol=t-lastMove<2600&&px!==null&&!still;
  if(fol){var r=stage.getBoundingClientRect(),dx=px-r.left-ex,dy=py-r.top-ey;E.to.gx=Math.max(-1,Math.min(1,dx/(E.w*.42)));E.to.gy=Math.max(-1.1,Math.min(1,-dy/(E.h*.36)))}
  else if(!still){if(t>idle.t){var q=Math.random();idle.x=q<.6?0:(Math.random()-.5)*1.1;idle.y=q<.6?-.05:-Math.random()*.7;idle.t=t+1300+Math.random()*2600}
   E.to.gx=idle.x;E.to.gy=idle.y}
  if(!still&&cur<N&&B[cur]&&B[cur].face==='wide'){if(t>dart.t){dart.x=(Math.random()-.5)*.26;dart.y=(Math.random()-.5)*.14;dart.t=t+120+Math.random()*300}E.to.gx+=dart.x;E.to.gy+=dart.y}
  E.step(dt,cur===0&&age<4?8:3.2);
  if(!still&&cur<N)n.i+=(Math.sin(t/910)+Math.sin(t/370)*.5)*.0045;
  /* the end: two small lights in the dark, and then the cover they belong to */
  if(cur===N){found=Math.min(1,found+(still?1:dt/2.3));var ce=coverEyes();n.x=ce.x;n.y=ce.y;n.z=ce.z;n.s=0;var f=Math.max(0,Math.min(1,(found-.38)/.5));cover.style.opacity=f*f*(3-2*f)*E.black}
  E.draw(t/1000);
  requestAnimationFrame(loop)}
}

/* ---------- a dark room with her in it: any <div class="ey-room"> with a canvas, .ey-say lines and a hold button ---------- */
var DRIFT=['ember','gold','red','pink','orange','blue','green'];
function room(el){
 var cv=el.querySelector('canvas'),lines=[].slice.call(el.querySelectorAll('.ey-say')),btn=el.querySelector('button'),br=[].slice.call(el.querySelectorAll('.ey-breath')),E=MMEyes(cv);
 if(!E){cv.remove();lines[0].classList.add('on');if(btn)btn.remove();return}
 lines.forEach(split);br.forEach(split);
 var cur=0,on=false,run=false,prev=0,at=0,bt=-1e9,sw=true,hold=0,rel=-1e9;
 function place(){E.size();E.now.x=.5;E.now.y=.34;E.now.z=Math.min(E.w*.27,E.h*.27,190)}place();addEventListener('resize',place);
 function say(x){lines.concat(br).forEach(function(l){l.classList.toggle('on',l===x)})}
 function next(){cur=(cur+1)%lines.length;say(lines[cur]);wear(E,['calm','low','wide','soft','hard'][cur%5],DRIFT[cur%DRIFT.length])}
 say(lines[0]);wear(E,'calm','ember');
 function go(t){if(t-bt<1500||hold)return;bt=t;sw=false;at=t}
 el.addEventListener('click',function(e){if(!e.target.closest('button')){if(still){next();snap(E)}else go(performance.now())}});
 if(btn){var dn=function(e){e.preventDefault();if(!hold){hold=performance.now();btn.classList.add('on')}},upp=function(){if(!hold)return;hold=0;rel=performance.now();at=rel;btn.classList.remove('on');say(lines[cur])};
  btn.addEventListener('pointerdown',dn);addEventListener('pointerup',upp);addEventListener('pointercancel',upp);btn.addEventListener('contextmenu',function(e){e.preventDefault()});
  btn.addEventListener('keydown',function(e){if(e.key===' '||e.key==='Enter')dn(e)});btn.addEventListener('keyup',upp);btn.addEventListener('blur',upp)}
 new IntersectionObserver(function(e){on=e[0].isIntersecting;if(on&&!run){run=true;prev=at=performance.now();requestAnimationFrame(loop)}},{threshold:.2}).observe(el);
 function loop(t){if(!on||document.hidden){run=false;if(on)setTimeout(function(){if(!run){run=true;requestAnimationFrame(loop)}},300);return}
  var dt=Math.min(.05,(t-prev)/1000);prev=t;
  if(!still&&!hold&&t-at>6200)go(t);
  var b=t-bt;E.lid=1;if(b<620&&!still){var a=b<170?b/170:b<270?1:1-(b-270)/350;E.lid=1-a*a*(3-2*a)}
  if(!sw&&b>=170){sw=true;next();snap(E)}
  var keep={o:E.to.o,i:E.to.i};
  if(hold){var h=(t-hold)/1000;say(br[Math.floor(h/4)%2]);E.to.o=0;E.to.i=Math.max(.12,.8-h*.085)}
  else if(t-rel<2600){E.to.o=Math.max(E.to.o,1);E.to.i=1.65}
  var r=cv.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height*.34;
  if(still){E.to.gx=E.to.gy=0}else if(px!==null&&t-lastMove<2600){E.to.gx=Math.max(-1,Math.min(1,(px-cx)/170));E.to.gy=Math.max(-1.1,Math.min(1,(cy-py)/260))}
  else{E.to.gx=Math.sin(t/2900)*.3;E.to.gy=-.08}
  E.step(dt,hold?2.2:4);E.to.o=keep.o;E.to.i=keep.i;
  E.draw(t/1000);requestAnimationFrame(loop)}
}

/* ---------- the pair that peeks over the sign-up ---------- */
function peek(){
 var cv=document.querySelector('.ey-peek');if(!cv)return;var E=MMEyes(cv);if(!E){cv.remove();return}
 var form=document.querySelector('#join form.signup'),box=form&&form.querySelector('[name=email]'),note=form&&form.parentNode.querySelector('.note'),on=false,run=false,prev=0,nb=0,bt=-1e9,woke=0;
 function place(){E.size();E.now.x=.5;E.now.y=.66;E.now.z=Math.min(E.w*.19,66)}place();addEventListener('resize',place);
 wear(E,'shut','ember');E.now.i=.7;
 new IntersectionObserver(function(e){on=e[0].isIntersecting;if(on){if(!woke)woke=performance.now();prev=performance.now();if(!run){run=true;requestAnimationFrame(loop)}}},{threshold:.5}).observe(cv);
 function loop(t){if(!on||document.hidden){run=false;if(on)setTimeout(function(){if(!run){run=true;requestAnimationFrame(loop)}},300);return}
  var dt=Math.min(.05,(t-prev)/1000);prev=t;
  var joy=note&&/You're in/.test(note.textContent),typing=box&&document.activeElement===box;
  wear(E,t-woke<900&&!still?'shut':joy?'wide':typing?'soft':'calm',joy?'green':typing?'pink':'ember');
  if(!still&&t>nb){bt=t;nb=t+3200+Math.random()*3500}
  var b=(t-bt)/300;E.lid=b<1&&!still?Math.abs(1-2*b):1;      // lids only, no dark screen here
  var r=cv.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height*.6;
  if(still){E.to.gx=0;E.to.gy=0}
  else if(typing){var q=box.getBoundingClientRect(),f=Math.min(1,box.value.length/22);E.to.gx=(f-.5)*1.5;E.to.gy=-1.1}
  else if(px!==null&&t-lastMove<2600){E.to.gx=Math.max(-1,Math.min(1,(px-cx)/180));E.to.gy=Math.max(-1.1,Math.min(1,(cy-py)/240))}
  else{E.to.gx=0;E.to.gy=-.6}
  E.step(dt,7);E.draw(t/1000);requestAnimationFrame(loop)}
}
/* someone who asks for the book email gets a form about the book */
function ask(){document.querySelectorAll('[data-book-mail]').forEach(function(a){a.addEventListener('click',function(e){
 var j=document.getElementById('join'),f=j&&j.querySelector('form.signup');if(!f)return;e.preventDefault();
 j.classList.add('for-book');j.querySelector('h2').innerHTML='Get an email <em>the day it\u2019s out.</em>';j.querySelector('h2+p').textContent='The Monster on TV comes out March 9, 2027. I\u2019ll let you know.';
 var s=f.querySelector('[name=signup-spot]');if(s)s.value='eyes';
 j.scrollIntoView({behavior:'auto',block:'start'})})})}
function go(){opening();document.querySelectorAll('.ey-room').forEach(room);peek();ask()}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();
