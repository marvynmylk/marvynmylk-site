// Link-preview pictures for the "books like" pages (tools/bookslike.py), from each page's own art. Needs Playwright.
// node tools/bookslike_images.js
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),R=path.dirname(__dirname);
(async()=>{const b=await chromium.launch();await Promise.all(fs.readdirSync(R+'/articles').filter(f=>f.startsWith('books-like-')).map(async f=>{const h=fs.readFileSync(R+'/articles/'+f,'utf8'),o=h.match(/images\/(share-like-[a-z-]+\.jpg)/);if(!o)return;
 const p=await b.newPage({viewport:{width:1200,height:630}});await p.goto('file://'+R+'/articles/'+f);await p.evaluate(()=>document.fonts.ready);
 await p.evaluate(()=>{const s=document.querySelector('svg.art').cloneNode(true),t=document.querySelector('h1').textContent,bg=s.querySelector('rect').getAttribute('fill'),hot=getComputedStyle(document.documentElement).getPropertyValue('--hot'),d=document.createElement('div');
  s.removeAttribute('class');s.style.cssText='position:absolute;left:0;bottom:0;width:1200px;height:auto';d.style.cssText='position:fixed;inset:0;z-index:99999;overflow:hidden;background:'+bg;
  s.setAttribute('viewBox','-250 0 650 210');s.style.height='388px';d.append(s);s.querySelector('rect').setAttribute('x','-250');s.querySelector('rect').setAttribute('width','650');
  d.innerHTML='';const box=document.createElement('div');box.style.cssText='position:absolute;right:0;top:0;width:640px;height:630px;overflow:hidden';s.setAttribute('viewBox',(t.includes('Bone')?'120':'93')+' 0 214 210');s.style.cssText='width:640px;height:630px';box.append(s);d.append(box);
  d.insertAdjacentHTML('beforeend','<div style="position:absolute;left:60px;top:0;bottom:0;width:480px;display:flex;align-items:center;font:800 '+(t.length>32?92:104)+'px/.93 Barlow Condensed;text-transform:uppercase;color:#fff"><span>Books like <span style="color:'+hot+'">'+t.replace('Books like ','')+'</span></span></div>');document.body.append(d)});
 await p.waitForTimeout(2600);await p.screenshot({path:R+'/images/'+o[1],type:'jpeg',quality:88});await p.close();console.log(o[1])}));await b.close()})();
