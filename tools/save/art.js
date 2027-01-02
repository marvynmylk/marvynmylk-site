// Looks for the strangers. fig() is Chapter 1's; legs, aprons, buns and curls are added here.
Object.assign(LOOKS,{
 dot:{skin:'#e8bc9c',hair:'#d9d4cf',shirt:'#b8475a',pants:'#5a4a6a',wide:1.14,eye:'#5f7f9c',h:'',curl:1,specs:1,apron:'#f3e6cf',lash:1},
 rusty:{skin:'#dca07c',hair:'#a8502c',shirt:'#5d7c96',pants:'#3c4657',wide:1.1,eye:'#4d7a5a',h:'short',beard:1,strap:'#3c4657'},
 marlene:{skin:'#9a664a',hair:'#3a2b30',shirt:'#3b3346',pants:'#2b2634',wide:1,eye:'#3c2a1e',h:'pony',lash:1,hat:'#54405c'},
 theo:{skin:'#c58a66',hair:'#2a1f22',shirt:'#e7e2d6',pants:'#4a5a78',wide:.96,eye:'#3c2a1e',h:'short',tie:1},
 cal:{skin:'#d29a7a',hair:'#57473e',shirt:'#8f4436',pants:'#37405a',wide:1.28,eye:'#5f7480',h:'cap',beard:1,cap:'#3b4668',cap2:'#4d5a82'},
 pepper:{skin:'#edc0a2',hair:'#c9543a',shirt:'#e2a63c',pants:'#2f7c7a',wide:.92,eye:'#3f8a5a',h:'pony',lash:1,freck:1},
 june:{skin:'#e3b090',hair:'#b9b4b4',shirt:'#3f7f86',pants:'#39475e',wide:1,eye:'#4f7fa6',h:'long',lash:1},
 jean:{skin:'#e3b090',hair:'#b9b4b4',shirt:'#c0733c',pants:'#5a3f4a',wide:1,eye:'#4f7fa6',h:'pony',lash:1},
 earl:{skin:'#7d5240',hair:'#e6e2dc',shirt:'#6d7f58',pants:'#4f4536',wide:1,eye:'#3c2a1e',h:'tufts',specs:1,strap:'#8a6a42'},
 nico:{skin:'#d8a17c',hair:'#1f1b22',shirt:'#7a4f8f',pants:'#2c3346',wide:.9,eye:'#3c2a1e',h:'short'},
 gwen:{skin:'#dba585',hair:'#8a5a34',shirt:'#4f6f9e',pants:'#333a52',wide:.96,eye:'#5b7a4c',h:'wavy',lash:1},
 bell:{skin:'#8f5f45',hair:'#4a4348',shirt:'#a08a5c',pants:'#4a4238',wide:1.1,eye:'#3c2a1e',h:'short',specs:1,tie:1,stub:1},
 stranger:{skin:'#c99a80',hair:'#2a1c26',shirt:'#46607a',pants:'#2b3448',wide:.9,eye:'#ffb04a',h:'long',lash:1},
 buck:{skin:'#dca588',hair:'#6b5138',shirt:'#56704f',pants:'#4a3f34',wide:1.2,eye:'#5f7480',h:'cap',stub:1,cap:'#a04a34',cap2:'#bd6146'}
});
const LT=[{x:540,y:200,r:1300,c:[255,234,200],i:.75,g:1.35}],RM=[{dx:0,dy:5,c:[215,232,255],a:.55}];
function person(who,p={}){const s=.8,x=540,y=520,L=LOOKS[who],o={l:LT,rim:RM},B=(c,seed,f,q={})=>sheet({...o,...q,c,seed},g=>at(g,x,y,s,0,f)),pa=rgb(L.pants),hr=rgb(L.hair),j=p.leg||0;
 if(j){B(mul(pa,[220,220,225]),7,g=>taper(g,[[70,900],[150,1080],[240,1180],[330,1140]],132,62));B(rgb('#efe3d2'),3,g=>taper(g,[[330,1140],[376,1096]],60,46))}
 else{B(mul(pa,[220,220,225]),7,g=>taper(g,[[72,900],[120,1090],[86,1260],[150,1390]],132,62));B(rgb('#efe3d2'),3,g=>taper(g,[[150,1390],[214,1404]],60,46))}
 B(pa,8,g=>taper(g,[[-72,900],[-110,1090],[-70,1250],[-120,1380]],132,62));B(rgb('#efe3d2'),3,g=>taper(g,[[-120,1380],[-184,1398]],60,46));
 if(L.curl)B(mul(hr,[205,200,205]),3,g=>{for(let i=0;i<15;i++){const a=Math.PI*(.86+i*1.28/14);g.beginPath();g.arc(Math.cos(a)*142,-46+Math.sin(a)*168,58,0,7);g.fill()}});
 fig(x,y,s,who,{...o,...p});
 if(L.curl)B(hr,4,g=>{for(let i=0;i<8;i++){const a=Math.PI*(1.06+i*.88/7);g.beginPath();g.arc(Math.cos(a)*112,-66+Math.sin(a)*134,46,0,7);g.fill()}},{sh:8});
 if(L.freck){X.fillStyle='rgba(160,80,50,.5)';for(const[a,b]of[[-88,52],[-70,64],[-58,50],[88,52],[70,64],[58,50]]){X.beginPath();X.arc(x+a*s,y+b*s,4,0,7);X.fill()}}
 if(L.hat){B(rgb(L.hat),5,g=>{g.fill(crv([[-120,-150],[-112,-262],[0,-296],[112,-262],[120,-150],[0,-176]],true,.8))});B(mul(rgb(L.hat),[320,300,320]),6,g=>{g.beginPath();g.ellipse(0,-150,232,42,0,0,7);g.fill()},{sh:12});B(rgb('#c95a6a'),2,g=>{for(let i=0;i<5;i++){const a=i*1.256;g.beginPath();g.arc(92+Math.cos(a)*22,-196+Math.sin(a)*22,18,0,7);g.fill()}},{sh:6})}
 if(L.apron){B(rgb(L.apron),9,g=>g.fill(crv([[-96,430],[96,430],[130,600],[178,640],[176,930],[-176,930],[-178,640],[-130,600]],true,.35)),{sh:10});B(mul(rgb(L.apron),[225,215,205]),4,g=>rr(g,-80,690,160,110,16),{sh:5})}
 if(L.strap)B(rgb(L.strap),5,g=>{for(const f of[-1,1])taper(g,[[f*96*L.wide,300],[f*110*L.wide,600],[f*104*L.wide,900]],34,34)},{sh:6})}
