// Short case study: click any screen to see it full size; sections fade in once
(function(){
  var lb=document.getElementById('lb');
  if(lb){
    var img=lb.querySelector('img'),cap=lb.querySelector('.cap');
    document.querySelectorAll('[data-zoom]').forEach(function(b){
      b.addEventListener('click',function(){var i=b.querySelector('img');img.src=i.currentSrc||i.src;img.alt=i.alt;cap.textContent=i.alt;lb.showModal()});
    });
    lb.querySelector('.x').addEventListener('click',function(){lb.close()});
    lb.addEventListener('click',function(e){if(e.target===lb)lb.close()});
  }
  var els=[].slice.call(document.querySelectorAll('.rv'));
  if(!('IntersectionObserver' in window)||matchMedia('(prefers-reduced-motion: reduce)').matches){els.forEach(function(e){e.classList.add('on')});return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}})},{threshold:.08,rootMargin:'0px 0px -40px 0px'});
  els.forEach(function(e){io.observe(e)});
})();

/* Case reels: on phones and tablets, playing a reel opens it full screen */
(function(){var small=matchMedia('(max-width:820px)');document.querySelectorAll('.reel video').forEach(function(v){v.addEventListener('play',function(){if(!small.matches||document.fullscreenElement||v.webkitDisplayingFullscreen)return;try{if(v.requestFullscreen){v.requestFullscreen().then(function(){if(screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(function(){})}).catch(function(){})}else if(v.webkitEnterFullscreen){v.webkitEnterFullscreen()}}catch(e){}})})})();
