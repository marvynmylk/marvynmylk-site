(function(){
var W=document.getElementById('wall'),pick=document.getElementById('pick'),$=function(q){return W.querySelector(q)};
var K=['#c9a7e8','#f3b37a','#8ec5ff'],by={},cur,tally,queue,given,orig,busy=0,flips=0,fresh=-1;
RV.forEach(function(r){by[r[0]]={id:r[0],t:r[1],n:r[2],v:r[3],tb:r[4],m:r[3][0]-r[3][1],j:r[3].reduce(function(a,b){return a+b},0)}});
function first(n){return n.split(' ')[0]}
function plural(n,w){return n+' '+w+(n===1?'':'s')}
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;')}
// suspense order: keep the count level as long as possible and hold a winning vote for last
function order(c){var left=c.v.slice(),run=c.v.map(function(){return 0}),out=[];
  if(!c.tb)left[0]--;
  while(left.some(Boolean)){var best=-1;for(var i=c.n.length-1;i>=0;i--)if(left[i]&&(best<0||run[i]<run[best]))best=i;left[best]--;run[best]++;out.push(best)}
  if(!c.tb)out.push(0);return out}
function lead(t){var s=t.slice().sort(function(a,b){return b-a});return {i:t.indexOf(s[0]),gap:s[0]-s[1]}}
function load(id,scroll){clearInterval(busy);busy=0;cur=by[id]||by.s36;tally=cur.n.map(function(){return 0});queue=order(cur);given=0;flips=0;fresh=-1;orig=0;pick.value=cur.id;
  document.querySelectorAll('[data-go]').forEach(function(b){if(b.closest('.fav'))b.setAttribute('aria-pressed',b.dataset.go===cur.id);if(b.closest('.dots'))b.classList.toggle('on',b.dataset.go===cur.id)});
  draw(cur.j+' jurors. '+(cur.n.length===2?'Two':'Three')+' finalists. Most votes wins.');
  if(scroll)W.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'})}
function done(){return given===queue.length}
function draw(msg){var L=lead(tally),left=queue.length-given,seats=cur.j+(cur.tb?1:0);
  // names are shown in a fixed shuffled order so the first row isn't always the winner
  var idx=cur.n.map(function(_,i){return i});if((cur.id.charCodeAt(cur.id.length-1)+cur.id.length)%2)idx.reverse();
  var won=(L.gap>left)&&!(cur.tb&&!done())&&tally[L.i]>0;
  $('.wt').textContent=cur.t;
  $('.cands').innerHTML=idx.map(function(i,row){var s='';for(var k=0;k<seats;k++)s+=k<tally[i]?'<button type="button" data-c="'+i+'"'+(done()?'':' disabled')+(fresh===i&&k===tally[i]-1?' class="new"':'')+' aria-label="Flip this vote away from '+esc(cur.n[i])+'"></button>':'<i></i>';
    return '<div class="cd'+(won&&L.i===i?' win':'')+'" style="--k:'+K[row]+';--j:'+seats+'"><div class="r"><span class="n">'+esc(cur.n[i])+'</span><span class="c">'+tally[i]+'</span></div><div class="s">'+s+'</div></div>'}).join('');
  $('.call').textContent=msg;
  $('.next').textContent=done()?(flips?'Put it back':'Count it again'):(cur.tb&&left===1?'Break the tie':'Count a vote');
  $('.all').disabled=done();$('.all').style.opacity=done()?.45:1;fresh=-1}
function step(){if(done())return;var before=lead(tally),i=queue[given],was=before.gap>queue.length-given;tally[i]++;given++;fresh=i;
  var L=lead(tally),left=queue.length-given,m;
  if(cur.tb&&given===cur.j){queue.push(0);m='5–5. The first tie in Survivor history. Third-place finalist Laurel Johnson has to break it.'}
  else if(done())m=end();
  else if(L.gap>left)m=was?plural(left,'vote')+' left to read.':'That\'s enough. '+cur.n[L.i]+' can\'t be caught.';
  else if(L.gap===0)m='Tied, with '+plural(left,'vote')+' left.'+(left===1?' This one decides it.':'');
  else m=cur.n[L.i]+' leads by '+L.gap+'. '+plural(left,'vote')+' left.';
  draw(m)}
function need(){return cur.tb?1:Math.floor(cur.m/2)+1}
function end(){if(cur.tb)return 'Laurel picks Wendell Holland. Tap any vote to flip it.';
  if(cur.v[0]===cur.j)return cur.n[0]+' got every vote. Tap votes to flip them and see what it would\'ve taken.';
  var k=need();return cur.n[0]+' wins. If '+(k===1?'one juror':k+' jurors')+' had switched to '+cur.n[1]+(k===1?', it goes the other way.':', it goes the other way.')+' Tap a vote to flip it.'}
function flip(i){if(!done())return;var to=(i+1)%cur.n.length;tally[i]--;tally[to]++;fresh=to;flips=1;var L=lead(tally);
  draw(L.gap===0?'Now it\'s a tie.':L.i===0?cur.n[0]+' still wins. Keep flipping.':'You changed history. '+cur.n[L.i]+' wins '+cur.t+'.')}
$('.cands').addEventListener('click',function(e){var b=e.target.closest('button[data-c]');if(b)flip(+b.dataset.c)});
$('.next').addEventListener('click',function(){clearInterval(busy);busy=0;if(done())load(cur.id);else step()});
$('.all').addEventListener('click',function(){if(busy||done())return;step();busy=setInterval(function(){if(done()){clearInterval(busy);busy=0}else step()},620)});
pick.addEventListener('change',function(){load(pick.value)});
document.addEventListener('click',function(e){var b=e.target.closest('[data-go]');if(b)load(b.dataset.go,!b.closest('.fav'))});
var big=$('.big');function screen(on){document.body.classList.toggle('bs',on);big.setAttribute('aria-pressed',on);big.textContent=on?'Close':'Big screen'}
big.addEventListener('click',function(){screen(!document.body.classList.contains('bs'))});
document.addEventListener('keydown',function(e){if(e.key==='Escape')screen(false)});
function copy(t,btn){var o=btn.textContent,say=function(x){btn.textContent=x;setTimeout(function(){btn.textContent=o},1600)};
  if(navigator.clipboard)navigator.clipboard.writeText(t).then(function(){say('Copied')}).catch(function(){say('Couldn\'t copy')});else say('Couldn\'t copy')}
function send(text,url,btn){if(navigator.share)navigator.share({text:text,url:url}).catch(function(e){if(e.name!=='AbortError')copy(text+' '+url,btn)});else copy(text+' '+url,btn)}
var base='https://marvynmylk.com/articles/closest-reality-tv-votes.html';
$('.share').addEventListener('click',function(){send('Count the final vote from '+cur.t+', then flip one and see who wins.',base+'?v='+cur.id,this)});
// trivia, made from the same data
var Q=document.getElementById('quiz'),all=Object.keys(by).map(function(k){return by[k]}),qs,qi,score;
function rnd(a){return a[Math.floor(Math.random()*a.length)]}
function mix(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=a[i];a[i]=a[j];a[j]=x}return a}
function vs(v){return v.join('–')}
function res(c){return c.t+': '+c.n[0]+' won '+vs(c.v)+(c.tb?' and a tiebreaker':'')+'.'}
var make=[
 function(c){return {q:'Who won '+c.t+'?',o:mix(c.n),a:c.n[0],why:res(c)}},
 function(c){var o=[vs(c.v)],n=c.n.length,g=0;while(o.length<3&&g++<200){var w=Math.ceil(c.j/2)+Math.floor(Math.random()*(c.j/2+1)),v=[w,c.j-w];if(v[1]<0||v[1]>=w)continue;if(n===3){var z=c.v[2]&&v[1]>1?1:0;v=[w,v[1]-z,z]}if(o.indexOf(vs(v))<0)o.push(vs(v))}
   return {q:'How did the jury split when '+c.n[0]+' won '+c.t+'?',o:mix(o),a:vs(c.v),why:res(c)}},
 function(c){var d,g=0;do{d=rnd(all)}while((d.m===c.m||d.id===c.id)&&g++<200);var w=c.m<d.m?c:d;return {q:'Which final vote was closer?',o:mix([c.t,d.t]),a:w.t,why:res(c)+' '+res(d)}}];
function start(){var pool=mix(all.filter(function(c){return !c.tb})).slice(0,10);qs=pool.map(function(c,i){return make[i%3](c)});qi=0;score=0;ask()}
function ask(){var q=qs[qi];Q.innerHTML='<p class="pr">'+(qi+1)+' of '+qs.length+'</p><p class="q">'+esc(q.q)+'</p><div class="o">'+q.o.map(function(o){return '<button type="button">'+esc(o)+'</button>'}).join('')+'</div><p class="a" role="status"></p>';
  var bs=Q.querySelectorAll('.o button');bs.forEach(function(b,i){b.addEventListener('click',function(){var ok=q.o[i]===q.a;if(ok)score++;bs.forEach(function(x,j){x.disabled=true;if(q.o[j]===q.a)x.className='ok'});if(!ok)b.className='no';
    Q.querySelector('.a').textContent=(ok?'Yes. ':'No. ')+q.why;var n=document.createElement('button');n.type='button';n.className='go2';n.textContent=qi<qs.length-1?'Next':'See my score';n.addEventListener('click',function(){qi++;qi<qs.length?ask():over()});Q.appendChild(n);n.focus({preventScroll:true})})})}
function over(){var l=score===10?'You were on the jury.':score>=7?'You know your finales.':score>=4?'You\'d make the merge.':'First one voted out.';
  Q.innerHTML='<p class="sc">'+score+' of 10</p><p class="q">'+l+'</p><div class="two"><button type="button" class="go2">Dare a friend</button><button type="button" class="ag">Play again</button></div>';
  Q.querySelector('.go2').addEventListener('click',function(){send('I got '+score+' of 10 on reality TV finales. Beat me.',base+'#quiz',this)});Q.querySelector('.ag').addEventListener('click',start)}
Q.querySelector('.go2').addEventListener('click',start);
load(new URLSearchParams(location.search).get('v')||'s36');
})();
