/* GA4 — coupang_click · guide_pick 이벤트 */
(function () {
  'use strict';
  window.trackEvent = function (name, params) {
    try {
      if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
    } catch (e) { /* 측정 실패는 페이지 동작에 영향 없음 */ }
  };

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-item-id]');
    if (!a) return;
    window.trackEvent('coupang_click', {
      item_id: a.getAttribute('data-item-id'),
      item_name: a.getAttribute('data-item-name'),
      category: a.getAttribute('data-category'),
      link_type: 'affiliate'
    });
  }, true);
})();
