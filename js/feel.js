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

 /* Card opens into the case: name the clicked cover so the browser morphs it into the case artwork.
    Browsers without cross-page view transitions just follow the link. */
 const calm=()=>reduce.matches||root.classList.contains('no-motion');
 const covers=document.querySelectorAll('#work .project');
 let opened=null;
 const unname=()=>covers.forEach(c=>{c.querySelector('.art').style.viewTransitionName=''});
 if(covers.length){
  document.addEventListener('click',e=>{
   const card=e.target.closest('#work .project');
   if(!card||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||calm())return;
   unname();opened=card.querySelector('.art');opened.style.viewTransitionName='case-hero';
  });
  /* Browser Back: the artwork shrinks into the card it came from. */
  addEventListener('pagereveal',e=>{
   if(!e.viewTransition||!opened||calm())return unname();
   opened.style.viewTransitionName='case-hero';
   e.viewTransition.finished.finally(unname);
  });
 }
 const art=document.getElementById('cover-art');
 if(art)addEventListener('pageswap',()=>{
  const r=art.getBoundingClientRect();
  art.style.setProperty('view-transition-name',r.bottom<0||r.top>innerHeight?'none':'');
 });
 if(art)addEventListener('pageshow',()=>art.style.removeProperty('view-transition-name'));

 /* On hover or focus, fetch the case artwork early so it is there when the cover lands. */
 const warmed=new Set();
 const warm=e=>{
  const link=e.target.closest?.('#work .project,.mcard');
  if(!link||navigator.connection?.saveData)return;
  const url=link.href.split('?')[0];
  if(warmed.has(url))return;warmed.add(url);
  fetch(url).then(r=>r.ok?r.text():'').then(html=>{
   new DOMParser().parseFromString(html,'text/html').querySelectorAll('#cover-art img[src]').forEach(img=>{
    new Image().src=new URL(img.getAttribute('src'),url).href;
   });
  }).catch(()=>warmed.delete(url));
 };
 for(const type of ['pointerover','focusin','touchstart'])document.addEventListener(type,warm,{passive:true});

 /* Video on hover or keyboard focus. Grid view only; it stops and rewinds on leaving. */
 document.querySelectorAll('.project[data-video]').forEach(card=>{
  let video=null,wait;
  const start=()=>{
   clearTimeout(wait);
   if(calm()||navigator.connection?.saveData||card.parentElement.classList.contains('list'))return;
   wait=setTimeout(()=>{
    if(!video){
     video=document.createElement('video');
     Object.assign(video,{muted:true,loop:true,playsInline:true,preload:'auto',src:card.dataset.video});
     video.addEventListener('playing',()=>{if(wait)card.classList.add('playing')});
     card.querySelector('.art').append(video);
    }
    video.play().catch(()=>{});
   },120);
  };
  const stop=()=>{
   clearTimeout(wait);wait=0;card.classList.remove('playing');
   if(video){video.pause();video.currentTime=0}
  };
  card.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')start()});
  card.addEventListener('pointerleave',()=>{if(!card.matches(':focus-visible'))stop()});
  card.addEventListener('focus',()=>{if(card.matches(':focus-visible'))start()});
  card.addEventListener('blur',stop);
 });

 /* Research to insight: each note starts in another note's place, then moves home by theme. */
 const sorter=document.getElementById('sorter');
 if(sorter&&!calm()&&'IntersectionObserver' in window){
  const notes=[...sorter.querySelectorAll('li')],order=[7,3,10,0,8,5,11,1,6,2,9,4];
  const away=()=>{
   const at=notes.map(n=>[n.offsetLeft+n.offsetWidth/2,n.offsetTop+n.offsetHeight/2]);
   return notes.map((n,i)=>`translate(${at[order[i]][0]-at[i][0]}px,${at[order[i]][1]-at[i][1]}px) rotate(${(i*37%13)-6}deg)`);
  };
  let running=[],replay,looking=new IntersectionObserver(([e])=>{
   if(e.isIntersecting){looking.disconnect();setTimeout(sort,350)}
  },{rootMargin:'0px 0px -35% 0px'});
  const mix=()=>{sorter.classList.add('mixed');away().forEach((t,i)=>{notes[i].style.transform=t})};
  function sort(){
   const from=away();
   sorter.classList.remove('mixed');
   running=notes.map((n,i)=>{
    n.style.transform='';
    return n.animate([{transform:from[i]},{transform:'none'}],
     {duration:620,delay:i*55,easing:'cubic-bezier(.3,.8,.2,1)',fill:'backwards'});
   });
  }
  replay=document.createElement('button');replay.type='button';replay.textContent='Mix and sort again';
  sorter.querySelector('.sorterHead').append(replay);
  replay.onclick=()=>{
   looking.disconnect();running.forEach(a=>a.cancel());
   if(calm()){sorter.classList.remove('mixed');notes.forEach(n=>{n.style.transform=''});return}
   mix();
   running=notes.map((n,i)=>n.animate([{transform:'none'},{transform:n.style.transform}],{duration:320,easing:'cubic-bezier(.3,.7,.3,1)'}));
   Promise.all(running.map(a=>a.finished)).then(()=>setTimeout(sort,250)).catch(()=>{});
  };
  if(sorter.getBoundingClientRect().top>innerHeight*.65){mix();looking.observe(sorter)}
 }
 /* Between two studies, reveal the next page along the edge of its cover colour.
    Keep the shared image transition when entering from a grid. */
 if(art){
  addEventListener('pagereveal',event=>{
   const transition=event.viewTransition;
   const origin=window.navigation?.activation?.from?.url;
   if(!transition||!origin||calm())return;
   const from=new URL(origin);
   if(from.origin!==location.origin||from.pathname===location.pathname||
      !/\/work\/(jaihind|findme|kroger|rewards|ir2go|ev|omkar|research-lens)\.html$/.test(from.pathname))return;
   root.style.setProperty('--turn-ink',getComputedStyle(art).backgroundColor);
   root.classList.add('case-turn');
   transition.finished.finally(()=>{
    root.classList.remove('case-turn');
    root.style.removeProperty('--turn-ink');
   });
  });
 }

 /* The highlight follows the pointer only on devices with a mouse. */
 const fine=matchMedia('(hover:hover) and (pointer:fine)');
 covers.forEach(card=>{
  const surface=card.querySelector('.art');
  let frame;
  card.addEventListener('pointermove',event=>{
   if(!fine.matches||still()||frame||event.pointerType!=='mouse'||card.closest('.list'))return;
   frame=requestAnimationFrame(()=>{
    frame=0;
    const box=surface.getBoundingClientRect();
    surface.style.setProperty('--spot-x',(event.clientX-box.left)+'px');
    surface.style.setProperty('--spot-y',(event.clientY-box.top)+'px');
   });
  },{passive:true});
 });

 /* Give new content a direction without interfering with pan, zoom or repeated taps. */
 const viewer=document.querySelector('dialog#lb');
 if(viewer)document.addEventListener('DOMContentLoaded',()=>{
  const count=viewer.querySelector('.lb-count'),stage=viewer.querySelector('.lb-stage');
  if(count&&stage){
   let last=0,move;
   new MutationObserver(()=>{
    const i=parseInt(count.textContent,10);
    const total=Number(count.textContent.split(' ').pop());
    const delta=i-last;
    const dir=Math.abs(delta)>1&&Math.abs(delta)===total-1?-Math.sign(delta):Math.sign(delta);
    move?.cancel();
    if(last&&delta&&viewer.open&&!still()){
     move=stage.animate([{translate:dir*26+'px 0',opacity:.62},{translate:'0 0',opacity:1}],
      {duration:195,easing:'cubic-bezier(.2,.8,.25,1)'});
    }
    last=i;
   }).observe(count,{childList:true});
   viewer.addEventListener('close',()=>{last=0;move?.cancel()});
  }
 });

 /* Keep quick filter changes and Undo responsive. Announce the restored selection. */
 document.addEventListener('click',event=>{
  if(event.target.closest('.filters,.view,.wk-filter')&&still()){
   document.querySelectorAll('.projects>.project,.projects>.voices,.mgrid>.mcell,.mgrid>.mcard').forEach(tile=>{
    tile.getAnimations().filter(a=>a.constructor.name==='Animation').forEach(a=>a.cancel());
   });
  }
  const undo=event.target.closest('.undoDemo');
  if(!undo)return;
  let note=document.querySelector('.restore-status');
  if(!note){
   note=document.createElement('span');
   note.className='restore-status';
   note.setAttribute('role','status');
   undo.after(note);
  }
  note.textContent='';
  requestAnimationFrame(()=>{note.textContent='Comparison restored.'});
  const result=document.querySelector('#barTable,#net');
  if(!still()&&result)result.animate([{opacity:.52,translate:'0 4px'},{opacity:1,translate:'0 0'}],{duration:220,easing:'ease-out'});
 });
})();
