/* 홈카페·주방가전 30 — buy-links.js
 * 정적 페이지(비교 가이드)의 [data-buy-id] 버튼에 data/products.js 의 쿠팡 링크를 연결합니다.
 * coupangUrl 이 'PENDING' 이면 searchQuery 로 쿠팡 검색 URL을 만듭니다.
 * 다음 단계에서 data/products.js 의 coupangUrl 만 바꾸면 모든 페이지의 구매 버튼이 함께 바뀝니다.
 */
(function () {
  'use strict';

  function href(p) {
    if (p.coupangUrl && p.coupangUrl.indexOf('https://link.coupang.com/a/') === 0) return p.coupangUrl;
    return 'https://www.coupang.com/np/search?q=' + encodeURIComponent(p.searchQuery || p.name);
  }

  function init() {
    var products = window.PRODUCTS || [];
    if (!products.length) return;
    var byId = {};
    products.forEach(function (p) { byId[p.id] = p; });

    var links = document.querySelectorAll('[data-buy-id]');
    Array.prototype.forEach.call(links, function (a) {
      var p = byId[a.getAttribute('data-buy-id')];
      if (!p) return;
      a.setAttribute('href', href(p));
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener noreferrer sponsored');
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
