'use strict';
const key=document.documentElement.dataset.case;
const picker=document.querySelector('#pick');
picker.value=key;
picker.onchange=()=>{let k=picker.value;location.assign(k==='portfolio'?'../index.html?filter=all#work':k+'.html')};
window.addEventListener('pageshow',()=>{picker.value=key});
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),motion=matchMedia('(prefers-reduced-motion: reduce)');
function show(el){if(!motion.matches)el.animate([{opacity:.5,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:280,easing:'ease-out'})}
function choose(btn,panels,k){
 const bs=all(btn),ps=all(panels);
 function set(n,move=false){
 bs.forEach((b,j)=>{b.setAttribute('aria-pressed',n===j);ps[j].hidden=n!==j});
 if(move){show(ps[n]);let p=bs[n].parentElement;if(p.scrollWidth>p.clientWidth+4)p.scrollLeft+=bs[n].getBoundingClientRect().left-p.getBoundingClientRect().left-(p.clientWidth-bs[n].clientWidth)/2;}
 }
 bs.forEach((b,j)=>b.onclick=()=>set(j,true));set(k)
}
choose('.switch button','.routes>div',1);
choose('.options button','.answer>div',0);
choose('.stages button','.stage',0);
const topbar=$('header'),menu=$('#menu'),toggle=$('.toggle');
function openMenu(v){menu.classList.toggle('open',v);toggle.setAttribute('aria-expanded',v);toggle.textContent=v?'Close':'Menu'}
toggle.onclick=()=>openMenu(!menu.classList.contains('open'));
document.onclick=(e=>{if(e.target!==toggle)openMenu(false)});
document.onkeydown=(e=>{if(e.key==='Escape'&&menu.classList.contains('open')){openMenu(false);toggle.focus()}});
function statusBar(){
 topbar.classList.toggle('down',scrollY>18);$('#progress').style.transform='scaleX('+Math.min(1,scrollY/(document.documentElement.scrollHeight-innerHeight||1))+')';
 let current;
 for(const link of all('nav a')){link.removeAttribute('aria-current');if(link.offsetWidth&&$(link.hash).getBoundingClientRect().top<=innerHeight*.37)current=link}
 if(current)current.setAttribute('aria-current','location')
}
window.onscroll=statusBar;window.onresize=statusBar;statusBar();
const brief=$('.brief');function overview(on){
 document.body.classList.toggle('short',on);brief.setAttribute('aria-pressed',on);brief.textContent=on?'Full case study':'2-minute overview';statusBar();
 let focus=on?$('#call'):$('#research');focus.tabIndex=-1;focus.focus({preventScroll:true});focus.scrollIntoView()
}
brief.onclick=()=>overview(!document.body.classList.contains('short'));$('.restore').onclick=()=>overview(false);
const dialog=$('dialog'),viewer=$('.viewer'),big=$('.viewer img'),buttons=all('.bar button');
const images=all('.art img'),order=images.map((im,k)=>k);all('.art').forEach((b,k)=>b.dataset.img=k);let at=0;buttons[0].hidden=buttons[1].hidden=order.length<2;
function openArt(index){
 at=(index+order.length)%order.length;let img=images[order[at]];big.src=img.src;big.alt=img.alt;
 $('dialog p').textContent=img.alt;$('.bar span').textContent=(at+1)+' / '+order.length;
 viewer.classList.remove('zoom');viewer.scrollTo(0,0);if(!dialog.open)dialog.showModal()
}
all('[data-img]').forEach(b=>b.onclick=()=>openArt(order.indexOf(+b.dataset.img)));
buttons[0].onclick=()=>openArt(at-1);buttons[1].onclick=()=>openArt(at+1);buttons[2].onclick=()=>dialog.close();
dialog.onkeydown=e=>{if(e.key==='ArrowRight')openArt(at+1);if(e.key==='ArrowLeft')openArt(at-1)};
big.onclick=()=>viewer.classList.toggle('zoom');dialog.onclick=e=>{if(e.target===dialog)dialog.close()};

openMenu(false);
if(key==='rewards'){
 function calc(){
  const saved=($('#portal').checked?398:0)+($('#card').checked?796:0);
  $('#savings').innerHTML='<span class="total">$'+((39800-saved)/100).toFixed(2)+'</span>Estimated after rewards. You still pay $398.00 at checkout. '+(saved?'$'+(saved/100).toFixed(2)+' could come back later.':'No rewards selected.');
 }
 $('#portal').onchange=$('#card').onchange=calc;calc();
}
if(key==='kroger'){
 const products=[{n:'Pure Protein',protein:20,sugar:2,price:200,stock:'Low stock'},{n:'think!',protein:20,sugar:1,price:210,stock:'In stock'},{n:'David',protein:28,sugar:0,price:312,stock:'Low stock',s:true}];
 function rank(){
  const metric=$('#rank').value,list=products.filter(x=>(!x.s||$('#sponsor').checked)&&x.sugar<=+$('#limit').value).sort((x,y)=>(metric==='protein'?-1:1)*(x[metric]-y[metric])||x.price-y.price);
  $('tbody').innerHTML=list.map(x=>'<tr><td>'+x.n+(x.s?'<small>Sponsored</small>':'')+'</td><td>'+x.protein+' g</td><td>'+x.sugar+' g</td><td>$'+(x.price/100).toFixed(2)+'</td><td>'+x.stock+'</td></tr>').join('');
  $('#ranked').textContent=!list.length?'No selected bars meet this limit. Increase the sugar limit or include David.':list.length===1?list[0].n+' is the only selected match.':list[0].n+' ranks first by '+$('#rank').selectedOptions[0].textContent.toLowerCase()+'. '+(list.length===2&&metric==='protein'&&list[1].protein===list[0].protein?'Both have 20 g of protein. Lower price breaks the tie.':'These are illustrative figures from the prototype.');
 }
 all('.test input,.test select').forEach(x=>x.onchange=rank);rank();
}

function legacyAnchor(){
 const hash=location.hash.slice(1);
 if(!hash||document.getElementById(hash))return;
 const target=Object.keys(oldLinks).find(id=>oldLinks[id].includes(hash));
 if(target)document.getElementById(target)?.scrollIntoView({behavior:'instant'});
}
const oldLinks={call:['overview','problem','flow','workflow'],research:['found','evidence','pivot'],decision:['decisions','rules','price','guardrails','protein','profiles','counting','buyer','recovery'],crm:['design','journey','search','system','library','sketches','refund','live'],impact:['result','testing','limits']};
window.addEventListener('hashchange',legacyAnchor);
legacyAnchor();
for (const detail of all('details.evidence')) {
 function openIfLinked(){if(location.hash==='#'+detail.id)detail.open=true}
 openIfLinked();
 window.addEventListener('hashchange',openIfLinked);
}
