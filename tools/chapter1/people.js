// The rest of the cast, front-facing, in the same cut paper as Lora in the trailer.
const LOOKS={
 jonah:{skin:'#d39b77',hair:'#4a3022',shirt:'#4d6b57',wide:1.18,beard:1,eye:'#4f8fd6',h:'short'},
 kelly:{skin:'#e3ab86',hair:'#7a3626',shirt:'#4d6b57',wide:.94,eye:'#6b4a2c',h:'wavy',lash:1},
 trianna:{skin:'#b57a55',hair:'#2b1d22',shirt:'#4d6b57',wide:.92,eye:'#3c2a1e',h:'pony',lash:1},
 howie:{skin:'#dba283',hair:'#8d8a88',shirt:'#4d6b57',wide:1.24,stub:1,eye:'#5f7480',h:'cap'},
 ruby:{skin:'#8a5840',hair:'#31201f',shirt:'#38456f',wide:1.06,eye:'#ffb04a',h:'long',lash:1,glow:1},
 spencer:{skin:'#c98e6b',hair:'#2a2224',shirt:'#38456f',wide:1,eye:'#333',h:'helmet'},
 alan:{skin:'#e6bda0',hair:'#c9c6c2',shirt:'#38456f',wide:.98,eye:'#6b7f8c',h:'tufts',specs:1},
 nete:{skin:'#a8734f',hair:'#2a272c',shirt:'#2c3a68',wide:1.12,eye:'#3c2a1e',h:'short',beard:1,tie:1}};
