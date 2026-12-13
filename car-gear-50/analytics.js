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
/* === v2 enhancements (2026-12-13) === */
(function () {
  'use strict';

  /* 1) utm 파라미터: 들어온 경로를 세션 동안 유지한다. */
  var KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
  var search = window.location.search || '';
  var utm = {};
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
    if (!keys.length || !href) return href;
    var add = keys.map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(utm[k]); }).join('&');
    return href + (href.indexOf('?') === -1 ? '?' : '&') + add;
  }

  /* 가이드 등 같은 사이트 .html 이동에도 utm 을 붙여 둔다. */
  function tagInternal() {
    var links = document.querySelectorAll('a[href$=".html"], a[href*=".html?"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.getAttribute('data-utm') === '1') continue;
      if (/^https?:/i.test(a.getAttribute('href')) && a.host !== window.location.host) continue;
      a.setAttribute('href', withUtm(a.getAttribute('href')));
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
      var p = byHref[a.getAttribute('href') || ''] || byHref[(a.getAttribute('href') || '').split('?')[0]];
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
    bar.innerHTML = '<span class="v2-buybar-t"></span><a class="v2-buybar-a" target="_blank" rel="sponsored noopener noreferrer">쿠팡에서 보기</a>';
    document.body.appendChild(bar);
    return bar;
  }

  function syncBar() {
    var modal = document.getElementById('modal');
    if (!modal || modal.hasAttribute('hidden')) {
      if (bar) bar.classList.remove('on');
      return;
    }
    var link = modal.querySelector('a[href*="link.coupang.com"]');
    if (!link) {
      if (bar) bar.classList.remove('on');
      return;
    }
    var b = ensureBar();
    var a = b.querySelector('.v2-buybar-a');
    a.href = link.getAttribute('href');
    var pid = link.getAttribute('data-product-id') || link.getAttribute('data-item-id') || '';
    if (pid) a.setAttribute('data-product-id', pid);
    if (link.getAttribute('data-item-id')) a.setAttribute('data-item-id', link.getAttribute('data-item-id'));
    if (link.getAttribute('data-item-name')) a.setAttribute('data-item-name', link.getAttribute('data-item-name'));
    if (link.getAttribute('data-category')) a.setAttribute('data-category', link.getAttribute('data-category'));
    var title = modal.querySelector('.pm-title, .modal-title, h3');
    b.querySelector('.v2-buybar-t').textContent = title ? title.textContent.trim().slice(0, 18) : '';
    b.classList.add('on');
  }

  function boot() {
    indexProducts();
    tagCoupang();
    tagInternal();
    syncBar();
    var mo = new MutationObserver(function () {
      tagCoupang();
      syncBar();
    });
    mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'class'] });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();

