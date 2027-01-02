// The link preview for Chapter 1: node tools/chapter1/share.js (writes images/share-chapter-1.jpg)
const {chromium}=require('playwright'),fs=require('fs'),R=__dirname+'/../..',D=R+'/books/chapter1/',M=JSON.parse(fs.readFileSync(D+'pieces.json'));
const u=f=>'data:'+(f.endsWith('2')?'font/woff2':'image/webp')+';base64,'+fs.readFileSync(D+f).toString('base64');
const sp=(n,x,y,k)=>{const m=M[n],s=k/m[4];return `<img src="${u(n+'.webp')}" style="left:${x-m[2]*s}px;top:${y-m[3]*s}px;width:${m[0]*s}px">`};
const pod=(x,w,k=.5)=>sp('podback',x,322,k)+sp(w,x,322-205*k,k)+sp('podglass',x,322,k);
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:630}});
await p.setContent(`<style>@font-face{font-family:G;src:url(${u('Grenze.woff2')})}body{margin:0;width:1200px;height:630px;overflow:hidden;background:radial-gradient(circle at 24% 50%,#5a3d22,transparent 42%),radial-gradient(circle at 78% 50%,#24503a,transparent 42%),#080a1c;position:relative}img{position:absolute}h1{position:absolute;left:330px;right:330px;top:0;height:630px;margin:0;display:flex;align-items:center;justify-content:center;text-align:center;font:700 106px/.9 G;color:#fff1da}</style>${pod(180,'lf')}${pod(1020,'kf')}<h1>Who would you save?</h1>`);
await p.waitForTimeout(400);await p.screenshot({path:R+'/images/share-chapter-1.jpg',type:'jpeg',quality:86});await b.close()})()
