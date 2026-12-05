/* Bridge hero. Lays the photo out by hand (so the lit arch and the leader lines sit exactly on the real bridge),
   then turns scroll position into progress p (0 to 1). With motion off or reduced motion, p stays at 1: the finished picture. */
(function () {
  var sec = document.getElementById('intro'); if (!sec) return;
  var root = document.documentElement, stage = sec.querySelector('.bh-stage'), img = sec.querySelector('.bh-img');
  var svg = sec.querySelector('.bh-svg'), arc0 = svg.querySelector('.bh-arc0'), arc1 = svg.querySelector('.bh-arc1');
  var la = svg.querySelector('.bh-lead-a'), lb = svg.querySelector('.bh-lead-b'), fa = svg.querySelector('.bh-foot-a'), fb = svg.querySelector('.bh-foot-b'), wk = svg.querySelector('.bh-walk');
  var head = sec.querySelector('.bh-head'), done = sec.querySelector('.bh-done'), next = sec.querySelector('.bh-next');
  var IW = 1536, IH = 2048, HZ = 1085, CX = 896;
  /* centre line of the arch, measured from the photo's pixels, in photo pixels, left foot to right foot */
  var ARCH = [[538,1220],[560,1206],[600,1185],[640,1168],[680,1155],[720,1145],[760,1139],[800,1136],[840,1137],[880,1140],[920,1146],[960,1154],[1000,1165],[1040,1178],[1080,1193],[1120,1211],[1160,1231],[1200,1250],[1240,1270],[1262,1280]];
  var raf = 0;
  sec.classList.add('bh-js');
  function cl(v, a, b) { return Math.max(0, Math.min(1, (v - a) / (b - a))); }
  function ease(t) { return t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }
  function rel(el) { var r = el.getBoundingClientRect(), s = stage.getBoundingClientRect(); return { l: r.left - s.left, r: r.right - s.left, t: r.top - s.top, b: r.bottom - s.top, h: r.height }; }

  function upd() {
    raf = 0;
    var moving = root.classList.contains('anim');
    var p = 1;
    if (moving) { var r = sec.getBoundingClientRect(), span = r.height - stage.offsetHeight; p = span > 0 ? cl(-r.top, 0, span) : 1; }
    var W = stage.clientWidth, H = stage.clientHeight, phone = W <= 820;
    sec.style.setProperty('--p', p.toFixed(4));
    sec.style.setProperty('--nk', (1 - (phone ? .3 : .42) * ease(cl(p, .08, .26))).toFixed(4));

    var s = Math.max(W / IW, H / IH) * (phone ? 1.3 : 1), w = IW * s, h = IH * s;
    var x0 = Math.min(0, Math.max(W - w, W / 2 - CX * s));
    /* where the horizon should end up: below the words, above the bottom button */
    var hd = rel(head), d = rel(done), n = rel(next);
    var want = Math.max(H * .55, hd.b + Math.max(d.h, n.h) + (phone ? 36 : 48));
    want = Math.min(want, H - 110);
    var yEnd = Math.min(0, Math.max(H - h, want - HZ * s));
    var y = yEnd * ease(cl(p, 0, .4));
    img.style.width = w + 'px'; img.style.height = h + 'px'; img.style.transform = 'translate(' + x0 + 'px,' + y + 'px)';
    sec.style.setProperty('--hz', (y + HZ * s) + 'px');

    var pts = ARCH.map(function (q) { return [x0 + q[0] * s, y + q[1] * s]; });
    var str = pts.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ');
    arc0.setAttribute('points', str); arc1.setAttribute('points', str);
    var t = cl(p, .38, .66); arc1.style.setProperty('--t', t.toFixed(4));
    /* walker: the point at fraction t along the arch */
    var lens = [0], tot = 0; for (var i = 1; i < pts.length; i++) { tot += Math.hypot(pts[i][0] - pts[i-1][0], pts[i][1] - pts[i-1][1]); lens.push(tot); }
    var goal = tot * t, k = 1; while (k < pts.length - 1 && lens[k] < goal) k++;
    var f = (goal - lens[k-1]) / ((lens[k] - lens[k-1]) || 1), wx = pts[k-1][0] + (pts[k][0] - pts[k-1][0]) * f, wy = pts[k-1][1] + (pts[k][1] - pts[k-1][1]) * f;
    wk.setAttribute('cx', wx); wk.setAttribute('cy', wy); wk.style.opacity = t > 0 && t < 1 ? 1 : 0;

    var A = pts[0], B = pts[pts.length - 1];
    fa.setAttribute('cx', A[0]); fa.setAttribute('cy', A[1]); fb.setAttribute('cx', B[0]); fb.setAttribute('cy', B[1]);
    /* leader lines: from under each list to its end of the bridge */
    d = rel(done); n = rel(next);
    la.setAttribute('d', 'M' + d.l + ',' + (d.b + 10) + 'H' + Math.max(A[0], d.l + 24) + 'V' + A[1]);
    lb.setAttribute('d', 'M' + n.r + ',' + (n.b + 10) + 'H' + Math.min(B[0], n.r - 24) + 'V' + B[1]);
    var a1 = cl(p, .3, .38), b1 = cl(p, .66, .72);
    la.style.strokeDashoffset = 1 - a1; lb.style.strokeDashoffset = 1 - b1;
    fa.style.opacity = a1 >= 1 ? 1 : 0; fb.style.opacity = b1 >= 1 ? 1 : 0;
  }
  function q() { if (!raf) raf = requestAnimationFrame(upd); }
  addEventListener('scroll', q, { passive: true }); addEventListener('resize', q);
  new MutationObserver(q).observe(root, { attributes: true, attributeFilter: ['class'] });
  var im = img.querySelector('img'); if (!im.complete) im.addEventListener('load', q);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(q);
  upd();
})();

/* Gold thread: after the hero, a line down the left edge fills as you read; each section lights a dot */
(function () {
  var th = document.getElementById('thread'), hero = document.getElementById('intro'); if (!th || !hero) return;
  var secs = [].slice.call(document.querySelectorAll('main > section:not(.bh)')), dots = [], raf = 0;
  secs.forEach(function () { var d = document.createElement('i'); th.appendChild(d); dots.push(d); });
  function upd() {
    raf = 0;
    var start = hero.offsetTop + hero.offsetHeight - innerHeight * .5, end = document.documentElement.scrollHeight - innerHeight;
    var y = scrollY, h = th.clientHeight, span = Math.max(1, end - start);
    th.classList.toggle('on', y > start - innerHeight * .3);
    th.style.setProperty('--tp', Math.max(0, Math.min(1, (y - start) / span)).toFixed(4));
    secs.forEach(function (s, k) {
      var f = Math.max(0, Math.min(1, (s.offsetTop - innerHeight * .5 - start) / span));
      dots[k].style.top = (f * (h - 10)) + 'px';
      dots[k].classList.toggle('on', y >= s.offsetTop - innerHeight * .5);
    });
  }
  function q() { if (!raf) raf = requestAnimationFrame(upd); }
  addEventListener('scroll', q, { passive: true }); addEventListener('resize', q); addEventListener('load', q); upd();
})();
