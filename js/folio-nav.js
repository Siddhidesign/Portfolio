(()=>{
 const bar=document.getElementById('folio'), rail=bar.querySelector('.rail'), trigger=bar.querySelector('.toggle');
 const mobile=matchMedia('(max-width:950px)'), links=[...rail.querySelectorAll('a[href^="#"]')];
 const stops=links.map(a=>document.getElementById(a.hash.slice(1))), home=bar.classList.contains('home');
 const progress=bar.querySelector('.reading');
 function menu(open,restore=false){
  bar.classList.toggle('open',open);
  trigger.setAttribute('aria-expanded',String(open));
  trigger.firstChild.textContent=open?'Close ':'Menu ';
  if(open)rail.querySelector('a').focus({preventScroll:true});
  if(restore)trigger.focus({preventScroll:true});
 }
 trigger.onclick=()=>menu(!bar.classList.contains('open'));
 mobile.addEventListener('change',()=>{menu(false);update()});
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&bar.classList.contains('open')){e.preventDefault();menu(false,true)}
 });
 document.addEventListener('focusin',e=>{if(!bar.contains(e.target))menu(false)});
 document.addEventListener('click',e=>{
  if(!trigger.contains(e.target)&&bar.classList.contains('open'))menu(false);
  const a=e.target.closest('a[href^="#"]');
  if(!a||!a.hash||e.metaKey||e.ctrlKey||e.shiftKey)return;
  const target=document.getElementById(a.hash.slice(1));
  if(target&&!target.matches('input,button,select,textarea,a,summary')){
   if(!target.hasAttribute('tabindex'))target.tabIndex=-1;
   target.focus({preventScroll:true});
  }
 });
 let previous=-2,frame=0;
 function update(){
  frame=0;
  const height=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  const end=scrollY>=height-5;
  const index=end?links.length-1:stops.reduce((at,s,i)=>s&&s.getBoundingClientRect().top<=Math.max(100,innerHeight*.32)?i:at,-1);
  bar.classList.toggle('compact',scrollY>68);
  if(index!==previous){
   links.forEach((a,i)=>i===index?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
   previous=index;
  }
  if(index>=0&&!mobile.matches){
   rail.style.setProperty('--fx',links[index].offsetLeft+'px');
   rail.style.setProperty('--fw',links[index].offsetWidth+'px');
  }
  progress.style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/height))+')';
 }
 function queue(){if(!frame)frame=requestAnimationFrame(update)}
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);
 addEventListener('pageshow',queue);new ResizeObserver(queue).observe(document.body);
 document.fonts.ready.then(queue);update();
 if(!home){
  const url=new URL(location.href);
  const source=url.searchParams.get('origin')||history.state?.folioOrigin;
  if(source&&/^[0-9a-z]{1,20}$/.test(source)){
   if(url.searchParams.has('origin')){
    url.searchParams.delete('origin');
    history.replaceState({...history.state,folioOrigin:source},'',url);
   }
   document.querySelectorAll('[data-return]').forEach(a=>a.href='../index.html?restore='+source+'#work');
   document.querySelectorAll('a.upnext,footer a[href$=".html"]').forEach(a=>{
    if(a.pathname.includes('/work/')&&a.origin===location.origin)a.search='?origin='+source;
   });
  }
 }
})();
