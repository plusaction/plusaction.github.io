/* 시즌 생활가전 30 — 4계절 자동 전환 데이터
 * 이 파일 하나가 "지금이 어느 시즌인지"와 "그 시즌에 무엇을 먼저 보여줄지"를 정합니다.
 *
 *  · months     : 그 시즌으로 보는 달 (1~12)
 *  · catOrder   : 카탈로그 기본 정렬에서 분류가 놓이는 순서
 *  · spotlight  : 카드에 '이번 시즌 집중' 표시를 붙일 분류
 *  · banner     : 페이지 상단 시즌 배너 문구
 *  · hero       : 첫 화면 제목·부제 (HTML 허용, <span class="hl"> 강조)
 *  · focus      : 분류별 시즌 포인트 (시즌 타임라인에 표시)
 *  · nextUp     : 다음 시즌에 할 일 (타임라인 하단)
 *
 * 30개 상품 팩은 data/packs/{season}.js 에 두고, scripts/season_rollover.py 가
 * 달이 바뀌면 data/products.js 로 복사합니다. 이 파일은 팩과 독립이라
 * 문구만 고쳐도 30선 데이터는 그대로입니다.
 */
(function () {
  'use strict';

  window.SEASONS = [
    {
      id: 'spring',
      name: '봄',
      emoji: '🌸',
      months: [3, 4, 5],
      monthsLabel: '3~5월',
      kicker: '봄 시즌 · 미세먼지와 황사',
      title: '꽃가루와 황사,<br><span class="hl">공기</span>부터 다시 봅니다',
      sub: '공기청정기·로봇청소기·제습기·에어컨 사전 점검. 겨울 장비를 넣어 두고, 봄에 켤 것을 먼저 꺼내는 순서입니다.',
      cta: '봄 시즌 30선 보기',
      banner: {
        tag: '🌸 봄 시즌 (3~5월)',
        title: '3월부터는 공기청정기·청소기가 먼저 옵니다',
        text: '황사·꽃가루·미세먼지가 겹치는 시기입니다. 필터 재고와 제습기·에어컨 사전 점검을 3월 첫 주에 끝내세요.'
      },
      focus: [
        { cat: 'climate', line: '공기청정기 필터 교체, 황사·꽃가루 케어' },
        { cat: 'clean', line: '로봇청소기 — 창문 열어 두는 날의 먼지' },
        { cat: 'laundry', line: '건조기 — 장마 전 필터·호스 점검' },
        { cat: 'kitchen', line: '김치냉장고 비우기, 주방 대정리' },
        { cat: 'heat', line: '전기요·난방기 세척 후 보관' }
      ],
      catOrder: ['climate', 'clean', 'laundry', 'kitchen', 'heat'],
      spotlight: 'climate',
      nextUp: [
        '3월 첫 주: 공기청정기 필터 재고 확인, 제습기 물통 세척',
        '4월: 에어컨 사전 점검 예약(설치 기사 대기 길어짐)',
        '5월: 선풍기·서큘레이터 날개 청소'
      ],
      summary: '봄 30선은 공기와 청소가 앞에 옵니다.'
    },
    {
      id: 'summer',
      name: '여름',
      emoji: '☀️',
      months: [6, 7, 8],
      monthsLabel: '6~8월',
      kicker: '여름 시즌 · 냉방과 제습',
      title: '더위와 습기,<br><span class="hl">제습</span>이 반은 합니다',
      sub: '에어컨·서큘레이터·제습기·제빙기. 같은 30선이라도 여름에는 공기와 주방의 순서가 달라집니다.',
      cta: '여름 시즌 30선 보기',
      banner: {
        tag: '☀️ 여름 시즌 (6~8월)',
        title: '6월부터는 에어컨·제습기·서큘레이터가 먼저입니다',
        text: '장마철 실내 습도가 70%를 넘으면 곰팡이와 냄새가 시작됩니다. 제습기 물통과 에어컨 필터를 6월 전에 확인하세요.'
      },
      focus: [
        { cat: 'climate', line: '에어컨·제습기·서큘레이터 — 냉방과 습도' },
        { cat: 'kitchen', line: '제빙기·식기세척기 — 손님상과 음식 보관' },
        { cat: 'clean', line: '로봇청소기 — 냉방 중에도 쌓이는 먼지' },
        { cat: 'laundry', line: '건조기 — 장마철 실내 건조' },
        { cat: 'heat', line: '온수매트·난방기 보관 전 점검' }
      ],
      catOrder: ['climate', 'kitchen', 'clean', 'laundry', 'heat'],
      spotlight: 'climate',
      nextUp: [
        '6월 전: 에어컨 필터·실외기 청소, 제습기 물통 확인',
        '7월: 제빙기·냉장고 문 패킹 손질',
        '8월 말: 선풍기·서큘레이터 분해 세척 후 보관'
      ],
      summary: '여름 30선은 냉방·제습·주방이 앞에 옵니다.'
    },
    {
      id: 'autumn',
      name: '가을',
      emoji: '🍂',
      months: [9, 10, 11],
      monthsLabel: '9~11월',
      kicker: '가을 시즌 · 김장과 겨울 준비',
      title: '김장과 김치냉장고,<br>겨울 준비는 <span class="hl">10월</span>에',
      sub: '김치냉장고·건조기·가습기 준비. 11월 말부터 가격이 오르는 품목을 10월에 미리 담는 순서입니다.',
      cta: '가을 시즌 30선 보기',
      banner: {
        tag: '🍂 가을 시즌 (9~11월)',
        title: '9월부터는 김치냉장고·건조기·가습기 준비가 먼저입니다',
        text: '김장 전 김치냉장고 용량과 건조기 필터를 확인하고, 가습기는 11월 첫 주에 꺼내 세척하세요.'
      },
      focus: [
        { cat: 'kitchen', line: '김치냉장고·식기세척기 — 김장과 손님상' },
        { cat: 'climate', line: '가습기 세척·필터 준비, 공기청정기 점검' },
        { cat: 'laundry', line: '건조기 — 겨울 빨래 대비' },
        { cat: 'clean', line: '로봇청소기 — 난방 시작 전 먼지' },
        { cat: 'heat', line: '온수매트·전기요 점검' }
      ],
      catOrder: ['kitchen', 'climate', 'laundry', 'clean', 'heat'],
      spotlight: 'kitchen',
      nextUp: [
        '9월: 김치냉장고 용량·문 패킹 확인',
        '10월: 가습기·공기청정기 필터 미리 구매(11월 품절)',
        '11월: 온수매트·전기요 안전 점검 후 사용'
      ],
      summary: '가을 30선은 주방과 겨울 준비가 앞에 옵니다.'
    },
    {
      id: 'winter',
      name: '겨울',
      emoji: '❄️',
      months: [12, 1, 2],
      monthsLabel: '12~2월',
      kicker: '겨울 시즌 · 건조함과 한파',
      title: '건조한 공기와 한파,<br>집이 <span class="hl">먼저</span> 따뜻해야 합니다',
      sub: '가습·청정·난방·건조·청소·주방까지, 12월에 실제로 쓰는 순서로 30가지를 줄 세웠습니다. 접속한 달에 따라 30선의 순서와 추천 문구가 바뀝니다.',
      cta: '겨울 시즌 30선 보기',
      banner: {
        tag: '❄️ 겨울 시즌 (12~2월)',
        title: '지금은 겨울 — 가습기·난방기·건조기가 먼저입니다',
        text: '실내 습도가 40% 아래로 떨어지는 시기입니다. 가습·청정 → 난방 → 빨래 건조 순으로 예산을 배분하세요.'
      },
      focus: [
        { cat: 'climate', line: '가습기·공기청정기 — 건조함과 미세먼지' },
        { cat: 'heat', line: '온풍기·전기요·온수매트 — 난방비 아끼기' },
        { cat: 'laundry', line: '건조기·스타일러 — 실내 건조 대신' },
        { cat: 'clean', line: '로봇·무선청소기 — 연말 대청소' },
        { cat: 'kitchen', line: '식기세척기·음식물처리기 — 김장과 손님상' }
      ],
      catOrder: ['climate', 'heat', 'laundry', 'clean', 'kitchen'],
      spotlight: 'climate',
      nextUp: [
        '12월: 가습기 물통 매일 비우기, 공기청정기 필터 확인',
        '1월: 한파 예보 전 온수매트·전기요 안전 점검',
        '2월: 건조기 필터·물통 청소, 봄 제습기 준비'
      ],
      summary: '겨울 30선은 습도·난방·건조가 앞에 옵니다.'
    }
  ];

  window.SEASON_RULES = {
    updatedAt: '2026-12-10',
    autoApply: '페이지를 열면 그 달의 시즌이 자동 적용됩니다. 상단 시즌 칩으로 다른 계절을 미리 볼 수 있습니다.',
    dailyCheck: '매일 08:30 자동 점검이 달이 바뀌었는지 확인하고, 바뀌었으면 30선 팩을 다음 시즌 것으로 교체합니다.',
    packsDir: 'data/packs/',
    rolloverScript: 'scripts/season_rollover.py'
  };

  /* ── 조회 도우미 ─────────────────────────────────────── */

  window.seasonById = function (id) {
    for (var i = 0; i < window.SEASONS.length; i++) {
      if (window.SEASONS[i].id === id) return window.SEASONS[i];
    }
    return null;
  };

  window.seasonForMonth = function (month) {
    var m = Number(month);
    for (var i = 0; i < window.SEASONS.length; i++) {
      if (window.SEASONS[i].months.indexOf(m) !== -1) return window.SEASONS[i];
    }
    return window.SEASONS[3]; // 겨울
  };

  /* 지금 시즌이 끝나고 다음 시즌이 시작되는 날 (화면 안내용) */
  window.nextSeasonStart = function (now) {
    var d = now ? new Date(now.getTime()) : new Date();
    var month = d.getMonth() + 1;
    var cur = window.seasonForMonth(month);
    var next = null;
    for (var i = 0; i < window.SEASONS.length; i++) {
      var m = window.SEASONS[i].months;
      if (m[0] > month && (!next || m[0] < next.month)) {
        next = { season: window.SEASONS[i], month: m[0], year: d.getFullYear() };
      }
    }
    if (!next) {
      var spring = window.seasonForMonth(3);
      next = { season: spring, month: 3, year: d.getFullYear() + 1 };
    }
    return {
      season: next.season.id,
      name: next.season.name,
      date: next.year + '-' + (next.month < 10 ? '0' : '') + next.month + '-01',
      current: cur.id
    };
  };

  /* 시즌별 정렬 가중치: 분류 순서 → 같은 분류 안에서는 rank */
  window.seasonRank = function (product, season) {
    var s = typeof season === 'string' ? window.seasonById(season) : season;
    if (!s) return product.rank;
    var i = s.catOrder.indexOf(product.cat);
    return (i === -1 ? 99 : i) * 1000 + product.rank;
  };
})();
