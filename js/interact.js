/* Interaction motion: Work filter (sliding highlight, animated sorting, slide direction)
   and a magnetic Let's talk button. Each only runs with motion on; without JS or with
   Reduce Motion the filter still works and the button stays still. */
(function(){
  var root=document.documentElement,reduceQ=matchMedia('(prefers-reduced-motion: reduce)');
  function motionOn(){
    if(reduceQ.matches)return false;
    if(document.getElementById('motion'))return root.classList.contains('anim');
    if(root.classList.contains('no-motion'))return false;
    try{var s=localStorage.getItem('sm-motion');if(s)return s==='on'}catch(e){}
    return true;
  }
  var ease='cubic-bezier(.2,.8,.2,1)';

  /* ---------- Work filter ---------- */
  var filt=document.querySelector('.wk-filter');
  if(filt){
    var btns=[].slice.call(filt.querySelectorAll('button'));
    /* Sliding highlight behind the chosen filter */
    var ind=document.createElement('span');ind.className='wk-ind';ind.setAttribute('aria-hidden','true');
    filt.insertBefore(ind,filt.firstChild);filt.classList.add('has-ind');
    var place=function(){var b=filt.querySelector('[aria-pressed="true"]')||btns[0];
      ind.style.width=b.offsetWidth+'px';ind.style.height=b.offsetHeight+'px';
      ind.style.transform='translate('+b.offsetLeft+'px,'+b.offsetTop+'px)'};
    place();addEventListener('resize',place,{passive:true});
    if(document.fonts&&document.fonts.ready)document.fonts.ready.then(place);

    var items=function(){return [].slice.call(document.querySelectorAll('.mgrid .mcard')).map(function(c){return c.parentNode.classList.contains('mcell')?c.parentNode:c})};
    var first=null,fromIdx=0;
    /* Capture runs before the filter itself hides cards: remember where everything was */
    filt.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b)return;
      fromIdx=btns.indexOf(filt.querySelector('[aria-pressed="true"]'));
      first=new Map();
      if(motionOn())items().forEach(function(el){if(!el.hidden){var r=el.getBoundingClientRect();first.set(el,r)}});
    },true);
    filt.addEventListener('click',function(e){
      var b=e.target.closest('button');if(!b)return;
      place();
      if(!motionOn()||!first||!Element.prototype.animate){first=null;return}
      var dir=btns.indexOf(b)>=fromIdx?1:-1;
      /* Cards that stay glide to their new place; new ones slide in from the side you moved toward */
      items().forEach(function(el,k){
        if(el.hidden)return;
        var r=el.getBoundingClientRect(),f=first.get(el);
        if(f){var dx=f.left-r.left,dy=f.top-r.top;
          if(Math.abs(dx)>1||Math.abs(dy)>1)el.animate([{transform:'translate('+dx+'px,'+dy+'px)'},{transform:'none'}],{duration:520,easing:ease});
        }else{
          el.animate([{opacity:0,transform:'translateX('+(dir*40)+'px) scale(.97)'},{opacity:1,transform:'none'}],{duration:480,delay:60+Math.min(k,6)*50,easing:ease,fill:'backwards'});
        }
      });
      first=null;
    });
  }

  /* ---------- Magnetic Let's talk: leans toward the pointer, springs back ---------- */
  if(matchMedia('(hover:hover) and (pointer:fine)').matches){
    document.querySelectorAll('.hello .cta .btn.talk').forEach(function(btn){
      var zone=48,max=10;
      var move=function(e){
        if(!motionOn()){btn.style.translate='';return}
        var r=btn.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy;
        var inX=Math.abs(dx)<r.width/2+zone,inY=Math.abs(dy)<r.height/2+zone;
        if(inX&&inY){btn.classList.add('mag');btn.style.translate=(dx/(r.width/2+zone)*max).toFixed(1)+'px '+(dy/(r.height/2+zone)*max*.6).toFixed(1)+'px'}
        else if(btn.classList.contains('mag')){btn.classList.remove('mag');btn.style.translate=''}
      };
      var raf=0,last;
      document.addEventListener('pointermove',function(e){last=e;if(!raf)raf=requestAnimationFrame(function(){raf=0;move(last)})},{passive:true});
    });
  }
})();
