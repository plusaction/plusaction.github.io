/* 시즌 생활가전 50 — 시즌별 우선순위 데이터
 * 2026-12-14 겨울 특화 개편. 50선은 겨울(가습·매트·온풍·건조·욕실) 품목으로 고정이고,
 * 이 파일은 지금이 어느 시즌인지에 따라 배너·추천 문구·정렬 우선순위를 정합니다.
 *
 *  · months     : 그 시즌으로 보는 달 (1~12)
 *  · catOrder   : 카탈로그 기본 정렬에서 분류가 놓이는 순서
 *  · spotlight  : 카드에 '이번 시즌 집중' 표시를 붙일 분류
 *  · banner     : 페이지 상단 시즌 배너 문구
 *  · focus      : 분류별 시즌 포인트 (시즌 타임라인에 표시)
 *  · nextUp     : 다음 시즌에 할 일 (타임라인 하단)
 */
(function () {
  'use strict';

  window.SEASONS = [
  {
    "id": "spring",
    "name": "봄",
    "emoji": "🌸",
    "months": [
      3,
      4,
      5
    ],
    "monthsLabel": "3~5월",
    "kicker": "봄 시즌 · 겨울 장비 정리",
    "title": "겨울 장비를 씻어 넣고,<br><span class=\"hl\">다음 겨울</span>을 준비합니다",
    "sub": "가습기·매트·난방기를 세척해 보관하고, 건조기·이불건조는 그대로 씁니다. 50선은 겨울 품목 그대로, 우선순위만 정리 순서로 바뀝니다.",
    "cta": "봄 시즌 순서 보기",
    "banner": {
      "tag": "🌸 봄 시즌 (3~5월)",
      "title": "3월부터는 겨울 장비 세척·보관이 먼저입니다",
      "text": "가습기 석회 세척, 전기매트 접지선 점검, 온풍기 먼지 제거를 3월 첫 주에 끝내세요. 건조기와 이불건조는 황사철에도 그대로 씁니다."
    },
    "focus": [
      {
        "cat": "humid",
        "line": "물통·석회 세척 후 완전 건조"
      },
      {
        "cat": "heater",
        "line": "먼지 털고 코드 확인 후 보관"
      },
      {
        "cat": "mat",
        "line": "말려서 보관, 접지선 점검"
      },
      {
        "cat": "dry",
        "line": "황사·장마 전 필터 점검"
      },
      {
        "cat": "bath",
        "line": "물기 제거 후 보관"
      }
    ],
    "catOrder": [
      "humid",
      "heater",
      "mat",
      "dry",
      "bath"
    ],
    "spotlight": "humid",
    "nextUp": [
      "3월 첫 주: 가습기 세척 후 완전 건조, 매트 접지선 점검",
      "4월: 온풍기·히터 먼지 제거, 보관 전 코드 확인",
      "5월: 건조기 필터·호스 점검, 이불건조 노즐 세척"
    ],
    "summary": "봄 50선은 겨울 장비를 씻어 넣는 순서입니다."
  },
  {
    "id": "summer",
    "name": "여름",
    "emoji": "☀️",
    "months": [
      6,
      7,
      8
    ],
    "monthsLabel": "6~8월",
    "kicker": "여름 시즌 · 점검과 재고",
    "title": "겨울 장비는 <span class=\"hl\">점검</span>하고,<br>11월 가격을 미리 봅니다",
    "sub": "가습기 필터·매트 열선·난방기 코드를 점검하고, 11월에 오르는 겨울 품목을 미리 담아 두는 시기입니다.",
    "cta": "여름 시즌 순서 보기",
    "banner": {
      "tag": "☀️ 여름 시즌 (6~8월)",
      "title": "6월부터는 겨울 장비 점검·재고 확인 차례입니다",
      "text": "가습기 필터, 매트 열선·어댑터, 온풍기 코드 상태를 확인해 두세요. 11월부터 가습기·매트 인기 모델이 품절되기 시작합니다."
    },
    "focus": [
      {
        "cat": "dry",
        "line": "장마철 실내 건조"
      },
      {
        "cat": "humid",
        "line": "필터·물통 재고, 11월 대비"
      },
      {
        "cat": "mat",
        "line": "열선·어댑터 보관 상태 점검"
      },
      {
        "cat": "heater",
        "line": "코드·필터 청소"
      },
      {
        "cat": "bath",
        "line": "습기 제거 후 보관"
      }
    ],
    "catOrder": [
      "dry",
      "humid",
      "mat",
      "heater",
      "bath"
    ],
    "spotlight": "dry",
    "nextUp": [
      "6월: 건조기 필터·물통, 장마 대비",
      "7월: 가습기 필터 재고, 11월 특가 알림 맞추기",
      "8월: 매트·난방기 보관 상태 확인"
    ],
    "summary": "여름 50선은 건조기와 겨울 장비 점검이 앞입니다."
  },
  {
    "id": "autumn",
    "name": "가을",
    "emoji": "🍂",
    "months": [
      9,
      10,
      11
    ],
    "monthsLabel": "9~11월",
    "kicker": "가을 시즌 · 겨울 준비",
    "title": "겨울 장비는 <span class=\"hl\">11월</span>에 꺼냅니다",
    "sub": "가습기·매트·온풍기를 꺼내 시험 가동하고, 11월 말부터 오르는 가격 전에 담는 순서입니다.",
    "cta": "가을 시즌 순서 보기",
    "banner": {
      "tag": "🍂 가을 시즌 (9~11월)",
      "title": "9월부터는 가습기·매트·온풍기 준비가 먼저입니다",
      "text": "가습기를 꺼내 세척하고 매트 접지·어댑터를 확인하세요. 11월부터 인기 모델이 품절되고 가격이 오릅니다."
    },
    "focus": [
      {
        "cat": "humid",
        "line": "세척·필터 준비"
      },
      {
        "cat": "mat",
        "line": "열선·어댑터 점검"
      },
      {
        "cat": "heater",
        "line": "시험 가동, 라디에이터 청소"
      },
      {
        "cat": "bath",
        "line": "설치 전 벽·콘센트 확인"
      },
      {
        "cat": "dry",
        "line": "겨울 빨래 대비"
      }
    ],
    "catOrder": [
      "humid",
      "mat",
      "heater",
      "bath",
      "dry"
    ],
    "spotlight": "humid",
    "nextUp": [
      "9월: 가습기 물통·석회 세척, 필터 재고",
      "10월: 매트·온풍기 시험 가동, 예비 필터 구매",
      "11월: 욕실난방 설치, 손난로·풋워머 준비"
    ],
    "summary": "가을 50선은 겨울 장비 준비가 앞입니다."
  },
  {
    "id": "winter",
    "name": "겨울",
    "emoji": "❄️",
    "months": [
      12,
      1,
      2
    ],
    "monthsLabel": "12~2월",
    "kicker": "겨울 시즌 · 건조함과 한파",
    "title": "건조한 공기와 한파,<br>집이 <span class=\"hl\">먼저</span> 따뜻해야 합니다",
    "sub": "가습·매트·온풍·건조·욕실난방까지, 12월에 실제로 켜는 순서로 50가지를 줄 세웠습니다. 5개 분류 모두 겨울 품목입니다.",
    "cta": "겨울 시즌 50선 보기",
    "banner": {
      "tag": "❄️ 겨울 시즌 (12~2월)",
      "title": "지금은 겨울 — 가열식 가습기·카본매트·온풍기가 먼저입니다",
      "text": "실내 습도가 40% 아래로 떨어지고 새벽 기온이 영하로 내려갑니다. 가습 → 매트(몸 난방) → 온풍기(공간) → 빨래·이불 건조 → 욕실·방한 순으로 예산을 배분하세요."
    },
    "focus": [
      {
        "cat": "humid",
        "line": "마른 공기부터 — 끓인 물·넓은 물통"
      },
      {
        "cat": "mat",
        "line": "침실 난방비 아끼기 — 이불 속부터"
      },
      {
        "cat": "heater",
        "line": "문 닫은 방 데우기 — PTC·카본·라디에이터"
      },
      {
        "cat": "dry",
        "line": "실내 건조 대신 — 빨래·이불·신발"
      },
      {
        "cat": "bath",
        "line": "샤워실과 손끝 — 욕실 온풍기·손난로"
      }
    ],
    "catOrder": [
      "humid",
      "mat",
      "heater",
      "dry",
      "bath"
    ],
    "spotlight": "humid",
    "nextUp": [
      "12월: 가습기 물통 매일 비우기, 매트 접지 콘센트 확인",
      "1월: 한파 예보 전 온풍기·콘센트 점검, 욕실 온풍기 시험",
      "2월: 건조기 필터 청소, 가습기 석회 세척 후 보관 준비"
    ],
    "summary": "겨울 50선은 가습·매트·온풍·건조·욕실 순입니다."
  }
];

  window.SEASON_RULES = {
    updatedAt: '2026-12-14',
    autoApply: '페이지를 열면 그 달의 시즌이 자동 적용됩니다. 상단 시즌 칩으로 다른 계절의 우선순위를 미리 볼 수 있습니다.',
    dailyCheck: '매일 08:30 자동 점검이 달이 바뀌었는지 확인하고, 배너·정렬 우선순위를 그 달 기준으로 바꿉니다.',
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
