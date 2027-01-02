const TAU=6.2832;const q12=t=>Math.floor(t*12)/12;
const cam=(x,y,z,r=0)=>{CAM={x,y,z,r}};
function stars(n,seed,t,{y1=H,d=.1,a=1,c=[255,240,215],on=1,sz=1}={}){const r=rnd(seed);for(let i=0;i<n;i++){const x=r()*1400-160,y=r()*(y1+200)-100,s=(.8+r()*r()*3.2)*sz,ph=r()*9,o=r();const k=cl((on-o*.85)/.15);if(k<=0)continue;const[px,py]=proj(x,y,d);if(px<-9||px>W+9||py<-9||py>H+9)continue;X.globalAlpha=a*k*(.55+.45*Math.sin(t*2+ph));X.fillStyle=css(c);X.beginPath();X.arc(px,py,s*(1+(1-k)*2.4),0,7);X.fill();if(s>2.6||k<1){X.globalAlpha*=.25;X.beginPath();X.arc(px,py,s*3.4*(1+(1-k)),0,7);X.fill()}}X.globalAlpha=1}
function grass(g,y,h,seed,t,den=46,amp=1){const r=rnd(seed);g.fillRect(-500,y,W+1000,H);for(let x=-220;x<W+220;x+=den*(.35+r()*.6)){const hh=h*(.45+r()*.75),l=(r()-.5)*h*.5+ns(t*.9+x*.004,seed)*h*.13*amp,w=den*(.25+r()*.34);g.beginPath();g.moveTo(x-w,y+30);g.quadraticCurveTo(x-w*.3+l*.25,y-hh*.55,x+l,y-hh);g.quadraticCurveTo(x+w*.5+l*.3,y-hh*.5,x+w,y+30);g.fill()}}
function bugs(n,seed,t,{x0=0,x1=W,y0=500,y1=1500,s=1,d=1,br=1,c,rise=0}={}){const r=rnd(seed);for(let i=0;i<n;i++){const x=mix(x0,x1,r()),y=mix(y0,y1,r()),p=r()*9,z=s*(.6+r()*.9),v=.5+r();bug(x+ns(t*.35,p)*90,y+ns(t*.4,p+4)*60-rise*(300+900*v),z,t,p*3,c?c(i):COLS.gold,d,br)}}
// ---------- 1. The field
function field(t,T0){const up=S(t,1.5,4.2);cam(0,mix(40,-10,S(t,0,7)),mix(1.0,1.17,S(t,.5,7)));AMB=mixc([26,30,44],[104,116,140],up);
 bg(mul([22,42,74],AMB,2),mul([58,104,112],AMB,2),mul([216,150,82],AMB,2),.5);stars(150,4,t,{y1:900,a:.35+.5*up,d:.2});
 glow(700,1130,900,[255,170,90],.34*up,.3);
 sheet({c:rgb('#2f5a66'),d:.35,seed:2},g=>g.fill(crv([[-300,1010],[60,930],[300,985],[620,900],[900,960],[1400,900],[1400,2100],[-300,2100]],true,.8)));
 sheet({c:rgb('#27414c'),d:.5,seed:4,l:[{x:212,y:1030,r:260,c:COLS.amber,i:.5*up}]},g=>{g.fill(crv([[-300,1110],[200,1070],[700,1095],[1400,1050],[1400,2100],[-300,2100]],true,.8));const r=rnd(6);for(let i=0;i<26;i++){const x=430+i*36,h=70+r()*120;g.beginPath();g.ellipse(x,1060-h*.35,34+r()*22,h*.62,0,0,7);g.fill()}
  g.fill(poly([[90,1090],[90,985],[70,985],[190,905],[330,905],[440,985],[420,985],[420,1090]]));g.fillRect(345,880,26,60)});
 for(const[x,y]of[[140,1008],[222,1008],[340,1008]]){const[a,b,s]=proj(x,y,.5);X.fillStyle=css([255,196,110],.2+.75*up);X.fillRect(a,b,34*s,42*s);X.fillStyle='rgba(20,18,26,.8)';X.fillRect(a+15*s,b,4*s,42*s);glow(x+17,y+20,95,COLS.amber,.3*up,.5)}
 bugs(16,21,t,{y0:900,y1:1250,s:.55,d:.6,br:.85});
 // tree with a tree house
 sheet({c:rgb('#1d2c38'),d:.75,seed:7,rim:[{dx:-4,dy:-3,c:[255,190,120],a:.5*up}]},g=>{taper(g,[[1010,1500],[985,1200],[1000,900],[960,560]],150,46);taper(g,[[990,1000],[880,850],[800,720]],50,18);taper(g,[[1000,900],[1090,760],[1160,600]],52,20);const r=rnd(11);for(let i=0;i<30;i++){const a=r()*6.3,d=r()*270;g.beginPath();g.ellipse(980+Math.cos(a)*d*1.15+ns(q12(t)*.8,i)*5,520+Math.sin(a)*d*.9,90+r()*50,66+r()*40,r()*3,0,7);g.fill()}g.fill(poly([[846,905],[846,790],[826,790],[920,715],[1014,790],[996,790],[996,905]]));g.fillRect(820,900,200,16)});
 {const[a,b,s]=proj(890,810,.75);X.fillStyle=css([255,190,100],.75*up);X.fillRect(a,b,50*s,54*s);X.fillStyle='#1d2c38';X.fillRect(a+22*s,b,6*s,54*s);glow(915,835,120,COLS.amber,.3*up,.75)}
 sheet({c:rgb('#2b5548'),d:.8,seed:3,g:[1150,1700,rgb('#4b8a62'),rgb('#1c3a3a')]},g=>grass(g,1420,210,31,q12(t),44));
 bugs(9,33,t,{y0:800,y1:1350,s:1,d:.85});
 // her: two of the lights were never lightning bugs
 const bl=t<1.05?1:1-.97*Math.pow(Math.max(0,Math.sin((t-1.05)*Math.PI/.42))*(t<1.47),.5),b2=t>3.9&&t<4.2?Math.abs(Math.cos((t-3.9)*Math.PI/.3)):1,o=Math.min(bl,b2);
 const gx=300+S(t,4.3,5.2)*0;const k=up*.8+.2;
 const look=t<2.4?0:mix(0,8,S(t,2.6,2.9))*(1-S(t,4.4,4.8));
 const ga=S(t,1.45,2.9);if(up<.0005){for(const f of[-1,1]){const r=.9*o;glow(470+f*40,1228,90,COLS.gold,.5*r);glow(470+f*40,1228,15,COLS.gold,1*r,1,.9)}}
 else lora(470,1210+Math.sin(t*1.2)*4*S(t,1.5,3),.72,{a:ga,kid:1,o:o*.98,i:.72,c:COLS.gold,m:.5+.5*S(t,4.3,5),look,ly:mix(0,-5,S(t,2.6,2.9)),tilt:-.05+.06*S(t,2.7,3.4),rim:[{dx:-4,dy:5,c:[255,180,110],a:.55*up}]},t);
 sheet({c:rgb('#23503f'),seed:5,g:[1300,1800,rgb('#3f7d57'),rgb('#122c2e')],l:[{x:470,y:1240,r:430,c:COLS.gold,i:.55*o,g:1.8}],rim:[{dx:0,dy:4,c:COLS.gold,a:.5,x:470,y:1240,r:460}]},g=>grass(g,1590,250,12,q12(t),50));
 bugs(6,55,t,{y0:900,y1:1600,s:1.7,d:1.1});
 // the one she'll catch
 const u=S(t,3.2,6.6);bug(mix(960,700,u)+ns(t,2)*50,mix(820,1290,u)+ns(t,7)*50,2.1,t,1.2,COLS.gold,1,1);
 sheet({c:rgb('#0e2024'),d:1.5,seed:9,blur:9,sh:0},g=>grass(g,1850,330,77,q12(t),110,1.3));
 words('The lightning bugs always blinked the same way my eyes can.',330,t,{at:-1.2,out:6.6,size:84,w:860})}
