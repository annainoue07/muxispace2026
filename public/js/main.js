/* Muxi Space · 木兮空间 — site script */
(function () {
  var root = document.documentElement;

  /* ---------- language ---------- */
  function applyLang(lang) {
    root.classList.toggle('zh', lang === 'zh');
    root.lang = lang === 'zh' ? 'zh-Hans' : 'en';
    try { localStorage.setItem('muxi-lang', lang); } catch (e) {}
    // page title
    var t = root.getAttribute('data-title-' + lang);
    if (t) document.title = t;
    // form placeholders and select options
    document.querySelectorAll('[data-ph-en]').forEach(function (el) {
      el.placeholder = el.getAttribute('data-ph-' + lang) || '';
    });
    document.querySelectorAll('option[data-en]').forEach(function (el) {
      el.textContent = el.getAttribute('data-' + lang);
    });
    document.querySelectorAll('.lang-toggle').forEach(function (b) {
      b.textContent = lang === 'zh' ? 'EN' : '中文';
      b.setAttribute('aria-label', lang === 'zh' ? 'Switch to English' : '切换到中文');
    });
  }
  var current = root.classList.contains('zh') ? 'zh' : 'en';
  applyLang(current);
  document.addEventListener('click', function (e) {
    if (e.target.closest('.lang-toggle')) {
      current = current === 'zh' ? 'en' : 'zh';
      applyLang(current);
    }
  });

  /* ---------- mobile menu ---------- */
  var btn = document.querySelector('.menu-btn');
  var menu = document.querySelector('.menu');
  if (btn && menu) btn.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });

  /* ---------- seasonal banner ---------- */
  var s = window.MUXI_SEASON, banner = document.querySelector('.season-banner');
  if (s && s.enabled && banner) {
    banner.innerHTML = '<span class="en">' + s.en + '</span><span class="zh">' + s.zh + '</span>';
    banner.classList.add('on');
  }

  /* ---------- reveal on scroll ---------- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else items.forEach(function (el) { el.classList.add('in'); });

  /* ---------- footer year ---------- */
  document.querySelectorAll('.year').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
