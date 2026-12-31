// Link previews for the simulator pages, in the look of images/share-season-sim.jpg. node tools/sim_images.js   (needs Playwright)
const {chromium}=require('playwright'),path=require('path'),R=path.dirname(__dirname);
const D=[
 ['share-sim-big-brother.jpg',['BIG','BROTHER'],'#1f4a8f','linear-gradient(90deg,#7fb0ff,#c9a7e8 60%,#f3b37a)','GO MH HC MH SC DR HD PH TS QH HF BW',4,[1,9]],
 ['share-sim-survivor.jpg',['SURVIVOR'],'#1d6a5c','linear-gradient(90deg,#5fd0a8,#f3d27a 55%,#f3934a)','RC FR LS CA IS GU CN PR AR OD SI JH',9,[2,6]],
 ['share-sim-traitors.jpg',['TRAITORS'],'#6b1528','linear-gradient(90deg,#ff7a86,#e85d6c 45%,#f3b37a)','BR IA LM SH DW IA PM FB AL AD DR ME',7,[1,2]]];
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:630}});
for(const [out,t,bg,g,c,win,live] of D){
 const tr=out.includes('traitors');
 await p.setContent(`<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@800&display=block" rel="stylesheet"><style>*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;position:relative;overflow:hidden;font:800 118px/.95 "Barlow Condensed",Impact,sans-serif;color:#fbefd8;background:repeating-linear-gradient(120deg,transparent 0 22px,rgba(251,239,216,.05) 22px 23px),radial-gradient(700px 520px at 900px 300px,${bg},#16121f)}
.t{position:absolute;left:66px;top:72px}.t span{display:block}.t .g{background:${g};-webkit-background-clip:text;color:transparent;width:max-content}.pill{position:absolute;left:66px;top:506px;height:66px;padding:0 28px;border-radius:33px;background:#fbefd8;color:#16121f;font-size:38px;line-height:66px}
.w{position:absolute;left:704px;top:66px;display:grid;grid-template-columns:repeat(3,112px);gap:18px 46px}.w i{width:112px;height:112px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:52px;background:#4a4458}.w .win{box-shadow:0 0 0 9px #f3b37a}.w .red{box-shadow:0 0 0 7px #ff5a68}</style>
<div class=t>${t.map(x=>`<span>${x}</span>`).join('')}<span class=g>SIMULATOR</span></div><div class=pill>PUT YOUR OWN CAST IN</div>
<div class=w>${c.split(' ').map((x,i)=>`<i class="${i===win?'win':tr&&live.includes(i)?'red':''}" style="${i===win||live.includes(i)?`background:hsl(${i*30+12} 52% 40%)`:''}">${x}</i>`).join('')}</div>`,{waitUntil:'networkidle'});
 await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:R+'/images/'+out,type:'jpeg',quality:88})}
await b.close()})();