// ---------- jar
function jarPath(x,y,s){return[x,y,s]}
function jar(x,y,s,t,{b=1,open=0,lid=1,nb=0,c=COLS.gold,bx=0,by=0,crack=0}={}){camT(X,1);X.translate(x,y);X.scale(s,s);const p=new Path2D();p.roundRect(-152,-170,304,372,[56,56,44,44]);
 const k=X.createLinearGradient(-160,0,160,0);k.addColorStop(0,'rgba(190,235,240,.34)');k.addColorStop(.16,'rgba(150,210,225,.1)');k.addColorStop(.8,'rgba(150,210,225,.07)');k.addColorStop(1,'rgba(200,240,245,.3)');X.fillStyle=k;X.fill(p);X.lineWidth=6;X.strokeStyle='rgba(205,240,240,.5)';X.stroke(p);
 X.strokeStyle='rgba(255,255,255,.5)';X.lineWidth=11;X.lineCap='round';X.beginPath();X.moveTo(-122,-100);X.quadraticCurveTo(-134,20,-122,130);X.stroke();X.lineWidth=5;X.beginPath();X.moveTo(-98,-90);X.lineTo(-100,-20);X.stroke();reset(X);
 const px=x+bx*s,py=y+by*s;glow(px,py,s*330,c,.55*b);if(!nb){
 // paper bug
 camT(X,1);X.translate(px,py);X.scale(s*1.15,s*1.15);X.rotate(ns(t*2,1)*.4);const wf=.5+.5*Math.sin(t*50);X.fillStyle='rgba(225,225,235,.35)';for(const f of[-1,1]){X.save();X.rotate(f*(.5+wf*.6));X.beginPath();X.ellipse(f*17,4,12,32,f*-.5,0,7);X.fill();X.restore()}X.fillStyle='#2a1a1c';X.beginPath();X.ellipse(0,-6,10,20,0,0,7);X.fill();X.fillStyle='#b9482f';X.beginPath();X.ellipse(0,-22,9,8,0,0,7);X.fill();X.fillStyle=css(mixc(mul(c,[90,90,90]),[255,250,215],b));X.beginPath();X.ellipse(0,15,10,13,0,0,7);X.fill();reset(X);glow(px,py+15*s,s*70,c,.95*b,1,.8)}
 if(lid){const ly=-190+open*30,lr=open*.5;sheet({c:rgb('#8c8f97'),seed:6,sh:10,l:[{x:px,y:py,r:300*s,c,i:.6*b}]},g=>at(g,x+open*330*s,y+ly*s,s,lr,g=>{rr(g,-124,-24,248,46,10)}))}}
function catchIt(t){cam(0,0,mix(1.02,1.1,S(t,0,3.6)));AMB=[92,100,128];const k=S(t,.5,.8),b=.55+.45*Math.sin(t*4.2+1);
 bg([12,26,44],[28,58,70],[20,40,46]);stars(70,8,t,{y1:800,a:.6});bugs(12,61,t,{y0:200,y1:1300,s:1.1,d:.4,br:.7});
 const gl=.62+.3*b;lora(540,760,1.72,{kid:1,o:mix(.95,1.12,k),i:.55+.35*b*k,c:COLS.gold,m:mix(.3,1.25,k),ly:9,look:0,tilt:ns(t*.7,2)*.05,l:[{x:540,y:1330,r:950,c:COLS.gold,i:.8*gl,g:1.5}],rim:[{dx:0,dy:-5,c:COLS.gold,a:.6*gl}]},t);
 const y=1400-(1-k)*0,bx=ns(t*3.2,3)*62,by=ns(t*2.7,6)*80;jar(540,y,1.25,t,{b,open:1-k,bx,by});
 for(const f of[-1,1])sheet({c:rgb('#f0b48e'),amb:1.5,seed:8+f,l:[{x:540,y,r:620,c:[255,205,120],i:.95*b,g:1.4}],rim:[{dx:f*4,dy:0,c:COLS.gold,a:.8*b,x:540,y,r:480}]},g=>{at(g,540+f*238+(1-k)*f*70,y+150,[f*1.5,1.5],0,g=>{taper(g,[[190,620],[100,230],[20,40]],150,104);for(let i=0;i<4;i++){const yy=-70+i*48;taper(g,[[20,yy+40],[-20,yy+8],[-78,yy+4+i*3]],50,36);g.beginPath();g.arc(-78,yy+4+i*3,18,0,7);g.fill()}})});
 for(const f of[-1,1])sheet({c:rgb('#b7513c'),seed:3,l:[{x:540,y,r:700,c:COLS.gold,i:.6*b}],rim:[{dx:0,dy:5,c:COLS.gold,a:.5*b}]},g=>at(g,540+f*238+(1-k)*f*70,y+150,[f*1.5,1.5],0,g=>{at(g,84,150,1,-.2,g=>rr(g,-78,-20,172,620,24))}));
 bugs(3,81,t,{y0:300,y1:1600,s:2.4,d:1.4,br:.8})}
