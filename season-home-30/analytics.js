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
        affiliate_mode: (window.AFFILIATE && window.AFFILIATE.mode) || 'search-placeholder',
        product_id: pick(a, 'data-product-id') || pick(card, 'data-product-id'),
        utm_source: (window.__utm && window.__utm.utm_source) || '',
        utm_medium: (window.__utm && window.__utm.utm_medium) || '',
        utm_campaign: (window.__utm && window.__utm.utm_campaign) || ''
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
/* === v2 enhancements (2026-12-13b) === */
(function () {
  'use strict';

  /* 1) utm 파라미터: 들어온 경로를 세션 동안 유지한다. */
  var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  var utm = {};
  var search = window.location.search || '';
  if (search) {
    var q = search.replace(/^\?/, '').split('&');
    for (var i = 0; i < q.length; i++) {
      var kv = q[i].split('=');
      var k = decodeURIComponent(kv[0] || '');
      if (KEYS.indexOf(k) !== -1 && kv[1]) utm[k] = decodeURIComponent(kv[1]);
    }
  }
  try {
    if (Object.keys(utm).length) sessionStorage.setItem('pickle_utm', JSON.stringify(utm));
    else {
      var saved = sessionStorage.getItem('pickle_utm');
      if (saved) utm = JSON.parse(saved) || {};
    }
  } catch (e) {}
  window.__utm = utm;

  function withUtm(href) {
    var keys = Object.keys(utm);
    if (!keys.length || !href || href.charAt(0) === '#') return href;
    var add = keys.map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(utm[k]); }).join('&');
    return href + (href.indexOf('?') === -1 ? '?' : '&') + add;
  }

  /* 가이드 등 같은 사이트 .html 이동에도 utm 을 붙인다(한 번만). */
  function tagInternal() {
    var links = document.querySelectorAll('a[href$=".html"], a[href*=".html?"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.getAttribute('data-utm') === '1') continue;
      var href = a.getAttribute('href') || '';
      if (/^https?:/i.test(href) && a.host !== window.location.host) continue;
      a.setAttribute('href', withUtm(href));
      a.setAttribute('data-utm', '1');
    }
  }

  /* 2) 쿠팡 링크에 상품 id 표시(href 는 그대로). */
  var byHref = {};
  function indexProducts() {
    var list = (window.PRODUCTS || []);
    for (var i = 0; i < list.length; i++) {
      var p = list[i];
      var url = p.affiliateUrl || p.coupangUrl || '';
      if (url) byHref[url] = p;
    }
  }

  function tagCoupang() {
    var links = document.querySelectorAll('a[href*="link.coupang.com"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.getAttribute('data-product-id')) continue;
      var href = a.getAttribute('href') || '';
      var p = byHref[href] || byHref[href.split('?')[0]];
      if (p) {
        a.setAttribute('data-product-id', p.id);
        if (!a.getAttribute('data-item-id')) {
          a.setAttribute('data-item-id', p.id);
          a.setAttribute('data-item-name', p.short || p.name || '');
          a.setAttribute('data-category', p.cat || '');
        }
      }
    }
  }

  /* 3) 상품 상세(모달)가 열려 있으면 화면 하단에 '쿠팡에서 보기' 고정 */
  var bar = null;

  function ensureBar() {
    if (bar) return bar;
    bar = document.createElement('div');
    bar.className = 'v2-buybar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', '쿠팡에서 보기');
    bar.innerHTML = '<span class="v2-buybar-t"></span><a class="v2-buybar-a" target="_blank" rel="sponsored noopener noreferrer" data-v2-share="1">쿠팡에서 보기</a>';
    document.body.appendChild(bar);
    return bar;
  }

  function setIf(el, name, val) {
    if (val === null || val === undefined) return;
    if (el.getAttribute(name) !== String(val)) el.setAttribute(name, String(val));
  }

  function syncBar() {
    var modal = document.getElementById('modal');
    var link = modal && !modal.hasAttribute('hidden') ? modal.querySelector('a[href*="link.coupang.com"]') : null;
    if (!link) {
      if (bar && bar.className.indexOf(' on') !== -1) bar.className = 'v2-buybar';
      return;
    }
    var b = ensureBar();
    var a = b.querySelector('.v2-buybar-a');
    var href = link.getAttribute('href') || '';
    if (a.getAttribute('href') !== href) a.setAttribute('href', href);
    var pid = link.getAttribute('data-product-id') || link.getAttribute('data-item-id') || '';
    setIf(a, 'data-product-id', pid);
    setIf(a, 'data-item-id', link.getAttribute('data-item-id'));
    setIf(a, 'data-item-name', link.getAttribute('data-item-name'));
    setIf(a, 'data-category', link.getAttribute('data-category'));
    var title = modal.querySelector('.pm-title, .modal-title, h3');
    var t = title ? title.textContent.trim().slice(0, 18) : '';
    var tEl = b.querySelector('.v2-buybar-t');
    if (tEl.textContent !== t) tEl.textContent = t;
    if (b.className.indexOf(' on') === -1) b.className = 'v2-buybar on';
  }

  /* DOM 변화는 rAF 로 한 번만 처리한다(속성 변경은 감시하지 않아 루프가 없다). */
  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    var run = function () { scheduled = false; tagCoupang(); syncBar(); };
    if (window.requestAnimationFrame) window.requestAnimationFrame(run);
    else window.setTimeout(run, 16);
  }

  function boot() {
    indexProducts();
    tagCoupang();
    tagInternal();
    syncBar();
    var modal = document.getElementById('modal');
    if (window.MutationObserver) {
      var mo = new MutationObserver(schedule);
      mo.observe(document.body, { childList: true, subtree: true });
      if (modal) mo.observe(modal, { attributes: true, attributeFilter: ['hidden', 'class'] });
    }
    window.addEventListener('hashchange', schedule);
    document.addEventListener('click', function () { window.setTimeout(schedule, 60); }, true);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
