/* =====================================================================
   Sky Web Design — shared site JS
   Theme toggle, nav toggle, scroll handler, reveal animations, FAQ,
   cookie consent banner.
   ===================================================================== */

/* ---- Theme ------------------------------------------------------- */
(function () {
  try {
    var t = localStorage.getItem('sky-theme') || 'light';
    document.documentElement.setAttribute('data-theme', t);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();

function toggleTheme() {
  var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', cur);
  try { localStorage.setItem('sky-theme', cur); } catch (e) {}
}

/* ---- Nav burger -------------------------------------------------- */
function toggleNav() {
  document.body.classList.toggle('nav-open');
}

document.addEventListener('click', function (e) {
  if (!document.body.classList.contains('nav-open')) return;
  if (e.target.closest('.nav-burger') || e.target.closest('.nav-links')) return;
  document.body.classList.remove('nav-open');
});

/* ---- Scroll-aware sticky nav ------------------------------------- */
(function () {
  var lastY = window.scrollY;
  var ticking = false;
  function update() {
    var y = window.scrollY;
    var body = document.body;
    if (y <= 40) {
      body.classList.remove('scrolled', 'hidden');
    } else if (y > lastY + 8) {
      body.classList.add('scrolled', 'hidden');
    } else if (y < lastY - 8) {
      body.classList.add('scrolled');
      body.classList.remove('hidden');
    }
    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
    if (document.body.classList.contains('nav-open')) document.body.classList.remove('nav-open');
  }, { passive: true });
})();

/* ---- Reveal on scroll -------------------------------------------- */
(function () {
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
  document.querySelectorAll('.section').forEach(function (el) {
    el.classList.add('reveal');
    io.observe(el);
  });
})();

/* ---- FAQ (only attaches if #faqList exists) --------------------- */
(function () {
  var list = document.getElementById('faqList');
  if (!list) return;
  list.querySelectorAll('.faq-item').forEach(function (item) {
    var head = item.querySelector('.faq-head');
    if (!head) return;
    head.addEventListener('click', function () {
      var wasOpen = item.classList.contains('open');
      if (wasOpen) return;
      list.querySelectorAll('.faq-item').forEach(function (i) { i.classList.remove('open'); });
      item.classList.add('open');
    });
  });
})();

/* ---- Native FAQ details: keep one answer open ------------------ */
(function () {
  document.querySelectorAll('.faq, .faq-lite').forEach(function (list) {
    var items = Array.prototype.slice.call(list.querySelectorAll('details'));
    if (!items.length) return;
    if (!items.some(function (item) { return item.open; })) items[0].open = true;
    items.forEach(function (item) {
      item.addEventListener('toggle', function () {
        if (item.open) {
          items.forEach(function (other) { if (other !== item) other.open = false; });
          return;
        }
        if (!items.some(function (other) { return other.open; })) item.open = true;
      });
    });
  });
})();

/* ---- Cookie consent banner -------------------------------------- */
(function () {
  var key = 'sky-cookie-consent';
  function init() {
    var banner = document.getElementById('cookieBanner');
    if (!banner) return;
    try {
      if (localStorage.getItem(key)) return; // already answered
    } catch (e) { return; }
    banner.classList.add('show');
    var accept = banner.querySelector('[data-cookie="accept"]');
    var reject = banner.querySelector('[data-cookie="reject"]');
    if (accept) accept.addEventListener('click', function () {
      try { localStorage.setItem(key, 'accepted'); } catch (e) {}
      banner.classList.remove('show');
    });
    if (reject) reject.addEventListener('click', function () {
      try { localStorage.setItem(key, 'rejected'); } catch (e) {}
      banner.classList.remove('show');
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
