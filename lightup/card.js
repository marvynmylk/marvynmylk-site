/* The collectible postcards: "Greetings from CULLMAN", one per county, drawn in the browser. drawCard(ctx, county, x, y, width, pieces won 0-5) */
(()=>{
const PAL=[['#f6b73c','#e4572e','#17758f','#0e3b52','#fff3d6'],['#f28a6a','#c8324a','#2a8c7f','#173f4f','#fff0dc'],['#8fd0d6','#e8503a','#f2b632','#1b3a5b','#fff7e3'],['#f7c9a0','#d6433b','#3d7f5e','#3a2450','#fff4e0'],['#f9d55c','#2f6db5','#d9442f','#23264f','#fff8e1']];
const W=1200,H=780,poly=(g,c,p)=>{g.fillStyle=c;g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fill()},hill=(g,c,y,a,f,o)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=12)g.lineTo(x,y+Math.sin(x*f+o)*a+Math.sin(x*f*2.3+o*2)*a*.35);g.lineTo(W,H);g.fill()};
const pine=(g,c,x,y,s)=>{for(let i=0;i<3;i++)poly(g,c,[[x-(34-i*8)*s,y-i*34*s],[x+(34-i*8)*s,y-i*34*s],[x,y-(70+i*34)*s]]);g.fillRect(x-5*s,y,10*s,18*s)},house=(g,c,d,x,y,s)=>{g.fillStyle=c;g.fillRect(x,y-60*s,90*s,60*s);poly(g,d,[[x-12*s,y-58*s],[x+45*s,y-104*s],[x+102*s,y-58*s]]);g.fillStyle='#ffe28a';g.fillRect(x+16*s,y-42*s,20*s,22*s);g.fillRect(x+54*s,y-42*s,20*s,22*s)};
// every scene fills 1200 by 780, horizon near 430
const S={
lake(g,p){hill(g,p[2],380,46,.006,1);hill(g,p[3],450,30,.009,3);g.fillStyle='#5fb7c9';g.fillRect(0,500,W,280);g.fillStyle='rgba(255,255,255,.55)';for(let i=0;i<22;i++)g.fillRect((i*211)%W,520+i*12,70+i*5,4);for(const[x,s]of[[60,1.5],[150,1.1],[1030,1.3],[1130,1.7]])pine(g,p[3],x,560,s);poly(g,p[4],[[600,560],[600,440],[690,560]]);poly(g,p[1],[[560,570],[720,570],[690,600],[590,600]])},
pines(g,p){hill(g,p[2],420,30,.007,2);for(let i=0;i<17;i++)pine(g,i%2?p[2]:p[3],i*76,520+(i%3)*18,1.5+(i%4)*.25);hill(g,'#c9a25a',560,12,.008,1);poly(g,p[4],[[560,780],[640,780],[612,560],[598,560]]);hill(g,'rgba(0,0,0,0)',780,0,1,0)},
farm(g,p){hill(g,p[2],430,16,.006,1);g.fillStyle='#8a5a36';g.fillRect(0,460,W,320);for(let i=-9;i<10;i++)poly(g,i%2?'#4f8a4a':'#74a84f',[[600+i*16,460],[600+(i+1)*16,460],[600+(i+1)*190,780],[600+i*190,780]]);g.fillStyle=p[1];g.fillRect(820,350,150,120);poly(g,p[3],[[800,355],[840,296],[950,296],[990,355]]);g.fillStyle=p[4];g.fillRect(872,400,46,70);g.fillStyle='#cfd6d8';g.fillRect(1000,290,60,180);g.beginPath();g.arc(1030,290,30,Math.PI,0);g.fill()},
bridge(g,p){hill(g,p[2],440,20,.008,2);g.fillStyle='#4aa3b8';g.fillRect(0,500,W,280);g.fillStyle='rgba(255,255,255,.45)';for(let i=0;i<20;i++)g.fillRect((i*257)%W,530+i*12,90,4);g.strokeStyle=p[3];g.lineWidth=18;g.beginPath();g.arc(600,560,330,Math.PI*1.08,Math.PI*1.92);g.stroke();g.lineWidth=7;for(let x=310;x<900;x+=58){const y=560-Math.sqrt(Math.max(0,330*330-(x-600)**2));g.beginPath();g.moveTo(x,y);g.lineTo(x,480);g.stroke()}g.fillStyle=p[1];g.fillRect(0,474,W,24);g.fillStyle=p[3];g.fillRect(250,498,46,120);g.fillRect(904,498,46,120)},
beach(g,p){g.fillStyle='#38a6b8';g.fillRect(0,420,W,200);g.fillStyle='#8fdce0';g.fillRect(0,560,W,50);hill(g,'#fbe6b8',620,14,.007,1);g.fillStyle='rgba(255,255,255,.8)';for(let i=0;i<9;i++)g.fillRect(i*140,572+(i%3)*8,90,6);g.fillStyle='#8a5a36';g.fillRect(884,480,12,200);g.fillStyle=p[1];g.beginPath();g.arc(890,500,130,Math.PI,0);g.fill();poly(g,p[4],[[850,500],[930,500],[890,370]]);poly(g,p[4],[[260,500],[260,360],[360,500]]);poly(g,p[1],[[210,510],[380,510],[340,545],[240,545]])},
city(g,p){hill(g,p[2],470,10,.006,2);for(let i=0;i<14;i++){const h=70+((i*83)%130);g.fillStyle=i%3?p[3]:p[2];g.fillRect(i*88,560-h,80,h+220);g.fillStyle='#ffe28a';for(let a=0;a<3;a++)for(let b=0;b<h/36-1;b++)if((a+b*2+i)%3)g.fillRect(i*88+12+a*22,576-h+b*36,12,18)}g.fillStyle='#3a3f4a';g.fillRect(0,640,W,140);g.fillStyle=p[4];for(let i=0;i<8;i++)g.fillRect(i*160+20,704,90,10)},
rocket(g,p){hill(g,p[2],480,18,.006,2);hill(g,p[3],560,10,.008,1);for(const[x,s]of[[600,1.25],[300,.8],[900,.8]]){g.save();g.translate(x,600);g.scale(s,s);g.fillStyle='#fdfdf8';g.fillRect(-26,-330,52,330);poly(g,p[1],[[-26,-330],[26,-330],[0,-420]]);g.fillStyle='#1b1d28';g.fillRect(-26,-240,52,18);g.fillRect(-26,-120,26,50);poly(g,p[1],[[-26,-70],[-66,0],[-26,0]]);poly(g,p[1],[[26,-70],[66,0],[26,0]]);g.restore()}},
furnace(g,p){hill(g,p[2],450,26,.005,2);g.fillStyle=p[3];for(const[x,w,h]of[[240,90,330],[380,60,410],[520,130,280],[720,60,430],[840,100,320]]){g.fillRect(x,600-h,w,h);g.fillRect(x-10,600-h,w+20,20)}g.fillRect(160,500,860,180);g.fillStyle='#ffb52e';for(let i=0;i<11;i++)g.fillRect(200+i*74,540,40,60);g.fillStyle='rgba(255,255,255,.55)';for(const[x,y,r]of[[410,160,44],[460,120,58],[750,140,48],[806,96,64]]){g.beginPath();g.arc(x,y,r,0,7);g.fill()}hill(g,p[1],660,10,.008,1)}
};
const names=Object.keys(LU.c),off=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const jag=(i)=>{const x=i*W/5,p=[];for(let y=0;y<=H;y+=26)p.push([i==0?-9:i==5?W+9:x+Math.sin(y*.05+i*3)*16+((y*7+i*13)%11),y]);return p};
const full={};
function card(n){if(full[n])return full[n];const c=off(W,H),g=c.getContext('2d'),q=LU.c[n],p=PAL[names.indexOf(n)%5],scn=off(W,H),s=scn.getContext('2d');
 const sky=s.createLinearGradient(0,0,0,460);sky.addColorStop(0,p[2]);sky.addColorStop(.55,p[0]);sky.addColorStop(1,p[4]);s.fillStyle=sky;s.fillRect(0,0,W,H);s.fillStyle='rgba(255,255,255,.22)';for(let i=0;i<18;i++){const a=i*Math.PI/18*2;s.beginPath();s.moveTo(600,430);s.arc(600,430,1000,a,a+Math.PI/18);s.fill()}s.fillStyle=p[4];s.beginPath();s.arc(600,400,96,0,7);s.fill();S[q.sc](s,p);
 g.fillStyle=p[4];g.fillRect(0,0,W,H);g.save();g.beginPath();g.rect(30,30,W-60,H-60);g.clip();g.drawImage(scn,0,0);
 // big letters, each one a window onto the scene
 const t=n.toUpperCase();g.font='400 300px "Alfa Slab One"';const k=Math.min(1050/g.measureText(t).width,1.06),sz=300*k,ys=Math.min(1.75,Math.max(1,250/(sz*.72))),y=H*.56;
 const L=off(W,H),l=L.getContext('2d');const put=(g,dx,dy,f)=>{g.save();g.translate(600+dx,y+dy);g.scale(1,ys);g.textAlign='center';g.textBaseline='middle';g.font=`400 ${sz}px "Alfa Slab One"`;f(g);g.restore()};
 for(let i=22;i>0;i--)put(g,i,i,g=>{g.lineJoin='round';g.lineWidth=20;g.strokeStyle=g.fillStyle=p[3];g.strokeText(t,0,0)});
 put(g,0,0,g=>{g.lineJoin='round';g.lineWidth=20;g.strokeStyle='#fff';g.strokeText(t,0,0)});
 put(l,0,0,g=>{g.fillStyle='#000';g.fillText(t,0,0)});l.globalCompositeOperation='source-in';const gr=l.createLinearGradient(0,y-160,0,y+170);gr.addColorStop(0,p[1]);gr.addColorStop(.5,p[1]);gr.addColorStop(.52,p[3]);gr.addColorStop(1,p[2]);l.fillStyle=gr;l.fillRect(0,0,W,H);l.globalCompositeOperation='source-atop';l.globalAlpha=.3;l.drawImage(scn,0,y-330,W,H*.86);l.globalAlpha=1;g.drawImage(L,0,0);
 const line=(t,x,y,f,c,o,al='left')=>{g.font=f;g.textAlign=al;g.textBaseline='alphabetic';g.lineJoin='round';g.lineWidth=12;g.strokeStyle=o;g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)};
 g.save();g.translate(78,196);g.rotate(-.07);line('Greetings from',0,0,'400 118px Yellowtail','#fff',p[3]);g.restore();
 line('County, Alabama',1122,704,'400 84px Yellowtail','#fff',p[3],'right');
 // county seat and the number on the license plate
 g.fillStyle=p[4];g.beginPath();g.roundRect(70,628,g.measureText('').width+190,86,12);g.fill();g.fillStyle=p[3];g.textAlign='center';g.font='400 42px "Alfa Slab One"';g.fillText('Tag '+q.tag,165,688);
 g.restore();
 // linen
 g.globalAlpha=.07;for(let i=0;i<W;i+=5){g.fillStyle=i%10?'#000':'#fff';g.fillRect(i,0,2,H)}for(let i=0;i<H;i+=5){g.fillStyle=i%10?'#000':'#fff';g.fillRect(0,i,W,2)}g.globalAlpha=1;return full[n]=c}
