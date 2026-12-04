/* ============================================================
   Sportnyheter Idag — Shared behaviour
   - Injects the shared header (/partials/header.html) and
     footer (/partials/footer.html) into every page
   - Builds the "Resultat" dropdown in the main nav
   - Highlights the active nav item
   ============================================================ */
(function () {

  function buildDropdown() {
    var nav = document.querySelector('.nav');
    if (!nav) return;
    var resLink = nav.querySelector('a[href="/resultat/"]');
    if (!resLink || resLink.closest('.nav-dd')) return;

    var wrap = document.createElement('div');
    wrap.className = 'nav-dd';
    resLink.parentNode.insertBefore(wrap, resLink);
    wrap.appendChild(resLink);

    resLink.insertAdjacentHTML('beforeend', '<span class="nav-caret" aria-hidden="true">▾</span>');

    var menu = document.createElement('div');
    menu.className = 'nav-dd-menu';
    menu.innerHTML =
      '<a href="/resultat/fotboll/">Fotboll</a>' +
      '<a href="/resultat/hockey/">Hockey</a>' +
      '<a href="/resultat/esport/">Esport</a>' +
      '<a href="/resultat/motorsport/">Motorsport</a>';
    wrap.appendChild(menu);
  }

  function highlight() {
    var current = window.location.pathname.replace(/\/$/, '') || '/';
    document.querySelectorAll('.nav a').forEach(function (a) {
      var lp;
      try { lp = new URL(a.href).pathname.replace(/\/$/, '') || '/'; }
      catch (e) { return; }
      a.classList.toggle('active', lp === current);
    });
    if (current.indexOf('/resultat') === 0) {
      var top = document.querySelector('.nav .nav-dd > a[href="/resultat/"]');
      if (top) top.classList.add('active');
    }
  }

  // Replace a placeholder (or an existing inline element) with a fetched partial
  function inject(name, fallbackSelector, url) {
    var el = document.querySelector('[data-include="' + name + '"]') ||
             document.querySelector(fallbackSelector);
    if (!el) return Promise.resolve();
    return fetch(url)
      .then(function (r) { return r.text(); })
      .then(function (html) {
        var tmp = document.createElement('div');
        tmp.innerHTML = html.trim();
        el.replaceWith.apply(el, tmp.childNodes.length ? tmp.childNodes : [el]);
      })
      .catch(function () {});
  }

  function init() {
    Promise.all([
      inject('header', 'header.header', '/partials/header.html'),
      inject('footer', 'footer.footer', '/partials/footer.html')
    ]).then(function () {
      buildDropdown();
      highlight();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