// ---- houses. Drawn with the ground at y=1400.
const HL=[{x:300,y:600,r:1300,c:[190,205,255],i:.5,g:1.3}],HR=[{dx:3,dy:5,c:[190,210,255],a:.6}];
const pc=(c,f,o={})=>sheet({c:rgb(c),l:HL,rim:HR,sh:16,...o},f),win=(x,y,w,h,c=[255,206,120])=>{sheet({c:rgb('#2a2233'),sh:5,rim:[]},g=>rr(g,x-7,y-7,w+14,h+14,6));const k=X.createLinearGradient(0,y,0,y+h);k.addColorStop(0,css(mixc(c,[255,255,240],.45)));k.addColorStop(1,css(c));X.fillStyle=k;X.fillRect(x,y,w,h);X.fillStyle='#2a2233';X.fillRect(x+w/2-3,y,6,h);X.fillRect(x,y+h/2-3,w,6);glow(x+w/2,y+h/2,w*1.7,c,.38)};
const door=(x,w=84,h=170,c='#5a2f36')=>{pc(c,g=>rr(g,x-w/2,1400-h,w,h,10),{sh:7});X.fillStyle='#f6c453';X.beginPath();X.arc(x+w*.28,1400-h*.45,6,0,7);X.fill()},roof=(c,pts,o)=>pc(c,g=>g.fill(poly(pts)),{seed:5,...o});
const sign=(t,x,y,w,h,c,ink,fs)=>{pc(c,g=>rr(g,x-w/2,y-h/2,w,h,12),{sh:8});reset(X);X.font=`700 ${fs}px Georgia`;X.textAlign='center';X.textBaseline='middle';X.fillStyle=ink;X.fillText(t,x,y+2)};
const H_={
 dot(){pc('#4a3b52',g=>g.fillRect(700,960,56,150));pc('#b9565f',g=>rr(g,280,1100,520,300,14),{seed:3});roof('#3d3350',[[250,1110],[300,1040],[780,1040],[830,1110]]);win(320,1200,190,120);door(700);for(let i=0;i<7;i++)pc(i%2?'#f3e6cf':'#d8444f',g=>g.fill(crv([[296+i*36,1140],[332+i*36,1140],[332+i*36,1196],[314+i*36,1208],[296+i*36,1196]],true,.3)),{sh:5});sign('Eat',640,1006,200,92,'#f3e6cf','#a8323e',66)},
 theo(){pc('#3f8a86',g=>rr(g,360,1090,360,310,12),{seed:4});roof('#2c4a5e',[[330,1100],[390,1000],[690,1000],[750,1100]]);win(394,1180,150,110);door(640);pc('#1d1a26',g=>rr(g,440,760,170,250,24));X.fillStyle='#8fe3e8';X.fillRect(458,790,134,180);glow(525,880,230,[130,230,240],.4);reset(X);X.fillStyle='#17303c';X.beginPath();X.arc(500,860,9,0,7);X.arc(550,860,9,0,7);X.fill();X.strokeStyle='#17303c';X.lineWidth=8;X.lineCap='round';X.beginPath();X.arc(525,885,34,.3,2.84);X.stroke()},
 pepper(){pc('#e0a03a',g=>g.fillRect(410,880,260,520),{seed:6});roof('#b8432f',[[376,900],[540,690],[704,900]]);win(450,940,76,96);win(556,940,76,96);win(450,1100,76,96);win(556,1100,76,96);door(540,90,160,'#2f7c7a');const C=['#d8444f','#3f8a86','#f3e6cf','#7a4f8f'];for(const[x0,y0,x1,y1]of[[410,900,180,1250],[670,900,900,1250]]){X.strokeStyle='#d9cfc0';X.lineWidth=4;X.beginPath();X.moveTo(x0,y0);X.quadraticCurveTo((x0+x1)/2,(y0+y1)/2+60,x1,y1);X.stroke();for(let i=1;i<8;i++){const t=i/8,u=1-t,x=u*u*x0+2*u*t*(x0+x1)/2+t*t*x1,y=u*u*y0+2*u*t*((y0+y1)/2+60)+t*t*y1;pc(C[i%4],g=>g.fill(poly([[x-17,y],[x+17,y],[x,y+42]])),{sh:4,seed:i})}pc('#6b4a3a',g=>g.fillRect(x1-6,y1-10,12,160))}},
 sisters(){pc('#3f7f86',g=>g.fillRect(270,1060,270,340),{seed:3});pc('#c0733c',g=>g.fillRect(540,1060,270,340),{seed:8});roof('#3a3050',[[236,1076],[330,900],[540,900],[540,1076]]);roof('#57304a',[[540,1076],[540,900],[750,900],[844,1076]]);win(306,1120,90,90);win(684,1120,90,90);door(462,84,170,'#d9cfc0');door(618,84,170,'#3a2c44');for(const x of[398,682]){pc('#2a2233',g=>rr(g,x-9,1206,18,34,5),{sh:3});glow(x,1244,150,COLS.gold,.95,1,.7)}},
 earl(){pc('#7d8a66',g=>g.fillRect(240,1090,330,310),{seed:3});roof('#4b3b35',[[206,1104],[405,930],[604,1104]]);win(282,1150,90,90);door(480);pc('#d9cfc0',g=>g.fill(crv([[600,1290],[900,1280],[960,1262],[900,1390],[660,1396]],true,.35)),{seed:5});pc('#b8432f',g=>g.fill(crv([[612,1326],[930,1318],[900,1392],[660,1398]],true,.3)),{sh:4});pc('#6b4a3a',g=>g.fillRect(760,1010,12,290));pc('#f3e6cf',g=>g.fill(poly([[780,1030],[780,1250],[920,1250]])),{seed:2});pc('#e7b7a0',g=>g.fill(poly([[752,1060],[752,1250],[660,1250]])),{seed:4})},
 gwen(){pc('#6b86b4',g=>g.fillRect(310,1080,460,320),{seed:3});roof('#2f3554',[[280,1094],[540,930],[800,1094]]);win(350,1170,110,100);win(620,1170,110,100);door(540,90,170,'#3b2f48');pc('#f3e6cf',g=>rr(g,470,985,140,88,6),{sh:6});X.strokeStyle='#b8432f';X.lineWidth=7;X.lineJoin='round';X.beginPath();X.moveTo(474,990);X.lineTo(540,1036);X.lineTo(606,990);X.stroke();pc('#6b4a3a',g=>g.fillRect(842,1290,16,110));pc('#c8404a',g=>{rr(g,800,1220,100,80,34)})},
 stranger(){pc('#5a5470',g=>g.fillRect(380,1130,320,270),{seed:3});roof('#2d2740',[[346,1144],[540,960],[734,1144]]);win(420,1190,90,90,[255,178,70]);pc('#3a4c66',g=>{g.fill(crv([[416,1186],[458,1186],[448,1240],[420,1288]],true,.5));g.fill(crv([[514,1186],[472,1186],[482,1240],[510,1288]],true,.5))},{sh:4});door(620,80,160,'#33283e')},
 buck(){for(const x of[430,630])pc('#6b4a3a',g=>g.fillRect(x-14,1000,28,400));pc('#6b4a3a',g=>{for(let i=0;i<5;i++)g.fillRect(430,1060+i*74,200,12)},{sh:4});pc('#8a6a4a',g=>g.fillRect(370,800,320,210),{seed:3});roof('#a04a34',[[336,814],[530,670],[724,814]]);win(420,850,90,80);win(560,850,90,80);pc('#b9c3d0',g=>taper(g,[[690,900],[820,840]],34,56),{sh:6})},
 block(){pc('#3c3658',g=>g.fillRect(150,500,780,900),{seed:3});pc('#2a2640',g=>g.fillRect(126,470,828,48),{seed:6});pc('#4a4468',g=>{g.fillRect(700,360,110,120)},{seed:2});door(540,110,120,'#c8404a')}
};
// the two hills the town sits on, full width
H_.hillb=()=>pc('#33406a',g=>g.fill(crv([[-80,1150],[160,1070],[430,1120],[700,1060],[940,1110],[1160,1070],[1160,1700],[-80,1700]],true,.6)),{seed:4});
H_.hillf=()=>pc('#2b5358',g=>g.fill(crv([[-80,1110],[200,1150],[520,1080],[820,1140],[1160,1070],[1160,1700],[-80,1700]],true,.6)),{seed:9});
const ART={};for(const[k,p]of Object.entries({dot:{m:.6,brow:.3,arms:'hips'},rusty:{m:.3,brow:.6,arms:'shrug'},marlene:{m:.1,brow:.4,arms:'clap'},theo:{m:1.1,brow:.5,arms:'wave'},cal:{m:-.5,brow:-1,arms:'cross'},pepper:{m:1.4,brow:.7,arms:'up',leg:1},june:{m:-.1,brow:1,arms:'point'},jean:{m:-.3,brow:-.5,arms:'hips'},earl:{m:.5,brow:.5,leg:0},nico:{m:-.7,brow:1.3,arms:'up',o:1.1,leg:1},gwen:{m:-.4,brow:1,look:-8,arms:'clap'},bell:{m:.2,brow:.2,arms:'shrug'},stranger:{m:-.3,brow:1,o:0},buck:{m:-.3,brow:-.9,arms:'point',look:-8}}))ART[k]=[.56,()=>person(k,p)];
ART.stranger2=[.56,()=>{LOOKS.stranger.glow=1;person('stranger',{m:.35,brow:.5,o:1});LOOKS.stranger.glow=0}];
for(const k in H_)ART['h-'+k]=[k=='block'||k.startsWith('hill')?.9:.5,H_[k]];
function one(n){const[k,f]=ART[n];reset(X);X.clearRect(0,0,W,H);CAM={x:0,y:0,z:1,r:0};AMB=n.startsWith('h-')?[170,165,200]:[165,165,185];f();reset(X);const d=X.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2)if(d[(y*W+x)*4+3]>5){x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
 x0=Math.max(0,x0-3);y0=Math.max(0,y0-3);x1=Math.min(W,x1+4);y1=Math.min(n.startsWith('h-')?1402:H,y1+4);const w=Math.round((x1-x0)*k),h=Math.round((y1-y0)*k),c=mk(w,h);c.imageSmoothingQuality='high';c.drawImage(X.canvas,x0,y0,x1-x0,y1-y0,0,0,w,h);const ax=540,ay=n.startsWith('h-')?1400:520;return{m:[w,h,Math.round((ax-x0)*k),Math.round((ay-y0)*k),k],d:c.canvas.toDataURL('image/png')}}
