/* Checks the season simulators and prints the numbers the pages quote. Run: node tools/simtest.js [seasons]
   Every season must place every player once, use only real names, and replay the same way from the same seed. */
global.window=global;const fs=require('fs'),path=require('path'),D=path.join(__dirname,'../articles/sim/');
for(const f of ['season','traitors'])(0,eval)(fs.readFileSync(D+f+'.js','utf8'));
const N=+process.argv[2]||2000,cast=n=>[...Array(n)].map((_,i)=>'P'+i),pc=x=>(x*100).toFixed(1)+'%';let bad=0;
function ok(S,n,again){if(new Set(S.order).size!==n||S.order.length!==n||S.eps.some(e=>!e.lines.length||e.lines.some(l=>/undefined|NaN|\{[ab]\}/.test(l.t+(l.h||''))||[...l.t.matchAll(/\{(\d+)\}/g)].some(m=>+m[1]>=n)))||JSON.stringify(S)!==JSON.stringify(again()))bad++}
for(const n of [6,8,10,12,16,20]){let t=0;for(let s=0;s<N;s++){const go=()=>traitors(cast(n),'s'+s,{tw:1}),S=go();ok(S,n,go);t+=S.side;if(S.wins.some(i=>S.T[i]!==S.side)||S.P.some(p=>!p.how))bad++}console.log('traitors',n,'players: Traitors win',pc(t/N))}
for(const fmt of ['house','island']){const wn=[0,0,0,0],none=[0,0];let most=0,zero=0,fv=0;for(let s=0;s<N;s++){const go=()=>season(cast(12),'s'+s,{fmt,tw:1}),S=go();ok(S,12,go);const w=S.P.map(p=>p.w),m=Math.max(...w);wn[Math.min(3,S.P[S.win].w)]++;if(w[S.win]===m)most++;if(!S.P[S.win].v)zero++}
console.log(fmt,'winner won 0,1,2,3+ competitions:',wn.map(x=>pc(x/N)).join(' '),'| had the most (or tied)',pc(most/N),'| never got a vote',pc(zero/N))}
for(const n of [6,7,9,20])for(const fmt of ['house','island'])for(let s=0;s<200;s++){const go=()=>season(cast(n),'x'+s,{fmt,tw:s%2}),S=go();ok(S,n,go)}
console.log(bad?bad+' BROKEN SEASONS':'every season checked out');process.exit(bad?1:0)
