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
    ['Fit Check','work/fitcheck.html','assets/reels/fitcheck-loop.jpg'],
    ['Rewards','work/rewards.html','assets/reels/rewards-loop.jpg'],
    ['IRS2Go','work/ir2go.html','assets/reels/irs2go-loop.jpg'],
    ['JaiHind CRM','work/jaihind.html','assets/jaihind-o2c/s11-dashboard.webp'],
    ['EV charging','work/ev.html','assets/home/cover-ev.jpg'],
    ['Magic Apron','work/magic-apron.html','assets/magic-apron/c1-after.webp']
  ];

  if(pill){
    var bar=pill.querySelector('.pnav-bar');
    var links=pill.querySelector('.pnav-links');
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
    var frame=v.closest('.mframe'),seen=false,self=this;
    v.muted=true;v.loop=true;v.playsInline=true;v.setAttribute('muted','');
    v.addEventListener('playing',function(){frame&&frame.classList.add('playing')});
    v.addEventListener('pause',function(){frame&&frame.classList.remove('playing')});
    this.see=function(s){seen=s;self.update()};
    this.update=function(){
      if(seen&&motionOn()){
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
      cards.forEach(function(c){c.hidden=f!=='all'&&(' '+c.getAttribute('data-kind')+' ').indexOf(' '+f+' ')<0});
      if(vio)vids.forEach(function(v){vio.unobserve(v);vio.observe(v)});
    });
  }

  /* ---------- Process slots: show empty ones with ?slots, to see where a visual goes ---------- */
  if(/[?&]slots\b/.test(location.search))document.querySelectorAll('.proc.slot[hidden],section.slot-sec[hidden]').forEach(function(s){s.hidden=false});

  /* ---------- Home intro: one scroll glides to the story, the story hands off left to right ---------- */
  var intro=document.getElementById('intro'),story=document.getElementById('story'),work=document.getElementById('work');
  if(intro&&story&&work){
    var skip=document.querySelector('.skipwork'),gg=document.querySelector('.gg'),ggi=gg&&gg.querySelector('i');
    var handoffAt=0,gliding=false,HAND=2600;
    function navH(){return 76}
    function topOf(el){return el.getBoundingClientRect().top+scrollY-navH()+ (el===intro?navH():0)}
    function play(){
      if(story.classList.contains('go'))return;
      story.classList.add('go');handoffAt=performance.now();
      setTimeout(function(){story.classList.add('done')},motionOn()?HAND+400:0);
    }
    if(!motionOn())play();
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)play()})},{threshold:.45}).observe(story);
    }else play();

    function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}
    function glideTo(y){
      gliding=true;var y0=scrollY,d=y-y0,t0=performance.now(),dur=Math.min(1100,Math.max(650,Math.abs(d)*.9));
      root.style.scrollBehavior='auto';
      (function step(now){var p=Math.min(1,(now-t0)/dur);scrollTo(0,y0+d*ease(p));if(p<1)requestAnimationFrame(step);else{root.style.scrollBehavior='';setTimeout(function(){gliding=false},180)}})(t0);
    }
    /* Which stop are we resting on? The intro at the very top, or the story once it fills the screen */
    function next(){
      var y=scrollY,st=topOf(story);
      if(y<40)return st;
      if(Math.abs(y-st)<48&&story.offsetHeight<=innerHeight-navH()+12)return topOf(work);
      return null;
    }
    function onDown(e){
      if(!motionOn())return false;
      if(gliding){e&&e.cancelable&&e.preventDefault();return true}
      var to=next();if(to===null)return false;
      /* Hold on the story for a moment, so the right paragraph gets read */
      if(to===topOf(work)&&handoffAt&&performance.now()-handoffAt<HAND){e&&e.cancelable&&e.preventDefault();return true}
      e&&e.cancelable&&e.preventDefault();glideTo(to);return true;
    }
    addEventListener('wheel',function(e){if(e.deltaY>4&&!e.ctrlKey)onDown(e);else if(gliding&&e.cancelable)e.preventDefault()},{passive:false});
    var ty=null;
    addEventListener('touchstart',function(e){ty=e.touches[0].clientY},{passive:true});
    addEventListener('touchmove',function(e){if(ty===null)return;var dy=ty-e.touches[0].clientY;if(gliding&&e.cancelable){e.preventDefault();return}if(dy>24){if(onDown(e))ty=null}},{passive:false});
    addEventListener('keydown',function(e){
      if(e.target.closest&&e.target.closest('input,textarea,select,button,[contenteditable]'))return;
      if(['ArrowDown','PageDown',' ','Spacebar'].indexOf(e.key)>-1&&!e.shiftKey)onDown(e);
    });
    document.querySelectorAll('a[href="#story"],a[href="#work"]').forEach(function(a){
      a.addEventListener('click',function(e){if(!motionOn())return;var t=document.querySelector(a.getAttribute('href'));e.preventDefault();if(t===story)play();glideTo(topOf(t));history.replaceState(null,'',a.getAttribute('href'))});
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
})();
