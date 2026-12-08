// jacksisk.com — small progressive enhancements. The site works fine without this file.
(function () {
  document.documentElement.classList.remove('no-js');

  // Mobile menu
  var btn = document.querySelector('.menu-btn');
  var links = document.querySelector('.nav-links');
  if (btn && links) {
    btn.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else {
    els.forEach(function (el) { el.classList.add('in'); });
  }

  // Photo fallback: show initials until a real photo is added
  document.querySelectorAll('.photo img, .client-shot img').forEach(function (img) {
    function fail() { img.parentElement.classList.add('no-img'); img.remove(); }
    if (img.complete && img.naturalWidth === 0) fail();
    else img.addEventListener('error', fail);
  });

  // Coffee counter (About page)
  var coffee = document.querySelector('.interest.coffee');
  if (coffee) {
    var out = coffee.querySelector('.coffee-count');
    var n = 0;
    var lines = ['+1 cup. Good start.', 'Two cups. Now we’re talking.', 'Three. Totally normal.',
      'Four? Let’s grab a table.', 'Okay, this is a meeting now.'];
    function brew() {
      n++;
      out.textContent = n <= lines.length ? lines[n - 1] : 'Cup #' + n + '. You’re a menace ☕';
    }
    coffee.addEventListener('click', brew);
    coffee.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); brew(); }
    });
  }

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
