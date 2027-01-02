// The Long Way Home in cut paper: two boards, the trucks and pods, the die, and all 60 cards.
// Run: node tools/longway/bake.js [boards|cards|pieces]   (writes games/the-long-way-home/art/)
const wipe=()=>{reset(X);X.clearRect(0,0,W,H);CAM={x:0,y:0,z:1,r:0};AMB=[255,255,255]};
const cut=(w,h,q=.82,x=0,y=0,out=1)=>{const c=mk(Math.round(w*out),Math.round(h*out));c.imageSmoothingQuality='high';c.drawImage(X.canvas,x,y,w,h,0,0,c.canvas.width,c.canvas.height);return c.canvas.toDataURL('image/webp',q)};
// even spacing along a smooth hand-placed line
function along(pts,n){const s=document.createElementNS('http://www.w3.org/2000/svg','path');const q=i=>pts[cl(i,0,pts.length-1)],k=1;let d='M'+pts[0];for(let i=0;i<pts.length-1;i++){const a=q(i-1),b=q(i),c=q(i+1),e=q(i+2);d+='C'+[b[0]+(c[0]-a[0])*k/6,b[1]+(c[1]-a[1])*k/6,c[0]-(e[0]-b[0])*k/6,c[1]-(e[1]-b[1])*k/6,c[0],c[1]]}
 s.setAttribute('d',d);const L=s.getTotalLength();return{p:new Path2D(d),at:Array.from({length:n+1},(_,i)=>{const p=s.getPointAtLength(L*i/n);return[p.x,p.y]})}}
const N=26;
const ROAD=along([[150,1395],[420,1420],[700,1390],[905,1335],[935,1200],[760,1125],[480,1130],[220,1090],[125,960],[250,860],[520,865],[790,850],[945,745],[850,630],[590,610],[330,615],[165,520],[290,425],[520,410],[800,395]],N);
const SKY=along([[300,470],[560,455],[820,480],[940,590],[800,690],[540,690],[280,700],[130,800],[240,915],[500,900],[780,915],[935,1020],[810,1135],[540,1120],[290,1140],[170,1235],[330,1310],[560,1320]],N);
// where things happen. same numbers live in game.js
const AT={road:{star:[5,11,17,22],up:[4,9],dn:14},pod:{star:[5,11,17,22],up:[4,9],dn:14}};
const starP=(x,y,r)=>{const p=new Path2D();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.46:r;p[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}p.closePath();return p};
function tiles(at,k,round){const r=rnd(8);at.forEach(([x,y],i)=>{if(i==0||i==N)return;const star=AT[k].star.includes(i),a=(r()-.5)*.24;
 if(star)glow(x,y,150,COLS.gold,.55);
 const shape=g=>{g.save();g.translate(x,y);g.rotate(a);const z=star?53:44;if(round){g.beginPath();g.ellipse(0,0,z,z*.95,a*4,0,7);g.fill()}else{g.fill(poly([[-z,-z+r()*6],[z-r()*6,-z],[z,z-r()*6],[-z+r()*6,z]]))}g.restore()};
 sheet({c:rgb(star?'#2b2536':['#ecd9b4','#e3cda3','#f0dfc0'][i%3]),seed:i+3,sh:12,sy:8,rim:[{dx:0,dy:3,c:[255,250,235],a:.5}]},shape);
 if(star)sheet({c:rgb('#f0b64c'),seed:i,sh:8,sy:4,rim:[{dx:0,dy:3,c:[255,240,190],a:.8}]},g=>g.fill(starP(x,y+3,40)))})}
