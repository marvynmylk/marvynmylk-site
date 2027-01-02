// Cut paper lit from behind. Every sheet is a real layer: color, fiber, shadow, and a lit edge.
const W=1080,H=1920;
const mk=(w=W,h=H)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c.getContext('2d',{willReadFrequently:false})};
let X=document.getElementById('c').getContext('2d');const ROOT=X;
const A=mk(),B=mk(),SM=mk(270,480),SM2=mk(270,480);
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),S=(x,a=0,b=1)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const back=x=>{x=cl(x);const c=1.5;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2)};
const rgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),css=(c,a=1)=>`rgba(${c.map(v=>cl(v,0,255)|0).join()},${a})`;
const mul=(a,b,g=1)=>a.map((v,i)=>v*b[i]/255*g),mixc=(a,b,t)=>a.map((v,i)=>mix(v,b[i],t));
const rnd=s=>{let a=s*1831565813|0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const ns=(t,s=0)=>Math.sin(t*1.3+s)*.5+Math.sin(t*2.17+s*1.7)*.3+Math.sin(t*3.71+s*2.3)*.2;
// paper fiber
const TEX=(()=>{const g=mk(640,640),r=rnd(9),d=g.createImageData(640,640);for(let i=0;i<640*640;i++){const v=r()<.5?0:255;d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=v;d.data[i*4+3]=r()*17}g.putImageData(d,0,0);
 for(let i=0;i<2100;i++){const x=r()*640,y=r()*640,a=r()*6.28,l=8+r()*38;g.strokeStyle=r()<.55?`rgba(255,245,225,${.04+r()*.11})`:`rgba(0,0,0,${.05+r()*.13})`;g.lineWidth=.6+r()*1.3;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*l*.5+r()*8,y+Math.sin(a)*l*.5+r()*8,x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}
 for(let i=0;i<46;i++){const x=r()*640,y=r()*640,q=40+r()*90,k=g.createRadialGradient(x,y,0,x,y,q);k.addColorStop(0,r()<.5?'rgba(255,240,220,.05)':'rgba(0,0,0,.07)');k.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=k;g.fillRect(x-q,y-q,2*q,2*q)}return g.canvas})();
const GR=[0,1,2,3].map(k=>{const g=mk(540,960),r=rnd(50+k),d=g.createImageData(540,960);for(let i=0;i<540*960;i++){const v=128+(r()+r()-1)*70;d.data[i*4]=d.data[i*4+1]=d.data[i*4+2]=v;d.data[i*4+3]=255}g.putImageData(d,0,0);return g.canvas});
let CAM={x:0,y:0,z:1,r:0},AMB=[255,255,255],T=0,FX=0;
const reset=g=>{g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.filter='none';g.shadowColor='transparent';g.shadowBlur=0;g.shadowOffsetX=g.shadowOffsetY=0};
// depth d: 0 = infinitely far, 1 = subject plane, >1 = closer to the lens
const camT=(g,d=1)=>{const s=1+(CAM.z-1)*d;g.setTransform(1,0,0,1,W/2,H/2);g.rotate(CAM.r*d);g.scale(s,s);g.translate(-W/2-CAM.x*d,-H/2-CAM.y*d)};
const proj=(x,y,d=1)=>{const s=1+(CAM.z-1)*d;return[W/2+(x-W/2-CAM.x*d)*s,H/2+(y-H/2-CAM.y*d)*s,s]};
function sheet(o,draw){const g=A,d=o.d??1;reset(g);g.clearRect(0,0,W,H);camT(g,d);
 const base=mul(o.c,AMB,o.amb??1);g.fillStyle=g.strokeStyle='#000';g.fillStyle=g.strokeStyle=css(base);g.lineCap=g.lineJoin='round';draw(g);
 reset(g);g.globalCompositeOperation='source-atop';
 if(o.g){const[y0,y1,c0,c1]=o.g,a=proj(0,y0,d)[1],b=proj(0,y1,d)[1],k=g.createLinearGradient(0,a,0,b);k.addColorStop(0,css(mul(c0,AMB,o.amb??1)));k.addColorStop(1,css(mul(c1,AMB,o.amb??1)));g.fillStyle=k;g.fillRect(0,0,W,H)}
 for(const l of o.l||[]){if(l.i<=.01)continue;const[x,y,s]=proj(l.x,l.y,l.d??d),k=g.createRadialGradient(x,y,0,x,y,l.r*s),c=mul(o.c,l.c,l.g??1.5);k.addColorStop(0,css(c,cl(l.i)));k.addColorStop(.35,css(c,cl(l.i*.55)));k.addColorStop(.7,css(c,cl(l.i*.16)));k.addColorStop(1,css(c,0));g.fillStyle=k;g.fillRect(0,0,W,H)}
 if(o.tex!==0){g.globalAlpha=o.tex??.9;const ox=(o.seed??7)*97%640,oy=(o.seed??7)*53%640;for(let x=-ox;x<W;x+=640)for(let y=-oy;y<H;y+=640)g.drawImage(TEX,x,y);g.globalAlpha=1}
 if(o.rim){for(const r of [o.rim].flat()){if(r.a<=.01)continue;reset(B);B.clearRect(0,0,W,H);B.drawImage(A.canvas,0,0);B.globalCompositeOperation='destination-out';B.drawImage(A.canvas,r.dx,r.dy);B.globalCompositeOperation='source-over';if(r.dx>0)B.clearRect(0,0,r.dx+1,H);if(r.dx<0)B.clearRect(W+r.dx-1,0,1-r.dx,H);if(r.dy>0)B.clearRect(0,0,W,r.dy+1);if(r.dy<0)B.clearRect(0,H+r.dy-1,W,1-r.dy);B.globalCompositeOperation='source-in';
  if(r.x!=null){const[x,y,s]=proj(r.x,r.y,d),k=B.createRadialGradient(x,y,0,x,y,r.r*s);k.addColorStop(0,css(r.c,1));k.addColorStop(.5,css(r.c,.45));k.addColorStop(1,css(r.c,0));B.fillStyle=k}else B.fillStyle=css(r.c);
  B.fillRect(0,0,W,H);g.globalCompositeOperation='source-atop';g.globalAlpha=r.a;g.drawImage(B.canvas,0,0);g.globalAlpha=1}}
 reset(X);X.globalAlpha=o.a??1;if(o.blur)X.filter=`blur(${o.blur}px)`;if(o.sh!==0){X.shadowColor=`rgba(0,0,0,${o.sha??.6})`;X.shadowBlur=o.sh??26;X.shadowOffsetX=o.sx??0;X.shadowOffsetY=o.sy??12}
 X.drawImage(A.canvas,0,0);reset(X)}
function glow(x,y,r,c,a=1,d=1,core=0){if(a<=.004)return;const[px,py,s]=proj(x,y,d);r*=s;reset(X);X.globalCompositeOperation='lighter';const k=X.createRadialGradient(px,py,0,px,py,r);
 k.addColorStop(0,css(mixc(c,[255,255,255],core),a));k.addColorStop(.12,css(c,a*.62));k.addColorStop(.35,css(c,a*.24));k.addColorStop(.65,css(c,a*.07));k.addColorStop(1,css(c,0));X.fillStyle=k;X.fillRect(px-r,py-r,2*r,2*r);reset(X)}
// closed or open smooth curve through hand-placed points
function crv(pts,closed=true,k=.5){const p=new Path2D(),n=pts.length,q=i=>closed?pts[(i+n)%n]:pts[cl(i,0,n-1)];p.moveTo(...pts[0]);for(let i=0;i<(closed?n:n-1);i++){const a=q(i-1),b=q(i),c=q(i+1),d=q(i+2);p.bezierCurveTo(b[0]+(c[0]-a[0])*k/3,b[1]+(c[1]-a[1])*k/3,c[0]-(d[0]-b[0])*k/3,c[1]-(d[1]-b[1])*k/3,c[0],c[1])}if(closed)p.closePath();return p}
const poly=p=>{const q=new Path2D();p.forEach((a,i)=>i?q.lineTo(...a):q.moveTo(...a));q.closePath();return q};
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const limb=(g,pts,w)=>{g.lineWidth=w;g.stroke(crv(pts,false,1))};
const taper=(g,pts,w0,w1)=>{const n=36,at=u=>{u*=pts.length-1;const i=Math.min(u|0,pts.length-2),f=u-i,a=pts[Math.max(i-1,0)],b=pts[i],c=pts[i+1],d=pts[Math.min(i+2,pts.length-1)];return[0,1].map(k=>.5*((2*b[k])+(-a[k]+c[k])*f+(2*a[k]-5*b[k]+4*c[k]-d[k])*f*f+(-a[k]+3*b[k]-3*c[k]+d[k])*f*f*f))};
 const L=[],R=[];for(let i=0;i<=n;i++){const u=i/n,p=at(u),q=at(Math.min(1,u+.01)),o=at(Math.max(0,u-.01)),a=Math.atan2(q[1]-o[1],q[0]-o[0]),w=mix(w0,w1,u)/2;L.push([p[0]-Math.sin(a)*w,p[1]+Math.cos(a)*w]);R.unshift([p[0]+Math.sin(a)*w,p[1]-Math.cos(a)*w])}g.fill(poly([...L,...R]));for(const[u,w]of[[0,w0],[1,w1]]){const p=at(u);g.beginPath();g.arc(p[0],p[1],w/2,0,7);g.fill()}};
function at(g,x,y,s,r,f){g.save();g.translate(x,y);g.rotate(r||0);if(Array.isArray(s))g.scale(...s);else g.scale(s,s);f(g);g.restore()}
// a paper hand, pointing up. sp: how open. cu: curl of fingers
function hand(g,x,y,s,r,sp=1,cu=0){at(g,x,y,s,r,g=>{g.fill(crv([[-46,8],[-50,-50],[-40,-98],[0,-112],[42,-98],[50,-48],[40,10],[30,60],[-30,60]]));
 [[-36,-92,-.24,86,25],[-12,-104,-.07,104,27],[14,-104,.08,98,27],[37,-90,.24,76,23]].forEach(([a,b,an,l,w],i)=>{const q=an*sp,l1=l*.52*(1-cu*.15),l2=l*.5*(1-cu*.75),q2=q*1.05+cu*.5*(i<2?.3:-.3),p=[a+Math.sin(q)*l1,b-Math.cos(q)*l1];taper(g,[[a,b+20],p,[p[0]+Math.sin(q2)*l2,p[1]-Math.cos(q2)*l2]],w+5,w-5);g.beginPath();g.arc(p[0]+Math.sin(q2)*l2,p[1]-Math.cos(q2)*l2,(w-5)/2,0,7);g.fill()});
 const q=.5+.5*sp;taper(g,[[-26,20],[-58,-22],[-62-26*q,-66]],36,20);g.beginPath();g.arc(-62-26*q,-66,10,0,7);g.fill()})}
const COLS={gold:[255,190,70],amber:[255,132,40],red:[255,52,40],pink:[255,92,138],blue:[70,160,255],green:[130,235,130],teal:[60,225,205],cream:[255,232,196]};
// eyes are holes cut through the paper: what you see is the light behind it
function eye(x,y,s,o,c,i,{d=1,look=0,ly=0,flip=1,lash=1,rot=0,kid=0,dark=0}={}){camT(X,d);X.translate(x,y);X.rotate(rot*flip);X.scale(s*flip,s);o=cl(o,0,1.25);
 const top=kid?-37:-29,up=mix(8,top,o),bot=kid?22:17,P=()=>{const p=new Path2D();p.moveTo(-40,7);p.bezierCurveTo(-27,up*1.28,20,up*1.38,42,1);p.bezierCurveTo(26,bot*1.15,-16,bot*1.45,-40,7);p.closePath();return p};
 if(o>.06){X.save();X.clip(P());X.fillStyle=dark?css(mul(c,[120,120,120])):css(mixc([60,44,54],mixc(c,[255,246,230],.55),cl(.2+i*.75)));X.fillRect(-60,-60,120,120);
  const R=kid?24:20.5;X.fillStyle=css(mul(c,[120,112,120]));X.beginPath();X.arc(look,ly-3,R,0,7);X.fill();const k=X.createRadialGradient(look,ly-3,4,look,ly-3,R-3);k.addColorStop(0,css(mixc(c,[255,255,255],.45)));k.addColorStop(1,css(mul(c,[225,215,225])));X.globalAlpha=cl(.25+i);X.fillStyle=k;X.beginPath();X.arc(look,ly-3,R-3.5,0,7);X.fill();X.globalAlpha=1;
  X.fillStyle=css(mixc(mul(c,[80,80,80]),[255,255,250],cl(i*1.15)));X.beginPath();X.arc(look,ly-3,R*.5,0,7);X.fill();
  const q=X.createLinearGradient(0,up,0,up+17);q.addColorStop(0,'rgba(20,6,14,.55)');q.addColorStop(1,'rgba(20,6,14,0)');X.fillStyle=q;X.fillRect(-60,-60,120,120);X.restore()}
 X.fillStyle=X.strokeStyle='rgba(34,14,20,.95)';X.lineCap='round';X.beginPath();X.moveTo(-42,8);X.bezierCurveTo(-27,up*1.28-1,20,up*1.38-1,45,0);X.bezierCurveTo(20,up*1.38-8,-26,up*1.28-5,-42,8);X.lineWidth=2;X.fill();X.stroke();
 if(lash){X.lineWidth=3;for(const[a,l,h]of[[39,11,5],[33,10,10]]){const yy=mix(5,-6-(39-a)*.9,o);X.beginPath();X.moveTo(a,yy);X.quadraticCurveTo(a+l*.6,yy-(o>.3?h*.3:-2),a+l,yy-(o>.3?h:-6));X.stroke()}}
 if(o<.3&&i>.02){X.globalCompositeOperation='lighter';X.strokeStyle=css(c,cl(i*1.2)*(1-o/.3));X.lineWidth=3;X.beginPath();X.moveTo(-38,10);X.bezierCurveTo(-20,15,16,14,41,4);X.stroke()}
 reset(X);const e=S(o,.02,.6);glow(x+look*s*flip,y+ly*s,s*(130+150*i),c,i*(.08+.32*e),d);glow(x+look*s*flip,y+(ly-3)*s,s*30,c,i*.8*e,d,.85)}
function bug(x,y,s,t,ph,c=COLS.gold,d=1,br=1){const b=br*Math.pow(cl(.5+.5*Math.sin(t*1.9+ph)),2.2);const[px,py,k]=proj(x,y,d);reset(X);X.fillStyle='rgba(12,9,14,.85)';X.beginPath();X.ellipse(px,py-3*s*k,2.3*s*k,4.6*s*k,.5,0,7);X.fill();glow(x,y,s*74,c,.15+.85*b,d);glow(x,y,s*13,c,.25+.75*b,d,.9);return b}
// words: cut from cream paper, one word at a time
function words(str,y,t,{at:t0=0,out=99,size=78,gap=.11,w=880,c=[255,240,214],font='Alegreya',lh=1.16,x=W/2,hard=0}={}){const o=1-S(t,out-.3,out);if(t<t0||o<=0)return;reset(X);X.font=`700 ${size}px ${font}`;X.textBaseline='alphabetic';X.textAlign='left';
 const sp=X.measureText(' ').width,lines=[];for(const par of str.split('\n')){let l=[],lw=0;for(const k of par.split(' ')){const m=X.measureText(k).width;if(l.length&&lw+sp+m>w){lines.push(l);l=[];lw=0}l.push([k,m]);lw+=m+(l.length>1?sp:0)}lines.push(l)}
 let n=0;lines.forEach((l,j)=>{let px=x-(l.reduce((a,b)=>a+b[1],0)+sp*(l.length-1))/2;for(const[k,m]of l){const u=(t-t0-n*gap)/(hard?.06:.34),e=hard?(u>0?1:0):S(u);n++;if(e>0){X.globalAlpha=e*o;X.shadowColor='rgba(0,0,0,.85)';X.shadowBlur=22;X.shadowOffsetY=5;X.fillStyle=css(c);const yy=y+j*size*lh+(1-e)*16;X.fillText(k,px,yy);X.shadowBlur=3;X.shadowOffsetY=3;X.fillText(k,px,yy)}px+=m+sp}});reset(X)}
function finish(f){ // bloom, vignette, grain
 reset(X);reset(SM);SM.globalCompositeOperation='copy';SM.drawImage(X.canvas,0,0,270,480);SM.globalCompositeOperation='multiply';SM.drawImage(SM.canvas,0,0);reset(SM2);SM2.globalCompositeOperation='copy';SM2.filter='blur(9px)';SM2.drawImage(SM.canvas,0,0);SM2.filter='none';
 X.globalCompositeOperation='screen';X.globalAlpha=.42;X.imageSmoothingQuality='high';X.drawImage(SM2.canvas,0,0,W,H);reset(X);
 const k=X.createRadialGradient(W/2,H*.48,500,W/2,H*.48,1240);k.addColorStop(0,'rgba(4,2,8,0)');k.addColorStop(1,'rgba(4,2,8,.62)');X.fillStyle=k;X.fillRect(0,0,W,H);
 X.globalCompositeOperation='overlay';X.globalAlpha=.16;X.imageSmoothingEnabled=true;X.drawImage(GR[f%4],0,0,W,H);reset(X)}
function bg(c0,c1,c2,m=.55){reset(X);const k=X.createLinearGradient(0,0,0,H);k.addColorStop(0,css(c0));k.addColorStop(m,css(c1));k.addColorStop(1,css(c2));X.fillStyle=k;X.fillRect(0,0,W,H);X.globalAlpha=.55;for(let x=0;x<W;x+=640)for(let y=0;y<H;y+=640)X.drawImage(TEX,x,y);reset(X)}
