// Marvyn's branded cover picture (1200x630), one per person: their name, a short line about them, their photo in the rainbow ring, their book cover.
// Marvyn's name stays off it, because the page already has it on top (his call, Dec 26, 2026).
// node tools/friend_covers.js [list.json]      default list: tools/friendcovers.json   (needs Playwright)
// Each entry:
//   out    where to save the .jpg
//   name   lines of the name; the last line gets the gradient. Long names shrink to fit.
//   line   one or two short lines under the name, such as ["Author of","LIVE"] (optional)
//   ring   a plain color for the ring, such as a party color (optional; rainbow if left out)
//   photo  square photo for the ring (optional)      pos  CSS object-position if the crop needs a nudge (optional)
//   book   upright book cover (optional)             art  square or wide show art or logo, used in place of a book (optional)
//   fan    three book covers (back left, back right, front), used in place of a book (optional)
//   orbit  true draws the ring pattern behind the photo (optional)
//   plain  true shows the art with no tilt or frame, for charts (optional)
//   glow   a dark color taken from the cover, for the light behind it (optional)
// With no photo the book or art stands alone; with no picture at all, the ring pattern fills the right side.
// Paths are relative to the site folder, or absolute. Faces are only cropped, never changed.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),R=path.dirname(__dirname);
const list=JSON.parse(fs.readFileSync(process.argv[2]||R+'/tools/friendcovers.json','utf8')),P=f=>path.isAbsolute(f)?f:path.join(R,f);
const uri=(f,t)=>`data:${t||'image/'+path.extname(f).slice(1).replace('jpg','jpeg').replace('svg','svg+xml')};base64,`+fs.readFileSync(P(f)).toString('base64');
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;'),RING='conic-gradient(from 200deg,#c9a7e8,#7f8fe0,#5fb98f,#f3d27a,#f3934a,#e85d6c,#e8a3c3,#c9a7e8)';
const html=d=>{const pic=d.book||d.art||d.fan,has=d.photo||pic;return `<!doctype html><meta charset=utf-8><style>
@font-face{font-family:F;src:url(${uri('tools/fonts/fraunces-latin-600-normal.woff','font/woff')})}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;position:relative;overflow:hidden;background:radial-gradient(760px 560px at 940px 250px,${d.glow||'#462862'},transparent 75%),radial-gradient(900px 700px at 620px 60px,#462862,transparent 70%),#16121f}
.grain{position:absolute;inset:0;opacity:.16;mix-blend-mode:overlay}
.n{position:absolute;left:64px;top:0;height:630px;width:${!has?640:d.photo&&pic?450:pic?490:500}px;display:flex;flex-direction:column;justify-content:center;font:600 112px/1.06 F;color:#fbefd8;white-space:nowrap}
.n>span{width:max-content;padding-bottom:.12em;margin-bottom:-.12em}.n>span:last-of-type{background:linear-gradient(90deg,#c9a7e8,#e8a3c3 55%,#f3b37a);-webkit-background-clip:text;color:transparent}
.n p{margin-top:26px;font-size:44px;line-height:1.2;color:#fbefd8}
.pic{position:absolute;box-shadow:0 26px 50px rgba(0,0,0,.6);border-radius:4px}
.book{height:476px;right:46px;top:62px;transform:rotate(4deg)}.solo .book{height:520px;right:150px;top:52px}
.art{width:400px;max-height:460px;object-fit:contain;right:52px;top:78px;border-radius:18px;transform:rotate(3deg)}.solo .art{width:520px;right:56px;top:315px;max-height:500px;transform:translateY(-50%) rotate(3deg)}
.solo .plain{transform:translateY(-50%);border-radius:0;box-shadow:none}
.fan{position:absolute;right:44px;top:0;width:536px;height:630px}.fan img{position:absolute;border-radius:4px;box-shadow:0 26px 50px rgba(0,0,0,.6);height:384px}.fan img:nth-child(1){left:0;top:78px;transform:rotate(-7deg)}.fan img:nth-child(2){right:0;top:78px;transform:rotate(7deg)}.fan img:nth-child(3){height:452px;left:50%;top:118px;transform:translateX(-50%)}
.ph{position:absolute;width:326px;height:326px;border-radius:50%;padding:9px;background:${d.ring||RING};box-shadow:0 22px 44px rgba(0,0,0,.6)}.ph img{width:100%;height:100%;border-radius:50%;object-fit:cover;object-position:${d.pos||'50% 50%'};display:block}
.duo .ph{left:540px;top:258px}.one .ph{width:480px;height:480px;right:76px;top:75px}
.r{position:absolute;border-radius:50%;background:${RING};-webkit-mask:radial-gradient(closest-side,transparent calc(100% - 9px),#000 calc(100% - 8px))}
</style><body class="${d.photo&&pic?'duo':d.photo?'one':'solo'}">
${has&&!d.orbit?'':[620,450,290,140].map(s=>d.orbit?s*1.35:s).map((s,i)=>`<i class=r style="width:${s}px;height:${s}px;left:${(d.orbit?884:930)-s/2}px;top:${315-s/2}px;opacity:${d.orbit?[.16,.45][i]||0:[.35,.55,.8,1][i]}"></i>`).join('')}
${d.book?`<img class="pic book" src="${uri(d.book)}">`:d.art?`<img class="pic art${d.plain?' plain':''}" src="${uri(d.art)}">`:''}${d.fan?`<div class=fan>${d.fan.map(f=>`<img src="${uri(f)}">`).join('')}</div>`:''}${d.photo?`<div class=ph><img src="${uri(d.photo)}"></div>`:''}
<svg class=grain width=1200 height=630><filter id=g><feTurbulence type=fractalNoise baseFrequency=.9 numOctaves=2 seed=3 /><feColorMatrix type=saturate values=0 /></filter><rect width=1200 height=630 filter=url(#g) /></svg>
<div class=n>${d.name.map(l=>`<span>${esc(l)}</span>`).join('')}${d.line?`<p>${d.line.map(esc).join('<br>')}</p>`:''}</div></body>`};
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:1200,height:630}});
for(const d of list){if(d.thumbs)continue; /* drawn by tools/thumbs.js */await p.setContent(html(d));await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.decode()));
 const n=document.querySelector('.n');let s=112;while(s>40&&(n.scrollWidth>n.clientWidth||[...n.children].reduce((a,c)=>a+c.offsetHeight,0)>500))n.style.fontSize=--s+'px'});
 fs.mkdirSync(path.dirname(P(d.out)),{recursive:true});await p.screenshot({path:P(d.out),type:'jpeg',quality:90});console.log(d.out)}await b.close()})();
