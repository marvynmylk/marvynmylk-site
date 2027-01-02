/* Chapter 1, told as one moving shot. The words are real text on the page; this file moves paper pictures around behind them as you scroll.
   Pictures are baked from the book trailer's cut-paper drawings by tools/chapter1/ (sizes in pieces.js). Words live in tools/chapter1_page.py.
   Rules kept here: nobody ever explains what an eye color means, no purple, never more than one flash, and nothing moves by itself with reduced motion on. */
(function(){
'use strict';
var P=window.CH1,still=matchMedia('(prefers-reduced-motion: reduce)').matches,root=document.documentElement;
var cv=document.getElementById('shot'),g=cv.getContext('2d',{alpha:false});
var beats=[].slice.call(document.querySelectorAll('.b')),hero=document.getElementById('top');
var W=0,H=0,D=1,wide=false,FX=0,FY=0,BASE=1,tops=[],now=0;
var C={x:0,y:0,z:1,r:0};
/* ---------- small maths ---------- */
function cl(x,a,b){a=a===undefined?0:a;b=b===undefined?1:b;return Math.max(a,Math.min(b,x))}
function S(x,a,b){x=cl((x-a)/(b-a));return x*x*(3-2*x)}
function mix(a,b,t){return a+(b-a)*t}
function rnd(s){var a=s*1831565813|0;return function(){a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function ns(t,s){return Math.sin(t*1.3+s)*.5+Math.sin(t*2.17+s*1.7)*.3+Math.sin(t*3.71+s*2.3)*.2}
/* camera path: [t,x,y,zoom,tilt], eased between stops */
function path(k,t){var i=0;while(i<k.length-2&&t>k[i+1][0])i++;var a=k[i],b=k[i+1]||a,u=S(t,a[0],b[0]||a[0]+1);return{x:mix(a[1],b[1],u),y:mix(a[2],b[2],u),z:Math.exp(mix(Math.log(a[3]),Math.log(b[3]),u)),r:mix(a[4]||0,b[4]||0,u)}}
/* ---------- pictures ---------- */
var IMG={},dir=P.dir;
function load(n){if(IMG[n])return IMG[n];var i=new Image();i.decoding='async';i.onload=function(){i.ok=1;dirty=1};i.src=dir+n+'.webp';return IMG[n]=i}
function sc(d){return BASE*(1+(C.z-1)*d)}
function sx(x,d){return FX+(x-C.x*d)*sc(d)}
function sy(y,d){return FY+(y-C.y*d)*sc(d)}
/* n picture, x y where its anchor goes, s size, d depth (0 far, 1 in focus, more is nearer the lens) */
function sp(n,x,y,o){o=o||{};var i=load(n),m=P.m[n];if(!i.ok||o.a===0)return;var d=o.d===undefined?1:o.d,k=sc(d)*(o.s||1)/m[4],px=sx(x,d),py=sy(y,d);
 g.save();g.globalAlpha=(o.a===undefined?1:cl(o.a));g.translate(px,py);if(o.r)g.rotate(o.r);g.scale(k*(o.f||1)*(o.w||1),k);g.drawImage(i,-m[2],-m[3]);g.restore()}
var GL={};
function gs(c){var k=c.join();if(GL[k])return GL[k];var q=document.createElement('canvas');q.width=q.height=128;var x=q.getContext('2d'),r=x.createRadialGradient(64,64,0,64,64,64);function s(a){return'rgba('+k+','+a+')'}r.addColorStop(0,s(1));r.addColorStop(.12,s(.62));r.addColorStop(.35,s(.24));r.addColorStop(.65,s(.07));r.addColorStop(1,s(0));x.fillStyle=r;x.fillRect(0,0,128,128);return GL[k]=q}
var GOLD=[255,190,70],AMBER=[255,132,40],RED=[255,52,40],PINK=[255,92,138],WHITE=[255,244,225],BLUE=[90,160,255],LIME=[190,235,90],TEAL=[90,215,255];
function glow(x,y,r,c,a,d){if(a<.01)return;d=d===undefined?1:d;r*=sc(d);g.globalCompositeOperation='lighter';g.globalAlpha=cl(a);g.drawImage(gs(c),sx(x,d)-r,sy(y,d)-r,2*r,2*r);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
function fill(c,a){if(a<=.003)return;g.globalAlpha=cl(a);g.fillStyle=c;g.fillRect(0,0,W,H);g.globalAlpha=1}
function wash(c,a){if(a<=.003)return;g.globalCompositeOperation='multiply';fill(c,a);g.globalCompositeOperation='source-over'}
function box(x,y,w,h,r,d,c){var k=sc(d);g.fillStyle=c;g.beginPath();g.roundRect(sx(x,d),sy(y,d),w*k,h*k,r*k);g.fill()}
function sky(a,b){var k=g.createLinearGradient(0,0,0,H);k.addColorStop(0,a||'#05060f');k.addColorStop(1,b||'#0d1532');g.fillStyle=k;g.fillRect(0,0,W,H)}
var ST=(function(){var r=rnd(14),a=[];for(var i=0;i<330;i++)a.push([r()*3600-1800,r()*3000-1500,.7+r()*r()*2.8,r()*9]);return a})();
function stars(d,a,t,c){g.fillStyle=c||'#fff2dc';ST.forEach(function(s){var x=sx(s[0],d),y=sy(s[1],d);if(x<-4||y<-4||x>W+4||y>H+4)return;g.globalAlpha=a*(.55+.45*Math.sin(t*1.6+s[3]));g.beginPath();g.arc(x,y,s[2]*Math.max(.42,BASE*1.1),0,7);g.fill()});g.globalAlpha=1}
function type(s,x,y,size,c,a,d){if(a<=.01)return;d=d===undefined?1:d;g.globalAlpha=cl(a);g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.font='700 '+(size*sc(d))+'px Grenze,Georgia,serif';g.fillText(s,sx(x,d),sy(y,d));g.globalAlpha=1}
/* a blink every few seconds: 1 open, 0 shut */
function lids(t,o){if(still)return 1;var u=(t+(o||0))%4.3;return u<.16?0:1}
/* ---------- the pod ---------- */
/* lt: how bright its lights are. red: 0..1. who(y): draws whoever is inside */
function pod(x,y,o){var lt=o.lt||0,red=o.red||0,a=o.a===undefined?1:o.a,s=o.s||1,d=o.d||1,r=o.r||0;if(a<=0)return;var lc=red>.5?RED:WHITE;
 sp('podback',x,y,{a:a,s:s,d:d,r:r});glow(x,y-400*s,620*s,lc,a*(.16+.34*lt),d);glow(x,y+440*s,520*s,lc,a*(.08+.2*lt),d);
 if(o.who)o.who(x,y-205*s,s,d,r);
 if(o.level!==undefined){var k=sc(d)*s,X0=sx(x,d)-262*k,w=524*k,y1=sy(y,d)+494*k,h=o.level*940*k;g.save();g.globalAlpha=a;g.beginPath();g.roundRect(sx(x,d)-294*k,sy(y,d)-450*k,588*k,944*k,86*k);g.clip();var q=g.createLinearGradient(0,y1-h,0,y1);q.addColorStop(0,'#ffcf70');q.addColorStop(1,'#d41f55');g.fillStyle=q;g.fillRect(X0-60,y1-h,w+120,h);g.fillStyle='rgba(255,246,220,.85)';g.fillRect(X0-60,y1-h,w+120,7*k);g.restore()}
 sp('podglass',x,y,{a:a,s:s,d:d,r:r});
 if(lt>.02)for(var j=0;j<2;j++)for(var i=-3;i<4;i++){var bx=i*66*s,by=(j?505:-470)*s,cr=Math.cos(r),sr=Math.sin(r);glow(x+bx*cr-by*sr,y+by*cr+bx*sr,52*s,lc,a*lt*.9,d)}}
function loraIn(pic,t,o){o=o||{};return function(x,y,s,d,r){var b=still?0:ns(t*.6,1)*12;sp(lids(t,o.k)?pic:pic==='lfp'?'lfs':pic+'s',x+(o.x||0),y+b+(o.y||0),{s:s,d:d,r:(r||0)+(o.r||0)+(still?0:ns(t*.4,5)*.04)});}}
function kellyIn(pic,t,o){o=o||{};return function(x,y,s,d,r){var b=still?0:ns(t*.7,4)*16;sp(pic,x+(o.x||0),y-6+b+(o.y||0),{s:s,d:d,r:(r||0)+(o.r||0)+(still?0:ns(t*.9,2)*.05)})}}
/* ---------- the living room behind the glass ---------- */
function room(dim){var d=.6,w=2160;for(var i=-1;i<2;i++)sp('room',230+i*(w-3),120,{d:d,f:i?-1:1});if(dim)fill('#05040c',dim)}
function frame(){var d=.8,k=sc(d),T=sy(-560,d),B=sy(400,d);g.fillStyle='#27304d';g.fillRect(0,-9,W,Math.max(0,T+9));g.fillRect(0,B,W,H-B+9);g.fillStyle='rgba(165,195,245,.45)';g.fillRect(0,T-3*k,W,5*k);g.fillRect(0,B,W,5*k);g.fillStyle='#1d2540';for(var x=-2200;x<3200;x+=760){var X=sx(x,d);g.fillRect(X-13*k,T,26*k,B-T);g.fillStyle='rgba(165,195,245,.3)';g.fillRect(X-13*k,T,3*k,B-T);g.fillStyle='#1d2540'}
 g.fillStyle='rgba(200,220,255,.3)';for(x=-2200;x<3200;x+=95){X=sx(x,d);g.beginPath();g.arc(X,T-34*k,5*k,0,7);g.arc(X,B+36*k,5*k,0,7);g.fill()}
 var q=g.createLinearGradient(0,T,0,B);q.addColorStop(0,'rgba(190,225,255,.16)');q.addColorStop(.5,'rgba(190,225,255,.03)');q.addColorStop(1,'rgba(190,225,255,.1)');g.fillStyle=q;g.fillRect(0,T,W,B-T)}
function one(n,x,o){o=o||{};sp(n,x,(o.y||-70)+(still?0:Math.sin(nowT*1.3+x)*4),{d:o.d||.7,s:o.s||.52,a:o.a,f:o.f,r:o.r})}
/* ---------- the scenes ---------- */
var KX=880,KC=440;
function orbit(t,T){ // 0 to 3: the whole ship, then down to the two glass boxes stuck to it
 C=path([[-1,0,150,.66,.03],[0,0,60,.86,.02],[1.1,-60,30,1,0],[2,60,60,1.35,-.03],[2.95,205,120,5.2,-.06]],t);
 sky();glow(0,560,1300,BLUE,.35,.3);stars(.12,.95,T);
 sp('earth',0,mix(330,400,S(t,-1,2)),{d:.35,s:1,r:T*.004});
 var b=still?0:Math.sin(T*.5)*8;
 for(var i=0;i<2;i++){var x=168+i*74,y=112+b;glow(x,y,60,WHITE,.55,1);box(x-22,y-36,44,76,9,1,'#53658e');box(x-18,y-29,36,62,7,1,'#0c1226');glow(x,y-8,16,i?WHITE:GOLD,.9,1)}
 sp('saucer',0,b,{s:1});for(i=0;i<9;i++){var u=((i/9+T*.04)%1)*2-1,f=Math.sqrt(1-u*u);glow(u*460,b+(14+(1-u*u)*26-u*27)*1.2,70,GOLD,.5*f)}}
function outside(t,T){ // 3 to 11: the glass wall, everybody looking out, two people floating
 C=path([[3,430,-60,1.05],[3.75,500,-60,1.5],[4.7,120,20,.86],[5.5,KC,0,0.54],[6,250,-40,.95],[6.7,640,-40,.95],[7.3,0,-70,1.15],[7.95,0,-110,1.45],[8.35,KX,-40,1],[8.8,KX,-60,1.1],[9.2,200,-20,.84],[10,210,-40,1],[10.95,225,-110,1.34]],t);
 sky();stars(.12,.8,T);room(.08+.2*S(t,6.9,7.4));
 var w=S(t,8.9,9.75),jx=mix(560,455,w),step=w>0&&w<1?Math.abs(Math.sin(w*18))*9:0;
 one('ruby',-240);one('alan',-20);one('spencer',200);one('trianna',790);one('howie',1010);
 one('jonah',jx,{y:-70-step,d:mix(.7,.78,w),s:mix(.52,.66,w)});
 if(t<4.3)fill('#04050c',S(t,3.3,3.7)*(1-S(t,3.95,4.3))*.92),t>3.25&&stars(.05,S(t,3.4,3.7)*(1-S(t,3.95,4.25)),T);
 frame();
 var a=S(t,3.95,4.3)*(1-S(t,4.95,5.15)*(1-S(t,6.7,6.9)));
 pod(0,20,{a:a,lt:.12,who:a>.5&&loraIn(t>9.6?'lfp':'lf',T)});pod(KX,20,{a:a,lt:.12,who:a>.5&&kellyIn('kf',T)})}
function okay(t,T){ // 11 to 13: him, her, and a sheet of glass
 var u=S(t,11,12.9);C={x:0,y:mix(-20,-40,u),z:mix(.94,1.14,u),r:0};sky('#080a1e','#3d1a33');stars(.1,.7,T);
 var k=S(t,11.3,12.2),p=still?1:.9+.1*Math.sin(T*2.3);glow(0,60,1000,PINK,(.12+.2*k)*p,.4);
 sp('jprof',mix(370,262,S(t,11,11.7)),0);sp(t>11.9&&t<12?'lprofs':'lprof',mix(-300,-238,u),mix(40,16,k)+(still?0:ns(T*.6,1)*9));
 glow(mix(-120,-60,u),-10,520,PINK,.3*k*p);
 var X=sx(0,1),z=sc(1),q=g.createLinearGradient(X-46*z,0,X+46*z,0);q.addColorStop(0,'rgba(200,230,255,0)');q.addColorStop(.5,'rgba(200,230,255,.2)');q.addColorStop(1,'rgba(200,230,255,0)');g.fillStyle=q;g.fillRect(X-46*z,0,92*z,H);g.fillStyle='rgba(225,240,255,.55)';g.fillRect(X-2*z,0,3*z,H);
 [[-1,-640],[1,660]].forEach(function(e){var x0=sx(e[1],1),x1=x0+e[0]*260*z,q=g.createLinearGradient(x0,0,x1,0);q.addColorStop(0,'rgba(8,8,24,0)');q.addColorStop(1,'rgba(8,8,24,1)');g.fillStyle=q;e[0]<0?g.fillRect(0,0,x0,H):g.fillRect(x0,0,W-x0,H)})}
function lens(u,T,o){ // the camera. u: how open
 o=o||{};sky('#08060e','#170a14');glow(0,0,900,RED,.14,.6);var R=268;
 g.save();g.beginPath();g.arc(sx(0,1),sy(0,1),R*sc(1),0,7);g.clip();g.fillStyle='#05040a';g.fillRect(0,0,W,H);
 var c=o.c||GOLD;sp(o.pic||'lf',0,10,{s:.72,a:S(u,.35,.8)});for(var i=0;i<8;i++)sp('blade',0,0,{a:1,r:i*Math.PI/4+u*.9,s:1});
 g.restore();
 g.save();g.beginPath();g.arc(sx(0,1),sy(0,1),R*sc(1),0,7);g.clip();var q=mix(20,235,u)*sc(1);g.beginPath();g.arc(sx(0,1),sy(0,1),q,0,7);g.clip();g.fillStyle='#0a0814';g.fillRect(0,0,W,H);sp(o.pic||'lf',0,24,{s:.66});glow(0,24,300,c,.35);g.restore();
 sp('lens',0,0);var on=still||Math.sin(T*3.2)>-.2;glow(390,-420,170,RED,on?.95:.15);box(372,-438,36,36,18,1,on?'#ff5a4a':'#5a1a1c')}
function broadcast(t,T){C={x:0,y:mix(0,-10,S(t,13,15)),z:mix(.94,1.3,S(t,13,15)),r:mix(-.03,.03,S(t,13,15))};lens(S(t,13.05,13.8),T);
 var a=S(t,13.1,13.4);box(-118,-500,236,86,18,1,'rgba(200,24,48,'+(.95*a)+')');type('LIVE',0,-454,62,'#fff',a)}
function show(t,T){ // 15 to 19: lights on, Nete, drifting
 C=path([[15,KC,-10,0.666],[15.9,KC,-20,0.612],[16.1,KC,-60,0.666],[17.1,KC,-60,0.756],[17.6,KC,-50,0.756],[18.15,0,-60,1.1,-.07],[18.95,0,-90,1.22,.1]],t);
 sky();stars(.12,.8,T);room(.36);one('ruby',-240);one('alan',-20);one('spencer',200);one('jonah',450,{s:.6,d:.76});one('trianna',790);one('howie',1010);frame();
 var on=S(t,15.12,15.22),n=S(t,16.02,16.25)*(1-S(t,17.9,18.1)),dr=S(t,18,18.95);
 var px=still?0:Math.sin(t*9)*34*dr,rr=Math.sin(t*7)*.2*dr;
 pod(0,20,{lt:on,who:loraIn('lf',T,{x:px,y:dr*-46,r:rr})});pod(KX,20,{lt:on,who:kellyIn('kf',T)});
 if(t>15.1&&t<15.7)fill('#fff6e4',.55*(1-S(t,15.14,15.6))*S(t,15.1,15.15));
 if(n>0){var fk=still?1:.9+.1*Math.sin(T*9)*Math.sin(T*3.1);fill('#03121c',.42*n);glow(KC,-60,900,TEAL,.34*n*fk);sp('nete',KC,-170+(still?0:ns(T*.5,2)*6),{s:.98,a:n*fk*.96});for(var i=0;i<2;i++)sp('nete',i?KX+90:-90,-330,{s:.25,a:n*fk*.75})}}
var VOTES=(function(){var r=rnd(9),a=[];for(var i=0;i<90;i++)a.push([r()*2400-1200,r(),.5+r(),r()*9]);return a})();
function america(t,T){ // 19 to 20: every phone in the country
 var u=S(t,19,19.95);C={x:0,y:mix(60,-60,u),z:mix(1.05,.94,u),r:0};sky('#0a0c20','#3a1c2c');stars(.1,.7,T);sp('saucer',0,-330,{s:.5,d:.5});glow(0,-300,420,GOLD,.25+.25*u,.5);
 VOTES.forEach(function(v){var p=(v[1]+T*.11*v[2]+t*.5)%1,y=mix(420,-310,p),x=mix(v[0],ns(p*3,v[3])*40,p*p);glow(x,y,26+14*v[2],v[3]>4.5?GOLD:[150,230,170],.9*S(p,0,.15)*(1-S(p,.9,1))*S(t,19.1,19.5),.8)});
 for(var j=0;j<3;j++)for(var i=-1;i<2;i++)sp('phones'+j,i*2110+(j%2)*120,mix(1100,[170,330,530][j],S(t,18.9+j*.1,19.35+j*.12))+(still?0:Math.sin(T*2.4+j*2+i)*12),{d:.8+j*.14,s:1,w:j%2?-1:1})}
var PICK=null;try{PICK=localStorage.getItem('mm-saved')}catch(e){}
function choose(t,T){ // 20 to 22: her or her?
 C=path([[20,KC,-10,0.54],[20.9,KC,-10,0.612],[22,KC,-10,0.612]],t);sky();stars(.12,.8,T);room(.55);frame();
 var l=PICK==='Lora',k=PICK==='Kelly',s=still?.7:.7+.3*Math.sin(T*2);
 if(l)glow(0,0,900,GOLD,.5);if(k)glow(KX,0,900,[150,230,170],.5);
 pod(0,20,{lt:k?.15:l?1:s,who:loraIn(l?'lfp':'lf',T),r:still?0:ns(T*.5,1)*.02});pod(KX,20,{lt:l?.15:k?1:s,who:kellyIn('kf',T),r:still?0:ns(T*.5,4)*.02})
 if(l||k){g.save();var k2=sc(1),x=l?KX:0;g.globalAlpha=.5;g.fillStyle='#05040c';g.beginPath();g.roundRect(sx(x,1)-300*k2,sy(20,1)-456*k2,600*k2,956*k2,88*k2);g.fill();g.restore()}}
function result(t,T){ // 22 to 24: one of them got 57
 C=path([[22,KC,-10,0.594],[24,KC,-10,0.648]],t);sky('#07060f','#1d0a1c');stars(.12,.7,T,'#ffd9c8');room(.78);frame();
 /* the two boxes trade places until nobody can say whose is whose */
 var u=S(t,23.05,23.6),q=1-S(t,23.92,24),w=S(t,22.15,22.95)*Math.PI*5,A=[KC-Math.cos(w)*KC,20+Math.sin(w)*70,1+Math.sin(w)*.16],B=[KC+Math.cos(w)*KC,20-Math.sin(w)*70,1-Math.sin(w)*.16];
 (A[2]<B[2]?[A,B]:[B,A]).forEach(function(p){pod(p[0],p[1],{lt:.3,s:p[2],level:(p===B?.57:.43)*u})});
 [[B,57],[A,43]].forEach(function(e){var p=[e[0][0],e[1]];type('?',p[0],e[0][1]-170,mix(330,250,u),'#ffefd2',q*.95);if(u>.02)type(Math.round(p[1]*u)+'%',p[0],300,170,'#fff8e8',q)})}
function redlight(t,T){ // 24 to the end of the chapter
 if(t<25){C=path([[24,KC,-10,0.612],[24.95,30,-90,1.35]],t);sky('#14060c','#2a0812');stars(.12,.7,T,'#ffc8b8');room(.3);one('ruby',-240);one('alan',-20);one('spencer',200);one('jonah',450,{s:.64,d:.78});one('trianna',790);one('howie',1010);frame();var r=S(t,24.05,24.6);
  wash('#ff2a30',r*.72);pod(0,20,{lt:1,red:r,who:loraIn(r>.5?'lfr':'lf',T)});pod(KX,20,{lt:1,red:r,who:kellyIn('kf',T)});wash('#ff5a50',r*.5);glow(380,0,1700,RED,.2*r*(still?1:.8+.2*Math.sin(T*3)))}
 else{var u=S(t,25,26);C={x:still?0:ns(T*5,1)*3,y:mix(-40,-30,u),z:mix(1.04,1.22,u),r:0};sky('#2a050c','#100308');stars(.1,.6,T,'#ffb8a8');var p=still?1:.75+.25*Math.sin(T*3);glow(0,0,1300,RED,.4*p,.6);sp(lids(T)?'lc':'lcs',0,0);glow(0,20,700,RED,.24*p);breath(T,.5)}
}
function breath(T,a){if(still)return;for(var i=0;i<5;i++){var u=(T*.28+i/5)%1;glow(ns(i*3,1)*60+u*(i%2?90:-90),210-u*190,70+190*u,[190,215,240],a*.24*Math.sin(u*3.14))}}
/* ---------- Chapter 2. The first scene number is P.two ---------- */
function two(c,t,T){
 if(c<3){var b=still?.5:.5-.5*Math.cos(T*Math.PI*2/4.6),sq=c>=1&&c<2?b:.35;C={x:0,y:-10,z:mix(1.06,1.16,S(c,0,3)),r:0};sky('#07050e','#120a16');sp('lcd',0,0,{a:.8+.2*sq});for(var f=-1;f<2;f+=2)glow(f*77,24,230,AMBER,.16+.3*sq);return}
 if(c<4){var u=S(c,3,4);C={x:0,y:-10,z:mix(1.16,1.5,u),r:0};sky('#040309','#1a0708');sp('lcd',0,0);for(f=-1;f<2;f+=2)glow(f*77,24,260,AMBER,.4+.25*u);brackets(u,T);return}
 if(c<5){C={x:0,y:mix(-90,-60,S(c,4,5)),z:mix(1.7,1,S(c,4,4.9)),r:0};sky('#120408','#050206');sp('wall',0,70,{s:1});glow(0,-20,900,RED,.16);edge('#0a0306',500);return}
 if(c<7){u=S(c,5,7);C={x:still?0:ns(T*8,1)*5*S(c,6,7),y:mix(-10,20,u),z:mix(1.2,1.9,u),r:0};sky('#040309','#120507');sp('lcd',0,0,{a:1-.35*u});for(f=-1;f<2;f+=2)glow(f*77,24,mix(240,420,u),c>6?RED:AMBER,mix(.3,.62,u));return}
 if(c<9){C=path([[7,KC,-10,0.612],[8,KC,-10,0.666],[9,KC,-10,0.72]],c);sky('#0c0308','#14040a');room(.6);frame();wash('#ff2a30',.72);u=S(c,8,8.7);pod(0,20,{lt:1-.6*u,red:1,who:loraIn('lfr',T)});pod(KX,20,{lt:1-.6*u,red:1,who:kellyIn('kf',T)});wash('#ff4a44',.6);fill('#020104',.15+.72*u);return}
 if(c<10){sky('#050207','#14040c');C={x:0,y:0,z:mix(1,1.14,S(c,9,10)),r:0};glow(0,-40,1100,RED,.5*S(c,9.05,9.3));type('Kelly',0,-60,400,'#fff3de',S(c,9.08,9.2));return}
 if(c<11){C={x:still?0:ns(T*14,1)*9*(1-S(c,10.5,11)),y:-60+(still?0:ns(T*15,4)*7),z:1.18,r:still?0:ns(T*9,2)*.018};sky('#14060c','#2a0812');stars(.12,.7,T);room(.5);frame();pod(0,20,{lt:1,red:0,who:loraIn('lfr',T,{k:0})});return}
 if(c<13){C=path([[11,230,-190,2.1],[11.9,240,-190,2.3],[12.3,880,-120,1.05],[13,880,-120,1.18]],c);sky();room(.05);one('ruby',-240);one('triannajaw',700,{s:.56});one('howiejaw',1000,{s:.56});one('jonahsmile',232,{s:.62,d:.78});sheen();return}
 if(c<14){u=S(c,13.05,13.95);C=path([[13,0,0,.9],[14,0,120,.8]],c);sky();glow(0,1100,1600,BLUE,.4,.3);stars(.12,.95,T);sp('earth',0,700,{d:.4});var s=mix(1,.06,Math.pow(u,.8)),x=mix(0,120,u),y=mix(0,430,u*u),r=mix(0,1.5,u);
  if(u>.02&&u<.9)for(var i=0;i<4;i++){var q=still?1:.7+.3*Math.sin(T*22+i*2),a=[-290,290,-290,290][i]*s,e=[-560,-560,560,560][i]*s;glow(x+a*Math.cos(r)-e*Math.sin(r),y+e*Math.cos(r)+a*Math.sin(r),230*s+20,WHITE,.8*q)}
  pod(x,y,{s:s,r:r,lt:.5,who:kellyIn('kfo',T,{r:still?0:Math.sin(T*3)*.1})});return}
 if(c<17){C=path([[14,-20,-130,1.25],[14.9,0,-120,1.05],[15.1,0,-60,1.1],[17,0,-90,1.34]],c);
  if(c<15){sky();room(.02);one('spencerup',210,{s:.56});one('alanclap',-240,{s:.56});one('rubyclap',-10,{s:.64,d:.78,y:-90+(still?0:Math.abs(Math.sin(T*5))*-10)});sheen()}
  else{sky();stars(.12,.9,T);room(.3);one('jonahsmile',380,{s:.66,d:.78});frame();glow(0,0,1200,GOLD,.28);pod(0,20,{lt:1,who:loraIn('lf',T)});confetti(T,S(c,15.05,15.4)*(1-S(c,16.5,17)))}return}
 if(c<19){u=S(c,17,19);C={x:0,y:-20,z:mix(1.05,1.18,u),r:mix(0,-.05,S(c,18,18.6))};sky('#070a1a','#1a2340');stars(.1,.8,T);glow(0,0,1100,LIME,.16*(1-S(c,18,18.3)),.6);sp('lcgs',330,-30,{s:.9,a:.1,f:-1});sp(c<18.05?'lcg':'lcgs',mix(0,-40,S(c,18,18.6)),0);if(c<18.05)glow(0,20,560,LIME,.24*(still?1:.7+.3*Math.sin(T*11)*Math.sin(T*3)));return}
 if(c<29){argue(c,T);return}
 if(c<31){C=path([[29,0,-120,1.3],[30,0,-150,1.5],[31,0,-170,1.66]],c);sky();room(.14);one('rubysit',0,{s:.66,y:-90});box(-900,345,1800,420,60,.84,'#70303c');box(-900,345,1800,26,13,.84,'#9a4a56');sheen();return}
 if(c<32){u=S(c,31,32);C=path([[31,0,-10,1],[32,0,30,1.2]],c);sky();glow(0,900,1500,BLUE,.35,.3);stars(.12,.95,T);sp('earth',0,700,{d:.35});var an=mix(.3,Math.PI+.5,u),X=Math.cos(an)*560,Y=40+Math.sin(an)*150,F=Math.sin(an)>0;
  function small(){var z=.62+.3*Math.sin(an);glow(X,Y,120*z,GOLD,.7);box(X-36*z,Y-62*z,72*z,124*z,14*z,1,'#6a7fae');box(X-29*z,Y-50*z,58*z,100*z,11*z,1,'#101a34');glow(X,Y-12*z,34*z,GOLD,1)}
  if(!F)small();sp('saucer',0,0);for(i=0;i<9;i++){u=((i/9+T*.04)%1)*2-1;f=Math.sqrt(1-u*u);glow(u*460,(14+(1-u*u)*26-u*27)*1.2,70,GOLD,.5*f)}if(F)small();return}
 if(c<33){news(c,T);return}
 dominoes(c,T)}
function sheen(){g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(170,205,255,.055)';for(var i=0;i<3;i++){var x=W*(.05+i*.36)+C.x*-.12;g.beginPath();g.moveTo(x,0);g.lineTo(x+W*(.1+i*.04),0);g.lineTo(x-H*.22+W*(.1+i*.04),H);g.lineTo(x-H*.22,H);g.fill()}g.restore()}
function edge(c,x){var z=sc(1);[-1,1].forEach(function(e){var x0=sx(e*(x-240),1),x1=sx(e*x,1);if(e<0?x1<0&&x0<0:x0>W)return;var q=g.createLinearGradient(x0,0,x1,0);q.addColorStop(0,'rgba(10,3,6,0)');q.addColorStop(1,c);g.fillStyle=q;e<0?g.fillRect(0,0,x0,H):g.fillRect(x0,0,W-x0,H)})}
function brackets(u,T){var w=mix(560,250,u),h=mix(430,190,u),l=70,k=sc(1);g.strokeStyle='rgba(255,239,210,.85)';g.lineWidth=7*k;g.lineCap='round';[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(e){var x=sx(0,0)+e[0]*w*BASE*.86,y=sy(24,1)+e[1]*h*BASE*.86;g.beginPath();g.moveTo(x-e[0]*l*BASE,y);g.lineTo(x,y);g.lineTo(x,y-e[1]*l*BASE);g.stroke()});var X=sx(0,0)-w*BASE*.86+26*BASE,Y=sy(24,1)-h*BASE*.86+32*BASE;g.fillStyle=still||Math.sin(T*3.2)>-.2?'#ff4a3c':'#5a1a1c';g.beginPath();g.arc(X,Y,13*BASE,0,7);g.fill()}
var CF=(function(){var r=rnd(77),a=[];for(var i=0;i<46;i++)a.push([r()*1500-750,r(),r()*6,.6+r(),['#ffcf70','#ff7a8c','#8fd8a8','#7fb8ff'][r()*4|0]]);return a})();
function confetti(T,a){if(a<=0||still)return;CF.forEach(function(p){var u=(p[1]+T*.13*p[3])%1,k=sc(1);g.save();g.globalAlpha=a*(1-S(u,.75,1));g.translate(sx(p[0]+Math.sin(T+p[2])*40,1),sy(-760+u*1250,1));g.rotate(T*p[3]*2+p[2]);g.fillStyle=p[4];g.fillRect(-11*k,-6*k,22*k,12*k*Math.abs(Math.cos(T*3*p[3]+p[2])));g.restore()})}
function argue(c,T){ // through the glass: Jonah and the two people he is supposed to be with
 C=path([[19,560,-150,1.12],[19.9,620,-150,1.25],[20.9,560,-150,1.45],[21.3,780,-160,1.7],[21.9,780,-160,1.8],[22.3,400,-150,1.6],[22.9,430,-150,1.5],[23.3,760,-170,1.8],[24,770,-190,2.1],[24.9,770,-200,2.3],[25.3,980,-150,1.5],[26.3,900,-140,1.35],[26.9,860,-140,1.3],[27.3,420,-150,1.55],[28,420,-150,1.5],[28.4,700,-150,1.35],[29,700,-160,1.5]],c);
 sky();room(.05);var jx=mix(340,500,S(c,22,22.9));
 var h=c>=25&&c<28?'howiepoint':'howie',tr=c<21||c>=24?(c>=24&&c<25&&c<24.5?'triannasmile':c>=28?'triannasmile':'trianna'):'triannamad',j=c<20.9?'jonahsmile':c>=22&&c<23||c>=25&&c<26||c>=27&&c<28?'jonahshrug':'jonah';
 if(c>=19&&c<20)tr='triannamad';
 one(h,1010,{s:.58});one(tr,770,{s:.58,x:0});var hit=c>20.5&&c<20.7?1:0;one(j,jx+hit*8,{s:.62,d:.74});sheen()}
function news(c,T){var u=S(c,32,33);C={x:0,y:0,z:mix(.9,1.06,u),r:0};sky('#0c0a18','#241626');glow(0,0,1200,AMBER,.18);
 box(-470,-400,940,800,70,1,'#4a3038');box(-430,-360,860,660,80,1,'#0a0d1c');g.save();var k=sc(1);g.beginPath();g.roundRect(sx(-420,1),sy(-350,1),840*k,640*k,76*k);g.clip();g.fillStyle='#10243e';g.fillRect(0,0,W,H);glow(-250,-250,460,GOLD,.5);glow(260,-250,460,AMBER,.45);sp('nete',0,-90,{s:.74});box(-420,190,840,110,0,1,'#c21d3e');var x=-((T*90)%640);for(var i=0;i<4;i++)type('NOVUS',-420+x+i*320+160,246,70,i%2?'#ffd9a0':'#fff',still&&i>2?0:1);g.fillStyle='rgba(0,0,0,.16)';for(var y=sy(-350,1);y<sy(290,1);y+=9*k)g.fillRect(0,y,W,3*k);g.restore();
 for(i=0;i<3;i++){g.fillStyle='#c9a070';g.beginPath();g.arc(sx(250+i*60,1),sy(350,1),15*k,0,7);g.fill()}}
function dominoes(c,T){var u=c<34?0:c<35?S(c,34.05,34.95)*.86:.86+.1*S(c,35,36),f=c<34?S(c,33,34):1;C=path([[33,-520,-40,1.3],[34,-360,-40,1.05],[34.95,330,-20,1],[36,640,-10,1.5]],c);sky('#070812','#2c1420');stars(.1,.7,T);glow(300,500,1500,RED,.22,.6);
 box(-4000,250,8000,1600,0,1,'#1b1220');box(-4000,250,8000,9,0,1,'#6b4650');
 var n=15,gap=112,i=IMG.domino||load('domino'),m=P.m.domino,k=sc(1);
 for(var q=n-1;q>=0;q--){var at=u*(n+1.2)-q,last=q===n-1,fall=S(at,0,1.5),an=fall*1.02;if(q>=n-2)an=last?S(at,0,2)*.13*(1+(still?0:.35*Math.sin(T*2.1))):Math.min(an,.62);if(c<34&&q===0)an=.05*(still?0:Math.sin(T*2));var drop=c<33.9?S(f,q/n*.7,q/n*.7+.3):1;
  if(!i.ok||drop<=0)continue;var px=sx(-700+q*gap+27,1),py=sy(250,1)-(1-drop)*500*k;g.save();g.globalAlpha=drop;g.translate(px,py);g.rotate(an);g.scale(.4*k,k);g.drawImage(i,-m[2]-70,-m[3]);g.restore()}}
/* ---------- which scene, and the cuts between them ---------- */
var CUTS=[3,11,13,15,19,20,22,24,25],CUT2=[4,5,7,9,10,11,13,14,15,17,19,29,31,32,33];
var DECK=[[3,orbit],[11,outside],[13,okay],[15,broadcast],[19,show],[20,america],[22,choose],[24,result],[1e9,redlight]];
function paint(t,T){
 g.setTransform(D,0,0,D,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';
 var two_=t>=P.two,c=two_?t-P.two:t;
 /* the camera's tilt turns the whole picture */
 g.save();var f=null;if(!two_)for(var i=0;i<DECK.length;i++)if(c<DECK[i][0]){f=DECK[i][1];break}
 var pre=C.r;g.translate(FX,FY);g.rotate(pre||0);var z=1+Math.abs(pre||0)*1.2;g.scale(z,z);g.translate(-FX,-FY);
 if(two_)two(c,t,T);else f(Math.min(c,P.two-.001),T);
 g.restore();
 /* a quick dip to dark at every cut */
 (two_?CUT2:CUTS).forEach(function(k){var d=Math.abs(c-k);if(d<.07)fill('#040208',1-S(d,.01,.07))});
 /* dark under the words */
 var q;if(wide){q=g.createLinearGradient(W*.42,0,W*.66,0);q.addColorStop(0,'rgba(5,4,10,0)');q.addColorStop(1,'rgba(5,4,10,.9)');g.fillStyle=q;g.fillRect(W*.42,0,W*.58,H)}
 else{q=g.createLinearGradient(0,H*.5,0,H*.72);q.addColorStop(0,'rgba(5,4,10,0)');q.addColorStop(.6,'rgba(5,4,10,.76)');q.addColorStop(1,'rgba(5,4,10,.95)');g.fillStyle=q;g.fillRect(0,H*.5,W,H*.5+1)}}
/* ---------- scrolling ---------- */
function measure(){var w=cv.clientWidth,h=cv.clientHeight;if(w!==W||h!==H){W=w;H=h;D=Math.min(devicePixelRatio||1,2)*Q;cv.width=Math.round(W*D);cv.height=Math.round(H*D)}
 wide=W>=640&&W>H;FX=wide?W*.31:W/2;FY=wide?H*.5:H*.3;BASE=wide?Math.min(W*.62/1080,H*.86/1150):Math.min(W/1080,H*.56/1130);
 tops=beats.map(function(b){var r=b.getBoundingClientRect();return[r.top+scrollY,r.height]})}
function where(){var y=scrollY+H*.02,i,n=tops.length;if(y<tops[0][0])return-1+cl(y/Math.max(1,tops[0][0]));for(i=n-1;i>0;i--)if(tops[i][1]&&y>=tops[i][0])break;return+beats[i].dataset.t+cl((y-tops[i][0])/Math.max(1,tops[i][1]),0,.999)}
var dirty=1,Q=1,nowT=0,cur=-9,last=0,slow=0,shown=-2,prog=document.getElementById('prog'),want={};
function words(t){beats.forEach(function(b){var i=+b.dataset.t,p=t-i,on=p>=0&&p<1,w=b.firstElementChild;
  var a=on?(still?1:S(p,.0,.14)*(1-S(p,.88,1))):0;if(w._a!==a){w._a=a;w.style.opacity=a;w.style.transform=still?'':'translateY('+(on?(1-S(p,0,.16))*18-S(p,.86,1)*14:18).toFixed(1)+'px)';w.classList.toggle('on',a>.3)}})}
/* fetch pictures a few screens before they are needed */
function ahead(t){var c=Math.floor(t);if(c===shown)return;shown=c;Object.keys(P.need).forEach(function(k){if(+k<=c+5&&+k>=(c>=P.two?P.two:-1)&&!want[k]){want[k]=1;P.need[k].forEach(load)}})}
var t0=performance.now();
function loop(ts){requestAnimationFrame(loop);if(document.hidden||root.classList.contains('plain'))return;
 var z=tops.filter(function(q){return q[1]}).pop();if(z&&scrollY>z[0]+z[1]+H)return;   // past the story: rest
 var goal=where();cur=still||Math.abs(goal-cur)>1.5?goal:cur+(goal-cur)*Math.min(1,(ts-last)/90);var gap=ts-last;last=ts;
 if(still){cur=Math.floor(cur)+(cur<0?0:.62);if(cur===now&&!dirty)return}
 dirty=0;nowT=still?2:(ts-t0)/1000;ahead(goal);if(still){paint(cur,2);paint(cur,2)}else{if(gap>34)slow++;else slow=Math.max(0,slow-.4);if(slow>24&&Q>.55){Q-=.2;slow=0;W=0;measure()}paint(cur,nowT)}
 now=cur;words(goal)}
measure();addEventListener('resize',function(){measure();dirty=1});addEventListener('load',function(){measure();dirty=1});if(window.ResizeObserver)new ResizeObserver(function(){measure();dirty=1}).observe(document.querySelector('main'));
document.fonts&&document.fonts.load('700 40px Grenze');
root.classList.add('shot');requestAnimationFrame(function(t){last=t;loop(t)});
addEventListener('scroll',function(){var m=root.scrollHeight-innerHeight;prog.style.transform='scaleX('+(m>0?cl(scrollY/m):0)+')'},{passive:true});
/* land where the first words are already showing */
document.querySelector('.go').addEventListener('click',function(e){if(root.classList.contains('plain'))return;e.preventDefault();measure();scrollTo({top:tops[0][0]+tops[0][1]*.3,behavior:still?'auto':'smooth'})});
/* ---------- the reader's own vote ---------- */
var vb=[].slice.call(document.querySelectorAll('[data-save]')),said=document.getElementById('said'),gh=document.getElementById('gate-h');
function voted(n,tell){PICK=n;dirty=1;vb.forEach(function(b){b.setAttribute('aria-pressed',b.dataset.save===n)});said.textContent='You saved '+n+'. Keep scrolling to see if America did.';gh.textContent='You’d save '+n+'. Did America?'}
vb.forEach(function(b){b.addEventListener('click',function(){voted(b.dataset.save);try{localStorage.setItem('mm-saved',b.dataset.save)}catch(e){}})});if(PICK==='Lora'||PICK==='Kelly')voted(PICK);
/* ---------- just the words ---------- */
var pl=document.getElementById('plain');pl.addEventListener('click',function(){var on=root.classList.toggle('plain');pl.textContent=on?'Turn the pictures back on':'Just the words';pl.setAttribute('aria-pressed',on);measure();dirty=1;document.getElementById('ch1').scrollIntoView()});
/* ---------- Chapter 2 opens with an email ---------- */
var c2=document.getElementById('two'),f=document.querySelector('form.vgate'),st=document.getElementById('st'),bt=f.querySelector('button');
function unlock(go){c2.hidden=false;root.classList.add('open2');measure();dirty=1;if(go)c2.scrollIntoView({behavior:'auto'})}
try{if(localStorage.getItem('tmot-vote')==='1')unlock()}catch(e){}
f.addEventListener('submit',function(e){e.preventDefault();bt.disabled=true;st.textContent='Counting the votes…';
 var real=/(^|\.)marvynmylk\.com$/.test(location.hostname);   // anywhere else is a preview: open Chapter 2, send nothing
 (real?fetch('/',{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams(new FormData(f)).toString()}):Promise.resolve({ok:true})).then(function(r){if(!r.ok)throw 0;
  st.textContent=real?'You’re in. Here’s how America voted.':'This is a preview, so no email was sent. Chapter 2 is open below.';try{localStorage.setItem('tmot-vote','1')}catch(e){}unlock(true)}).catch(function(){st.textContent='Something went wrong. Please try again.'}).then(function(){bt.disabled=false})});
})();
