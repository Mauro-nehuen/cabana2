/* =============================================
   CABAÑAS DEL HORIZONTE — script.js
   Vanilla JS, sin dependencias
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {

  /* ============================================
     MOBILE MENU
  ============================================= */
  var toggle = document.querySelector('.menu-toggle');
  var mobileNav = document.querySelector('.mobile-nav');

  if (toggle && mobileNav) {
    toggle.addEventListener('click', function () {
      var open = mobileNav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        mobileNav.classList.remove('open');
        toggle.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ============================================
     ACTIVE NAV LINK
  ============================================= */
  var path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a, .mobile-nav a').forEach(function (a) {
    var href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });

  /* ============================================
     HERO CAROUSEL
  ============================================= */
  (function initHero() {
    var slides  = document.querySelectorAll('.hero-slide');
    var dots    = document.querySelectorAll('.hero-dot');
    var prev    = document.querySelector('.hero-arrow-prev');
    var next    = document.querySelector('.hero-arrow-next');
    if (!slides.length) return;

    var current = 0;
    var timer;

    function activate(i) {
      slides[current].classList.remove('active');
      if (dots[current]) dots[current].classList.remove('active');
      current = (i + slides.length) % slides.length;
      slides[current].classList.add('active');
      if (dots[current]) dots[current].classList.add('active');
    }

    function autoStart() { timer = setInterval(function () { activate(current + 1); }, 5500); }
    function autoReset()  { clearInterval(timer); autoStart(); }

    if (prev) prev.addEventListener('click', function () { activate(current - 1); autoReset(); });
    if (next) next.addEventListener('click', function () { activate(current + 1); autoReset(); });
    dots.forEach(function (d, i) { d.addEventListener('click', function () { activate(i); autoReset(); }); });

    /* touch swipe */
    var startX = 0;
    var hero = document.querySelector('.hero-slider');
    if (hero) {
      hero.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
      hero.addEventListener('touchend', function (e) {
        var diff = startX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) { activate(current + (diff > 0 ? 1 : -1)); autoReset(); }
      });
    }

    activate(0);
    autoStart();
  }());

  /* ============================================
     TESTIMONIOS SLIDER
  ============================================= */
  (function initTestimonios() {
    var wrap = document.querySelector('.test-slider-wrap');
    if (!wrap) return;
    var track   = wrap.querySelector('.test-track');
    var cards   = wrap.querySelectorAll('.test-card');
    var navWrap = document.querySelector('.slider-nav');
    var btnPrev = document.querySelector('.test-prev');
    var btnNext = document.querySelector('.test-next');
    if (!cards.length || !track) return;

    var current = 0;
    var timer;
    var dots = [];

    function perView() {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 768)  return 2;
      return 1;
    }

    function pages() { return Math.ceil(cards.length / perView()); }

    /* el track se ensancha a pages()*100% del wrapper, y cada card ocupa
       una fracción exacta de ese ancho para que una "página" equivalga
       siempre al ancho visible del wrapper */
    function recalcLayout() {
      var pv = perView();
      var p  = pages();
      track.style.width = (p * 100) + '%';
      var cardPct = 100 / (pv * p);
      cards.forEach(function (c) {
        c.style.width = cardPct + '%';
        c.style.minWidth = cardPct + '%';
      });
    }

    /* los dots se generan dinámicamente según la cantidad real de páginas,
       insertados entre los botones fijos .test-prev / .test-next */
    function buildDots() {
      if (!navWrap) return;
      navWrap.querySelectorAll('.test-dot').forEach(function (d) { d.remove(); });
      dots = [];
      var p = pages();
      for (var idx = 0; idx < p; idx++) {
        var dot = document.createElement('button');
        dot.className = 'slider-dot test-dot' + (idx === current ? ' active' : '');
        dot.setAttribute('aria-label', 'Página ' + (idx + 1));
        dot.dataset.index = idx;
        dot.addEventListener('click', function () {
          go(parseInt(this.dataset.index, 10));
          autoReset();
        });
        if (btnNext) navWrap.insertBefore(dot, btnNext);
        else navWrap.appendChild(dot);
        dots.push(dot);
      }
    }

    function go(i) {
      var p = pages();
      current = (i + p) % p;
      var pct = current * (100 / p);
      track.style.transform = 'translateX(-' + pct + '%)';
      dots.forEach(function (d, idx) { d.classList.toggle('active', idx === current); });
    }

    function autoStart() { timer = setInterval(function () { go(current + 1); }, 4800); }
    function autoReset()  { clearInterval(timer); autoStart(); }

    if (btnPrev) btnPrev.addEventListener('click', function () { go(current - 1); autoReset(); });
    if (btnNext) btnNext.addEventListener('click', function () { go(current + 1); autoReset(); });

    function rebuild() {
      recalcLayout();
      if (current >= pages()) current = 0;
      buildDots();
      go(current);
    }

    window.addEventListener('resize', rebuild);

    rebuild();
    autoStart();
  }());

  /* ============================================
     FAQ ACCORDION
  ============================================= */
  (function initFaq() {
    var questions = document.querySelectorAll('.faq-question');
    var catBtns   = document.querySelectorAll('.faq-cat-btn');

    questions.forEach(function (q) {
      q.addEventListener('click', function () {
        var ans    = this.nextElementSibling;
        var isOpen = this.classList.contains('open');

        /* close all */
        questions.forEach(function (qq) {
          qq.classList.remove('open');
          var a = qq.nextElementSibling;
          if (a) a.classList.remove('open');
        });

        if (!isOpen) {
          this.classList.add('open');
          if (ans) ans.classList.add('open');
        }
      });
    });

    catBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        catBtns.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');
        var cat = this.dataset.cat;
        document.querySelectorAll('.faq-item').forEach(function (item) {
          item.style.display = (cat === 'all' || item.dataset.cat === cat) ? '' : 'none';
        });
        /* close open answers when switching category */
        questions.forEach(function (qq) {
          qq.classList.remove('open');
          var a = qq.nextElementSibling;
          if (a) a.classList.remove('open');
        });
      });
    });
  }());

  /* ============================================
     CATALOG FILTERS
  ============================================= */
  (function initFilters() {
    var filterBtns = document.querySelectorAll('.filter-btn');
    var cards      = document.querySelectorAll('.producto-card[data-categoria]');
    var info       = document.querySelector('.filter-info');
    if (!filterBtns.length) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        this.classList.add('active');
        var cat = this.dataset.filter;
        var count = 0;

        cards.forEach(function (card) {
          var show = cat === 'all' || card.dataset.categoria === cat;
          card.classList.toggle('hidden', !show);
          if (show) count++;
        });

        if (info) info.textContent = count + (count === 1 ? ' propiedad encontrada' : ' propiedades encontradas');
      });
    });
  }());

  /* ============================================
     SMOOTH SCROLL (anclas internas)
  ============================================= */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = this.getAttribute('href');
      if (id === '#') return;
      var target = document.querySelector(id);
      if (target) {
        e.preventDefault();
        var headerH = document.querySelector('.site-header').offsetHeight || 100;
        var top = target.getBoundingClientRect().top + window.pageYOffset - headerH - 16;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

});