// ---------- 2. TURN IT OFF
function school(t){const fl=[.9,1.55,2.15,2.65,3.1,3.5,3.85,4.2];let n=0,last=-9;for(const f of fl)if(t>=f){n++;last=f}const hit=Math.exp(-(t-last)*5),pw=cl(.3+n*.095),c=mixc(COLS.gold,COLS.red,S(n,0,6)),shut=S(t,4.25,4.55);
 const e=t>4.9?0:1;cam(ns(t*6,1)*n*.9,ns(t*7,3)*n*.9,mix(1.0,1.24,S(t,0,4.9)));AMB=mixc([120,150,156],[60,52,66],S(n,0,7));
 bg(mul([96,140,140],AMB,1.3),mul([150,180,160],AMB,1.3),mul([60,70,80],AMB,1.3));
 // classroom
 sheet({c:rgb('#3f6f64'),d:.5,seed:3,l:[{x:540,y:900,r:1100,c,i:pw*.7}]},g=>{g.fillRect(40,330,1000,560)});sheet({c:rgb('#b58a5c'),d:.5,seed:4,sh:8},g=>{g.lineWidth=26;g.strokeRect(40,330,1000,560)});
 camT(X,.5);X.strokeStyle='rgba(235,240,225,.28)';X.lineWidth=5;X.beginPath();for(let i=0;i<4;i++){X.moveTo(120,440+i*70);for(let x=120;x<520+i*60;x+=26)X.lineTo(x+13,440+i*70+((x/26|0)%2?-15:13))}X.stroke();reset(X);
 const laugh=t>.25,kids=[[110,900,1.12,0,.1],[345,770,1.02,3,.5],[610,740,1.06,1,.9],[850,800,1.0,2,.3],[1010,940,1.14,4,.7]];
 const col=['#31485a','#4a3a52','#2e4a4a','#553c3c','#3a3f5c'];
 kids.forEach(([x,y,s,k,p],i)=>{const j=laugh?Math.abs(Math.sin(q12(t)*9+p*8))*(10+n*2.4):0,lean=(x<540?1:-1)*S(n,0,7);
  sheet({c:rgb(col[i]),seed:i+2,d:.8,l:[{x:540,y:980,r:900,c,i:pw*.85,g:1.5,d:1}],rim:[{dx:x<540?-5:5,dy:-3,c,a:.75*pw}]},g=>person(g,x+lean*46,y-j,s,k));
  // laughing mouths are just cuts with dark behind
  const[a,b,z]=proj(x+lean*46,y-j,.8);X.fillStyle='rgba(12,6,14,.85)';X.beginPath();X.ellipse(a,b+38*s*z,26*s*z,(6+j*.9)*s*z,0,0,7);X.fill();X.strokeStyle='rgba(12,6,14,.85)';X.lineWidth=6*z;X.lineCap='round';for(const f of[-1,1]){X.beginPath();X.arc(a+f*31*s*z,b-6*s*z,13*s*z,3.5,5.9);X.stroke()}});
 // hands flipping the switch
 const hands=[[200,860,1,0],[880,830,-1,1],[300,600,1,2],[790,585,-1,3]];
 const H1=(h,i)=>{const on=back(S(n,i*1.2,i*1.2+1));if(on<=.01)return;const ph=(n+i)%2?1:-1,f=mix(-ph,ph,S(t-last,0,.12)),[x,y,sd]=h,cx=mix(x-sd*520,x,on),cy=y+f*40;sheet({c:[SKIN,rgb('#8b5a3c'),rgb('#c98e6b'),rgb('#6d4630')][i],seed:i+20,l:[{x:540,y:960,r:760,c,i:pw,g:1.45}],rim:[{dx:sd*-5,dy:0,c,a:.9*pw}]},g=>at(g,cx,cy,[sd*1.3,1.3],(.72+f*.3)*sd,g=>{hand(g,0,0,1,0,.5,.2);taper(g,[[0,40],[-6,230],[10,620],[60,1300]],74,150)}))};
 [3,2,1,0].forEach(i=>H1(hands[i],i));
 lora(540,1060+hit*6,1.12,{kid:1,o:mix(mix(.9,1.08,hit),0,shut),i:pw*(1-shut*.6)+hit*.12,c,m:-.9,brow:1.1,ly:mix(0,8,S(n,1,4)),tilt:ns(t*2,1)*.03,cry:S(t,2.7,3.2)*(1-shut*.3),rim:[{dx:0,dy:5,c:[190,220,220],a:.3}]},t);
 glow(540,1040,1100,c,pw*.26*(1-shut*.8));
 if(t>4.5){X.fillStyle=`rgba(4,2,6,${S(t,4.5,4.85)})`;X.fillRect(0,0,W,H)}
 words('The kids in school would point and laugh.',300,t,{at:.1,out:2.25,size:80,w:800});
 words('TURN IT OFF!',330,t,{at:2.5,out:4.6,size:132,hard:1,gap:.12,w:1000});words('TURN IT OFF!',478,t,{at:3.25,out:4.6,size:132,hard:1,gap:.12,w:1000,c:[255,120,96]})}
// ---------- 3. Orbit
function saucer(x,y,s,t,red=0,d=.6){const wc=mixc([255,214,140],COLS.red,red),b={d,seed:5,l:[{x,y:y+60*s,r:620*s,c:mixc([120,180,255],COLS.red,red),i:.35}]};
 sheet({...b,c:rgb('#5f7fae'),rim:[{dx:3,dy:5,c:[200,225,255],a:.8}]},g=>at(g,x,y,s,-.07,g=>g.fill(crv([[-150,-40],[-128,-130],[-60,-182],[0,-192],[60,-182],[128,-130],[150,-40]]))));
 for(let i=-2;i<3;i++){const a=x+(i*50)*s,bb=y+(-95+Math.abs(i)*9-i*3.5)*s;glow(a,bb,46*s,wc,.55,d);const[p,q,z]=proj(a,bb,d);X.fillStyle=css(wc);X.beginPath();X.ellipse(p,q,13*s*z,17*s*z,0,0,7);X.fill()}
 sheet({...b,c:rgb('#8fa3c4'),rim:[{dx:2,dy:6,c:[225,240,255],a:.85}]},g=>at(g,x,y,s,-.07,g=>g.fill(crv([[-430,20],[-300,-36],[-120,-66],[120,-66],[300,-36],[430,20],[300,62],[0,84],[-300,62]]))));
 sheet({...b,c:rgb('#4c5f86'),seed:8,sh:8},g=>at(g,x,y,s,-.07,g=>g.fill(crv([[-300,58],[0,82],[300,58],[170,120],[0,136],[-170,120]]))));
 for(let i=0;i<9;i++){const u=((i/9+t*.045)%1)*2-1,a=x+u*390*s,bb=y+(14+(1-u*u)*26-u*27)*s,fz=Math.sqrt(1-u*u);const[p,q,z]=proj(a,bb,d);X.fillStyle=css(wc,.95*fz);X.beginPath();X.ellipse(p,q,15*s*z*fz+1,11*s*z,0,0,7);X.fill();glow(a,bb,52*s,wc,.5*fz,d)}}
function earth(cx,cy,r,t,d=.35,red=0){const c=[['#16305e',1.17],['#1f4c86',1.1],['#3278b4',1.04],['#2f6fae',1]];c.forEach(([h,k],i)=>sheet({c:mixc(rgb(h),[120,34,40],red*.7),d,seed:i+2,sh:40,sy:-10,tex:.8,rim:[{dx:0,dy:7,c:mixc([150,215,255],[255,140,110],red),a:.3+.2*i}]},g=>{g.beginPath();g.arc(cx,cy,r*k,0,7);g.fill()}));
 const ro=t*.012;const P=(a,q)=>[cx+Math.sin(a+ro)*r*q,cy-Math.cos(a+ro)*r*q];
 sheet({c:mixc(rgb('#4c9a78'),[110,40,40],red*.7),d,seed:9,sh:12},g=>{g.save();g.beginPath();g.arc(cx,cy,r,0,7);g.clip();[[[-.34,.99],[-.2,1.02],[-.06,.99],[-.03,.93],[-.08,.9],[-.05,.84],[-.12,.8],[-.2,.86],[-.3,.9]],[[.1,.97],[.2,1],[.33,.97],[.4,.9],[.3,.84],[.24,.78],[.16,.83],[.1,.9]]].forEach(p=>g.fill(crv(p.map(([a,q])=>P(a*1.25,q)),true,.8)));g.restore()});
 const r2=rnd(5);for(let i=0;i<60;i++){const[x,y]=P(-.36+r2()*.34,.84+r2()*.14);glow(x,y,13,[255,205,120],.75,d,.6)}
 sheet({c:mixc(rgb('#dbe7ee'),[200,110,100],red*.8),d,seed:3,sh:16,a:.85},g=>{for(const[a,q,l]of[[-.3,.965,.12],[.02,.94,.13],[.26,.945,.1],[-.12,.87,.1],[.12,.8,.12]]){const p=[];for(let i=0;i<=8;i++)p.push(P(a+t*.006+l*(i/8),q+Math.sin(i*1.3)*.004));taper(g,p.slice(0,5),8,30);taper(g,p.slice(4),30,6)}})}
