// Small vanilla-JS helpers for the site: mobile menu, nav state, publication filter.
(function () {
  var nav = document.getElementById('nav');
  var toggle = nav.querySelector('.nav-toggle');
  var links = nav.querySelectorAll('.nav-links a');
  var toTop = document.getElementById('to-top');

  // Mobile menu
  function setOpen(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });
  links.forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });

  // Solid nav + back-to-top after scrolling past the top of the hero
  function onScroll() {
    var y = window.scrollY;
    nav.classList.toggle('scrolled', y > 40);
    toTop.classList.toggle('show', y > 600);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Highlight the nav link of the section in view
  if ('IntersectionObserver' in window) {
    var byId = {};
    links.forEach(function (a) { byId[a.getAttribute('href').slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && byId[en.target.id]) {
          links.forEach(function (a) { a.classList.remove('active'); });
          byId[en.target.id].classList.add('active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(byId).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  // Publication filter
  var pubs = document.querySelectorAll('#pub-list .pub');
  var buttons = document.querySelectorAll('.filter');
  buttons.forEach(function (b) {
    var c = b.querySelector('.count');
    var f0 = b.dataset.filter;
    var n = f0 === 'all' ? pubs.length : document.querySelectorAll('#pub-list .pub.' + f0).length;
    if (c) c.textContent = '(' + n + ')';
    b.addEventListener('click', function () {
      var f = b.dataset.filter;
      buttons.forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      pubs.forEach(function (p) { p.hidden = !(f === 'all' || p.classList.contains(f)); });
    });
  });

  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
})();
