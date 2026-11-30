/* Case study enhancements: click any screenshot to enlarge, and make the
   four-step list on Rewards jump to the matching task. No dependencies. */
(function () {
  'use strict';

  // 1. Lightbox for case study images
  var imgs = document.querySelectorAll('.k-device img, .fig img, .k-cover-pic img');
  if (imgs.length && typeof HTMLDialogElement !== 'undefined') {
    var dlg = document.createElement('dialog');
    dlg.className = 'cx-dialog';
    dlg.setAttribute('aria-label', 'Enlarged image');
    dlg.innerHTML =
      '<button type="button" class="cx-close">Close</button>' +
      '<figure><img alt=""><figcaption></figcaption></figure>';
    document.body.appendChild(dlg);

    var big = dlg.querySelector('img');
    var cap = dlg.querySelector('figcaption');
    var closeBtn = dlg.querySelector('.cx-close');
    var lastFocus = null;

    function openImage(img) {
      lastFocus = img;
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      cap.textContent = img.alt;
      dlg.showModal();
      closeBtn.focus();
    }

    closeBtn.addEventListener('click', function () { dlg.close(); });
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener('close', function () {
      if (lastFocus) lastFocus.focus({ preventScroll: true });
    });

    imgs.forEach(function (img) {
      img.classList.add('cx-zoom');
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', 'Enlarge image: ' + img.alt);
      img.addEventListener('click', function () { openImage(img); });
      img.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openImage(img); }
      });
      var host = img.closest('.k-device, .fig');
      if (host && !host.querySelector('.cx-hint')) {
        var hint = document.createElement('span');
        hint.className = 'cx-hint';
        hint.setAttribute('aria-hidden', 'true');
        hint.textContent = 'Click to enlarge';
        host.appendChild(hint);
      }
    });
  }

  // 2. Step list jumps to its task
  var steps = document.querySelectorAll('.viz-steps .st li');
  steps.forEach(function (li, i) {
    var n = i + 1;
    var label = null;
    document.querySelectorAll('.k-note > span').forEach(function (s) {
      if (!label && s.textContent.trim() === 'Task ' + n) label = s;
    });
    if (!label) return;
    var block = label.closest('.k-anno');
    if (!block) return;
    if (!block.id) block.id = 'task-' + n;

    var a = document.createElement('a');
    a.className = 'st-go';
    a.href = '#' + block.id;
    a.setAttribute('aria-label', 'Go to Task ' + n + ': ' + li.textContent.replace(/\s+/g, ' ').trim());
    while (li.firstChild) a.appendChild(li.firstChild);
    li.appendChild(a);
  });
})();