function pod(x,y,s,t,{red=0,lor={},rot=0,front=0,hands=1}={}){
 const lc=mixc([255,240,215],COLS.red,red);sheet({c:rgb('#53658e'),seed:4,rim:[{dx:3,dy:5,c:[200,225,255],a:.5}]},g=>at(g,x,y,s,rot,g=>{rr(g,-262,-566,524,62,26);rr(g,-282,-520,564,66,20);rr(g,-282,498,564,62,20);rr(g,-250,548,500,64,28);rr(g,-70,-650,140,110,18)}));
 camT(X,1);X.translate(x,y);X.rotate(rot);X.scale(s,s);const P=new Path2D();P.roundRect(-300,-456,600,956,[90,90,90,90]);X.fillStyle=css(mixc([10,18,36],[60,8,12],red),.55);X.fill(P);reset(X);
 glow(x,y-430*s,520*s,lc,.38);glow(x,y+470*s,460*s,lc,.22);
 lor&&lor();
 camT(X,1);X.translate(x,y);X.rotate(rot);X.scale(s,s);const k=X.createLinearGradient(-320,0,320,0);k.addColorStop(0,'rgba(200,235,250,.32)');k.addColorStop(.13,'rgba(170,215,240,.07)');k.addColorStop(.85,'rgba(170,215,240,.05)');k.addColorStop(1,'rgba(210,240,250,.3)');X.fillStyle=k;X.fill(P);X.lineWidth=7;X.strokeStyle='rgba(210,235,245,.6)';X.stroke(P);X.lineCap='round';X.strokeStyle='rgba(255,255,255,.5)';X.lineWidth=17;X.beginPath();X.moveTo(-264,-330);X.lineTo(-264,300);X.stroke();X.lineWidth=7;X.beginPath();X.moveTo(-230,-330);X.lineTo(-230,-170);X.stroke();reset(X);
 for(const yy of[-470,505])for(let i=-3;i<4;i++){const a=x+(i*66*Math.cos(rot)-yy*Math.sin(rot))*s,b=y+(yy*Math.cos(rot)+i*66*Math.sin(rot))*s;glow(a,b,44*s,lc,.85,1,.6)}}
function floating(x,y,s,t,p){ // whole body adrift
 const tw=q12(t),r=.08+ns(t*.5,2)*.06,o={l:p.l,rim:p.rim},a=ns(tw*.7,1)*22;
 
 const B=(c,seed,f)=>sheet({...o,c,seed},g=>at(g,x,y,s,r*.25,f));
 B(rgb('#2f3a5e'),7,g=>{taper(g,[[62,690],[120,850-a*.3],[70,1040-a],[150,1150-a]],124,54)});B(rgb('#f0e6d8'),3,g=>{taper(g,[[150,1150-a],[206,1172-a]],60,46)});
 B(rgb('#3a4670'),8,g=>{taper(g,[[-62,690],[-96,880+a*.3],[-150,1060+a],[-120,1190+a]],130,56)});B(rgb('#f0e6d8'),3,g=>{taper(g,[[-120,1190+a],[-172,1216+a]],60,46)});
 lora(x,y,s,{...p,tilt:r,slim:1,drift:1},t);
 for(const f of[-1,1]){const b=ns(tw*.8,f*3)*26;B(SKIN,9,g=>hand(g,f*322,352+b*f,.6,f*.45,1,.15));B(NAVY,6+f,g=>taper(g,[[f*158,336],[f*262,500+b*.4],[f*310,410+b*f]],104,60))}}
function orbit(t){const z=.86*S(t,.2,5.6)+.14*cl(t/8.5),far=mix(1.62,.64,z);cam(mix(0,70,z),mix(-60,120,z),far,mix(.05,-.05,S(t,0,8.5)));AMB=[120,128,160];
 bg([5,6,16],[9,13,32],[12,22,50]);stars(420,14,t,{d:.15,sz:.9});
 earth(420,3000,1750,t,.55);glow(420,1300,1200,[80,160,255],.25,.5);
 saucer(1000,330,1.28,t,0,.8);
 const bob=ns(t*.6,1)*14,py=870+bob;
 pod(540,py,1,t,{rot:ns(t*.4,5)*.035,lor:()=>floating(540,py-205,.58,t,{o:mix(.2,1,S(t,.5,1.1)),i:.35+.45*S(t,.5,1.3),c:mixc(COLS.gold,COLS.amber,.3+.3*Math.sin(t*.9)),m:-.25,brow:.7,look:mix(0,12,S(t,2.6,2.9))*(1-S(t,4,4.3)),ly:mix(2,-6,S(t,2.6,2.9))*(1-S(t,4,4.3)),l:[{x:540,y:py-470,r:900,c:[255,236,205],i:.75,g:1.35}],rim:[{dx:0,dy:6,c:[210,230,255],a:.6}]})});
 // the arm that holds her to the ship
 if(t<.35){X.fillStyle=`rgba(4,2,6,${1-S(t,0,.35)})`;X.fillRect(0,0,W,H)}
 words('I’m just a Novus girl.',1650,t,{at:.9,out:3.7,size:92});words('Every round, America votes to save a player.',1500,t,{at:4.1,out:8.3,size:84,w:820})}
