/* Homepage extras: radio, testimonial stamps, number pictures, pinboard prints.
   Uses window.SM (sfx + motion state) from the main page script when present. */
(function(){
  var SM=window.SM||{sfx:function(){},motion:function(){return true}};
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- Radio: original loops, generated live, nothing copyrighted ---------------- */
  var R={ac:null,out:null,timer:null,station:null,step:0,next:0};
  var STATIONS={
    lofi:{name:'Lo-fi studio',bpm:76,swing:.12,
      chords:[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]], // Fmaj7 Em7 Dm7 Cmaj7
      lead:'triangle',cut:1400},
    drive:{name:'Night drive',bpm:100,swing:0,
      chords:[[57,60,64],[53,57,60],[48,52,55],[55,59,62]], // Am F C G
      lead:'sawtooth',cut:1700}
  };
  function hz(m){return 440*Math.pow(2,(m-69)/12)}
  function env(g,t,a,peak,d){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d)}
  function osc(type,f,t,d,vol,cut){var a=R.ac,o=a.createOscillator(),g=a.createGain(),fl=a.createBiquadFilter();o.type=type;o.frequency.value=f;fl.type='lowpass';fl.frequency.value=cut||2000;
    env(g,t,.02,vol,d);o.connect(fl);fl.connect(g);g.connect(R.out);o.start(t);o.stop(t+d+.05)}
  var nb=null;function noise(t,d,vol,type,f){var a=R.ac;if(!nb){nb=a.createBuffer(1,a.sampleRate,a.sampleRate);var c=nb.getChannelData(0);for(var i=0;i<c.length;i++)c[i]=Math.random()*2-1}
    var s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain();s.buffer=nb;fl.type=type;fl.frequency.value=f;env(g,t,.003,vol,d);s.connect(fl);fl.connect(g);g.connect(R.out);s.start(t,Math.random()*.5);s.stop(t+d+.05)}
  function kick(t,vol){var a=R.ac,o=a.createOscillator(),g=a.createGain();o.frequency.setValueAtTime(120,t);o.frequency.exponentialRampToValueAtTime(45,t+.18);env(g,t,.004,vol,.3);o.connect(g);g.connect(R.out);o.start(t);o.stop(t+.35)}
  function schedule(){
    var s=STATIONS[R.station];if(!s)return;var a=R.ac,sixteenth=60/s.bpm/4;
    while(R.next<a.currentTime+.2){
      var st=R.step%64,bar=Math.floor(st/16),pos=st%16,t=R.next+(pos%2?s.swing*sixteenth:0),ch=s.chords[bar];
      if(R.station==='lofi'){
        if(pos===0){ch.forEach(function(n){osc(s.lead,hz(n),t,sixteenth*15,.035,s.cut)});osc('sine',hz(ch[0]-24),t,sixteenth*7,.09,400)}
        if(pos===8){osc('sine',hz(ch[0]-24),t,sixteenth*7,.07,400)}
        if(pos===0||pos===7||pos===10)kick(t,.22);
        if(pos===4||pos===12)noise(t,.18,.07,'bandpass',1800);
        if(pos%2===0)noise(t,.04,.015,'highpass',7000);
        if(pos===6&&bar%2===1)osc('sine',hz(ch[2]+12),t,sixteenth*3,.03,3000);
        if(st%4===0)noise(t,.02,.006,'highpass',3000); // vinyl crackle
      }else{
        var arp=[0,1,2,1];var n=ch[arp[pos%4]]+(pos>7?12:0);
        osc(s.lead,hz(n),t,sixteenth*.9,.028,s.cut);
        if(pos%2===0)osc('sawtooth',hz(ch[0]-24),t,sixteenth*1.6,.05,500);
        if(pos%4===0)kick(t,.24);
        if(pos===4||pos===12)noise(t,.22,.06,'bandpass',1400);
        if(pos%2===1)noise(t,.03,.012,'highpass',8000);
        if(pos===0)ch.forEach(function(m){osc('triangle',hz(m),t,sixteenth*15,.012,900)});
      }
      R.next+=sixteenth;R.step++;
    }
  }
  var rBtn=document.getElementById('radio'),panel=document.getElementById('radioPanel'),np=document.getElementById('np'),npName=document.getElementById('npName');
  function setPressed(){panel.querySelectorAll('[data-station]').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.station===(R.station||'off'))})}
  function play(id){
    var A=window.AudioContext||window.webkitAudioContext;if(!A)return;
    if(!R.ac){R.ac=new A();R.out=R.ac.createGain();R.out.gain.value=.55;var comp=R.ac.createDynamicsCompressor();R.out.connect(comp);comp.connect(R.ac.destination)}
    if(R.ac.state==='suspended')R.ac.resume();
    R.station=id;R.step=0;R.next=R.ac.currentTime+.05;clearInterval(R.timer);R.timer=setInterval(schedule,25);
    npName.textContent=STATIONS[id].name;np.hidden=false;rBtn.classList.add('playing');np.classList.add('playing');setPressed();
  }
  function stop(){R.station=null;clearInterval(R.timer);if(R.ac)R.ac.suspend();np.hidden=true;rBtn.classList.remove('playing');np.classList.remove('playing');setPressed()}
  if(rBtn){
    rBtn.addEventListener('click',function(e){e.stopPropagation();var open=panel.hidden;panel.hidden=!open;rBtn.setAttribute('aria-expanded',open)});
    document.addEventListener('click',function(e){if(!panel.hidden&&!panel.contains(e.target)&&e.target!==rBtn){panel.hidden=true;rBtn.setAttribute('aria-expanded','false')}});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!panel.hidden){panel.hidden=true;rBtn.setAttribute('aria-expanded','false');rBtn.focus()}});
    panel.querySelectorAll('[data-station]').forEach(function(b){b.addEventListener('click',function(){b.dataset.station==='off'?stop():play(b.dataset.station)})});
    document.getElementById('npStop').addEventListener('click',stop);
    document.addEventListener('visibilitychange',function(){if(!R.ac||!R.station)return;document.hidden?R.ac.suspend():R.ac.resume()});
    setPressed();
  }

  /* ---------------- Stamps, number pictures and pinboard: play once when seen ---------------- */
  function once(sel,fn,thr){var els=[].slice.call(document.querySelectorAll(sel));if(!els.length)return;
    if(!('IntersectionObserver' in window)||reduce||!SM.motion()){els.forEach(function(e){fn(e,true)});return}
    var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){io.unobserve(en.target);fn(en.target,false)}})},{threshold:thr||.45});els.forEach(function(e){io.observe(e)})}

  once('.letter',function(el,instant){if(instant){el.classList.add('stamped');return}setTimeout(function(){el.classList.add('stamped');SM.sfx('stamp')},250)},.6);

  once('.viz',function(el,instant){
    var kind=el.dataset.viz,delay=instant?0:1;
    if(kind==='dots'||kind==='sq'){var is=el.querySelectorAll('i'),n=+el.dataset.n;is.forEach(function(i,k){if(k<n)setTimeout(function(){i.classList.add('on')},delay*k*45)})}
    if(kind==='gauge'){var f=el.querySelector('.fill');setTimeout(function(){f.style.width=el.dataset.to+'%'},delay*200)}
    if(kind==='bars'){el.querySelectorAll('i').forEach(function(i,k){setTimeout(function(){i.style.height=i.dataset.h+'%'},delay*k*120)})}
  },.5);

  once('.pins',function(el,instant){var ps=el.querySelectorAll('.print');ps.forEach(function(p,k){
    if(instant){p.classList.add('pinned');return}
    setTimeout(function(){p.classList.add('pinned');setTimeout(function(){SM.sfx('pin')},420)},k*260)})},.25);
})();

/* Bridge hero: write scroll progress (0 to 1) into --p; CSS does the rest */
(function(){var bh=document.getElementById('intro');if(!bh)return;var raf=0;
function upd(){raf=0;var r=bh.getBoundingClientRect(),span=r.height-(innerHeight-64);var p=span>0?Math.min(1,Math.max(0,-r.top/span)):1;bh.style.setProperty('--p',p.toFixed(4))}
function q(){if(!raf)raf=requestAnimationFrame(upd)}
addEventListener('scroll',q,{passive:true});addEventListener('resize',q);upd();})();
