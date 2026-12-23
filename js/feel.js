/* Feel layer (see css/feel.css). Motion stops under Reduce Motion or the site's motion toggle;
   the controls themselves never depend on this file. */
(()=>{
 const root=document.documentElement,reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const still=()=>reduce.matches||root.classList.contains('no-motion')||root.hasAttribute('data-quick');

 /* Frequency of use: the second tap within 600ms, and any arrow key, answers instantly. */
 let lastGroup=null,lastTime=0,timer;
 function quick(){
  root.setAttribute('data-quick','');clearTimeout(timer);
  timer=setTimeout(()=>root.removeAttribute('data-quick'),600);
 }
 document.addEventListener('click',e=>{
  const button=e.target.closest('button');if(!button)return;
  const now=performance.now();
  if(button.parentElement===lastGroup&&now-lastTime<600)quick();
  lastGroup=button.parentElement;lastTime=now;
 },true);
 document.addEventListener('keydown',e=>{if(/^Arrow(Left|Right)$/.test(e.key))quick()},true);

 /* One highlight glides between choices, stretching on the way and settling on arrival. */
 document.querySelectorAll('#work .filters,#work .view,.segments,.tabs').forEach(group=>{
  const chosen=()=>group.querySelector('button[aria-pressed="true"]');
  if(!chosen())return;
  const pill=document.createElement('i');
  pill.className='glide';pill.setAttribute('aria-hidden','true');
  group.append(pill);group.classList.add('glides');
  function place(move){
   const b=chosen();
   pill.hidden=!b;if(!b)return;
   const from=pill.getBoundingClientRect();
   pill.getAnimations().forEach(a=>a.cancel());
   Object.assign(pill.style,{left:b.offsetLeft+'px',top:b.offsetTop+'px',width:b.offsetWidth+'px',height:b.offsetHeight+'px'});
   const to=pill.getBoundingClientRect();
   if(!move||still()||!from.width||!to.width)return;
   const dx=from.x+from.width/2-to.x-to.width/2,dy=from.y+from.height/2-to.y-to.height/2;
   if(Math.hypot(dx,dy)<2)return;
   const stretch=Math.min(.32,Math.abs(dx)/to.width*.2);
   pill.animate([
    {transform:`translate(${dx}px,${dy}px) scale(${from.width/to.width},${from.height/to.height})`},
    {transform:`translate(${dx*.35}px,${dy*.35}px) scale(${1+stretch},${1-stretch*.55})`,offset:.45},
    {transform:'scale(.97,1.03)',offset:.8},
    {transform:'none'}
   ],{duration:300,easing:'cubic-bezier(.3,.6,.3,1)'});
  }
  place(false);
  new MutationObserver(()=>place(true)).observe(group,{subtree:true,attributes:true,attributeFilter:['aria-pressed']});
  new ResizeObserver(()=>place(false)).observe(group);
  document.fonts?.ready.then(()=>place(false));
 });

 /* Photos follow the finger. The page's own swipe handler still decides when to turn. */
 const film=document.querySelector('.panorama');
 if(film){
  let start=null,held=false,lastX=0,lastT=0,lean=0;
  const release=()=>{
   start=null;if(!held)return;held=false;
   film.classList.remove('held');
   film.style.removeProperty('--drag');film.style.removeProperty('--lean');
  };
  film.addEventListener('touchstart',e=>{
   release();if(e.touches.length!==1||still())return;
   start={x:e.touches[0].clientX,y:e.touches[0].clientY};lastX=start.x;lastT=e.timeStamp;lean=0;
  },{passive:true});
  film.addEventListener('touchmove',e=>{
   if(!start)return;
   const t=e.touches[0],dx=t.clientX-start.x,dy=t.clientY-start.y;
   if(!held){
    if(Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){start=null;return}
    if(Math.abs(dx)<8)return;
    held=true;film.classList.add('held');
   }
   const speed=(t.clientX-lastX)/Math.max(8,e.timeStamp-lastT);
   lastX=t.clientX;lastT=e.timeStamp;
   lean+=(Math.max(-5,Math.min(5,speed*4))-lean)*.3;
   film.style.setProperty('--drag',dx*.6+'px');
   film.style.setProperty('--lean',lean.toFixed(2)+'deg');
  },{passive:true});
  film.addEventListener('touchend',release,{passive:true});
  film.addEventListener('touchcancel',release,{passive:true});
 }

 /* Skeleton handoff: only for images that are still on their way. */
 document.querySelectorAll('main img[loading="lazy"][width]').forEach(img=>{
  if(img.complete)return;
  img.classList.add('sk');
  img.addEventListener('load',()=>{
   img.classList.remove('sk');
   if(!still())img.animate([{opacity:.3},{opacity:1}],{duration:240,easing:'ease-out'});
  },{once:true});
  img.addEventListener('error',()=>img.classList.remove('sk'),{once:true});
 });
})();
