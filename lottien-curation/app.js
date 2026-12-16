/* lottien-curation — app.js (의존성 없음) */
(function () {
  'use strict';
  var P = window.PRODUCTS || [];
  var CATS = window.CATEGORIES || [];
  var GUIDES = window.GUIDES || [];
  function siteDate() { var d = (P[0] && P[0].checkedAt) || AFF.checkedAt || ''; return d.replace(/-/g, '.'); }
  var AFF = window.AFFILIATE || { partnerId: 'AF8029035', rate: 0.03, checkedAt: '' };
  var state = { mode: 'all', cat: 'all', price: 'all', q: '', sort: 'curated', compare: [] };
  var view = null;
  var costDays = 10;   /* 상세 모달 '한 달 예상 비용' 기준 하루 사용량 */

  function $(id) { return document.getElementById(id); }
  function won(n) { return String(n || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '원'; }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function byId(id) { for (var i = 0; i < P.length; i++) if (P[i].id === id) return P[i]; return null; }
  function psheet(p) { var m = /약 ([\d,]+)원/.exec((p.specs[2] || [])[1] || ''); return m ? parseInt(m[1].replace(/,/g, ''), 10) : 9e9; }
  /* 스펙 문자열('40매'·'10팩'·'약 25원')을 카드·모달에서 바로 쓸 수 있게 풀어 둔다 */
  function num(s) { var m = String(s || '').replace(/,/g, '').match(/\d+/); return m ? parseInt(m[0], 10) : 0; }
  function spec(p) {
    var s = p.specs || [], sheets = num(s[0] && s[0][1]), packs = num(s[1] && s[1][1]);
    return {
      sheetsTxt: (s[0] && s[0][1]) || '', packsTxt: (s[1] && s[1][1]) || '',
      sheets: sheets, packs: packs, total: sheets * packs,
      perSheetTxt: String((s[2] && s[2][1]) || '').replace(/^약\s*/, ''),
      perSheet: psheet(p)
    };
  }
  function offRate(p) {
    return (p.listPrice && p.listPrice > p.price) ? Math.round((1 - p.price / p.listPrice) * 100) : 0;
  }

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
  /* 가격대 — 가정용은 3만원 아래, 판촉·업소 벌크는 10만원 위로 확실히 갈린다 */
  var PRICE_OPTS = [['all', '전체'], ['u15', '1.5만원 이하'], ['15to3', '1.5~3만원'], ['3to10', '3~10만원'], ['over10', '10만원+ (벌크)']];
  function bucket(n) { return n <= 15000 ? 'u15' : (n <= 30000 ? '15to3' : (n <= 100000 ? '3to10' : 'over10')); }
  /* 용도 구분 — 판촉·업소 벌크 분류(bulk-*)만 벌크로 본다 */
  function isBulk(cat) { return String(cat || '').indexOf('bulk') === 0; }
  function inMode(cat, mode) { return mode === 'all' || (mode === 'bulk') === isBulk(cat); }
  function modeOf(cat) { return isBulk(cat) ? 'bulk' : 'home'; }

  /* ── 핵심 스펙: 상품명·제목·본문에 실제로 적힌 표기만 읽는다(추측 금지) ── */
  function gsmOf(txt) {
    var m, re = /(\d{2,3})\s*(gsm|g)(?![a-zA-Z])/gi;
    while ((m = re.exec(String(txt || '')))) {
      var n = parseInt(m[1], 10);
      if (n >= 25 && n <= 90) return n + (/gsm/i.test(m[2]) ? 'gsm' : 'g');   /* 280g 같은 총 중량은 제외 */
    }
    return '';
  }
  function feat(p) {
    var name = p.name || '', title = p.title || '', rest = (p.reasons || '') + ' ' + (p.summary || '');
    var all = name + ' ' + title + ' ' + rest, gsm = '';
    var src = [name, title, rest];
    for (var i = 0; i < src.length && !gsm; i++) gsm = gsmOf(src[i]);
    return {
      gsm: gsm,
      form: /캡형/.test(all) ? '캡형' : (/리필/.test(all) ? '리필형' : ''),
      flush: /플러셔블/.test(name + ' ' + title) ? '플러셔블' : ''
    };
  }
  function featTxt(p) {
    var f = feat(p);
    return [f.gsm, f.form, f.flush].filter(Boolean).join(' · ');
  }
  /* 팩당(개당) 단가 — 벌크는 300·1,000개 단위라 개당으로 표기 */
  function unit(p) {
    var s = spec(p);
    if (!s.packs) return null;
    var each = /개/.test(s.packsTxt);
    return { label: each ? '개당' : '팩당', n: s.packs, value: Math.round(p.price / s.packs) };
  }

  function list() {
    var q = state.q.trim().toLowerCase().replace(/^#/, '');
    var out = P.filter(function (p) {
      if (!inMode(p.cat, state.mode)) return false;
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

  /* 첫 화면에서 바로 보이는 카드 4개는 즉시 로드(LCP), 나머지는 화면에 가까워질 때 로드 */
  function imgLoad(i) {
    return i < 4 ? 'loading="eager" fetchpriority="high" decoding="async"'
                 : 'loading="lazy" decoding="async"';
  }

  function cardHTML(p, i) {
    var inCm = state.compare.indexOf(p.id) > -1;
    var s = spec(p), off = offRate(p), f = featTxt(p), u = unit(p);
    return '<article class="card" data-card="' + p.id + '">' +
      '<div class="ph"><a href="#p=' + p.id + '" aria-label="' + esc(p.short) + '">' +
      '<img src="' + p.image + '" alt="' + esc(p.short) + '" ' + imgLoad(i) + ' width="492" height="492"></a>' +
      '<span class="badge">' + esc((p.keywords && p.keywords[0]) || catName(p.cat)) + '</span>' +
      (s.perSheetTxt ? '<span class="psheet" title="1매당 단가">매당 ' + esc(s.perSheetTxt) + '</span>' : '') +
      '</div>' +
      '<div class="body">' +
      '<a class="name" href="#p=' + p.id + '">' + esc(p.short) + '</a>' +
      '<span class="pros"><b>장점</b> ' + esc(p.summary) + '</span>' +
      '<span class="pricerow"><span class="price">' + won(p.price) + '</span>' +
      (p.listPrice && p.listPrice > p.price ? '<span class="was">' + won(p.listPrice) + '</span>' : '') +
      (off >= 5 ? '<span class="off">' + off + '%</span>' : '') + '</span>' +
      '<span class="meta">' + esc(s.sheetsTxt) + (s.packsTxt ? ' · ' + esc(s.packsTxt) : '') + (f ? ' · ' + esc(f) : '') + '</span>' +
      (u ? '<span class="unit">' + u.label + ' ' + won(u.value) + '</span>' : '') +
      '<a class="cta" href="' + p.affiliateUrl + '" target="_blank" rel="sponsored noopener noreferrer"' +
      ' data-item-id="' + p.id + '" data-item-name="' + esc(p.short) + '" data-category="' + esc(catName(p.cat)) + '">쿠팡에서 보기</a>' +
      '<span class="acts"><button type="button" data-detail="' + p.id + '">상세</button>' +
      '<button type="button" data-cmp="' + p.id + '" class="' + (inCm ? 'on' : '') + '">' + (inCm ? '비교 중' : '비교') + '</button></span>' +
      '</div></article>';
  }

  /* 용도 구분: 전체 47 / 가정용 29 / 업소·판촉 벌크 18 */
  function modeHTML() {
    var home = P.filter(function (p) { return !isBulk(p.cat); }).length;
    var opts = [['all', '전체', P.length], ['home', '가정용', home], ['bulk', '업소·판촉 벌크', P.length - home]];
    return opts.map(function (o) {
      return '<button type="button" class="mchip' + (state.mode === o[0] ? ' on' : '') + '" data-mode="' + o[0] + '"' +
        ' aria-pressed="' + (state.mode === o[0]) + '">' + o[1] + ' <b>' + o[2] + '</b></button>';
    }).join('');
  }

  function chipsHTML() {
    var scope = P.filter(function (p) { return inMode(p.cat, state.mode); }).length;
    var c = '<span class="chiplabel">분류</span>';
    c += '<button class="chip' + (state.cat === 'all' ? ' on' : '') + '" data-cat="all" type="button">모든 분류 ' + scope + '</button>';
    CATS.forEach(function (cat) {
      if (!inMode(cat.id, state.mode)) return;
      var n = P.filter(function (p) { return p.cat === cat.id; }).length;
      c += '<button class="chip' + (state.cat === cat.id ? ' on' : '') + '" data-cat="' + cat.id + '" type="button">' + esc(cat.name) + ' ' + n + '</button>';
    });
    return c;
  }
  function priceHTML() {
    var c = '<span class="chiplabel">가격</span>';
    return c + PRICE_OPTS.filter(function (o) {
      /* 비어 있는 가격대 칩은 만들지 않는다 */
      return o[0] === 'all' || state.price === o[0] || P.some(function (p) { return bucket(p.price) === o[0]; });
    }).map(function (o) {
      return '<button class="chip' + (state.price === o[0] ? ' on' : '') + '" data-price="' + o[0] + '" type="button">' + o[1] + '</button>';
    }).join('');
  }
  function countHTML(n) {
    if (n === P.length) return '<b>' + P.length + '선 전체</b> · ' + siteDate() + ' 확인 판매가';
    return '<b>' + n + '개</b> · 전체 ' + P.length + '개에서 추렸습니다';
  }

  function render() {
    var rows = list();
    $('modeChips').innerHTML = modeHTML();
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

  /* 하루 사용량 → 한 달(30일) 예상 비용 — 매당 단가 × 일일 매수 × 30일 */
  function costHTML(p, days) {
    var s = spec(p);
    var per = s.total ? p.price / s.total : s.perSheet;   /* 실제 판매가 ÷ 총 매수(반올림 없는 값) */
    var sheets = days * 30, cost = Math.round(per * sheets);
    var perTxt = (Math.round(per * 10) / 10);
    return '<b class="cost-lead">하루 ' + days + '장이면 한 달 약 ' + won(cost) + '</b>' +
      '<span class="cost-sub">' + days + '장 × 30일 = ' + sheets + '장 · 매당 ' + perTxt + '원 기준 · 배송비 제외</span>';
  }
  function featHTML(p) {
    var f = feat(p), u = unit(p);
    var chips = [f.gsm, f.form, f.flush].filter(Boolean);
    if (!chips.length && !u) return '';
    return '<div class="m-feat">' + chips.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') +
      (u ? '<b>' + u.label + ' ' + won(u.value) + '</b>' : '') + '</div>';
  }

  function modalHTML(p) {
    var s = spec(p), off = offRate(p), inCm = state.compare.indexOf(p.id) > -1;
    var rest = (p.specs || []).slice(3);
    return '<div class="m-head">' +
      '<div class="m-media"><img src="' + p.image + '" alt="' + esc(p.short) + '" width="492" height="492"></div>' +
      '<div class="m-info">' +
      '<span class="m-badge">' + esc(catName(p.cat)) + '</span>' +
      '<h2 class="m-h pm-title">' + esc(p.name) + '</h2>' +
      '<p class="m-sum">' + esc(p.summary) + '</p>' +
      '<div class="m-price"><b>' + won(p.price) + '</b>' +
      (p.listPrice > p.price ? '<s>' + won(p.listPrice) + '</s>' : '') +
      (off >= 5 ? '<span class="off">' + off + '%</span>' : '') + '</div>' +
      '<p class="m-src">' + esc(p.priceSource) + '</p>' +
      '<p class="m-price-note">' + (p.checkedAt || AFF.checkedAt) + ' 확인 판매가 · 시점·판매처별 변동 가능 · ' + esc(p.shipping) + '</p>' +
      '</div></div>' +
      '<div class="m-tiles">' +
      '<div class="m-tile"><span>매수</span><b>' + esc(s.sheetsTxt) + '</b></div>' +
      '<div class="m-tile"><span>구성</span><b>' + esc(s.packsTxt) + '</b></div>' +
      '<div class="m-tile"><span>총 매수</span><b>' + (s.total ? won(s.total).replace('원', '매') : '-') + '</b></div>' +
      '<div class="m-tile hl"><span>매당 단가</span><b>' + (s.perSheetTxt || '-') + '</b></div>' +
      '</div>' +
      featHTML(p) +
      '<a class="m-cta" href="' + p.affiliateUrl + '" target="_blank" rel="sponsored noopener noreferrer"' +
      ' data-item-id="' + p.id + '" data-item-name="' + esc(p.short) + '" data-category="' + esc(catName(p.cat)) + '">쿠팡에서 보기</a>' +
      '<div class="m-actions">' +
      '<button type="button" data-copy="' + p.id + '">링크 복사</button>' +
      '<button type="button" data-cmp="' + p.id + '" class="' + (inCm ? 'on' : '') + '">' + (inCm ? '비교에서 빼기' : '비교에 담기') + '</button>' +
      '</div>' +
      '<div class="m-sec m-cost"><h4>하루 사용량으로 보는 한 달 예상 비용</h4>' +
      '<div class="cost-days">' + [5, 10, 20].map(function (d) {
        return '<button type="button" data-days="' + d + '" data-pid="' + p.id + '" class="' + (d === costDays ? 'on' : '') + '" aria-pressed="' + (d === costDays) + '">하루 ' + d + '장</button>';
      }).join('') + '</div>' +
      '<div class="cost-box" id="costBox">' + costHTML(p, costDays) + '</div></div>' +
      '<div class="m-sec m-caution"><h4>아쉬운 점</h4><p>' + esc(p.drawback) + '</p><p class="pm-notfor"><b>이런 분께는 비추천</b> ' + esc(p.notFor) + '</p></div>' +
      '<div class="m-sec"><h4>선정 이유</h4><p>' + esc(p.reasons) + '</p></div>' +
      '<div class="m-sec"><h4>구매 전 체크포인트</h4><ul>' + p.checkpoints.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="m-sec"><h4>상품 정보</h4><table class="m-specs">' + p.specs.slice(0, 3).map(function (x) {
        return '<tr><th>' + esc(x[0]) + '</th><td>' + esc(x[1]) + '</td></tr>';
      }).concat(rest.map(function (x) { return '<tr><th>' + esc(x[0]) + '</th><td>' + esc(x[1]) + '</td></tr>'; })).join('') + '</table></div>' +
      '<div class="m-sec"><h4>함께 보면 좋은 상품</h4><div class="m-pair">' + (p.pair || []).map(function (id) {
        var q = byId(id); if (!q) return '';
        return '<button type="button" data-detail="' + q.id + '"><img src="' + q.image + '" alt="' + esc(q.short) +
          '" width="492" height="492" loading="lazy" decoding="async"><span>' + esc(q.short) + '<br>' + won(q.price) + '</span></button>';
      }).join('') + '</div></div>';
  }

  function cmpHTML() {
    var ps = state.compare.map(byId).filter(Boolean);
    var pics = '<tr class="cmp-pics"><th></th>' + ps.map(function (p) {
      return '<td>' + (p.image ? '<img class="cmp-pic" src="' + esc(p.image) + '" alt="' + esc(p.short) +
        '" width="492" height="492" loading="lazy" decoding="async" onerror="this.remove();">' : '') + '</td>';
    }).join('') + '</tr>';
    var rows = [
      ['확인 판매가', function (p) { return won(p.price); }],
      ['핵심 스펙', function (p) { return featTxt(p) || '-'; }],
      ['요약', function (p) { return p.summary; }],
      ['아쉬운 점', function (p) { return p.drawback; }],
      ['구성·단가', function (p) {
        var u = unit(p);
        return p.specs[1][1] + ' · ' + p.specs[2][1] + (u ? ' · ' + u.label + ' ' + won(u.value) : '');
      }],
      ['첫 체크포인트', function (p) { return p.checkpoints[0]; }]
    ];
    /* 맨 아래 행에서 바로 쿠팡으로 나간다(analytics.js 가 data-item-id 클릭을 추적) */
    var buys = '<tr class="cmp-buy"><th>구매</th>' + ps.map(function (p) {
      return '<td><a class="cmp-cta" href="' + p.affiliateUrl + '" target="_blank" rel="sponsored noopener noreferrer"' +
        ' data-item-id="' + p.id + '" data-product-id="' + p.id + '" data-item-name="' + esc(p.short) + '"' +
        ' data-category="' + esc(catName(p.cat)) + '">쿠팡에서 보기</a></td>';
    }).join('') + '</tr>';
    return '<h2 class="m-h">나란히 비교</h2><table class="m-specs cmp">' + pics + '<tr><th></th>' +
      ps.map(function (p) { return '<td><b>' + esc(p.short) + '</b></td>'; }).join('') + '</tr>' +
      rows.map(function (r) {
        return '<tr><th>' + r[0] + '</th>' + ps.map(function (p) { return '<td>' + esc(r[1](p)) + '</td>'; }).join('') + '</tr>';
      }).join('') + buys + '</table>';
  }

  function openProduct(id) { var p = byId(id); if (!p) return; view = 'p'; $('modalBody').innerHTML = modalHTML(p); $('modal').hidden = false; document.body.style.overflow = 'hidden'; }
  function refreshModal(p) { if (view === 'p' && $('modal') && !$('modal').hidden) $('modalBody').innerHTML = modalHTML(p); }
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
      render(); refreshModal(byId(id)); return;
    }
    /* 하루 사용량 프리셋 — 비용 숫자와 버튼 상태만 갈아 끼운다(모달 스크롤 유지) */
    if ((c = t.closest('[data-days]'))) {
      var dp = byId(c.getAttribute('data-pid'));
      costDays = parseInt(c.getAttribute('data-days'), 10) || 10;
      var box = $('costBox');
      if (box && dp) box.innerHTML = costHTML(dp, costDays);
      var btns = c.parentNode ? c.parentNode.querySelectorAll('[data-days]') : [];
      for (var bi = 0; bi < btns.length; bi++) {
        btns[bi].className = btns[bi].getAttribute('data-days') === String(costDays) ? 'on' : '';
        btns[bi].setAttribute('aria-pressed', btns[bi].getAttribute('data-days') === String(costDays));
      }
      return;
    }
    /* 상품 링크 복사 — 공유·메모용 딥링크(#p=slugs) */
    if ((c = t.closest('[data-copy]'))) {
      var cid = c.getAttribute('data-copy');
      var url = location.href.split('#')[0] + '#p=' + encodeURIComponent(cid);
      var done = function () { toast('상품 링크를 복사했습니다'); };
      var fail = function () { toast('주소창의 #p= 링크를 복사해 주세요'); };
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, fail);
        else fail();
      } catch (err) { fail(); }
      return;
    }
    if (t.closest('.modal-x') || t.id === 'modal') { closeModal(); return; }
    if (t.id === 'cmOpen') { openCompare(); return; }
    if (t.id === 'cmClear') { state.compare = []; render(); return; }
  });

  // 용도 구분 · 분류 칩 · 가격 칩 · 비교표/질문 카드 이동
  document.addEventListener('click', function (e) {
    var t = e.target; if (!t.closest) return;
    var mc = t.closest('[data-mode]');
    if (mc) {
      state.mode = mc.getAttribute('data-mode');
      /* 고른 분류가 새 용도에 없으면 전체로 되돌린다 */
      if (state.cat !== 'all' && !inMode(state.cat, state.mode)) state.cat = 'all';
      render(); scrollToGrid(); return;
    }
    var chip = t.closest('button.chip[data-cat]');
    if (chip) {
      state.cat = chip.getAttribute('data-cat'); setSearch('', true); var s = $('search'); if (s) s.value = '';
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
      state.cat = jp.getAttribute('data-jump'); state.mode = modeOf(state.cat); state.price = 'all'; setSearch('', true);
      var s2 = $('search'); if (s2) s2.value = '';
      render(); scrollToGrid();
      if (window.trackEvent) window.trackEvent('guide_pick', { target_cat: state.cat, source: jp.getAttribute('data-from') || 'question' });
    }
  }, true);

  function scrollToGrid() { var g = $('grid'); if (g && g.scrollIntoView) g.scrollIntoView({ block: 'start' }); }

  /* ── 외부 유입 딥링크: ?cat=·?sort=·?price=·?mode=·?q= (잘못된 값은 기본값으로) ── */
  function initFromUrl() {
    var sp = null;
    try { sp = new URLSearchParams(location.search || ''); } catch (e) { return; }
    if (!sp) return;
    var cat = sp.get('cat'), mode = sp.get('mode'), price = sp.get('price'), sort = sp.get('sort'), q = sp.get('q');
    var okCat = false;
    for (var i = 0; i < CATS.length; i++) if (CATS[i].id === cat) okCat = true;
    if (sort && /^(curated|price-asc|price-desc|psheet)$/.test(sort)) {
      state.sort = sort;
      var sel = $('sort'); if (sel) sel.value = sort;
    }
    if (price) {
      for (var j = 0; j < PRICE_OPTS.length; j++) {
        if (PRICE_OPTS[j][0] === price && P.some(function (p) { return bucket(p.price) === price; })) state.price = price;
      }
    }
    if (okCat) state.cat = cat;
    if (mode === 'all' || mode === 'home' || mode === 'bulk') state.mode = mode;
    else if (okCat) state.mode = modeOf(cat);
    if (state.cat !== 'all' && !inMode(state.cat, state.mode)) state.cat = 'all';
    if (q) { state.q = q.slice(0, 60); var s = $('search'); if (s) s.value = state.q; }
  }

  /* 검색은 120ms 디바운스 — 타이핑 중 47개 카드를 매 글자마다 다시 그리지 않는다 */
  var searchT = null;
  function setSearch(v, now) {
    if (searchT) { clearTimeout(searchT); searchT = null; }
    if (now) { state.q = v; return; }
    searchT = setTimeout(function () { searchT = null; state.q = v; render(); }, 120);
  }
  $('search').addEventListener('input', function (e) { setSearch(e.target.value, false); });
  $('search').addEventListener('search', function (e) { setSearch(e.target.value, true); render(); });
  $('search').addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); setSearch(e.target.value, true); render(); }
  });
  $('sort').addEventListener('change', function (e) { state.sort = e.target.value; render(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeModal(); });
  window.addEventListener('hashchange', route);
  function route() { var h = location.hash || ''; if (h.indexOf('#p=') === 0) openProduct(h.slice(3)); else if (view) closeModal(); }

  initFromUrl();
  render(); route();

  /* 상단 필터 바 고정 표시 + '맨 위로' 버튼 */
  var tb = $('toolbar'), toTop = $('toTop'), ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      if (tb) tb.classList.toggle('stuck', tb.getBoundingClientRect().top <= 55);
      if (toTop) toTop.classList.toggle('on', window.pageYOffset > 800);
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  if (toTop) toTop.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  onScroll();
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
