/* 시즌 생활가전 30 — analytics.js
 * 의존성 없음. 쿠팡 링크 클릭과 시즌 전환을 GA4 이벤트로 보냅니다.
 *
 *   coupang_click : item_id, item_name, category, affiliate_mode
 *   season_view   : season, preview   (페이지 로드·시즌 칩 클릭)
 *   guide_open    : guide_id
 *
 * 측정 ID가 아직 placeholder(G-VWGJ5GZV4K)이면 아무 것도 보내지 않습니다.
 * 다음 단계에서 아래 GA_ID 를 실제 ID로 바꾸면 바로 동작합니다.
 * (index.html·guides/*.html 의 gtag 설정도 같은 ID로 함께 바꿔 주세요.)
 */
(function () {
  'use strict';

  var GA_ID = window.GA_MEASUREMENT_ID || 'G-VWGJ5GZV4K';
  var READY = GA_ID.indexOf('XXXXXXXXXX') === -1;

  function send(name, params) {
    if (!READY) return false;
    if (typeof window.gtag !== 'function') return false;
    window.gtag('event', name, params || {});
    return true;
  }

  /* app.js 가 부르는 공개 함수 */
  window.trackEvent = send;
  window.__ga = { id: GA_ID, ready: READY };

  function pick(el, name) {
    return (el && el.getAttribute && el.getAttribute(name)) || '';
  }

  document.addEventListener('click', function (e) {
    var target = e.target;
    if (!target || !target.closest) return;

    var a = target.closest('a[data-item-id]');
    if (a) {
      var href = a.getAttribute('href') || '';
      if (href.indexOf('coupang.com') === -1) return;
      var card = a.closest('[data-item-id]') || a.closest('[data-card]');
      send('coupang_click', {
        item_id: pick(a, 'data-item-id') || pick(card, 'data-item-id') || pick(card, 'data-card'),
        item_name: pick(a, 'data-item-name') || pick(card, 'data-item-name'),
        category: pick(a, 'data-category') || pick(card, 'data-category'),
        affiliate_mode: (window.AFFILIATE && window.AFFILIATE.mode) || 'search-placeholder'
      });
      return;
    }

    var g = target.closest('[data-guide]');
    if (g) {
      send('guide_open', { guide_id: pick(g, 'data-guide'), source: 'catalog' });
    }
  }, true);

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
