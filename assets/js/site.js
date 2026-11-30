// Site scripts: gallery lightbox + wavy "find me on social" marquee. No dependencies.
// Click an image to open it; arrows or swipe to move; Esc, X or the backdrop to close.
(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll('.gallery a'));
  if (!links.length) return;

  var box = document.createElement('dialog');
  box.className = 'lightbox';
  box.setAttribute('aria-label', 'Image viewer');
  box.innerHTML =
    '<button class="lb-close" aria-label="Close">×</button>' +
    '<button class="lb-prev" aria-label="Previous image">‹</button>' +
    '<figure><img alt=""><figcaption></figcaption></figure>' +
    '<button class="lb-next" aria-label="Next image">›</button>' +
    '<p class="lb-count" aria-live="polite"></p>';
  document.body.appendChild(box);

  var img = box.querySelector('img');
  var cap = box.querySelector('figcaption');
  var count = box.querySelector('.lb-count');
  var i = 0;

  function show(n) {
    i = (n + links.length) % links.length;
    var a = links[i];
    var thumb = a.querySelector('img');
    var fig = a.closest('figure');
    img.src = a.href;
    img.alt = thumb ? thumb.alt : '';
    cap.textContent = fig && fig.querySelector('figcaption') ? fig.querySelector('figcaption').textContent : '';
    count.textContent = (i + 1) + ' / ' + links.length;
  }

  links.forEach(function (a, n) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      show(n);
      if (!box.open) box.showModal();
    });
  });

  box.querySelector('.lb-close').onclick = function () { box.close(); };
  box.querySelector('.lb-prev').onclick = function () { show(i - 1); };
  box.querySelector('.lb-next').onclick = function () { show(i + 1); };
  box.addEventListener('click', function (e) { if (e.target === box || e.target.tagName === 'FIGURE') box.close(); });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
  });
  box.addEventListener('close', function () { img.removeAttribute('src'); if (links[i]) links[i].focus(); });

  var x0 = null;
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 50) show(dx < 0 ? i + 1 : i - 1);
    x0 = null;
  });
})();

// Wavy marquee: text scrolls along a gentle wave, like the original site.
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  Array.prototype.forEach.call(document.querySelectorAll('.wavy-marquee'), function (box, n) {
    var phrase = box.getAttribute('data-text') + '  *  ';
    var svg = document.createElementNS(NS, 'svg');
    var path = document.createElementNS(NS, 'path');
    var text = document.createElementNS(NS, 'text');
    var tp = document.createElementNS(NS, 'textPath');
    var id = 'wave-path-' + n;
    path.setAttribute('id', id);
    path.setAttribute('fill', 'none');
    tp.setAttribute('href', '#' + id);
    text.appendChild(tp);
    svg.appendChild(path);
    svg.appendChild(text);
    box.appendChild(svg);

    var unit = 0, offset = 0;
    function layout() {
      var w = box.clientWidth, h = 70, amp = 15, period = 800;
      svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
      svg.setAttribute('height', h);
      // Smooth wave from well before the left edge to well past the right edge.
      var d = 'M' + (-period) + ',' + (h / 2 - amp);
      for (var x = -period; x < w + period; x += period / 2) {
        var up = ((x + period) / (period / 2)) % 2 === 0;
        d += ' S' + (x + period / 4) + ',' + (h / 2 + (up ? amp : -amp)) + ' ' + (x + period / 2) + ',' + (h / 2 + (up ? amp : -amp));
      }
      path.setAttribute('d', d);
      tp.textContent = phrase;
      unit = tp.getComputedTextLength() || 200;
      var reps = Math.ceil((w + 3 * period) / unit) + 1;
      tp.textContent = new Array(reps + 1).join(phrase);
    }
    layout();
    window.addEventListener('resize', layout);
    if (reduce) { tp.setAttribute('startOffset', 0); return; }
    function tick() {
      offset = (offset + 0.5) % unit;
      tp.setAttribute('startOffset', -offset);
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
})();

// Keep the footer copyright year current.
Array.prototype.forEach.call(document.querySelectorAll('.year'), function (el) {
  el.textContent = new Date().getFullYear();
});
