/* ust-menu.js — ortak üst menü: telefon menüsü + dile göre adres değişimi (Yörünge ve Derin Uzay tek sayfada iki dil taşır) */
(function () {
  'use strict';
  var d = document, de = d.documentElement, um = d.querySelector('.um');
  if (!um) return;
  var ac = um.querySelector('.um-ac'), panel = um.querySelector('.um-panel');
  function en() { return (de.lang || 'tr').toLowerCase().indexOf('en') === 0; }
  function durum(acik, odak) {
    um.classList.toggle('acik', acik);
    ac.setAttribute('aria-expanded', acik ? 'true' : 'false');
    ac.setAttribute('aria-label', en() ? (acik ? 'Close menu' : 'Open menu') : (acik ? 'Menüyü kapat' : 'Menüyü aç'));
    if (!acik && odak) ac.focus();
  }
  ac.addEventListener('click', function () { durum(!um.classList.contains('acik')); });
  panel.addEventListener('click', function (e) { if (e.target.closest('a,[data-tikla]')) durum(false); });
  d.addEventListener('keydown', function (e) { if (e.key === 'Escape' && um.classList.contains('acik')) durum(false, true); });
  d.addEventListener('click', function (e) { if (!um.contains(e.target)) durum(false); });
  d.addEventListener('focusin', function (e) { if (um.classList.contains('acik') && !um.contains(e.target)) durum(false); });

  /* açılır menüdeki dil/ses satırı üst çubuktaki asıl düğmeyi çalıştırır */
  [].forEach.call(um.querySelectorAll('[data-tikla]'), function (b) {
    b.addEventListener('click', function () { var h = d.querySelector(b.getAttribute('data-tikla')); if (h) h.click(); });
  });

  /* data-en: İngilizce adres; Türkçe adres href'in kendisidir */
  var cift = [].slice.call(d.querySelectorAll('a[data-en]'));
  cift.forEach(function (a) { a.setAttribute('data-tr', a.getAttribute('href')); });
  function dil() {
    cift.forEach(function (a) { a.setAttribute('href', a.getAttribute(en() ? 'data-en' : 'data-tr')); });
    durum(um.classList.contains('acik'));
  }
  if (cift.length) { dil(); new MutationObserver(dil).observe(de, { attributes: true, attributeFilter: ['lang'] }); }
})();
