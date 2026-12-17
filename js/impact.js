/* Impact shake: one key result per page lands with weight, then the card it sits in shakes
   once, like a stamp hitting paper. Opt in with data-impact on the card (one per page).
   Plays once, only when motion is on, never moves the page and never touches scrolling.
   Anything already on screen when the page opens stays still. */
(function(){
  var root=document.documentElement,reduceQ=matchMedia('(prefers-reduced-motion: reduce)');
  function motionOn(){
    if(reduceQ.matches)return false;
    if(document.getElementById('motion'))return root.classList.contains('anim');
    if(root.classList.contains('no-motion'))return false;
    try{var s=localStorage.getItem('sm-motion');if(s)return s==='on'}catch(e){}
    return true;
  }
  if(!('IntersectionObserver' in window))return;
  document.querySelectorAll('[data-impact]').forEach(function(card){
    var num=card.querySelector('b');if(!num||!motionOn())return;
    if(card.getBoundingClientRect().top<innerHeight)return;
    /* A number that counts up lands when the count ends; a plain one drops in from above */
    var cnt=num.querySelector('.cnt');
    if(!cnt)card.classList.add('imp-arm');
    var io=new IntersectionObserver(function(es){
      if(!es[0].isIntersecting)return;io.disconnect();
      var t0=Date.now(),moved=false;
      setTimeout(function land(){
        if(!motionOn()){card.classList.remove('imp-arm');return}
        /* Wait for the count to start and finish (give up waiting after 4 seconds) */
        if(cnt){var at=cnt.textContent.trim()===String(cnt.dataset.to);if(!at)moved=true;
          if((!moved||!at)&&Date.now()-t0<4000){setTimeout(land,60);return}}
        card.classList.remove('imp-arm');
        card.classList.add(cnt?'imp-pop':'imp-drop');
        setTimeout(function(){card.classList.remove('imp-pop','imp-drop')},1100);
      },cnt?120:260);
    },{threshold:.6});
    io.observe(card);
  });
})();