// p: m mouth (-1 sad, 0, 1 smile, 1.4 big grin, 'o' = jaw dropped), brow, look, ly, tilt, arms: cross|up|clap|point|down, o lids
function fig(x,y,s,who,p={}){const L=LOOKS[who],q={o:.95,m:0,brow:0,look:0,ly:0,tilt:0,arms:'',l:[],rim:[],...p},k=L.wide;
 const b={l:q.l,rim:q.rim,sh:22*s+6},sk=rgb(L.skin),hr=rgb(L.hair),st=rgb(L.shirt),R=(g,f)=>at(g,x,y,s,q.tilt,f),B=(c,f,o={})=>sheet({...b,c,...o},g=>at(g,x,y,s,q.tilt*.25,f)),F=(c,f,o={})=>sheet({...b,c,...o},g=>R(g,f));
 // hair behind
 if(L.h=='wavy')F(mul(hr,[190,180,175]),g=>{g.fill(crv([[-130,-130],[-70,-236],[20,-252],[110,-216],[160,-110],[176,10],[214,120],[196,230],[228,330],[170,420],[60,380],[-60,380],[-170,420],[-226,330],[-192,230],[-216,120],[-172,10]]))},{seed:3});
 if(L.h=='long')F(mul(hr,[200,190,190]),g=>{g.fill(crv([[-130,-130],[-70,-232],[20,-244],[110,-210],[152,-110],[166,20],[172,240],[150,420],[-150,420],[-172,240],[-166,20]]))},{seed:3});
 if(L.h=='pony')F(mul(hr,[200,190,190]),g=>{taper(g,[[30,-220],[150,-290],[226,-190],[214,10],[240,170],[206,300]],70,24)},{seed:3});
 // body
 B(st,g=>{g.fill(crv([[-70*k,240],[-170*k,280],[-242*k,350],[-262*k,480],[-214*k,760],[-206*k,1060],[206*k,1060],[214*k,760],[262*k,480],[242*k,350],[170*k,280],[70*k,240]]))},{seed:5});
 B(mul(sk,[205,190,190]),g=>{const w=k>1.1?66:50;g.fill(crv([[-w,110],[-w+2,226],[-w-16,264],[0,312],[w+16,264],[w-2,226],[w,110]]))},{seed:6,sh:8});
 if(L.tie){B(rgb('#e9eef6'),g=>g.fill(poly([[-70,262],[0,470],[70,262],[0,316]])),{seed:9,sh:6});B(rgb('#15131c'),g=>g.fill(poly([[-22,306],[22,306],[14,340],[34,600],[0,650],[-34,600],[-14,340]])),{seed:2,sh:6});B(mul(st,[190,190,200]),g=>{g.fill(poly([[-84,250],[-150,330],[-30,640],[0,520]]));g.fill(poly([[84,250],[150,330],[30,640],[0,520]]))},{seed:8,sh:8})}
 else{B(mul(st,[335,335,335]),g=>taper(g,[[-84,246],[-48,300],[0,320],[48,300],[84,246]],22,22),{seed:8,sh:8});
  B(mul(st,[300,300,300]),g=>{if(L.shirt=='#4d6b57')g.fill(crv([[84*k,420],[120*k,408],[156*k,420],[152*k,470],[120*k,500],[88*k,470]],true,.4));else g.fill(poly([[120*k,404],[160*k,486],[80*k,486]]))},{seed:4,sh:5})}
 // ears, face
 if(!['long','wavy','helmet'].includes(L.h))F(mul(sk,[225,205,200]),g=>{for(const f of[-1,1]){g.beginPath();g.ellipse(f*(k>1.1?138:128),10,20,34,0,0,7);g.fill()}},{seed:12,sh:6});
 const J=k>1.1?16:0;
 F(sk,g=>g.fill(crv([[0,-195],[90,-168],[128+J*.5,-85],[131+J*.6,16],[112+J,110],[58+J,182],[0,204],[-58-J,182],[-112-J,110],[-131-J*.6,16],[-128-J*.5,-85],[-90,-168]])),{seed:2});
 if(L.beard){F(hr,g=>{const P=new Path2D();P.addPath(crv([[-141,0],[-146,90],[-112,176],[-50,232],[0,242],[50,232],[112,176],[146,90],[141,0],[116,56],[84,84],[40,94],[0,98],[-40,94],[-84,84],[-116,56]],true,.9));g.fill(P)},{seed:9,sh:9});if(who=='nete')F(rgb('#8f8d94'),g=>{taper(g,[[-30,196],[-26,226]],26,10);taper(g,[[26,200],[22,226]],22,10)},{seed:4,sh:0,a:.6})}
 if(L.stub)F(mul(sk,[200,190,192]),g=>g.fill(crv([[-136,30],[-132,110],[-74,186],[0,206],[74,186],[132,110],[136,30],[90,88],[0,96],[-90,88]],true,.9)),{seed:9,sh:0,a:.6,rim:[]});
 // features
 camT(X,1);X.translate(x,y);X.rotate(q.tilt);X.scale(s,s);X.lineCap='round';
 if(!L.beard)for(const f of[-1,1]){const c=X.createRadialGradient(f*82,78,0,f*82,78,42);c.addColorStop(0,'rgba(216,80,76,.3)');c.addColorStop(1,'rgba(216,80,76,0)');X.fillStyle=c;X.fillRect(f*82-45,32,90,92)}
 X.strokeStyle='rgba(80,28,30,.62)';X.lineWidth=5.5;X.beginPath();X.moveTo(-12,82);X.quadraticCurveTo(0,92,13,81);X.stroke();X.globalAlpha=.3;X.lineWidth=4;X.beginPath();X.moveTo(-9,22);X.quadraticCurveTo(-16,58,-12,78);X.stroke();X.globalAlpha=1;
 const my=136,dark='rgba(70,18,26,.92)';
 if(q.m==='o'){X.fillStyle='#3a101a';X.beginPath();X.ellipse(0,my+20,27,42,0,0,7);X.fill();X.fillStyle='#c65a62';X.beginPath();X.ellipse(0,my+46,17,11,0,0,7);X.fill();X.strokeStyle='rgba(176,70,70,.9)';X.lineWidth=7;X.beginPath();X.ellipse(0,my+20,28,43,0,0,7);X.stroke()}
 else if(q.m==='t'){X.fillStyle='#3a101a';X.beginPath();X.ellipse(0,my+4,32,18,0,0,7);X.fill();X.fillStyle='#fff3df';X.fillRect(-22,my-12,44,9);X.strokeStyle='rgba(150,56,60,.9)';X.lineWidth=7;X.beginPath();X.ellipse(0,my+4,33,19,0,0,7);X.stroke()}
 else if(q.m>.8){const w=40+(q.m-.8)*26,h=26+(q.m-.8)*34;X.fillStyle='#4a1420';X.beginPath();X.moveTo(-w,my-14);X.quadraticCurveTo(0,my+4,w,my-14);X.bezierCurveTo(w*.8,my+h,-w*.8,my+h,-w,my-14);X.fill();X.save();X.clip();X.fillStyle='#fff6e6';X.fillRect(-w,my-20,w*2,26);X.fillStyle='#d8606a';X.beginPath();X.ellipse(0,my+h,w*.6,13,0,0,7);X.fill();X.restore();X.strokeStyle=dark;X.lineWidth=5;X.beginPath();X.moveTo(-w-6,my-18);X.quadraticCurveTo(0,my+6,w+6,my-18);X.stroke()}
 else{const d=q.m*13;X.fillStyle=L.lash?'rgba(168,50,62,.95)':'rgba(146,66,60,.85)';X.beginPath();X.moveTo(-34,my-d);X.bezierCurveTo(-16,my-12,-7,my-11,0,my-6);X.bezierCurveTo(7,my-11,16,my-12,34,my-d);X.quadraticCurveTo(0,my+19+d,-34,my-d);X.fill();X.strokeStyle=dark;X.lineWidth=4;X.beginPath();X.moveTo(-37,my-d);X.quadraticCurveTo(0,my+2+d,37,my-d);X.stroke()}
 // eyes
 if(L.h!='helmet')for(const f of[-1,1]){const ex=f*54,ey=10,o=q.o;X.save();X.translate(ex,ey);X.scale(f,1);const up=mix(7,-27,o),P=new Path2D();P.moveTo(-36,6);P.bezierCurveTo(-24,up*1.25,18,up*1.35,38,1);P.bezierCurveTo(22,18,-14,22,-36,6);P.closePath();
  if(o>.06){X.save();X.clip(P);X.fillStyle=L.glow?'#ffdca6':'#f3ece4';X.fillRect(-50,-50,100,100);const lx=q.look*f,ly=q.ly-2;X.fillStyle=L.eye;X.beginPath();X.arc(lx,ly,18,0,7);X.fill();X.fillStyle=L.glow?'#fff6e2':'#120d14';X.beginPath();X.arc(lx,ly,9,0,7);X.fill();if(!L.glow){X.fillStyle='rgba(255,255,255,.9)';X.beginPath();X.arc(lx-6*f,ly-7,4.5,0,7);X.fill()}const g=X.createLinearGradient(0,up,0,up+16);g.addColorStop(0,'rgba(20,6,14,.5)');g.addColorStop(1,'rgba(20,6,14,0)');X.fillStyle=g;X.fillRect(-50,-50,100,100);X.restore()}
  X.fillStyle='rgba(30,12,18,.95)';X.beginPath();X.moveTo(-38,7);X.bezierCurveTo(-24,up*1.25-1,18,up*1.35-1,41,0);X.bezierCurveTo(18,up*1.35-9,-24,up*1.25-7,-38,7);X.fill();
  if(L.lash){X.strokeStyle='rgba(30,12,18,.95)';X.lineWidth=4;for(const a of[36,29]){const yy=mix(5,-6-(36-a)*.9,o);X.beginPath();X.moveTo(a,yy);X.quadraticCurveTo(a+8,yy-3,a+13,yy-10);X.stroke()}}X.restore()}
 reset(X);
 // brows
 if(L.h!='helmet')F(mul(hr,L.h=='cap'||L.h=='tufts'?[200,200,200]:[225,215,210]),g=>{for(const f of[-1,1]){const z=q.brow*14;taper(g,[[f*22,-34-z],[f*54,-50-z*.1],[f*94,-36+z*.7]],L.lash?12:17,6)}},{seed:1,sh:4,sy:2});
 // hair in front
 if(L.h=='short')F(hr,g=>{g.fill(crv([[-142,-20],[-152,-120],[-112,-216],[-20,-252],[84,-238],[146,-160],[150,-60],[142,-10],[124,-60],[112,-118],[60,-146],[-10,-140],[-70,-152],[-112,-112],[-124,-60]],true,.8))},{seed:4});
 if(L.h=='wavy'){F(hr,g=>{for(const f of[-1,1])g.fill(crv([[f*-4,-246],[f*78,-240],[f*146,-160],[f*164,-40],[f*196,70],[f*178,180],[f*206,280],[f*168,370],[f*132,300],[f*150,200],[f*128,110],[f*138,10],[f*116,-70],[f*70,-134],[f*12,-176]]))},{seed:4})}
 if(L.h=='long'){F(hr,g=>{g.fill(crv([[30,-244],[-60,-236],[-136,-160],[-158,-30],[-164,140],[-170,330],[-136,390],[-126,200],[-128,40],[-112,-60],[-50,-120],[40,-176]]));g.fill(crv([[20,-244],[96,-226],[150,-130],[160,20],[166,200],[170,340],[138,390],[128,200],[130,20],[112,-80],[70,-140],[28,-176]]))},{seed:4})}
 if(L.h=='pony')F(hr,g=>{g.fill(crv([[-138,20],[-150,-100],[-106,-212],[0,-246],[106,-212],[150,-100],[138,20],[126,-50],[96,-120],[30,-156],[-50,-150],[-104,-110],[-126,-50]],true,.8));g.beginPath();g.arc(36,-238,36,0,7);g.fill()},{seed:4});
 if(L.h=='cap'){F(hr,g=>{for(const f of[-1,1])taper(g,[[f*142,-60],[f*140,16]],22,12)},{seed:4,sh:4});F(rgb('#2f4a3d'),g=>g.fill(crv([[-146,-70],[-142,-176],[-70,-248],[20,-256],[106,-220],[150,-130],[148,-70],[0,-104]],true,.8)),{seed:7});F(rgb('#3d5f4e'),g=>g.fill(crv([[-154,-64],[-110,-112],[0,-126],[110,-112],[154,-64],[176,-46],[90,-66],[0,-72],[-90,-66],[-176,-46]],true,.8)),{seed:3})}
 if(L.h=='tufts')F(hr,g=>{for(const f of[-1,1])g.fill(crv([[f*126,-130],[f*176,-120],[f*196,-60],[f*170,-10],[f*182,30],[f*140,40],[f*130,-20]]));taper(g,[[-40,-196],[0,-222],[46,-204]],20,8)},{seed:4});
 if(L.h=='helmet'){F(hr,g=>g.fill(crv([[-146,-10],[-150,-130],[-90,-232],[0,-254],[90,-232],[150,-130],[146,-10],[110,-90],[0,-120],[-110,-90]])),{seed:4});F(rgb('#dfe5ee'),g=>rr(g,-156,-62,312,128,46),{seed:6});F(rgb('#223a63'),g=>rr(g,-134,-44,268,90,36),{seed:3,sh:4,l:[{x:x-60*s,y:y-20*s,r:170*s,c:[120,220,255],i:.9,g:3}]})}
 if(L.specs){camT(X,1);X.translate(x,y);X.rotate(q.tilt);X.scale(s,s);X.strokeStyle='rgba(30,26,40,.95)';X.lineWidth=8;for(const f of[-1,1]){X.beginPath();X.roundRect(f*56-44,-30,88,76,30);X.stroke()}X.beginPath();X.moveTo(-12,0);X.quadraticCurveTo(0,-8,12,0);X.stroke();reset(X)}
 if(L.glow)for(const f of[-1,1])glow(x+f*54*s,y+10*s,150*s,COLS.gold,.5,1,.3);
 // arms
 if(!q.arms)for(const f of[-1,1])B(mul(st,[225,225,232]),g=>taper(g,[[f*212*k,385],[f*262*k,620],[f*236*k,900]],112,80),{seed:7+f});
 const arm=(pts,hx,hy,hr2,f,cu=.1,hs=.72)=>{B(sk,g=>hand(g,hx,hy,[f*hs,hs],hr2,.9,cu),{seed:10,sh:10});B(mul(st,[235,235,240]),g=>taper(g,pts,118,68),{seed:6})};
 if(q.arms=='up')for(const f of[-1,1])arm([[f*200*k,370],[f*330,300],[f*330,90]],f*330,20,f*.12,f);
 if(q.arms=='wave'){arm([[200*k,370],[344,330],[340,110]],342,36,.2,1);arm([[-200*k,370],[-320,560],[-190,700]],-150,716,1.2,-1,.6)}
 if(q.arms=='clap'){arm([[-200*k,380],[-250,620],[-60,520]],-16,470,.25,1,.2);arm([[200*k,380],[250,620],[70,530]],24,476,-.25,-1,.2)}
 if(q.arms=='cross'){B(mul(st,[225,225,230]),g=>{taper(g,[[-214*k,400],[-250*k,600],[-40,600],[150,540]],116,84);},{seed:6});B(mul(st,[250,250,255]),g=>{taper(g,[[214*k,400],[250*k,610],[40,640],[-150,570]],116,84)},{seed:7});B(sk,g=>{for(let i=0;i<4;i++)taper(g,[[-150,540+i*24],[-206,534+i*24]],27,22)},{seed:8,sh:8})}
 if(q.arms=='point'){B(sk,g=>at(g,-400,300,[1,1],-1.25,g=>{taper(g,[[0,30],[0,-40]],64,58);taper(g,[[-16,-50],[-20,-140]],28,20);for(let i=0;i<3;i++)taper(g,[[6+i*16,-60],[10+i*16,-92],[6+i*15,-62]],26,22)}),{seed:9});B(mul(st,[240,240,245]),g=>taper(g,[[-206*k,372],[-300,420],[-370,316]],118,74),{seed:6})}
 if(q.arms=='hips')for(const f of[-1,1])arm([[f*206*k,380],[f*350,560],[f*226,720]],f*190,740,f*-2.2,f,.6);
 if(q.arms=='shrug')for(const f of[-1,1])arm([[f*206*k,370],[f*300,580],[f*410,470]],f*446,410,f*.7,f,.05);
}
