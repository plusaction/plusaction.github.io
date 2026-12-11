/* 쇼츠 일본 주방·홈 30선 — analytics.js
 * 쿠팡으로 나가는 클릭을 GA4 이벤트로 보냅니다.
 *   event: coupang_click / params: item_id, item_name, category, link_type
 */
(function () {
  'use strict';
  var GA_ID = 'G-GP74VDQHD7';
  var PLACEHOLDER = /^G-X+$/;
  function pick(el, name) { return (el && el.getAttribute && el.getAttribute(name)) || ''; }
  function gaReady() {
    if (typeof window.gtag !== 'function') return false;
    if (PLACEHOLDER.test(GA_ID)) return false;
    return true;
  }
  window.trackEvent = function (name, params) {
    if (!gaReady()) return false;
    window.gtag('event', name, params || {});
    return true;
  };
  document.addEventListener('click', function (e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var a = target.closest('a[href*="coupang.com"]');
    if (!a) return;
    if (!gaReady()) return;
    var itemId = pick(a, 'data-item-id');
    var itemName = pick(a, 'data-item-name');
    var category = pick(a, 'data-category');
    var linkType = pick(a, 'data-link-type') ||
      (a.getAttribute('href').indexOf('link.coupang.com') > -1 ? 'affiliate' : 'search');
    window.gtag('event', 'coupang_click', {
      item_id: itemId, item_name: itemName, category: category, link_type: linkType
    });
  }, true);
  window.trackEvent('japan30_view', { page: 'catalog' });

  /* 질문 카드 열림 (guide_pick) — 첫 화면 재설계 */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var s = t.closest('details.dec > summary');
    if (!s || typeof window.trackEvent !== 'function') return;
    var d = s.parentNode;
    if (d.getAttribute('data-seen')) return;
    d.setAttribute('data-seen', '1');
    window.trackEvent('guide_pick', { source: 'question', target_cat: '' });
  }, true);
})();