// ---------- 4. Two thousand stars
function deck(t){cam(0,mix(30,-40,S(t,0,6)),mix(1,1.13,S(t,0,6)));AMB=[86,92,124];const on=mix(.22,1,S(t,2.7,5));const pk=S(t,3,5);
 bg([6,8,22],[14,20,50],[24,40,84]);stars(190,3,t,{d:.2,sz:1.15});if(t>2.6)stars(2600,31,t,{d:.2,on:S(t,2.7,5.2)*1.02,sz:1.15,c:[255,226,214]});
 if(t>2.6)for(let i=0;i<5;i++)glow(-60+i*300,1150-i*190+ns(i,2)*60,420,i%2?[255,120,150]:[110,150,255],.16*pk,.2);
 earth(540,3300,1700,t,.2);
 // window frame: a round ship window with ribs
 sheet({c:rgb('#3b4668'),d:.7,seed:6,l:[{x:540,y:1500,r:800,c:COLS.pink,i:.35*pk}],rim:[{dx:0,dy:-5,c:[150,190,255],a:.5}]},g=>{g.beginPath();g.rect(-400,-400,W+800,H+800);g.closePath();g.moveTo(1030,880);g.ellipse(540,880,490,790,0,0,TAU,true);g.closePath();g.fill('evenodd');});
 sheet({c:rgb('#2c3552'),d:.7,seed:8,sh:14},g=>{g.lineWidth=30;g.beginPath();g.ellipse(540,880,486,786,0,0,7);g.stroke();g.lineWidth=17;g.beginPath();g.moveTo(540,60);g.lineTo(540,1680);g.stroke()});
 // the two of them, from behind
 const tw=q12(t),lean=S(t,4.4,5.8);const L=[{x:540,y:900,r:1000,c:mixc([205,195,225],COLS.pink,pk),i:.62+.25*pk,g:1.3}],rim=[{dx:0,dy:6,c:mixc([170,200,255],[255,170,190],pk),a:.85}];
 const jx=760-lean*26,lx=350+lean*34,b=Math.sin(t*1.5)*3;
 sheet({c:rgb('#4d6b57'),seed:5,l:L,rim},g=>g.fill(crv([[jx-62,1270],[jx-190,1330+b],[jx-268,1440],[jx-300,2100],[jx+300,2100],[jx+268,1440],[jx+190,1330+b],[jx+62,1270]])));
 sheet({c:JSK,seed:2,l:L,rim},g=>at(g,jx,1130,1.06,-.1*pk-.05*lean,g=>{g.fill(crv([[-60,40],[-56,170],[56,170],[60,40]]));g.beginPath();g.ellipse(-112,10,20,34,0,0,7);g.ellipse(112,10,20,34,0,0,7);g.fill()}));
 sheet({c:JHAIR,seed:4,l:L,rim},g=>at(g,jx,1130,1.06,-.1*pk-.05*lean,g=>g.fill(crv([[0,-168],[80,-146],[118,-60],[108,40],[74,112],[0,126],[-74,112],[-108,40],[-118,-60],[-80,-146]]))));
 sheet({c:NAVY,seed:7,l:L,rim},g=>g.fill(crv([[lx-52,1350],[lx-150,1392+b],[lx-208,1480],[lx-236,2100],[lx+236,2100],[lx+208,1480],[lx+150,1392+b],[lx+52,1350]])));
 // her arm pointing
 const pt=S(t,2.5,2.9)*(1-S(t,4.3,4.8));if(pt>.02){sheet({c:SKIN,seed:3,l:L,rim},g=>at(g,mix(lx-190,110,pt),mix(1700,1010,pt),.66,-.25,g=>{hand(g,0,0,1,0,.3,.9);taper(g,[[-12,-90],[-16,-150],[-20,-205]],26,17)}));sheet({c:NAVY,seed:9,l:L,rim},g=>taper(g,[[lx-170,1480],[mix(lx-230,120,pt),mix(1800,1330,pt)],[mix(lx-190,112,pt),mix(1740,1050,pt)]],120,64))}
 sheet({c:HAIR,seed:3,l:L,rim},g=>at(g,lx,1215,1,.06*pk+.07*lean,g=>{g.fill(crv([[0,-176],[84,-150],[122,-56],[130,80],[136,230],[-136,230],[-130,80],[-122,-56],[-84,-150]]));for(let i=0;i<11;i++){const a=(i-5)*24.5,w=ns(tw*1.2,i*1.3)*12;taper(g,[[a,60],[a*1.12+w*.2,260],[a*1.16+w*.6,390],[a*1.06+w,500+((i*5)%4)*17]],50,7)}}));
 camT(X,1);X.translate(lx,1215);X.rotate(.06*pk+.07*lean);X.strokeStyle='rgba(70,40,20,.33)';X.lineWidth=3.5;for(let i=-4;i<5;i++){X.beginPath();X.moveTo(i*5,-166);X.bezierCurveTo(i*26,-80,i*26,140,i*28+ns(tw,i)*6,430);X.stroke()}reset(X);
 glow(lx+30,1150,620,COLS.pink,.34*pk);
 words('“How many stars do you see out there?”',285,t,{at:.15,out:2.6,size:78,w:760});words('“Two thousand.”',330,t,{at:3.0,out:5.9,size:100,w:960})}
function close(t,o2={}){const up=S(t,2.1,3),cl0=S(t,.3,.7)*(1-S(t,2.1,2.9)),o=1-cl0*.98,near=S(t,3,5.5)*26;cam(0,0,mix(1.0,1.1,S(t,0,5.6)));AMB=[92,84,110];const c=COLS.pink,i=.35+.6*up,br=.9+.1*Math.sin(t*2.3);
 bg([8,10,30],[24,28,66],[104,40,62]);stars(700,31,t,{d:.2,sz:1.1,c:[255,222,224]});glow(540,880,1100,c,.3*br*(.4+.6*up),.3);
 const ty=mix(.1,-.07,up)+.1*cl0*1.3,lx=236+near,jx=850-near*.6,ly=mix(960,930,up);
 const LL=[{x:330,y:900,r:1150,c,i:(.25+.75*up)*br,g:1.5}];
 profile(jx,830,1.0,'jonah',{f:-1,tilt:.02+.03*up,l:LL,rim:[{dx:5,dy:1,c:[255,150,180],a:(.3+.7*up)*br},{dx:-4,dy:4,c:[120,150,255],a:.35}]},t);
 profile(lx,ly,.94,'lora',{o,i:i*br,c,tilt:ty,m:up,l:[{x:330,y:900,r:640,c,i:.5*up,g:1.35},{x:900,y:300,r:1400,c:[130,140,255],i:.25}],rim:[{dx:4,dy:4,c:[130,160,255],a:.45}]},t);
 // his hand under her chin
 const h=S(t,1.2,2.0),a=lx+120,b=ly+238;sheet({c:JSK,seed:13,l:LL,rim:[{dx:2,dy:6,c:[255,150,180],a:.9*up}]},g=>{const X0=mix(900,a+50,h),Y0=mix(1700,b+62,h);at(g,X0,Y0,[-1.02,1.02],-.95+.1*up,g=>{taper(g,[[0,40],[30,-30],[14,-96]],78,46);taper(g,[[8,-80],[-6,-118],[-16,-150]],40,30);g.beginPath();g.arc(-16,-150,15,0,7);g.fill();for(let k=0;k<3;k++){taper(g,[[34+k*4,20-k*4+k*34],[-22,2+k*36],[-64+k*12,22+k*34]],44,34);g.beginPath();g.arc(-64+k*12,22+k*34,17,0,7);g.fill()}taper(g,[[20,30],[60,170],[150,520]],96,130)})});
 sheet({c:rgb('#4d6b57'),seed:5,l:LL,rim:[{dx:2,dy:6,c:[255,150,180],a:.9*up}]},g=>{const X0=mix(900,a+50,h),Y0=mix(1700,b+62,h);at(g,X0,Y0,[-1.02,1.02],-.95+.1*up,g=>taper(g,[[72,215],[120,390],[330,900]],150,190))});
 glow(330+near,900,900,c,.2*up*br);
 if(!o2.mute){const n=rnd(3);for(let k=0;k<14;k++){const x=n()*W,y=n()*H,v=n();glow(x+ns(t*.3,k)*40,y-t*20*v,9+v*12,[255,200,190],.5*up,1.3,.6)}
 words('“Your eyes\nare very pretty.”',330,t,{at:2.6,out:5.4,size:84,w:900})}}
