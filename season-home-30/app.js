/* 시즌 생활가전 30 — app.js
 * 의존성 없음. data/seasons.js → data/products.js → data/guides.js 순서로 읽습니다.
 */
(function () {
  'use strict';

  var PRODUCTS = window.PRODUCTS || [];
  var CATS = window.CATEGORIES || [];
  var GUIDES = window.GUIDES || [];
  var SEASONS = window.SEASONS || [];
  var AFFILIATE = window.AFFILIATE || { mode: 'search-placeholder' };

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var NOW = new Date();
  var MONTH = NOW.getMonth() + 1;
  var AUTO_SEASON = window.seasonForMonth(MONTH);
  var NEXT = window.nextSeasonStart(NOW);

  var byId = {};
  PRODUCTS.forEach(function (p) {
    byId[p.id] = p;
    p._cat = CATS.filter(function (c) { return c.id === p.cat; })[0] || { name: p.cat, icon: 'i-spark' };
    p._h = norm([
      p.name, p.short, p.brand, p.summary, p._cat.name,
      (p.tags || []).join(' '),
      (p.specs || []).map(function (s) { return s[0] + ' ' + s[1]; }).join(' ')
    ].join(' '));
  });

  /* v2: slug·aliases 로도 #p= 딥링크가 열리게 (기존 주소 유지) */
  PRODUCTS.forEach(function (p) {
    if (p.slug && !byId[p.slug]) byId[p.slug] = p;
    (p.aliases || []).forEach(function (a) { if (!byId[a]) byId[a] = p; });
  });

  var state = {
    season: AUTO_SEASON.id,
    preview: false,
    cat: 'all',
    price: 'all',
    sort: 'season',
    q: '',
    compare: []
  };

  var els = {
    grid: $('#grid'),
    empty: $('#empty'),
    count: $('#count'),
    search: $('#search'),
    searchClear: $('#searchClear'),
    catChips: $('#catChips'),
    priceChips: $('#priceChips'),
    sort: $('#sort'),
    guideGrid: $('#guideGrid'),
    seasonGrid: $('#seasonGrid'),
    seasonChips: $('#seasonChips'),
    seasonBanner: $('#seasonBanner'),
    seasonTag: $('#seasonTag'),
    seasonTitle: $('#seasonTitle'),
    seasonText: $('#seasonText'),
    seasonNote: $('#seasonNote'),
    seasonNext: $('#seasonNext'),
    heroKicker: $('#heroKicker'),
    heroTitle: $('#heroTitle'),
    heroSub: $('#heroSub'),
    heroCta: $('#heroCta'),
    heroSeason: $('#heroSeason'),
    heroRange: $('#heroRange'),
    modal: $('#modal'),
    modalBody: $('#modalBody'),
    panel: $('#modal .modal-panel'),
    cmbar: $('#cmbar'),
    cmOpen: $('#cmOpen'),
    cmCount: $('#cmCount'),
    toast: $('#toast'),
    reset: $('#resetFilters')
  };

  var lastFocus = null;
  var closeTimer = null;
  var toastTimer = null;

  /* ── 유틸 ───────────────────────────────────────────── */
  function norm(s) {
    return String(s || '').toLowerCase().replace(/\s+/g, ' ').trim();
  }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }
  function stripTags(s) {
    return String(s || '').replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '');
  }
  function won(n) {
    return Number(n).toLocaleString('ko-KR') + '원';
  }
  function shortWon(n) {
    var man = n / 10000;
    return (man >= 100 ? Math.round(man) : Math.round(man * 10) / 10).toLocaleString('ko-KR') + '만';
  }
  function offPct(p) {
    if (!p.listPrice || p.listPrice <= p.price) return 0;
    return Math.round((1 - p.price / p.listPrice) * 100);
  }
  function ctaLabel() {
    return AFFILIATE.mode === 'partners' ? '쿠팡에서 보기' : '쿠팡에서 찾기';
  }
  /* GA4 coupang_click 이벤트가 읽는 값들 (analytics.js) */
  function itemAttrs(p) {
    return 'data-item-id="' + esc(p.id) + '" data-product-id=\"' + esc(p.id) + '\" data-item-name="' + esc(p.short) + '" data-category="' + esc(p._cat.name) + '"';
  }
  function catName(id) {
    var c = CATS.filter(function (x) { return x.id === id; })[0];
    return c ? c.name : id;
  }
  function guideOf(cat) {
    return GUIDES.filter(function (g) { return g.cat === cat; })[0] || GUIDES[0];
  }
  function priceBucket(n) {
    if (n <= 300000) return 'low';
    if (n <= 1000000) return 'mid';
    return 'high';
  }
  function activeSeason() {
    return window.seasonById(state.season) || AUTO_SEASON;
  }
  function track(name, params) {
    if (typeof window.trackEvent === 'function') window.trackEvent(name, params);
  }

  /* ── 시즌 적용 ──────────────────────────────────────── */
  function applySeason(id, preview) {
    var s = window.seasonById(id);
    if (!s) return;
    state.season = s.id;
    state.preview = !!preview && s.id !== AUTO_SEASON.id;

    if (document.documentElement && document.documentElement.setAttribute) {
      document.documentElement.setAttribute('data-season', s.id);
    }

    // 히어로
    if (els.heroKicker) els.heroKicker.innerHTML = '<svg class="ic ic-14" aria-hidden="true"><use href="#i-spark"/></svg> ' + esc(s.kicker);
    if (els.heroTitle) els.heroTitle.innerHTML = s.title;
    if (els.heroSub) els.heroSub.textContent = s.sub;
    if (els.heroCta) els.heroCta.textContent = s.cta;
    if (els.heroSeason) els.heroSeason.textContent = s.name;
    if (els.heroRange) els.heroRange.textContent = shortWon(minPrice()) + '~' + shortWon(maxPrice()) + '원';

    // 시즌 배너
    if (els.seasonTag) els.seasonTag.textContent = s.banner.tag;
    if (els.seasonTitle) els.seasonTitle.textContent = s.banner.title;
    if (els.seasonText) els.seasonText.textContent = s.banner.text;
    if (els.seasonNote) {
      els.seasonNote.innerHTML = state.preview
        ? '<b>' + esc(s.name) + ' 시즌 미리보기</b> · ' + esc(s.monthsLabel) + '에 자동 적용되는 추천 순서입니다. 지금 보고 있는 30선은 ' + esc(catalogSeasonName()) + ' 팩입니다.'
        : '<b>지금 ' + MONTH + '월</b> · ' + esc(s.name) + ' 시즌이 자동 적용되었습니다. ' + esc(s.summary);
    }
    if (els.seasonNext) {
      els.seasonNext.textContent = '다음 자동 전환 ' + NEXT.date.replace(/-/g, '.') + ' → ' + NEXT.name + ' 시즌 30선';
    }

    // 시즌 칩·타임라인
    renderSeasonChips();
    renderSeasonGrid();

    // 정렬 기본값이 시즌 추천이면 목록도 다시 그립니다
    renderGrid();
    track('season_view', { season: s.id, preview: state.preview ? 'true' : 'false' });
  }

  function catalogSeasonName() {
    var s = PRODUCTS[0] ? window.seasonById(PRODUCTS[0].season) : null;
    return s ? s.name : '겨울';
  }

  function minPrice() {
    return PRODUCTS.reduce(function (m, p) { return Math.min(m, p.price); }, Infinity);
  }
  function maxPrice() {
    return PRODUCTS.reduce(function (m, p) { return Math.max(m, p.price); }, 0);
  }

  function renderSeasonChips() {
    if (!els.seasonChips) return;
    els.seasonChips.innerHTML = SEASONS.map(function (s) {
      var on = s.id === state.season;
      var isNow = s.id === AUTO_SEASON.id;
      return '<button type="button" class="season-chip" data-season-pick="' + s.id + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        '<span class="sc-emoji" aria-hidden="true">' + s.emoji + '</span>' +
        '<span class="sc-label">' + esc(s.name) + '</span>' +
        '<span class="sc-months">' + esc(s.monthsLabel) + '</span>' +
        (isNow ? '<span class="sc-dot" aria-hidden="true"></span>' : '') +
      '</button>';
    }).join('');
  }

  function renderSeasonGrid() {
    if (!els.seasonGrid) return;
    els.seasonGrid.innerHTML = SEASONS.map(function (s) {
      var on = s.id === state.season;
      var isNow = s.id === AUTO_SEASON.id;
      return '<article class="season-card' + (on ? ' is-active' : '') + '" data-season-card="' + s.id + '">' +
        '<div class="sc-head">' +
          '<span class="sc-badge">' + s.emoji + ' ' + esc(s.monthsLabel) + '</span>' +
          (isNow ? '<span class="sc-now">지금 시즌</span>' : '') +
        '</div>' +
        '<h3>' + esc(stripTags(s.title)) + '</h3>' +
        '<ul class="sc-focus">' + s.focus.map(function (f) {
          return '<li><b>' + esc(catName(f.cat)) + '</b> ' + esc(f.line) + '</li>';
        }).join('') + '</ul>' +
        '<p class="sc-nextup"><b>다음에 할 일</b> ' + esc(s.nextUp[0]) + '</p>' +
        '<button type="button" class="btn btn-line btn-sm sc-btn" data-season-pick="' + s.id + '">' +
          (on ? '이 시즌 순서로 보는 중' : s.name + ' 시즌 미리보기') +
        '</button>' +
      '</article>';
    }).join('');
  }

  /* ── 필터·정렬 ──────────────────────────────────────── */
  function matches(p, opt) {
    opt = opt || {};
    var cat = opt.cat !== undefined ? opt.cat : state.cat;
    var price = opt.price !== undefined ? opt.price : state.price;
    var q = opt.q !== undefined ? opt.q : state.q;

    if (cat !== 'all' && p.cat !== cat) return false;
    if (price !== 'all' && priceBucket(p.price) !== price) return false;
    if (q) {
      var tokens = norm(q).split(' ').filter(Boolean);
      for (var i = 0; i < tokens.length; i++) {
        if (p._h.indexOf(tokens[i]) === -1) return false;
      }
    }
    return true;
  }

  function currentList() {
    var list = PRODUCTS.filter(function (p) { return matches(p); });
    var sort = state.sort;
    var s = activeSeason();
    list.sort(function (a, b) {
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'discount') return offPct(b) - offPct(a) || a.rank - b.rank;
      return window.seasonRank(a, s) - window.seasonRank(b, s);
    });
    return list;
  }

  function spotlightCat() {
    return activeSeason().spotlight;
  }

  /* ── 카드 ───────────────────────────────────────────── */
  function cardHTML(p) {
    var off = offPct(p);
    var picked = state.compare.indexOf(p.id) !== -1;
    var focus = p.cat === spotlightCat();
    var img = p.imageReady ? p.image : p.fallback;
    return '' +
      '<article class="card tone-' + p.cat + '" data-card="' + p.id + '">' +
        '<div class="card-visual has-img">' +
          '<span class="rank">#' + (p.rank < 10 ? '0' : '') + p.rank + '</span>' +
          (focus ? '<span class="card-focus">이번 시즌 집중</span>' : '') +
          '<img class="card-img" src="' + esc(img) + '" alt="' + esc(p.short) + '" loading="lazy" decoding="async" width="400" height="300" onerror="this.onerror=null;this.src=\'' + esc(p.fallback) + '\';">' +
        '</div>' +
        '<div class="card-body">' +
          '<span class="card-cat">' + esc(p._cat.name) + '</span>' +
          '<h3 class="card-title"><a class="ttl" href="#p=' + encodeURIComponent(p.id) + '">' + esc(p.short) + '</a></h3>' +
          '<div class="card-pros"><span class="card-pros-lb">장점</span>' +
            '<p class="card-pros-tx">' + esc(p.summary) + '</p></div>' +
          '<div class="card-price">' +
            '<strong>' + won(p.price) + '</strong>' +
            (p.listPrice ? '<span class="was"><s>' + won(p.listPrice) + '</s><span class="off">' + off + '%</span></span>' : '') +
          '</div>' +
          '<div class="card-acts">' +
            '<a class="btn-buy" href="' + esc(p.affiliateUrl) + '" ' + itemAttrs(p) + ' target="_blank" rel="sponsored noopener noreferrer">' + ctaLabel() + '<svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></a>' +
            '<button type="button" class="btn-cmp" data-cmp="' + p.id + '" aria-pressed="' + (picked ? 'true' : 'false') + '" aria-label="' + esc(p.short) + ' 비교함에 담기"><span>' + (picked ? '담김' : '비교') + '</span></button>' +
          '</div>' +
        '</div>' +
      '</article>';
  }

  function renderGrid() {
    var list = currentList();
    if (!els.grid) return;
    els.grid.innerHTML = list.map(cardHTML).join('');
    els.empty.hidden = list.length > 0;
    els.grid.hidden = list.length === 0;

    var active = (state.cat !== 'all' || state.price !== 'all' || state.q) ? true : false;
    els.count.innerHTML = active
      ? '<b>' + list.length + '개</b> 표시 중 · 전체 ' + PRODUCTS.length + '개 · ' + activeSeason().name + ' 추천순'
      : '<b>' + PRODUCTS.length + '개</b> 전체 · ' + activeSeason().name + ' 추천순';

    updateChipCounts();
    syncCompareButtons();
  }

  /* ── 칩 ─────────────────────────────────────────────── */
  function buildChips() {
    if (!els.catChips) return;
    var html = '<button type="button" class="chip" data-cat="all" aria-pressed="true">전체<span class="n">30</span></button>';
    CATS.forEach(function (c) {
      html += '<button type="button" class="chip" data-cat="' + c.id + '" aria-pressed="false">' +
        esc(c.name) + '<span class="n">6</span></button>';
    });
    els.catChips.innerHTML = html;

    var prices = [
      ['all', '전체 가격'],
      ['low', '30만 이하'],
      ['mid', '30~100만'],
      ['high', '100만+']
    ];
    els.priceChips.innerHTML = prices.map(function (p) {
      return '<button type="button" class="chip" data-price="' + p[0] + '" aria-pressed="' + (p[0] === 'all') + '">' +
        p[1] + '<span class="n"></span></button>';
    }).join('');
  }

  function updateChipCounts() {
    $$('#catChips .chip').forEach(function (btn) {
      var cat = btn.getAttribute('data-cat');
      var n = PRODUCTS.filter(function (p) {
        return matches(p, { cat: cat, price: state.price, q: state.q });
      }).length;
      var span = $('.n', btn);
      if (span) span.textContent = n;
      btn.setAttribute('aria-pressed', String(state.cat === cat));
    });

    $$('#priceChips .chip').forEach(function (btn) {
      var price = btn.getAttribute('data-price');
      var n = PRODUCTS.filter(function (p) {
        return matches(p, { cat: state.cat, price: price, q: state.q });
      }).length;
      var span = $('.n', btn);
      if (span) span.textContent = n;
      btn.setAttribute('aria-pressed', String(state.price === price));
    });
  }

  /* ── 비교함 ─────────────────────────────────────────── */
  function syncCompareButtons() {
    $$('[data-cmp]').forEach(function (btn) {
      var id = btn.getAttribute('data-cmp');
      var on = state.compare.indexOf(id) !== -1;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      var label = btn.querySelector('span');
      if (label) label.textContent = on ? '담김' : '비교';
    });
    renderBar();
  }

  function renderBar() {
    var n = state.compare.length;
    if (!els.cmbar) return;
    if (!n) {
      els.cmbar.hidden = true;
      document.body.classList.remove('has-cmbar');
      return;
    }
    els.cmbar.hidden = false;
    document.body.classList.add('has-cmbar');
    els.cmCount.textContent = n;
  }

  function toggleCompare(id) {
    var i = state.compare.indexOf(id);
    if (i !== -1) {
      state.compare.splice(i, 1);
      toast('비교함에서 뺐습니다');
    } else {
      if (state.compare.length >= 3) {
        toast('비교함은 최대 3개까지 담을 수 있습니다');
        return;
      }
      state.compare.push(id);
      toast('비교함에 담았습니다 · ' + state.compare.length + '/3');
    }
    syncCompareButtons();
    if (els.modal.classList.contains('open') && currentView === 'cmp') {
      if (!state.compare.length) { hideModal(); return; }
      els.modalBody.innerHTML = compareHTML();
    }
  }

  function removeCompare(id) {
    var i = state.compare.indexOf(id);
    if (i === -1) return;
    state.compare.splice(i, 1);
    syncCompareButtons();
    if (els.modal.classList.contains('open') && currentView === 'cmp') {
      if (!state.compare.length) { hideModal(); return; }
      els.modalBody.innerHTML = compareHTML();
    }
  }

  /* ── 모달 공통 ──────────────────────────────────────── */
  var currentView = null;

  function showModal(html, view) {
    clearTimeout(closeTimer);
    els.toast.classList.remove('show');
    currentView = view;
    els.modalBody.innerHTML = html;
    els.modalBody.scrollTop = 0;
    els.panel.scrollTop = 0;
    if (!els.modal.classList.contains('open')) {
      els.modal.hidden = false;
      document.body.classList.add('lock');
      if (!els.modal.contains(document.activeElement)) lastFocus = document.activeElement;
      requestAnimationFrame(function () {
        els.modal.classList.add('open');
        try { els.panel.focus({ preventScroll: true }); } catch (e) { els.panel.focus(); }
      });
    }
  }

  function hideModal() {
    if (els.modal.hidden) return;
    currentView = null;
    els.modal.classList.remove('open');
    document.body.classList.remove('lock');
    clearTimeout(closeTimer);
    closeTimer = setTimeout(function () {
      els.modal.hidden = true;
      els.modalBody.innerHTML = '';
    }, 190);
    if (lastFocus && lastFocus.focus) {
      try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
    }
  }

  function closeByUser() {
    if (history.state && history.state.m && history.state.pushed) {
      history.back();
    } else {
      hideModal();
      if (/^#(p|g|cmp|season)/.test(location.hash)) {
        history.replaceState(null, '', location.pathname + location.search);
      }
    }
  }

  function openProduct(id, push) {
    var p = byId[id];
    if (!p) return;
    showModal(productHTML(p), 'p');
    if (push !== false) {
      try { history.pushState({ m: 'p', id: id, pushed: true }, '', '#p=' + encodeURIComponent(id)); } catch (e) {}
    }
  }

  function openGuide(id, push) {
    var g = GUIDES.filter(function (x) { return x.id === id; })[0];
    if (!g) return;
    showModal(guideHTML(g), 'g');
    if (push !== false) {
      try { history.pushState({ m: 'g', id: id, pushed: true }, '', '#g=' + encodeURIComponent(id)); } catch (e) {}
    }
  }

  function openCompare(push) {
    showModal(compareHTML(), 'cmp');
    if (push !== false) {
      try { history.pushState({ m: 'cmp', pushed: true }, '', '#compare'); } catch (e) {}
    }
  }

  /* ── 상품 상세 ──────────────────────────────────────── */
  function productHTML(p) {
    var off = offPct(p);
    var g = guideOf(p.cat);
    var picked = state.compare.indexOf(p.id) !== -1;
    var pairs = (p.pair || []).map(function (id) { return byId[id]; }).filter(Boolean);
    var img = p.imageReady ? p.image : p.fallback;

    return '' +
      '<div class="pm-cat tone-' + p.cat + '">' +
        '<i><svg class="ic" aria-hidden="true"><use href="#' + (p.icon || p._cat.icon) + '"/></svg></i>' +
        esc(p._cat.name) + ' · ' + esc(p.brand) +
      '</div>' +
      '<div class="pm-hero"><img src="' + esc(img) + '" alt="' + esc(p.name) + '" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=\'' + esc(p.fallback) + '\';"></div>' +
      '<h3 class="pm-title" id="modalTitle">' + esc(p.name) + '</h3>' +
      '<p class="pm-summary">' + esc(p.summary) + '</p>' +

      '<div class="pm-pricebox">' +
        '<div class="pm-price"><strong>' + won(p.price) + '</strong>' +
          (p.listPrice ? '<s>' + won(p.listPrice) + '</s><span class="off">' + off + '%</span>' : '') +
        '</div>' +
        '<div class="pm-price-meta"><b>' + esc(p.priceSource) + '</b>' + esc(p.checkedAt) + ' 확인 판매가 · 시점·판매처별 변동 가능</div>' +
      '</div>' +

      (p.drawback ? '<div class="pm-sec pm-caution"><h4>아쉬운 점</h4><p>' + esc(p.drawback) + '</p>' +
        (p.notFor ? '<p class="pm-notfor"><b>이런 분께는 비추천</b> ' + esc(p.notFor) + '</p>' : '') + '</div>' : '') +

      '<div class="pm-sec pm-reason"><h4>선택 이유</h4><p>' + esc(p.reasons) + '</p></div>' +

      '<div class="pm-sec"><h4>구매 전 체크포인트</h4><ul class="pm-checks">' +
        p.checkpoints.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') +
      '</ul></div>' +

      '<div class="pm-sec"><h4>주요 스펙</h4><dl class="pm-specs">' +
        p.specs.map(function (s) {
          return '<div><dt>' + esc(s[0]) + '</dt><dd>' + esc(s[1]) + '</dd></div>';
        }).join('') +
      '</dl></div>' +


      (pairs.length ? '<div class="pm-sec"><h4>같이 맞추면 좋은 조합</h4><div class="pm-pair">' +
        pairs.map(function (q2) {
          return '<button type="button" data-open="' + q2.id + '">' + esc(q2.short) + ' <b>' + won(q2.price) + '</b></button>';
        }).join('') + '</div></div>' : '') +

      '<button type="button" class="pm-guide" data-guide="' + g.id + '">' +
        '<span>「' + esc(g.title) + '」 가이드 보기</span>' +
        '<svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg>' +
      '</button>' +

      '<div class="pm-cta">' +
        '<a class="btn-buy" href="' + esc(p.affiliateUrl) + '" ' + itemAttrs(p) + ' target="_blank" rel="sponsored noopener noreferrer">' + ctaLabel() + '<svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></a>' +
        '<button type="button" class="btn-cmp2" data-cmp="' + p.id + '" aria-pressed="' + (picked ? 'true' : 'false') + '" aria-label="비교함에 담기">' +
          '<svg class="ic" aria-hidden="true"><use href="#i-compare"/></svg>' +
        '</button>' +
      '</div>';
  }

  /* ── 가이드 상세 ────────────────────────────────────── */
  function guideHTML(g) {
    return '' +
      '<div class="gm-head">' +
        '<div class="gm-kicker">구매 전 가이드</div>' +
        '<h3 class="gm-title" id="modalTitle">' + esc(g.title) + '</h3>' +
        '<p class="gm-sub">' + esc(g.subtitle) + '</p>' +
        '<div class="gm-meta">' + esc(catName(g.cat)) + ' · 읽는 시간 ' + esc(g.readTime) + '</div>' +
      '</div>' +
      '<p class="gm-intro">' + esc(g.intro) + '</p>' +
      g.sections.map(function (s) {
        return '<div class="gm-sec"><h4>' + esc(s.h) + '</h4>' +
          s.p.map(function (t) { return '<p>' + esc(t) + '</p>'; }).join('') +
          (s.list ? '<ul>' + s.list.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' : '') +
        '</div>';
      }).join('') +
      '<div class="gm-summary"><b>30초 요약</b><ul>' +
        g.summary.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') +
      '</ul></div>' +
      '<div class="gm-cta"><button type="button" class="btn btn-primary" data-cat="' + g.cat + '">이 분류 6개 장비 보기</button></div>';
  }

  /* ── 비교 상세 ──────────────────────────────────────── */
  function compareHTML() {
    var list = state.compare.map(function (id) { return byId[id]; }).filter(Boolean);
    if (list.length < 1) {
      return '<div class="cmp-empty">비교함이 비어 있습니다.</div>';
    }
    var head = '<thead><tr><th class="cmp-row-h" scope="col">항목</th>' + list.map(function (p) {
      var img = p.imageReady ? p.image : p.fallback;
      return '<th scope="col"><div class="cmp-th tone-' + p.cat + '">' +
        '<img class="cmp-img" src="' + esc(img) + '" alt="' + esc(p.short) + '" loading="lazy" decoding="async" onerror="this.remove();">' +
        '<span class="k">' + esc(p._cat.name) + '</span>' +
        '<span class="n">' + esc(p.short) + '</span>' +
        '<button type="button" data-cmp-remove="' + p.id + '">빼기</button>' +
      '</div></th>';
    }).join('') + '</tr></thead>';

    var rows = '';
    rows += '<tr><th class="cmp-row-h" scope="row">가격</th>' + list.map(function (p) {
      return '<td><div class="cmp-price">' + won(p.price) +
        (p.listPrice ? '<s>' + won(p.listPrice) + '</s>' : '') + '</div></td>';
    }).join('') + '</tr>';

    rows += '<tr><th class="cmp-row-h" scope="row">분류</th>' + list.map(function (p) {
      return '<td>' + esc(p._cat.name) + '</td>';
    }).join('') + '</tr>';

    rows += '<tr><th class="cmp-row-h" scope="row">주요 스펙</th>' + list.map(function (p) {
      return '<td><ul class="cmp-list">' + p.specs.slice(0, 4).map(function (s) {
        return '<li><b>' + esc(s[0]) + '</b> ' + esc(s[1]) + '</li>';
      }).join('') + '</ul></td>';
    }).join('') + '</tr>';

    rows += '<tr><th class="cmp-row-h" scope="row">체크포인트</th>' + list.map(function (p) {
      return '<td><ul class="cmp-list">' + p.checkpoints.slice(0, 3).map(function (c) {
        return '<li>' + esc(c) + '</li>';
      }).join('') + '</ul></td>';
    }).join('') + '</tr>';


    rows += '<tr><th class="cmp-row-h" scope="row">구매</th>' + list.map(function (p) {
      return '<td><a class="cmp-buy" href="' + esc(p.affiliateUrl) + '" ' + itemAttrs(p) + ' target="_blank" rel="sponsored noopener noreferrer">' + ctaLabel() + '<svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg></a></td>';
    }).join('') + '</tr>';

    return '<div class="cmp-head"><h3 id="modalTitle">나란히 비교</h3>' +
      '<p>' + list.length + '개 선택 · 최대 3개까지 담을 수 있습니다</p>' +
      '<button type="button" class="cmp-clear" data-cmclear>비교함 비우기</button></div>' +
      (list.length > 2 ? '<p class="cmp-hint">표를 옆으로 밀면 세 번째 상품까지 볼 수 있습니다.</p>' : '') +
      '<div class="cmp-wrap"><table class="cmp-table">' + head + '<tbody>' + rows + '</tbody></table></div>' +
      '<div class="pm-cta"><button type="button" class="btn btn-primary btn-block" data-close>닫기</button></div>';
  }

  /* ── 이벤트 ─────────────────────────────────────────── */
  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { els.toast.classList.remove('show'); }, 1900);
  }

  function pickSeason(id) {
    var s = window.seasonById(id);
    if (!s) return;
    applySeason(id, s.id !== AUTO_SEASON.id);
    var target = document.getElementById('catalog');
    if (target && target.scrollIntoView) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function bind() {
    // 검색
    var searchTimer = null;
    els.search.addEventListener('input', function () {
      var v = els.search.value;
      els.searchClear.hidden = !v;
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        state.q = v.trim();
        renderGrid();
      }, 90);
    });
    els.search.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && els.search.value) {
        els.search.value = '';
        els.searchClear.hidden = true;
        state.q = '';
        renderGrid();
      }
    });
    els.searchClear.addEventListener('click', function () {
      els.search.value = '';
      els.searchClear.hidden = true;
      state.q = '';
      els.search.focus();
      renderGrid();
    });

    // 분류·가격 칩
    els.catChips.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-cat]');
      if (!btn || btn.hasAttribute('data-open')) return;
      state.cat = btn.getAttribute('data-cat');
      renderGrid();
    });
    els.priceChips.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-price]');
      if (!btn) return;
      state.price = btn.getAttribute('data-price');
      renderGrid();
    });

    // 정렬
    els.sort.addEventListener('change', function () {
      state.sort = els.sort.value;
      renderGrid();
    });

    // 초기화
    els.reset.addEventListener('click', function () {
      state.cat = 'all';
      state.price = 'all';
      state.q = '';
      els.search.value = '';
      els.searchClear.hidden = true;
      renderGrid();
    });

    // 시즌 칩·타임라인
    if (els.seasonChips) {
      els.seasonChips.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-season-pick]');
        if (!btn) return;
        pickSeason(btn.getAttribute('data-season-pick'));
      });
    }
    if (els.seasonGrid) {
      els.seasonGrid.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-season-pick]');
        if (!btn) return;
        pickSeason(btn.getAttribute('data-season-pick'));
      });
    }
    if (els.seasonBanner) {
      els.seasonBanner.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-season-pick]');
        if (!btn) return;
        pickSeason(btn.getAttribute('data-season-pick'));
      });
    }

    // 카드 영역
    els.grid.addEventListener('click', function (e) {
      var cmpBtn = e.target.closest('[data-cmp]');
      if (cmpBtn) {
        e.preventDefault();
        e.stopPropagation();
        toggleCompare(cmpBtn.getAttribute('data-cmp'));
        return;
      }
      var buy = e.target.closest('a.btn-buy');
      if (buy) return;
      var title = e.target.closest('a.ttl');
      if (title) {
        e.preventDefault();
        openProduct(title.getAttribute('href').replace('#p=', ''));
        return;
      }
      var card = e.target.closest('.card');
      if (card) openProduct(card.getAttribute('data-card'));
    });

    // 비교함 바
    els.cmOpen.addEventListener('click', function () {
      if (state.compare.length < 2) {
        toast('2개 이상 담아야 비교할 수 있습니다');
        return;
      }
      openCompare();
    });

    // 모달 닫기
    els.modal.addEventListener('click', function (e) {
      if (e.target.closest('[data-close]')) {
        e.preventDefault();
        closeByUser();
      }
    });

    // 모달 내부 동작
    els.modalBody.addEventListener('click', function (e) {
      var cmpBtn = e.target.closest('[data-cmp]');
      if (cmpBtn) {
        e.preventDefault();
        toggleCompare(cmpBtn.getAttribute('data-cmp'));
        return;
      }
      var rm = e.target.closest('[data-cmp-remove]');
      if (rm) {
        e.preventDefault();
        removeCompare(rm.getAttribute('data-cmp-remove'));
        return;
      }
      if (e.target.closest('[data-cmclear]')) {
        e.preventDefault();
        state.compare = [];
        syncCompareButtons();
        hideModal();
        toast('비교함을 비웠습니다');
        return;
      }
      var g = e.target.closest('[data-guide]');
      if (g) {
        e.preventDefault();
        openGuide(g.getAttribute('data-guide'));
        return;
      }
      var open = e.target.closest('[data-open]');
      if (open) {
        e.preventDefault();
        openProduct(open.getAttribute('data-open'));
        return;
      }
      var catBtn = e.target.closest('[data-cat]');
      if (catBtn) {
        e.preventDefault();
        state.cat = catBtn.getAttribute('data-cat');
        state.price = 'all';
        state.q = '';
        els.search.value = '';
        els.searchClear.hidden = true;
        renderGrid();
        closeByUser();
        var target = document.getElementById('catalog');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    // 가이드 카드
    els.guideGrid.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-guide]');
      if (btn) openGuide(btn.getAttribute('data-guide'));
    });

    // 키보드
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!els.modal.hidden) {
        closeByUser();
      }
    });

    // 모달 포커스 가둠
    els.panel.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab' || els.modal.hidden) return;
      var f = $$('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])', els.panel)
        .filter(function (el) { return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault(); last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault(); first.focus();
      }
    });

    // 뒤로가기
    window.addEventListener('popstate', function (e) {
      var st = e.state;
      if (st && st.m === 'p' && byId[st.id]) {
        openProduct(st.id, false);
      } else if (st && st.m === 'g') {
        openGuide(st.id, false);
      } else if (st && st.m === 'cmp') {
        openCompare(false);
      } else {
        hideModal();
      }
    });

    // 해시로 들어올 때: 상품·가이드·시즌
    window.addEventListener('hashchange', function () {
      var h = location.hash;
      if (h.indexOf('#p=') === 0) {
        var pid = decodeURIComponent(h.slice(3));
        if (byId[pid] && currentView !== 'p') openProduct(pid, false);
      } else if (h.indexOf('#g=') === 0) {
        var gid = decodeURIComponent(h.slice(3));
        if (GUIDES.some(function (g) { return g.id === gid; }) && currentView !== 'g') openGuide(gid, false);
      } else if (h.indexOf('#season=') === 0) {
        pickSeason(decodeURIComponent(h.slice(8)));
      }
    });
  }

  /* ── 가이드 카드 렌더 ───────────────────────────────── */
  function renderGuides() {
    els.guideGrid.innerHTML = GUIDES.map(function (g, i) {
      return '<button type="button" class="guide-card" data-guide="' + g.id + '">' +
        '<span class="guide-no">' + (i + 1) + '</span>' +
        '<span class="guide-txt">' +
          '<strong>' + esc(g.title) + '</strong>' +
          '<span>' + esc(g.subtitle) + '</span>' +
          '<span class="guide-meta">' + esc(catName(g.cat)) + ' · ' + esc(g.readTime) + '</span>' +
        '</span>' +
        '<svg class="ic" aria-hidden="true"><use href="#i-arrow"/></svg>' +
      '</button>';
    }).join('');
  }

  /* 첫 화면 비교표·질문 카드에서 분류로 이동 + GA4 이벤트 */
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-jump]');
    if (!b) return;
    e.preventDefault();
    state.cat = b.getAttribute('data-jump');
    state.price = 'all';
    state.q = '';
    if (els.search) els.search.value = '';
    if (els.searchClear) els.searchClear.hidden = true;
    renderGrid();
    var t = document.getElementById('catalog');
    if (t && t.scrollIntoView) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (window.trackEvent) {
      window.trackEvent('guide_pick', { target_cat: state.cat, source: b.getAttribute('data-from') || 'front' });
    }
  }, true);

  /* ── 시작 ───────────────────────────────────────────── */
  function init() {
    buildChips();
    renderGuides();
    applySeason(AUTO_SEASON.id, false);
    renderGrid();
    bind();

    // 딥링크: #p=id, #g=id, #compare, #season=id
    var h = location.hash;
    if (h.indexOf('#p=') === 0) {
      var pid = decodeURIComponent(h.slice(3));
      if (byId[pid]) {
        openProduct(pid, false);
        try { history.replaceState({ m: 'p', id: pid }, '', h); } catch (e) {}
      }
    } else if (h.indexOf('#g=') === 0) {
      var gid = decodeURIComponent(h.slice(5));
      if (GUIDES.some(function (g) { return g.id === gid; })) {
        openGuide(gid, false);
        try { history.replaceState({ m: 'g', id: gid }, '', h); } catch (e) {}
      }
    } else if (h === '#compare') {
      openCompare(false);
      try { history.replaceState({ m: 'cmp' }, '', h); } catch (e) {}
    } else if (h.indexOf('#season=') === 0) {
      pickSeason(decodeURIComponent(h.slice(8)));
    }
  }

  /* 테스트 훅 (validate.py 가 quickjs 로 확인) */
  window.__season30 = {
    month: MONTH,
    auto: AUTO_SEASON.id,
    next: NEXT,
    applySeason: applySeason,
    state: state,
    list: currentList,
    render: renderGrid,
    openProduct: openProduct,
    openGuide: openGuide,
    openCompare: openCompare,
    toggleCompare: toggleCompare,
    modalHTML: function () { return els.modalBody.innerHTML; },
    barCount: function () { return els.cmCount.textContent; },
    view: function () { return currentView; },
    gridHTML: function () { return els.grid.innerHTML; },
    count: function () { return els.count.innerHTML; },
    banner: function () {
      return {
        tag: els.seasonTag.textContent,
        title: els.seasonTitle.textContent,
        note: els.seasonNote.innerHTML,
        next: els.seasonNext.textContent,
        hero: els.heroTitle.innerHTML,
        season: state.season,
        preview: state.preview
      };
    },
    cards: function () {
      return $$('#seasonGrid [data-season-card]').map(function (el) { return el.getAttribute('data-season-card'); });
    },
    chips: function () {
      return $$('#seasonChips [data-season-pick]').map(function (el) { return el.getAttribute('data-season-pick'); });
    },
    cardsHTML: function () { return els.seasonGrid.innerHTML; },
    chipsHTML: function () { return els.seasonChips.innerHTML; },
    events: function () { return window.__events || []; }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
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
