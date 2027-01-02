// Bakes every paper piece once, so a phone only has to move pictures around.
const OUT={};const clearAll=()=>{reset(X);X.clearRect(0,0,W,H);CAM={x:0,y:0,z:1,r:0};AMB=[150,152,180]};
// name, anchor x,y on the 1080x1920 sheet, draw scale k (px per world unit)
let ONLY=null;function bake(name,ax,ay,k,f,q=.74){if(ONLY&&!ONLY.test(name))return;clearAll();f();const d=X.getImageData(0,0,W,H).data;let x0=W,y0=H,x1=0,y1=0;for(let y=0;y<H;y+=2)for(let x=0;x<W;x+=2)if(d[(y*W+x)*4+3]>5){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
 x0=Math.max(0,x0-3);y0=Math.max(0,y0-3);x1=Math.min(W,x1+4);y1=Math.min(H,y1+4);const c=mk(x1-x0,y1-y0);c.drawImage(X.canvas,-x0,-y0);OUT[name]={m:[x1-x0,y1-y0,ax-x0,ay-y0,k],d:c.canvas.toDataURL('image/webp',q)}}
const WARM={c:[255,214,160]},COOL=[200,225,255];
const podL=[{x:540,y:300,r:1100,c:[255,236,205],i:.8,g:1.35}],podRim=[{dx:0,dy:5,c:[215,232,255],a:.6}];
function runBake(){
 // ---- far away
 bake('earth',540,560,.25,()=>{earth(540,1015,455,20,1);X.globalCompositeOperation='destination-in';const k=X.createLinearGradient(0,800,0,1000);k.addColorStop(0,'#000');k.addColorStop(1,'rgba(0,0,0,0)');X.fillStyle=k;X.fillRect(0,0,W,H);reset(X)},.86);
 bake('saucer',540,960,1,()=>{saucer(540,960,1.2,0,0,1)},.84);
 // ---- the pod, at half again life size so close-ups stay sharp
 bake('podback',540,960,.9,()=>{const s=.9,x=540,y=960;sheet({c:rgb('#53658e'),seed:4,rim:[{dx:3,dy:5,c:[200,225,255],a:.5}]},g=>at(g,x,y,s,0,g=>{rr(g,-262,-566,524,62,26);rr(g,-282,-520,564,66,20);rr(g,-282,498,564,62,20);rr(g,-250,548,500,64,28);rr(g,-70,-650,140,110,18)}));
  camT(X,1);X.translate(x,y);X.scale(s,s);const P=new Path2D();P.roundRect(-300,-456,600,956,90);X.fillStyle='rgba(8,14,30,.66)';X.fill(P);reset(X)});
 bake('podglass',540,960,.9,()=>{const s=.9;camT(X,1);X.translate(540,960);X.scale(s,s);const P=new Path2D();P.roundRect(-300,-456,600,956,90);const k=X.createLinearGradient(-320,0,320,0);k.addColorStop(0,'rgba(200,235,250,.32)');k.addColorStop(.13,'rgba(170,215,240,.07)');k.addColorStop(.85,'rgba(170,215,240,.04)');k.addColorStop(1,'rgba(210,240,250,.3)');X.fillStyle=k;X.fill(P);X.lineWidth=7;X.strokeStyle='rgba(210,235,245,.6)';X.stroke(P);X.lineCap='round';X.strokeStyle='rgba(255,255,255,.5)';X.lineWidth=17;X.beginPath();X.moveTo(-264,-330);X.lineTo(-264,300);X.stroke();X.lineWidth=7;X.beginPath();X.moveTo(-230,-330);X.lineTo(-230,-170);X.stroke();reset(X)});
 // ---- Lora adrift (anchor = her face)
 const fl=(n,p,t=1.1)=>bake(n,540,500,.9/.62,()=>floating(540,500,.9,t,{i:.6,c:COLS.gold,m:-.25,brow:.7,l:podL,rim:podRim,...p}));
 fl('lf',{o:.95});fl('lfs',{o:0,i:.5});fl('lfp',{o:.9,c:COLS.pink,m:.5,brow:.2,look:9,i:.7});fl('lfr',{o:1.1,c:COLS.red,m:-1,brow:1.5,i:.8},3.4);fl('lfrs',{o:0,c:COLS.red,m:-1,brow:1.2,i:.7},3.4);
 // ---- Kelly adrift, having the time of her life
 const kf=(n,p)=>bake(n,540,520,.8/.56,()=>{const s=.8,x=540,y=520,o={l:podL,rim:podRim},B=(c,seed,f)=>sheet({...o,c,seed},g=>at(g,x,y,s,.03,f));
  B(rgb('#3d5747'),7,g=>taper(g,[[62,900],[130,1080],[90,1260],[190,1380]],130,56));B(rgb('#f0e6d8'),3,g=>taper(g,[[190,1380],[250,1390]],60,46));B(rgb('#47644f'),8,g=>taper(g,[[-62,900],[-140,1060],[-240,1180],[-330,1130]],130,56));B(rgb('#f0e6d8'),3,g=>taper(g,[[-330,1130],[-372,1090]],60,46));
  fig(x,y,s,'kelly',{m:1.3,brow:-.4,arms:'wave',tilt:.06,...o,...p})});
 kf('kf',{});kf('kfo',{m:'o',brow:1.2,o:1.15,arms:'up'});
 // ---- the living room, behind the glass wall
 bake('room',540,960,.5,()=>{const r=rnd(5);AMB=[170,150,150];sheet({c:rgb('#6b4a44'),seed:3,sh:0,l:[{x:540,y:700,r:800,c:[255,200,130],i:.8,g:1.5}]},g=>g.fillRect(0,560,1080,640));
  for(let i=0;i<9;i++)sheet({c:rgb(i%2?'#5a3f42':'#76524a'),seed:i+4,sh:5,l:[{x:540,y:700,r:800,c:[255,200,130],i:.7,g:1.5}]},g=>rr(g,i*122-4,560,112,420,6));
  for(const[x,y,w]of[[130,660,110],[330,640,84],[760,640,84],[950,660,110]]){sheet({c:rgb('#2b2130'),seed:5,sh:8},g=>rr(g,x-w/2,y-34,w,68,8));X.fillStyle=css([120,210,240],.4);X.fillRect(x-w/2+7,y-27,w-14,54)}
  for(const x of[230,540,850]){sheet({c:rgb('#3a2a30'),seed:2,sh:6},g=>{g.fillRect(x-2,560,4,40);g.fill(poly([[x-40,636],[x+40,636],[x+22,598],[x-22,598]]))});glow(x,640,240,[255,196,110],.6,1,.3)}
  sheet({c:rgb('#8a3f48'),seed:6,sh:14,l:[{x:540,y:640,r:700,c:[255,200,130],i:.6,g:1.4}]},g=>{rr(g,60,860,420,190,40);rr(g,600,860,420,190,40)});
  sheet({c:rgb('#a04d54'),seed:8,sh:8,l:[{x:540,y:640,r:700,c:[255,200,130],i:.5,g:1.4}]},g=>{for(const x of[80,212,344,620,752,884])rr(g,x,930,120,110,24)});
  sheet({c:rgb('#3b2c38'),seed:9,sh:0},g=>g.fillRect(0,1040,1080,160))},.84);
 // the cast, standing at the glass
 const rl=[{x:540,y:-100,r:1500,c:[255,214,160],i:.55,g:1.3}],rr2=[{dx:0,dy:5,c:[255,216,160],a:.75}];
 const P=(n,who,p={},k=1)=>bake(n,540,430,.72,()=>fig(540,430,.72,who,{l:rl,rim:rr2,...p}));
 P('jonah','jonah',{m:.05,brow:.5,look:-4});P('jonahsmile','jonah',{m:1.3,brow:-.2});P('jonahshrug','jonah',{m:'t',brow:.4,arms:'shrug',look:-10,tilt:.04});
 P('trianna','trianna',{m:.1,brow:.3});P('triannajaw','trianna',{m:'o',brow:.9,o:1.15});P('triannamad','trianna',{m:'t',brow:-1.3,arms:'hips',look:8,tilt:-.05});P('triannasmile','trianna',{m:1.3,brow:-.1,arms:'hips'});
 P('howie','howie',{m:-.2,brow:-.2});P('howiejaw','howie',{m:'o',brow:.9,o:1.1});P('howiepoint','howie',{m:'t',brow:-.9,arms:'point',look:-8});
 P('ruby','ruby',{m:.15,brow:.2});P('rubyclap','ruby',{m:1.25,brow:-.2,arms:'clap'});
 P('spencer','spencer',{m:0});P('spencerup','spencer',{m:1.3,arms:'up'});P('alan','alan',{m:-.1,brow:.6});P('alanclap','alan',{m:1.2,arms:'clap'});
 // ---- Nete, made of light
 bake('nete',540,620,1,()=>{fig(540,620,1,'nete',{m:.35,brow:.1,l:[{x:540,y:200,r:1400,c:[255,255,255],i:.5}]});X.globalCompositeOperation='source-atop';X.globalCompositeOperation='color';X.fillStyle='rgb(60,190,235)';const a=mk();a.drawImage(X.canvas,0,0);X.fillRect(0,0,W,H);X.globalCompositeOperation='destination-in';X.drawImage(a.canvas,0,0);X.globalCompositeOperation='source-atop';X.fillStyle='rgba(110,225,255,.22)';X.fillRect(0,0,W,H);X.globalCompositeOperation='destination-out';for(let y=0;y<H;y+=9){X.fillStyle='rgba(0,0,0,.34)';X.fillRect(0,y,W,3)}const k=X.createLinearGradient(0,1000,0,1560);k.addColorStop(0,'rgba(0,0,0,0)');k.addColorStop(1,'rgba(0,0,0,1)');X.fillStyle=k;X.fillRect(0,1000,W,900);reset(X)});
 // ---- the two of them, close
 {const c=COLS.pink,LL=i=>[{x:330,y:900,r:1150,c,i,g:1.5}];
 bake('jprof',540,830,1,()=>profile(590,830,1,'jonah',{f:-1,tilt:.03,l:[{x:-60,y:900,r:1150,c,i:.9,g:1.5}],rim:[{dx:5,dy:1,c:[255,150,180],a:.9},{dx:-4,dy:4,c:[120,150,255],a:.35}]},1));
 bake('lprof',540,830,1,()=>profile(490,830,.96,'lora',{o:1,i:.85,c,tilt:-.05,m:.9,l:[{x:600,y:800,r:640,c,i:.5,g:1.35},{x:1200,y:200,r:1400,c:[130,140,255],i:.25}],rim:[{dx:4,dy:4,c:[130,160,255],a:.45}]},1));
 bake('lprofs',540,830,1,()=>profile(490,830,.96,'lora',{o:0,i:.85,c,tilt:-.05,m:.9,l:[{x:600,y:800,r:640,c,i:.4,g:1.35},{x:1200,y:200,r:1400,c:[130,140,255],i:.25}],rim:[{dx:4,dy:4,c:[130,160,255],a:.45}]},1))}
 // ---- her face, close
 const LC=(n,p)=>bake(n,540,760,1.45,()=>{AMB=p.amb||[110,100,130];lora(540,760,1.45,{i:.75,drift:.5,l:p.ll||[{x:540,y:100,r:1500,c:COLS.red,i:.55,g:1.4}],rim:[{dx:0,dy:6,c:p.rc||[255,120,90],a:.6}],...p},2)});
 LC('lc',{o:1.08,c:COLS.red,m:-1.05,brow:1.5});LC('lcs',{o:0,c:COLS.red,m:-1,brow:1.2});LC('lcd',{o:0,i:.85,c:COLS.amber,m:-.5,brow:.9,amb:[34,28,42],ll:[],rc:[150,70,50]});
 LC('lcg',{o:1.05,i:.7,c:[190,235,90],m:.35,brow:.8,amb:[120,112,140],ll:[{x:540,y:100,r:1500,c:[255,236,205],i:.5,g:1.3}],rc:[215,232,255]});LC('lcgs',{o:0,i:.7,c:[190,235,90],m:.2,brow:.6,amb:[120,112,140],ll:[{x:540,y:100,r:1500,c:[255,236,205],i:.5,g:1.3}],rc:[215,232,255]});
 // ---- the camera (its iris is drawn live)
 bake('lens',540,960,.8,()=>{AMB=[150,140,170];const c=['#2a2430','#3d3444','#1c1822','#4a2a34'];[620,530,440,350].forEach((r,i)=>sheet({c:rgb(c[i]),seed:i+2,rim:[{dx:0,dy:6,c:[255,150,130],a:.6}]},g=>{g.beginPath();g.arc(540,960,r*.8,0,TAU);g.moveTo(540+268*.8,960);g.arc(540,960,268*.8,0,TAU,true);g.fill('evenodd')}));X.lineCap='round';X.strokeStyle='rgba(255,255,255,.2)';X.lineWidth=16;X.beginPath();X.arc(540,960,320,3.5,4.3);X.stroke()});
 bake('blade',540,960,.8,()=>{AMB=[150,140,170];sheet({c:rgb('#33202a'),seed:5,sh:10,rim:[{dx:2,dy:4,c:[255,110,90],a:.5}]},g=>at(g,540,960,.8,0,g=>g.fill(poly([[0,-60],[330,-230],[330,150],[30,90]]))))});
 // ---- America, voting
 for(let j=0;j<3;j++)bake('phones'+j,540,960,.5,()=>{AMB=[130,110,130];const r=rnd(5+j*3);const it=[];for(let i=0;i<8;i++)it.push([40+i*145+(r()-.5)*50,960+(r()-.5)*90,(r()-.5)*.35,r()]);const s=.55;
  sheet({c:[rgb('#6d4630'),rgb('#a06a4c'),rgb('#4c2d3a')][j],seed:j+4,l:[{x:540,y:600,r:900,c:COLS.amber,i:.4}],rim:[{dx:0,dy:3,c:[255,190,130],a:.7}]},g=>it.forEach(([x,y,a])=>at(g,x,y,s,a,g=>{hand(g,0,0,1,0,.25,.55);taper(g,[[0,40],[10,300],[20,760]],84,130)})));
  sheet({c:rgb('#15121c'),seed:2,sh:9},g=>it.forEach(([x,y,a])=>at(g,x,y,s,a,g=>g.fill(crv([[-66,-250],[66,-250],[66,-30],[-66,-30]],true,.16)))));
  it.forEach(([x,y,a,v])=>{camT(X,1);X.translate(x,y);X.rotate(a);X.scale(s,s);const L=v>.5;X.fillStyle=L?'#ffd08a':'#8fd8a8';X.fillRect(-54,-236,108,190);X.save();X.beginPath();X.rect(-54,-236,108,190);X.clip();X.fillStyle='#1a0c16';X.beginPath();X.ellipse(0,-148,27,35,0,0,7);X.fill();X.beginPath();X.ellipse(0,-52,50,50,0,0,7);X.fill();if(L){rr(X,-36,-182,72,118,30);X.fillStyle='#ffe9b0';for(const f of[-1,1]){X.beginPath();X.arc(f*11,-147,6,0,7);X.fill()}}else{X.beginPath();X.fillStyle='#1a0c16';X.ellipse(0,-126,42,40,0,0,7);X.fill()}X.restore();reset(X);glow(x,y-78,110,L?COLS.gold:COLS.green,.3)})});
 // ---- some monster on TV
 bake('wall',540,960,1,()=>{const w=words;words=()=>{};wall(6);words=w},.72);
 bake('domino',540,960,1,()=>{AMB=[190,180,200];sheet({c:rgb('#e9dcc4'),seed:5,sh:20,rim:[{dx:4,dy:4,c:[255,240,214],a:.8}]},g=>rr(g,470,690,140,270,16));sheet({c:rgb('#2a2030'),seed:5,sh:0},g=>{g.fillRect(490,821,100,6);for(const[x,y]of[[510,730],[570,790],[540,760],[510,860],[570,860],[510,920],[570,920]]){g.beginPath();g.arc(x,y,12,0,7);g.fill()}})});
 bake('rubysit',540,430,.72,()=>fig(540,430,.72,'ruby',{m:.7,brow:-.3,arms:'cross',tilt:.05,look:8,l:rl,rim:rr2}));
 return Object.keys(OUT)}
