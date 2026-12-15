(function () {
  var root = document.documentElement; root.classList.add('js');
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // reveal: text blocks and whole stages (their pieces stagger in via --i)
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
  document.querySelectorAll('[data-reveal], .stage').forEach(function (el) {
    el.querySelectorAll('.el').forEach(function (p, i) { p.style.setProperty('--i', i); });
    io.observe(el);
  });

  // nav: highlight the chapter in view
  var links = document.querySelectorAll('.nav a.l');
  var no = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      links.forEach(function (l) { l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) no.observe(s); });

  if (reduce) return;

  // headline words rise in
  var words = document.querySelectorAll('#h1 .w');
  words.forEach(function (w, i) {
    w.style.opacity = 0; w.style.transform = 'translateY(.4em)';
    w.style.transition = 'opacity .9s var(--ease) ' + (60 + i * 70) + 'ms, transform 1.1s var(--ease) ' + (60 + i * 70) + 'ms';
  });
  requestAnimationFrame(function () { requestAnimationFrame(function () { words.forEach(function (w) { w.style.opacity = 1; w.style.transform = 'none'; }); }); });

  // gentle parallax between the layers of a scene (desktop only)
  var wide = matchMedia('(min-width: 901px)');
  var layers = [].slice.call(document.querySelectorAll('.el[data-d]'));
  var ticking = false;
  function frame() {
    ticking = false;
    if (!wide.matches) { layers.forEach(function (el) { el.style.translate = ''; }); return; }
    var vh = innerHeight;
    layers.forEach(function (el) {
      var st = el.parentNode.getBoundingClientRect();
      if (st.bottom < -200 || st.top > vh + 200) return;
      var off = (st.top + st.height / 2) - vh / 2;
      el.style.translate = '0 ' + (off * parseFloat(el.dataset.d)).toFixed(1) + 'px';
    });
  }
  function req() { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);
  frame();
})();
