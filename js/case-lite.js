// Short case study: click any screen to see it full size; sections fade in once
(function(){
  var lb=document.getElementById('lb');
  if(lb)gallery(lb);
  var els=[].slice.call(document.querySelectorAll('.rv'));
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(function(e){e.classList.add('on')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.08,rootMargin:'0px 0px -40px 0px'});
  els.forEach(function(e){io.observe(e)});
})();

/* Case reels: on phones and tablets, playing a reel opens it full screen */
(function(){var small=matchMedia('(max-width:820px)');document.querySelectorAll('.reel video').forEach(function(v){v.addEventListener('play',function(){if(!small.matches||document.fullscreenElement||v.webkitDisplayingFullscreen)return;try{if(v.requestFullscreen){v.requestFullscreen().then(function(){if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(function(){})}).catch(function(){})}else if(v.webkitEnterFullscreen){v.webkitEnterFullscreen()}}catch(e){}})})})();

/* Case image viewer: every enlargeable screen on the page in one gallery.
   Previous and Next (buttons, arrow keys, swipe), a count, and zoom with drag to pan
   for dense boards. Transform only; no animation under Reduce Motion. */
function gallery(lb){
  var img=lb.querySelector('img'),bar=lb.querySelector('.bar'),cap=lb.querySelector('.cap'),x=lb.querySelector('.x');
  var stage=document.createElement('div');stage.className='lb-stage';img.parentNode.insertBefore(stage,img);stage.appendChild(img);img.draggable=false;
  var nav=document.createElement('div');nav.className='lb-nav';
  function btn(t,c){var b=document.createElement('button');b.type='button';b.className=c;b.textContent=t;return b}
  var prev=btn('Previous','lb-prev'),count=document.createElement('span'),next=btn('Next','lb-next'),zoom=btn('Zoom in','lb-zoom');
  count.className='lb-count';count.setAttribute('aria-live','polite');
  nav.appendChild(prev);nav.appendChild(count);nav.appendChild(next);nav.appendChild(zoom);
  bar.insertBefore(nav,x);
  var items=[],i=0,opener=null,z=1,tx=0,ty=0;
  function list(){return [].slice.call(document.querySelectorAll('[data-zoom]')).filter(function(b){return b.offsetParent!==null&&b.querySelector('img')})}
  function apply(){img.style.transform=z>1?'translate('+tx+'px,'+ty+'px) scale('+z+')':'';lb.classList.toggle('zoomed',z>1);zoom.textContent=z>1?'Zoom out':'Zoom in';zoom.setAttribute('aria-pressed',z>1?'true':'false')}
  function clamp(){var r=stage.getBoundingClientRect(),w=img.offsetWidth*z,h=img.offsetHeight*z,mx=Math.max(0,(w-r.width)/2),my=Math.max(0,(h-r.height)/2);tx=Math.min(mx,Math.max(-mx,tx));ty=Math.min(my,Math.max(-my,ty))}
  function setZoom(on,cx,cy){
    if(!on){z=1;tx=ty=0;apply();return}
    var fit=img.offsetWidth||1;z=Math.min(4,Math.max(2,(img.naturalWidth||fit)/fit));
    if(cx!=null){var r=img.getBoundingClientRect();tx=(r.left+r.width/2-cx)*(z-1);ty=(r.top+r.height/2-cy)*(z-1)}else{tx=ty=0}
    clamp();apply();
  }
  function show(n){
    if(!items.length)return;i=(n+items.length)%items.length;var s=items[i].querySelector('img');
    setZoom(false);img.src=s.currentSrc||s.src;img.alt=s.alt;cap.textContent=s.alt;
    count.textContent=(i+1)+' of '+items.length;
    [items[i+1],items[i-1]].forEach(function(b){if(b){var p=new Image();p.src=b.querySelector('img').currentSrc||b.querySelector('img').src}});
  }
  document.addEventListener('click',function(e){
    var b=e.target.closest&&e.target.closest('[data-zoom]');if(!b)return;
    items=list();opener=b;lb.classList.toggle('single',items.length<2);show(Math.max(0,items.indexOf(b)));lb.showModal();if(items.length>1)next.focus();
  });
  prev.addEventListener('click',function(){show(i-1)});
  next.addEventListener('click',function(){show(i+1)});
  zoom.addEventListener('click',function(){setZoom(z===1)});
  x.addEventListener('click',function(){lb.close()});
  lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
  lb.addEventListener('close',function(){setZoom(false);if(opener&&opener.focus)opener.focus()});
  lb.addEventListener('keydown',function(e){
    if(e.target.closest&&e.target.closest('button')&&(e.key==='Enter'||e.key===' '))return;
    var k=e.key;
    if(z>1&&/^Arrow/.test(k)){var d=60;if(k==='ArrowLeft')tx+=d;if(k==='ArrowRight')tx-=d;if(k==='ArrowUp')ty+=d;if(k==='ArrowDown')ty-=d;clamp();apply();e.preventDefault();return}
    if(k==='ArrowLeft'&&items.length>1){show(i-1);e.preventDefault()}
    else if(k==='ArrowRight'&&items.length>1){show(i+1);e.preventDefault()}
    else if(k==='+'||k==='='){setZoom(true);e.preventDefault()}
    else if(k==='-'||k==='0'){setZoom(false);e.preventDefault()}
  });
  /* Pointer: a tap toggles zoom at that spot; a drag pans when zoomed, swipes when not */
  var down=null,moved=false;
  stage.addEventListener('pointerdown',function(e){if(e.button!==0)return;down={x:e.clientX,y:e.clientY,tx:tx,ty:ty};moved=false;stage.setPointerCapture(e.pointerId)});
  stage.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-down.x,dy=e.clientY-down.y;if(Math.abs(dx)+Math.abs(dy)>6)moved=true;if(z>1&&moved){tx=down.tx+dx;ty=down.ty+dy;clamp();apply()}});
  stage.addEventListener('pointerup',function(e){
    if(!down)return;var dx=e.clientX-down.x,dy=e.clientY-down.y;
    if(!moved){var r=img.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom)setZoom(z===1,e.clientX,e.clientY)}
    else if(z===1&&items.length>1&&Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){show(dx<0?i+1:i-1)}
    down=null;
  });
  stage.addEventListener('pointercancel',function(){down=null});
  addEventListener('resize',function(){if(z>1){clamp();apply()}});
}