window.cardRatio=H/W;window.cardFresh=()=>{for(const k in full)delete full[k]};
window.drawCard=(g,n,x,y,w,won=5,part=1)=>{const s=w/W;g.save();g.translate(x,y);g.scale(s,s);g.beginPath();g.roundRect(0,0,W,H,14);g.clip();g.fillStyle='#e9dcc0';g.fillRect(0,0,W,H);
 if(won<5){g.strokeStyle='rgba(60,45,30,.22)';g.lineWidth=4;g.strokeRect(1010,50,130,160);for(let i=0;i<4;i++){g.beginPath();g.moveTo(690,380+i*76);g.lineTo(1130,380+i*76);g.stroke()}g.beginPath();g.moveTo(640,60);g.lineTo(640,720);g.stroke();g.fillStyle='rgba(60,45,30,.4)';g.font='400 76px Yellowtail';g.textAlign='left';g.fillText(n+' County',70,180)}
 if(won){g.save();if(won<5){g.beginPath();[...jag(0),...jag(won).reverse()].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=18;g.fillStyle='#fff';g.fill();g.shadowColor='transparent';g.clip();}g.drawImage(card(n),0,0);g.restore();
  if(part<1){g.globalAlpha=1-part;g.fillStyle='#fffbe8';g.beginPath();[...jag(won-1),...jag(won).reverse()].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.fill();g.globalAlpha=1}}
 g.restore()};
})();
