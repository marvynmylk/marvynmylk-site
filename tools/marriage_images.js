// Link preview for guides/tennessee-marriage-bill-hb41.html, plus one picture per opening line to post.
// Usage: node tools/marriage_images.js [folder for the post pictures]
const {chromium}=require('playwright'),path=require('path'),fs=require('fs');
const R=path.join(__dirname,'..'),out=process.argv[2];
const P={pink:'#ffb3cf',ink:'#131c46',red:'#d3173a',gold:'#ffcf3a',sky:'#a9d3ff'};
const lic=(s,r)=>`<div class="lic" style="font-size:${s}px;rotate:${r}deg"><b>Tennessee marriage license law</b><p>"both of the proposed <mark>male and female</mark> contracting parties"</p></div>`;
const CSS=`*{box-sizing:border-box;margin:0}body{font-family:Karla,sans-serif}h1{font:400 150px/1.07 Anton;text-transform:uppercase;text-wrap:balance}p.s{font:500 43px/1.32 Karla}
.lic{background:#fffdfa;color:${P.ink};padding:.9em 1em 1.1em;box-shadow:0 30px 60px -28px rgba(19,28,70,.6)}.lic b{display:block;font:600 .95em/1.2 Fraunces;text-align:center;border-bottom:3px solid ${P.ink};padding-bottom:.55em;margin-bottom:.7em}.lic p{font:400 1em/1.6 "Courier Prime"}.lic mark{background:none;color:${P.red};font-weight:700;border-bottom:4px solid ${P.red};white-space:nowrap}
.c{width:1080px;height:1350px;padding:84px 76px;display:flex;flex-direction:column;justify-content:space-between}`;
const ring=c=>`<svg viewBox="0 0 300 170" width="560"><g fill="none" stroke-width="18"><circle cx="105" cy="85" r="68" stroke="${c}"/><circle cx="195" cy="85" r="68" stroke="${c}"/><path d="M150 34 A68 68 0 0 1 173 85" stroke="${c}"/></g></svg>`;
const bubble=`<div style="background:#fff;color:${P.ink};border-radius:44px 44px 44px 10px;padding:70px 60px 84px;font:600 148px/1.1 Fraunces">“We don't recognize your marriage.”</div>`;
const tie=`<div style="display:grid;gap:26px"><div style="display:flex;gap:6px;height:120px;font:400 54px/120px Anton;color:#fff"><i style="flex:68;background:${P.red};padding-left:26px;font-style:normal">68 YES</i><i style="flex:24;background:#8e97bd;padding-left:20px;font-style:normal">24 NO</i></div><div style="height:120px;border:5px dashed #5c668f;position:relative;font:400 54px/110px Anton;padding-left:60px">STOPPED IN THE SENATE<i style="position:absolute;left:-5px;top:-24px;bottom:-24px;width:24px;background:${P.ink}"></i></div></div>`;
const ban=`<div><div style="width:720px;display:grid;grid-template-columns:repeat(11,1fr);gap:16px 20px">${[...Array(77)].map((_,i)=>`<i style="aspect-ratio:1;border-radius:50%;background:${i>74?P.red:'#56619a'}"></i>`).join('')}</div><p style="font:700 34px/1.35 Karla;color:#fff;margin-top:26px">75 voted for the ban. The 2 in red voted against it.</p></div>`;
const pic=`<img style="width:470px;height:470px;object-fit:cover;object-position:50% 0;border-radius:24px" src="data:image/jpeg;base64,${fs.readFileSync(R+'/images/south-not-lost-cause.jpg').toString('base64')}">`;
const C={
 words:['pink','ink',`<h1 style="font-size:132px">Tennessee could let people ignore your marriage.</h1>`,lic(38,-1.5),`<p class="s">A new bill says people don't have to recognize a gay couple's marriage. Here's how to help stop it.</p>`],
 cousin:['ink','gold',`<h1 style="font-size:132px">He voted against banning cousin marriage.</h1>`,ban,`<p class="s" style="color:#fff">Now Tennessee Rep. Gino Bulso has filed a bill that says people don't have to recognize a gay couple's marriage.</p>`],
 count:['red','#fff','',bubble,`<p class="s">A new Tennessee bill says any person or business could tell a gay couple that.</p>`],
 again:['gold','ink',`<h1>It got stopped once. Let's do it again.</h1>`,tie,`<p class="s">Tennessee's 2026 marriage bill never became law. Now there's a new one.</p>`],
 kid:['sky','ink',`<h1 style="font-size:138px">I was the gay kid in a small Tennessee town.</h1>`,pic,`<p class="s">There's one there right now, hearing about a new marriage bill. Let's show them who's on their side.</p>`],
 love:['pink','ink',`<h1>Somebody you love is married.</h1>`,ring(P.red),`<p class="s">If they're a gay couple, a new Tennessee bill says people don't have to recognize it.</p>`]};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:630}});
const fonts='<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Anton&family=Courier+Prime:wght@400;700&family=Fraunces:wght@600&family=Karla:wght@500;700&display=block">';
const shot=async(h,f,w,ht)=>{await p.setViewportSize({width:w,height:ht});await p.setContent(fonts+'<style>'+CSS+'</style>'+h,{waitUntil:'networkidle'});await p.evaluate(()=>document.fonts.ready);console.log(f,await p.evaluate(()=>[...document.fonts].filter(x=>x.status=='loaded').length,),await p.evaluate(()=>document.documentElement.scrollHeight));await p.screenshot({path:f,type:'jpeg',quality:88})};
await shot(`<div style="width:1200px;height:630px;background:${P.pink};color:${P.ink};padding:46px 60px;display:flex;flex-direction:column;justify-content:space-between"><h1 style="font-size:156px;margin:auto 0">Tennessee could let people <span style="color:${P.red}">ignore</span> your marriage</h1></div>`,R+'/images/share-tn-marriage.jpg',1200,630);
if(out){fs.mkdirSync(out,{recursive:true});for(const k in C){const [bg,fg,a,m,z]=C[k];await shot(`<div class="c" style="background:${P[bg]};color:${P[fg]||fg}">${a}${m}${z}</div>`,`${out}/post-${k}.jpg`,1080,1350)}}
await b.close()})();
