/* IRON VISION tools — görünüm seçici (Klasik · Yörünge · Derin Uzay). Üç görünümde ortak, bağımsız küçük betik. */
(function () {
  'use strict';
  var KEY = 'ivt-gorunum-secim', d = document, de = d.documentElement;
  var p = location.pathname;
  var cur = p.indexOf('/gorunum/yorunge') === 0 ? 'yorunge' : p.indexOf('/gorunum/derin-uzay') === 0 ? 'derin-uzay' : 'klasik';
  var V = [['klasik', 'Klasik', 'Classic'], ['yorunge', 'Yörünge', 'Orbit'], ['derin-uzay', 'Derin Uzay', 'Deep Space']];
  function lang() {
    var l = (de.getAttribute('data-lang') || de.lang || 'tr').toLowerCase();
    if (cur === 'klasik') l = p.indexOf('/en/') === 0 ? 'en' : 'tr';
    return l.indexOf('en') === 0 ? 'en' : 'tr';
  }
  function href(v, l) {
    if (v === 'klasik') return l === 'en' ? '/en/' : '/';
    return '/gorunum/' + v + '/' + (l === 'en' ? '?lang=en' : '');
  }
  /* Tercih yalnız ziyaretçi seçiciye basınca yazılır; görünüme adresle gelen ana sayfada Klasik'i görür.
     Eski 'ivt-gorunum' anahtarı sormadan yazılıyordu: artık okunmaz, görülünce silinir. */
  function save(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  try { localStorage.removeItem('ivt-gorunum'); } catch (e) {}

  /* Yer: sayfadaki her [data-gorunum-yeri] kutusu (açılır menü + alt bilgi). Biçim: /assets/css/ust-menu.css */
  function kur(yer) {
    var nav = d.createElement('nav'); nav.className = 'ivt-gs';
    var lab = d.createElement('b'); lab.setAttribute('aria-hidden', 'true'); nav.appendChild(lab);
    V.forEach(function (v) {
      var a = d.createElement('a');
      if (v[0] === cur) a.setAttribute('aria-current', 'page');
      a.addEventListener('click', function () { save(v[0]); });
      a.addEventListener('auxclick', function () { save(v[0]); });
      nav.appendChild(a);
    });
    yer.appendChild(nav);
    return nav;
  }
  function build() {
    var navlar = [].map.call(d.querySelectorAll('[data-gorunum-yeri]'), kur);
    function upd() {
      var l = lang(), en = l === 'en';
      navlar.forEach(function (nav) {
        nav.setAttribute('aria-label', en ? 'View' : 'Görünüm');
        nav.children[0].textContent = en ? 'View' : 'Görünüm';
        V.forEach(function (v, i) { var a = nav.children[i + 1]; a.textContent = en ? v[2] : v[1]; a.href = href(v[0], l); });
      });
      var dl = d.querySelectorAll('a[data-demo]');
      for (var i = 0; i < dl.length; i++) dl[i].href = en ? '/en/#contact' : '/#contact';
      var hk = d.querySelectorAll('a[data-hk]');
      for (var k = 0; k < hk.length; k++) hk[k].href = en ? '/en/hakkinda.html' : '/hakkinda.html';
    }
    upd();
    try { new MutationObserver(upd).observe(de, { attributes: true, attributeFilter: ['lang', 'data-lang'] }); } catch (e) {}
  }
  if (d.body) build(); else d.addEventListener('DOMContentLoaded', build);
})();
