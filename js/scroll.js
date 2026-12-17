/* Scroll layer: Rough to real compare slider, research strip that narrows, curtain close.
   Never takes over scrolling. Each motion plays once when its part comes into view, and only
   when motion is on. Anything already on screen (a jump from a link, the back button) shows at once. */
(function(){
  var root=document.documentElement;
  var reduceQ=matchMedia('(prefers-reduced-motion: reduce)');
  var hasIO='IntersectionObserver' in window;
  function motionOn(){
    if(document.getElementById('motion'))return root.classList.contains('anim');
    if(reduceQ.matches||root.classList.contains('no-motion'))return false;
    try{var s=localStorage.getItem('sm-motion');if(s)return s==='on'}catch(e){}
    return true;
  }
  /* Run fn once when el is in view. If it is already past or on screen, run it now. */
  function onView(el,fn,thr){
    if(!hasIO){fn(true);return}
    var io=new IntersectionObserver(function(es){es.forEach(function(e){
      if(e.isIntersecting||e.boundingClientRect.bottom<0){io.disconnect();fn(e.boundingClientRect.bottom<0)}
    })},{threshold:thr||.35});
    io.observe(el);
  }

  /* ---------- Rough to real: compare slider ---------- */
  document.querySelectorAll('.r2r').forEach(function(fig){
    var pair=fig.querySelector('.r2r-pair');if(!pair)return;
    var seam=document.createElement('span');seam.className='r2r-seam';seam.setAttribute('aria-hidden','true');
    var r=document.createElement('input');r.type='range';r.className='r2r-range';r.min=0;r.max=100;r.step=1;r.value=50;
    r.setAttribute('aria-label','Compare the wireframe with the shipped design. Left shows more wireframe, right shows more of the shipped design');
    pair.appendChild(seam);pair.appendChild(r);fig.classList.add('live');
    function set(v){pair.style.setProperty('--p',v+'%');pair.style.setProperty('--pn',v/100);r.setAttribute('aria-valuetext',Math.round(100-v)+'% shipped design showing')}
    /* r.value is the seam position; the shipped design is shown to the right of it */
    r.addEventListener('input',function(){set(+r.value)});
    set(50);
    if(motionOn())onView(pair,function(past){
      if(past)return;
      /* Show once that it moves: ease the seam from 85% to 50% */
      var t0=performance.now(),from=85,to=50,user=false;
      r.addEventListener('pointerdown',function(){user=true},{once:true});
      r.addEventListener('keydown',function(){user=true},{once:true});
      (function step(now){if(user)return;var p=Math.min(1,(now-t0)/1200),e=1-Math.pow(1-p,3),v=from+(to-from)*e;r.value=Math.round(v);set(v);if(p<1)requestAnimationFrame(step)})(t0);
    },.5);
  });

  /* ---------- Research that narrows: bars grow in order, numbers count up ---------- */
  document.querySelectorAll('.rnarrow').forEach(function(ol){
    var items=ol.querySelectorAll('li');
    items.forEach(function(li,k){li.style.setProperty('--k',k)});
    if(!motionOn()||!hasIO)return;
    var r=ol.getBoundingClientRect();if(r.top<innerHeight*.9)return; /* already on screen: leave it as is */
    ol.classList.add('wait');
    onView(ol,function(){
      ol.classList.remove('wait');void ol.offsetWidth;ol.classList.add('go');
      items.forEach(function(li,k){var b=li.querySelector('b[data-to]');if(!b)return;
        var to=+b.getAttribute('data-to'),suf=b.textContent.replace(/[0-9]/g,''),t0;
        setTimeout(function(){t0=performance.now();(function step(now){var p=Math.min(1,(now-t0)/800),e=1-Math.pow(1-p,3);b.textContent=Math.round(to*e)+(p<1?'':suf);if(p<1)requestAnimationFrame(step)})(t0)},k*220);
      });
    },.4);
  });

  /* ---------- Curtain close (home): the page lifts off the Contact section ---------- */
  var sheet=document.querySelector('.sheet'),contact=document.getElementById('contact');
  if(sheet&&contact){
    var fit=function(){root.classList.toggle('curtain',contact.offsetHeight<=innerHeight-8&&innerWidth>=380)};
    fit();addEventListener('resize',fit,{passive:true});
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);
    /* The closing line rises in as the sheet lifts. Watch the end of the sheet, not Contact,
       because Contact is already on screen underneath. */
    if(motionOn()&&hasIO&&root.classList.contains('curtain')){
      var end=document.createElement('div');end.setAttribute('aria-hidden','true');end.style.height='1px';sheet.appendChild(end);
      if(end.getBoundingClientRect().top>innerHeight*.6){
        contact.classList.add('wait');
        var tick=false,check=function(){tick=false;if(end.getBoundingClientRect().top<innerHeight*.6){contact.classList.remove('wait');removeEventListener('scroll',on)}};
        var on=function(){if(!tick){tick=true;requestAnimationFrame(check)}};
        addEventListener('scroll',on,{passive:true});
      }
    }
  }
})();