function pineT(x,y,s,c,seed){sheet({c:rgb('#3b2a2a'),seed,sh:6},g=>g.fillRect(x-7*s,y-20*s,14*s,40*s));for(let i=0;i<3;i++)sheet({c:rgb(c).map(v=>v*(1+i*.1)),seed:seed+i,sh:9,sy:6,rim:[{dx:3,dy:3,c:[190,225,215],a:.25}]},g=>{const w=(66-i*14)*s,b=y-(10+i*42)*s;g.beginPath();g.moveTo(x,b-88*s);g.lineTo(x+w,b);for(let j=5;j>=-5;j--)g.lineTo(x+w*j/6,b+(j%2?0:-9*s));g.lineTo(x-w,b);g.closePath();g.fill()})}
function oak(x,y,s,c,seed){sheet({c:rgb('#3a2b2c'),seed,sh:8},g=>taper(g,[[x,y+20*s],[x-4*s,y-60*s],[x+2*s,y-120*s]],30*s,16*s));const r=rnd(seed);sheet({c:rgb(c),seed,sh:14,sy:8,rim:[{dx:3,dy:4,c:[190,225,205],a:.3}]},g=>{for(let i=0;i<11;i++){const a=i/11*6.28;g.beginPath();g.arc(x+Math.cos(a)*48*s,y-150*s+Math.sin(a)*36*s,(30+r()*16)*s,0,7);g.fill()}g.beginPath();g.arc(x,y-150*s,50*s,0,7);g.fill()})}
function houseP(x,y,s,wall,roof,lit=1){if(lit)glow(x,y-50*s,330*s,COLS.amber,.55);
 sheet({c:rgb('#6b3a30'),seed:2,sh:8},g=>g.fillRect(x+48*s,y-205*s,26*s,70*s));
 sheet({c:rgb(wall),seed:5,sh:16,sy:8,l:lit?[{x,y:y-20*s,r:170*s,c:[255,210,140],i:.7,g:1.3}]:[]},g=>g.fill(poly([[x-88*s,y],[x-86*s,y-112*s],[x,y-186*s],[x+88*s,y-112*s],[x+86*s,y]])));
 for(let i=0;i<5;i++){X.fillStyle='rgba(40,20,20,.16)';X.fillRect(x-86*s,y-(18+i*22)*s,172*s,2.5*s)}
 sheet({c:rgb(roof),seed:9,sh:14,sy:9,rim:[{dx:0,dy:4,c:[210,215,240],a:.4}]},g=>g.fill(poly([[x-118*s,y-96*s],[x-4*s,y-214*s],[x+118*s,y-100*s],[x+102*s,y-82*s],[x,y-182*s],[x-102*s,y-80*s]])));
 for(const q of[-52,52]){sheet({c:lit?[255,206,112]:[60,64,84],seed:3,sh:0},g=>g.fillRect(x+(q-19)*s,y-88*s,38*s,42*s));X.fillStyle='rgba(60,30,24,.85)';X.fillRect(x+(q-2)*s,y-88*s,4*s,42*s);X.fillRect(x+(q-19)*s,y-69*s,38*s,4*s)}
 sheet({c:rgb('#3a2430'),seed:4,sh:5},g=>g.fill(poly([[x-18*s,y],[x-17*s,y-70*s],[x+17*s,y-70*s],[x+18*s,y]])));
 if(lit){glow(x+34*s,y-98*s,120*s,COLS.gold,.5,1,.6)}}
