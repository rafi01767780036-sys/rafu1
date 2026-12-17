const $=i=>document.getElementById(i),menu=$('menu'),tg=$('tg');
const set=o=>{menu.classList.toggle('open',o);tg.setAttribute('aria-expanded',o)};
tg.onclick=()=>set(!menu.classList.contains('open'));
menu.onclick=e=>{if(e.target.tagName==='A')set(false)};
document.querySelectorAll('.filters button').forEach(b=>b.onclick=()=>{
document.querySelectorAll('.filters button').forEach(x=>x.setAttribute('aria-pressed',x===b));
document.querySelectorAll('.work').forEach(w=>w.hidden=b.dataset.f!=='all'&&w.dataset.c!==b.dataset.f)});
function links(){
const t=`Hello Rafi, I’m ${$('n').value||'interested in working with you'}.\nService: ${$('s').value}\n${$('m').value}`;
$('wa').href='https://wa.me/8801310184180?text='+encodeURIComponent(t);
$('em').href='mailto:rafi01767780036@gmail.com?subject='+encodeURIComponent('Project inquiry: '+$('s').value)+'&body='+encodeURIComponent(t)}
['n','s','m'].forEach(i=>$(i).oninput=links);links();
document.querySelectorAll('button.art').forEach(b=>b.onclick=()=>{const i=b.querySelector('img'),g=document.getElementById('big');g.src=i.src;g.alt=i.alt;document.getElementById('box').showModal()});
