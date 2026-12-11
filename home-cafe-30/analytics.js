/* 홈카페·주방가전 30 — analytics.js
 * 의존성 없음. 쿠팡 링크 클릭을 GA4 이벤트로 보냅니다.
 *   event: coupang_click
 *   params: item_id, item_name, category, link_type ('affiliate' | 'search')
 * 값은 링크 자신 또는 그를 감싼 요소의 data-item-id / data-item-name / data-category 에서 읽습니다.
 * gtag.js 가 없거나 차단된 환경에서는 아무 것도 하지 않습니다.
 *
 * 측정 ID 는 아래 GA_ID 와 index.html·guides/*.html 의 gtag 설정 두 곳에 있습니다.
 * 다음 단계에서 G-E5YLHD31SJ 를 실제 ID로 모두 치환하면 바로 동작합니다.
 */
(function () {
  'use strict';

  var GA_ID = 'G-E5YLHD31SJ';
  window.HOMECAFE_GA_ID = GA_ID;

  function pick(el, name) {
    return (el && el.getAttribute && el.getAttribute(name)) || '';
  }

  document.addEventListener('click', function (e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var a = target.closest('a[data-item-id]');
    if (!a) return;
    var url = a.getAttribute('href') || '';
    if (url.indexOf('coupang.com') === -1) return;
    if (typeof window.gtag !== 'function') return;

    var card = a.closest('[data-item-id]') || a.closest('[data-card]');
    window.gtag('event', 'coupang_click', {
      item_id: pick(a, 'data-item-id') || pick(card, 'data-item-id'),
      item_name: pick(a, 'data-item-name') || pick(card, 'data-item-name'),
      category: pick(a, 'data-category') || pick(card, 'data-category'),
      link_type: url.indexOf('https://link.coupang.com/') === 0 ? 'affiliate' : 'search'
    });
  }, true);

  /* 비교표·질문 카드 선택 (guide_pick) — data-jump 버튼과 질문 카드 열기 */
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var q = t.closest('details.dec > summary');
    if (q && typeof window.gtag === 'function') {
      var d = q.parentNode;
      if (!d.getAttribute('data-seen')) {
        d.setAttribute('data-seen', '1');
        window.gtag('event', 'guide_pick', { source: 'question', target_cat: '' });
      }
      return;
    }
    var b = t.closest('[data-jump]');
    if (b && typeof window.gtag === 'function') {
      window.gtag('event', 'guide_pick', { source: b.getAttribute('data-from') || 'front', target_cat: b.getAttribute('data-jump') || '' });
    }
  }, true);
})();
