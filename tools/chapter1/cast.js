const SKIN=rgb('#e9bda4'),HAIR=rgb('#e6cd92'),NAVY=rgb('#38456f'),JSK=rgb('#d39b77'),JHAIR=rgb('#4a3022');
// Lora, facing us. kid or grown. p: o lids, i light, c color, look, tilt, mouth(-1 sad..1 smile), drift 0..1 (hair floating)
function lora(x,y,s,p,t){const q={o:1,i:.6,c:COLS.gold,look:0,ly:0,tilt:0,m:0,kid:0,drift:0,body:1,brow:0,...p},tw=Math.floor(t*12)/12;
 const R=(g,f)=>at(g,x,y,s,q.tilt,f),loc=(a,b)=>{const c=Math.cos(q.tilt)*s,n=Math.sin(q.tilt)*s;return[x+a*c-b*n,y+a*n+b*c]};
 const ey=loc(0,20),li=[{x:ey[0],y:ey[1],r:s*(400+200*q.i),c:mixc(q.c,[255,240,225],.3),i:q.i*.62*S(q.o,-.1,.7),g:1.2},...(q.l||[])],rim=q.rim||[];
 const base={d:q.d??1,l:li,rim,sh:20*s+6,blur:q.blur,a:q.a};
 const sw=(k,a=1)=>ns(tw*1.1,k)*a*(10+70*q.drift);
 // hair behind
 sheet({...base,c:mul(HAIR,q.kid?[215,200,185]:[190,178,170]),seed:3},g=>R(g,g=>{if(q.kid){g.fill(crv([[-146,-90],[-96,-212],[0,-238],[96,-212],[146,-90],[152,60],[120,130],[-120,130],[-152,60]]));
   for(const f of[-1,1]){const w=sw(f*2,.6);for(let i=0;i<6;i++){const yy=118+i*42,xx=f*(138+i*6)+w*i/6;at(g,xx,yy,1,f*(i%2?.5:-.35),g=>{g.beginPath();g.ellipse(0,0,29-i*2.4,31-i,0,0,7);g.fill()})}taper(g,[[f*172+w,352],[f*182+w*1.2,392],[f*172+w*1.4,430]],22,7);taper(g,[[f*170+w,352],[f*166+w*1.2,388],[f*154+w*1.2,420]],16,6)}}
  else{g.fill(crv([[-150,-100],[-96,-222],[10,-250],[116,-205],[158,-80],[172,110],[150,250],[-150,250],[-172,110]]));
   for(let i=0;i<13;i++){const a=(i-6)*27,w=sw(i*1.7),u=q.drift,lift=u*(120+50*Math.sin(i*2.1));taper(g,[[a*.95,90],[a*1.12+a*u*.35+w*.4,230-lift*.3],[a*1.18+a*u*.9+w,390-lift],[a*1.1+a*u*1.2+w*1.7,540-lift*2.1+(i%3)*34]],58,7)}}}));
 if(q.kid)sheet({...base,c:rgb('#c9473a'),seed:12,sh:6},g=>R(g,g=>{for(const f of[-1,1]){const w=sw(f*2,.6);at(g,f*171+w,352,1,f*-.3,g=>rr(g,-17,-9,34,18,7))}}));
 if(q.body){const sh=Math.sin(t*1.6)*3,bt=q.tilt*.25;
  if(q.slim)sheet({...base,c:NAVY,seed:5},g=>at(g,x,y,s,bt,g=>{g.fill(crv([[-60,240],[-150,280-sh],[-196,352],[-178,470],[-142,590],[-150,700],[0,728],[150,700],[142,590],[178,470],[196,352],[150,280-sh],[60,240]]))}));
  else sheet({...base,c:q.kid?rgb('#b7513c'):NAVY,seed:5},g=>at(g,x,y,s,bt,g=>{q.kid?g.fill(crv([[-60,215],[-140,250-sh],[-186,320],[-206,470],[-214,1100],[214,1100],[206,470],[186,320],[140,250-sh],[60,215]])):g.fill(crv([[-70,240],[-170,276-sh],[-240,345],[-268,480],[-284,1200],[284,1200],[268,480],[240,345],[170,276-sh],[70,240]]))}));
  if(!q.slim){camT(X,base.d);X.globalAlpha=q.a??1;X.translate(x,y);X.rotate(bt);X.scale(s,s);X.strokeStyle='rgba(8,6,20,.38)';X.lineWidth=5;X.lineCap='round';const k=q.kid?.8:1;for(const f of[-1,1]){X.beginPath();X.moveTo(f*184*k,470*k+30*(1-k));X.quadraticCurveTo(f*176*k,700,f*196*k,1100);X.stroke()}if(q.kid){X.strokeStyle='rgba(255,222,180,.5)';X.lineWidth=15;for(let i=0;i<5;i++){X.beginPath();X.moveTo(-150,372+i*82);X.quadraticCurveTo(0,392+i*82,150,372+i*82);X.stroke()}}reset(X)}
  sheet({...base,c:mul(SKIN,[205,190,190]),seed:6,sh:8},g=>at(g,x,y,s,q.tilt*.5,g=>{g.fill(crv([[-50,120],[-48,226],[-66,262],[0,306],[66,262],[48,226],[50,120]]))}));
  sheet({...base,c:q.kid?rgb('#e7c9a0'):mul(NAVY,[330,330,340]),seed:8,sh:8},g=>at(g,x,y,s,bt,g=>{taper(g,[[-80,240],[-46,294],[0,314],[46,294],[80,240]],20,20)}))}
 // face
 sheet({...base,c:SKIN,seed:2},g=>R(g,g=>{g.fill(q.kid?crv([[0,-185],[90,-160],[134,-80],[140,16],[122,94],[66,156],[0,174],[-66,156],[-122,94],[-140,16],[-134,-80],[-90,-160]]):crv([[0,-195],[88,-168],[126,-85],[129,16],[108,106],[54,180],[0,202],[-54,180],[-108,106],[-129,16],[-126,-85],[-88,-168]]))}));
 const E=q.kid?[59,28,1.02]:[53,14,.98];
 camT(X,base.d);X.translate(x,y);X.rotate(q.tilt);X.scale(s,s);X.lineCap='round';const fa=(q.a??1)*cl((AMB[0]+AMB[1]+AMB[2])/270+((q.l||[]).length?.35:0)+q.i*S(q.o,0,.4),.2,1);X.globalAlpha=fa;
 for(const f of[-1,1]){const k=X.createRadialGradient(f*82,q.kid?84:76,0,f*82,q.kid?84:76,40);k.addColorStop(0,'rgba(226,88,80,.34)');k.addColorStop(1,'rgba(226,88,80,0)');X.fillStyle=k;X.fillRect(f*82-45,30,90,100);if(q.kid){X.fillStyle='rgba(140,66,44,.5)';for(const[a,b]of[[66,76],[80,70],[92,80],[76,88],[54,84]]){X.beginPath();X.arc(f*a,b,2.6,0,7);X.fill()}}}
 const dk='rgba(90,30,38,.6)';X.strokeStyle=dk;X.lineWidth=5;const ny=q.kid?76:84,my=q.kid?116:133;X.beginPath();X.moveTo(-10,ny);X.quadraticCurveTo(0,ny+9,11,ny-1);X.stroke();
 if(!q.kid){X.globalAlpha=.3;X.lineWidth=3.5;X.beginPath();X.moveTo(-9,24);X.quadraticCurveTo(-15,60,-11,80);X.stroke();X.globalAlpha=fa}
 const m=q.m,mw=(q.kid?25:29)+Math.max(0,m)*9;
 if(m>.8){const g=S(m,.8,1.1);X.beginPath();X.moveTo(-mw,my-8);X.quadraticCurveTo(0,my+2,mw,my-8);X.bezierCurveTo(mw*.75,my+30*g,-mw*.75,my+30*g,-mw,my-8);X.fillStyle='#4a1420';X.fill();X.save();X.clip();X.fillStyle='#fff3df';X.fillRect(-mw,my-12,mw-2,18);X.fillRect(2.5,my-12,mw,18);X.fillStyle='#d8606a';X.beginPath();X.ellipse(0,my+26,mw*.6,10,0,0,7);X.fill();X.restore();X.strokeStyle='rgba(70,16,28,.9)';X.lineWidth=4;X.beginPath();X.moveTo(-mw-5,my-11);X.quadraticCurveTo(0,my+5,mw+5,my-11);X.stroke()}
 else{const d=m*12;X.fillStyle=q.kid?'rgba(186,70,70,.85)':'rgba(176,56,66,.95)';X.beginPath();X.moveTo(-mw,my-d);X.bezierCurveTo(-16,my-12,-7,my-11,0,my-6);X.bezierCurveTo(7,my-11,16,my-12,mw,my-d);X.quadraticCurveTo(0,my+20+d,-mw,my-d);X.fill();X.strokeStyle='rgba(70,16,28,.85)';X.lineWidth=3.5;X.beginPath();X.moveTo(-mw-2,my-d);X.quadraticCurveTo(0,my+1+d,mw+2,my-d);X.stroke()}
 reset(X);
 if(q.cry){const a=loc(-E[0]-8,E[1]+18),z=((t*.5)%1),yy=S(z)*105;glow(a[0],a[1]+yy*s,20*s,q.c,.95*q.cry,base.d,.8)}
 for(const f of[-1,1]){const a=loc(f*E[0],E[1]);eye(a[0],a[1],s*E[2],q.o,q.c,q.i,{d:base.d,look:q.look*f,ly:q.ly,flip:f,rot:q.tilt*f-.02,kid:q.kid,lash:!q.kid})}
 // brows: inner end first
 sheet({...base,l:li,c:mul(HAIR,[165,130,105]),seed:1,sh:5,sy:2},g=>R(g,g=>{for(const f of[-1,1]){const b=q.brow*13,k=q.kid?-8:0;taper(g,[[f*28,k-34-b],[f*56,k-45-b*.2],[f*92,k-32+b*.6]],12,5)}}));
 // hair in front
 sheet({...base,c:HAIR,seed:4,rim},g=>R(g,g=>{const P=q.kid;for(const f of[-1,1]){const w=sw(f*3,.6)*f;if(P)g.fill(crv([[f*-24,-236],[f*60,-240],[f*132,-178],[f*160,-60],[f*160,70],[f*142,140],[f*128,70],[f*128,-20],[f*104,-92],[f*56,-142],[f*-16,-172]]));
   else g.fill(crv([[f*-8,-236],[f*70,-238],[f*140,-166],[f*162,-20],[f*168+w*.3,150],[f*176+w+f*q.drift*50,330-q.drift*60],[f*144+w*1.3+f*q.drift*70,450-q.drift*110],[f*132+w*.5,260],[f*133,90],[f*118,-30],[f*82,-118],[f*30,-172],[f*0,-194]]))}
  if(P){taper(g,[[-10,-170],[-34,-120],[-22,-84]],16,4);taper(g,[[8,-168],[22,-130],[46,-104]],14,4);taper(g,[[-20,-232],[-40,-262],[-28,-278]],9,3);taper(g,[[26,-230],[52,-256],[74,-256]],9,3)}else{const w=sw(5,.5);taper(g,[[20,-200],[74,-120],[92+w*.4,-10],[84+w,70]],11,4)}}));
 if(q.kid&&q.strand!==0){camT(X,base.d);X.translate(x,y);X.rotate(q.tilt);X.scale(s,s);X.lineWidth=3;X.strokeStyle='rgba(90,52,20,.38)';for(const f of[-1,1])for(let i=0;i<3;i++){X.beginPath();X.moveTo(f*(8+i*18),-222+i*4);X.bezierCurveTo(f*(80+i*18),-190,f*(126+i*9),-100,f*(138+i*7),40);X.stroke()}reset(X)}
 if(!q.kid&&q.strand!==0){camT(X,base.d);X.translate(x,y);X.rotate(q.tilt);X.scale(s,s);X.lineWidth=3;X.strokeStyle='rgba(60,34,16,.4)';for(const f of[-1,1])for(let i=0;i<3;i++){X.beginPath();X.moveTo(f*(16+i*22),-222+i*6);X.bezierCurveTo(f*(90+i*20),-190,f*(140+i*10),-90,f*(146+i*10),80);X.stroke()}reset(X)}}
