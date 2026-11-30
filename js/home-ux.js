/* Homepage: phone menu, header that follows you, focus box, covers you control,
   camera roll lightbox, copy email, gentle reveals. No dependencies. */
(function () {
  'use strict';
  var root = document.documentElement;
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var hasIO = 'IntersectionObserver' in window;
  var MAIL = 'manche.siddhi@gmail.com';
  var LINKS = [['#work', 'Work'], ['#journey', 'Journey'], ['#roll', 'Camera roll'], ['#contact', 'Contact']];
  root.classList.add('js');

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // ---------- Full-screen menu (phones) ----------
  var menuBtns = [], lastBtn = null;
  var menu = el('div', 'mmenu');
  menu.id = 'mmenu'; menu.hidden = true;
  menu.setAttribute('role', 'dialog'); menu.setAttribute('aria-modal', 'true'); menu.setAttribute('aria-label', 'Menu');
  var mTop = el('div', 'mm-top');
  var mName = el('a', 'mm-name', 'SIDDHI MANCHE'); mName.href = '#top';
  var mClose = el('button', 'menu-btn', 'Close'); mClose.type = 'button';
  mTop.appendChild(mName); mTop.appendChild(mClose); menu.appendChild(mTop);
  var mNav = el('nav'); mNav.setAttribute('aria-label', 'Menu');
  LINKS.forEach(function (l) {
    var a = el('a', null, l[1] + ' '); a.href = l[0];
    var s = el('span', null, '→'); s.setAttribute('aria-hidden', 'true'); a.appendChild(s);
    mNav.appendChild(a);
  });
  menu.appendChild(mNav);
  var mTalk = el('a', 'mm-talk', "Let's talk ↗"); mTalk.href = 'mailto:' + MAIL; menu.appendChild(mTalk);
  document.body.appendChild(menu);

  function openMenu(btn) {
    lastBtn = btn;
    menu.hidden = false;
    document.body.classList.add('menu-open');
    menuBtns.forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    mClose.focus();
  }
  function closeMenu(refocus) {
    if (menu.hidden) return;
    menu.hidden = true;
    document.body.classList.remove('menu-open');
    menuBtns.forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    if (refocus && lastBtn) lastBtn.focus({ preventScroll: true });
  }
  mClose.addEventListener('click', function () { closeMenu(true); });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(false); });
  menu.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeMenu(true); return; }
    if (e.key !== 'Tab') return;
    var f = menu.querySelectorAll('a, button'), first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  function menuButton() {
    var b = el('button', 'menu-btn', 'Menu'); b.type = 'button';
    b.setAttribute('aria-controls', 'mmenu'); b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', function () { openMenu(b); });
    menuBtns.push(b);
    return b;
  }
  var heroHeader = document.querySelector('#top > header');
  if (heroHeader) heroHeader.appendChild(menuButton());

  // ---------- Header that appears after the hero and shows your section ----------
  var bar = el('div', 'minibar');
  var barIn = el('div', 'in');
  var barName = el('a', 'nm', 'SIDDHI MANCHE'); barName.href = '#top';
  var barNav = el('nav'); barNav.setAttribute('aria-label', 'Sections');
  var barLinks = {};
  LINKS.forEach(function (l) { var a = el('a', null, l[1].toUpperCase()); a.href = l[0]; barNav.appendChild(a); barLinks[l[0].slice(1)] = a; });
  var barTalk = el('a', 'talk', "LET'S TALK ↗"); barTalk.href = 'mailto:' + MAIL;
  barIn.appendChild(barName); barIn.appendChild(barNav); barIn.appendChild(barTalk); barIn.appendChild(menuButton());
  bar.appendChild(barIn);
  document.body.appendChild(bar);
  function setBar(show) {
    bar.classList.toggle('show', show);
    bar.inert = !show;
    bar.setAttribute('aria-hidden', String(!show));
  }
  setBar(false);
  var hero = document.getElementById('top');
  if (hasIO && hero) {
    new IntersectionObserver(function (es) { setBar(!es[0].isIntersecting); }, { rootMargin: '-80px 0px 0px 0px' }).observe(hero);
    var spy = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        Object.keys(barLinks).forEach(function (k) {
          var on = k === en.target.id;
          barLinks[k].classList.toggle('on', on);
          if (on) barLinks[k].setAttribute('aria-current', 'true'); else barLinks[k].removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['work', 'journey', 'roll', 'contact', 'workflow'].forEach(function (id) { var s = document.getElementById(id); if (s) spy.observe(s); });
  }

  // ---------- Focus box follows the cursor and locks onto the headline ----------
  var af = document.querySelector('.af'), afState = document.getElementById('afState');
  var h1 = hero ? hero.querySelector('h1') : null;
  if (af && h1 && finePointer && !reduced) {
    var frame = af.parentElement, original = af.getAttribute('style'), pending = null;
    function move(x, y) {
      var fr = frame.getBoundingClientRect(), hb = h1.getBoundingClientRect();
      var over = x >= hb.left && x <= hb.right && y >= hb.top && y <= hb.bottom;
      if (over) {
        af.style.left = (hb.left - fr.left - 10) + 'px'; af.style.top = (hb.top - fr.top - 10) + 'px';
        af.style.width = (hb.width + 20) + 'px'; af.style.height = (hb.height + 20) + 'px';
        af.style.marginLeft = '0px'; af.style.marginTop = '0px';
      } else {
        af.style.left = (x - fr.left) + 'px'; af.style.top = (y - fr.top) + 'px';
        af.style.width = '64px'; af.style.height = '44px';
        af.style.marginLeft = '-32px'; af.style.marginTop = '-22px';
      }
      af.classList.toggle('lock', over);
      if (afState) afState.textContent = over ? 'AF · LOCKED' : 'AF · ●';
    }
    hero.addEventListener('pointermove', function (e) {
      if (pending) return;
      var x = e.clientX, y = e.clientY;
      pending = requestAnimationFrame(function () { pending = null; move(x, y); });
    });
    hero.addEventListener('pointerleave', function () {
      af.setAttribute('style', original); af.classList.remove('lock');
      if (afState) afState.textContent = 'AF · ●';
    });
  }

  // ---------- Lightbox (feature close-ups and camera roll) ----------
  var lb = null, lbList = [], lbIndex = 0, lbReturn = null;
  function buildLightbox() {
    if (lb || typeof HTMLDialogElement === 'undefined') return;
    lb = el('dialog', 'lb'); lb.setAttribute('aria-label', 'Enlarged image');
    var fig = el('figure'), img = el('img'), cap = el('figcaption');
    var vid = el('video'); vid.controls = true; vid.loop = true; vid.muted = true; vid.playsInline = true; vid.hidden = true;
    fig.appendChild(img); fig.appendChild(vid); fig.appendChild(cap); lb.appendChild(fig);
    lb._vid = vid;
    var close = el('button', 'lb-btn lb-close', 'Close'); close.type = 'button';
    var prev = el('button', 'lb-btn lb-prev', '←'); prev.type = 'button'; prev.setAttribute('aria-label', 'Previous photo');
    var next = el('button', 'lb-btn lb-next', '→'); next.type = 'button'; next.setAttribute('aria-label', 'Next photo');
    lb.appendChild(close); lb.appendChild(prev); lb.appendChild(next);
    document.body.appendChild(lb);
    lb._img = img; lb._cap = cap; lb._prev = prev; lb._next = next;
    close.addEventListener('click', function () { lb.close(); });
    prev.addEventListener('click', function () { show(lbIndex - 1); });
    next.addEventListener('click', function () { show(lbIndex + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target === fig) lb.close(); });
    lb.addEventListener('keydown', function (e) {
      if (lbList.length < 2) return;
      if (e.key === 'ArrowLeft') show(lbIndex - 1);
      if (e.key === 'ArrowRight') show(lbIndex + 1);
    });
    lb.addEventListener('close', function () { lb._vid.pause(); if (lbReturn) lbReturn.focus({ preventScroll: true }); });
  }
  function show(i) {
    lbIndex = (i + lbList.length) % lbList.length;
    var item = lbList[lbIndex];
    var isVid = !!item.video;
    lb._img.hidden = isVid; lb._vid.hidden = !isVid;
    if (isVid) {
      lb._vid.poster = item.poster || ''; lb._vid.src = item.video; lb._vid.setAttribute('aria-label', item.alt);
      if (!reduced) { var p = lb._vid.play(); if (p && p.catch) p.catch(function () {}); }
    } else {
      lb._vid.pause(); lb._img.src = item.src; lb._img.alt = item.alt;
    }
    lb._cap.textContent = item.caption;
  }
  function openLightbox(list, i, from) {
    buildLightbox();
    if (!lb) return;
    lbList = list; lbReturn = from;
    lb._prev.hidden = lb._next.hidden = list.length < 2;
    show(i);
    lb.showModal();
    lb.querySelector('.lb-close').focus();
  }

  // ---------- Work covers: real prototype loops ----------
  // Desktop: play while hovered or focused. Touch: play while on screen. Reduced motion: poster only.
  document.querySelectorAll('#work article').forEach(function (art) {
    var reel = art.querySelector('.reel'), link = art.querySelector('.photo');
    if (!reel) return;
    var video = reel.querySelector('video.loop');
    var title = art.querySelector('h3') ? art.querySelector('h3').textContent : 'Feature walkthrough';
    if (video && !reduced) {
      var play = function () { var p = video.play(); if (p && p.catch) p.catch(function () {}); };
      var stop = function () { video.pause(); };
      if (finePointer && link) {
        link.addEventListener('mouseenter', play); link.addEventListener('mouseleave', stop);
        link.addEventListener('focus', play); link.addEventListener('blur', stop);
      } else if (hasIO) {
        new IntersectionObserver(function (es) { es[0].isIntersecting ? play() : stop(); }, { threshold: 0.5 }).observe(reel);
      }
    }
    var b = el('button', 'reel-expand', 'Expand ⤢'); b.type = 'button';
    b.setAttribute('aria-label', 'Watch the walkthrough full screen: ' + title);
    b.addEventListener('click', function () {
      if (video) {
        video.pause();
        openLightbox([{ video: video.currentSrc || video.src, poster: video.poster, alt: title, caption: title + ' · real screens from my Figma prototype' }], 0, b);
      }
    });
    art.appendChild(b);
  });

  // ---------- Camera roll: open any photo ----------
  var rollFigs = Array.prototype.slice.call(document.querySelectorAll('#roll .roll figure'));
  var rollList = rollFigs.map(function (f) {
    var img = f.querySelector('img'), fc = f.querySelector('figcaption');
    return { src: img.currentSrc || img.src, alt: img.alt, caption: (fc ? fc.textContent + ' · ' : '') + img.alt };
  });
  rollFigs.forEach(function (f, i) {
    var b = el('button', 'roll-open'); b.type = 'button';
    b.setAttribute('aria-label', 'Open photo: ' + f.querySelector('img').alt);
    b.addEventListener('click', function () {
      rollList[i].src = f.querySelector('img').currentSrc || rollList[i].src;
      openLightbox(rollList, i, b);
    });
    f.appendChild(b);
  });
  var roll = document.querySelector('#roll .roll');
  if (roll) {
    var hint = el('p', 'roll-hint', 'SWIPE FOR MORE →'); hint.setAttribute('aria-hidden', 'true');
    roll.parentNode.insertBefore(hint, roll);
  }

  // ---------- Copy email ----------
  var mailBtn = document.querySelector('#contact a[href^="mailto"]');
  if (mailBtn) {
    var copy = el('button', 'copy-mail', 'Copy email'); copy.type = 'button';
    copy.addEventListener('click', function () {
      function done(t) { copy.textContent = t; setTimeout(function () { copy.textContent = 'Copy email'; }, 1800); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(MAIL).then(function () { done('Copied'); }, function () { done(MAIL); });
      } else { done(MAIL); }
    });
    mailBtn.insertAdjacentElement('afterend', copy);
  }

  // ---------- Gentle reveals ----------
  if (hasIO && !reduced) {
    // The camera roll swipes sideways on phones, so its photos stay visible there
    var rollSel = matchMedia('(max-width: 860px)').matches ? '' : ', #roll .roll figure';
    var targets = document.querySelectorAll('main section:not(#top) h2, #work article, #work ol > li, #journey ol > li, #workflow ol > li, main section:not(#top):not(#roll) figure' + rollSel);
    var rv = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); rv.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    targets.forEach(function (t) {
      var sibs = t.parentElement ? Array.prototype.indexOf.call(t.parentElement.children, t) : 0;
      t.style.transitionDelay = Math.min(sibs, 5) * 60 + 'ms';
      t.classList.add('rv');
      rv.observe(t);
    });
  }
})();
