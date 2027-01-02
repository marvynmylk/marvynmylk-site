// Draws the people and houses for "Who We Saved" in Chapter 1's cut paper.
// node tools/save/bake.js [folder with chapter1's engine.js and people.js] [only]
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const src=process.argv[2]||path.join(__dirname,'../chapter1'),only=process.argv[3]||'',out=path.join(__dirname,'../../save/art');
let people=fs.readFileSync(src+'/people.js','utf8').replace("B(mul(st,[300,300,300]),g=>{if","if(L.badge)B(mul(st,[300,300,300]),g=>{if").replace("rgb('#2f4a3d')","rgb(L.cap||'#2f4a3d')").replace("rgb('#3d5f4e')","rgb(L.cap2||'#3d5f4e')");
(async()=>{const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.stack));
await p.setContent('<canvas id="c" width="1080" height="1920"></canvas>');
for(const s of [fs.readFileSync(src+'/engine.js','utf8'),people,fs.readFileSync(__dirname+'/art.js','utf8')])await p.addScriptTag({content:s});
const names=await p.evaluate(()=>Object.keys(ART)),M=fs.existsSync(out+'/m.json')?JSON.parse(fs.readFileSync(out+'/m.json')):{};
for(const n of names.filter(n=>n.includes(only))){const o=await p.evaluate(n=>one(n),n);M[n]=o.m;const t='/tmp/'+n+'.png';fs.writeFileSync(t,Buffer.from(o.d.split(',')[1],'base64'));
execFileSync('python3',['-c','import sys;from PIL import Image;i=Image.open(sys.argv[1]);i.save(sys.argv[2],quality=82,method=6)',t,`${out}/${n}.webp`]);fs.unlinkSync(t)}
fs.writeFileSync(out+'/m.json',JSON.stringify(M));await b.close()})()
