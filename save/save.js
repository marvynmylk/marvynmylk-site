/* Who We Saved. PREVIEW: the other voters are pretend (v in words.js) and "tomorrow" is a button.
   The live version needs real shared votes, a clock, and Marvyn's yes on every note people leave. */
(()=>{
const M={"dot":[379,787,190,128,0.56],"rusty":[511,779,256,120,0.56],"marlene":[296,807,148,148,0.56],"theo":[367,779,176,120,0.56],"cal":[369,781,184,123,0.56],"pepper":[375,805,184,148,0.56],"june":[386,777,256,118,0.56],"jean":[379,807,190,148,0.56],"earl":[303,766,152,107,0.56],"nico":[375,777,184,120,0.56],"gwen":[295,779,147,120,0.56],"bell":[511,779,256,120,0.56],"stranger":[279,777,139,118,0.56],"buck":[409,781,256,123,0.56],"stranger2":[279,777,139,118,0.56],"h-dot":[331,223,181,222,0.5],"h-theo":[240,346,130,345,0.5],"h-pepper":[382,358,191,357,0.5],"h-sisters":[317,253,159,252,0.5],"h-earl":[389,238,172,237,0.5],"h-gwen":[325,238,137,237,0.5],"h-stranger":[203,223,102,222,0.5],"h-buck":[265,368,107,367,0.5],"h-block":[773,941,386,939,0.9],"h-hillb":[972,329,486,327,0.9],"h-hillf":[972,332,486,330,0.9],"podback":[555,1183,277,597,0.9],"podglass":[553,873,277,417,0.9]},P=WWS.people,D=WWS.days,$=s=>document.querySelector(s),app=$('#app'),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const KEY='wws-preview-1',fresh=()=>({d:0,step:'home',pick:null,g:null,name:'',why:'',hist:[]});
let st=fresh();try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&D[o.d]&&Array.isArray(o.hist))st=o}catch(e){}
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
const art=n=>'art/'+n+'.webp',day=()=>D[st.d],nm=k=>k=='stranger'?'the stranger':P[k].n,Nm=k=>k=='stranger'?'The stranger':P[k].n;
// count the votes with yours in them
const count=h=>{const q=D[h.d],v=q.tie?(h.pick==q.a?[q.tie-1,q.tie]:[q.tie,q.tie-1]):[...q.v];v[h.pick==q.a?0:1]++;return v};
const saved=h=>{const q=D[h.d],[x,y]=count(h);return x==y?[q.a,q.b]:[x>y?q.a:q.b]};
const lost=h=>{const s=saved(h),q=D[h.d];return[q.a,q.b].filter(k=>!s.includes(k))};
const close=h=>{const[x,y]=count(h);return Math.abs(h.g-x/(x+y)*10)};
// ---- pictures
const POD={w:600,h:1310,cx:300,cy:664};
const spr=(n,ax,ay,s)=>{const m=M[n];return{n,x:ax-m[2]*s,y:ay-m[3]*s,w:m[0]*s,h:m[1]*s}};
const podBits=k=>[spr('podback',300,664,1/M.podback[4]),spr(k,300,664-215,1.17),spr('podglass',300,664,1/M.podglass[4])];
const pod=k=>`<span class="pod">${podBits(k).map(b=>`<img src="${art(b.n)}" alt="" style="left:${b.x/6}%;top:${b.y/13.1}%;width:${b.w/6}%">`).join('')}</span>`;
const head=k=>{const m=M[k],s=.34;return`<span class="hd"><img src="${art(k)}" alt="" style="width:${m[0]*s*1.25}px;max-width:none;left:${36-m[2]*s*1.25}px;top:${44-m[3]*s*1.25}px"></span>`};
// apartment windows: one for each person who voted
const COLS=8,spot=i=>({x:(200+(i%COLS)*88-540)*.9+M['h-block'][2],y:(556+(i/COLS|0)*84-1400)*.9+M['h-block'][3]});
const wins=(n,f,me)=>{const m=M['h-block'];let o='';for(let i=0;i<64;i++){const s=spot(i);o+=`<i class="w ${i<n?'on '+f(i):''} ${i==me?'me '+(f(i)=='lit'?'lit':''):''}" style="left:${s.x/m[0]*100}%;top:${s.y/m[1]*100}%"></i>`}return o};
const mine=h=>{const[x,y]=count(h);return h.pick==D[h.d].a?x-1:x+y-1};
// where everybody lives. x, ground y, size
const LOT={pepper:[150,800,.66],buck:[945,815,.6],dot:[178,985,.72],theo:[486,960,.62],sisters:[838,985,.74],earl:[235,1180,.7],gwen:[600,1172,.72],stranger:[908,1182,.78]};
const lotOf=k=>k=='june'||k=='jean'?'sisters':k;
function town({hist=st.hist,add=[],votes=0,me=-1,sky=1}={}){const px=(b)=>`left:${b.x/10.8}%;top:${b.y/12.3}%;width:${b.w/10.8}%`,B=(n,lot,s)=>spr('h-'+n,lot[0],lot[1],s/M['h-'+n][4]);
 const all=[...new Set(hist.flatMap(saved).map(lotOf))],fr=[...new Set(add.map(lotOf))],bl=B('block',[545,800],.66),out=hist.flatMap(lost);
 let o=`<div class="town">`;if(sky)o+=out.map((k,i)=>`<button class="dr" data-who="${k}" aria-label="${esc(Nm(k))}, still floating" style="left:${[4,82,18,70,8,86,30][i]}%;top:${[6,2,17,15,29,27,1][i]}%;width:13%;animation-delay:-${i*1.3}s">${pod(k).replace('"pod"','"pod" style="width:100%;animation:none"')}</button>`).join('');
 const hill=(n,y)=>`<img src="${art('h-'+n)}" alt="" style="left:0;top:${y/12.3}%;width:100%">`;
 o+=hill('hillb',690)+`<div style="${px(bl)}"><img src="${art('h-block')}" alt="">${wins(votes,i=>i==me?'lit':'',me)}</div>`;
 const put=ks=>ks.filter(k=>all.includes(k)).map(k=>{const b=B(k,LOT[k],LOT[k][2]);return`<button class="hs ${fr.includes(k)?'new':''}" data-who="${k}" aria-label="${k=='sisters'?'June and Jean':esc(Nm(k))}'s house" style="${px(b)}"><img src="${art('h-'+k)}" alt=""></button>`}).join('');
 return o+put(['pepper','buck'])+hill('hillf',850)+put(['theo','dot','sisters','gwen','earl','stranger'])+`</div>`}
