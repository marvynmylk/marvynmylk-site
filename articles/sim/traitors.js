(function(){
/* tuned so Traitors win about half the time (see tools/simtest.js) */
var LIM=-.1,EDGE=1.2,GROW=4;
/* One full Traitors-style season. Same names + same seed = same season, every time.
   A line can be {s:1}: shown only when the viewer asked to know who the Traitors are. h = what they see instead. */
var MISSION=['carry barrels up a hill in the fog','ring forty church bells in the right order','find six keys in a very cold lake','drag a cart of gold through the mud','solve a riddle while locked in a crypt','row a boat that has one oar','get a statue across a field without dropping it','light every torch before the rain comes','dig up twelve chests in the dark','remember a poem while people shout at them'],
CHAT=['{a} and {b} whisper in the library until somebody walks in.','{a} tells {b} they trust them completely. {b} writes that down.','{a} asks {b} who they think it is. {b} says, "Who do you think it is?"','{a} and {b} promise to go to the end together.','{a} counts how many times {b} has said "Faithful" today. It\'s nine.','{b} brings {a} a cup of tea. {a} doesn\'t drink it.','{a} thinks {b} slept a little too well.','{a} and {b} sit by the fire and agree about everything.'],
BIT=['{a} walks into a room and everybody stops talking.','{a} has a theory. It involves the soup.','{a} says "I\'m a Faithful" to somebody who only asked for the salt.','{a} makes a chart of everybody\'s breakfast faces.','{a} cries in the garden, then asks if it looked real.','{a} has been right about everything and nobody\'s listening.','{a} wears a cape to dinner. It doesn\'t help.','{a} spends an hour following the wrong person.'],
ACC=['{a} stands up and says {b}\'s name.','{a} says {b} has been too quiet.','{a} says {b} has been way too loud.','{a} asks {b} why they smiled at breakfast.','{a} reads a list of everybody {b} has voted for. Out loud.','{a} says a real Faithful wouldn\'t sit like that. {b} is just sitting.'],
DEF=['{b} swears on their dog.','{b} says, "If you send me home, you\'ll feel terrible."','{b} laughs, and it\'s the wrong time to laugh.','{b} cries. Half the table believes it.','{b} points right back at {a}.','{b} has an answer for everything, and that makes it worse.'];
function traitors(names,seed,o){
o=o||{};var n=names.length,rs=simrng('tcast|'+seed+'|'+names.join('|')),r=simrng('trun|'+(o.run||0)+'|'+seed+'|'+names.join('|'));
var P=names.map(function(){return{skill:rs()*2-1,warm:rs()*2-1,sly:rs()*2-1,eye:rs()*2-1,w:0,v:0,how:''}});
/* sus[a][b]: how sure a is that b is a Traitor */
var sus=P.map(function(p,i){return P.map(function(q,j){return i===j?-99:(rs()-.5)*2-q.warm*.35})});
var bag=names.map(function(_,i){return i}),T=names.map(function(){return 0});for(var k=n<=8?2:3;k--;)T[bag.splice(Math.floor(rs()*bag.length),1)[0]]=1;
var first=T.slice(),alive=names.map(function(_,i){return i}),gone=[],eps=[],hist=[],used={},ep=0,cur,pot=0,dead=-1,saved=-1,joined=false,shield=-1,rec=0,maxrec=n>13?3:2,dbl=false,row={};
function N(i){return'{'+i+'}'}
function pick(a){return a[Math.floor(r()*a.length)]}
function L(a){a=a.map(N);return a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1]}
function line(t,k,x){var l={t:t,k:k||''};if(x)for(var z in x)l[z]=x[z];cur.lines.push(l)}
function draw(bank){var l=bank.filter(function(x){return!used[x]});if(!l.length){bank.forEach(function(x){delete used[x]});l=bank}var t=pick(l);used[t]=1;return t}
function put(t,a,b){return t.replace(/\{a\}/g,N(a)).replace(/\{b\}/g,b==null?'':N(b))}
function open(t){cur={no:++ep,title:t,lines:[],out:[]};eps.push(cur);row={};hist.push({e:ep,v:row})}
function bad(){return alive.filter(function(i){return T[i]})}
function good(){return alive.filter(function(i){return!T[i]})}
function heat(b){return alive.reduce(function(z,a){return a===b||T[a]?z:z+sus[a][b]},0)/Math.max(1,alive.length-1)}
function leave(x,how){alive=alive.filter(function(i){return i!==x});gone.push(x);cur.out.push(x);P[x].how=how+' in episode '+ep}
function money(x){return'$'+x.toLocaleString('en-US')}
/* people who watch closely pick up on a Traitor slowly; a sly Traitor gives less away */
function watch(){good().forEach(function(a){alive.forEach(function(b){if(a!==b)sus[a][b]+=(r()-.5)*1.5+(T[b]?(.3+P[a].eye*.22-P[b].sly*.24)*(EDGE+GROW*(1-alive.length/n)):0)})})}
function breakfast(){
 if(joined){line('Breakfast. Everybody walks in. Nobody was murdered, and nobody knows why.','win');joined=false;return}
 if(saved>=0){line('Breakfast. Everybody walks in. The Traitors tried somebody with a shield.','win');line('It was '+N(saved)+'.','secret',{s:1});saved=-1;return}
 if(dead<0)return;var x=dead;dead=-1;
 line('Breakfast. One chair stays empty. '+N(x)+' was murdered in the night.','out');row[x]='M';leave(x,'Murdered');
 /* the dead person's own suspects look worse for a while */
 var s=alive.slice().sort(function(a,b){return sus[x][b]-sus[x][a]})[0];alive.forEach(function(a){if(a!==s)sus[a][s]+=.55});
 if(r()<.5)line(N(x)+' had been telling people to look at '+N(s)+'.')}
function talk(){watch();var a,b,m=alive.length>7?2:1;while(m--){a=pick(alive);b=pick(alive.filter(function(q){return q!==a}));line(put(draw(CHAT),a,b));if(!T[a])sus[a][b]-=.4*(1+P[b].warm);if(!T[b])sus[b][a]-=.2*(1+P[a].warm)}line(put(draw(BIT),pick(alive)))}
function mission(){
 var add=Math.max(3,Math.round((10+r()*14+alive.reduce(function(z,i){return z+P[i].skill},0))))*1000;pot+=add;
 var best=alive.slice().sort(function(a,b){return P[b].skill-P[a].skill+(r()-.5)*3})[0];P[best].w++;shield=-1;
 line('The mission: '+draw(MISSION)+'. It adds '+money(add)+' to the pot.','win');
 if(o.tw&&alive.length>5&&r()<.6){shield=best;line(N(best)+' comes back with a shield. They can\'t be murdered tonight.')}}
function tally(v){var c={},m=0,t=[];Object.keys(v).forEach(function(k){c[v[k]]=(c[v[k]]||0)+1});Object.keys(c).forEach(function(k){if(c[k]>m)m=c[k]});Object.keys(c).forEach(function(k){if(c[k]===m)t.push(+k)});return{c:c,m:m,t:t}}
function table(ids,again){
 var v={},x,h=alive.slice().sort(function(a,b){return heat(b)-heat(a)}),g=good();
 if(!again&&g.length){var a=g.slice().sort(function(p,q){return(P[q].warm+r()*2)-(P[p].warm+r()*2)})[0],b=ids.filter(function(q){return q!==a}).sort(function(p,q){return sus[a][q]-sus[a][p]})[0];
  line(put(draw(ACC),a,b));line(put(draw(DEF),a,b));alive.forEach(function(q){if(q!==a&&q!==b)sus[q][b]+=.35+.35*P[a].warm-.25*P[b].sly})}
 alive.forEach(function(i){var c=ids.filter(function(q){return q!==i});if(!c.length)return;
  if(!T[i])v[i]=c.sort(function(p,q){return sus[i][q]-sus[i][p]})[0];
  else{var f=c.filter(function(q){return!T[q]}),top=h.filter(function(q){return c.indexOf(q)>=0})[0];
   /* a Traitor goes along with the room, and sometimes that means their own partner */
   v[i]=top!=null&&(!T[top]||r()<.35+.3*P[i].sly)?top:f.length?f.sort(function(p,q){return heat(q)-heat(p)})[0]:c[0]}});
 Object.keys(v).forEach(function(i){row[i]=v[i];P[v[i]].v++});var t=tally(v),nums=Object.keys(t.c).map(function(k){return t.c[k]}).sort(function(a,b){return b-a}).join(' to ');
 if(t.t.length===1)x=t.t[0];else if(!again){line('The table is tied between '+L(t.t)+'. They vote again.','hot');t.t.forEach(function(q){alive.forEach(function(a){if(a!==q)sus[a][q]+=r()-.5})});return table(t.t,1)}
 else{x=pick(t.t);line('Still tied. They leave it to luck, and '+N(x)+' has the bad kind.','hot')}
 line(N(x)+' is banished'+(t.t.length===1?', '+nums:'')+'. "I am a '+(T[x]?'Traitor':'Faithful')+'."',T[x]?'champ2':'out');
 row[x]=(row[x]==null?'':row[x])+'X';
 Object.keys(v).forEach(function(i){i=+i;if(i===x)return;alive.forEach(function(a){if(a!==i)sus[a][i]+=T[x]?(v[i]===x?-.55:.5):(v[i]===x?.28:-.12)})});
 leave(x,'Banished');return x}
function target(){var b=bad();return good().filter(function(i){return i!==shield||r()<.25}).sort(function(p,q){function s(i){return b.reduce(function(z,t){return z+sus[i][t]},0)/b.length+P[i].eye*.7+P[i].warm*.4-heat(i)*1.1}return s(q)-s(p)+(r()-.5)*1.6})[0]}
function recruit(who,from){rec++;var yes=r()<.8;
 if(yes){T[who]=1;P[who].turned=ep;joined=true;line(from+N(who)+' says yes. There\'s a new Traitor.','secret',{s:1})}
 else{dead=who;line(from+N(who)+' says no. That was the wrong answer.','secret',{s:1})}}
function night(last){
 var b=bad(),g=good();
 if(!b.length){/* the last Traitor just left */
  if(rec<maxrec&&alive.length>5){var w=pick(g);line('That was the last Traitor. But there\'s a letter waiting in somebody\'s room tonight.','hot');recruit(w,'It\'s '+N(w)+'\'s room. The letter asks them to become a Traitor. ');if(!T[w]){T[g.filter(function(i){return i!==w})[0]]=1;var z=bad()[0];P[z].turned=ep;line('So the letter goes to '+N(z)+', and '+N(z)+' says yes.','secret',{s:1})}}
  return}
 if(b.length===1&&rec<maxrec&&alive.length>5){var c=g.slice().sort(function(p,q){return(P[q].sly-heat(q)+r())-(P[p].sly-heat(p)+r())})[0];recruit(c,N(b[0])+' is the only Traitor left, so they invite '+N(c)+' to join them. ');return}
 var x=target();if(x==null)x=pick(g);if(x==null)return;
 if(x===shield){saved=x;line((b.length>1?L(b)+' pick':N(b[0])+' picks')+' the one person with a shield.','secret',{s:1});return}
 dead=x;line((b.length>1?L(b)+' meet in the tower and choose ':N(b[0])+' goes up to the tower alone and chooses ')+N(x)+'.','secret',{s:1,h:'Somewhere upstairs, a name goes on a piece of paper.'})}
open('The first night');
line(alive.length+' people walk into a castle. Somebody taps '+(bad().length===2?'two':'three')+' of them on the shoulder.');
line(L(bad())+' are the Traitors.','secret',{s:1,h:'Nobody finds out whose.'});
talk();mission();night();cur.left=alive.slice();cur.tr=T.slice();
var guard=0,stop=n>=10?5:4;
while(guard++<40){
 if(!bad().length||bad().length>=good().length&&alive.length>4&&bad().length===alive.length)break;
 if(alive.length-(dead>=0?1:0)<=stop-(n>=10?1:0)&&ep>1||alive.length-(dead>=0?1:0)<=3)break;
 open('Episode '+(ep+1));breakfast();talk();mission();table(alive.slice());
 if(o.tw&&!dbl&&n>=12&&bad().length&&alive.length<=Math.ceil(n*.6)&&alive.length>7){dbl=true;cur.title='Double banishment';line('Nobody leaves the table. Somebody else has to go tonight.','hot');var keepRow=row;row={};hist.push({e:ep,v:row});watch();table(alive.slice())}
 night();cur.left=alive.slice();cur.tr=T.slice()}
open('The finale');breakfast();
if(bad().length&&alive.length>2){watch();mission();
 var f=alive.slice();line('The last fire. '+L(f)+' are still here. They can stop now, or banish again.');
 while(alive.length>2){
  var again=good().filter(function(a){var m=Math.max.apply(null,alive.map(function(b){return a===b?-99:sus[a][b]}));return m>LIM+(r()-.5)*1.4+.45*(f.length-alive.length)});
  if(!again.length){line('Everybody votes to stop.','hot');break}
  line(L(again)+(again.length>1?' want':' wants')+' to banish again.','hot');table(alive.slice());watch();if(row&&alive.length>2){row={};hist.push({e:ep,v:row})}}
 hist=hist.filter(function(h){return Object.keys(h.v).length||h.e<ep})}
cur.tr=T.slice();var tr=bad(),wins=tr.length?tr:alive.slice(),share=Math.floor(pot/wins.length);
if(tr.length){line(L(tr)+(tr.length>1?' were Traitors':' was a Traitor')+' the whole time'.replace(' the whole time',tr.every(function(i){return first[i]})?' the whole time':', and nobody caught on')+'.','hot');line((tr.length>1?'The Traitors win. '+L(tr)+' split ':N(tr[0])+' wins and takes all ')+money(pot)+'.','champ')}
else line((wins.length>1?'No Traitors left. The Faithfuls win. '+L(wins)+' split ':'No Traitors left. '+N(wins[0])+' wins ')+money(pot)+'.','champ');
wins.forEach(function(i){P[i].how='Won '+money(share)});alive.forEach(function(i){if(wins.indexOf(i)<0)P[i].how='Fooled at the end'});
var order=wins.concat(alive.filter(function(i){return wins.indexOf(i)<0}),gone.slice().reverse());
return{eps:eps,order:order,win:wins[0],wins:wins,side:tr.length?1:0,score:money(pot),pot:pot,P:P,hist:hist.filter(function(h){return Object.keys(h.v).length}),jury:null,fin:alive.slice(),T:T,first:first}}
window.traitors=traitors;
})();
