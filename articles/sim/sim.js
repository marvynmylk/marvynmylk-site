(function(){
/* The page around the season. Each page sets window.SIM: f = format, lock = hide the format buttons, casts, name, short (address on the picture), hoh = say Head of Household. */
var C=window.SIM||{},GAMES=[['house','Big Brother style','A captain puts two people on the block. Everybody else votes.'],['island','Survivor style','Two teams, then a merge. Everybody votes. One hidden idol.'],['traitors','Traitors style','A few people are secretly Traitors. Everybody else has to find them.']],
TWIST={house:'Add twists: a double vote night, and one person comes back',island:'Add twists: a double vote night, and one person comes back',traitors:'Add twists: shields and a double banishment night'},
CASTS=C.casts||[['Famous villains','Dracula, Captain Hook, Medusa, The Queen of Hearts, Mr. Hyde, Lady Macbeth, Long John Silver, The Big Bad Wolf, Professor Moriarty, Scrooge, Captain Ahab, The Evil Stepmother'],['Fairy tale people','Cinderella, Pinocchio, Goldilocks, Snow White, Rapunzel, Hansel, Gretel, Jack, Red Riding Hood, The Frog Prince, Rumpelstiltskin, Humpty Dumpty'],['Old book legends','Dracula, Elizabeth Bennet, Sherlock Holmes, Medusa, Jay Gatsby, Lady Macbeth, Robin Hood, Captain Ahab, Cleopatra, Scrooge, Dorothy Gale, The Creature']];
var el=document.getElementById('sim'),out=document.getElementById('eps'),end=document.getElementById('end'),S,st={n:[],f:C.f||'house',t:1,k:1,s:''},shown=0;
function $(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function parse(v){var seen={};return v.split(/[\n,;|]+/).map(function(x){return x.trim().replace(/\s+/g,' ').slice(0,28)}).filter(function(x){var k=x.toLowerCase();if(!x||seen[k])return false;return seen[k]=1})}
function seed(){var a='abcdefghjkmnpqrstuvwxyz23456789',s='';for(var i=0;i<6;i++)s+=a[Math.floor(Math.random()*a.length)];return s}
function enc(x){return encodeURIComponent(x).replace(/%20/g,'+').replace(/[()'*!]/g,function(c){return'%'+c.charCodeAt(0).toString(16)})}
function link(){return location.origin+location.pathname+'#f='+st.f+'&t='+st.t+(tr()?'&k='+st.k:'')+'&s='+st.s+'&n='+st.n.map(enc).join(',')}
function readLink(){var q={};location.hash.slice(1).split('&').forEach(function(p){var i=p.indexOf('=');if(i>0)q[p.slice(0,i)]=p.slice(i+1)});if(!q.n||!q.s)return false;
try{var n=parse(q.n.split(',').map(function(x){return decodeURIComponent(x.replace(/\+/g,' ')).replace(/[,|;\n]/g,' ')}).join('\n'))}catch(e){return false}
if(n.length<6||n.length>20)return false;st={n:n,f:q.f==='island'||q.f==='traitors'?q.f:'house',t:q.t==='0'?0:1,k:q.k==='0'?0:1,s:q.s.replace(/[^\w-]/g,'').slice(0,20)};return true}
function tr(){return st.f==='traitors'}
function run(x){return(tr()?traitors:season)(st.n,st.s,{fmt:st.f,tw:st.t,run:x||0})}
function wins(){return S.wins||[S.win]}
function head(){var w=wins();return w.length<3?w.map(function(i){return st.n[i]}).join(' and '):S.side?'The Traitors':'The Faithfuls'}
function hoh(t){return C.hoh&&st.f==='house'?t.replace(/wins captain/g,'wins Head of Household'):t}
function hue(i){return'hsl('+Math.round(i*360/st.n.length+12)+' 52% 40%)'}
function ini(x){var w=x.replace(/[^\p{L}\p{N} ]/gu,'').split(' ').filter(Boolean);return((w[0]||'?')[0]+(w[1]?w[w.length-1][0]:(w[0]||'')[1]||'')).toUpperCase()}
function face(i,c){var b=$('i','fc'+(c?' '+c:''),ini(st.n[i]));b.style.background=hue(i);return b}
function fill(p,t){t.split(/(\{\d+\})/).forEach(function(x){var m=/^\{(\d+)\}$/.exec(x);p.appendChild(m?$('b','',st.n[+m[1]]):document.createTextNode(hoh(x)))})}
function btn(t,c,f){var b=$('button',c,t);b.type='button';b.addEventListener('click',f);return b}
function setup(msg){
 out.innerHTML='';end.innerHTML='';el.innerHTML='';shown=0;
 var p=$('div','pad');p.appendChild($('h2','',C.lock?'Tap a cast to start':'Pick a game, then a cast'));var fmAt=p.appendChild($('div'));
 var cs=$('div','casts');CASTS.forEach(function(c){var b=btn(c[0],'',function(){st.n=parse(c[1]);st.s=seed();start()});b.appendChild($('span','','Play'));cs.appendChild(b)});p.appendChild(cs);
 p.appendChild($('p','own','Or put your own friends in.'));
 var ta=$('textarea');ta.rows=3;ta.id='cast';ta.placeholder='Six to twenty names, with commas';ta.setAttribute('aria-label','Your cast, with commas');ta.autocomplete='off';ta.value=st.n.join(', ');p.appendChild(ta);
 var c=$('p','cnt');c.setAttribute('role','status');p.appendChild(c);
 var tw=$('label','tw'),ck=$('input'),twt=$('span');ck.type='checkbox';ck.checked=!!st.t;ck.addEventListener('change',function(){st.t=ck.checked?1:0});tw.appendChild(ck);tw.appendChild(twt);p.appendChild(tw);
 var kn=$('label','tw'),kc=$('input');kc.type='checkbox';kc.checked=!!st.k;kc.addEventListener('change',function(){st.k=kc.checked?1:0});kn.appendChild(kc);kn.appendChild($('span','','Tell me who the Traitors are. Turn this off to guess.'));p.appendChild(kn);
 function fit(){twt.textContent=TWIST[st.f];kn.hidden=!tr()}
 if(!C.lock){var fm=$('div','fm');GAMES.forEach(function(f){var b=btn('','',function(){st.f=f[0];fit();[].forEach.call(fm.children,function(x){x.setAttribute('aria-pressed',x===b)})});b.appendChild($('strong','',f[1]));b.appendChild($('span','',f[2]));b.setAttribute('aria-pressed',st.f===f[0]);fm.appendChild(b)});fmAt.appendChild(fm)}else if(C.f)st.f=C.f;
 fit();
 var go=btn('Start the season','main',function(){st.n=parse(ta.value);st.s=seed();start()});
 function chk(){var n=parse(ta.value).length;go.disabled=n<6||n>20;c.textContent=n===0?'':n<6?n+' so far. Add '+(6-n)+' more.':n>20?n+' names. There\'s only room for 20.':n+' players.'}
 ta.addEventListener('input',chk);
 var b=$('div','bot');b.appendChild(go);p.appendChild(b);el.appendChild(p);chk();if(msg)ta.focus()}
/* a red ring marks a Traitor: during the season if the viewer asked to know, always at the end */
function isT(e,i){return!!(tr()&&e&&e.tr&&e.tr[i]&&(st.k||e.no===S.eps.length))}
function wall(){var w=document.getElementById('wall');if(!w)return;var left=shown?(S.eps[shown-1].left||S.fin):st.n.map(function(_,i){return i}),last=shown===S.eps.length;w.innerHTML='';st.n.forEach(function(x,i){var d=$('div',(left.indexOf(i)<0?'gone':'')+(last&&wins().indexOf(i)>=0?' won':'')+(isT(shown?S.eps[shown-1]:null,i)?' tr':''));d.appendChild(face(i));d.appendChild($('span','',x));w.appendChild(d)});
 document.getElementById('lft').textContent=(last?head()+' won.':left.length+' left')+(tr()&&shown&&(st.k||last)?' A red ring means Traitor.':'')}
function start(sent){
 S=run();shown=0;out.innerHTML='';end.innerHTML='';el.innerHTML='';
 try{history.replaceState(null,'',link().slice(location.origin.length))}catch(e){}
 var p=$('div','pad');p.appendChild($('h2','',sent?'You\'ve been sent a season':tr()?'Meet the cast':'Move-in day'));p.appendChild($('p','cnt')).id='lft';
 var w=$('div','wall');w.id='wall';p.appendChild(w);var b=$('div','bot');b.appendChild(btn('Play episode 1','main',next));b.appendChild(btn('Change the cast','lnk',function(){try{history.replaceState(null,'',location.pathname)}catch(e){}setup(1);el.scrollIntoView({block:'start'})}));p.appendChild(b);el.appendChild(p);wall();if(!sent)el.scrollIntoView({block:'start'})}
function card(e){var d=$('section','ep');d.tabIndex=-1;d.appendChild($('h3','',e.title));e.lines.forEach(function(l){var hide=l.s&&!st.k;if(hide&&!l.h)return;var x=$('p',hide?'':l.k);fill(x,hide?l.h:l.t);d.appendChild(x)});
 if(e.left&&e.no<S.eps.length){var f=$('div','row');f.setAttribute('aria-label',e.left.length+' left');e.left.forEach(function(i){f.appendChild(face(i,isT(e,i)?'tr':''))});e.out.forEach(function(i){f.appendChild(face(i,'gone'))});d.appendChild(f)}return d}
function next(){step(1)}
function step(k){var nav=document.getElementById('nav');if(nav)nav.remove();el.querySelector('.bot .main')&&el.querySelector('.bot .main').remove();
 var first;while(k--&&shown<S.eps.length){var c=card(S.eps[shown++]);out.appendChild(c);first=first||c}
 wall();
 if(shown<S.eps.length){nav=$('div','nav');nav.id='nav';nav.appendChild(btn(shown===S.eps.length-1?'Play the finale':'Next episode','main',next));nav.appendChild(btn('Skip to the end','alt',function(){step(99)}));out.appendChild(nav)}
 else finish();
 (shown===S.eps.length&&!first.nextSibling?first:first).scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});first.focus({preventScroll:true})}
function ord(n){var s=['th','st','nd','rd'],v=n%100;return n+(s[(v-20)%10]||s[v]||s[0])}
function cell(v,i){var x=String(v),o=/X$/.test(x);x=x.replace('X','');if(x==='M')return['Murdered','x'];if(x==='C')return[C.hoh?'HoH':'Captain','c'];if(x==='I')return['Immune','c'];if(x==='B')return[o?'Out':'Block',o?'x':'k'];if(x==='F')return['Finalist','c'];if(x==='')return[tr()?'Banished':'Out','x'];return[st.n[+x]+(o?' (out)':''),o?'x':'']}
function say(b,t){var o=b.textContent;b.textContent=t;setTimeout(function(){b.textContent=o},2200)}
function copy(t,b){function old(){var a=$('textarea');a.value=t;document.body.appendChild(a);a.select();var ok=false;try{ok=document.execCommand('copy')}catch(e){}a.remove();say(b,ok?'Copied':'Copy blocked by your browser')}if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){say(b,'Copied')},old);else old()}
/* everybody who shares the money finished first */
function place(k){return ord(k<wins().length?1:k+1)}
function md(x){return x.replace(/([\\*_\[\]~`^|])/g,'\\$1')}
function reddit(){var n=st.n.map(md);if(tr())return'**'+md(head())+' won '+S.score+'**\n\n|Place|Player|Side|What happened|\n|:-|:-|:-|:-|\n'+S.order.map(function(i,k){return'|'+place(k)+'|'+n[i]+'|'+(S.T[i]?'Traitor':'Faithful')+'|'+S.P[i].how+'|'}).join('\n')+'\n\n[Watch this exact season]('+link()+')';return'**'+n[S.win]+' won, '+S.score+'**\n\n|Place|Player|Competitions won|Votes against|\n|:-|:-|:-|:-|\n'+S.order.map(function(i,k){return'|'+place(k)+'|'+n[i]+'|'+S.P[i].w+'|'+S.P[i].v+'|'}).join('\n')+'\n\n[Watch this exact season]('+link()+')'}
function poster(){var c=$('canvas');c.width=1080;c.height=1350;var x=c.getContext('2d'),F=function(s){return'800 '+s+'px "Barlow Condensed",Impact,sans-serif'},WN=wins(),W=head().toUpperCase();
 var g=x.createRadialGradient(540,300,60,540,420,1000);g.addColorStop(0,'#7a4a1e');g.addColorStop(1,'#1b1530');x.fillStyle=g;x.fillRect(0,0,1080,1350);x.textAlign='center';x.textBaseline='middle';
 function dot(i,cx,cy,rad,on){x.beginPath();x.arc(cx,cy,rad,0,7);x.fillStyle=on?'hsl('+Math.round(i*360/st.n.length+12)+',52%,40%)':'#4a4458';x.fill();if(on){x.lineWidth=16;x.strokeStyle='#f3b37a';x.stroke()}x.fillStyle=on?'#fff':'#cfc7da';x.font=F(rad*.85);x.fillText(ini(st.n[i]),cx,cy+rad*.05)}
 if(WN.length===1)dot(WN[0],540,290,170,1);else{var sh=WN.slice(0,5),R=sh.length===2?135:sh.length===3?115:sh.length===4?92:76;sh.forEach(function(i,k){dot(i,540+(k-(sh.length-1)/2)*(R*2+34),300,R,1)})}
 var z=190;x.font=F(z);while(x.measureText(W).width>980&&z>60){z-=4;x.font=F(z)}x.fillStyle='#fbefd8';x.fillText(W,540,590);
 x.font=F(92);x.fillStyle='#f3b37a';x.fillText(tr()?(S.side&&WN.length===1?'WAS A TRAITOR. WON '+S.score:'WON '+S.score):'WON THE SEASON, '+S.score.toUpperCase(),540,730);
 var o=S.order.slice(WN.length),per=o.length>12?10:o.length>6?Math.ceil(o.length/2):o.length,rd=o.length>12?40:56;
 o.forEach(function(i,k){var row=Math.floor(k/per),m=Math.min(per,o.length-row*per),gap=rd*2+20;dot(i,540+(k%per-(m-1)/2)*gap,880+row*gap,rd,0)});
 x.font=F(64);x.fillStyle='#fbefd8';x.beginPath();x.roundRect(170,1180,740,110,55);x.fill();x.fillStyle='#1b1530';x.fillText('marvynmylk.com/'+(C.short||'simulator'),540,1238);return c}
function saved(){var d=$('section','saved'),k=$('div','bk'),im=$('img');im.src='../images/the-monster-on-tv-cover.jpg';im.alt='The Monster on TV cover';im.width=96;im.height=153;k.appendChild(im);var t=$('div');t.appendChild($('h2','',head()+' won. But would America have saved them?'));t.appendChild($('p','','In my novel, eight players are on a flying saucer, and America votes on who stays.'));var a=$('a','go','See The Monster on TV');a.href='../the-monster-on-tv/';t.appendChild(a);k.appendChild(t);d.appendChild(k);
 var real=document.querySelector('form.signup');if(!real)return d;
 var f=$('form'),l=$('label','','Want to know the day it\'s out?'),i=$('input'),b=$('button','main','Tell me'),say=$('p','say');l.htmlFor=i.id='winmail';i.type='email';i.required=true;i.placeholder='Your email';i.autocomplete='email';b.type='submit';say.setAttribute('role','status');[l,i,b,say].forEach(function(e){f.appendChild(e)});
 /* sends the page's one real sign-up form, tagged so these can be counted */
 f.addEventListener('submit',function(e){e.preventDefault();var sp=real.querySelector('[name="signup-spot"]'),was=sp&&sp.value,main=real.parentNode.querySelector('.st'),mb=real.querySelector('button[type=submit]');if(mb.disabled)return;b.disabled=true;if(sp)sp.value='simulator-winner';real.querySelector('[name=email]').value=i.value;
  var o=new MutationObserver(function(){say.textContent=main.textContent;if(/^Adding/.test(main.textContent))return;o.disconnect();b.disabled=false;if(sp)sp.value=was;if(/^You/.test(main.textContent)){l.remove();i.remove();b.remove()}});o.observe(main,{childList:true,characterData:true,subtree:true});real.requestSubmit()});
 d.appendChild(f);return d}
function finish(){end.innerHTML='';
 var w=$('div','champ');var fw=$('div','faces'+(wins().length>1?' many':''));wins().slice(0,8).forEach(function(i){fw.appendChild(face(i,S.side?'tr':''))});w.appendChild(fw);w.appendChild($('h2','',head()+(wins().length>1?' win':' wins')));w.appendChild($('p','',tr()?(S.side?(wins().length>1?'They were Traitors':S.first[S.win]?'They were a Traitor the whole time':'They joined the Traitors late')+' and took all '+S.score+'.':(wins().length>1?wins().map(function(i){return st.n[i]}).join(', ').replace(/, ([^,]*)$/,' and $1')+' caught every Traitor and split '+S.score+'.':'They outlasted every Traitor and won '+S.score+'.')):'The jury voted '+S.score+'. '+S.P[S.win].w+(S.P[S.win].w===1?' competition won, ':' competitions won, ')+S.P[S.win].v+(S.P[S.win].v===1?' vote':' votes')+' against all season.'));
 var a=$('div','acts');
 a.appendChild(btn('Post the winner','main',function(){var c=poster(),nm=head();c.toBlob(function(bl){function show(){var o=w.querySelector('.shot');if(o)o.remove();o=$('div','shot');var im=$('img');im.src=c.toDataURL('image/jpeg',.92);im.alt=nm+' won, '+S.score;o.appendChild(im);o.appendChild($('p','','Press and hold the picture to save it.'));w.appendChild(o);o.scrollIntoView({block:'center'})}
  var f=null;try{f=new File([bl],'season-winner.png',{type:'image/png'})}catch(e){}
  if(f&&navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f]}).catch(function(e){if(e.name!=='AbortError')show()});else show()},'image/png')}));
 a.appendChild(btn('Send this season','alt',function(){var b=this,u=link(),t='Watch what happened to this cast.';if(navigator.share)navigator.share({title:C.name||'Reality show simulator',text:t,url:u}).catch(function(){});else copy(u,b)}));
 a.appendChild(btn('Copy the results for Reddit','alt',function(){copy(reddit(),this)}));
 a.appendChild(btn('Same cast, new season','alt',function(){st.s=seed();start()}));w.appendChild(a);end.appendChild(w);end.appendChild(saved());
 end.appendChild($('h2','','How everybody finished'));
 var t=$('div','tb'),tt=$('table'),h=$('tr');(tr()?['','Player','Side','What happened']:['','Player','Wins','Votes against']).forEach(function(x){h.appendChild($('th','',x))});tt.appendChild(h);S.order.forEach(function(i,k){var r=$('tr');r.appendChild($('td','',place(k)));r.appendChild($('td','',st.n[i]));r.appendChild($('td',tr()&&S.T[i]?'tt':'',tr()?(S.T[i]?'Traitor':'Faithful'):S.P[i].w));r.appendChild($('td','',tr()?S.P[i].how:S.P[i].v));tt.appendChild(r)});t.appendChild(tt);end.appendChild(t);
 end.appendChild($('h2','','Who voted for who'));end.appendChild($('p','cap','Swipe the chart sideways.'));
 var v=$('div','tb vc');v.tabIndex=0;v.setAttribute('aria-label','Voting chart');tt=$('table');h=$('tr');h.appendChild($('th','','Player'));S.hist.forEach(function(x,k){h.appendChild($('th','',x.e===S.eps.length?(tr()?'Finale':'Final 3'):'Ep '+x.e))});if(!tr())h.appendChild($('th','','Jury'));tt.appendChild(h);
 S.order.forEach(function(i){var r=$('tr');r.appendChild($('th','',st.n[i]));S.hist.forEach(function(x){if(i in x.v){var c=cell(x.v[i],i);r.appendChild($('td',c[1],c[0]))}else r.appendChild($('td','no',''))});if(!tr()){var j=S.jury[i];r.appendChild($('td',j==='W'?'c':'',j==='W'?'Winner':j==='F'?'Finalist':j==null?'':st.n[j]))}tt.appendChild(r)});v.appendChild(tt);end.appendChild(v);
 var o=$('div','odd');o.appendChild($('h2','','Was that luck?'));var op=$('p','',tr()?'Run this same cast 1,000 more times with the same first Traitors. Everything else changes.':'Run this same cast 1,000 more times. Everybody keeps their skills and first impressions, and everything else changes.');o.appendChild(op);
 var rb=btn('Run it 1,000 times','alt',function(){rb.disabled=true;var won={},tw=0,k=0;(function go(){var t0=Date.now();while(k<1000&&Date.now()-t0<40){k++;var z=run(k);tw+=z.side||0;(z.wins||[z.win]).forEach(function(i){won[i]=(won[i]||0)+1})}
 if(k<1000){rb.textContent=k+' seasons';return setTimeout(go,0)}rb.remove();var ids=st.n.map(function(_,i){return i}).sort(function(a,b){return(won[b]||0)-(won[a]||0)}),mx=won[ids[0]];
 op.textContent=tr()?'The Traitors won '+Math.round(tw/10)+'% of the time. The bars show how often each person was one of the winners.':(ids[0]===S.win?st.n[S.win]+' was the favorite all along.':st.n[ids[0]]+' wins this cast most often. '+st.n[S.win]+' wins '+((won[S.win]||0)/10).toFixed(0)+'% of the time.');
 ids.forEach(function(i){var d=$('div','bar'),u=$('u');d.appendChild($('span','',st.n[i]));u.style.width=Math.max(1,(won[i]||0)/mx*100)+'%';var g=$('i');g.appendChild(u);d.appendChild(g);d.appendChild($('b','',((won[i]||0)/10).toFixed((won[i]||0)<100?1:0)+'%'));o.appendChild(d)})})()});o.appendChild(rb);end.appendChild(o)}
if(readLink())start(true);else setup();
addEventListener('hashchange',function(){if(readLink())start(true)});
})();
