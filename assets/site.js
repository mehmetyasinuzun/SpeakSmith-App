/* SpeakSmith tanıtım sitesi: tema, cihaza göre indirme yolu, uygulama yönlendirmesi.
   <head>'te bekletmeden çalışır ki tema ilk boyamada doğru olsun. Bağımlılık yok. */
(function (d) {
  var root = d.documentElement, KEY = 'ss-theme', app = '/uygulama/';

  // 404.html: web uygulaması # yönlendirmesi kullanır; uygulamanın altına düşen bir
  // yol, sorgusu ve #'i korunarak uygulamanın köküne döner.
  if (location.pathname.indexOf(app) === 0 && location.pathname !== app) {
    location.replace(location.origin + app + location.search + location.hash);
    return;
  }

  function read() {
    try { var t = localStorage.getItem(KEY); return t === 'light' || t === 'dark' ? t : 'system'; } catch (e) { return 'system'; }
  }
  function apply(mode) {
    if (mode === 'system') root.removeAttribute('data-theme'); else root.setAttribute('data-theme', mode);
  }
  apply(read());

  // iPhone'da APK yerine tarayıcı sürümü öne çıkar; bilgisayarda QR'lı indirme sayfası.
  var ua = navigator.userAgent || '';
  var ios = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  var coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  var desktop = !ios && !/Android/i.test(ua) && !coarse;
  root.classList.add('js', ios ? 'dev-ios' : desktop ? 'dev-desktop' : 'dev-android');

  d.addEventListener('DOMContentLoaded', function () {
    var page = d.body.getAttribute('data-desktop-download');
    if (page && desktop) {
      d.querySelectorAll('a[data-download]:not([data-keep-download])').forEach(function (a) { a.href = page; });
    }
    var btn = d.querySelector('[data-theme-btn]');
    if (!btn) return;
    function label(mode) {
      btn.setAttribute('data-mode', mode);
      btn.setAttribute('aria-label', btn.getAttribute('data-l-' + mode));
      btn.title = btn.getAttribute('data-l-' + mode);
    }
    label(read());
    btn.addEventListener('click', function () {
      var order = ['system', 'light', 'dark'];
      var next = order[(order.indexOf(btn.getAttribute('data-mode')) + 1) % 3];
      try { if (next === 'system') localStorage.removeItem(KEY); else localStorage.setItem(KEY, next); } catch (e) {}
      apply(next);
      label(next);
    });
  });
})(document);
