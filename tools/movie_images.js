// Link-preview pictures for the movie pages (tools/movies.py), drawn from each page's own art. Needs Playwright.
// node tools/movie_images.js
const {chromium}=require('playwright'),path=require('path'),R=path.dirname(__dirname);
const P=[['scary-movies-coming-out-2027','share-scary-movies','13 scary movies coming out in early 2027','#0e0a16','#fbefd8'],
 ['books-to-read-before-the-movie-2027','share-book-before-movie','Read the book before the movie','#1b2340','#ffd977'],
 ['the-exorcist-martyrs-what-to-know','share-exorcist-martyrs','The Exorcist: Martyrs. Which ones to watch first','#141a22','#ffc93c']];
(async()=>{const b=await chromium.launch();for(const [f,o,t,bg,c] of P){const p=await b.newPage({viewport:{width:1200,height:630}});
 await p.goto('file://'+R+'/articles/'+f+'.html');await p.evaluate(()=>document.fonts.ready);
 await p.evaluate(([t,bg,c])=>{const s=document.querySelector('svg.art').cloneNode(true),d=document.createElement('div');s.removeAttribute('class');
  s.style.cssText='position:absolute;right:0;top:50%;transform:translateY(-50%);width:720px;height:auto';
  d.style.cssText='position:fixed;inset:0;z-index:99999;overflow:hidden;background:'+bg;d.append(s);
  d.insertAdjacentHTML('beforeend','<div style="position:absolute;inset:0;background:linear-gradient(90deg,'+bg+' 41%,transparent 56%)"></div><div style="position:absolute;left:60px;top:0;bottom:0;width:480px;display:flex;align-items:center;font:800 98px/.93 Barlow Condensed;text-transform:uppercase;color:'+c+'"><span>'+t+'</span></div>');
  document.body.append(d)},[t,bg,c]);
 await p.waitForTimeout(400);await p.screenshot({path:R+'/images/'+o+'.jpg',type:'jpeg',quality:88});await p.close();console.log(o)}await b.close()})();
