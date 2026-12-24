// Pictures for the tap-and-post pages (tools/tally.py). Needs Playwright.
// node tools/tally_images.js [folder for the ready-to-post pictures]
// Writes images/share-<key>.jpg (link preview) and, if a folder is given, post-<key>.jpg (blank, to post) there.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),http=require('http');
const R=path.dirname(__dirname),out=process.argv[2];
const P={'alabama-counties-you-have-been-to':['How many Alabama counties have you been to?'],
 'alabama-places-you-have-been-to':['40 Alabama places. How many have you been to?','#1f4d3a','#fff','700 74px/1.06 Zilla Slab'],
 'school-books-you-really-read':['Which school books did you really read?','#e6e3da','#2b2b2b','700 62px/1.12 Courier Prime'],
 'reality-shows-you-have-watched':['How many of these reality shows have you watched?','#ff7ac6','#24123f','800 88px/.98 Barlow Condensed']};
const MIME={'.html':'text/html','.css':'text/css','.js':'text/javascript','.jpg':'image/jpeg','.webp':'image/webp'};
const srv=http.createServer((q,s)=>{const f=path.join(R,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,b)=>{s.writeHead(e?404:200,{'content-type':MIME[path.extname(f)]||'text/plain'});s.end(b)})}).listen(0,async()=>{
const base='http://localhost:'+srv.address().port,b=await chromium.launch();
await Promise.all(Object.keys(P).map(async f=>{const p=await b.newPage({viewport:{width:1200,height:630}});await p.goto(base+'/articles/'+f+'.html');
 const key=await p.evaluate(()=>TALLY.key);
 const d=await p.evaluate(async()=>{const c=document.createElement('canvas');await TALLY.draw(c,true);return c.toDataURL('image/jpeg',.92)});
 if(out)fs.writeFileSync(path.join(out,'post-'+key+'.jpg'),Buffer.from(d.split(',')[1],'base64'));
 await p.evaluate(([d,q])=>{const box=document.createElement('div');box.style.cssText='position:fixed;inset:0;z-index:999;overflow:hidden;background:'+(q[1]||'#fff');
  if(TALLY.map){box.innerHTML='<canvas width="1200" height="630"></canvas><div style="position:absolute;left:0;top:0;bottom:0;width:452px;box-sizing:border-box;background:#fffdf6;border-right:4px solid #3b3327;padding:0 30px 0 48px;display:flex;align-items:center;font:800 66px/1.12 Overpass;color:#1c1c1c">'+q[0]+'</div>';
   const on={};['Madison','Limestone','Morgan','Cullman','Jefferson','Shelby','Marshall','DeKalb','Etowah','Tuscaloosa','Jackson'].forEach(n=>on[n]=1);on.Mobile=2;
   drawMap(box.firstChild.getContext('2d'),1200,630,mapView(.17,610,18),1.75,on,[[0,0,456,630]])}
  else box.innerHTML='<div style="position:absolute;left:64px;top:0;bottom:0;width:530px;display:flex;align-items:center;font:'+q[3]+';color:'+q[2]+'">'+q[0]+'</div><img src="'+d+'" style="position:absolute;right:52px;top:44px;width:500px;transform:rotate(2deg);box-shadow:0 6px 22px rgba(0,0,0,.35)">';
  document.body.append(box)},[d,P[f]]);
 await p.waitForTimeout(300);await p.screenshot({path:R+'/images/share-'+key+'.jpg',type:'jpeg',quality:88});await p.close();console.log(key)}));
await b.close();srv.close()});
