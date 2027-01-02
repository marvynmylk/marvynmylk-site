/* Marvyn's signature, used lightly (rules in CLAUDE.md, markup from tools/signature.py).
   It writes itself once: at the end of a personal article when you reach it, and under the sign-up after someone joins. */
(function(){
var me=document.currentScript.src.replace(/assets\/signature\.js.*$/,'');
function pic(tag){var i=new Image();i.alt='Marvyn Mylk';i.width=1458;i.height=445;i.src=me+'images/signature-write.svg?'+tag;return i}
var box=document.querySelector('.mmsig');
if(box&&'IntersectionObserver' in window){
  var still=box.querySelector('img');still.style.visibility='hidden';
  new IntersectionObserver(function(e,o){if(!e[0].isIntersecting)return;o.disconnect();
    var i=pic('end'+(/#ink$/.test(still.src)?'#ink':''));i.onload=function(){still.replaceWith(i)};i.onerror=function(){still.style.visibility=''}},{threshold:.6}).observe(box);
}
document.querySelectorAll('form.signup').forEach(function(f){
  var st=f.parentNode.querySelector('.st');if(!st||!window.MutationObserver)return;
  new MutationObserver(function(m,o){if(!/^You.re in/.test(st.textContent))return;o.disconnect();
    var d=document.createElement('div');d.className='mmsig joined';d.appendChild(pic('joined'));st.after(d)}).observe(st,{childList:true,characterData:true,subtree:true});
});
})();
