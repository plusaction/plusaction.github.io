/* 쇼츠 일본 주방·홈 50선 — app.js (의존성 없음) */
(function () {
  'use strict';

  var P = window.PRODUCTS || [];
  var CATS = window.CATEGORIES || [];
  var SETS = window.SETS || [];
  var BADGES = window.BADGES || {};
  var GUIDES = window.GUIDES || [];
  var AFF = window.AFFILIATE || { mode: 'partners', partnerId: 'AF8029035', rate: 0.03 };

  var state = { cat: 'all', price: 'all', q: '', sort: 'curated', hot: false, compare: [] };
  var view = null;

  var $ = function (id) { return document.getElementById(id); };
  function won(n) { return String(n || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '원'; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function byId(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return null; }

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
  function bucket(n) { return n <= 20000 ? 'under2' : (n <= 50000 ? '2to5' : 'over5'); }

  function buyHref(p) {
    if (p.affiliateReady && p.affiliateUrl) return p.affiliateUrl;
    return 'https://www.coupang.com/np/search?q=' + encodeURIComponent(p.searchQuery || p.name) +
      '&lptag=' + (AFF.partnerId || 'AF8029035');
  }
  function buyType(p) { return p.linkType || (p.affiliateUrl && p.affiliateUrl.indexOf('link.coupang.com') > -1 ? 'affiliate' : 'search'); }
  function ctaText(p) { return buyType(p) === 'affiliate' ? '쿠팡에서 보기' : '쿠팡에서 찾기'; }

  function list() {
    var q = state.q.trim().toLowerCase().replace(/^#/, '');
    var out = P.filter(function (p) {
      if (state.cat !== 'all' && p.cat !== state.cat) return false;
      if (state.hot && !p.hot) return false;
      if (state.price !== 'all' && bucket(p.price) !== state.price) return false;
      if (!q) return true;
      var hay = [p.name, p.short, p.summary, p.brand, catName(p.cat), (p.keywords || []).join(' ')];
      if (p.badge && BADGES[p.badge]) hay.push(BADGES[p.badge].label);
      return hay.join(' ').toLowerCase().indexOf(q) > -1;
    });
    out.sort(function (a, b) {
      if (state.sort === 'price-asc') return a.price - b.price;
      if (state.sort === 'price-desc') return b.price - a.price;
      if (state.sort === 'hot') return (b.hot || 0) - (a.hot || 0) || a.rank - b.rank;
      return a.rank - b.rank;
    });
    return out;
  }

  function cardHTML(p) {
    var badge = p.badge && BADGES[p.badge] ? BADGES[p.badge] : null;
    var img = p.image || ('images/fallback/' + p.cat + '.svg');
    var inCm = state.compare.indexOf(p.id) > -1;
    return '<article class="card" data-card="' + p.id + '" data-item-id="' + p.id + '">' +
      '<div class="ph"><a href="#p=' + p.id + '" aria-label="' + esc(p.short) + '">' +
      '<img src="' + img + '" alt="' + esc(p.short) + '" loading="lazy" width="492" height="492"></a>' +
      (badge ? '<span class="badge ' + badge.tone + '">' + esc(badge.label) + '</span>' : '') + '</div>' +
      '<div class="body">' +
      '<a class="name" href="#p=' + p.id + '">' + esc(p.short) + '</a>' +
      '<span class="pros"><b>장점</b> ' + esc(p.summary) + '</span>' +
      '<span class="pricerow"><span class="price">' + won(p.price) + '</span>' +
      (p.listPrice && p.listPrice > p.price ? '<span class="was">' + won(p.listPrice) + '</span>' : '') + '</span>' +
      '<a class="cta" href="' + buyHref(p) + '" target="_blank" rel="sponsored noopener noreferrer"' +
      ' data-item-id="' + p.id + '" data-item-name="' + esc(p.short) + '" data-category="' + esc(catName(p.cat)) + '"' +
      ' data-link-type="' + buyType(p) + '">' + ctaText(p) + '</a>' +
      '<span class="acts"><button type="button" data-detail="' + p.id + '">상세</button>' +
      '<button type="button" data-cmp="' + p.id + '" class="' + (inCm ? 'on' : '') + '">' + (inCm ? '비교 중' : '비교') + '</button></span>' +
      '</div></article>';
  }

  function hotHTML() {
    return P.filter(function (p) { return p.hot; }).sort(function (a, b) { return a.hot - b.hot; })
      .map(function (p) {
        return '<a class="hot-chip" href="#p=' + p.id + '" data-hot="' + p.id + '"><span class="n">' + p.hot + '</span>' +
          '<span class="t">' + esc(p.short) + '</span><span class="p">' + won(p.price) + '</span></a>';
      }).join('');
  }

  function chipsHTML() {
    var c = '<button class="chip' + (state.cat === 'all' && !state.hot ? ' on' : '') + '" data-cat="all" type="button">전체 ' + P.length + '</button>' +
      '<button class="chip chip-hot' + (state.hot ? ' on' : '') + '" data-hotfilter="1" type="button">🔥 급상승 8</button>';
    CATS.forEach(function (cat) {
      c += '<button class="chip' + (state.cat === cat.id ? ' on' : '') + '" data-cat="' + cat.id + '" type="button">' +
        cat.name + '</button>';
    });
    return c;
  }

  function priceHTML() {
    var opts = [['all', '전체'], ['under2', '2만원 이하'], ['2to5', '2~5만원'], ['over5', '5만원+']];
    return opts.map(function (o) {
      return '<button class="chip' + (state.price === o[0] ? ' on' : '') + '" data-price="' + o[0] + '" type="button">' + o[1] + '</button>';
    }).join('');
  }

  function setsHTML() {
    return SETS.map(function (s) {
      var total = s.items.reduce(function (n, id) { var p = byId(id); return n + (p ? p.price : 0); }, 0);
      var names = s.items.map(function (id) { var p = byId(id); return p ? p.short : ''; }).join(' · ');
      return '<div class="set-card"><h3>' + esc(s.name) + ' <span class="fold-hint">' + esc(s.tag) + '</span></h3>' +
        '<p class="why">' + esc(names) + '</p>' +
        '<div class="row"><b>' + won(total) + '</b><button class="go" type="button" data-set="' + s.id + '">구성 보기</button></div></div>';
    }).join('');
  }

  function guidesHTML() {
    return GUIDES.map(function (g) {
      return '<div class="guide-card"><div><div class="g">' + esc(g.title) + '</div><div class="s">' + esc(g.gist) + '</div></div>' +
        '<button type="button" data-guide="' + g.id + '">보기</button></div>';
    }).join('');
  }

  function countHTML(n) {
    var hot = P.filter(function (p) { return p.hot; }).length;
    if (n === P.length) return '<b>' + P.length + '선 전체</b> · 이번 주 급상승 ' + hot + '개 · 실제 판매가 기준';
    return '<b>' + n + '개</b> · 전체 ' + P.length + '선에서 추렸습니다';
  }

  function render() {
    var rows = list();
    $('catChips').innerHTML = chipsHTML();
    $('priceChips').innerHTML = priceHTML();
    $('hotRow').innerHTML = hotHTML();
    $('grid').innerHTML = rows.map(cardHTML).join('');
    $('count').innerHTML = countHTML(rows.length);
    $('empty').hidden = rows.length > 0;
    $('setsGrid').innerHTML = setsHTML();
    $('guideGrid').innerHTML = guidesHTML();
    $('cmbar').hidden = state.compare.length === 0;
    $('cmbar').style.display = state.compare.length ? 'flex' : 'none';
    $('cmCount').textContent = state.compare.length;
  }

  function toast(msg) {
    var t = $('toast'); t.textContent = msg; t.hidden = false;
    clearTimeout(toast._t); toast._t = setTimeout(function () { t.hidden = true; }, 1600);
  }

  function modalHTML(p) {
    if (typeof p === 'string') p = byId(p);
    var badge = p.badge && BADGES[p.badge] ? BADGES[p.badge] : null;
    var set = p.sets && p.sets[0] ? SETS.filter(function (s) { return s.id === p.sets[0]; })[0] : null;
    var h = '<h2 class="m-h">' + esc(p.name) + '</h2><p class="m-sum">' + esc(p.summary) + '</p>' +
      '<img class="m-img" src="' + (p.image || ('images/fallback/' + p.cat + '.svg')) + '" alt="' + esc(p.short) + '" width="492" height="492">' +
      '<div class="m-price"><b>' + won(p.price) + '</b>' + (p.listPrice && p.listPrice > p.price ? '<s>' + won(p.listPrice) + '</s>' : '') + '</div>' +
      '<p class="m-src">' + esc(p.priceSource) + ' · ' + esc(p.shipping) + '</p>' +
      '<p class="m-price-note">' + esc(p.checkedAt || (window.AFFILIATE && window.AFFILIATE.checkedAt) || '2026-12-11') + ' 확인 판매가 · 시점·판매처별 변동 가능</p>' +
      '<a class="m-cta" href="' + buyHref(p) + '" target="_blank" rel="sponsored noopener noreferrer"' +
      ' data-item-id="' + p.id + '" data-item-name="' + esc(p.short) + '" data-category="' + esc(catName(p.cat)) + '"' +
      ' data-link-type="' + buyType(p) + '">' + ctaText(p) + '</a>';
    if (badge) h += '<div class="m-tags"><span class="m-tag">' + esc(badge.label) + '</span></div>';
    if (p.drawback) {
      h += '<div class="m-sec m-caution"><h4>아쉬운 점</h4><p>' + esc(p.drawback) + '</p>' +
        (p.notFor ? '<p class="pm-notfor"><b>이런 분께는 비추천</b> ' + esc(p.notFor) + '</p>' : '') + '</div>';
    }
    h += '<div class="m-sec"><h4>선택 이유</h4><p>' + esc(p.reasons) + '</p></div>';
    h += '<div class="m-sec"><h4>구매 전 체크포인트</h4><ul>' + p.checkpoints.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>';
    h += '<div class="m-sec"><h4>주요 스펙</h4><table class="m-specs">' + p.specs.map(function (s) {
      return '<tr><th>' + esc(s[0]) + '</th><td>' + esc(s[1]) + '</td></tr>';
    }).join('') + '</table></div>';
    if (set) {
      var total = set.items.reduce(function (n, id) { var q = byId(id); return n + (q ? q.price : 0); }, 0);
      h += '<div class="m-sec"><h4>같이 쓰면 좋은 세트</h4><div class="m-set"><b>' + esc(set.name) + '</b>' +
        '<p class="m-src">' + esc(set.why) + '</p><div class="r"><span>' + set.items.length + '개 합계</span><b>' + won(total) + '</b></div>' +
        '<button class="go" type="button" data-set="' + set.id + '">세트 구성 보기</button></div></div>';
    }
    h += '<div class="m-sec"><h4>함께 보면 좋은 상품</h4><div class="m-pair">' + (p.pair || []).map(function (id) {
      var q = byId(id); if (!q) return '';
      return '<button type="button" data-detail="' + q.id + '" style="border:0;background:transparent;padding:0;text-align:left">' +
        '<img src="' + (q.image || ('images/fallback/' + q.cat + '.svg')) + '" alt="' + esc(q.short) + '"><div class="s" style="font-size:11px;color:#6f6a61">' +
        esc(q.short) + '<br>' + won(q.price) + '</div></button>';
    }).join('') + '</div></div>';
    h += '<div class="m-sec"><h4>키워드</h4><div class="m-tags">' + (p.keywords || []).map(function (k) {
      return '<button class="m-tag" type="button" data-kw="' + esc(k) + '">#' + esc(k) + '</button>';
    }).join('') + '</div></div>';
    return h;
  }

  function setHTML(s) {
    var total = s.items.reduce(function (n, id) { var p = byId(id); return n + (p ? p.price : 0); }, 0);
    return '<h2 class="m-h">' + esc(s.name) + '</h2><p class="m-sum">' + esc(s.why) + '</p>' +
      '<p class="m-src">' + s.items.length + '개 합계 <b>' + won(total) + '</b> · 세트는 묶어 파는 상품이 아니라 따로 담아 사는 조합입니다.</p>' +
      s.items.map(function (id) {
        var p = byId(id); if (!p) return '';
        return '<div class="m-set" style="display:flex;gap:9px;align-items:center">' +
          '<img src="' + (p.image || ('images/fallback/' + p.cat + '.svg')) + '" alt="' + esc(p.short) + '" style="width:56px;height:56px;object-fit:cover;border-radius:8px">' +
          '<div style="flex:1"><b style="font-size:12.5px">' + esc(p.short) + '</b><div class="m-src" style="margin:2px 0 0">' + won(p.price) + '</div></div>' +
          '<a class="go" style="text-decoration:none" href="' + buyHref(p) + '" target="_blank" rel="sponsored noopener noreferrer"' +
          ' data-item-id="' + p.id + '" data-item-name="' + esc(p.short) + '" data-category="' + esc(catName(p.cat)) + '"' +
          ' data-link-type="' + buyType(p) + '">보기</a></div>';
      }).join('');
  }

  function guideHTML(g) {
    return '<h2 class="m-h">' + esc(g.title) + '</h2><p class="m-sum">' + esc(g.gist) + '</p>' +
      '<div class="m-sec"><h4>30초 요약</h4><ul>' + g.summary.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ul></div>' +
      g.sections.map(function (s) {
        return '<div class="m-sec"><h4>' + esc(s.h) + '</h4><p>' + esc(s.t) + '</p></div>';
      }).join('') +
      '<button class="go" type="button" data-cat="' + g.cat + '" style="margin-top:12px">' + esc(catName(g.cat)) + ' 6개 보기</button>';
  }

  function cmpHTML() {
    var ps = state.compare.map(byId).filter(Boolean);
    var pics = '<tr class="cmp-pics"><th></th>' + ps.map(function (p) {
      return '<td>' + (p.image ? '<img class="cmp-pic" src="' + esc(p.image) + '" alt="' + esc(p.short) + '" loading="lazy" decoding="async" onerror="this.remove();">' : '') + '</td>';
    }).join('') + '</tr>';
    var rows = [['가격', function (p) { return won(p.price); }],
      ['배지', function (p) { return p.badge && BADGES[p.badge] ? BADGES[p.badge].label : '-'; }],
      ['요약', function (p) { return p.summary; }],
      ['첫 체크포인트', function (p) { return p.checkpoints[0]; }],
      ['출처', function (p) { return p.priceSource; }]];
    return '<h2 class="m-h">나란히 비교</h2>' +
      '<table class="m-specs cmp">' + pics + '<tr><th></th>' + ps.map(function (p) { return '<td><b>' + esc(p.short) + '</b></td>'; }).join('') + '</tr>' +
      rows.map(function (r) {
        return '<tr><th>' + r[0] + '</th>' + ps.map(function (p) { return '<td>' + esc(r[1](p)) + '</td>'; }).join('') + '</tr>';
      }).join('') + '</table>';
  }

  function openSize() { return P.length; }
  function openProduct(id) {
    var p = byId(id); if (!p) return;
    view = 'p'; $('modalBody').innerHTML = modalHTML(p); $('modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function openSet(id) {
    var s = SETS.filter(function (x) { return x.id === id; })[0]; if (!s) return;
    view = 'set'; $('modalBody').innerHTML = setHTML(s); $('modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function openGuide(id) {
    var g = GUIDES.filter(function (x) { return x.id === id; })[0]; if (!g) return;
    view = 'g'; $('modalBody').innerHTML = guideHTML(g); $('modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function openCompare() {
    if (state.compare.length < 2) { toast('2개 이상 담아 주세요'); return; }
    view = 'cmp'; $('modalBody').innerHTML = cmpHTML(); $('modal').hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeModal() { view = null; $('modal').hidden = true; document.body.style.overflow = ''; }

  function toggleCompare(id) {
    var i = state.compare.indexOf(id);
    if (i > -1) state.compare.splice(i, 1);
    else if (state.compare.length >= 3) { toast('비교는 3개까지'); return; }
    else state.compare.push(id);
    render();
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    var el = t.closest ? t : null;
    if (!el) return;
    var c;
    if ((c = t.closest('[data-cat]')) && !c.getAttribute('data-card')) {
      state.cat = c.getAttribute('data-cat'); state.hot = false; closeModal(); render(); gotoGrid(); return;
    }
    if (t.closest('[data-hotfilter]')) {
      state.hot = !state.hot; state.cat = 'all'; render(); gotoGrid(); return;
    }
    if ((c = t.closest('[data-price]'))) { state.price = c.getAttribute('data-price'); render(); return; }
    if ((c = t.closest('[data-detail]'))) { openProduct(c.getAttribute('data-detail')); return; }
    if ((c = t.closest('[data-set]'))) { openSet(c.getAttribute('data-set')); return; }
    if ((c = t.closest('[data-guide]'))) { openGuide(c.getAttribute('data-guide')); return; }
    if ((c = t.closest('[data-cmp]'))) { toggleCompare(c.getAttribute('data-cmp')); return; }
    if ((c = t.closest('[data-kw]'))) {
      state.q = '#' + c.getAttribute('data-kw'); $('search').value = state.q; closeModal(); render(); gotoGrid(); return;
    }
    if (t.closest('.modal-x') || t.id === 'modal') { closeModal(); return; }
    if (t.id === 'cmOpen') { openCompare(); return; }
  });

  /* 첫 화면 비교표·질문 카드에서 분류로 이동 + GA4 이벤트 */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-jump]');
    if (!b) return;
    e.preventDefault();
    state.cat = b.getAttribute('data-jump');
    state.hot = false;
    state.price = 'all';
    state.q = '';
    var s = $('search');
    if (s) s.value = '';
    render();
    gotoGrid();
    if (window.trackEvent) {
      window.trackEvent('guide_pick', { target_cat: state.cat, source: b.getAttribute('data-from') || 'front' });
    }
  }, true);

  function gotoGrid() { var g = $('grid'); if (g && g.scrollIntoView) g.scrollIntoView({ block: 'start' }); }

  $('search').addEventListener('input', function (e) { state.q = e.target.value; render(); });
  $('sort').addEventListener('change', function (e) { state.sort = e.target.value; render(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
  window.addEventListener('hashchange', route);

  function route() {
    var h = location.hash || '';
    if (h.indexOf('#p=') === 0) { openProduct(h.slice(3)); }
    else if (h.indexOf('#set=') === 0) { openSet(h.slice(5)); }
    else if (h.indexOf('#guide=') === 0) { openGuide(h.slice(7)); }
    else if (view) closeModal();
  }

  render();
  route();

  window.__japan30 = {
    state: state, list: list, render: render, byId: byId, view: function () { return view; },
    hotHTML: hotHTML, setsHTML: setsHTML, modalHTML: modalHTML, openProduct: openProduct,
    openSet: openSet, openGuide: openGuide, openCompare: openCompare, toggleCompare: toggleCompare,
    buyHref: buyHref, buyType: buyType, ctaText: ctaText, bucket: bucket, count: countHTML,
    gridHTML: function () { return $('grid').innerHTML; }, openSize: openSize, setHTML: setHTML, guideHTML: guideHTML, cmpHTML: cmpHTML
  };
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
