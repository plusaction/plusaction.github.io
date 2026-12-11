/* 캠핑·차박·아웃도어 기어 50 — buy-links.js
 * 비교 가이드 페이지(guides/*.html) 전용. 의존성 없음.
 *
 * 버튼에는 이미 쿠팡 검색 URL이 들어 있어 스크립트가 없어도 동작합니다.
 * 이 스크립트는 data/products.js 를 읽어,
 *   1) coupangUrl 이 제휴 단축 링크(link.coupang.com/a/…)로 채워지면 그 링크로 바꾸고
 *   2) 모든 구매 버튼에 target·rel·data-item-* 속성을 맞춰 GA4 클릭 이벤트가 잡히게 합니다.
 */
(function () {
  'use strict';

  var PRODUCTS = window.PRODUCTS || [];
  var CATS = window.CATEGORIES || [];
  var byId = {};
  PRODUCTS.forEach(function (p) {
    byId[p.id] = p;
  });

  function catName(id) {
    for (var i = 0; i < CATS.length; i++) {
      if (CATS[i].id === id) return CATS[i].name;
    }
    return id;
  }

  function buyHref(p) {
    if (p.coupangUrl && p.coupangUrl.indexOf('https://link.coupang.com/a/') === 0) return p.coupangUrl;
    return 'https://www.coupang.com/np/search?q=' + encodeURIComponent(p.searchQuery || p.name);
  }

  function sync() {
    var links = document.querySelectorAll('a[data-buy-id]');
    Array.prototype.forEach.call(links, function (a) {
      var p = byId[a.getAttribute('data-buy-id')];
      if (!p) return;
      a.setAttribute('href', buyHref(p));
      a.setAttribute('target', '_blank');
      a.setAttribute('rel', 'noopener noreferrer sponsored');
      a.setAttribute('data-item-id', p.id);
      a.setAttribute('data-item-name', p.short || p.name);
      a.setAttribute('data-category', catName(p.cat));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', sync);
  } else {
    sync();
  }
})();