const capFor=k=>k=='sisters'?P.june.live+' '+P.jean.live:P[k].live;
// ---- screens
const note=`<p class="pv">This is a private preview. The other voters and their notes are pretend.</p>`;
const V={
home(){return`<h1>Who We Saved</h1><p class="c">Every day, two strangers float over our town. There’s room for one. We all vote, and whoever we save moves in.</p>${town({hist:[],votes:12}).replace('<div class="town">',`<div class="town"><div style="left:13%;top:-3%;width:21%">${pod('dot')}</div><div style="left:67%;top:1%;width:21%">${pod('rusty')}</div>`)}<button class="go push" data-go="pick">Meet today’s two</button>`},
pick(){const q=day(),p=st.pick;return`<h2>${st.d==6?'One last spot this week.':'One spot in town.'}<br>Who gets it?</h2><div class="pods ${p?'chosen':''}">${[q.a,q.b].map(k=>`<button class="pk" data-pick="${k}" aria-pressed="${p==k}">${pod(k)}<span class="nm">${esc(P[k].n)}${P[k].age?', '+P[k].age:''}</span><span class="say">“${esc(P[k].say)}”</span></button>`).join('')}</div><button class="go push" data-go="guess" ${p?'':'disabled'}>${p?'Save '+esc(nm(p)):'Tap the one you’d save'}</button>`},
guess(){const q=day(),g=st.g,s=g!=null;return`<h2>Now guess the town.</h2><p class="c">Out of ten people, how many will save ${esc(nm(q.a))}?</p><div class="ten ${s?'set':''}">${Array.from({length:10},(_,i)=>`<button data-g="${i+1}" class="${s&&i<g?'a':''}" aria-label="${i+1} out of 10"></button>`).join('')}</div><div class="lbl" aria-live="polite">${s?`<span class="ga">${g} save ${esc(nm(q.a))}</span><span class="bl">${10-g} save ${esc(nm(q.b))}</span>`:`<span class="soft" style="margin:auto">Tap a window to light them up</span>`}</div>
<label for="why">Tell the town why you’d save ${esc(nm(st.pick))} (if you want)</label><input id="why" maxlength="90" autocomplete="off" value="${esc(st.why)}"><label for="name">Name on your window</label><input id="name" maxlength="18" autocomplete="off" placeholder="A first name or nickname" value="${esc(st.name)}"><button class="go push" data-go="wait" ${s?'':'disabled'}>Light my window</button>`},
wait(){const h=cur(),[x,y]=count(h);return`<h2>${st.name?esc(st.name)+', that’s you.':'That’s your window.'}</h2><p class="c">${x+y} people have voted today. Tomorrow we open the pods and find out who moves in.</p>${town({votes:x+y,me:mine(h)})}<p class="cap" id="cap" aria-live="polite">Tap anything in town to see who lives there.</p>${share('vote','Ask your friends. It doesn’t give away your vote.')}<button class="skip" data-go="result">Preview only: skip to tomorrow</button>`},
result(){const h=cur(),q=day(),[x,y]=count(h),s=saved(h),t=s.length==2,w=s[0],ppl=x+y,off=close(h),by=Math.abs(x-y);
 const face=k=>k=='stranger'?'stranger2':k;
 return`<h2>${t?'It’s a tie. They both get in.':`We saved ${esc(nm(w))}.`}</h2><p class="c">${t?'Your vote made it even. When it’s a tie, we make room.':by==1?'It came down to one vote.':h.pick==w?'You voted for this.':`You wanted ${esc(nm(h.pick))}.`}</p>
<div class="pods done">${[q.a,q.b].map(k=>`<div class="pk ${s.includes(k)?'':'out'}">${pod(face(k))}</div>`).join('')}</div>
<div class="bld"><img src="${art('h-block')}" alt="">${wins(ppl,i=>i<x?'a':'b',mine(h))}</div><p class="c">Each window is one person. <span class="ga">${x} in gold saved ${esc(nm(q.a))}</span> and <span class="bl">${y} in blue saved ${esc(nm(q.b))}</span>. Yours has the white frame.</p>
<p class="c">You guessed ${h.g} out of 10 for ${esc(nm(q.a))}. It was ${(x/ppl*10).toFixed(1).replace('.0','')}. ${off<=1?'You know this town.':off<=2.5?'Pretty close.':'This town surprised you.'}</p>
<h2 style="margin-top:34px">What they didn’t tell us</h2><div class="tell">${[q.a,q.b].map(k=>`<div>${head(face(k))}<span><h3>${esc(P[k].n)}</h3><p>${esc(P[k].hid)}</p></span></div>`).join('')}</div>
<ul class="say2">${[...(h.why?[[st.name||'You',h.why]]:[]),...q.why].map(([n,l])=>`<li><b>${esc(n)}</b>${esc(l)}</li>`).join('')}</ul><button class="go" data-go="town">${t?'Watch them move in':`Watch ${w=='stranger'?'her':esc(nm(w))} move in`}</button>`},
town(){const h=cur(),s=saved(h),out=st.hist.flatMap(lost),last=st.d==D.length-1,n=st.hist.flatMap(saved).length,good=st.hist.filter(h=>close(h)<=1).length,[x,y]=count(h);
 return`<h2>${last?'You helped build this.':n==1?'Our first neighbor.':`${n} neighbors now.`}</h2>${town({add:s,votes:x+y})}<p class="cap" id="cap" aria-live="polite">${esc(s.map(k=>P[k].live).join(' '))}${q_(h)}</p>${last?`<p class="c">We saved ${n} people in ${D.length} days. ${out.length} are still floating up there. You read the town right ${good} of ${D.length} times.</p>`:`<p class="c soft">${out.length==1?esc(Nm(out[0]))+' is still up there.':out.length+' people are still up there.'}</p>`}
${share('town','Show people who you saved.')}${last?`<h3 class="c" style="margin-top:30px">She’s not the only one hiding her eyes.</h3><p class="c">In The Monster on TV, Lora is in one of those pods, and all of America is voting.</p><a class="go" href="https://marvynmylk.com/the-monster-on-tv/" target="_blank" rel="noopener">Meet Lora</a><button class="txt" data-go="again">Play the week again</button>`:`<button class="go" data-go="next">Meet today’s two</button>`}`}
};
const q_=h=>D[h.d].news?' '+esc(D[h.d].news):'',cur=()=>st.hist[st.hist.length-1];
const share=(m,t)=>`<div id="sh"><button class="go" data-share="${m}">Make a picture to post</button><p class="c soft" style="margin-top:8px">${t}</p></div>`;
function draw(top=1){app.innerHTML=V[st.step]()+note;keep();if(top){scrollTo(0,0);app.focus({preventScroll:true})}}
app.addEventListener('input',e=>{if(e.target.id=='why')st.why=e.target.value;if(e.target.id=='name')st.name=e.target.value;keep()});
app.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
 if(d.pick){st.pick=d.pick;draw(0);app.querySelector(`[data-pick=${d.pick}]`).focus({preventScroll:true});return}
 if(d.g){const g=+d.g;st.g=g==1&&st.g==1?0:g;draw(0);app.querySelector(`[data-g="${g}"]`).focus({preventScroll:true});return}
 if(d.who){const k=d.who,home=b.classList.contains('hs');$('#cap')&&($('#cap').textContent=home?capFor(k):`${Nm(k)} is still up there. ${P[k].hid}`);return}
 if(d.share){b.disabled=true;b.textContent='Drawing it…';try{await picture(d.share,b.parentNode)}catch(x){b.disabled=false;b.textContent='That didn’t work. Try again';console.error(x)}return}
 if(d.copy!=null){const t=$('#st').textContent;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch(x){b.textContent='Press and hold the words to copy'}return}
 const g=d.go;if(!g)return;
 if(g=='wait'){st.name=st.name.trim();st.hist.push({d:st.d,pick:st.pick,g:st.g,why:st.why.trim()})}
 if(g=='next'){st.d++;st.pick=st.g=null;st.why='';st.step='pick'}else if(g=='again'){const n=st.name;st=fresh();st.name=n}else st.step=g;draw()});
