/* Seasonal layer. Christmas runs Dec 1 to Jan 1 (visitor's local date).
   ?season=xmas previews it any day; ?season=off turns it off. */
(function () {
  'use strict';
  var q = null;
  try { q = new URLSearchParams(location.search).get('season'); } catch (e) {}
  if (q === 'off') return;
  var now = new Date(), m = now.getMonth(), d = now.getDate();
  var inSeason = m === 11 || (m === 0 && d < 2);
  if (!(q === 'xmas' || inSeason)) return;

  var root = document.documentElement;
  root.classList.add('xmas');
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // String of lights at the top of Selected work, and above the footer
  var work = document.getElementById('work');
  if (work) {
    var l1 = document.createElement('div');
    l1.className = 'x-lights'; l1.setAttribute('aria-hidden', 'true');
    work.insertBefore(l1, work.firstChild);
  }

  // Footer note with a snow switch
  var footer = document.querySelector('footer');
  var snowBtn = null;
  if (footer) {
    var l2 = document.createElement('div');
    l2.className = 'x-lights on-dark'; l2.setAttribute('aria-hidden', 'true');
    var note = document.createElement('div');
    note.className = 'x-note';
    note.innerHTML = '<span><b>Happy holidays.</b> The decorations come down on January 2.</span>';
    if (!reduced) {
      snowBtn = document.createElement('button');
      snowBtn.type = 'button';
      snowBtn.textContent = 'Turn off snow';
      note.appendChild(snowBtn);
    }
    footer.insertBefore(note, footer.firstChild);
    footer.insertBefore(l2, footer.firstChild);
  }

  // Light snow in the hero, under the text
  var hero = document.getElementById('top');
  if (!hero || reduced) return;
  var cv = document.createElement('canvas');
  cv.className = 'x-snow'; cv.setAttribute('aria-hidden', 'true');
  var overlay = hero.children[1];
  hero.insertBefore(cv, overlay ? overlay.nextSibling : hero.firstChild);
  var ctx = cv.getContext('2d');
  var W = 0, H = 0, dpr = 1, running = true, visible = true, last = 0;
  var flakes = [];
  for (var i = 0; i < 90; i++) flakes.push({ x: Math.random(), y: Math.random(), r: 0.8 + Math.random() * 2, s: 14 + Math.random() * 30, p: Math.random() * 6 });

  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = hero.clientWidth; H = hero.clientHeight;
    cv.width = W * dpr; cv.height = H * dpr;
  }
  size();
  window.addEventListener('resize', size);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(hero);
  }

  function frame(t) {
    var dt = last ? Math.min((t - last) / 1000, 0.05) : 0; last = t;
    if (running && visible) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      ctx.fillStyle = 'rgba(255,255,255,.8)';
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.s * dt / H;
        if (f.y > 1) { f.y = 0; f.x = Math.random(); }
        ctx.beginPath();
        ctx.arc(f.x * W + Math.sin(f.y * 7 + f.p) * 14, f.y * H, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);

  if (snowBtn) snowBtn.addEventListener('click', function () {
    running = !running;
    cv.hidden = !running;
    snowBtn.textContent = running ? 'Turn off snow' : 'Turn on snow';
  });
})();