// ---------- 5. Some monster on TV
const SNAP={};function snap(k,f){if(SNAP[k])return SNAP[k];const keep=X,c=mk();X=c;f();X=keep;return SNAP[k]=c.canvas}
function wall(t){const pic=snap('kiss',()=>close(5.4,{mute:1})),eyeP=t>2.2?null:null;
 const z=Math.pow(S(t,0,4.6),.8);cam(0,mix(0,160,z),mix(2.9,.86,z));AMB=mixc([86,70,104],[70,40,48],S(t,2.5,5));const red=S(t,2.6,4.8);bg([10,8,20],[20,14,32],[10,6,14]);
 sheet({c:rgb('#3a2c40'),d:1,seed:2,sh:0,l:[{x:540,y:700,r:1100,c:mixc(COLS.pink,COLS.red,red),i:.5}]},g=>g.fillRect(-900,-900,3000,3800));
 const tv=[[540,800,400,1,0]],r=rnd(17);for(let i=0;i<26;i++){const col=i%6,row=i/6|0;const x=-300+col*340+(row%2)*120+r()*30,y=-230+row*560+r()*60;if(Math.abs(x-540)<350&&Math.abs(y-800)<430)continue;tv.push([x,y,130+r()*36,i%3,r()])}
 const fl=i=>.82+.18*Math.sin(t*7+i*2.1)*Math.sin(t*3.1+i);
 for(const[k,[x,y,w,ty,p]]of tv.entries()){const h=w*(k?1.16:1.28),on=k?S(t,.7+p*1.5,.85+p*1.5):1;
  sheet({c:rgb(['#7a4f3a','#39414f','#6b6470'][ty]),seed:k+2,sh:34,rim:[{dx:0,dy:4,c:[255,200,190],a:.35}]},g=>{const e=w*.13;g.fill(crv([[x-w-e,y-h-e],[x+w+e,y-h-e],[x+w+e,y+h+e*2.4],[x-w-e,y+h+e*2.4]],true,.14));if(ty!=1||!k){taper(g,[[x-10,y-h-e],[x-w*.5,y-h-w*.75]],9,6);taper(g,[[x+10,y-h-e],[x+w*.5,y-h-w*.7]],9,6)}});
  camT(X,1);const P=crv([[x-w,y-h],[x+w,y-h],[x+w,y+h],[x-w,y+h]],true,.2);X.save();X.clip(P);X.fillStyle='#07060c';X.fillRect(x-w*1.1,y-h*1.1,w*2.2,h*2.2);if(on>.01){X.globalAlpha=on*fl(k);
   const mode=S(t,2.1+p*1.1,2.35+p*1.1);X.drawImage(pic,0,210,1080,1400,x-w*1.06,y-h*1.06,w*2.12,h*2.12);
   if(mode>0){X.globalAlpha=mode*on;X.fillStyle=css([20,4,10]);X.fillRect(x-w*1.1,y-h*1.1,w*2.2,h*2.2)}}X.globalAlpha=1;X.restore();
  const mode=S(t,2.1+p*1.1,2.35+p*1.1)*on;if(mode>.5){const bl=Math.abs(Math.cos(cl((t-3.9)/.34,0,1)*Math.PI)),c=mixc(COLS.pink,COLS.red,S(t,2.4,3.8));for(const f of[-1,1])eye(x+f*w*.47,y+(k?0:95),w/(k?118:112),mix(.1,1.1,bl)*(S(t,2.15+p*1.1,2.5+p*1.1)),c,.85*fl(k),{flip:f,rot:-.1,look:Math.sin(t*1.1+k)*4,dark:1})}
  camT(X,1);X.save();X.clip(P);X.fillStyle='rgba(0,0,0,.2)';for(let yy=y-h;yy<y+h;yy+=w*.05)X.fillRect(x-w*1.1,yy,w*2.2,w*.018);X.restore();reset(X);glow(x,y,w*2.4,mixc(COLS.pink,COLS.red,S(t,2.4,3.8)),.2*on)}
 // everybody watching
 const up=S(t,1.5,4.2),L=[{x:540,y:700,r:1500,c:mixc(COLS.pink,COLS.red,red),i:.5}];for(let j=0;j<3;j++){const y=mix(2500,1510+j*190,up);sheet({c:rgb(['#33283c','#261d2e','#150f1b'][j]),d:1.15+j*.12,seed:j+3,l:j<2?L:[],rim:[{dx:0,dy:6,c:mixc([255,140,170],COLS.red,red),a:.8-.2*j}]},g=>{for(let i=-3;i<8;i++)person(g,i*215+(j%2)*105-60,y+((i*i*37+j*50)%60)+Math.sin(q12(t)*3+i*2+j)*5*red,.86,(i+9+j*2)*3+j)})}
 {const k=X.createLinearGradient(0,120,0,760);k.addColorStop(0,'rgba(6,2,6,0)');k.addColorStop(.25,'rgba(6,2,6,.72)');k.addColorStop(.65,'rgba(6,2,6,.66)');k.addColorStop(1,'rgba(6,2,6,0)');X.globalAlpha=S(t,1.5,2.1);X.fillStyle=k;X.fillRect(0,120,W,640);X.globalAlpha=1}
 words('My biggest nightmare has always been that I’d be some monster on TV.',300,t,{at:1.9,out:6.3,size:84,w:900,gap:.15})}
// ---------- 6. The vote
function vote(t){const cuts=[0,1.15,2.2,3.1,3.85,4.5];let i=cuts.length-1;while(i&&t<cuts[i])i--;const u=t-cuts[i],P=.5+.5*Math.sin(t*5.2),sh=1+i*.9;AMB=[92,60,70];
 const red=COLS.red,V=[()=>{cam(0,-20,1.02+u*.06,.03);pod2(t,.9,0)},()=>{phones(t,u)},()=>{cam(0,120,1.75+u*.1,-.03);pod2(t,0,1)},()=>{lens(t,u)},()=>{phones(t,u+1.2,1)},()=>{cam(0,210,2.5+u*.5,.02);pod2(t,0,1)}];V[i]();
 glow(540,960,1500,red,.1+.1*P,1);
 const e=t-cuts[i];if(i&&e<.1){X.fillStyle=`rgba(5,1,3,${.55*(1-e/.1)})`;X.fillRect(0,0,W,H)}
 if(t>5){X.fillStyle=`rgba(3,1,4,${S(t,5.05,5.3)})`;X.fillRect(0,0,W,H)}
 {const k=X.createLinearGradient(0,1240,0,H);k.addColorStop(0,'rgba(10,1,5,0)');k.addColorStop(.3,'rgba(10,1,5,.8)');k.addColorStop(1,'rgba(10,1,5,.9)');X.globalAlpha=S(t,.3,.8)*(1-S(t,4.1,4.4));X.fillStyle=k;X.fillRect(0,1240,W,H-1240);X.globalAlpha=1}
 words('How did America\nvote?',1480,t,{at:.5,out:4.4,size:108,gap:.2,w:940})}
function pod2(t,o,cry){bg([30,4,10],[70,10,16],[20,4,10]);stars(160,14,t,{d:.15,c:[255,190,170]});const j=ns(t*9,1)*5,c=COLS.red;
 pod(540+j,960,1.25,t,{red:1,lor:()=>lora(540+j*1.6,900,.98,{o:o*(.8+.2*Math.sin(t*9)),i:.75,c:mixc(COLS.amber,COLS.red,.5+.5*Math.sin(t*2)),m:-1.1,brow:1.5,drift:.8,tilt:ns(t*1.4,2)*.08,cry:cry*.9,l:[{x:540,y:420,r:1100,c,i:.8,g:1.4}],rim:[{dx:0,dy:6,c:[255,120,90],a:.7}]},t)});
 for(const f of[-1,1])sheet({c:mul(SKIN,[255,190,180]),seed:f+9,l:[{x:540,y:900,r:700,c,i:.7,g:1.4}],rim:[{dx:0,dy:5,c:[255,130,100],a:.7}]},g=>at(g,540+f*255+j,1385+ns(q12(t)*2,f)*8,[f*1.05,1.05],f*0-.12,g=>hand(g,0,0,1,0,1.25,0)))}