// ---- the picture people post, 1080 by 1350
const img=n=>new Promise((y,f)=>{const i=new Image;i.onload=()=>y(i);i.onerror=f;i.src=art(n)});
async function picture(mode,box){const c=document.createElement('canvas');c.width=1080;c.height=1350;const g=c.getContext('2d');await Promise.all([document.fonts.load('700 90px Grenze'),document.fonts.load('400 40px "EB Garamond"')]);
 const k=g.createLinearGradient(0,0,0,1350);k.addColorStop(0,'#070818');k.addColorStop(1,'#232a58');g.fillStyle=k;g.fillRect(0,0,1080,1350);stars(g,1080,1350,1.8);
 const T=(t,y,z,f='700',fam='Grenze',x=540,w=980,col='#fff1da')=>{g.textAlign='center';g.fillStyle=col;g.font=`${f} ${z}px ${fam}`;const L=[];let l='';for(const q of t.split(' ')){const n=l?l+' '+q:q;if(g.measureText(n).width>w&&l){L.push(l);l=q}else l=n}L.push(l);L.forEach((l,i)=>g.fillText(l,x,y+i*z*1.08));return L.length};
 const put=async(b,X=0,Y=0,s=1)=>g.drawImage(await img(b.n),X+b.x*s,Y+b.y*s,b.w*s,b.h*s),podAt=async(k,x,y,s,r)=>{g.save();g.translate(x,y);g.rotate(r);for(const b of podBits(k))await put(b,-300*s,0,s);g.restore()};
 const q=day();let text;
 if(mode=='vote'){const e=await img('earth');g.drawImage(e,-140,930,1360,706);g.fillStyle='rgba(7,8,24,.45)';g.fillRect(0,1010,1080,340);T('Who would you save?',140,122);await podAt(q.a,290,196,.6,-.03);await podAt(q.b,790,210,.6,.04);
  for(const[w,x]of[[q.a,290],[q.b,790]]){T(P[w].n,1062,58,'700','Grenze',x,460);T('“'+P[w].say+'”',1112,37,'400','"EB Garamond"',x,420)}
  T('marvynmylk.com/save',1318,40,'600','"EB Garamond"',540,980,'#ffcf70');text=`There’s one spot left in town. It’s ${nm(q.a)} or ${nm(q.b)}. I’m not telling you who I saved. Who would you pick? marvynmylk.com/save`}
 else{const n=st.hist.flatMap(saved).length;T(n==1?'We saved somebody.':`We’ve saved ${n} people.`,128,104);const S=s=>s,B=(n,l,s)=>spr('h-'+n,l[0],l[1],s/M['h-'+n][4]),Y=150,all=[...new Set(st.hist.flatMap(saved).map(lotOf))];
  const out=st.hist.flatMap(lost);for(let i=0;i<out.length;i++)await podAt(out[i],[110,960,230,830,120,980,390][i],[185,180,330,330,470,470,170][i],.17,i%2?.1:-.1);
  const hill=async(n,y)=>{const i=await img('h-'+n);g.drawImage(i,0,y+Y,1080,1080*i.height/i.width)};await hill('hillb',690);const bl=B('block',[545,800],.66);await put(bl,0,Y);
  const[x,y]=count(cur()),s=bl.w/M['h-block'][0];for(let i=0;i<64;i++){const p=spot(i);g.fillStyle=i<x+y?'#ffdf9c':'#1d1932';g.fillRect(bl.x+p.x*s,Y+bl.y+p.y*s,bl.w*.051,bl.h*.05)}
  const row=async ks=>{for(const k of ks)if(all.includes(k))await put(B(k,LOT[k],LOT[k][2]),0,Y)};await row(['pepper','buck']);await hill('hillf',850);await row(['theo','dot','sisters','gwen','earl','stranger']);
  g.fillStyle='#16283a';g.fillRect(0,1338-70,1080,90);T('Help us pick tomorrow. marvynmylk.com/save',1322,40,'600','"EB Garamond"',540,1000,'#ffcf70');text=`We’re building a town one stranger at a time. Every day we vote on who gets in. Come help us pick tomorrow. marvynmylk.com/save`}
 const u=c.toDataURL('image/jpeg',.9);box.innerHTML=`<img class="pic" alt="Your picture to post" src="${u}"><p class="c soft">Press and hold the picture to save it.</p><p class="c" id="st">${esc(text)}</p><button class="txt" data-copy>Copy the words</button>`}
// ---- sky
function stars(g,w,h,k=1){let a=7;const r=()=>(a=(a*16807)%2147483647)/2147483647;for(let i=0;i<110;i++){g.fillStyle=`rgba(255,241,218,${.15+r()*.55})`;g.beginPath();g.arc(r()*w,r()*h,(.5+r()*.9)*k,0,7);g.fill()}}
const sky=()=>{const c=$('#sky'),r=Math.min(devicePixelRatio||1,2);c.width=innerWidth*r;c.height=innerHeight*r;stars(c.getContext('2d'),c.width,c.height,r)};addEventListener('resize',sky);sky();draw();
})();