// profiles, facing right. side:-1 flips.
const PF=[[-40,-262],[52,-258],[118,-214],[146,-150],[150,-98],[138,-58],[152,-22],[178,22],[186,40],[172,56],[150,62],[152,76],[168,92],[166,104],[148,112],[162,126],[156,144],[138,152],[138,166],[148,186],[142,212],[112,230],[62,222],[22,212],[6,262],[6,340],[30,420],[-210,420],[-150,300],[-150,120],[-190,-40],[-140,-200]];
const PM=[[-40,-268],[60,-262],[124,-216],[150,-150],[160,-104],[144,-66],[166,-16],[192,26],[196,46],[178,60],[156,66],[158,82],[172,96],[168,108],[152,114],[166,128],[160,148],[146,160],[150,190],[140,232],[98,252],[40,236],[14,214],[20,290],[60,380],[140,440],[-320,440],[-190,320],[-170,140],[-194,-40],[-140,-206]];
function profile(x,y,s,who,p,t){const q={o:1,i:.7,c:COLS.pink,f:1,tilt:0,l:[],rim:[],...p},R=(g,f)=>at(g,x,y,[s*q.f,s],q.tilt,f),b={d:q.d??1,l:q.l,rim:q.rim,sh:24},tw=Math.floor(t*12)/12;
 const P=who=='lora';
 if(P)sheet({...b,c:mul(HAIR,[185,172,160]),seed:3},g=>R(g,g=>{for(let i=0;i<7;i++){const w=ns(tw,i*2)*9;taper(g,[[-60-i*18,-160+i*14],[-150-i*13,40],[-160-i*16+w*.5,280],[-130-i*26+w,560+i*12]],110,18)}}));
 sheet({...b,c:P?SKIN:JSK,seed:2},g=>R(g,g=>{g.fill(crv(P?PF:PM));}));
 sheet({...b,c:P?NAVY:rgb('#4d6b57'),seed:5},g=>at(g,x,y,[s*q.f,s],q.tilt*.3,g=>{P?g.fill(crv([[24,300],[40,330],[104,392],[146,500],[170,1300],[-380,1300],[-350,520],[-270,390],[-150,316],[-60,300]])):g.fill(crv([[30,292],[52,322],[150,386],[226,500],[250,1300],[-560,1300],[-520,540],[-420,410],[-220,318],[-80,290]]))}));
 sheet({...b,c:P?mul(NAVY,[330,330,340]):rgb('#3d574a'),seed:15,sh:8},g=>at(g,x,y,[s*q.f,s],q.tilt*.3,g=>P?taper(g,[[26,306],[-30,330],[-110,322],[-160,300]],26,26):taper(g,[[36,300],[-40,334],[-150,326],[-214,306]],32,32)));
 if(P){const c=Math.cos(q.tilt),n=Math.sin(q.tilt),ex=92*q.f,ey=-44,a=[x+(ex*c-ey*n)*s,y+(ex*n+ey*c)*s];
  camT(X,b.d);X.translate(x,y);X.rotate(q.tilt);X.scale(s*q.f,s);X.translate(96,-44);const o=q.o,u=mix(6,-25,o),path=new Path2D();path.moveTo(-34,4);path.quadraticCurveTo(0,u*1.35,30,u*.7);path.quadraticCurveTo(38,0,28,13);path.quadraticCurveTo(-4,17,-34,4);
  if(o>.05){X.save();X.clip(path);X.fillStyle='#180e14';X.fillRect(-60,-60,120,120);X.globalAlpha=cl(.2+q.i);X.fillStyle=css(mul(q.c,[190,190,190]));X.fillRect(-60,-60,120,120);X.globalAlpha=1;X.fillStyle=css(mixc(q.c,[255,255,255],cl(q.i)));X.beginPath();X.ellipse(20,-5,8,12,0,0,7);X.fill();X.restore()}
  X.strokeStyle='rgba(20,8,14,.95)';X.lineCap='round';X.lineWidth=6;X.beginPath();X.moveTo(-36,5);X.quadraticCurveTo(0,u*1.35,33,u*.7);X.stroke();X.lineWidth=4;for(const k of[0,1,2]){X.beginPath();X.moveTo(20+k*6,mix(7,u*.95,o)+k);X.lineTo(34+k*9,mix(18,u*.95-9,o)+k*2);X.stroke()}
  X.strokeStyle=css(mul(HAIR,[150,110,90]),.9);X.lineWidth=8;X.beginPath();X.moveTo(-34,-50);X.quadraticCurveTo(4,-70,42,-54);X.stroke();X.strokeStyle='rgba(120,26,44,.7)';X.lineWidth=5;X.beginPath();X.moveTo(66,151);X.quadraticCurveTo(38,154,24,146-(q.m||0)*10);X.stroke();reset(X);
  glow(a[0]+20*s*q.f,a[1],s*(200+240*q.i),q.c,q.i*.6*S(o,0,.6)+q.i*.08,b.d);glow(a[0]+20*s*q.f,a[1],s*34,q.c,q.i*S(o,0,.6),b.d,.8)}
 else{camT(X,b.d);X.translate(x,y);X.rotate(q.tilt);X.scale(s*q.f,s);X.translate(100,-50);X.fillStyle='rgba(235,225,220,.75)';X.beginPath();X.moveTo(-28,3);X.quadraticCurveTo(2,-26,30,-16);X.quadraticCurveTo(36,2,26,10);X.quadraticCurveTo(-2,12,-28,3);X.fill();X.fillStyle='#3f76b8';X.beginPath();X.ellipse(20,-4,9,12,0,0,7);X.fill();X.fillStyle='#0b0d18';X.beginPath();X.ellipse(23,-4,4,7,0,0,7);X.fill();X.strokeStyle='rgba(20,8,8,.95)';X.lineWidth=6;X.lineCap='round';X.beginPath();X.moveTo(-30,4);X.quadraticCurveTo(2,-28,34,-17);X.stroke();X.strokeStyle=css(mul(JHAIR,[200,200,200]));X.lineWidth=14;X.beginPath();X.moveTo(-38,-46);X.quadraticCurveTo(0,-62,46,-44);X.stroke();reset(X);
  sheet({...b,c:JHAIR,seed:9,sh:10},g=>R(g,g=>{g.fill(crv([[-62,-20],[-34,30],[10,74],[70,84],[118,70],[152,72],[150,82],[120,92],[112,112],[140,118],[156,134],[162,160],[168,206],[150,262],[96,290],[30,262],[-30,206],[-64,130],[-74,50]]))}))}
 // ear, hair
 if(!P)sheet({...b,c:JSK,seed:12,sh:8},g=>R(g,g=>g.fill(crv([[-92,-40],[-62,-52],[-44,-24],[-52,20],[-78,40],[-96,8]]))));
 sheet({...b,c:P?HAIR:JHAIR,seed:4},g=>R(g,g=>{if(P){const w=ns(tw,1)*6;g.fill(crv([[120,-216],[70,-276],[-40,-298],[-150,-250],[-214,-110],[-214,80],[-200+w,300],[-170+w*1.6,500],[-120+w*2,590],[-104+w,420],[-70+w*.4,240],[-52,80],[-46,-40],[-8,-130],[60,-184]]))}
  else g.fill(crv([[142,-176],[130,-236],[70,-286],[-40,-304],[-150,-258],[-206,-130],[-200,0],[-170,90],[-132,110],[-112,40],[-96,-30],[-66,-46],[-56,-100],[-10,-140],[60,-168]]))}));
 }
// dark audience people: bust from the front or back (same cutout)
function person(g,x,y,s,k){at(g,x,y,s,0,g=>{const h=k%5;g.fill(crv([[0,-120],[62,-100],[84,-30],[66,46],[34,92],[-34,92],[-66,46],[-84,-30],[-62,-100]]));g.fill(crv([[-40,70],[-60,120],[-190,170],[-230,300],[-240,900],[240,900],[230,300],[190,170],[60,120],[40,70]]));
 if(h==0)g.fill(crv([[-100,20],[-112,-70],[-60,-150],[20,-160],[96,-110],[112,0],[118,130],[70,150],[60,0],[-60,0],[-66,150],[-120,130]]));if(h==1){g.fill(crv([[-90,-40],[-70,-130],[0,-156],[76,-126],[92,-40]]));g.fillRect(-118,-58,236,20)}if(h==2){g.beginPath();g.arc(0,-60,118,0,7);g.fill()}if(h==3){g.beginPath();g.arc(20,-160,46,0,7);g.fill();g.fill(crv([[-92,0],[-90,-90],[0,-142],[90,-90],[92,0]]))}if(h==4)g.fill(crv([[-90,-20],[-94,-100],[-30,-150],[60,-148],[100,-90],[90,-10]]))})}
