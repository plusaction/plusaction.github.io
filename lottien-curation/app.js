/* lottien-curation — app.js (의존성 없음) */
(function () {
  'use strict';
  var P = window.PRODUCTS || [];
  var CATS = window.CATEGORIES || [];
  var GUIDES = window.GUIDES || [];
  function siteDate() { var d = (P[0] && P[0].checkedAt) || AFF.checkedAt || ''; return d.replace(/-/g, '.'); }
  var AFF = window.AFFILIATE || { partnerId: 'AF8029035', rate: 0.03, checkedAt: '' };
  var state = { cat: 'all', price: 'all', q: '', sort: 'curated', compare: [] };
  var view = null;

  function $(id) { return document.getElementById(id); }
  function won(n) { return String(n || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '원'; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function byId(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return null; }
  function psheet(p) { var m = /약 ([\d,]+)원/.exec((p.specs[2] || [])[1] || ''); return m ? parseInt(m[1].replace(/,/g, ''), 10) : 9e9; }

  /* v2: slug·aliases 로도 #p= 딥링크가 열리게 (기존 주소 유지) */
  var __baseById = byId;
  byId = function (id) {
    var p = __baseById(id);
    if (p) return p;
    for (var i = 0; i < P.length; i++) {
      var q = P[i];
      if (q.slug === id) return q;
      if (q.aliases && q.aliases.indexOf(id) !== -1) return q;
    }
    return null;
  };
  function catName(id) { for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i].name; return id; }
  function bucket(n) { return n <= 20000 ? 'under2' : (n <= 100000 ? '2to10' : 'over10'); }

  function list() {
    var q = state.q.trim().toLowerCase().replace(/^#/, '');
    var out = P.filter(function (p) {
      if (state.cat !== 'all' && p.cat !== state.cat) return false;
      if (state.price !== 'all' && bucket(p.price) !== state.price) return false;
      if (!q) return true;
      var hay = [p.name, p.short, p.summary, p.brand, catName(p.cat), (p.keywords || []).join(' ')].join(' ');
      return hay.toLowerCase().indexOf(q) > -1;
    });
    out.sort(function (a, b) {
      if (state.sort === 'price-asc') return a.price - b.price;
      if (state.sort === 'price-desc') return b.price - a.price;
      if (state.sort === 'psheet') return psheet(a) - psheet(b);
      return a.rank - b.rank;
    });
    return out;
  }

  function cardHTML(p) {
    var inCm = state.compare.indexOf(p.id) > -1;
    return '<article class="card" data-card="' + p.id + '">' +
      '<div class="ph"><a href="#p=' + p.id + '" aria-label="' + esc(p.short) + '">' +
      '<img src="' + p.image + '" alt="' + esc(p.short) + '" loading="lazy" width="492" height="492"></a>' +
      '<span class="badge">' + esc((p.keywords && p.keywords[0]) || catName(p.cat)) + '</span></div>' +
      '<div class="body">' +
      '<a class="name" href="#p=' + p.id + '">' + esc(p.short) + '</a>' +
      '<span class="pros"><b>장점</b> ' + esc(p.summary) + '</span>' +
      '<span class="pricerow"><span class="price">' + won(p.price) + '</span>' +
      (p.listPrice && p.listPrice > p.price ? '<span class="was">' + won(p.listPrice) + '</span>' : '') + '</span>' +
      '<span class="meta">' + esc(p.specs[1][1]) + ' 구성 · ' + esc(p.shipping) + '</span>' +
      '<a class="cta" href="' + p.affiliateUrl + '" target="_blank" rel="sponsored noopener noreferrer"' +
      ' data-item-id="' + p.id + '" data-item-name="' + esc(p.short) + '" data-category="' + esc(catName(p.cat)) + '">쿠팡에서 보기</a>' +
      '<span class="acts"><button type="button" data-detail="' + p.id + '">상세</button>' +
      '<button type="button" data-cmp="' + p.id + '" class="' + (inCm ? 'on' : '') + '">' + (inCm ? '비교 중' : '비교') + '</button></span>' +
      '</div></article>';
  }

  function chipsHTML() {
    var c = '<button class="chip' + (state.cat === 'all' ? ' on' : '') + '" data-cat="all" type="button">전체 ' + P.length + '</button>';
    CATS.forEach(function (cat) {
      var n = P.filter(function (p) { return p.cat === cat.id; }).length;
      c += '<button class="chip' + (state.cat === cat.id ? ' on' : '') + '" data-cat="' + cat.id + '" type="button">' + esc(cat.name) + ' ' + n + '</button>';
    });
    return c;
  }
  function priceHTML() {
    var opts = [['all', '전체'], ['under2', '2만원 이하'], ['2to10', '2~10만원'], ['over10', '10만원+']];
    return opts.map(function (o) {
      return '<button class="chip' + (state.price === o[0] ? ' on' : '') + '" data-price="' + o[0] + '" type="button">' + o[1] + '</button>';
    }).join('');
  }
  function countHTML(n) {
    if (n === P.length) return '<b>' + P.length + '선 전체</b> · ' + siteDate() + ' 확인 판매가';
    return '<b>' + n + '개</b> · 전체 ' + P.length + '개에서 추렸습니다';
  }

  function render() {
    var rows = list();
    $('catChips').innerHTML = chipsHTML();
    $('priceChips').innerHTML = priceHTML();
    $('grid').innerHTML = rows.map(cardHTML).join('');
    $('count').innerHTML = countHTML(rows.length);
    $('empty').hidden = rows.length > 0;
    $('cmbar').hidden = state.compare.length === 0;
    $('cmbar').style.display = state.compare.length ? 'flex' : 'none';
    $('cmCount').textContent = state.compare.length;
  }

  function toast(m) { var t = $('toast'); t.textContent = m; t.hidden = false; clearTimeout(toast._t); toast._t = setTimeout(function () { t.hidden = true; }, 1600); }

  function modalHTML(p) {
    var h = '<h2 class="m-h">' + esc(p.name) + '</h2><p class="m-sum">' + esc(p.summary) + '</p>' +
      '<img class="m-img" src="' + p.image + '" alt="' + esc(p.short) + '" width="492" height="492">' +
      '<div class="m-price"><b>' + won(p.price) + '</b>' + (p.listPrice > p.price ? '<s>' + won(p.listPrice) + '</s>' : '') + '</div>' +
      '<p class="m-src">' + esc(p.priceSource) + ' · ' + esc(p.shipping) + '</p>' +
      '<p class="m-price-note">' + (p.checkedAt || AFF.checkedAt) + ' 확인 판매가 · 시점·판매처별 변동 가능</p>' +
      '<a class="m-cta" href="' + p.affiliateUrl + '" target="_blank" rel="sponsored noopener noreferrer"' +
      ' data-item-id="' + p.id + '" data-item-name="' + esc(p.short) + '" data-category="' + esc(catName(p.cat)) + '">쿠팡에서 보기</a>' +
      '<div class="m-sec m-caution"><h4>아쉬운 점</h4><p>' + esc(p.drawback) + '</p><p class="pm-notfor"><b>이런 분께는 비추천</b> ' + esc(p.notFor) + '</p></div>' +
      '<div class="m-sec"><h4>선정 이유</h4><p>' + esc(p.reasons) + '</p></div>' +
      '<div class="m-sec"><h4>구매 전 체크포인트</h4><ul>' + p.checkpoints.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="m-sec"><h4>주요 스펙</h4><table class="m-specs">' + p.specs.map(function (s) {
        return '<tr><th>' + esc(s[0]) + '</th><td>' + esc(s[1]) + '</td></tr>';
      }).join('') + '</table></div>' +
      '<div class="m-sec"><h4>함께 보면 좋은 상품</h4><div class="m-pair">' + (p.pair || []).map(function (id) {
        var q = byId(id); if (!q) return '';
        return '<button type="button" data-detail="' + q.id + '"><img src="' + q.image + '" alt="' + esc(q.short) + '"><span>' + esc(q.short) + '<br>' + won(q.price) + '</span></button>';
      }).join('') + '</div></div>';
    return h;
  }

  function cmpHTML() {
    var ps = state.compare.map(byId).filter(Boolean);
    var pics = '<tr class="cmp-pics"><th></th>' + ps.map(function (p) {
      return '<td>' + (p.image ? '<img class="cmp-pic" src="' + esc(p.image) + '" alt="' + esc(p.short) + '" loading="lazy" decoding="async" onerror="this.remove();">' : '') + '</td>';
    }).join('') + '</tr>';
    var rows = [
      ['확인 판매가', function (p) { return won(p.price); }],
      ['요약', function (p) { return p.summary; }],
      ['아쉬운 점', function (p) { return p.drawback; }],
      ['구성', function (p) { return p.specs[1][1] + ' · ' + p.specs[2][1]; }],
      ['첫 체크포인트', function (p) { return p.checkpoints[0]; }]
    ];
    return '<h2 class="m-h">나란히 비교</h2><table class="m-specs cmp">' + pics + '<tr><th></th>' +
      ps.map(function (p) { return '<td><b>' + esc(p.short) + '</b></td>'; }).join('') + '</tr>' +
      rows.map(function (r) {
        return '<tr><th>' + r[0] + '</th>' + ps.map(function (p) { return '<td>' + esc(r[1](p)) + '</td>'; }).join('') + '</tr>';
      }).join('') + '</table>';
  }

  function openProduct(id) { var p = byId(id); if (!p) return; view = 'p'; $('modalBody').innerHTML = modalHTML(p); $('modal').hidden = false; document.body.style.overflow = 'hidden'; }
  function openCompare() { if (state.compare.length < 2) { toast('2개 이상 담아 주세요'); return; } view = 'c'; $('modalBody').innerHTML = cmpHTML(); $('modal').hidden = false; document.body.style.overflow = 'hidden'; }
  function closeModal() { view = null; $('modal').hidden = true; document.body.style.overflow = ''; }

  document.addEventListener('click', function (e) {
    var t = e.target, c;
    if (!t.closest) return;
    if ((c = t.closest('[data-detail]'))) { openProduct(c.getAttribute('data-detail')); return; }
    if ((c = t.closest('[data-cmp]'))) {
      var id = c.getAttribute('data-cmp'), i = state.compare.indexOf(id);
      if (i > -1) state.compare.splice(i, 1);
      else if (state.compare.length >= 3) { toast('비교는 3개까지'); return; }
      else state.compare.push(id);
      render(); return;
    }
    if (t.closest('.modal-x') || t.id === 'modal') { closeModal(); return; }
    if (t.id === 'cmOpen') { openCompare(); return; }
    if (t.id === 'cmClear') { state.compare = []; render(); return; }
  });

  // 분류 칩 · 가격 칩 · 비교표/질문 카드 이동
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return;
    var chip = t.closest('[data-cat]');
    if (chip && !chip.hasAttribute('data-detail')) {
      state.cat = chip.getAttribute('data-cat'); state.q = ''; var s = $('search'); if (s) s.value = '';
      render(); if (window.trackEvent && chip.hasAttribute('data-from')) {
        window.trackEvent('guide_pick', { target_cat: state.cat, source: chip.getAttribute('data-from') || 'front' });
      }
      scrollToGrid(); return;
    }
    var pc = t.closest('[data-price]');
    if (pc) { state.price = pc.getAttribute('data-price'); render(); return; }
    var jp = t.closest('[data-jump]');
    if (jp) {
      e.preventDefault();
      state.cat = jp.getAttribute('data-jump'); state.price = 'all'; state.q = '';
      var s2 = $('search'); if (s2) s2.value = '';
      render(); scrollToGrid();
      if (window.trackEvent) window.trackEvent('guide_pick', { target_cat: state.cat, source: jp.getAttribute('data-from') || 'question' });
    }
  }, true);

  function scrollToGrid() { var g = $('grid'); if (g && g.scrollIntoView) g.scrollIntoView({ block: 'start' }); }

  $('search').addEventListener('input', function (e) { state.q = e.target.value; render(); });
  $('sort').addEventListener('change', function (e) { state.sort = e.target.value; render(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
  window.addEventListener('hashchange', route);
  function route() { var h = location.hash || ''; if (h.indexOf('#p=') === 0) openProduct(h.slice(3)); else if (view) closeModal(); }

  render(); route();
})();

/* 상단 '상황별 추천 3개' 카드 → 해당 상품 상세(모달)로 이동 */
(function () {
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('.pick3 [data-open], .pick3 [data-detail]') : null;
    if (!el) return;
    var id = el.getAttribute('data-open') || el.getAttribute('data-detail');
    if (!id) return;
    e.preventDefault();
    location.hash = '#p=' + encodeURIComponent(id);
  }, true);
})();