function roadBoard(){wipe();const hill=(pts,c,seed,d=14)=>sheet({c:rgb(c),seed,sh:22,sy:-4,sha:.5,rim:[{dx:0,dy:4,c:[170,205,215],a:.35}]},g=>g.fill(crv([...pts,[1500,1700],[-400,1700]],true,.8)));
 hill([[-400,330],[60,318],[300,345],[560,300],[820,326],[1500,290]],'#35586b',2);
 {const r=rnd(4);sheet({c:rgb('#2c4a5b'),seed:3,sh:8},g=>{for(let i=0;i<34;i++){const x=i*34-20;g.beginPath();g.ellipse(x,352+Math.sin(i*.6)*8,26+r()*14,24+r()*30,0,0,7);g.fill()}g.fillRect(0,352,1080,60)})}
 hill([[-400,392],[200,378],[520,360],[820,352],[1500,372]],'#2b4f54',4);
 hill([[-400,560],[150,545],[520,520],[900,560],[1500,530]],'#284a4a',6);
 hill([[-400,790],[240,770],[620,735],[1000,790],[1500,740]],'#254444',8);
 hill([[-400,1030],[200,1010],[640,990],[950,1040],[1500,980]],'#213d40',10);
 hill([[-400,1270],[300,1260],[700,1240],[1100,1275],[1500,1240]],'#1d363b',12);
 // the creek
 sheet({c:rgb('#3c6f8c'),seed:5,sh:5,sy:-3,rim:[{dx:0,dy:3,c:[200,235,250],a:.5}]},g=>taper(g,[[1120,1010],[960,980],[700,1010],[560,990],[330,1000],[190,1185],[40,1250],[-60,1260]],40,62));
 // railroad: crosses the road at the back-two space
 const T=ROAD.at[AT.road.dn],ra=[[T[0]-260,T[1]+470],[T[0]-120,T[1]+190],[T[0],T[1]],[T[0]+90,T[1]-170],[T[0]+120,T[1]-420]];
 // road
 const rd=(w,c,seed,o={})=>sheet({c:rgb(c),seed,sh:10,sy:5,...o},g=>{g.lineWidth=w;g.stroke(ROAD.p)});
 rd(92,'#4a4550',14,{rim:[{dx:0,dy:3,c:[190,190,210],a:.35}]});X.setLineDash([26,30]);X.lineWidth=5;X.strokeStyle='rgba(240,196,110,.55)';X.stroke(ROAD.p);X.setLineDash([]);
 // dirt cut-through
 const[u,v]=AT.road.up.map(i=>ROAD.at[i]),mid=[(u[0]+v[0])/2+46,(u[1]+v[1])/2];
 sheet({c:rgb('#b98a55'),seed:6,sh:6,sy:3},g=>{g.setLineDash([30,20]);limb(g,[[u[0],u[1]-50],mid,[v[0]+10,v[1]+52]],22);g.setLineDash([])});
 // track
 const tr=along(ra,26);const tie=(from,to)=>sheet({c:rgb('#6d4a36'),seed:3,sh:5,sy:3},g=>{for(let i=from;i<to;i++){const p=tr.at[i],q=tr.at[i+1],a=Math.atan2(q[1]-p[1],q[0]-p[0]);g.save();g.translate(...p);g.rotate(a);g.fillRect(-7,-32,14,64);g.restore()}});
 const keep=new Path2D();keep.rect(T[0]-170,T[1]-112,420,215);X.save();tie(11,19);X.restore();
 sheet({c:rgb('#aeb2bd'),seed:4,sh:3,sy:2},g=>{g.lineWidth=6;for(const o of[-19,19]){const n=tr.at.slice(10,20).map((p,i,a)=>{const q=tr.at[i+11],t=Math.atan2(q[1]-p[1],q[0]-p[0]);return[p[0]-Math.sin(t)*o,p[1]+Math.cos(t)*o]});g.stroke(crv(n,false,1))}});
 {const x=T[0]-92,y=T[1]-70;sheet({c:rgb('#e9dcc4'),seed:2,sh:7},g=>{g.fillRect(x-5,y-10,10,92);at(g,x,y-20,1,.78,g=>g.fillRect(-46,-9,92,18));at(g,x,y-20,1,-.78,g=>g.fillRect(-46,-9,92,18))});for(const q of[-18,18]){sheet({c:rgb('#c4382c'),seed:3,sh:3},g=>{g.beginPath();g.arc(x+q,y+20,11,0,7);g.fill()});glow(x+q,y+20,50,COLS.red,.5,1,.3)}}
 // trees and fences between the bends
 [[70,470,.7],[1010,520,.8],[690,540,.62],[450,540,.6],[1030,930,.95],[40,760,.9],[640,755,.72],[330,760,.66],[60,1210,1.0],[300,1330,.72],[1040,1430,1.1],[820,1290,.6]].forEach(([x,y,s],i)=>i%3==1?oak(x,y,s*.8,'#3c6b55',i+20):pineT(x,y,s,i%2?'#2f5f55':'#36694f',i+30));
 // a barn and a field
 sheet({c:rgb('#8d3b2d'),seed:3,sh:12,sy:7,rim:[{dx:0,dy:3,c:[255,190,150],a:.4}]},g=>g.fill(poly([[596,1322],[596,1265],[620,1235],[658,1218],[696,1235],[720,1265],[720,1322]])));sheet({c:rgb('#e6d5b4'),seed:3,sh:2},g=>{g.lineWidth=5;g.strokeRect(638,1272,40,50);g.stroke(poly([[638,1272],[678,1322],[658,1297],[678,1272],[638,1322],[658,1297]]))});
 tiles(ROAD.at,'road');
 houseP(905,408,.98,'#d8c39b','#7c2f2a');
 sheet({c:rgb('#d9c49c'),seed:2,sh:5},g=>{for(let i=0;i<5;i++)g.fillRect(690+i*19,352,7,34);g.fillRect(686,362,92,5)});
 // start: a stop sign
 {const[x,y]=ROAD.at[0];sheet({c:rgb('#c9c2b4'),seed:2,sh:6},g=>g.fillRect(x-96,y-120,9,130));sheet({c:rgb('#b73a2e'),seed:3,sh:8,rim:[{dx:0,dy:3,c:[255,200,180],a:.5}]},g=>{const p=[];for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;p.push([x-91+Math.cos(a)*42,y-140+Math.sin(a)*42])}g.fill(poly(p))});X.font='700 25px Fraunces';X.fillStyle='#f4e9d6';X.textAlign='center';X.fillText('STOP',x-91,y-131)}
 sheet({c:rgb('#234a3f'),seed:3,sh:12,sy:-4},g=>{const r=rnd(31);for(let x=-20;x<1100;x+=15){const h=34+r()*50,l=(r()-.5)*26;g.beginPath();g.moveTo(x-9,1510);g.quadraticCurveTo(x+l*.3,1500-h*.5,x+l,1500-h);g.quadraticCurveTo(x+9+l*.3,1500-h*.4,x+11,1510);g.fill()}});
 bugs2(26)}