function phones(t,u,alt){cam(0,0,1+u*.05);bg([20,4,12],[64,12,20],[16,4,10]);glow(540,500,1100,COLS.red,.35);earth(540,-1250,1300,t,.3,1);const r=rnd(alt?8:5);
 for(let j=0;j<3;j++){const d=.8+j*.25,it=[];for(let i=0;i<5;i++)it.push([60+i*240+(r()-.5)*90+(j%2)*90,mix(2300,[1020,1290,1620][j]+(r()-.5)*130,back((u+.45-r()*.25)/.5)),(r()-.5)*.35,r()]);
  sheet({c:[rgb('#6d4630'),rgb('#a06a4c'),rgb('#3c2430')][j],d,seed:j+4,l:[{x:540,y:600,r:1400,c:COLS.red,i:.4}],rim:[{dx:0,dy:5,c:[255,110,80],a:.75}]},g=>it.forEach(([x,y,a],i)=>at(g,x,y+Math.sin(q12(t)*8+i*2+j)*12,1.05,a,g=>{hand(g,0,0,1,0,.25,.55);taper(g,[[0,40],[10,300],[20,900]],84,130)})));
  sheet({c:rgb('#15121c'),d,seed:2,sh:14},g=>it.forEach(([x,y,a],i)=>at(g,x,y+Math.sin(q12(t)*8+i*2+j)*12,1.05,a,g=>g.fill(crv([[-66,-250],[66,-250],[66,-30],[-66,-30]],true,.16)))));
  it.forEach(([x,y,a,v],i)=>{camT(X,d);X.translate(x,y+Math.sin(q12(t)*8+i*2+j)*12);X.rotate(a);X.scale(1.05,1.05);const yes=v>.45;X.fillStyle=yes?'#ffc98a':'#e9503f';X.fillRect(-54,-236,108,190);X.save();X.beginPath();X.rect(-54,-236,108,190);X.clip();X.fillStyle='#1a0c16';X.fillRect(-16,-130,32,40);X.beginPath();X.ellipse(0,-148,27,35,0,0,7);X.fill();X.beginPath();X.ellipse(0,-58,50,46,0,0,7);X.fill();if(yes){rr(X,-35,-172,70,104,26);X.fillStyle='#ffe9b0';for(const f of[-1,1]){X.beginPath();X.arc(f*11,-147,5.5,0,7);X.fill()}}X.restore();reset(X);glow(x,y-140,210,yes?COLS.gold:COLS.red,.35,d)})}}
function lens(t,u){cam(0,0,1+u*.22,u*.1);bg([10,4,8],[30,8,14],[8,3,8]);const c=['#2a2430','#3d3444','#1c1822','#4a2a34','#120d16'];[620,530,440,350,270].forEach((r,i)=>sheet({c:rgb(c[i]),seed:i+2,rim:[{dx:0,dy:6,c:[255,120,100],a:.7}]},g=>{g.beginPath();g.arc(540,960,r,0,7);g.fill()}));
 for(let k=0;k<8;k++){const a=k*TAU/8+u*.5;sheet({c:rgb(k%2?'#33202a':'#281820'),seed:k+5,sh:12,rim:[{dx:2,dy:4,c:[255,110,90],a:.5}]},g=>{g.save();g.beginPath();g.arc(540,960,268,0,7);g.clip();g.translate(540,960);g.rotate(a);const q=mix(60,128,S(u,0,.5));g.fill(poly([[q,-60],[400,-260],[400,160],[q,90]]));g.restore()})}
 for(const f of[-1,1])eye(540+f*46,965,.78,.9,COLS.red,.9,{flip:f,rot:-.1});glow(900,420,160,COLS.red,.8*(Math.sin(t*6)>0?1:.25),1,.7);
 X.lineCap='round';X.strokeStyle='rgba(255,255,255,.22)';X.lineWidth=20;X.beginPath();X.arc(540,960,400,3.5,4.3);X.stroke()}
// ---------- 7. Breathe
function breathe(t){cam(0,0,mix(1.34,1.42,S(t,0,6)));AMB=[22,18,30];bg([3,2,6],[5,3,9],[3,2,6]);const b=.5-.5*Math.cos(t*TAU/3.1),c=mixc(COLS.red,COLS.amber,S(t,.5,3));
 lora(540,860,1.3,{o:0,i:.2+.24*b*S(t,.3,1.4),c,m:-.2,drift:.5*(1-S(t,3,6)),tilt:0,l:[]},t);
 words('To hide, no need',1440,t,{at:.7,out:3.5,size:86,gap:.17});words('If you just breathe',1550,t,{at:1.9,out:3.5,size:86,gap:.17});words('They want her to hide.',1490,t,{at:3.9,out:5.75,size:96,gap:.14});
 if(t<.4){X.fillStyle=`rgba(3,1,4,${1-S(t,0,.4)})`;X.fillRect(0,0,W,H)}}
// ---------- 8. She's done hiding
function open(t){const o=S(t,.05,.3),k=o*(1-.25*S(t,.5,1.4));cam(0,0,mix(1.42,1.2,S(t,0,1.9)));AMB=mixc([22,18,30],[120,96,120],o);const c=mixc(COLS.gold,COLS.pink,S(t,.3,1.6));
 bg(mixc([3,2,6],[36,70,100],o),mixc([5,3,9],[200,96,92],o),mixc([3,2,6],[250,170,90],o));for(let i=0;i<14;i++){const a=i*TAU/14+t*.06,[x,y]=proj(540,890,.5);reset(X);X.globalCompositeOperation='lighter';X.globalAlpha=.11*o;X.fillStyle=css(c);X.beginPath();X.moveTo(x,y);X.lineTo(x+Math.cos(a)*2200,y+Math.sin(a)*2200);X.lineTo(x+Math.cos(a+.2)*2200,y+Math.sin(a+.2)*2200);X.fill();reset(X)}
 glow(540,880,1400,c,.6*k);lora(540,860,1.3,{o:1.15*o,i:.25+.75*o,c,m:mix(-.2,.55,S(t,.7,1.5)),brow:-.5*o,drift:S(t,0,.5)*.9,l:[],rim:[{dx:0,dy:6,c:[255,225,180],a:.7*o}]},t);
 glow(540,880,1500,c,.5*Math.exp(-Math.max(0,t-.2)*2.2)*o)}
