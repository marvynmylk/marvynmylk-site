/* Reality Check: the game. Every picture is drawn here: silhouettes, like the book cover, against the light. */
(function(){
var A='#5b9dff',P='#4fd08a',EYE={green:'#6dff9a',soft:'#ff8d86',pink:'#ff8fcf',blue:'#6db4ff',yellow:'#ffd84a',red:'#ff3b4e'};
var BODY={
 slim:'M22 262C24 214 50 196 84 187C85 176 85 160 83 134H117C115 160 115 176 116 187C150 196 176 214 178 262Z',
 mid:'M12 262C15 211 44 194 82 185C84 174 83 158 81 134H119C117 158 116 174 118 185C156 194 185 211 188 262Z',
 wide:'M-2 262C2 205 36 190 78 181C80 170 79 156 77 134H123C121 156 120 170 122 181C164 190 198 205 202 262Z'
};
var HEAD='<path d="M64 88C62 54 78 38 100 38S138 54 136 88C136 122 120 146 100 146S64 122 64 88Z"/>';
var DROP='<g transform="translate(0 24)">';
var HAIR={
 bun:'<path d="M61 92C54 50 74 28 102 28S146 52 139 96L132 74C112 66 86 66 68 74Z"/><circle cx="146" cy="112" r="17"/><path d="M136 88L150 100 142 122 130 110Z"/><path d="M150 124C164 134 162 150 157 158 157 146 152 136 142 128Z"/>',
 long:'<path d="M60 96C50 50 74 27 101 27S152 50 141 96C142 126 156 146 154 180 140 190 126 188 124 184L128 100 122 72C108 66 88 66 76 74L72 100 77 184C66 190 54 188 47 180 46 148 60 128 60 96Z"/>',
 wavy:'<path d="M60 96C46 52 72 24 103 25S158 52 143 92C156 108 146 124 158 140 170 160 158 176 164 196 146 206 130 196 126 188L130 96 118 66C102 74 84 74 74 82L71 100 75 190C62 200 46 200 38 190 46 174 36 158 46 140 56 124 48 110 60 96Z"/>',
 pony:'<path d="M61 88C56 48 78 29 102 29S142 48 139 88L130 68C112 58 88 58 70 70Z"/><path d="M120 34C146 6 178 26 172 66 170 96 184 112 174 142 164 118 150 108 150 78 150 56 140 44 122 48Z"/>',
 short:'<path d="M61 84C54 46 76 26 100 27S147 44 139 84L134 66C122 54 110 60 96 54 82 52 72 60 66 68Z"/><path d="M78 34L86 18 94 30 104 16 110 30 124 20 124 38Z"/>',
 tufts:'<path d="M63 82C54 84 50 68 58 60 58 46 74 38 82 40 74 50 68 62 67 78Z"/><path d="M137 82C146 84 150 68 142 60 142 46 126 38 118 40 126 50 132 62 133 78Z"/>',
 cap:'<path d="M60 72C58 38 78 26 101 26S144 40 140 72Z"/><path d="M58 66C40 66 26 72 22 80 44 80 62 80 84 76L84 64Z"/>',
 curls:'<g><circle cx="70" cy="52" r="19"/><circle cx="92" cy="36" r="20"/><circle cx="118" cy="38" r="20"/><circle cx="136" cy="58" r="18"/><circle cx="142" cy="80" r="14"/><circle cx="59" cy="76" r="14"/></g>',
 buzz:'<path d="M62 84C58 46 78 32 100 32S142 46 138 84L134 62C116 52 84 52 66 62Z"/>'
};
var LOOK={
 lora:{b:'slim',h:'bun'},ruby:{b:'mid',h:'long',x:'arms'},alan:{b:'slim',h:'tufts',x:'specs'},spencer:{b:'slim',h:'',x:'helmet'},
 jonah:{b:'wide',h:'short',x:'beard'},trianna:{b:'slim',h:'pony'},howie:{b:'wide',h:'cap'},kelly:{b:'slim',h:'wavy'}
};
var EXTRA={
 beard:'<path d="M63 92C64 134 78 160 100 160S136 134 137 92C132 112 122 116 100 116S68 112 63 92Z"/>',
 helmet:'<path d="M50 92C46 42 68 20 100 20S154 42 150 92C150 124 138 140 100 140S50 124 50 92Z"/>',
 arms:'',specs:''
};
var OVER={
 specs:'<g fill="none" stroke="#e8f1ff" stroke-width="2.6" opacity=".85"><rect x="68" y="82" width="25" height="18" rx="8"/><rect x="106" y="82" width="25" height="18" rx="8"/><path d="M93 89H106"/></g><path d="M73 96L82 85" stroke="#fff" stroke-width="2" opacity=".7"/>',
 helmet:'<path d="M58 84C60 64 78 58 100 58S140 64 142 84C142 104 124 110 100 110S58 104 58 84Z" fill="url(#rcv)"/><path d="M68 78C74 68 88 66 98 66" stroke="#fff" stroke-width="3" fill="none" opacity=".6" stroke-linecap="round"/>',
 arms:'',beard:''
};
var defs='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="rcv" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#8fe3ff"/><stop offset=".5" stop-color="#3a7bd5"/><stop offset="1" stop-color="#e8a3c3"/></linearGradient><linearGradient id="rcb" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#0c0914"/><stop offset="1" stop-color="#181226"/></linearGradient></defs></svg>';
function person(id,o){o=o||{};var L=id==='you'?{b:o.b||'mid',h:o.hair||'curls'}:LOOK[id],team=o.team,c=team==='A'?A:team==='P'?P:'#f6c453',e=o.eye&&EYE[o.eye];
 return '<svg class="pp" viewBox="-6 14 212 248" aria-hidden="true" style="--rim:'+c+'"><g fill="url(#rcb)"><path d="'+BODY[L.b]+'"/>'+DROP+HEAD+(HAIR[L.h]||'')+(EXTRA[L.x]||'')+'</g></g>'
 +'<g fill="none" stroke="'+c+'" stroke-width="4" stroke-linecap="round"><path d="M80 188C90 200 110 200 120 188"/><path d="M50 262C50 238 47 224 40 210M150 262C150 238 153 224 160 210" opacity=".55"/></g>'
 +(team==='A'?'<path d="M100 214l11 19H89z" fill="'+c+'"/>':team==='P'?'<path d="M100 212l11 5v8c0 6-5 10-11 13-6-3-11-7-11-13v-8z" fill="'+c+'"/>':'<circle cx="100" cy="225" r="8" fill="'+c+'"/>')
 +DROP+(L.x&&OVER[L.x]||'')
 +(e?'<g class="eyes" style="filter:drop-shadow(0 0 5px '+e+') drop-shadow(0 0 14px '+e+')"><circle cx="82" cy="92" r="6.4" fill="'+e+'"/><circle cx="118" cy="92" r="6.4" fill="'+e+'"/><circle cx="82" cy="92" r="2.4" fill="#fff"/><circle cx="118" cy="92" r="2.4" fill="#fff"/></g>':'')
 +'</g></svg>'}
function nete(){return '<svg class="pp holo" viewBox="-6 14 212 248" aria-hidden="true"><defs><pattern id="rcs" width="5" height="5" patternUnits="userSpaceOnUse"><rect width="5" height="3" fill="#7fe4ff"/></pattern></defs><g fill="url(#rcs)" opacity=".8"><path d="'+BODY.mid+'"/>'+DROP+HEAD+HAIR.buzz+EXTRA.beard+'</g></g><path d="M92 188h16l-4 14 8 44-12 16-12-16 8-44z" fill="#2f6fd6"/><path d="M82 186L100 214 118 186" fill="none" stroke="#dff8ff" stroke-width="3"/></svg>'}

/* the light behind everything: gold on the left, blue on the right, like the cover */
var n=0;
function stars(k,w,h){var s='';for(var i=0;i<k;i++){n=(n*9301+49297)%233280;var x=n/233280*w;n=(n*9301+49297)%233280;var y=n/233280*h;s+='<circle cx="'+x.toFixed(0)+'" cy="'+y.toFixed(0)+'" r="'+(i%5?0.8:1.5)+'" opacity="'+(0.35+(i%6)/10)+'"/>'}return '<g fill="#fff">'+s+'</g>'}
function grad(i,l,r){return '<defs><radialGradient id="gl'+i+'" cx="8%" cy="62%" r="62%"><stop offset="0" stop-color="'+l+'" stop-opacity=".62"/><stop offset="1" stop-color="'+l+'" stop-opacity="0"/></radialGradient><radialGradient id="gr'+i+'" cx="92%" cy="42%" r="66%"><stop offset="0" stop-color="'+r+'" stop-opacity=".72"/><stop offset="1" stop-color="'+r+'" stop-opacity="0"/></radialGradient><radialGradient id="ea'+i+'" cx="50%" cy="0%" r="75%"><stop offset="0" stop-color="#8fd0ff"/><stop offset=".22" stop-color="#3f86dd"/><stop offset=".7" stop-color="#163c80"/><stop offset="1" stop-color="#0a1736"/></radialGradient></defs>'}
function wash(i){return '<rect width="600" height="600" fill="url(#gl'+i+')"/><rect width="600" height="600" fill="url(#gr'+i+')"/>'}
function earth(i,cy,r){return '<g><circle cx="300" cy="'+cy+'" r="'+(r+10)+'" fill="#6fb8ff" opacity=".16"/><circle cx="300" cy="'+cy+'" r="'+r+'" fill="url(#ea'+i+')"/><g fill="#fff" opacity=".2"><ellipse cx="220" cy="'+(cy-r+38)+'" rx="86" ry="7"/><ellipse cx="380" cy="'+(cy-r+64)+'" rx="110" ry="8"/><ellipse cx="290" cy="'+(cy-r+94)+'" rx="70" ry="6"/></g><g fill="#ffd98a"><circle cx="330" cy="'+(cy-r+30)+'" r="1.6"/><circle cx="342" cy="'+(cy-r+36)+'" r="1.3"/><circle cx="262" cy="'+(cy-r+60)+'" r="1.6"/><circle cx="410" cy="'+(cy-r+84)+'" r="1.4"/></g></g>'}
function saucer(){return '<g class="sau"><ellipse cx="300" cy="258" rx="196" ry="20" fill="#7fb0ff" opacity=".25"/><path d="M216 214C222 150 378 150 384 214Z" fill="#c9e6ff" opacity=".5"/><path d="M236 206C246 168 292 162 312 164" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/><path d="M96 232C150 196 450 196 504 232 450 280 150 280 96 232Z" fill="#8d97b8"/><path d="M96 232C150 252 450 252 504 232 450 280 150 280 96 232Z" fill="#474f6e"/><ellipse cx="300" cy="262" rx="78" ry="10" fill="#bfe4ff" opacity=".85"/><g fill="#f6c453">'+[130,178,236,300,364,422,470].map(function(x,i){return '<circle class="tw" style="animation-delay:'+i*.2+'s" cx="'+x+'" cy="'+(236+[0,9,13,14,13,9,0][i])+'" r="4.5"/>'}).join('')+'</g></g>'}
function wrap(b,ex){return '<svg class="bg" viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="600" height="600" fill="#090611"/>'+b+(ex||'')+'</svg>'}
var uid=0;
function bg(name){var i=++uid;n=name.length*777;
 if(name==='ext')return wrap(grad(i,'#c48a32','#3f86e8')+wash(i)+stars(90,600,430)+earth(i,900,420)+saucer());
 if(name==='living')return wrap(grad(i,'#b8862f','#3d7fe0')+'<rect x="0" y="60" width="600" height="330" fill="#04030a"/><g><svg x="0" y="60" width="600" height="330" viewBox="0 60 600 330">'+stars(80,600,400)+earth(i,840,470)+'</svg></g>'+wash(i)+'<g fill="#1b1528" stroke="#4a4164" stroke-width="2"><rect x="-10" y="44" width="620" height="18"/><rect x="-10" y="388" width="620" height="14"/><rect x="192" y="60" width="10" height="330"/><rect x="398" y="60" width="10" height="330"/></g><rect y="402" width="600" height="198" fill="#130e1e"/><path d="M0 402H600L700 600H-100Z" fill="#1d1630"/><path d="M40 600C40 500 60 470 120 470H480C540 470 560 500 560 600Z" fill="#2c2142"/><path d="M80 600V520H520V600" fill="#382a52"/><path d="M0 60L120 60 0 380Z" fill="#fff" opacity=".05"/>');
 if(name==='deck')return wrap(grad(i,'#3fae7a','#3d7fe0')+stars(120,600,600)+earth(i,560,300)+wash(i)+'<g fill="none" stroke="#2d2544" stroke-width="16"><path d="M20 610V200C20 40 580 40 580 200V610"/><path d="M300 60V240" opacity=".5" stroke-width="7"/></g><rect y="540" width="600" height="60" fill="#171124"/>');
 if(name==='kitchen')return wrap(grad(i,'#e08a3c','#c2487e')+'<rect width="600" height="600" fill="#1b1322"/>'+wash(i)+'<g fill="#30223c"><rect x="30" y="90" width="150" height="120" rx="10"/><rect x="420" y="90" width="150" height="120" rx="10"/></g><circle cx="300" cy="150" r="70" fill="#04030a" stroke="#4a3a5a" stroke-width="12"/><circle cx="318" cy="168" r="44" fill="url(#ea'+i+')"/><g stroke="#ffd98a" stroke-width="3"><path d="M200 0V60M400 0V60"/></g><g fill="#ffd98a"><path d="M176 80C180 54 220 54 224 80Z"/><path d="M376 80C380 54 420 54 424 80Z"/></g><g fill="#ffd98a" opacity=".12"><path d="M176 80H224L300 420H100Z"/><path d="M376 80H424L500 420H300Z"/></g><rect y="430" width="600" height="170" fill="#2a1d33"/><rect y="420" width="600" height="18" fill="#5a4560"/>');
 if(name==='situation'||name==='diary'){var d=name==='diary';return wrap(grad(i,d?'#b01f45':'#2f6fd6',d?'#e08a3c':'#5fd0ff')+'<rect width="600" height="600" fill="'+(d?'#1c0b16':'#0a1030')+'"/>'+wash(i)+(d?'<circle cx="300" cy="150" r="66" fill="#0a0509" stroke="#53263a" stroke-width="12"/><circle cx="300" cy="150" r="34" fill="#1a1a2c"/><circle cx="288" cy="138" r="9" fill="#fff" opacity=".7"/><circle class="tw" cx="404" cy="92" r="10" fill="#ff2d45"/><rect y="470" width="600" height="130" fill="#2a0f1f"/>':'<g fill="#0d1640" stroke="#5f7fd8" stroke-width="3"><path d="M20 80H170V330H20Z"/><path d="M430 80H580V330H430Z"/><path d="M200 70H400V320H200Z"/></g><g opacity=".85"><ellipse cx="300" cy="190" rx="66" ry="20" fill="none" stroke="#8fe3ff" stroke-width="3"/><path d="M300 130L340 198H260Z" fill="none" stroke="#8fe3ff" stroke-width="4"/></g><ellipse cx="300" cy="560" rx="340" ry="110" fill="#16235c"/><ellipse cx="300" cy="545" rx="320" ry="96" fill="#1f3380"/><ellipse cx="300" cy="530" rx="150" ry="36" fill="#8fe3ff" opacity=".18"/>'))}
 if(name==='space')return wrap(grad(i,'#c48a32','#3f86e8')+stars(130,600,600)+earth(i,1000,440)+wash(i));
 return wrap('')}
window.RC_ART={person:person,nete:nete,bg:bg,defs:defs,A:A,P:P,EYE:EYE,YOU:['curls','long','short','bun','pony','buzz']};
})();