const bugs2=n=>{const r=rnd(77);for(let i=0;i<n;i++){const x=r()*1080,y=480+r()*980,z=.45+r()*.35;if(x<170&&y>1180)continue;bug(x,y,z,0,.3+r()*1.4,COLS.gold,1,.8)}};
function skyBoard(){wipe();
 // home, a long way down
 sheet({c:rgb('#234a78'),seed:3,sh:60,sy:-10,sha:.8,rim:[{dx:0,dy:12,c:[150,205,255],a:.8}]},g=>{g.beginPath();g.arc(540,2490,1180,0,7);g.fill()});
 sheet({c:rgb('#2f6397'),seed:5,sh:20,sy:-4,rim:[{dx:0,dy:6,c:[170,215,250],a:.6}]},g=>{g.beginPath();g.arc(540,2530,1180,0,7);g.fill()});
 sheet({c:rgb('#3c7a5c'),seed:6,sh:14,sy:6,rim:[{dx:0,dy:4,c:[190,235,200],a:.5}]},g=>{g.fill(crv([[330,1440],[420,1392],[520,1400],[640,1385],[760,1402],[830,1450],[800,1560],[300,1560]],true,1));g.fill(crv([[60,1510],[150,1465],[220,1490],[210,1560],[40,1560]],true,1));g.fill(crv([[930,1480],[1040,1462],[1120,1520],[950,1560]],true,1))});
 {const r=rnd(6);for(let i=0;i<46;i++){const a=r()*6.28,d=Math.pow(r(),.8)*190;glow(590+Math.cos(a)*d,1440+Math.sin(a)*d*.18,9+r()*13,COLS.gold,.5+r()*.5,1,.8)}}
 glow(560,1400,260,COLS.gold,.25);
 // moon: the slingshot goes around it
 const[u,v]=AT.pod.up.map(i=>SKY.at[i]);
 X.setLineDash([24,16]);X.lineWidth=7;X.strokeStyle='rgba(240,182,76,.85)';X.beginPath();X.moveTo(u[0]-10,u[1]+56);X.bezierCurveTo(u[0]-30,u[1]+170,v[0]+110,v[1]-190,v[0]+10,v[1]-56);X.stroke();X.setLineDash([]);
 sheet({c:rgb('#d9d0bc'),seed:8,sh:26,rim:[{dx:5,dy:5,c:[255,250,235],a:.8}]},g=>{g.beginPath();g.arc(690,585,62,0,7);g.fill()});sheet({c:rgb('#b9af9b'),seed:3,sh:0},g=>{for(const[x,y,r]of[[668,570,15],[712,604,11],[700,553,8],[680,612,8]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}});
 X.setLineDash([4,20]);X.lineCap='round';X.lineWidth=7;X.strokeStyle='rgba(236,217,180,.5)';X.stroke(SKY.p);
 tiles(SKY.at,'pod',1);
 // a dead satellite at the back-two space
 {const[x0,y0]=SKY.at[AT.pod.dn],x=x0+14,y=y0-112;const o=f=>g=>at(g,x,y,.86,-.3,f);sheet({c:rgb('#3e6ea3'),seed:3,sh:10,rim:[{dx:0,dy:3,c:[200,225,255],a:.5}]},o(g=>{g.fillRect(-128,-26,78,52);g.fill(poly([[50,-26],[128,-26],[104,4],[118,26],[50,26]]))}));sheet({c:rgb('#b9bfcc'),seed:4,sh:10,rim:[{dx:0,dy:3,c:[255,255,255],a:.6}]},o(g=>{rr(g,-36,-34,72,68,8);g.fillRect(-54,-5,110,10);taper(g,[[0,-34],[6,-64]],6,5);g.beginPath();g.arc(7,-68,9,0,7);g.fill()}))}
 // the saucer that let go of you
 const s=[215,400];glow(s[0],s[1]+70,260,COLS.red,.3);
 sheet({c:rgb('#8fb9c9'),seed:3,sh:12,rim:[{dx:3,dy:5,c:[235,250,255],a:.8}]},g=>{g.beginPath();g.ellipse(s[0],s[1]-22,80,70,0,Math.PI,0);g.fill()});
 sheet({c:rgb('#7c86a3'),seed:5,sh:18,rim:[{dx:0,dy:5,c:[225,235,255],a:.7}]},g=>{g.beginPath();g.ellipse(s[0],s[1],176,40,-.03,0,7);g.fill()});
 sheet({c:rgb('#55607f'),seed:6,sh:5},g=>{g.beginPath();g.ellipse(s[0],s[1]+14,150,26,-.03,0,7);g.fill()});
 for(let i=0;i<7;i++)glow(s[0]-132+i*44,s[1]+10-i*.8,36,COLS.red,.9,1,.5)}
// ---- pieces
const PC=['#b9402f','#d9a13c','#3f7f86','#5d7f4b','#cf7f86','#8796b8'];
function truck(c){wipe();const s=1.5,x=400,y=500,f=q=>g=>at(g,x,y,s,0,q);
 sheet({c:rgb(c),seed:4,sh:14,rim:[{dx:0,dy:5,c:[255,235,215],a:.55}]},f(g=>g.fill(crv([[-118,-2],[-116,-44],[-20,-48],[2,-96],[58,-98],[82,-48],[118,-40],[124,2],[110,12],[-108,12]],true,.25))));
 sheet({c:rgb('#bcd6de'),seed:2,sh:0},f(g=>{g.fill(poly([[10,-52],[22,-84],[38,-85],[38,-52]]));g.fill(poly([[46,-52],[46,-85],[56,-84],[72,-52]]))}));
 X.save();X.translate(x,y);X.scale(s,s);X.strokeStyle='rgba(0,0,0,.28)';X.lineWidth=2.5;X.beginPath();X.moveTo(-112,-22);X.lineTo(-18,-24);X.moveTo(42,-46);X.lineTo(42,6);X.stroke();X.restore();
 sheet({c:rgb('#26222e'),seed:3,sh:8},f(g=>{for(const q of[-66,70]){g.beginPath();g.arc(q,14,25,0,7);g.fill()}}));sheet({c:rgb('#cdbf9f'),seed:3,sh:0},f(g=>{for(const q of[-66,70]){g.beginPath();g.arc(q,14,10,0,7);g.fill()}}));
 glow(x+120*s,y-22*s,70,COLS.gold,1,1,.7);return cut(440,290,.86,190,300,.6)}
function podP(c){wipe();const x=400,y=500;glow(x,y,230,COLS.amber,.25);
 sheet({c:rgb('#1a2036'),seed:3,sh:14},g=>rr(g,x-88,y-130,176,250,40));
 sheet({c:rgb(c),seed:4,sh:5,rim:[{dx:0,dy:4,c:[255,235,215],a:.5}]},g=>{g.fill(crv([[x-52,y+112],[x-58,y+20],[x-30,y-10],[x+30,y-10],[x+58,y+20],[x+52,y+112]],true,.5));taper(g,[[x-46,y+18],[x-66,y-26],[x-50,y-64]],24,18)});
 sheet({c:rgb('#a9744f'),seed:5,sh:5},g=>{g.fillRect(x-12,y-22,24,24);g.beginPath();g.ellipse(x,y-50,32,37,0,0,7);g.fill();g.beginPath();g.arc(x-49,y-70,13,0,7);g.fill()});
 sheet({c:rgb('#3a2620'),seed:6,sh:3},g=>g.fill(crv([[x-37,y-44],[x-36,y-88],[x,y-102],[x+36,y-88],[x+37,y-44],[x+24,y-70],[x-20,y-74]],true,.8)));
 X.fillStyle='#241418';for(const q of[-12,12]){X.beginPath();X.arc(x+q,y-48,4,0,7);X.fill()}X.lineWidth=3;X.strokeStyle='#5a2418';X.beginPath();X.arc(x,y-34,7,3.4,6);X.stroke();
 const P=new Path2D();P.roundRect(x-88,y-130,176,250,40);X.fillStyle='rgba(170,215,240,.14)';X.fill(P);X.lineWidth=5;X.strokeStyle='rgba(215,238,248,.75)';X.stroke(P);X.lineWidth=8;X.lineCap='round';X.strokeStyle='rgba(255,255,255,.5)';X.beginPath();X.moveTo(x-68,y-80);X.lineTo(x-68,y+60);X.stroke();
 sheet({c:rgb('#5a6a94'),seed:4,sh:8,rim:[{dx:0,dy:4,c:[200,225,255],a:.5}]},g=>{rr(g,x-98,y-150,196,30,10);rr(g,x-26,y-176,52,34,8);rr(g,x-98,y+106,196,30,10)});return cut(260,360,.86,270,310,.6)}
function dieP(n){wipe();const x=300,y=300;sheet({c:rgb('#efdcb8'),seed:n+2,sh:22,rim:[{dx:0,dy:6,c:[255,250,238],a:.8},{dx:0,dy:-5,c:[130,95,60],a:.35}]},g=>at(g,x,y,1,[-.05,.04,-.03,.05,-.04,.03][n-1],g=>rr(g,-130,-130,260,260,34)));
 const P={1:[[0,0]],2:[[-1,-1],[1,1]],3:[[-1,-1],[0,0],[1,1]],4:[[-1,-1],[1,1],[-1,1],[1,-1]],5:[[-1,-1],[1,1],[-1,1],[1,-1],[0,0]],6:[[-1,-1],[1,1],[-1,1],[1,-1],[-1,0],[1,0]]}[n];
 sheet({c:rgb('#a33527'),seed:5,sh:4,sy:2},g=>at(g,x,y,1,[-.05,.04,-.03,.05,-.04,.03][n-1],g=>{for(const[a,b]of P){g.beginPath();g.ellipse(a*68,b*68,26,24,a,0,7);g.fill()}}));return cut(340,340,.86,130,130,.55)}
function sunP(){wipe();glow(540,540,520,[255,170,90],.9,1,.3);sheet({c:rgb('#f2b04e'),seed:3,sh:30,rim:[{dx:0,dy:6,c:[255,240,190],a:.9}]},g=>{g.beginPath();g.arc(540,540,120,0,7);g.fill()});return cut(900,900,.8,90,90,.5)}
function stock(){wipe();sheet({c:rgb('#efdfbf'),seed:5,sh:0},g=>g.fillRect(0,0,1080,1600));return cut(640,900,.7)}
function fiber(){wipe();X.drawImage(TEX,0,0);return cut(640,640,.6,0,0,.8)}
function backP(){wipe();sheet({c:rgb('#2b2536'),seed:5,sh:0},g=>g.fillRect(0,0,1080,1600));const r=rnd(3);for(let i=0;i<5;i++)bug(60+r()*280,60+r()*260,1,0,1.2);sheet({c:rgb('#3d3550'),seed:3,sh:10},g=>{g.beginPath();g.arc(200,190,72,0,7);g.fill()});X.font='700 104px Fraunces';X.textAlign='center';X.fillStyle='#efdcb8';X.fillText('?',200,226);return cut(400,380,.8,0,0,.6)}
// ---- cards: every drawing in cards.js, cut by hand (well, by wobble)
const MAP={'#f0b429':'#cf9a3c','#d4502f':'#9c3f2c','#2e7d54':'#3d6a50','#c4174a':'#7a2338','#12808f':'#2a626b','#2f50c4':'#2b4372','#14151c':'#231e2c','#fff3d6':'#efdcb8','#ffc83d':'#ebb049','#e2432f':'#bf432e','#3f7be0':'#4a78ad','#cfd6e4':'#b4bccb','#16264a':'#1c2947','#fff':'#f5ead6','#ffffff':'#f5ead6','#ffe3a0':'#e9cf97','#9fd8ea':'#9cc3cf','#0b4f59':'#173f47','#8fce6a':'#86a95c','#5a5a4a':'#5a5a4a','#d7ff5a':'#e6e26a','#ffef6a':'#f3d766','#ffe08a':'#f0cd7c'};
const col=h=>rgb(MAP[h]||(h.length==4?'#'+[1,2,3].map(i=>h[i]+h[i]).join(''):h));
function cardArt(c){wipe();const K=5.4,bgc=LWH.suits[c.s].c,sv=document.getElementById('svg');sheet({c:col(bgc),seed:c.id.charCodeAt(1),sh:0,l:[{x:540,y:200,r:900,c:[255,245,225],i:.5,g:1.35}]},g=>g.fillRect(0,0,1080,720));
 sv.innerHTML=c.art;let seed=3,run=null;const r=rnd(c.id.charCodeAt(0)*31+c.id.charCodeAt(1));
 const flush=()=>{if(!run)return;const q=run;run=null;sheet({c:q.c,seed:seed+=3,sh:q.big?16:8,sy:q.big?8:4,sha:.5,rim:[{dx:0,dy:q.big?4:2.5,c:[255,246,225],a:.42}]},g=>q.f.forEach(f=>f(g)))};
 const pts=(el,m,d)=>{const e=d?document.createElementNS('http://www.w3.org/2000/svg','path'):el;if(d)e.setAttribute('d',d);const L=e.getTotalLength(),sc=Math.hypot(m.a,m.b)*K,n=Math.max(18,Math.min(260,Math.round(L*sc/9))),a=r()*9,w=Math.min(3.4,L*sc/160),o=[];for(let i=0;i<=n;i++){const p=e.getPointAtLength(L*i/n);const u=i/n*6.283;o.push([(m.a*p.x+m.c*p.y+m.e)*K+Math.sin(u*3+a)*w*.6+Math.sin(u*7+a*2)*w*.4,(m.b*p.x+m.d*p.y+m.f)*K+Math.cos(u*4+a)*w*.6+Math.cos(u*9+a)*w*.4])}return o};
 sv.querySelectorAll('path,circle,rect,ellipse,text').forEach(el=>{const m=sv.getScreenCTM().inverse().multiply(el.getScreenCTM()),fl=el.getAttribute('fill'),st=el.getAttribute('stroke'),sc=Math.hypot(m.a,m.b)*K;
  const use=(h,f,sz)=>{const k=h+(sz>200?'b':'');if(!run||run.k!=k){flush();run={k,c:col(h),big:sz>120,f:[]}}run.f.push(f)};
  if(el.tagName=='text'){flush();const z=+el.getAttribute('font-size')*sc,x=(m.a*el.getAttribute('x')+m.c*el.getAttribute('y')+m.e)*K,y=(m.b*el.getAttribute('x')+m.d*el.getAttribute('y')+m.f)*K;use(fl,g=>{g.font=`800 ${z}px 'Barlow Condensed'`;g.textAlign=el.getAttribute('text-anchor')=='middle'?'center':'left';g.fillText(el.textContent,x,y-z*.02)},z);flush();return}
  const bb=el.getBBox(),sz=Math.max(bb.width,bb.height)*sc;
  if(fl&&fl!='none'){if(fl.length==9){flush();if(el.tagName=='circle'&&+el.getAttribute('r')>3){const cx=+el.getAttribute('cx'),cy=+el.getAttribute('cy');glow((m.a*cx+m.c*cy+m.e)*K,(m.b*cx+m.d*cy+m.f)*K,el.getAttribute('r')*sc*1.7,rgb(fl.slice(0,7)),parseInt(fl.slice(7),16)/255*1.1)}else{const cx=+el.getAttribute('cx'),cy=+el.getAttribute('cy');X.fillStyle='rgba(245,232,205,.75)';X.beginPath();X.arc((m.a*cx+m.c*cy+m.e)*K,(m.b*cx+m.d*cy+m.f)*K,+el.getAttribute('r')*sc*.8,0,7);X.fill()}return}
   const subs=el.tagName=='path'?el.getAttribute('d').split(/(?=M)/).filter(Boolean):[null];subs.forEach(d=>{const P=poly(pts(el,m,d));use(fl,g=>g.fill(P),sz)})}
  if(st&&st!='none'){const w=(+el.getAttribute('stroke-width')||1)*sc,da=(el.getAttribute('stroke-dasharray')||'').split(' ').map(Number).filter(Boolean).map(v=>v*sc);(el.tagName=='path'?el.getAttribute('d').split(/(?=M)/).filter(Boolean):[null]).forEach(d=>{const q=pts(el,m,d),P=new Path2D();q.forEach((p,i)=>i?P.lineTo(...p):P.moveTo(...p));use(st,g=>{g.lineWidth=w;g.setLineDash(da);g.stroke(P);g.setLineDash([])},w*2)})}
 });flush();return[cut(1080,702,.78,0,0,.6),cut(1080,702,.72,0,0,.22)]}

const H_=LWH.help,SCENE={
 storm:H_.r(0,112,200,18,'#1f4f45')+H_.p('M22 62a22 22 0 0 1 9-42 28 28 0 0 1 54-1 21 21 0 0 1 8 43Z','#6d7c92')+H_.house(158,90,1.05,'#fff3d6'),
 field:H_.p('M0 130V104Q50 90 100 102T200 98V130Z','#1f4f45')+H_.p('M0 130V116Q60 106 120 114T200 112V130Z','#163d35')+H_.stars(16),
 moonshot:H_.stars(22)+H_.c(24,112,30,'#3f7be0')+H_.p('M8 98Q20 88 30 96 36 106 26 112 12 110 8 98Z','#58a86f')+H_.c(172,28,18,'#e9e4d4')+H_.c(166,23,4,'#c9c2ad')+H_.c(178,33,3,'#c9c2ad'),
 heads:H_.c(100,68,54,'#c98a12')+H_.c(100,64,54,'#ffc83d')+H_.c(100,64,44,'#ffe08a')+H_.c(100,52,15,'#c98a12')+H_.p('M76 92a24 21 0 0 1 48 0Z','#c98a12'),
 tails:H_.c(100,68,54,'#c98a12')+H_.c(100,64,54,'#ffc83d')+H_.c(100,64,44,'#ffe08a')+H_.saucer(100,68,.58)};
const scene_=k=>{wipe();return cardArt({id:'z9',s:'glow',art:SCENE[k]})[0]};
