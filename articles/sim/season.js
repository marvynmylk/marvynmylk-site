(function(){
/* One full reality show season. Same names + same seed = same season, every time.
   {3} in a line means player 3; the page swaps in the name safely. */
function rng(str){var h=1779033703^str.length;for(var i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}
return function(){h=h+0x6D2B79F5|0;var t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
var ALLY=['The Night Shift','The Back Porch','Table Four','The Quiet Ones','The Snack Drawer','No New Friends','The Early Risers','The Laundry Room','The Good Couch','Plan B'],
COMPS={phys:['a balance beam that never stops moving','a rope wall in the rain','a sandbag race','a greased obstacle course','a hang-on-the-longest endurance test'],ment:['a memory test about the season so far','a giant slide puzzle','a spelling race with missing letters','a counting game with a very wrong clock','a maze in the dark']},
CLOSE=['{a} and {b} stay up until 3 a.m. talking. They\'re close now.','{a} tells {b} something nobody else in there knows.','{a} saves the last piece of cake for {b}. {b} notices.','{a} and {b} find out they grew up on the same kind of street.','{b} has a rough day. {a} sits with them until it passes.','{a} teaches {b} a card game. {b} wins every hand after that.'],
FIGHT=['{a} and {b} fight about dishes. It isn\'t about dishes.','{a} hears their own name through a door. The voice is {b}\'s.','{b} eats {a}\'s labeled leftovers. {a} reads the label out loud to everybody.','{a} calls {b} "sweet" in front of everyone. {b} doesn\'t take it well.','{a} asks {b} a simple question. {b} takes eleven seconds to answer.','{a} catches {b} in a small lie and starts wondering about the big ones.'],
BIT=['{a} tells the cameras they\'re running this place. They are not running this place.','{a} hasn\'t been in one strategy talk all week and thinks that\'s a good sign.','{a} names a lamp. By dinner, everybody\'s calling it that.','{a} practices their winner speech in the bathroom. The bathroom echoes.','{a} counts the votes on their fingers, frowns, and starts over.','{a} cries at a commercial they\'re describing from memory.','{a} makes dinner for everybody. It\'s bad. Everybody finishes it.','{a} says "I\'m just here to play my game" for the fourth time today.','{a} has a whole plan drawn out in cereal.','{a} sleeps through the entire argument and asks what they missed.'];
function season(names,seed,o){
o=o||{};var n=names.length,rs=rng('cast|'+seed+'|'+names.join('|')),r=rng('run|'+(o.run||0)+'|'+seed+'|'+names.join('|')),isl=o.fmt==='island';
var P=names.map(function(){return{phys:rs()*2-1,ment:rs()*2-1,warm:rs()*2-1,sly:rs()*2-1,w:0,v:0,out:null}});
var A=P.map(function(p,i){return P.map(function(q,j){return i===j?0:(rs()-.5)*5+q.warm*1.6})});
var alive=names.map(function(_,i){return i}),eps=[],gone=[],ally=[],used={},ep=0,lastCap=-1,cur,back=false,dbl=false,idol=-1,idolOut=false,teams=null,tnames=['Orange','Blue'],hist=[];
function N(i){return'{'+i+'}'}
function pick(a){return a[Math.floor(r()*a.length)]}
function L(a){a=a.map(N);return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]}
function line(t,k){cur.lines.push({t:t,k:k||''})}
function say(bank,a,b){var l=bank.filter(function(x){return !used[x]});if(!l.length){bank.forEach(function(x){delete used[x]});l=bank}var t=pick(l);used[t]=1;line(t.replace(/\{a\}/g,N(a)).replace(/\{b\}/g,b==null?'':N(b)))}
function bump(a,b,x){A[a][b]=Math.max(-10,Math.min(10,A[a][b]+x));A[b][a]=Math.max(-10,Math.min(10,A[b][a]+x))}
function mates(a,b){return ally.some(function(g){return g.m.indexOf(a)>=0&&g.m.indexOf(b)>=0})}
function threat(i){return P[i].w*1.1+Math.max(0,P[i].warm)*1.2+Math.max(0,P[i].sly)*.8}
/* how much a wants b to stay: friendship, alliance, then fear of a strong player, which grows as the season gets short */
function keep(a,b){return A[a][b]+(mates(a,b)?4:0)-threat(b)*(.25+.55*(1-alive.length/n))*(1.2+P[a].sly*.6)}
function comp(ids,key){var best=-1,bv=-99;ids.forEach(function(i){var v=P[i][key]*.85+(r()+r()+r()-1.5)*2;if(v>bv){bv=v;best=i}});return best}
function low(a,ids){var best=ids[0],bv=99;ids.forEach(function(b){var v=keep(a,b)+(r()-.5)*4;if(v<bv){bv=v;best=b}});return best}
function tally(v){var c={},m=0,t=[];Object.keys(v).forEach(function(k){c[v[k]]=(c[v[k]]||0)+1});Object.keys(c).forEach(function(k){if(c[k]>m)m=c[k]});Object.keys(c).forEach(function(k){if(c[k]===m)t.push(+k)});return{c:c,m:m,t:t}}
function count(t,x){var s=Object.keys(t.c).map(function(k){return t.c[k]}).sort(function(a,b){return b-a});return s.join(' to ')}
function leave(x,v){
 alive=alive.filter(function(i){return i!==x});gone.push(x);cur.out.push(x);if(teams)teams=teams.map(function(t){return t.filter(function(i){return i!==x})});
 if(v)Object.keys(v).forEach(function(k){k=+k;if(v[k]!==x||k===x)return;A[x][k]-=1.5;if(mates(k,x)){A[x][k]-=3;if(!cur.bet){cur.bet=1;line(N(k)+' voted out their own ally.','hot')}ally.forEach(function(g){if(g.m.indexOf(k)>=0&&g.m.indexOf(x)>=0)g.m.forEach(function(q){if(q!==k&&q!==x)A[q][k]-=2.5})})}});
 ally.forEach(function(g){g.m=g.m.filter(function(i){return i!==x})});ally=ally.filter(function(g){return g.m.length>1})}
function note(row){hist.push({e:cur.no,v:row})}
function social(k){
 var i,a,b,x;for(i=0;i<k;i++){x=r();a=pick(alive);var near=teams?teams[teams[0].indexOf(a)>=0?0:1]:alive;b=pick(near.filter(function(q){return q!==a}));
 if(b==null)return;
 if(x<.36){if(A[a][b]<-2)bump(a,b,-1),say(FIGHT,a,b),bump(a,b,-1.5);else{say(CLOSE,a,b);bump(a,b,2.5)}}
 else if(x<.68){if(A[a][b]>4)say(CLOSE,a,b),bump(a,b,1);else{say(FIGHT,a,b);bump(a,b,-2.5)}}
 else say(BIT,a)}}
function alliance(){
 var pool=alive.filter(function(i){return !ally.some(function(g){return g.m.indexOf(i)>=0})});if(pool.length<3||alive.length<5||ally.length>1)return;
 var best=null,bv=1.2;pool.forEach(function(a){pool.forEach(function(b){if(a<b&&A[a][b]+A[b][a]>bv&&(!teams||teams.some(function(t){return t.indexOf(a)>=0&&t.indexOf(b)>=0}))){bv=A[a][b]+A[b][a];best=[a,b]}})});
 if(!best)return;var cap=Math.min(5,Math.max(3,Math.floor(alive.length/3)));
 while(best.length<cap){var c=-1,cv=.8;pool.forEach(function(q){if(best.indexOf(q)>=0||(teams&&!teams.some(function(t){return t.indexOf(q)>=0&&t.indexOf(best[0])>=0})))return;var s=best.reduce(function(z,m){return z+A[q][m]+A[m][q]},0)/best.length;if(s>cv){cv=s;c=q}});if(c<0)break;best.push(c)}
 if(best.length<3)return;var nm=ALLY.filter(function(x){return !used[x]})[0+Math.floor(r()*ALLY.filter(function(x){return !used[x]}).length)];if(!nm)return;used[nm]=1;ally.push({n:nm,m:best});line(L(best)+' start an alliance. They call it '+nm+'.','ally')}
function open(t){cur={no:++ep,title:t,lines:[],out:[]};eps.push(cur)}
/* house: a captain names two, the veto can save one, everyone else votes */
function houseVote(short){
 var el=alive.filter(function(i){return i!==lastCap||alive.length<4}),key=r()<.5?'phys':'ment',cap=comp(el,key),row={};P[cap].w++;lastCap=cap;
 line(N(cap)+' wins captain in '+pick(COMPS[key])+'.','win');
 var rest=alive.filter(function(i){return i!==cap}).sort(function(a,b){return keep(cap,a)-keep(cap,b)+(r()-.5)*2}),nom=[rest[0],rest[1]];
 line(N(cap)+' puts '+L(nom)+' on the block.');
 if(alive.length>4||!short){
 var ot=alive.filter(function(i){return i!==cap&&nom.indexOf(i)<0}),pl=[cap].concat(nom);while(pl.length<6&&ot.length)pl.push(ot.splice(Math.floor(r()*ot.length),1)[0]);
 var vk=r()<.5?'phys':'ment',vt=comp(pl,vk),sv=-1;P[vt].w++;
 if(nom.indexOf(vt)>=0)sv=vt;else if(vt!==cap){var f=nom.slice().sort(function(a,b){return keep(vt,b)-keep(vt,a)})[0];if(keep(vt,f)>3.4)sv=f}
 var rep=rest.filter(function(i){return i!==vt&&nom.indexOf(i)<0});
 if(sv>=0&&!rep.length&&sv!==vt)sv=-1;
 if(sv<0)line(N(vt)+' wins the veto and leaves the block alone.','win');
 else{line(N(vt)+' wins the veto and '+(sv===vt?'walks off the block.':'pulls '+N(sv)+' off the block.'),'win');if(rep.length){nom=nom.filter(function(i){return i!==sv}).concat(rep[0]);line(N(cap)+' has to pick again. It\'s '+N(rep[0])+'.')}else nom=nom.filter(function(i){return i!==sv})}}
 row[cap]='C';nom.forEach(function(i){row[i]='B'});
 var vs=alive.filter(function(i){return i!==cap&&nom.indexOf(i)<0}),v={},x;
 if(nom.length<2){x=nom[0];line('There\'s nobody else to put up. '+N(x)+' is out.','out')}
 else{vs.forEach(function(i){v[i]=low(i,nom);row[i]=v[i];P[v[i]].v++});var t=tally(v);
 if(t.t.length===1){x=t.t[0];line(vs.length===1?N(vs[0])+' has the only vote, and it sends '+N(x)+' home.':t.m===vs.length?N(x)+' is out. Nobody voted to keep them.':N(x)+' is out, '+count(t,x)+'.','out')}
 else{x=low(cap,nom);line('It\'s a tie. '+N(cap)+' breaks it and sends '+N(x)+' home.','out')}}
 row[x]=row[x]==='B'?'BX':'X';note(row);leave(x,v)}
/* island: everybody votes. imm can't be voted for */
function tribal(ids,imm){
 var row={},v={},can=ids.filter(function(i){return i!==imm}),x;if(imm>=0)row[imm]='I';
 var tgt=can.slice().sort(function(a,b){return ids.reduce(function(z,i){return z+(i===a?0:keep(i,a))-(i===b?0:keep(i,b))},0)});
 ids.forEach(function(i){var c=can.filter(function(q){return q!==i});var two=c.filter(function(q){return tgt.slice(0,3).indexOf(q)>=0});v[i]=low(i,two.length?two:c);row[i]=v[i]});
 var played=-1;if(idol>=0&&ids.indexOf(idol)>=0&&idol!==imm&&ids.length>3){var ag=ids.filter(function(i){return v[i]===idol}).length;if(r()<(ag?.35+.12*ag:.12)||alive.length<=5){played=idol;idol=-1;idolOut=true}}
 ids.forEach(function(i){P[v[i]].v++});
 var ok={};Object.keys(v).forEach(function(k){if(v[k]!==played)ok[k]=v[k]});
 if(played>=0){var c=ids.length-Object.keys(ok).length;line(N(played)+' plays the hidden idol. '+(c?c+(c===1?' vote doesn\'t':' votes don\'t')+' count.':'Nobody had voted for them.'),'hot')}
 var t=tally(ok);
 if(!t.t.length){can=can.filter(function(i){return i!==played});x=can.length?can.slice().sort(function(a,b){return ids.reduce(function(z,i){return z+(i===a?0:keep(i,a))-(i===b?0:keep(i,b))},0)})[0]:played;line('Every vote was for '+N(played)+', so they vote again. '+N(x)+' is out.','out')}
 else if(t.t.length===1){x=t.t[0];line(N(x)+' is out, '+count(t,x)+'.','out')}
 else{var w=ids.filter(function(i){return t.t.indexOf(i)<0}),v2={};w.forEach(function(i){v2[i]=low(i,t.t)});var t2=tally(v2);
 if(w.length&&t2.t.length===1){x=t2.t[0];line('A tie. They vote again, and '+N(x)+' is out.','out')}else{x=pick(t.t);line('Tied twice. They draw rocks, and '+N(x)+' pulls the wrong one.','out')}}
 row[x]=row[x]+'X';note(row);leave(x,v)}
function merge(){teams=null;line('The teams are done. From here on, it\'s everybody for themselves.','hot')}
if(isl&&n>=8){var mix=alive.slice();for(var z=mix.length-1;z>0;z--){var q=Math.floor(rs()*(z+1)),h=mix[z];mix[z]=mix[q];mix[q]=h}teams=[mix.slice(0,Math.ceil(n/2)),mix.slice(Math.ceil(n/2))]}
var fin=isl&&n>=9?3:2,guard=0,startTeams=teams&&teams.map(function(t){return t.slice()});
while(alive.length>(isl?fin:3)&&guard++<60){
 var c0=alive.length,mrg=teams&&(alive.length<=Math.ceil(n*.6)||Math.min(teams[0].length,teams[1].length)<3);
 open(ep===0?'Move-in day':mrg?'The merge':!isl&&alive.length===4?'Final four':isl&&alive.length===fin+1?'The last vote before the end':'Episode '+(ep+1));
 if(ep===1&&teams)teams.forEach(function(t,i){line(tnames[i]+' team: '+L(t)+'.')});
 if(mrg)merge();
 if(o.tw&&!back&&!mrg&&!teams&&n>=10&&gone.length>=3&&alive.length<=Math.ceil(n*.6)&&alive.length>4){back=true;var g=gone.slice(-5),b=comp(g,'phys');line('Everybody who\'s been sent home gets one shot at coming back. '+N(b)+' wins it and walks through the door.','hot');gone=gone.filter(function(i){return i!==b});alive.push(b);P[b].ret=1;cur.back=b;cur.title='Somebody\'s back';alive.forEach(function(i){if(A[b][i]<0)A[b][i]-=1})}
 social(alive.length>7?3:2);if(ep<5)alliance();
 if(isl){
 if(!idolOut&&idol<0&&ep>1&&alive.length>5&&r()<.4){idol=pick(alive);line(N(idol)+' finds the hidden idol and tells nobody.','ally')}
 if(teams){var s=teams.map(function(t){return t.reduce(function(z,i){return z+P[i].phys+P[i].ment},0)/t.length+(r()-.5)*2.4}),lo=s[0]<s[1]?0:1;line(tnames[1-lo]+' wins the team challenge. '+tnames[lo]+' has to vote somebody out.','win');tribal(teams[lo].slice(),-1)}
 else{var key=r()<.5?'phys':'ment',im=comp(alive,key);P[im].w++;line(N(im)+' wins immunity in '+pick(COMPS[key])+'.','win');tribal(alive.slice(),im)}
 }else houseVote();
 if(o.tw&&!dbl&&n>=8&&!teams&&alive.length<=Math.ceil(n*.55)&&alive.length>(isl?fin+1:4)){dbl=true;cur.title='Double vote night';line('Nobody gets to sit back down. There\'s a second vote tonight.','hot');if(isl){var k2=r()<.5?'phys':'ment',i2=comp(alive,k2);P[i2].w++;line(N(i2)+' wins immunity in '+pick(COMPS[k2])+'.','win');tribal(alive.slice(),i2)}else houseVote(true)}
 cur.left=alive.slice()}
open('The finale');
if(!isl){var fc=comp(alive,r()<.5?'phys':'ment');P[fc].w++;var two=alive.filter(function(i){return i!==fc}),cut=low(fc,two),kp=two.filter(function(i){return i!==cut})[0];line(N(fc)+' wins the last competition and gets to choose who sits beside them.','win');line(N(fc)+' takes '+N(kp)+'. '+N(cut)+' finishes third.','out');var rw={};rw[fc]=cut;rw[kp]='F';rw[cut]='X';note(rw);A[cut][fc]-=1.5;P[cut].v++;leave(cut,null)}
var F=alive.slice(),J=gone.length;if(J>9)J=9;if(J%2===0)J--;var jury=gone.slice(-J),jv={};
line('The jury is '+L(jury)+'.');
/* jurors vote for who they like, and for who they think played well */
jury.forEach(function(j){var b=-1,bv=-99;F.forEach(function(f){var v=A[j][f]*.7+P[f].w*.75+P[f].sly*.9+P[f].warm*.6+(r()-.5)*4;if(v>bv){bv=v;b=f}});jv[j]=b});
var jt=tally(jv),win=jt.t[0];
F.forEach(function(f){var y=jury.filter(function(j){return jv[j]===f});line(y.length?N(f)+' gets '+y.length+(y.length===1?' vote':' votes')+', from '+L(y)+'.':N(f)+' doesn\'t get a vote.')});
if(jt.t.length>1){win=comp(jt.t,'phys');line('The jury is tied. '+L(jt.t)+' build fires to settle it, and '+N(win)+'\'s flame is higher.','hot')}
var sc=F.map(function(f){return jt.c[f]||0}).sort(function(a,b){return b-a}).join(' to ');
line(N(win)+' wins the season, '+sc+'.','champ');
var fr=F.filter(function(f){return f!==win}).sort(function(a,b){return(jt.c[b]||0)-(jt.c[a]||0)});
var order=[win].concat(fr,gone.slice().reverse());
var fv={};jury.forEach(function(j){fv[j]=jv[j]});F.forEach(function(f){fv[f]=f===win?'W':'F'});
return{eps:eps,order:order,win:win,score:sc,P:P,hist:hist,jury:fv,fin:F,teams:startTeams}}
window.season=season;
window.simrng=rng;
})();