const CROWD=(()=>{const r=rnd(23),L=[];for(let j=0;j<7;j++){const s=.34+j*.085,y=620+j*j*13+j*70,n=Math.ceil(1500/(s*300));for(let i=0;i<n;i++)L.push({j,s,x:-180+(i+.5+(j%2)*.5)*1440/n+(r()-.5)*30,y:y+(r()-.5)*36,k:(r()*50)|0,w:r(),c:['gold','pink','teal','amber','green','blue','gold','pink'][(r()*8)|0],e:r()})}return L})();
function crowd(t){const rise=0;cam(0,mix(40,-330,S(t,4.2,9)),mix(1.16,1,S(t,0,5)));AMB=mixc([44,44,64],[96,98,128],S(t,1,6));
 bg([8,12,30],[24,48,78],[60,60,80]);stars(260,14,t,{d:.2,y1:900});if(t>4)stars(900,31,t,{d:.2,on:S(t,4.2,7.4),y1:1300});glow(540,760,1300,COLS.amber,.3*S(t,2,6),.4);
 const on=p=>{const a=p.first?1.15:p.w<.9?2+p.w*3.1+(Math.abs(p.x-540)/540+Math.abs(p.j-4)*.15)*.3:99;return S(t,a,a+.28)};
 CROWD.forEach(p=>{p.first=p.fi});
 for(let j=0;j<7;j++){const R=CROWD.filter(p=>p.j==j),lit=S(t,2,5.2);sheet({c:mixc(rgb('#1d2136'),rgb('#39324e'),j/7),d:.6+j*.06,seed:j+2,sh:18,l:[{x:540,y:1500,r:1300,c:COLS.pink,i:.4+.2*lit}],rim:[{dx:0,dy:4,c:mixc([120,150,210],[255,190,130],lit),a:.55}]},g=>R.forEach(p=>person(g,p.x,p.y-Math.sin(q12(t)*1.4+p.w*9)*4,p.s,p.k)));
  R.forEach(p=>{const o=on(p);if(o>.01)for(const f of[-1,1])eye(p.x+f*33*p.s,p.y-4*p.s-Math.sin(q12(t)*1.4+p.w*9)*4,p.s*.62,o,COLS[p.c],.95*o,{d:.6+j*.06,flip:f,lash:0})})}
 // the lights go up
 if(t>4.2){const r=rnd(71);for(let i=0;i<110;i++){const v=.5+r(),p=r()*9,u=Math.max(0,t-4.25-r()*3),sp=S(u,0,1.6),x=mix(850,r()*1300-110,sp),y=1110-u*40;if(u<=0)continue;const k=['gold','gold','pink','teal','amber','green'][(r()*6)|0];bug(x+ns(t*.5,p)*70,y-u*u*46*v-u*80*v,.7+r()*1.1,t,p*3,COLS[k],.9,S(u,0,.5))}}
 // her, facing them
 const tw=q12(t),L=[{x:540,y:900,r:1100,c:COLS.amber,i:.3+.35*S(t,2,5)}],rim=[{dx:0,dy:7,c:mixc(COLS.pink,[255,214,150],S(t,2,4)),a:.95}],y0=1500,b=Math.sin(t*1.5)*4;
 const a=back(S(t,2.3,3.7)),hx=mix(700,850,a),hy=mix(2250,1330,a)+ns(t*.8,3)*6;
 if(a>.01){jar(hx,hy-78,.92,t,{b:.75+.25*Math.sin(t*4),lid:t<4.25?1:0,nb:t>4.4,bx:ns(t*3,1)*50,by:ns(t*2.6,5)*70});if(t>=4.25){const u=t-4.25;sheet({c:rgb('#8c8f97'),seed:6,sh:10},g=>at(g,hx+u*260,hy-250-u*560+u*u*820,.92,u*5,g=>rr(g,-124,-24,248,46,10)));glow(hx,hy-180,700,COLS.gold,.75*Math.exp(-u*1.1))}
  sheet({c:SKIN,seed:5,l:L,rim},g=>{for(let i=0;i<4;i++)taper(g,[[hx+112,hy-96+i*40],[hx+60,hy-112+i*41],[hx+14,hy-104+i*41]],40,30);taper(g,[[hx+104,hy-60],[hx+122,hy+20],[hx+96,hy+120]],66,58)});
  sheet({c:NAVY,seed:8,l:L,rim},g=>taper(g,[[690,1720],[mix(800,900,a),mix(2100,1690,a)],[hx+96,hy+112]],150,84))}
 sheet({c:NAVY,seed:7,l:L,rim},g=>g.fill(crv([[480,1600],[360,1650+b],[290,1750],[262,2700],[818,2700],[790,1750],[720,1650+b],[600,1600]])));
 sheet({c:HAIR,seed:3,l:L,rim},g=>{at(g,540,y0-30,1.12,0,g=>{g.fill(crv([[0,-176],[84,-150],[122,-56],[130,80],[136,230],[-136,230],[-130,80],[-122,-56],[-84,-150]]));for(let i=0;i<11;i++){const a=(i-5)*24.5,w=ns(tw*1.2,i*1.3)*20;taper(g,[[a,60],[a*1.12+w*.2,260],[a*1.16+w*.6,390],[a*1.06+w,500+((i*5)%4)*17]],50,7)}})});
 camT(X,1);X.translate(540,y0-30);X.scale(1.12,1.12);X.strokeStyle='rgba(70,40,20,.33)';X.lineWidth=3.5;for(let i=-5;i<6;i++){X.beginPath();X.moveTo(i*4,-174);X.bezierCurveTo(i*26,-80,i*24,140,i*27+ns(tw,i)*8,450);X.stroke()}reset(X);
 glow(540,1420,760,COLS.pink,.28);
 words('She’s done hiding.',300,t,{at:.35,out:4.3,size:112,gap:.15,w:980});words('Your light\nis never too bright.',330,t,{at:5.1,out:8.9,size:92,gap:.15,w:860})}
CROWD.reduce((a,p)=>Math.hypot(p.x-330,p.y-960)<Math.hypot(a.x-330,a.y-960)?p:a).fi=1;
// ---------- 9. The book
function end(t){cam(0,0,1+t*.008);bg([6,9,24],[16,30,54],[40,36,54]);AMB=[255,255,255];stars(1000,31,t,{d:.2,y1:1900});glow(540,900,1000,COLS.pink,.22);glow(540,1500,900,COLS.amber,.16);
 const u=S(t,.2,1.3),cv=document.getElementById('cv'),w=700,h=w*cv.height/cv.width,x=540-w/2,y=250;bugs(26,91,t,{y0:100,y1:1800,s:.9,d:.7,c:i=>COLS[['gold','pink','teal','amber'][i%4]]});
 X.globalAlpha=u;X.shadowColor='rgba(0,0,0,.8)';X.shadowBlur=70;X.shadowOffsetY=34;const[a,b,s]=proj(x,y+(1-u)*40,1);X.drawImage(cv,a,b,w*s,h*s);reset(X);
 const e=S(t,.9,1.6);for(const[ex,ey]of[[.311,.4225],[.446,.4165]])glow(x+w*ex,y+(1-u)*40+h*ey,120*(.9+.1*Math.sin(t*2)),COLS.pink,.75*e);
 bugs(3,97,t,{y0:1650,y1:1800,s:1.6,d:1.1});
 words('Out March 9, 2027',1520,t,{at:1.5,size:104,gap:.14,w:1000});words('Kindle Unlimited and paperback',1606,t,{at:2.3,size:54,gap:.08,w:1000,c:[255,206,140]})}
const SC=[[0,field],[6.9,catchIt],[10.3,school],[15.3,orbit],[23.8,deck],[29.8,close],[35.2,wall],[41.5,vote],[46.8,breathe],[52.6,open],[54.5,crowd],[63.4,end]];const LEN=68.5;
function frame(t){T=t;let i=SC.length-1;while(i&&t<SC[i][0])i--;const u=t-SC[i][0];SC[i][1](u);
 const fade=(a,c='4,2,6')=>{if(a>0){reset(X);X.fillStyle=`rgba(${c},${a})`;X.fillRect(0,0,W,H)}};
 // soft dissolves between the quiet scenes
 const nx=SC[i+1];if(nx&&[1,4,5,11].includes(i+1)&&t>nx[0]-.5){const k=S(t,nx[0]-.5,nx[0]);const c=mk(),o=X;X=c;nx[1](0);X=o;reset(X);X.globalAlpha=k;X.drawImage(c.canvas,0,0);X.globalAlpha=1}
 fade(S(t,LEN-.6,LEN));finish(Math.round(t*24))}
