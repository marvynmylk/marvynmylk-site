// The two pods on the Books page: node tools/chapter1/hub.js (writes books/chapter1/hub-lora.webp and hub-kelly.webp)
const {chromium}=require('playwright'),fs=require('fs'),{execFileSync}=require('child_process'),D=__dirname+'/../../books/chapter1/',M=JSON.parse(fs.readFileSync(D+'pieces.json'));
const u=f=>'data:image/webp;base64,'+fs.readFileSync(D+f+'.webp').toString('base64');
const K=.5,X=160,Y=333;
const sp=(n,x,y)=>{const m=M[n],s=K/m[4];return `<img src="${u(n)}" style="position:absolute;left:${x-m[2]*s}px;top:${y-m[3]*s}px;width:${m[0]*s}px">`};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:320,height:664},deviceScaleFactor:1.6});
for(const [n,w] of [['lora','lf'],['kelly','kf']]){
 await p.setContent(`<body style="margin:0;background:transparent">${sp('podback',X,Y)}${sp(w,X,Y-205*K)}${sp('podglass',X,Y)}`);await p.waitForTimeout(300);
 const t='/tmp/hub-'+n+'.png';await p.screenshot({path:t,omitBackground:true});
 execFileSync('python3',['-c','import sys;from PIL import Image;Image.open(sys.argv[1]).save(sys.argv[2],quality=84,method=6)',t,D+'hub-'+n+'.webp']);fs.unlinkSync(t)}
await b.close()})()
