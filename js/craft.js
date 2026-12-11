/* Craft layer: floating pill nav (shrinks on scroll, sliding indicator, grows into a menu on phones,
   collapsing case title), muted motion loops on project cards, Work page filter, process slots.
   Without this script the nav is a plain static bar and every card shows its still image. */
(function(){
  var root=document.documentElement;
  var reduceQ=matchMedia('(prefers-reduced-motion: reduce)');

  /* Motion follows prefers-reduced-motion and the visitor's Motion toggle (saved as sm-motion) */
  function motionOn(){
    if(document.getElementById('motion'))return root.classList.contains('anim');
    if(reduceQ.matches)return false;
    try{var s=localStorage.getItem('sm-motion');if(s)return s==='on'}catch(e){}
    return true;
  }
  function syncMotion(){root.classList.toggle('no-motion',!motionOn());loops.forEach(function(l){l.update()})}

  /* ---------- Pill nav ---------- */
  var pill=document.querySelector('.pnav');
  var base=pill?(pill.getAttribute('data-base')||''):'';
  var wrap=pill&&pill.closest('.pnav-wrap');

  var PROJECTS=[
    ['JaiHind CRM','work/jaihind.html','assets/reels/jaihind-loop.jpg'],
    ['Fit Check','work/fitcheck.html','assets/reels/fitcheck-loop.jpg'],
    ['Rewards','work/rewards.html','assets/reels/rewards-loop.jpg'],
    ['IRS2Go','work/ir2go.html','assets/reels/irs2go-loop.jpg'],
    ['EV charging','work/ev.html','assets/home/cover-ev.jpg'],
    ['Magic Apron','work/magic-apron.html','assets/magic-apron/c1-after.webp']
  ];

  if(pill){
    var bar=pill.querySelector('.pnav-bar');
    var links=pill.querySelector('.pnav-links');
    /* Small icons that move once on hover or tap; labels stay */
    var ICONS={
      work:'<svg viewBox="0 0 20 20" aria-hidden="true" class="ni ni-work"><rect class="c1" x="2.5" y="7" width="10.5" height="9" rx="2"/><rect class="c2" x="7" y="4" width="10.5" height="9" rx="2"/></svg>',
      about:'<svg viewBox="0 0 20 20" aria-hidden="true" class="ni ni-about"><g class="wv"><circle cx="10" cy="7" r="3.2"/><path d="M4 17c.8-3.3 3.2-5 6-5s5.2 1.7 6 5"/></g></svg>',
      contact:'<svg viewBox="0 0 20 20" aria-hidden="true" class="ni ni-contact"><rect x="3" y="5" width="14" height="11" rx="2.2"/><path class="flap" d="M3.6 6.2 10 11l6.4-4.8"/></svg>'
    };
    function iconFor(a){var k=(a.textContent||'').trim().toLowerCase();if(!ICONS[k]||a.querySelector('.ni'))return;
      a.insertAdjacentHTML('afterbegin',ICONS[k]);a.classList.add('has-ni');
      var go=function(){if(a.classList.contains('ni-go'))return;a.classList.add('ni-go');setTimeout(function(){a.classList.remove('ni-go')},750)};
      a.addEventListener('mouseenter',go);a.addEventListener('focus',go);a.addEventListener('pointerdown',go);
    }
    if(links)links.querySelectorAll('a').forEach(iconFor);
    var ind=pill.querySelector('.pnav-ind');
    var menuBtn=pill.querySelector('.pnav-menu');

    /* Sliding indicator: follows the hovered link, rests on the current page */
    function current(){return links.querySelector('a.is-on')}
    function moveTo(a){
      if(!ind)return;
      if(!a){ind.classList.remove('on');return}
      ind.style.width=a.offsetWidth+'px';
      ind.style.transform='translateX('+a.offsetLeft+'px)';
      ind.classList.add('on');
    }
    if(links&&ind){
      links.querySelectorAll('a').forEach(function(a){
        a.addEventListener('mouseenter',function(){moveTo(a)});
        a.addEventListener('focus',function(){moveTo(a)});
      });
      links.addEventListener('mouseleave',function(){moveTo(current())});
      links.addEventListener('focusout',function(e){if(!links.contains(e.relatedTarget))moveTo(current())});
      var settle=function(){ind.style.transition='none';moveTo(current());ind.offsetWidth;ind.style.transition=''};
      if(document.fonts&&document.fonts.ready)document.fonts.ready.then(settle);
      addEventListener('load',settle);addEventListener('resize',settle);
      if(pill)pill.addEventListener('transitionend',function(e){if(e.target===bar||e.propertyName==='padding-left')moveTo(current())});
      settle();
    }

    /* Grows into a menu on phones: built here so the plain HTML stays a simple list of links */
    if(menuBtn){
      var sheet=document.createElement('div');
      sheet.className='pnav-sheet';sheet.id='pnav-sheet';
      var i=0,html='<div class="pnav-sheet-in"><nav class="sheet-links" aria-label="Menu">';
      links.querySelectorAll('a').forEach(function(a){html+='<a style="--i:'+(i++)+'" href="'+a.getAttribute('href')+'"'+(a.classList.contains('is-on')?' class="is-on" aria-current="page"':'')+'>'+a.textContent+'</a>'});
      html+='</nav><span class="sheet-k mono" style="--i:'+(i++)+'">Selected work</span><div class="sheet-proj">';
      PROJECTS.forEach(function(p){html+='<a style="--i:'+(i++)+'" href="'+base+p[1]+'"><img src="'+base+p[2]+'" alt="" loading="lazy">'+p[0]+'</a>'});
      html+='</div></div>';
      sheet.innerHTML=html;pill.appendChild(sheet);
      sheet.querySelectorAll('.sheet-links a').forEach(iconFor);
      menuBtn.setAttribute('aria-controls','pnav-sheet');
      var label=menuBtn.querySelector('span');
      function setOpen(o){
        pill.classList.toggle('open',o);menuBtn.setAttribute('aria-expanded',o);
        if(label)label.textContent=o?'Close':'Menu';
        sheet.querySelectorAll('a').forEach(function(a){a.tabIndex=o?0:-1});
        if(o){var f=sheet.querySelector('a');if(f)setTimeout(function(){f.focus({preventScroll:true})},120)}
      }
      setOpen(false);
      menuBtn.addEventListener('click',function(){setOpen(!pill.classList.contains('open'))});
      document.addEventListener('keydown',function(e){if(e.key==='Escape'&&pill.classList.contains('open')){setOpen(false);menuBtn.focus()}});
      document.addEventListener('click',function(e){if(pill.classList.contains('open')&&!pill.contains(e.target))setOpen(false)});
      sheet.addEventListener('click',function(e){if(e.target.closest('a'))setOpen(false)});
      matchMedia('(max-width:720px)').addEventListener('change',function(m){if(!m.matches)setOpen(false)});
    }
  }

  /* ---------- Collapsing title (case pages) ---------- */
  var caseName=pill&&pill.getAttribute('data-case');
  var title=caseName?document.querySelector('main h1'):null;
  var ctx=pill&&pill.querySelector('.pnav-ctx');
  var secs=[];
  if(title&&ctx){
    title.classList.add('ctitle');
    ctx.querySelector('b').textContent=caseName;
    document.querySelectorAll('main section[id]').forEach(function(s){
      var l=s.querySelector('.lbl .mono')||s.querySelector('h2');
      if(l)secs.push([s,(s.getAttribute('data-label')||l.textContent).trim()]);
    });
  }

  /* ---------- Scroll: shrink the pill, collapse the title, name the section ---------- */
  var lastY=scrollY,ticking=false;
  function onScroll(){
    ticking=false;
    var y=scrollY,down=y>lastY+2,up=y<lastY-2;
    if(pill){
      if(y<80)root.classList.remove('is-compact');
      else if(down)root.classList.add('is-compact');
      else if(up&&!root.classList.contains('has-ctx'))root.classList.remove('is-compact');
    }
    if(title&&ctx){
      var r=title.getBoundingClientRect(),h=r.height||1;
      var t=Math.max(0,Math.min(1,(90-r.top)/(h+40)));
      if(motionOn()){title.style.transform='scale('+(1-.1*t).toFixed(3)+')';title.style.opacity=(1-.75*t).toFixed(3)}
      else{title.style.transform='';title.style.opacity=''}
      var gone=r.bottom<70;
      root.classList.toggle('has-ctx',gone);
      if(gone)root.classList.add('is-compact');
      var cur='';
      for(var k=0;k<secs.length;k++){if(secs[k][0].offsetParent&&secs[k][0].getBoundingClientRect().top<140)cur=secs[k][1]}
      var ie=ctx.querySelector('i');if(ie.textContent!==cur)ie.textContent=cur;
    }
    lastY=y;
  }
  addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});
  onScroll();

  /* ---------- Motion loops on project cards ---------- */
  var loops=[];
  var vids=[].slice.call(document.querySelectorAll('video[data-loop]'));
  function Loop(v){
    var frame=v.closest('.mframe'),seen=false,self=this,btn=null;
    /* Play/pause: a button can't live inside the card link, so the card gets a wrapper to hold it */
    var card=v.closest('.mcard');
    if(card&&card.parentNode){
      var cell=document.createElement('div');cell.className='mcell'+(card.classList.contains('wide')?' wide':'');
      card.parentNode.insertBefore(cell,card);cell.appendChild(card);
      btn=document.createElement('button');btn.type='button';btn.className='lp';
      var name=(card.querySelector('h3')||{}).textContent||'project';name=name.replace(/[\u2197\s]+$/,'');
      var setLabel=function(){var on=!self.held;btn.setAttribute('aria-label',(on?'Pause':'Play')+' the '+name+' loop');btn.classList.toggle('is-paused',!on)};
      btn.innerHTML='<i class="lp-pause" aria-hidden="true"></i><i class="lp-play" aria-hidden="true"></i>';
      btn.addEventListener('click',function(){self.held=!self.held;setLabel();self.update()});
      cell.appendChild(btn);setLabel();
    }
    v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('muted','');
    v.addEventListener('playing',function(){frame&&frame.classList.add('playing')});
    v.addEventListener('pause',function(){frame&&frame.classList.remove('playing')});
    this.held=false;
    this.see=function(s){seen=s;self.update()};
    this.update=function(){
      if(btn)btn.hidden=!motionOn();
      if(seen&&motionOn()&&!self.held){
        if(!v.getAttribute('src')){v.src=v.getAttribute('data-src');}
        var p=v.play();if(p&&p.catch)p.catch(function(){});
      }else if(!v.paused)v.pause();
    };
  }
  vids.forEach(function(v){var l=new Loop(v);v._loop=l;loops.push(l)});
  if('IntersectionObserver' in window&&vids.length){
    var vio=new IntersectionObserver(function(es){es.forEach(function(e){e.target._loop.see(e.isIntersecting)})},{threshold:.35});
    vids.forEach(function(v){vio.observe(v)});
  }
  document.addEventListener('visibilitychange',function(){if(document.hidden)vids.forEach(function(v){v.pause()});else syncMotion()});

  /* Re-check motion whenever the Motion toggle or the system setting changes */
  new MutationObserver(syncMotion).observe(root,{attributes:true,attributeFilter:['class']});
  reduceQ.addEventListener&&reduceQ.addEventListener('change',syncMotion);
  syncMotion();

  /* ---------- Work page filter ---------- */
  var filt=document.querySelector('.wk-filter');
  if(filt){
    filt.hidden=false;
    var cards=[].slice.call(document.querySelectorAll('.mgrid .mcard'));
    filt.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b)return;
      filt.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
      var f=b.getAttribute('data-f');
      cards.forEach(function(c){var h=f!=='all'&&(' '+c.getAttribute('data-kind')+' ').indexOf(' '+f+' ')<0;c.hidden=h;if(c.parentNode.classList.contains('mcell'))c.parentNode.hidden=h});
      if(vio)vids.forEach(function(v){vio.unobserve(v);vio.observe(v)});
    });
  }

  /* ---------- Process slots: show empty ones with ?slots, to see where a visual goes ---------- */
  if(/[?&]slots\b/.test(location.search))document.querySelectorAll('.proc.slot[hidden],section.slot-sec[hidden]').forEach(function(s){s.hidden=false});

  /* ---------- Home intro: one scroll glides to the story, the story hands off left to right ---------- */
  var intro=document.getElementById('intro'),story=document.getElementById('story'),work=document.getElementById('work');
  if(intro&&story&&work){
    var skip=document.querySelector('.skipwork'),gg=document.querySelector('.gg'),ggi=gg&&gg.querySelector('i');
    var seen=root.classList.contains('seen');
    var handoffAt=0,gliding=false,raf=0,HAND=seen?1100:2600;
    /* Remember the visit, so next time the intro is the quick version */
    addEventListener('load',function(){try{localStorage.setItem('sm-seen','1')}catch(e){}});
    function navH(){return 76}
    function topOf(el){return el.getBoundingClientRect().top+scrollY-navH()+ (el===intro?navH():0)}
    function play(){
      if(story.classList.contains('go'))return;
      story.classList.add('go');handoffAt=performance.now();
      setTimeout(function(){story.classList.add('done')},motionOn()?HAND+400:0);
    }
    /* The visitor scrolled during the handoff: finish it now instead of making them wait */
    function finishHandoff(){story.classList.add('go','fast','done');handoffAt=0}
    if(!motionOn())play();
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)play()})},{threshold:.45}).observe(story);
    }else play();

    function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
    function glideTo(y){
      cancelAnimationFrame(raf);
      gliding=true;var y0=scrollY,d=y-y0,t0=performance.now(),dur=Math.min(1100,Math.max(650,Math.abs(d)*.9));
      root.style.scrollBehavior='auto';
      (function step(now){if(!gliding)return;var p=Math.max(0,Math.min(1,(now-t0)/dur));scrollTo(0,y0+d*ease(p));if(p<1)raf=requestAnimationFrame(step);else{root.style.scrollBehavior='';gliding=false}})(t0);
    }
    /* Interruptible: a new gesture during the glide hands control straight back to the visitor */
    function stopGlide(){if(!gliding)return;cancelAnimationFrame(raf);gliding=false;root.style.scrollBehavior=''}
    /* Scrolling stays native (Siddhi, round 3: the auto glide felt too fast). The intro and the
       left to right handoff still animate as they come into view. A wheel, touch or key stops a link glide. */
    addEventListener('wheel',stopGlide,{passive:true});
    addEventListener('touchstart',stopGlide,{passive:true});
    addEventListener('keydown',stopGlide);
    addEventListener('mousedown',stopGlide);
    document.querySelectorAll('a[href="#story"],a[href="#work"]').forEach(function(a){
      a.addEventListener('click',function(e){if(!motionOn())return;var t=document.querySelector(a.getAttribute('href'));e.preventDefault();if(t===story)play();else finishHandoff();glideTo(topOf(t));history.replaceState(null,'',a.getAttribute('href'))});
    });
    /* Goal-gradient line and the skip link, until the work is on screen */
    function prog(){
      var end=topOf(work),p=Math.max(0,Math.min(1,scrollY/(end||1)));
      if(ggi)ggi.style.setProperty('--p',p.toFixed(3));
      var past=scrollY>end-40;
      if(gg)gg.classList.toggle('off',past);
      if(skip)skip.classList.toggle('off',past);
    }
    addEventListener('scroll',prog,{passive:true});addEventListener('resize',prog);prog();
  }

  /* ---------- Case pages: reading progress ---------- */
  if(caseName){
    var rb=document.createElement('div');rb.className='readbar';rb.setAttribute('aria-hidden','true');rb.innerHTML='<i></i>';document.body.appendChild(rb);
    var rbi=rb.firstChild;
    var rp=function(){var max=document.documentElement.scrollHeight-innerHeight;rbi.style.setProperty('--p',max>0?Math.min(1,scrollY/max).toFixed(4):0)};
    addEventListener('scroll',rp,{passive:true});addEventListener('resize',rp);rp();
  }

  /* ---------- Project cards ease in one after another ---------- */
  if('IntersectionObserver' in window){
    var cio=new IntersectionObserver(function(es){
      var k=0;
      es.forEach(function(e){if(e.isIntersecting){e.target.style.setProperty('--k',k++);e.target.classList.add('is-in');cio.unobserve(e.target)}});
    },{threshold:.12,rootMargin:'0px 0px -6% 0px'});
    document.querySelectorAll('.mgrid').forEach(function(g){
      g.classList.add('stag');g.querySelectorAll('.mcard').forEach(function(c){cio.observe(c)});
    });
    document.querySelectorAll('.hw').forEach(function(h){h.classList.add('stag');cio.observe(h)});
  }

  /* ---------- Soft rubber band at the ends of swipe rows (phones; iOS already does this natively) ---------- */
  var iOS=/iP(hone|ad|od)/.test(navigator.platform)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  if(!iOS&&'ontouchstart' in window){
    document.querySelectorAll('.roll,.jump,.tw').forEach(function(el){
      var x0=0,y0=0,dir=0,off=0;
      el.addEventListener('touchstart',function(e){x0=e.touches[0].clientX;y0=e.touches[0].clientY;dir=0;off=0;el.style.transition='none'},{passive:true});
      el.addEventListener('touchmove',function(e){
        if(!motionOn()||el.scrollWidth<=el.clientWidth+1)return;
        var dx=e.touches[0].clientX-x0,dy=e.touches[0].clientY-y0;
        if(!dir){if(Math.abs(dx)<6&&Math.abs(dy)<6)return;dir=Math.abs(dx)>Math.abs(dy)?1:2}
        if(dir!==1)return;
        var max=el.scrollWidth-el.clientWidth,atStart=el.scrollLeft<=0&&dx>0,atEnd=el.scrollLeft>=max-1&&dx<0;
        if(atStart||atEnd){off=Math.sign(dx)*Math.min(64,Math.pow(Math.abs(dx),.8)*.6);el.style.transform='translateX('+off.toFixed(1)+'px)'}
        else if(off){off=0;el.style.transform=''}
      },{passive:true});
      var back=function(){if(!off)return;off=0;el.style.transition='transform .5s cubic-bezier(.2,.9,.25,1.15)';el.style.transform=''};
      el.addEventListener('touchend',back,{passive:true});el.addEventListener('touchcancel',back,{passive:true});
    });
  }

  /* ---------- Parkinson's law: a 2-minute version that keeps only At a glance and insight to decision ---------- */
  var bb=document.querySelector('.brief-btn');
  if(bb){
    bb.hidden=false;
    bb.addEventListener('click',function(){
      var on=!root.classList.contains('brief');root.classList.toggle('brief',on);
      bb.setAttribute('aria-pressed',on);bb.textContent=on?'Show the full story':'2-minute version';
      var h=document.querySelector('main .head');if(h)h.scrollIntoView({block:'start',behavior:motionOn()?'smooth':'auto'});
    });
  }

  /* ---------- Default effect: follow the phone's day or night setting until someone picks one ---------- */
  var tb=document.getElementById('theme');
  if(tb){
    var dq=matchMedia('(prefers-color-scheme: dark)');
    var isDark=function(){var t=root.getAttribute('data-theme');return t?t==='dark':dq.matches};
    var paint=function(){tb.setAttribute('aria-pressed',isDark())};
    tb.hidden=false;paint();
    tb.addEventListener('click',function(){var t=isDark()?'light':'dark';root.setAttribute('data-theme',t);try{localStorage.setItem('sm-theme',t)}catch(e){}paint()});
    dq.addEventListener&&dq.addEventListener('change',paint);
  }

  /* ---------- Doherty threshold: fetch the next page as soon as someone shows intent ---------- */
  var fetched={};
  function warm(a){
    var h=a.getAttribute('href');if(!h||h.charAt(0)==='#'||/^(mailto|https?):/.test(h)||fetched[h])return;fetched[h]=1;
    var l=document.createElement('link');l.rel='prefetch';l.href=h;document.head.appendChild(l);
    var v=a.querySelector('video[data-loop]');if(v&&!v.getAttribute('src')){v.preload='auto';v.src=v.getAttribute('data-src')}
  }
  if(window.HTMLScriptElement&&HTMLScriptElement.supports&&HTMLScriptElement.supports('speculationrules')){
    var sr=document.createElement('script');sr.type='speculationrules';
    sr.textContent=JSON.stringify({prefetch:[{where:{selector_matches:'.mcard, .upnext, .sheet-proj a'},eagerness:'moderate'}]});
    document.head.appendChild(sr);
  }
  ['pointerenter','focusin','touchstart'].forEach(function(t){
    document.addEventListener(t,function(e){var a=e.target.closest&&e.target.closest('.mcard,.upnext,.sheet-proj a');if(a)warm(a)},{passive:true,capture:true});
  });

  /* ---------- Origin awareness: the case study grows out of the card you clicked (View Transitions) ---------- */
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('.mcard,.upnext');if(!a||e.metaKey||e.ctrlKey||e.shiftKey||e.button)return;
    document.querySelectorAll('[style*="view-transition-name"]').forEach(function(x){x.style.viewTransitionName=''});
    root.classList.add('vt-off');var fr=a.querySelector('.mframe,.un-img');if(fr&&motionOn())fr.style.viewTransitionName='case-hero';
  });
  addEventListener('pageshow',function(){root.classList.remove('vt-off');document.querySelectorAll('.mframe,.un-img').forEach(function(x){x.style.viewTransitionName=''})});
  addEventListener('pageswap',function(e){if(e.viewTransition&&!motionOn())e.viewTransition.skipTransition()});
  addEventListener('pagereveal',function(e){if(e.viewTransition&&!motionOn())e.viewTransition.skipTransition()});

  /* ---------- Tap the pill to go back to the top of a long page ---------- */
  var pbar=pill&&pill.querySelector('.pnav-bar');
  if(pbar)pbar.addEventListener('click',function(e){
    if(e.target.closest('a,button')||scrollY<innerHeight*.6)return;
    scrollTo({top:0,behavior:motionOn()?'smooth':'auto'});
  });

  /* ---------- Numbers: tiles ease in one after another, then each number counts up ---------- */
  var nb=document.querySelector('.nbento');
  if(nb&&'IntersectionObserver' in window&&motionOn()){
    nb.classList.add('rv2');
    var fmt=function(el,v){var dec=+(el.getAttribute('data-dec')||0),t=v.toFixed(dec);if(el.getAttribute('data-sep'))t=Number(t).toLocaleString('en-US',{minimumFractionDigits:dec});el.textContent=t};
    var count=function(el,delay){
      var to=+el.getAttribute('data-to'),from=+(el.getAttribute('data-from')||0);
      setTimeout(function(){var t0=performance.now();(function step(now){var p=Math.max(0,Math.min(1,(now-t0)/1300)),e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;fmt(el,from+(to-from)*e);if(p<1)requestAnimationFrame(step)})(t0)},delay);
    };
    var nio=new IntersectionObserver(function(es){var n=0;es.forEach(function(e){if(!e.isIntersecting)return;nio.unobserve(e.target);
      var k=n++;e.target.style.setProperty('--k',k);e.target.classList.add('is-in');
      e.target.querySelectorAll('.cnt').forEach(function(c){fmt(c,+(c.getAttribute('data-from')||0));count(c,k*90+200)});
    })},{threshold:.25});
    nb.querySelectorAll('.nt').forEach(function(t){nio.observe(t)});
  }
})();
