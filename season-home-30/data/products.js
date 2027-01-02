/* active-pack: winter · synced 2026-12-14 by scripts/season_rollover.py — 직접 고치지 말고 data/packs/winter.js 를 고치세요. */
/* 시즌 생활가전 50 — 겨울(12~2월) 전용 팩
 * ─────────────────────────────────────────────────────────────
 * 2026-12-14 겨울 특화 전면 개편. 5개 분류 모두 겨울 품목으로만 구성합니다.
 *   humid  가열식·대용량 가습기 / mat  카본매트·전기요·온수매트
 *   heater 온풍기·히터·전기난로   / dry  건조기·의류관리·침구건조
 *   bath   욕실난방·방한 소형가전
 * scripts/season_rollover.py 가 이 팩을 data/products.js 로 복사합니다.
 * 가격은 2027-01-02 쿠팡 판매가(쿠팡 파트너스 기준)이며 affiliateUrl 은
 * 쿠팡 파트너스 단축 링크(https://link.coupang.com/a/..., ID AF8029035)입니다.
 */
(function () {
  'use strict';

  window.AFFILIATE = {
    mode: 'partners',
    partnersId: 'AF8029035',
    note: '쿠팡 파트너스 단축 링크(AF8029035)입니다. 링크를 누르면 쿠팡으로 이동하고, 구매가 확정되면 일정액의 수수료를 받습니다.'
  };

  window.CATEGORIES = [
  {
    "id": "humid",
    "name": "가열식·대용량 가습기",
    "icon": "i-air",
    "blurb": "끓인 물·넓은 물통 — 마른 공기를 채우는 쪽"
  },
  {
    "id": "mat",
    "name": "카본매트·전기요·온수매트",
    "icon": "i-heat",
    "blurb": "몸을 데우는 난방 — 이불 속부터"
  },
  {
    "id": "heater",
    "name": "온풍기·히터·전기난로",
    "icon": "i-heat",
    "blurb": "공간을 데우는 난방 — PTC·카본·라디에이터"
  },
  {
    "id": "dry",
    "name": "건조기·의류관리·침구건조",
    "icon": "i-dry",
    "blurb": "실내 건조 대신 — 빨래·외투·이불"
  },
  {
    "id": "bath",
    "name": "욕실난방·방한 소형가전",
    "icon": "i-spark",
    "blurb": "샤워실과 손끝·발끝 — 작은 난방"
  }
];

  window.PRODUCTS = [
  {
    "id": "lg-hydrotower-26",
    "icon": "i-air",
    "rank": 1,
    "cat": "humid",
    "brand": "LG전자",
    "name": "LG 퓨리케어 오브제컬렉션 하이드로타워 가습기 HY706RSUABM (26년형)",
    "short": "퓨리케어 하이드로타워",
    "summary": "26년형 프리미엄 가습기 + 급수비커",
    "price": 1194000,
    "listPrice": 1578000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "HY706RSUABM (26년형)"
      ],
      [
        "구성",
        "본체 + 급수비커 + 무빙휠"
      ],
      [
        "설치",
        "방문설치"
      ],
      [
        "색상",
        "카밍베이지"
      ]
    ],
    "reasons": "2026년 LG 퓨리케어 가습 라인의 상위 모델입니다. 급수비커와 무빙휠이 세트로 오고 방문설치까지 포함돼, 물통을 들고 화장실을 오가는 번거로움을 줄이려는 분에게 맞습니다.",
    "checkpoints": [
      "급수비커·무빙휠이 세트에 포함된 구성인지 확인하세요. 본체 단품과 가격이 다릅니다.",
      "필터·살균 소모품 주기와 가격을 1년 비용으로 계산하세요.",
      "방문설치 지역 여부와 배송 일정을 주문 전에 확인하세요.",
      "가습량(ml/h)과 적용 면적을 상품 페이지에서 확인해 방 크기와 맞는지 보세요."
    ],
    "tags": [
      "LG퓨리케어",
      "하이드로타워",
      "가습기",
      "26년형",
      "방문설치"
    ],
    "pair": [
      "winix-wju350",
      "dyson-am10"
    ],
    "image": "images/products/lg-hydrotower-26.jpg",
    "affiliateUrl": "https://link.coupang.com/a/jnSlhfIANg",
    "searchQuery": "LG 퓨리케어 하이드로타워 HY706RSUABM",
    "drawback": "본체가 크고 무거워 좁은 방에서는 자리를 많이 차지하며, 필터·살균 소모품비가 따로 듭니다.",
    "notFor": "원룸·좁은 방, 30만원 이하 가습기를 찾는 분",
    "season": "winter",
    "affiliateType": "partners",
    "imageReady": true,
    "fallback": "images/fallback/climate.svg"
  },
  {
    "id": "dyson-am10",
    "aliases": [
      "dyson-am10"
    ],
    "slug": "dyson-humidify-cool-ph2",
    "icon": "i-air",
    "rank": 2,
    "cat": "humid",
    "brand": "다이슨",
    "name": "다이슨 휴미디파이 쿨 가습 공기청정기 (PH2, 544583-01)",
    "short": "다이슨 휴미디파이 PH2",
    "summary": "가습·청정·선풍을 한 대로, 흰 가루 없는 기화 가습",
    "price": 853610,
    "listPrice": 1290000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "544583-01 (PH2)"
      ],
      [
        "기능",
        "가습 + 공기청정 + 선풍"
      ],
      [
        "가습방식",
        "기화식 (UV-C 살균)"
      ],
      [
        "색상",
        "화이트 + 골드"
      ],
      [
        "구성",
        "본체 + 리모컨"
      ],
      [
        "관리",
        "물통 세척·정품 필터 교체"
      ]
    ],
    "reasons": "겨울에는 가습기와 공기청정기를 따로 켜게 됩니다. PH2는 물을 기화시켜 내보내는 가습과 HEPA 청정을 한 몸에 담아 자리와 콘센트를 하나로 줄입니다. UV-C로 물을 먼저 살균하고, 가습량과 풍량을 앱과 리모컨으로 조절합니다. 85만원대라 초음파 가습기와 공기청정기를 따로 사는 조합과 견줘 보세요.",
    "checkpoints": [
      "기화식이라 초음파처럼 흰 가루가 날리지 않지만, 물통 세척은 주 1회 필요합니다.",
      "정품 필터를 12개월 안팎에서 교체합니다. 1년 비용에 넣어 계산하세요.",
      "가습은 방 하나(20~30㎡) 기준입니다. 거실 전체를 맡기면 출력이 부족합니다.",
      "겨울철엔 물통을 매일 갈아 주세요. 물때가 가습기 냄새의 가장 큰 원인입니다."
    ],
    "tags": [
      "가습기",
      "공기청정기",
      "다이슨",
      "기화식",
      "겨울"
    ],
    "pair": [
      "balmuda-ern1100",
      "lg-hydrotower-26"
    ],
    "image": "images/products/dyson-am10.jpg",
    "imageReady": true,
    "fallback": "images/fallback/climate.svg",
    "affiliateUrl": "https://link.coupang.com/a/jmuVBgAzBI",
    "affiliateType": "partners",
    "searchQuery": "다이슨 휴미디파이 PH2",
    "season": "winter",
    "drawback": "가습은 방 하나(20~30㎡) 기준이고, 물통 세척을 주 1회 해야 합니다.",
    "notFor": "거실 전체 가습을 원하는 분, 세척을 자주 못 하는 분"
  },
  {
    "id": "zojirushi-heating-humidifier",
    "aliases": [
      "zojirushi-heating-humidifier"
    ],
    "slug": "zojirushi-ee-dvh35k",
    "icon": "i-air",
    "rank": 3,
    "cat": "humid",
    "brand": "조지루시",
    "name": "조지루시 가열식 가습기 4L (EE-DVH35K, 끓인 물 스팀)",
    "short": "조지루시 가열식 4L",
    "summary": "끓여서 보내는 스팀, 물통 4L로 밤새 한 번",
    "price": 323940,
    "listPrice": 329000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "EE-DVH35K"
      ],
      [
        "방식",
        "가열식(끓인 물 스팀)"
      ],
      [
        "물통",
        "4L"
      ],
      [
        "색상",
        "화이트"
      ],
      [
        "전원",
        "220V"
      ],
      [
        "관리",
        "물통·석회 주기 세척"
      ]
    ],
    "reasons": "물을 끓여 수증기로 내보내는 가열식의 정석입니다. 세균·흰 가루 걱정이 가장 적고, 4L 물통이라 여덟 시간 잠든 사이 물을 보충하지 않아도 됩니다. 28만원대라 초음파 가습기 여러 대를 방마다 두는 것과 견줘 보세요.",
    "checkpoints": [
      "끓이는 방식이라 평균 소비전력이 300~400W입니다. 하루 8시간이면 월 1만원대 후반 전기요금을 잡으세요.",
      "본체와 증기구가 뜨겁습니다. 아이·반려동물 손이 닿는 자리는 피하세요.",
      "석회가 쌓이면 소리가 커집니다. 월 1회 구연산 세척을 넣어 두세요.",
      "4L는 20~30㎡ 방 기준입니다. 거실 전체를 맡기면 출력이 부족합니다."
    ],
    "tags": [
      "가열식",
      "스팀",
      "조지루시",
      "4L",
      "아이방"
    ],
    "pair": [
      "lg-hydrotower-26",
      "dyson-am10"
    ],
    "image": "images/products/zojirushi-heating-humidifier.jpg",
    "imageReady": true,
    "fallback": "images/fallback/climate.svg",
    "affiliateUrl": "https://link.coupang.com/a/js9WZFS0oC",
    "affiliateType": "partners",
    "searchQuery": "조지루시 가열식 가습기 EE-DVH35K",
    "season": "winter",
    "drawback": "끓이는 방식이라 전기요금이 초음파의 5~10배이고, 본체가 뜨거워 아이 손이 닿는 곳에는 두기 어렵습니다.",
    "notFor": "전기요금을 최소로 줄이려는 분, 좁은 책상 위에 올리려는 분"
  },
  {
    "id": "balmuda-ern1100",
    "aliases": [
      "balmuda-ern1100"
    ],
    "slug": "balmuda-rain-ahm01jp",
    "icon": "i-air",
    "rank": 4,
    "cat": "humid",
    "brand": "발뮤다",
    "name": "발뮤다 레인 가습기 (AHM01JP, 기화식)",
    "short": "발뮤다 레인",
    "summary": "물이 스스로 올라오는 기화식, 필터만 갈면 되는 가습",
    "price": 902730,
    "listPrice": 1083270,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "AHM01JP"
      ],
      [
        "방식",
        "기화식(자연기화)"
      ],
      [
        "부가",
        "Wi-Fi 제어"
      ],
      [
        "색상",
        "화이트"
      ],
      [
        "구성",
        "본체 + 가습 필터"
      ],
      [
        "관리",
        "가습 필터 1~2개월 교체"
      ]
    ],
    "reasons": "끓이지도, 안개를 뿌리지도 않고 물이 필터를 타고 올라와 증발하는 방식입니다. 흰 가루도, 뜨거운 증기도 없어 아이 방에 두기 가장 무난합니다. 필터만 갈면 되니 물통 세척 부담이 적고, 90만원대지만 필터값이 연 5만원 안팎이라 오래 쓰는 계산이 맞습니다.",
    "checkpoints": [
      "기화식은 가습량이 초음파보다 적습니다. 20㎡ 안쪽 방에 맞습니다.",
      "가습 필터를 1~2개월에 한 번 갈아야 합니다. 미루면 냄새가 납니다.",
      "물은 정수수를 쓰고, 물통은 2주에 한 번 헹궈 주세요.",
      "Wi-Fi는 2.4GHz만 됩니다. 공유기 설정을 확인하세요."
    ],
    "tags": [
      "가습기",
      "기화식",
      "발뮤다",
      "필터",
      "아이방"
    ],
    "pair": [
      "winix-wju350",
      "lg-hydrotower-26"
    ],
    "image": "images/products/balmuda-ern1100.jpg",
    "imageReady": true,
    "fallback": "images/fallback/climate.svg",
    "affiliateUrl": "https://link.coupang.com/a/jmuYyZoKvA",
    "affiliateType": "partners",
    "searchQuery": "발뮤다 레인 가습기 AHM01JP",
    "season": "winter",
    "drawback": "기화식이라 가습량이 적고, 필터를 1~2개월마다 갈아야 합니다.",
    "notFor": "넓은 방을 빠르게 가습하려는 분"
  },
  {
    "id": "shinil-hyperair-27l-27",
    "icon": "i-air",
    "rank": 5,
    "cat": "humid",
    "brand": "신일",
    "name": "신일 하이퍼에어 27L 대용량 가습기 SUH-HF270YA (27년형)",
    "short": "신일 하이퍼에어 27L",
    "summary": "27L 대용량·UV살균",
    "price": 268000,
    "listPrice": 390000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "용량",
        "27L"
      ],
      [
        "살균",
        "UV"
      ],
      [
        "모델",
        "SUH-HF270YA (27년형)"
      ],
      [
        "리뷰",
        "189건 평점 5.0"
      ]
    ],
    "reasons": "물통 27L짜리 대용량 가습기입니다. 한 번 채우면 며칠 가기 때문에 거실·매장처럼 물 보충이 번거로운 공간에 맞고, 27년형으로 나온 최신 모델입니다.",
    "checkpoints": [
      "27L는 만수 시 무게가 25kg를 넘습니다. 바닥 배수·이동 계획을 먼저 세우세요.",
      "UV살균은 물통 안 물의 세균 억제이고, 물때 청소는 따로 필요합니다.",
      "초음파 방식은 흰 가루가 생길 수 있습니다. 정수 물을 권합니다.",
      "물통 세척구가 넓은지 확인하세요. 27L는 세척도 부담입니다."
    ],
    "tags": [
      "신일",
      "하이퍼에어",
      "27L",
      "대용량가습기",
      "27년형"
    ],
    "pair": [
      "hankyung-hd1101p-27",
      "winix-wju350"
    ],
    "image": "images/products/shinil-hyperair-27l-27.jpg",
    "affiliateUrl": "https://link.coupang.com/a/jnSmX3L4G4",
    "searchQuery": "신일 하이퍼에어 27L 가습기",
    "drawback": "만수 시 무거워 이동이 어렵고, 초음파 방식이라 수돗물을 쓰면 흰 가루가 생길 수 있습니다.",
    "notFor": "원룸·침실 한 칸(4~7L로 충분), 물 보충을 자주 해도 되는 분",
    "season": "winter",
    "affiliateType": "partners",
    "imageReady": true,
    "fallback": "images/fallback/climate.svg"
  },
  {
    "id": "cuckoo-steam100-humidifier",
    "aliases": [
      "cuckoo-steam100-humidifier"
    ],
    "slug": "cuckoo-ch-ms301fw",
    "icon": "i-air",
    "rank": 6,
    "cat": "humid",
    "brand": "쿠쿠",
    "name": "쿠쿠 스팀 100 급속가열 스테인리스 가열식 가습기 3.8L (CH-MS301FW)",
    "short": "쿠쿠 스팀 100",
    "summary": "스테인리스 물통에 급속가열, 국산 A/S 3.8L",
    "price": 178480,
    "listPrice": null,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "CH-MS301FW"
      ],
      [
        "방식",
        "가열식(급속가열)"
      ],
      [
        "물통",
        "3.8L"
      ],
      [
        "재질",
        "스테인리스"
      ],
      [
        "색상",
        "노블 화이트"
      ],
      [
        "관리",
        "물통 분리 세척"
      ]
    ],
    "reasons": "물통이 스테인리스라 오래 써도 냄새·물때가 덜 배고, 급속가열이라 전원을 넣으면 몇 분 안에 증기가 나옵니다. 전국 A/S망이 있는 국산이라 필터·부품 걱정이 적고, 18만원대라 가열식 입문으로 무난합니다.",
    "checkpoints": [
      "급속가열은 순간 소비전력이 큽니다. 같은 콘센트에 다른 난방기를 꽂지 마세요.",
      "3.8L는 8시간 안팎입니다. 밤새 켜 두려면 취침 전에 물을 채우세요.",
      "스테인리스도 석회는 생깁니다. 2주에 한 번 구연산 세척을 권합니다.",
      "증기구 방향을 조절해 가구·벽지가 젖지 않게 두세요."
    ],
    "tags": [
      "가열식",
      "스테인리스",
      "쿠쿠",
      "3.8L",
      "국산"
    ],
    "pair": [
      "lg-hydrotower-26",
      "dyson-am10"
    ],
    "image": "images/products/cuckoo-steam100-humidifier.jpg",
    "imageReady": true,
    "fallback": "images/fallback/climate.svg",
    "affiliateUrl": "https://link.coupang.com/a/js9UsfD2qG",
    "affiliateType": "partners",
    "searchQuery": "쿠쿠 스팀 100 가열식 가습기 CH-MS301FW",
    "season": "winter",
    "drawback": "3.8L라 넓은 거실에는 물 보충이 잦고, 급속가열 특성상 순간 전력이 큽니다.",
    "notFor": "30평 이상 거실을 한 대로 채우려는 분"
  },
  {
    "id": "winix-wju350",
    "aliases": [
      "winix-wju350"
    ],
    "slug": "winix-wltm750",
    "icon": "i-air",
    "rank": 7,
    "cat": "humid",
    "brand": "위닉스",
    "name": "위닉스 올바른 가습기 7.5L (WLTM750-JWK, 복합식)",
    "short": "위닉스 올바른 가습기 7.5L",
    "summary": "7.5L 대용량, 물통 세척이 쉬운 복합식",
    "price": 99000,
    "listPrice": 179000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "WLTM750-JWK"
      ],
      [
        "방식",
        "복합식(가열+초음파)"
      ],
      [
        "물통",
        "7.5L"
      ],
      [
        "색상",
        "화이트"
      ],
      [
        "사용시간",
        "최대 20시간 안팎"
      ],
      [
        "관리",
        "물통 분리 세척"
      ]
    ],
    "reasons": "가습기는 성능보다 세척이 오래갑니다. 위닉스 7.5L는 물통 입구가 넓어 손이 들어가고, 부품이 적어 5분이면 씻습니다. 7.5L면 잠든 뒤 아침까지 물을 보충하지 않아도 되고, 10만원 아래라 침실과 아이방에 하나씩 두기 부담이 없습니다.",
    "checkpoints": [
      "복합식은 가열 방식이 섞여 초음파 단독보다 전기를 더 씁니다. 야간엔 저출력으로 두세요.",
      "물통 7.5L는 만수 시 7kg이 넘습니다. 매일 드는 자리면 낮은 선반에 두세요.",
      "자동 습도 조절이 없으면 습도계를 따로 두고 50%를 넘으면 끄세요.",
      "3일에 한 번 물을 갈고 주 1회 물통을 세척하세요. 냄새는 물때에서 먼저 시작됩니다."
    ],
    "tags": [
      "가습기",
      "7.5L",
      "복합식",
      "가성비",
      "아이방"
    ],
    "pair": [
      "balmuda-ern1100",
      "dyson-am10"
    ],
    "image": "images/products/winix-wju350.jpg",
    "imageReady": true,
    "fallback": "images/fallback/climate.svg",
    "affiliateUrl": "https://link.coupang.com/a/jmuXb3lZyS",
    "affiliateType": "partners",
    "searchQuery": "위닉스 올바른 가습기 7.5L",
    "season": "winter",
    "drawback": "복합식이라 초음파 단독보다 전기를 더 쓰고, 만수 시 7kg이 넘습니다.",
    "notFor": "야간 소비전력을 최소화하려는 분, 물통을 자주 드는 분"
  },
  {
    "id": "hankyung-hd1101p-27",
    "icon": "i-air",
    "rank": 8,
    "cat": "humid",
    "brand": "한경희생활과학",
    "name": "한경희 자동습도조절 UV 가열살균 복합식 가습기 4L GF-HD1101P (27년형)",
    "short": "한경희 4L 복합식",
    "summary": "9만원대 복합식·자동습도조절",
    "price": 99900,
    "listPrice": 139900,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "용량",
        "4L"
      ],
      [
        "방식",
        "복합식(가열+초음파)"
      ],
      [
        "살균",
        "UV 가열살균"
      ],
      [
        "모델",
        "GF-HD1101P (27년형)"
      ],
      [
        "리뷰",
        "111건 평점 5.0"
      ]
    ],
    "reasons": "4L 복합식에 자동 습도조절·UV 가열살균을 담은 27년형입니다. 9만 9,900원으로 침실 한 칸에 맞는 용량이고, 가열이 섞여 초음파 단독보다 세균·흰 가루 문제가 적습니다.",
    "checkpoints": [
      "복합식은 가열로 전기를 더 씁니다. 소비전력을 확인하세요.",
      "4L는 20~30㎡ 기준 하룻밤 분량입니다. 더 넓으면 물 보충이 잦습니다.",
      "물통 세척은 주 1회, 물은 3일에 한 번 갈아 주세요.",
      "자동 습도조절 센서의 목표 습도 범위(40~60%)를 확인하세요."
    ],
    "tags": [
      "한경희",
      "복합식가습기",
      "4L",
      "UV살균",
      "27년형"
    ],
    "pair": [
      "shinil-hyperair-27l-27",
      "dyson-am10"
    ],
    "image": "images/products/hankyung-hd1101p-27.jpg",
    "affiliateUrl": "https://link.coupang.com/a/jnSnWMY0PY",
    "searchQuery": "한경희 복합식 가습기 GF-HD1101P",
    "drawback": "복합식이라 전기요금이 초음파 단독보다 높고, 4L는 넓은 거실에는 부족합니다.",
    "notFor": "30평 이상 거실용, 전기요금을 최소화하려는 분",
    "season": "winter",
    "affiliateType": "partners",
    "imageReady": true,
    "fallback": "images/fallback/climate.svg"
  },
  {
    "id": "shinil-heating-humidifier",
    "aliases": [
      "shinil-heating-humidifier"
    ],
    "slug": "shinil-suh-r3000fr",
    "icon": "i-air",
    "rank": 9,
    "cat": "humid",
    "brand": "신일",
    "name": "신일 가열식 가습기 (SUH-R3000FR, 3L급 스팀)",
    "short": "신일 가열식 R3000FR",
    "summary": "5만원대 가열식, 위생부터 챙기는 첫 스팀",
    "price": 59000,
    "listPrice": 89000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "SUH-R3000FR"
      ],
      [
        "방식",
        "가열식(스팀)"
      ],
      [
        "색상",
        "백색"
      ],
      [
        "브랜드",
        "신일"
      ],
      [
        "전원",
        "220V"
      ],
      [
        "관리",
        "물통·석회 세척"
      ]
    ],
    "reasons": "가열식은 비싸다는 인식을 깨는 5만원대 모델입니다. 물을 끓여 보내니 흰 가루와 세균 걱정이 적고, 아이방·신생아 방처럼 위생이 먼저인 곳에 맞습니다. 본체가 단순해 물통 세척도 오래 걸리지 않습니다.",
    "checkpoints": [
      "저가형은 물통 용량이 2~3L입니다. 밤새 쓰려면 취침 전 물을 채우세요.",
      "자동 습도 조절이 없으면 습도계를 따로 두고 50%를 넘기면 끄세요.",
      "증기가 뜨거우니 침대 머리맡보다 1m 이상 떨어뜨려 두세요.",
      "석회가 끼면 끓는 소리가 커집니다. 월 1회 식초·구연산 세척을 하세요."
    ],
    "tags": [
      "가열식",
      "가성비",
      "신일",
      "아이방",
      "스팀"
    ],
    "pair": [
      "lg-hydrotower-26",
      "dyson-am10"
    ],
    "image": "images/products/shinil-heating-humidifier.jpg",
    "imageReady": true,
    "fallback": "images/fallback/climate.svg",
    "affiliateUrl": "https://link.coupang.com/a/js9SZ9qeA0",
    "affiliateType": "partners",
    "searchQuery": "신일 가열식 가습기 SUH-R3000FR",
    "season": "winter",
    "drawback": "물통이 작아 밤새 쓰면 물이 모자라고, 자동 습도 조절 같은 편의 기능은 없습니다.",
    "notFor": "거실처럼 넓은 공간, 자동 습도 조절이 필요한 분"
  },
  {
    "id": "lezen-duwell-signature",
    "aliases": [
      "lezen-duwell-signature"
    ],
    "slug": "lezen-lzhd-d150",
    "icon": "i-air",
    "rank": 10,
    "cat": "humid",
    "brand": "르젠",
    "name": "르젠 듀웰 시그니처 가열식 가습기 1.5L (LZHD-D150)",
    "short": "르젠 듀웰 1.5L",
    "summary": "2만원대 가열식, 책상·원룸 한 칸용",
    "price": 29050,
    "listPrice": 89800,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "LZHD-D150"
      ],
      [
        "방식",
        "가열식"
      ],
      [
        "물통",
        "1.5L"
      ],
      [
        "색상",
        "바크그레이"
      ],
      [
        "특징",
        "간편 세척·저소음"
      ],
      [
        "관리",
        "물통 분리 세척"
      ]
    ],
    "reasons": "1.5L 소형 가열식이라 책상·원룸·서재 한 칸에 맞습니다. 2만원대라 방마다 하나씩 두거나, 아이방에 첫 가습기로 들이기 부담이 없습니다. 물통이 통째로 빠져 세척이 간단합니다.",
    "checkpoints": [
      "1.5L는 4~6시간이면 비웁니다. 밤새 쓰기엔 부족합니다.",
      "책상 위에 두면 증기가 모니터·노트북 쪽으로 가지 않게 방향을 돌리세요.",
      "소형이라 가습량이 적습니다. 10㎡ 안쪽 방 기준으로 보세요.",
      "물은 매일 갈고, 주 1회 물통을 식초물로 헹구세요."
    ],
    "tags": [
      "가열식",
      "소형",
      "르젠",
      "원룸",
      "책상"
    ],
    "pair": [
      "lg-hydrotower-26",
      "dyson-am10"
    ],
    "image": "images/products/lezen-duwell-signature.jpg",
    "imageReady": true,
    "fallback": "images/fallback/climate.svg",
    "affiliateUrl": "https://link.coupang.com/a/js9VQW9WDI",
    "affiliateType": "partners",
    "searchQuery": "르젠 듀웰 시그니처 가열식 가습기 LZHD-D150",
    "season": "winter",
    "drawback": "1.5L라 하루 두세 번 물을 채워야 하고, 가습량이 좁은 방에 맞춰져 있습니다.",
    "notFor": "거실·침실처럼 넓은 방, 밤새 무인 운전이 필요한 분"
  },
  {
    "id": "kiturami-kmf-27",
    "icon": "i-heat",
    "rank": 11,
    "cat": "mat",
    "brand": "귀뚜라미",
    "name": "27년형 귀뚜라미 카본매트 KMF 리모컨 AI 블루투스 (싱글 105×200)",
    "short": "귀뚜라미 카본매트 KMF",
    "summary": "DC 탄소매트·AI 블루투스",
    "price": 304290,
    "listPrice": 497000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "방식",
        "DC 탄소(카본) 발열"
      ],
      [
        "조절",
        "리모컨·AI·블루투스"
      ],
      [
        "크기",
        "싱글 105×200cm"
      ],
      [
        "리뷰",
        "245건 평점 4.5"
      ],
      [
        "연식",
        "27년형"
      ]
    ],
    "reasons": "27년형 카본매트 상위 모델로 AI 온도조절과 블루투스 제어를 넣었습니다. 귀뚜라미라는 A/S 주체가 분명하고, DC 방식이라 전자파·온도 편차를 줄인 구성입니다.",
    "checkpoints": [
      "싱글 105×200은 침대 1인용 기준입니다. 퀸 침대에는 부족합니다.",
      "카본매트는 접어 보관하면 발열선이 꺾입니다. 말아서 보관하세요.",
      "전기요금은 소비전력과 사용 시간에 따라 다릅니다. 예열 후 저단 사용을 권합니다.",
      "매트 두께와 침대 위 사용 가능 여부를 확인하세요."
    ],
    "tags": [
      "귀뚜라미",
      "카본매트",
      "AI",
      "27년형",
      "전기요"
    ],
    "pair": [
      "hanil-carbon-mat",
      "boguk-water-mat"
    ],
    "image": "images/products/kiturami-kmf-27.jpg",
    "affiliateUrl": "https://link.coupang.com/a/jnSvFvBfLE",
    "searchQuery": "귀뚜라미 27년형 카본매트 KMF",
    "drawback": "30만원대로 일반 전기요보다 비싸고, 싱글 사이즈라 2인 침대에는 두 장이 필요합니다.",
    "notFor": "2인 침대 한 장으로 쓰려는 분, 10만원 이하 전기요를 찾는 분",
    "season": "winter",
    "affiliateType": "partners",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg"
  },
  {
    "id": "navien-sleep-dc-carbon-mat",
    "aliases": [
      "navien-sleep-dc-carbon-mat"
    ],
    "slug": "navien-eme510-sp",
    "icon": "i-heat",
    "rank": 12,
    "cat": "mat",
    "brand": "경동나비엔",
    "name": "나비엔 숙면 DC 카본매트 (EME510-SP, 싱글 950×1800)",
    "short": "나비엔 숙면 DC 카본",
    "summary": "DC 전원에 3단 조절, 보일러 회사의 매트",
    "price": 218000,
    "listPrice": 393000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "EME510-SP"
      ],
      [
        "방식",
        "DC 탄소(카본) 면상발열"
      ],
      [
        "크기",
        "950×1800mm(싱글)"
      ],
      [
        "온도",
        "3단 조절"
      ],
      [
        "전원",
        "DC(어댑터)"
      ],
      [
        "세탁",
        "컨트롤러 분리 세탁"
      ]
    ],
    "reasons": "보일러로 유명한 나비엔이 만든 매트라 온도 편차와 안전 설계를 믿고 고르는 쪽이 많습니다. DC 전원이라 전자파·미세전류가 적고, 3단 조절로 잠들 때와 새벽 온도를 나눌 수 있습니다. 20만원대라 10년 넘게 쓰는 계산으로 보면 1년에 2만원꼴입니다.",
    "checkpoints": [
      "싱글 950mm는 성인 한 명 기준입니다. 둘이 쓰려면 더블(1400mm)로 가세요.",
      "DC 어댑터가 있는 모델이라 접지 콘센트와 전용 멀티탭을 쓰세요.",
      "접어 보관하면 열선이 상합니다. 말아서 보관하세요.",
      "세탁은 컨트롤러·어댑터를 분리한 단독 세탁만 가능합니다."
    ],
    "tags": [
      "카본매트",
      "DC",
      "나비엔",
      "싱글",
      "침실"
    ],
    "pair": [
      "kiturami-kmf-27",
      "boguk-water-mat"
    ],
    "image": "images/products/navien-sleep-dc-carbon-mat.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/js9FZk5RgO",
    "affiliateType": "partners",
    "searchQuery": "나비엔 숙면 DC 카본매트 EME510-SP",
    "season": "winter",
    "drawback": "싱글 사이즈라 두 사람이 쓰기엔 좁고, 전용 어댑터가 있어 보관이 조금 번거롭습니다.",
    "notFor": "부부가 함께 쓰려는 분, 10만원 아래 매트를 찾는 분"
  },
  {
    "id": "boguk-water-mat",
    "aliases": [
      "boguk-water-mat"
    ],
    "slug": "foremong-water-mat",
    "icon": "i-heat",
    "rank": 13,
    "cat": "mat",
    "brand": "포레몽",
    "name": "포레몽 프리미엄 온수매트 (퀸 1500×1900, 분리난방)",
    "short": "포레몽 온수매트 퀸",
    "summary": "물로 데우는 매트, 건조함이 없다",
    "price": 349000,
    "listPrice": 582000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "프리미엄 퀸 분리난방"
      ],
      [
        "방식",
        "온수 순환"
      ],
      [
        "크기",
        "1500×1900mm (퀸)"
      ],
      [
        "난방",
        "좌우 분리난방"
      ],
      [
        "설치",
        "침대·바닥 겸용"
      ],
      [
        "관리",
        "물 3개월마다 교체"
      ]
    ],
    "reasons": "전기매트의 건조함이 신경 쓰이는 사람에게 온수매트가 답입니다. 보일러로 물을 데워 순환시켜 습도가 떨어지지 않고, 열이 고르게 퍼집니다. 퀸 사이즈에 분리난방이라 두 사람이 각자 온도를 맞출 수 있습니다.",
    "checkpoints": [
      "물을 채우고 공기를 빼는 초기 작업이 필요합니다. 설명서 순서를 지키세요.",
      "호스와 보일러 소음이 약간 있습니다. 머리맡이 아니라 발치에 두세요.",
      "물을 3개월마다 갈고, 시즌이 끝나면 완전히 비워 보관하세요.",
      "침대 위에 올릴지 바닥에 깔지 먼저 정하세요. 두께와 매트리스 재질에 따라 체감이 다릅니다."
    ],
    "tags": [
      "온수매트",
      "퀸",
      "분리난방",
      "부부",
      "겨울"
    ],
    "pair": [
      "hanil-carbon-mat",
      "shinil-convection"
    ],
    "image": "images/products/boguk-water-mat.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/jmu5laxXmS",
    "affiliateType": "partners",
    "searchQuery": "포레몽 프리미엄 온수매트 퀸",
    "season": "winter",
    "drawback": "물을 채우고 공기를 빼는 초기 작업이 필요하고, 호스·보일러 소음이 약간 있습니다.",
    "notFor": "설치·관리를 최소화하려는 분, 머리맡에 두려는 분"
  },
  {
    "id": "ilwon-supsokae-water-mat",
    "aliases": [
      "ilwon-supsokae-water-mat"
    ],
    "slug": "ilwon-supsokae-water",
    "icon": "i-heat",
    "rank": 14,
    "cat": "mat",
    "brand": "일월",
    "name": "일월 숲속애 온수매트 (더블 150×200)",
    "short": "일월 숲속애 온수매트",
    "summary": "물로 데우는 13만원대, 건조함이 없다",
    "price": 136000,
    "listPrice": 237700,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "숲속애"
      ],
      [
        "방식",
        "온수 순환"
      ],
      [
        "크기",
        "150×200cm(더블)"
      ],
      [
        "설치",
        "침대·바닥 겸용"
      ],
      [
        "구성",
        "매트+보일러+호스"
      ],
      [
        "관리",
        "물 3개월마다 교체"
      ]
    ],
    "reasons": "전기매트의 건조함이 싫은 사람에게 온수매트가 답입니다. 보일러로 물을 데워 순환시켜 습도가 떨어지지 않고, 열이 고르게 퍼집니다. 13만원대라 30만원대 프리미엄 온수매트를 처음부터 사기 부담스러울 때 무난한 선택입니다.",
    "checkpoints": [
      "초기 설치 때 물을 채우고 공기를 빼야 합니다. 설명서 순서를 지키세요.",
      "보일러 소음이 약간 있습니다. 머리맡이 아니라 발치에 두세요.",
      "물을 3개월마다 갈고, 시즌이 끝나면 완전히 비워 보관하세요.",
      "150×200cm는 퀸 침대보다 작습니다. 침대 폭을 먼저 재세요."
    ],
    "tags": [
      "온수매트",
      "더블",
      "일월",
      "건조함없음",
      "침대"
    ],
    "pair": [
      "kiturami-kmf-27",
      "navien-sleep-dc-carbon-mat"
    ],
    "image": "images/products/ilwon-supsokae-water-mat.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/js9KzMeZJA",
    "affiliateType": "partners",
    "searchQuery": "일월 숲속애 온수매트 더블",
    "season": "winter",
    "drawback": "보일러·호스가 있어 설치가 번거롭고, 물을 갈아 주지 않으면 냄새가 납니다.",
    "notFor": "설치 없이 바로 깔아 쓰려는 분, 원룸 바닥난방"
  },
  {
    "id": "gomyo-hanil-emf-carbon-mat",
    "aliases": [
      "gomyo-hanil-emf-carbon-mat"
    ],
    "slug": "gomyo-yk-two-a40",
    "icon": "i-heat",
    "rank": 15,
    "cat": "mat",
    "brand": "곰표한일",
    "name": "곰표한일 EMF 카본 탄소매트 전기장판 (퀸더블 150×200, 분리난방)",
    "short": "곰표한일 EMF 카본",
    "summary": "8만원대 퀸더블, 좌우 분리난방",
    "price": 84900,
    "listPrice": 179800,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "YK-TWO-A40"
      ],
      [
        "방식",
        "탄소(카본) 면상발열"
      ],
      [
        "크기",
        "150×200cm(퀸더블)"
      ],
      [
        "난방",
        "좌우 분리난방"
      ],
      [
        "색상",
        "베이지그레이"
      ],
      [
        "안전",
        "EMF 전자파 저감"
      ]
    ],
    "reasons": "퀸더블 150×200cm에 좌우 분리난방을 넣고 8만원대에 맞췄습니다. 두 사람이 각자 온도를 맞출 수 있어 부부 침대에 맞고, EMF 저감 설계를 내세웁니다. 이 가격대에 이 사이즈는 드물어 가성비 쪽으로는 가장 무난합니다.",
    "checkpoints": [
      "분리난방은 컨트롤러가 두 개입니다. 콘센트 두 자리를 확보하세요.",
      "150×200cm는 퀸 침대보다 조금 작습니다. 침대 위에 깔지, 바닥에 깔지 먼저 정하세요.",
      "EMF 저감은 제품 표기 기준입니다. 민감하면 차단 어댑터를 함께 쓰세요.",
      "접어 보관하지 말고 말아서 보관하세요."
    ],
    "tags": [
      "카본매트",
      "퀸더블",
      "분리난방",
      "곰표한일",
      "부부"
    ],
    "pair": [
      "kiturami-kmf-27",
      "navien-sleep-dc-carbon-mat"
    ],
    "image": "images/products/gomyo-hanil-emf-carbon-mat.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/js9IPprGUu",
    "affiliateType": "partners",
    "searchQuery": "곰표한일 EMF 카본 탄소매트 YK-TWO-A40",
    "season": "winter",
    "drawback": "컨트롤러가 두 개라 콘센트·선 정리가 번거롭고, 본체 두께가 얇아 쿠션감은 없습니다.",
    "notFor": "싱글 침대 한 명, 콘센트가 하나뿐인 자리"
  },
  {
    "id": "shinil-carbon-mat",
    "aliases": [
      "shinil-carbon-mat"
    ],
    "slug": "shinil-carbon-mat-27",
    "icon": "i-heat",
    "rank": 16,
    "cat": "mat",
    "brand": "신일",
    "name": "신일 전자파 없는 카본매트 (27년형, 슈퍼싱글 105×180)",
    "short": "신일 카본매트 슈퍼싱글",
    "summary": "7만원대 국산 카본, 보관 가방까지",
    "price": 79000,
    "listPrice": 289000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "27년형 카본매트"
      ],
      [
        "방식",
        "탄소(카본) 면상발열"
      ],
      [
        "크기",
        "105×180cm(슈퍼싱글)"
      ],
      [
        "색상",
        "그레이"
      ],
      [
        "안전",
        "전자파 저감 설계"
      ],
      [
        "구성",
        "보관 가방 포함"
      ]
    ],
    "reasons": "국산 카본매트를 7만원대에 맞춘 모델입니다. 면상발열이라 열이 고르고, 전자파 저감 설계와 보관 가방이 함께 옵니다. 슈퍼싱글 105×180cm면 성인 한 명이 넓게 쓸 수 있고, 보관 가방이 함께 와 시즌이 끝난 뒤 정리에 편합니다.",
    "checkpoints": [
      "면상발열은 예열에 10~20분 걸립니다. 잠들기 30분 전에 켜 두세요.",
      "접지 콘센트에 단독으로 꽂으세요. 멀티탭 문어발은 금지입니다.",
      "컨트롤러를 분리해야 세탁할 수 있습니다. 건조기는 안 됩니다.",
      "전자파 저감은 제품 표기 기준입니다. 민감하면 차단형 어댑터를 함께 쓰세요."
    ],
    "tags": [
      "카본매트",
      "신일",
      "슈퍼싱글",
      "국산",
      "전자파"
    ],
    "pair": [
      "kiturami-kmf-27",
      "navien-sleep-dc-carbon-mat"
    ],
    "image": "images/products/shinil-carbon-mat.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/js9A8HCjUi",
    "affiliateType": "partners",
    "searchQuery": "신일 카본매트 27년형 슈퍼싱글",
    "season": "winter",
    "drawback": "예열이 10~20분 걸리고, 저가형이라 타이머·리모컨 기능은 단순합니다.",
    "notFor": "켜자마자 바로 따뜻해야 하는 분, 스마트 기능이 필요한 분"
  },
  {
    "id": "hanil-carbon-mat",
    "icon": "i-heat",
    "rank": 17,
    "cat": "mat",
    "brand": "한일의료기",
    "name": "한일의료기 프리미엄 탄소 전기매트 더블 (135×180cm)",
    "short": "한일의료기 탄소 전기매트",
    "summary": "하루 200원대, 이불 속 난방",
    "price": 52900,
    "listPrice": 82000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "브랜드",
        "한일의료기"
      ],
      [
        "방식",
        "탄소 면상 발열"
      ],
      [
        "크기",
        "135×180cm (더블)"
      ],
      [
        "온도",
        "단계 조절"
      ],
      [
        "타이머",
        "자동 꺼짐"
      ],
      [
        "세탁",
        "컨트롤러 분리 세탁"
      ]
    ],
    "reasons": "몸에 닿는 면만 데우니 난방비가 가장 적게 듭니다. 전기매트를 깔고 실내 온도를 2도만 낮춰도 전체 난방비가 줄어듭니다. 더블 135×180cm면 두 사람이 쓰거나 혼자 넓게 쓸 수 있고, 3만원대라 방마다 하나씩 두기 부담이 없습니다.",
    "checkpoints": [
      "접지 콘센트와 전용 멀티탭을 쓰세요. 다른 기기와 문어발 연결은 금지입니다.",
      "탄소 소재는 구부리면 단선됩니다. 접어 보관하지 말고 말아서 보관하세요.",
      "세탁은 컨트롤러를 분리한 뒤 단독 세탁만. 건조기는 안 됩니다.",
      "제품마다 소비전력이 다릅니다. 판매 페이지의 소비전력으로 요금을 계산하세요."
    ],
    "tags": [
      "전기매트",
      "탄소",
      "전기요금",
      "더블",
      "침실"
    ],
    "pair": [
      "boguk-water-mat",
      "shinil-convection"
    ],
    "image": "images/products/hanil-carbon-mat.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/jmu3Xw0uY0",
    "affiliateType": "partners",
    "searchQuery": "한일의료기 탄소 전기매트 더블",
    "season": "winter",
    "drawback": "접어 보관하면 단선되고, 컨트롤러를 분리한 단독 세탁만 됩니다.",
    "notFor": "매트를 접어 보관하거나 건조기에 넣으려는 분"
  },
  {
    "id": "gomyo-electric-blanket",
    "aliases": [
      "gomyo-electric-blanket"
    ],
    "slug": "gomyo-nonmagnetic-electric-blanket",
    "icon": "i-heat",
    "rank": 18,
    "cat": "mat",
    "brand": "곰표한일",
    "name": "곰표한일 프리미엄 무자계 카본 탄소 전기요 (슈퍼싱글 110×190)",
    "short": "곰표한일 전기요",
    "summary": "3만원대 전기요, 이불 안 난방비 절약",
    "price": 37900,
    "listPrice": 60900,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "곰표한일 전기요"
      ],
      [
        "방식",
        "탄소(카본) 면상발열"
      ],
      [
        "크기",
        "110×190cm(슈퍼싱글)"
      ],
      [
        "색상",
        "퓨어그레이"
      ],
      [
        "안전",
        "무자계 설계"
      ],
      [
        "세탁",
        "컨트롤러 분리 세탁"
      ]
    ],
    "reasons": "3만원대 전기요는 난방비를 가장 크게 줄이는 물건입니다. 이불 안을 데우고 실내 온도를 2도만 낮춰도 전체 난방비가 줄어듭니다. 무자계 설계와 슈퍼싱글 사이즈라 성인 한 명이 이불 위에 깔아 쓰기 좋습니다.",
    "checkpoints": [
      "전기요는 이불 아래가 아니라 등받이·요 위에 깔아야 화상 위험이 적습니다.",
      "접지 콘센트에 단독으로 꽂고, 취침 중에는 낮은 단으로 두세요.",
      "컨트롤러를 분리해야 세탁할 수 있습니다. 건조기는 안 됩니다.",
      "3만원대는 온도 단수가 2~3단입니다. 자동 꺼짐 시간을 확인하세요."
    ],
    "tags": [
      "전기요",
      "카본",
      "곰표한일",
      "난방비",
      "이불"
    ],
    "pair": [
      "kiturami-kmf-27",
      "navien-sleep-dc-carbon-mat"
    ],
    "image": "images/products/gomyo-electric-blanket.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/js9X9fXCFM",
    "affiliateType": "partners",
    "searchQuery": "곰표한일 프리미엄 무자계 카본 전기요",
    "season": "winter",
    "drawback": "3만원대 전기요는 온도 단수와 타이머가 단순하고, 이불과 함께 쓰면 온도가 잘 안 보입니다.",
    "notFor": "원격 제어·세밀한 온도 조절이 필요한 분"
  },
  {
    "id": "ilwon-diamond-carbon-mat",
    "aliases": [
      "ilwon-diamond-carbon-mat"
    ],
    "slug": "ilwon-diamond-carbon",
    "icon": "i-heat",
    "rank": 19,
    "cat": "mat",
    "brand": "일월",
    "name": "일월 다이아 탄소 카본매트 (27년형, 90×180)",
    "short": "일월 다이아 카본매트",
    "summary": "5만원대 7중 안전장치, 1인용 기본기",
    "price": 48500,
    "listPrice": 82800,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "27년형 다이아"
      ],
      [
        "방식",
        "탄소(카본) 면상발열"
      ],
      [
        "크기",
        "90×180cm"
      ],
      [
        "색상",
        "그레이"
      ],
      [
        "안전",
        "7중 안전장치"
      ],
      [
        "세탁",
        "컨트롤러 분리 세탁"
      ]
    ],
    "reasons": "5만원대에 7중 안전장치를 갖춘 1인용 카본매트입니다. 90×180cm는 싱글 침대·바닥 모두에 맞고, 탄소 면상발열이라 열이 고르게 퍼집니다. 원룸·기숙사처럼 매트 하나로 겨울을 나는 집에 맞습니다.",
    "checkpoints": [
      "90cm 폭은 성인 한 명이 딱 맞는 사이즈입니다.",
      "7중 안전장치는 과열·단선 차단 표기입니다. 접어 쓰지 마세요.",
      "세탁은 컨트롤러 분리 후 단독 세탁만. 물기 많은 상태로 쓰지 마세요.",
      "저가형은 온도 단수가 적습니다. 취침용은 1~2단으로 두세요."
    ],
    "tags": [
      "카본매트",
      "일월",
      "1인용",
      "가성비",
      "원룸"
    ],
    "pair": [
      "kiturami-kmf-27",
      "navien-sleep-dc-carbon-mat"
    ],
    "image": "images/products/ilwon-diamond-carbon-mat.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/js9DExCJKS",
    "affiliateType": "partners",
    "searchQuery": "일월 다이아 탄소 카본매트 90x180",
    "season": "winter",
    "drawback": "폭 90cm라 둘이 쓰기엔 좁고, 온도 단수와 타이머가 단순합니다.",
    "notFor": "부부용, 리모컨·타이머 세밀 조절이 필요한 분"
  },
  {
    "id": "ilwon-washable-carbon-mat",
    "aliases": [
      "ilwon-washable-carbon-mat"
    ],
    "slug": "ilwon-washable-carbon",
    "icon": "i-heat",
    "rank": 20,
    "cat": "mat",
    "brand": "일월",
    "name": "일월 워셔블 카본 온열 전기매트 (싱글 90×180, 체크그레이)",
    "short": "일월 워셔블 카본",
    "summary": "3만원대, 통째로 빨 수 있는 카본매트",
    "price": 39900,
    "listPrice": 81000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "워셔블 카본"
      ],
      [
        "방식",
        "탄소(카본) 면상발열"
      ],
      [
        "크기",
        "90×180cm(싱글)"
      ],
      [
        "색상",
        "체크그레이"
      ],
      [
        "세탁",
        "물세탁 가능(컨트롤러 분리)"
      ],
      [
        "전원",
        "220V"
      ]
    ],
    "reasons": "3만원대에 물세탁이 되는 카본매트입니다. 아이·반려동물이 있는 집은 매트를 자주 빨아야 하는데, 컨트롤러만 분리하면 세탁기에 넣을 수 있습니다. 체크 패턴이라 거실 바닥에 깔아도 이불처럼 보입니다.",
    "checkpoints": [
      "물세탁은 찬물·울코스로, 건조는 그늘에서 완전히 말리세요.",
      "완전히 마르기 전에 전원을 넣으면 절대 안 됩니다.",
      "3만원대라 온도 조절 단수가 적습니다. 취침은 낮은 단으로.",
      "접지 콘센트에 단독으로 꽂아 쓰세요."
    ],
    "tags": [
      "카본매트",
      "워셔블",
      "일월",
      "가성비",
      "반려동물"
    ],
    "pair": [
      "kiturami-kmf-27",
      "navien-sleep-dc-carbon-mat"
    ],
    "image": "images/products/ilwon-washable-carbon-mat.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/js9HbriS1k",
    "affiliateType": "partners",
    "searchQuery": "일월 워셔블 카본 온열 전기매트",
    "season": "winter",
    "drawback": "물세탁이 가능한 대신 발열체가 얇아 열이 오르는 시간이 길고, 온도 단수가 적습니다.",
    "notFor": "즉시 따뜻해야 하는 분, 30만원대 프리미엄 매트를 찾는 분"
  },
  {
    "id": "paseco-fanheater",
    "icon": "i-heat",
    "rank": 21,
    "cat": "heater",
    "brand": "파세코",
    "name": "파세코 석유 팬히터 (19L급, 5.2kW)",
    "short": "파세코 석유 팬히터",
    "summary": "기름으로 데우는 강한 난방, 환기는 필수",
    "price": 429000,
    "listPrice": 436000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "방식",
        "석유 팬히터"
      ],
      [
        "출력",
        "5.2kW"
      ],
      [
        "탱크",
        "19L"
      ],
      [
        "난방면적",
        "60㎡"
      ],
      [
        "연소시간",
        "최대 20시간"
      ],
      [
        "무게",
        "15kg"
      ]
    ],
    "reasons": "전기 2000W로는 20㎡가 한계지만, 석유 팬히터 5.2kW는 60㎡ 거실을 데웁니다. 전기요금 부담이 큰 집이나 정전이 잦은 지역의 대안입니다. 기름값은 리터당 1,600원 안팎, 최대 출력으로 하루 8시간이면 4~5L, 7천~9천원입니다.",
    "checkpoints": [
      "반드시 창을 5cm 이상 열고 쓰세요. 일산화탄소와 질소산화물이 나옵니다. CO 경보기를 함께 두세요.",
      "석유를 넣고 빼는 냄새가 있습니다. 베란다나 현관에서 주유하세요.",
      "아파트 관리 규정이 석유 난로를 금지하는 경우가 있습니다. 입주민 안내를 확인하세요.",
      "기름값과 전기요금을 비교하세요. 5.2kW 최대 출력 8시간이면 4~5L, 7천~9천원입니다."
    ],
    "tags": [
      "난방기",
      "석유",
      "팬히터",
      "거실",
      "한파"
    ],
    "pair": [
      "shinil-convection",
      "boguk-water-mat"
    ],
    "image": "images/products/paseco-fanheater.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/jmu7VsN9jw",
    "affiliateType": "partners",
    "searchQuery": "파세코 석유 팬히터 19L",
    "season": "winter",
    "drawback": "창을 5cm 이상 열어야 하고 CO 경보기가 필요하며, 기름 냄새와 주유 번거로움이 따릅니다.",
    "notFor": "환기 없이 밀폐해서 쓰려는 분, 석유 난로가 금지된 아파트"
  },
  {
    "id": "shinil-carbon-tower-heater",
    "aliases": [
      "shinil-carbon-tower-heater"
    ],
    "slug": "shinil-seh-cb1000m",
    "icon": "i-heat",
    "rank": 22,
    "cat": "heater",
    "brand": "신일",
    "name": "신일 카본 타워형 전기히터 (SEH-CB1000M, 절전형)",
    "short": "신일 카본 타워 히터",
    "summary": "카본 열선 타워형, 소리 없이 은은하게",
    "price": 118000,
    "listPrice": 199000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "SEH-CB1000M"
      ],
      [
        "방식",
        "카본(탄소) 열선 + 자연대류"
      ],
      [
        "형태",
        "타워형"
      ],
      [
        "색상",
        "아이보리"
      ],
      [
        "특징",
        "절전형"
      ],
      [
        "안전",
        "과열·전도 차단"
      ]
    ],
    "reasons": "카본 열선은 팬 없이 열을 내뿜어 소리가 거의 없습니다. 타워형이라 바닥을 적게 차지하고, 아이보리 컬러가 거실 인테리어와 어긋나지 않습니다. 11만원대라 침실·서재 보조 난방으로 방마다 두기 부담이 없습니다.",
    "checkpoints": [
      "카본 히터는 전면이 뜨겁습니다. 아이·반려동물이 있으면 가드를 두세요.",
      "팬이 없어 20~30분 걸립니다. 즉시 난방에는 온풍기가 맞습니다.",
      "절전형이라도 1000W 안팎입니다. 같은 회로 다른 난방기와 함께 쓰지 마세요.",
      "문을 닫은 10㎡ 안쪽 방 기준입니다."
    ],
    "tags": [
      "카본히터",
      "타워형",
      "신일",
      "저소음",
      "침실"
    ],
    "pair": [
      "paseco-fanheater",
      "hanhee-ceramic"
    ],
    "image": "images/products/shinil-carbon-tower-heater.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/js9MXI3qge",
    "affiliateType": "partners",
    "searchQuery": "신일 카본 타워 히터 SEH-CB1000M",
    "season": "winter",
    "drawback": "팬이 없어 방 전체를 빨리 데우지 못하고, 전면이 뜨거워 아이 손이 닿는 자리에는 두기 어렵습니다.",
    "notFor": "거실 전체를 빠르게 데우려는 분, 아이가 있는 거실"
  },
  {
    "id": "hanhee-ceramic",
    "aliases": [
      "hanhee-ceramic"
    ],
    "slug": "hankyung-ptc-ia-fh5300",
    "icon": "i-heat",
    "rank": 23,
    "cat": "heater",
    "brand": "한경희생활과학",
    "name": "한경희 가정용 PTC 온풍기 타워형 (IA-FH5300)",
    "short": "한경희 PTC 타워 온풍기",
    "summary": "작은 방·서재에 맞는 타워형 PTC",
    "price": 179000,
    "listPrice": 199000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "IA-FH5300"
      ],
      [
        "방식",
        "PTC 세라믹"
      ],
      [
        "형태",
        "타워형"
      ],
      [
        "색상",
        "화이트"
      ],
      [
        "부가",
        "무드등"
      ],
      [
        "안전장치",
        "과열·전도 차단"
      ]
    ],
    "reasons": "타워형은 바닥 자리를 적게 차지해 서재·드레스룸처럼 좁은 곳에 맞습니다. PTC는 전원을 넣으면 바로 따뜻한 바람이 나오고, 무드등이 있어 밤에는 은은한 조명으로도 쓸 수 있습니다. 15만원 안팎이라 방 하나 보조 난방으로 부담이 적습니다.",
    "checkpoints": [
      "욕실에서 쓰려면 방수 등급(IPX4 이상)인지 확인하세요. 일반 온풍기는 습기에 약합니다.",
      "같은 회로에 다른 난방기를 꽂으면 차단기가 내려갑니다. 콘센트를 나눠 쓰세요.",
      "장시간 켜 두면 팬 소음이 누적됩니다. 취침용은 저출력으로.",
      "타워형은 바닥 가까운 곳이 덜 따뜻합니다. 발치 난방은 별도로 보세요."
    ],
    "tags": [
      "온풍기",
      "PTC",
      "타워형",
      "서재",
      "한경희"
    ],
    "pair": [
      "xiaomi-heater",
      "shinil-convection"
    ],
    "image": "images/products/hanhee-ceramic.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/jmu6IivnWu",
    "affiliateType": "partners",
    "searchQuery": "한경희 PTC 온풍기 IA-FH5300",
    "season": "winter",
    "drawback": "타워형이라 바닥 가까운 곳이 덜 따뜻하고, 같은 회로에 다른 난방기를 꽂으면 차단기가 내려갑니다.",
    "notFor": "발치 난방을 원하는 분, 욕실에서 쓰려는 분"
  },
  {
    "id": "shinil-radiator-dj15",
    "aliases": [
      "shinil-radiator-dj15"
    ],
    "slug": "shinil-ser-dj15cm",
    "icon": "i-heat",
    "rank": 24,
    "cat": "heater",
    "brand": "신일",
    "name": "신일 전기 라디에이터 (SER-DJ15CM, 15핀)",
    "short": "신일 라디에이터 15핀",
    "summary": "기름 대신 전기로, 젖은 빨래도 함께",
    "price": 80440,
    "listPrice": 129000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "SER-DJ15CM"
      ],
      [
        "방식",
        "전기 라디에이터(오일식 열전달)"
      ],
      [
        "핀",
        "15핀"
      ],
      [
        "색상",
        "화이트"
      ],
      [
        "부가",
        "빨래 건조대 겸용"
      ],
      [
        "안전",
        "과열 차단·전도 방지"
      ]
    ],
    "reasons": "라디에이터는 데우는 데 시간이 걸리지만 한 번 데워지면 열이 오래 갑니다. 팬이 없어 소리가 없고, 젖은 빨래를 걸어 두면 실내 건조까지 같이 됩니다. 8만원대 15핀이라 침실·드레스룸에 맞습니다.",
    "checkpoints": [
      "데우는 데 30분 이상 걸립니다. 귀가 전에 켜 두는 용도로 보세요.",
      "본체가 뜨거워 벽·가구와 15cm 이상 띄워 두세요.",
      "빨래를 걸면 습도가 올라갑니다. 환기를 하루 한 번 하세요.",
      "핀 수가 많을수록 소비전력이 큽니다. 15핀은 1500~2000W급입니다."
    ],
    "tags": [
      "라디에이터",
      "신일",
      "빨래건조",
      "저소음",
      "침실"
    ],
    "pair": [
      "paseco-fanheater",
      "shinil-carbon-tower-heater"
    ],
    "image": "images/products/shinil-radiator-dj15.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/js9LDJ6p2W",
    "affiliateType": "partners",
    "searchQuery": "신일 라디에이터 SER-DJ15CM",
    "season": "winter",
    "drawback": "소비전력이 크고 데우는 시간이 길어, 짧게 쓰는 방에는 효율이 떨어집니다.",
    "notFor": "켜자마자 따뜻해야 하는 분, 전기요금을 최소화하려는 분"
  },
  {
    "id": "shinil-convection",
    "icon": "i-heat",
    "rank": 25,
    "cat": "heater",
    "brand": "신일",
    "name": "신일 프리미엄 컨벡터 히터 (SEH-PA4001WS, 스탠드·벽걸이 겸용)",
    "short": "신일 컨벡터 히터",
    "summary": "소리 없이 천천히 데우는 복사 난방, 벽걸이도 가능",
    "price": 113900,
    "listPrice": 198000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "SEH-PA4001WS"
      ],
      [
        "방식",
        "컨벡션(자연대류)"
      ],
      [
        "설치",
        "스탠드·벽걸이 겸용"
      ],
      [
        "출력",
        "3단"
      ],
      [
        "안전장치",
        "과열·전도 차단"
      ],
      [
        "색상",
        "화이트"
      ]
    ],
    "reasons": "팬이 없어 소리가 거의 없고 공기를 태우지 않습니다. 침실에서 밤새 켜도 건조함이 덜하고 바닥 냉기를 잡습니다. 벽걸이로도 달 수 있어 좁은 방에서 바닥 자리를 비우고 싶을 때 유리하고, 11만원대라 방마다 하나씩 두기 부담이 없습니다.",
    "checkpoints": [
      "컨벡터는 데우는 데 20~30분 걸립니다. 금방 따뜻해지는 걸 원하면 온풍기 쪽입니다.",
      "본체 표면이 뜨겁습니다. 아이·반려동물이 있는 집은 가드가 필요합니다.",
      "벽걸이 설치는 벽 재질과 콘센트 위치를 먼저 확인하세요.",
      "문을 닫은 방 기준입니다. 거실과 주방을 열어 두면 출력이 부족합니다."
    ],
    "tags": [
      "난방기",
      "컨벡터",
      "저소음",
      "벽걸이",
      "침실"
    ],
    "pair": [
      "hanil-carbon-mat",
      "xiaomi-heater"
    ],
    "image": "images/products/shinil-convection.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/jmuZ0tzO4O",
    "affiliateType": "partners",
    "searchQuery": "신일 프리미엄 컨벡터 SEH-PA4001WS",
    "season": "winter",
    "drawback": "데우는 데 20~30분 걸리고, 본체 표면이 뜨거워 아이·반려동물이 있으면 가드가 필요합니다.",
    "notFor": "켜자마자 따뜻해지길 원하는 분, 아이가 있는 거실"
  },
  {
    "id": "hankyung-ia240fh-27",
    "icon": "i-heat",
    "rank": 26,
    "cat": "heater",
    "brand": "한경희생활과학",
    "name": "한경희 27년형 AI 온도조절 PTC 온풍기 IA-240FH (슬림핏)",
    "short": "한경희 AI 온풍기",
    "summary": "AI 온도조절 슬림 온풍기",
    "price": 87890,
    "listPrice": 159000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "방식",
        "PTC"
      ],
      [
        "기능",
        "AI 온도조절·절전"
      ],
      [
        "모델",
        "IA-240FH (27년형)"
      ],
      [
        "색상",
        "오브제 화이트"
      ],
      [
        "리뷰",
        "186건 평점 4.5"
      ]
    ],
    "reasons": "27년형 슬림 온풍기로 AI 온도조절과 절전 모드를 넣었습니다. 12만원 안쪽이라 방 하나를 보조 난방할 때 전기요금 부담을 줄이려는 분에게 맞습니다.",
    "checkpoints": [
      "AI 온도조절은 실내 온도를 감지해 출력을 조절하는 기능입니다. 방 문을 열어 두면 효과가 떨어집니다.",
      "소비전력과 코드 길이를 확인하세요.",
      "필터(먼지망) 청소 주기를 지켜야 풍량이 유지됩니다.",
      "리모컨 포함 여부와 타이머 단위를 확인하세요."
    ],
    "tags": [
      "한경희",
      "온풍기",
      "AI온도조절",
      "27년형",
      "PTC"
    ],
    "pair": [
      "ptc-tower-heater-pro-27",
      "unimax-krp2500fg"
    ],
    "image": "images/products/hankyung-ia240fh-27.jpg",
    "affiliateUrl": "https://link.coupang.com/a/jnStrs9EWq",
    "searchQuery": "한경희 27년형 AI 온풍기 IA-240FH",
    "drawback": "문을 닫은 방 하나 기준 출력이라 거실+주방을 열어 두면 부족하고, 온도센서 위치에 따라 조절이 둔할 수 있습니다.",
    "notFor": "20평 이상 거실 난방, 석유·가스 난방을 대체하려는 분",
    "season": "winter",
    "affiliateType": "partners",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg"
  },
  {
    "id": "xiaomi-heater",
    "icon": "i-heat",
    "rank": 27,
    "cat": "heater",
    "brand": "샤오미",
    "name": "샤오미 미지아 스마트 그래핀 온풍기 Pro (LSNFJ06ZM)",
    "short": "미지아 그래핀 온풍기 Pro",
    "summary": "앱으로 켜는 그래핀 온풍기, 전원 넣으면 바로 바람",
    "price": 92280,
    "listPrice": 107500,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "LSNFJ06ZM"
      ],
      [
        "방식",
        "그래핀 발열 + 팬 온풍"
      ],
      [
        "제어",
        "앱·음성 (2.4GHz Wi-Fi)"
      ],
      [
        "색상",
        "화이트"
      ],
      [
        "안전장치",
        "과열·전도 차단"
      ],
      [
        "구성",
        "본체 + 리모컨"
      ]
    ],
    "reasons": "전원을 넣으면 바로 따뜻한 바람이 나오는 온풍형입니다. 앱과 음성으로 집에 도착하기 전에 켜 둘 수 있고, 샤오미 생태계를 쓰면 다른 기기와 묶어 자동화하기 쉽습니다. 9만원대라 방 하나 보조 난방으로 부담이 적습니다.",
    "checkpoints": [
      "해외직구 상품이 많습니다. 국내 전압·플러그와 A/S 창구를 판매 페이지에서 확인하세요.",
      "앱 제어는 2.4GHz 와이파이만 됩니다.",
      "온풍은 공기를 건조하게 만듭니다. 가습기와 같이 쓰세요.",
      "최대 출력으로 오래 켜면 전기요금이 빠르게 늘어납니다. 설정 온도에서 멈추는지 확인하세요."
    ],
    "tags": [
      "온풍기",
      "그래핀",
      "스마트",
      "샤오미",
      "즉시난방"
    ],
    "pair": [
      "shinil-convection",
      "paseco-fanheater"
    ],
    "image": "images/products/xiaomi-heater.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/jmu2zAS6AS",
    "affiliateType": "partners",
    "searchQuery": "샤오미 미지아 그래핀 온풍기 Pro",
    "season": "winter",
    "drawback": "해외직구가 많아 국내 전압·플러그와 AS 창구를 확인해야 하고, 2.4GHz 와이파이만 됩니다.",
    "notFor": "국내 AS를 중시하는 분, 5GHz 공유기만 쓰는 집"
  },
  {
    "id": "shinil-retro-stove",
    "aliases": [
      "shinil-retro-stove"
    ],
    "slug": "shinil-seh-ca1600",
    "icon": "i-heat",
    "rank": 28,
    "cat": "heater",
    "brand": "신일",
    "name": "신일 레트로 카본 전기 스토브 (SEH-CA1600, 민트)",
    "short": "신일 레트로 스토브",
    "summary": "책상 위 불멍, 5만원대 감성 난로",
    "price": 58960,
    "listPrice": 67440,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "SEH-CA1600"
      ],
      [
        "방식",
        "카본 열선(스토브형)"
      ],
      [
        "색상",
        "민트"
      ],
      [
        "크기",
        "소형(책상·테이블)"
      ],
      [
        "특징",
        "레트로 디자인"
      ],
      [
        "안전",
        "과열 차단"
      ]
    ],
    "reasons": "전기 스토브는 작은 불빛과 함께 은은한 열을 내는 난로입니다. 책상·테이블 위에 올려 두고 손과 발치를 데우기 좋고, 민트 컬러 레트로 디자인이라 인테리어 소품처럼 보입니다. 5만원대라 선물용으로도 부담이 없습니다.",
    "checkpoints": [
      "소형 스토브는 방 전체를 데우지 못합니다. 몸 가까이 두는 용도입니다.",
      "전면 석영관이 뜨거워 만지면 화상 위험이 있습니다.",
      "카본 열선은 1~2년 쓰면 수명이 줄어듭니다. 예비관 가격을 확인하세요.",
      "책상 위에 두면 종이·컵을 20cm 이상 떨어뜨리세요."
    ],
    "tags": [
      "전기난로",
      "레트로",
      "카본",
      "신일",
      "책상"
    ],
    "pair": [
      "paseco-fanheater",
      "shinil-carbon-tower-heater"
    ],
    "image": "images/products/shinil-retro-stove.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/js9Otyy1Aa",
    "affiliateType": "partners",
    "searchQuery": "신일 레트로 카본 전기 스토브 SEH-CA1600",
    "season": "winter",
    "drawback": "방 난방 능력은 거의 없고, 석영관이 뜨거워 어린아이·반려동물이 있는 집에는 위험합니다.",
    "notFor": "방 전체를 데우려는 분, 아이가 있는 거실"
  },
  {
    "id": "ptc-tower-heater-pro-27",
    "icon": "i-heat",
    "rank": 29,
    "cat": "heater",
    "brand": "브랜드 미표기(판매처 확인)",
    "name": "27년형 PTC 타워형 온풍기 PRO (저소음·초강력)",
    "short": "PTC 타워 온풍기 PRO",
    "summary": "타워형 PTC 9만원대",
    "price": 98900,
    "listPrice": 149000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "방식",
        "PTC 세라믹"
      ],
      [
        "형태",
        "타워형"
      ],
      [
        "소음",
        "저소음 표기(확인 필요)"
      ],
      [
        "리뷰",
        "203건 평점 5.0"
      ],
      [
        "연식",
        "27년형"
      ]
    ],
    "reasons": "타워형 PTC 온풍기 가운데 리뷰 203건에 평점 5.0이 붙은 모델입니다. 좁은 폭으로 세워 둘 수 있어 책상 옆·침대 옆처럼 발밑만 데우는 자리에 맞습니다.",
    "checkpoints": [
      "소비전력(보통 1,500~2,200W)을 확인하세요. 같은 회로에 다른 난방기를 꽂으면 차단기가 내려갑니다.",
      "PTC는 바람으로 데우는 방식이라 방 전체를 데우지는 못합니다.",
      "제조사·A/S 주체를 상품 페이지에서 확인하세요. 브랜드 미표기 제품입니다.",
      "전원 코드 길이와 타이머·과열 차단 기능을 확인하세요."
    ],
    "tags": [
      "PTC온풍기",
      "타워형",
      "27년형",
      "난방기",
      "저소음"
    ],
    "pair": [
      "hankyung-ia240fh-27",
      "shinil-convection"
    ],
    "image": "images/products/ptc-tower-heater-pro-27.jpg",
    "affiliateUrl": "https://link.coupang.com/a/jnSsLPuD4S",
    "searchQuery": "27년형 PTC 타워 온풍기 PRO",
    "drawback": "브랜드가 드러나지 않는 판매처 상품이라 A/S 주체가 불분명하고, PTC 특성상 방 전체 난방에는 한계가 있습니다.",
    "notFor": "거실 전체를 데우려는 분, A/S가 확실한 브랜드를 원하는 분",
    "season": "winter",
    "affiliateType": "partners",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg"
  },
  {
    "id": "unimax-krp2500fg",
    "icon": "i-heat",
    "rank": 30,
    "cat": "heater",
    "brand": "유니맥스",
    "name": "유니맥스 플레임 PTC 스탠드 온풍기 KRP-2500FG",
    "short": "유니맥스 KRP-2500FG",
    "summary": "4만원대 입문 온풍기",
    "price": 41900,
    "listPrice": 121900,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "방식",
        "PTC"
      ],
      [
        "모델",
        "KRP-2500FG"
      ],
      [
        "형태",
        "스탠드형"
      ],
      [
        "색상",
        "블랙/골드"
      ],
      [
        "가격",
        "121,900원 → 41,900원"
      ]
    ],
    "reasons": "5만원 안쪽으로 내려온 스탠드형 PTC 온풍기입니다. 보조 난방을 한 계절만 써 보려는 분, 세컨드 난방기가 필요한 분에게 맞는 가격대입니다.",
    "checkpoints": [
      "리뷰가 없는 신규 상품입니다. 판매처·제조사 표기를 확인하세요.",
      "4만원대 제품은 온도조절이 단순(1~2단)한 경우가 많습니다.",
      "소비전력 2,000W 안팎이면 멀티탭보다 벽 콘센트에 직접 꽂으세요.",
      "과열 차단·전도 차단 센서가 있는지 확인하세요."
    ],
    "tags": [
      "유니맥스",
      "온풍기",
      "PTC",
      "가성비",
      "보조난방"
    ],
    "pair": [
      "hankyung-ia240fh-27",
      "hanil-carbon-mat"
    ],
    "image": "images/products/unimax-krp2500fg.jpg",
    "affiliateUrl": "https://link.coupang.com/a/jnSuwD2MXQ",
    "searchQuery": "유니맥스 플레임 PTC 온풍기",
    "drawback": "리뷰가 아직 없고, 저가형이라 온도조절 단수와 마감이 단순합니다.",
    "notFor": "세밀한 온도조절이 필요한 분, 리뷰가 쌓인 제품을 원하는 분",
    "season": "winter",
    "affiliateType": "partners",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg"
  },
  {
    "id": "lg-styler",
    "icon": "i-dry",
    "rank": 31,
    "cat": "dry",
    "brand": "LG전자",
    "name": "LG 스타일러 오브제컬렉션 5벌 (SC5MBR42)",
    "short": "LG 스타일러 5벌",
    "summary": "바지 주름까지 잡는 5벌 스타일러",
    "price": 1429000,
    "listPrice": 1693000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "수용량",
        "5벌"
      ],
      [
        "방식",
        "히트펌프"
      ],
      [
        "살균",
        "99.9%"
      ],
      [
        "코스",
        "20여 종"
      ],
      [
        "부가",
        "팬츠 크리저 내장"
      ],
      [
        "무게",
        "83kg"
      ]
    ],
    "reasons": "LG 스타일러는 팬츠 크리저가 기본이라 정장 바지 주름을 잡습니다. 5벌이라 가족 셋이 외투를 동시에 넣을 수 있고, 오브제 컬러라 거실에 두어도 인테리어를 해치지 않습니다.",
    "checkpoints": [
      "5벌은 셔츠 기준입니다. 두꺼운 코트는 3벌이 한계입니다.",
      "설치 후 좌우 5cm 이상 여유가 필요합니다. 문 열림 방향을 미리 정하세요.",
      "스팀 물통은 정수수만 사용하세요. 수돗물은 노즐이 막힙니다.",
      "1회 40분 기준 0.6kWh 정도입니다. 건조기보다 전기요금이 적습니다."
    ],
    "tags": [
      "스타일러",
      "5벌",
      "LG",
      "팬츠크리저",
      "정장"
    ],
    "pair": [
      "samsung-airdresser",
      "lg-dryer-10kg"
    ],
    "image": "images/products/lg-styler.jpg",
    "imageReady": true,
    "fallback": "images/fallback/laundry.svg",
    "affiliateUrl": "https://link.coupang.com/a/jmvdwgEeuO",
    "affiliateType": "partners",
    "searchQuery": "LG 스타일러 SC5MBR42",
    "season": "winter",
    "drawback": "5벌은 셔츠 기준이고, 두꺼운 코트는 3벌이 한계입니다.",
    "notFor": "패딩·코트 위주로 관리하려는 분"
  },
  {
    "id": "samsung-airdresser",
    "icon": "i-dry",
    "rank": 32,
    "cat": "dry",
    "brand": "삼성전자",
    "name": "삼성 비스포크 에어드레서 (DF18CB8600ER, 상의 3~5벌)",
    "short": "비스포크 에어드레서",
    "summary": "코트와 정장을 씻지 않고 관리",
    "price": 930600,
    "listPrice": 1605400,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "수용량",
        "4벌"
      ],
      [
        "방식",
        "히트펌프 건조"
      ],
      [
        "코스",
        "20여 종"
      ],
      [
        "살균",
        "99.9%"
      ],
      [
        "소비전력",
        "1000W"
      ],
      [
        "무게",
        "80kg"
      ]
    ],
    "reasons": "겨울 외투는 세탁이 어렵고 드라이클리닝은 비쌉니다. 에어드레서는 40분 먼지 제거와 탈취로 코트를 되살립니다. 4벌이면 가족 외투를 돌아가며 관리할 수 있고, 팬츠 크리저 기능도 됩니다.",
    "checkpoints": [
      "4벌은 성인 외투 기준입니다. 겨울 코트 4벌이면 꽉 찹니다.",
      "1000W라 1회 40분이면 0.7kWh, 140원 수준입니다.",
      "모든 옷이 되는 건 아닙니다. 가죽·모피·실크는 전용 코스만 쓰세요.",
      "필터와 물통(스팀) 청소가 필요합니다. 2주에 한 번 물을 비우세요."
    ],
    "tags": [
      "스타일러",
      "에어드레서",
      "외투",
      "탈취",
      "삼성"
    ],
    "pair": [
      "lg-styler",
      "samsung-dryer-10kg"
    ],
    "image": "images/products/samsung-airdresser.jpg",
    "imageReady": true,
    "fallback": "images/fallback/laundry.svg",
    "affiliateUrl": "https://link.coupang.com/a/jmvb1ygU1c",
    "affiliateType": "partners",
    "searchQuery": "삼성 비스포크 에어드레서 DF18CB8600ER",
    "season": "winter",
    "drawback": "4벌은 겨울 코트 기준이면 금방 차고, 가죽·모피는 전용 코스만 가능합니다.",
    "notFor": "겨울 코트를 여러 벌 상시 관리하려는 분"
  },
  {
    "id": "lg-rd20gng-objet",
    "icon": "i-dry",
    "rank": 33,
    "cat": "dry",
    "brand": "LG전자",
    "name": "LG 트롬 오브제컬렉션 건조기 20kg RD20GNG (네이처그린, 방문설치)",
    "short": "LG 트롬 오브제 20kg",
    "summary": "20kg 프리미엄 건조기",
    "price": 1347380,
    "listPrice": 1890000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "용량",
        "20kg"
      ],
      [
        "모델",
        "RD20GNG"
      ],
      [
        "색상",
        "네이처그린"
      ],
      [
        "설치",
        "방문설치"
      ],
      [
        "리뷰",
        "2,835건 평점 5.0"
      ]
    ],
    "reasons": "LG 트롬 20kg 건조기입니다. 배수 펌프와 필터 구조가 안정적이고 A/S망이 넓어, 대용량 건조기를 오래 쓰려는 분에게 맞습니다. 189만원 정가에서 54만원 할인된 가격입니다.",
    "checkpoints": [
      "배수 방식(직수 연결/물통)과 설치 환경을 확인하세요.",
      "20kg와 21kg는 실사용 차이가 크지 않습니다. 가격·색상으로 비교하세요.",
      "필터 청소 주기를 지키지 않으면 건조 시간이 길어집니다.",
      "오브제 색상이 주방 가전과 맞는지 실물 색을 확인하세요."
    ],
    "tags": [
      "LG",
      "트롬",
      "오브제",
      "건조기",
      "20kg"
    ],
    "pair": [
      "samsung-dv21dg8200bv",
      "lg-dryer-10kg"
    ],
    "image": "images/products/lg-rd20gng-objet.jpg",
    "affiliateUrl": "https://link.coupang.com/a/jnSzkCoT92",
    "searchQuery": "LG 트롬 오브제 건조기 20kg RD20GNG",
    "drawback": "134만원대로 삼성 21kg보다 31만 1,140원 비싸고, 오브제 색상은 주방·세탁실 인테리어와 맞춰야 합니다.",
    "notFor": "100만원 이하 예산, 색상 선택이 자유롭지 않은 임대 주택",
    "season": "winter",
    "affiliateType": "partners",
    "imageReady": true,
    "fallback": "images/fallback/laundry.svg"
  },
  {
    "id": "samsung-dv21dg8200bv",
    "icon": "i-dry",
    "rank": 34,
    "cat": "dry",
    "brand": "삼성전자",
    "name": "삼성 AI 건조기 21kg DV21DG8200BV (블랙캐비어, 방문설치)",
    "short": "삼성 AI 건조기 21kg",
    "summary": "21kg 대용량 AI 건조기",
    "price": 1036240,
    "listPrice": 1599000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "용량",
        "21kg"
      ],
      [
        "모델",
        "DV21DG8200BV"
      ],
      [
        "색상",
        "블랙캐비어"
      ],
      [
        "설치",
        "방문설치"
      ],
      [
        "리뷰",
        "3,163건 평점 5.0"
      ]
    ],
    "reasons": "21kg 대용량 AI 건조기입니다. 이불·패딩까지 한 번에 돌릴 수 있어 겨울철 빨래 적체를 줄이는 용도이고, 리뷰 3,163건으로 사용 후기가 가장 많은 축입니다. 정가 159만 9천원에서 56만원 할인된 상태입니다.",
    "checkpoints": [
      "설치 폭 70cm·깊이 90cm와 배수 호스 경로를 먼저 재세요.",
      "21kg는 4~5인 가구 기준입니다. 1~2인이면 10kg대로 충분합니다.",
      "히트펌프 방식 소비전력과 건조 시간을 확인하세요.",
      "건조기 필터 2개(응축·먼지) 청소 주기를 함께 확인하세요."
    ],
    "tags": [
      "삼성",
      "AI건조기",
      "21kg",
      "히트펌프",
      "방문설치"
    ],
    "pair": [
      "lg-rd20gng-objet",
      "samsung-dryer-10kg"
    ],
    "image": "images/products/samsung-dv21dg8200bv.jpg",
    "affiliateUrl": "https://link.coupang.com/a/jnSyrU5N3A",
    "searchQuery": "삼성 AI 건조기 21kg DV21DG8200BV",
    "drawback": "21kg는 본체 폭·깊이가 커서 세탁실 문 폭과 통과 치수를 먼저 확인해야 하고, 1~2인 가구에는 과합니다.",
    "notFor": "원룸·1~2인 가구, 설치 공간이 60cm 이하인 집",
    "season": "winter",
    "affiliateType": "partners",
    "imageReady": true,
    "fallback": "images/fallback/laundry.svg"
  },
  {
    "id": "samsung-dryer-10kg",
    "icon": "i-dry",
    "rank": 35,
    "cat": "dry",
    "brand": "삼성전자",
    "name": "삼성 비스포크 그랑데 AI 슬림 건조기 10kg (DV10BB8440GH)",
    "short": "비스포크 그랑데 AI 10kg",
    "summary": "10kg 히트펌프, 겨울 빨래를 당일 끝",
    "price": 915000,
    "listPrice": 1298000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "용량",
        "10kg"
      ],
      [
        "방식",
        "히트펌프"
      ],
      [
        "에너지등급",
        "1등급"
      ],
      [
        "코스",
        "40여 종"
      ],
      [
        "소음",
        "62dB"
      ],
      [
        "크기",
        "686×984×846mm"
      ]
    ],
    "reasons": "겨울에는 실내 건조가 습도와 곰팡이를 만듭니다. 10kg 히트펌프면 이불 한 장과 수건 10장을 한 번에 말립니다. AI 건조는 옷감 무게와 습도로 시간을 정해 과건조를 줄입니다.",
    "checkpoints": [
      "설치 공간이 폭 70cm, 깊이 90cm 필요합니다. 문 열림 여유까지 보세요.",
      "히트펌프는 건조에 2~3시간 걸립니다. 히터식 1시간보다 느립니다.",
      "필터를 매번 비우고, 열교환기 청소는 3개월에 한 번입니다.",
      "배수 호스를 연결하면 물통을 비우지 않아도 됩니다. 설치 기사에게 요청하세요."
    ],
    "tags": [
      "건조기",
      "10kg",
      "히트펌프",
      "삼성",
      "겨울빨래"
    ],
    "pair": [
      "lg-dryer-10kg",
      "samsung-airdresser"
    ],
    "image": "images/products/samsung-dryer-10kg.jpg",
    "imageReady": true,
    "fallback": "images/fallback/laundry.svg",
    "affiliateUrl": "https://link.coupang.com/a/jmu9tL1Zg4",
    "affiliateType": "partners",
    "searchQuery": "삼성 비스포크 그랑데 AI 슬림 건조기 DV10BB8440GH",
    "season": "winter",
    "drawback": "설치 공간이 폭 70cm·깊이 90cm 필요하고, 건조에 2~3시간 걸립니다.",
    "notFor": "설치 폭이 60cm로 한정된 집"
  },
  {
    "id": "lg-dryer-10kg",
    "icon": "i-dry",
    "rank": 36,
    "cat": "dry",
    "brand": "LG전자",
    "name": "LG 트롬 건조기 10kg (RH10WTA, 히트펌프)",
    "short": "트롬 건조기 10kg",
    "summary": "LG 서비스망과 10kg 히트펌프의 안정판",
    "price": 818130,
    "listPrice": 1190000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "용량",
        "10kg"
      ],
      [
        "방식",
        "히트펌프"
      ],
      [
        "에너지등급",
        "1등급"
      ],
      [
        "코스",
        "30여 종"
      ],
      [
        "소음",
        "63dB"
      ],
      [
        "무게",
        "76kg"
      ]
    ],
    "reasons": "LG는 건조기 A/S 기사 방문이 빠른 편이고 부품 값도 삼성과 비슷합니다. 10kg 히트펌프라 1회 1.5kWh 안팎으로 전기요금 부담이 적습니다. 세탁기 위에 올리는 직렬 설치도 됩니다.",
    "checkpoints": [
      "직렬 설치 키트가 별도입니다. 세탁기 모델과 호환되는지 확인하세요.",
      "히트펌프 건조기는 겨울 실내 온도를 2~3도 올립니다. 좁은 공간은 환기가 필요합니다.",
      "보증은 본체 2년, 모터 10년입니다. 연장 보증 가입 여부를 보세요.",
      "설치 시 배수 호스 연결과 수평 조절을 요청하세요."
    ],
    "tags": [
      "건조기",
      "10kg",
      "LG",
      "히트펌프",
      "직렬설치"
    ],
    "pair": [
      "samsung-dryer-10kg",
      "lg-styler"
    ],
    "image": "images/products/lg-dryer-10kg.jpg",
    "imageReady": true,
    "fallback": "images/fallback/laundry.svg",
    "affiliateUrl": "https://link.coupang.com/a/jmvaF1WG6e",
    "affiliateType": "partners",
    "searchQuery": "LG 트롬 건조기 RH10WTA",
    "season": "winter",
    "drawback": "직렬 설치 키트가 별도이고, 히트펌프 건조라 실내 온도를 2~3도 올립니다.",
    "notFor": "세탁기 위에 올려야 하는데 키트 호환을 확인하지 않은 분"
  },
  {
    "id": "samsung-airdresser-compact",
    "aliases": [
      "samsung-airdresser-compact"
    ],
    "slug": "lg-styler-slim-s3bf",
    "icon": "i-dry",
    "rank": 37,
    "cat": "dry",
    "brand": "LG전자",
    "name": "LG 스타일러 슬림 3벌 (S3BF, 린넨블랙)",
    "short": "LG 스타일러 슬림 3벌",
    "summary": "폭이 좁은 3벌 스타일러, 현관 옆에 세워 두는 관리",
    "price": 629000,
    "listPrice": 1420000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "S3BF"
      ],
      [
        "수용량",
        "3벌"
      ],
      [
        "색상",
        "린넨블랙"
      ],
      [
        "설치",
        "방문설치"
      ],
      [
        "방식",
        "히트펌프 건조"
      ],
      [
        "부가",
        "미세먼지 제거·탈취"
      ]
    ],
    "reasons": "스타일러를 두고 싶지만 자리가 없는 집을 위한 슬림 모델입니다. 3벌이라 셔츠·니트를 돌아가며 관리하고, 현관 옆에 세워 두면 외투를 바로 넣을 수 있습니다. 정가 142만원에서 62만원대로 내려와 있어 지금 사는 쪽이 유리합니다.",
    "checkpoints": [
      "3벌은 셔츠 기준입니다. 두꺼운 코트는 2벌이 한계입니다.",
      "높이가 180cm 안팎입니다. 천장 높이와 문 통과 폭을 확인하세요.",
      "건조 기능은 제한적입니다. 젖은 옷을 말리는 용도가 아닙니다.",
      "전용 물통이 필요하고 2주마다 비워야 합니다."
    ],
    "tags": [
      "스타일러",
      "슬림",
      "3벌",
      "오피스텔",
      "LG"
    ],
    "pair": [
      "lg-styler",
      "hail-mini-dryer"
    ],
    "image": "images/products/samsung-airdresser-compact.jpg",
    "imageReady": true,
    "fallback": "images/fallback/laundry.svg",
    "affiliateUrl": "https://link.coupang.com/a/jmvgfBB95g",
    "affiliateType": "partners",
    "searchQuery": "LG 스타일러 슬림 S3BF",
    "season": "winter",
    "drawback": "높이 180cm라 천장 높이와 문 통과 폭을 확인해야 하고, 건조 기능은 제한적입니다.",
    "notFor": "젖은 옷을 말리는 용도로 쓰려는 분"
  },
  {
    "id": "iris-futon-dryer",
    "aliases": [
      "iris-futon-dryer"
    ],
    "slug": "iris-kfk-w1-wp",
    "icon": "i-dry",
    "rank": 38,
    "cat": "dry",
    "brand": "아이리스",
    "name": "아이리스 오야마 이불 건조기 칼라리에 트윈 노즐 (KFK-W1-WP)",
    "short": "아이리스 이불건조기",
    "summary": "노즐 두 개로 이불 속까지, 겨울 결로 대비",
    "price": 184260,
    "listPrice": 178090,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "KFK-W1-WP"
      ],
      [
        "방식",
        "온풍 노즐 이불 건조"
      ],
      [
        "노즐",
        "트윈(2구)"
      ],
      [
        "색상",
        "화이트"
      ],
      [
        "부가",
        "진드기·습기 제거 모드"
      ],
      [
        "설치",
        "바닥 거치형"
      ]
    ],
    "reasons": "겨울 이불은 세탁보다 '습기'가 문제입니다. 노즐 두 개를 이불 속에 넣고 1~2시간 돌리면 속까지 마릅니다. 건조기 살 돈·자리 없이 이불·요를 관리하는 쪽이고, 장마철 없이도 결로가 심한 집에 맞습니다.",
    "checkpoints": [
      "이불 전체가 아니라 노즐이 닿는 부분부터 마릅니다. 중간에 한 번 뒤집으세요.",
      "1회 1~2시간, 소비전력은 600W 안팎입니다.",
      "노즐과 호스가 부피를 차지합니다. 보관 자리를 먼저 정하세요.",
      "이불 외에 신발·옷장에도 쓸 수 있지만, 한 번에 한 곳만 두세요."
    ],
    "tags": [
      "이불건조기",
      "결로",
      "아이리스",
      "노즐",
      "겨울"
    ],
    "pair": [
      "lg-styler",
      "samsung-airdresser"
    ],
    "image": "images/products/iris-futon-dryer.jpg",
    "imageReady": true,
    "fallback": "images/fallback/laundry.svg",
    "affiliateUrl": "https://link.coupang.com/a/js9PZEXMc0",
    "affiliateType": "partners",
    "searchQuery": "아이리스 이불 건조기 KFK-W1-WP",
    "season": "winter",
    "drawback": "이불 전체를 한 번에 말리지는 못하고, 호스·노즐을 둘 자리가 필요합니다.",
    "notFor": "두꺼운 이불을 통째로 말리려는 분, 보관 공간이 없는 원룸"
  },
  {
    "id": "shinil-shoe-dryer",
    "aliases": [
      "shinil-shoe-dryer"
    ],
    "slug": "shinil-scd-c500ja",
    "icon": "i-dry",
    "rank": 39,
    "cat": "dry",
    "brand": "신일",
    "name": "신일전자 신발건조기 다용도건조기 (SCD-C500JA)",
    "short": "신일 신발건조기",
    "summary": "젖은 신발·장갑을 다음 날 아침에",
    "price": 92860,
    "listPrice": 150000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "SCD-C500JA"
      ],
      [
        "방식",
        "온풍 건조"
      ],
      [
        "색상",
        "화이트·블랙"
      ],
      [
        "용도",
        "신발·장갑·모자"
      ],
      [
        "타이머",
        "자동 꺼짐"
      ],
      [
        "설치",
        "바닥 거치형"
      ]
    ],
    "reasons": "겨울에는 눈·비에 젖은 신발이 다음 날까지 축축합니다. 신발 두 켤레를 세워 넣고 1~2시간 돌리면 아침에 바로 신을 수 있습니다. 장갑·모자·헬멧 안감까지 말릴 수 있어 현관에 하나 두면 겨울 내내 씁니다.",
    "checkpoints": [
      "가죽 신발은 저온으로 오래 말리세요. 고온은 가죽을 상하게 합니다.",
      "신발 두 켤레 이상은 한 번에 안 들어갑니다.",
      "냄새가 심한 신발은 건조 전에 탈취제를 뿌리세요.",
      "필터·히터에 먼지가 쌓이면 화재 위험이 있습니다. 시즌 전 청소하세요."
    ],
    "tags": [
      "신발건조기",
      "신일",
      "장갑",
      "결로",
      "현관"
    ],
    "pair": [
      "lg-styler",
      "samsung-airdresser"
    ],
    "image": "images/products/shinil-shoe-dryer.jpg",
    "imageReady": true,
    "fallback": "images/fallback/laundry.svg",
    "affiliateUrl": "https://link.coupang.com/a/js9RffPV0e",
    "affiliateType": "partners",
    "searchQuery": "신일 신발건조기 SCD-C500JA",
    "season": "winter",
    "drawback": "신발 두 켤레가 한계이고, 가죽·등산화는 고온 건조에 약해 저온으로 오래 돌려야 합니다.",
    "notFor": "등산화·가죽 부츠 여러 켤레를 한 번에 말리려는 분"
  },
  {
    "id": "hail-mini-dryer",
    "aliases": [
      "hail-mini-dryer"
    ],
    "slug": "cuckoo-minicare-ccd-a0310aw",
    "icon": "i-dry",
    "rank": 40,
    "cat": "dry",
    "brand": "쿠쿠",
    "name": "쿠쿠 스테인리스 드럼 미니케어 건조기 3kg (CCD-A0310AW)",
    "short": "쿠쿠 미니케어 3kg",
    "summary": "1인 가구·아기 옷만 골라 말리는 3kg",
    "price": 230150,
    "listPrice": null,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "CCD-A0310AW"
      ],
      [
        "용량",
        "3kg"
      ],
      [
        "드럼",
        "스테인리스"
      ],
      [
        "색상",
        "화이트"
      ],
      [
        "설치",
        "고객 직접설치"
      ],
      [
        "형태",
        "소형(베란다 설치 가능)"
      ]
    ],
    "reasons": "10kg 건조기는 1인 가구에 과합니다. 3kg 미니 건조기는 속옷·수건·아기 옷을 매일 돌리기 좋고, 폭이 좁아 베란다에 들어갑니다. 스테인리스 드럼이라 냄새가 덜 배고, 22만원대라 본전을 뽑는 시간이 짧습니다.",
    "checkpoints": [
      "히터식인지 히트펌프인지 확인하세요. 히터식은 전기요금이 2배 이상입니다.",
      "3kg은 셔츠 5장 정도입니다. 이불은 안 됩니다.",
      "배기형이면 습한 공기를 내보낼 구멍이 필요합니다. 창문이나 배기구를 확인하세요.",
      "고객 직접설치 상품입니다. 혼자 옮길 수 있는 무게인지 확인하세요."
    ],
    "tags": [
      "미니건조기",
      "3kg",
      "1인가구",
      "아기옷",
      "쿠쿠"
    ],
    "pair": [
      "samsung-dryer-10kg",
      "samsung-airdresser-compact"
    ],
    "image": "images/products/hail-mini-dryer.jpg",
    "imageReady": true,
    "fallback": "images/fallback/laundry.svg",
    "affiliateUrl": "https://link.coupang.com/a/jmveSIA1OS",
    "affiliateType": "partners",
    "searchQuery": "쿠쿠 미니케어 건조기 CCD-A0310AW",
    "season": "winter",
    "drawback": "3kg은 셔츠 5장 정도로 이불은 안 되고, 고객 직접설치 상품입니다.",
    "notFor": "이불 건조가 필요한 집, 설치를 직접 하기 어려운 분"
  },
  {
    "id": "lumenar-bath-wall-heater",
    "aliases": [
      "lumenar-bath-wall-heater"
    ],
    "slug": "lumenar-warmer-frame",
    "icon": "i-spark",
    "rank": 41,
    "cat": "bath",
    "brand": "루메나",
    "name": "루메나 벽걸이 욕실 온풍기 (WARMER FRAME, 그레이시 베이지)",
    "short": "루메나 욕실 온풍기",
    "summary": "벽에 붙이는 3초 온풍, 샤워 전 3분",
    "price": 129000,
    "listPrice": 189000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "WARMER FRAME"
      ],
      [
        "방식",
        "PTC 온풍"
      ],
      [
        "설치",
        "벽걸이(무타공 옵션)"
      ],
      [
        "색상",
        "그레이시 베이지"
      ],
      [
        "부가",
        "리모컨·타이머"
      ],
      [
        "안전",
        "생활방수·과열 차단"
      ]
    ],
    "reasons": "욕실 난방은 샤워 전 3~5분이면 충분합니다. 벽에 붙는 프레임형이라 바닥 자리를 차지하지 않고, 무타공으로도 달 수 있어 전세·오피스텔에서도 설치가 됩니다. 12만원대라 욕실 하나에 제대로 된 난방을 넣는 가격입니다.",
    "checkpoints": [
      "욕실용은 생활방수(IPX4 안팎) 등급을 꼭 확인하세요. 일반 온풍기는 습기에 약합니다.",
      "무타공 설치는 접착력이 떨어지면 떨어질 수 있습니다. 타일 상태를 확인하세요.",
      "콘센트 위치가 욕실 밖이면 연장선이 물에 닿지 않게 하세요.",
      "샤워 중에는 물이 직접 닿지 않는 자리에 두세요."
    ],
    "tags": [
      "욕실난방",
      "온풍기",
      "루메나",
      "벽걸이",
      "샤워"
    ],
    "pair": [
      "hankyung-bath-heater",
      "emtech-foot-warmer"
    ],
    "image": "images/products/lumenar-bath-wall-heater.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/js95nX3eou",
    "affiliateType": "partners",
    "searchQuery": "루메나 벽걸이 욕실 온풍기 WARMER FRAME",
    "season": "winter",
    "drawback": "욕실 한 칸만 데우는 용도라 거실·방에는 부족하고, 무타공 접착은 벽 상태에 따라 약합니다.",
    "notFor": "욕실 전체를 오래 데우려는 분, 타일 벽이 아닌 자리"
  },
  {
    "id": "hankyung-bath-heater",
    "aliases": [
      "hankyung-bath-heater"
    ],
    "slug": "hankyung-bath-heater-27",
    "icon": "i-spark",
    "rank": 42,
    "cat": "bath",
    "brand": "한경희생활과학",
    "name": "한경희 3초발열 IP24 욕실 온풍기 (벽걸이형, 리모컨)",
    "short": "한경희 욕실 온풍기",
    "summary": "IP24 방수에 리모컨, 7만원대",
    "price": 79900,
    "listPrice": 129900,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "27년형 욕실온풍기"
      ],
      [
        "방식",
        "PTC 온풍"
      ],
      [
        "방수",
        "IP24"
      ],
      [
        "설치",
        "무타공 벽걸이"
      ],
      [
        "조작",
        "리모컨·전자식"
      ],
      [
        "색상",
        "화이트"
      ]
    ],
    "reasons": "IP24 생활방수에 리모컨까지 넣고 7만원대입니다. 샤워 전에 리모컨으로 켜 두면 들어갈 때 따뜻하고, 전자식이라 온도·타이머 설정이 세밀합니다. 무타공 벽걸이라 전세에서도 설치 부담이 적습니다.",
    "checkpoints": [
      "IP24는 물보라 방수입니다. 물을 직접 뿌리거나 담그면 안 됩니다.",
      "PTC 3초 발열이라도 욕실 전체가 데워지려면 5분은 걸립니다.",
      "리모컨은 욕실 밖에 두면 습기로 고장이 줄어듭니다.",
      "같은 회로에 드라이어·전기요를 함께 꽂지 마세요."
    ],
    "tags": [
      "욕실난방",
      "IP24",
      "한경희",
      "리모컨",
      "무타공"
    ],
    "pair": [
      "lumenar-bath-wall-heater",
      "emtech-foot-warmer"
    ],
    "image": "images/products/hankyung-bath-heater.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/js9Zh3ZwM8",
    "affiliateType": "partners",
    "searchQuery": "한경희 욕실 온풍기 IP24 무타공",
    "season": "winter",
    "drawback": "7만원대라 출력이 크지 않아 넓은 욕실(2평 이상)에서는 효과가 약합니다.",
    "notFor": "넓은 욕실·드레스룸을 한 번에 데우려는 분"
  },
  {
    "id": "emtech-foot-warmer",
    "aliases": [
      "emtech-foot-warmer"
    ],
    "slug": "emtech-ihp-919",
    "icon": "i-spark",
    "rank": 43,
    "cat": "bath",
    "brand": "이메텍",
    "name": "이메텍 프리미엄 풋워머 (IHP-919, 54×52cm)",
    "short": "이메텍 풋워머",
    "summary": "발만 데우는 7만원대, 난방비 가장 적게",
    "price": 76900,
    "listPrice": 109000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "IHP-919"
      ],
      [
        "크기",
        "54×52cm"
      ],
      [
        "방식",
        "전기 온열(발 난방)"
      ],
      [
        "색상",
        "그레이"
      ],
      [
        "특징",
        "저전력·타이머"
      ],
      [
        "관리",
        "커버 분리 세척"
      ]
    ],
    "reasons": "발은 체온의 중심입니다. 발만 데우면 방 전체를 데우지 않고도 훨씬 덜 춥고, 소비전력도 난방기의 10분의 1 수준입니다. 이메텍은 전기요·풋워머를 오래 만들어 온 브랜드로, 7만원대면 10년 쓰는 계산이 맞습니다.",
    "checkpoints": [
      "발이 들어가는 구조라 신발을 신은 채로는 쓰기 어렵습니다.",
      "커버를 세탁할 수 있는지 확인하세요. 땀이 차면 냄새가 납니다.",
      "장시간 쓰면 발이 저릴 수 있습니다. 1~2시간마다 쉬세요.",
      "전원선이 발에 걸리지 않게 바닥에 고정하세요."
    ],
    "tags": [
      "풋워머",
      "이메텍",
      "발난방",
      "저전력",
      "재택"
    ],
    "pair": [
      "lumenar-bath-wall-heater",
      "hankyung-bath-heater"
    ],
    "image": "images/products/emtech-foot-warmer.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/js96GtPIkK",
    "affiliateType": "partners",
    "searchQuery": "이메텍 프리미엄 풋워머 IHP-919",
    "season": "winter",
    "drawback": "발만 따뜻해져 상체가 추우면 결국 다른 난방기를 켜게 되고, 발을 넣고 빼는 구조라 이동이 불편합니다.",
    "notFor": "거실에서 여럿이 함께 쓰려는 분, 서서 일하는 자리"
  },
  {
    "id": "hanil-mini-heater",
    "aliases": [
      "hanil-mini-heater"
    ],
    "slug": "hanil-hef-1000ue",
    "icon": "i-spark",
    "rank": 44,
    "cat": "bath",
    "brand": "한일",
    "name": "한일 PTC 미니 온풍기 (HEF-1000UE, 화이트)",
    "short": "한일 미니 온풍기",
    "summary": "책상 위 4만원대, 손끝 난방",
    "price": 43900,
    "listPrice": 79900,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "HEF-1000UE"
      ],
      [
        "방식",
        "PTC 온풍"
      ],
      [
        "색상",
        "화이트"
      ],
      [
        "크기",
        "탁상형"
      ],
      [
        "특징",
        "저소음·과열 차단"
      ],
      [
        "전원",
        "220V"
      ]
    ],
    "reasons": "재택·사무실 책상 위에 두는 미니 온풍기입니다. PTC라 전원을 넣으면 바로 따뜻한 바람이 나오고, 4만원대라 사무실 책상에 하나 두기 부담이 없습니다. 한일 브랜드라 A/S도 국내에서 받습니다.",
    "checkpoints": [
      "미니 온풍기는 손·발 가까이 대는 용도입니다. 방을 데우지 못합니다.",
      "사무실에서 쓰면 같은 멀티탭에 모니터·노트북을 함께 꽂지 마세요.",
      "필터가 없어 먼지가 들어가기 쉽습니다. 시즌마다 흡입구를 청소하세요.",
      "소음이 40dB 안팎입니다. 회의 중에는 끄는 편이 좋습니다."
    ],
    "tags": [
      "미니온풍기",
      "한일",
      "책상",
      "사무실",
      "PTC"
    ],
    "pair": [
      "lumenar-bath-wall-heater",
      "hankyung-bath-heater"
    ],
    "image": "images/products/hanil-mini-heater.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/js99iC6fD2",
    "affiliateType": "partners",
    "searchQuery": "한일 PTC 미니 온풍기 HEF-1000UE",
    "season": "winter",
    "drawback": "출력이 작아 상체·손만 데우는 수준이고, 방 전체 난방에는 쓸 수 없습니다.",
    "notFor": "방 하나를 데우려는 분, 침실 취침용"
  },
  {
    "id": "zespa-heating-pad",
    "aliases": [
      "zespa-heating-pad"
    ],
    "slug": "zespa-shp6751",
    "icon": "i-spark",
    "rank": 45,
    "cat": "bath",
    "brand": "제스파",
    "name": "제스파 전기 온열 찜질기 (SHP6751, 곰돌이네이비)",
    "short": "제스파 온열 찜질기",
    "summary": "3만원대 국내제조, 어깨·허리·배",
    "price": 35900,
    "listPrice": 76000,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "SHP6751"
      ],
      [
        "방식",
        "전기 온열(면상발열)"
      ],
      [
        "색상",
        "곰돌이네이비"
      ],
      [
        "용도",
        "어깨·허리·배 찜질"
      ],
      [
        "제조",
        "국내제조"
      ],
      [
        "관리",
        "커버 분리 세척"
      ]
    ],
    "reasons": "겨울철 어깨·허리 결림은 추위와 함께 옵니다. 전기 찜질기는 3만원대로, 온도 조절과 타이머가 있어 20분씩 쓰기 좋습니다. 국내제조라 안전 인증과 A/S가 확실하고, 커버를 벗겨 세탁할 수 있습니다.",
    "checkpoints": [
      "찜질은 20분을 넘기지 마세요. 화상 위험이 있습니다.",
      "잠들면 자동 꺼짐이 되는지 확인하세요.",
      "당뇨·혈액순환 질환이 있으면 사용 전에 의사와 상의하세요.",
      "커버 세탁 후 완전히 말린 뒤 사용하세요."
    ],
    "tags": [
      "찜질기",
      "제스파",
      "어깨",
      "허리",
      "국내제조"
    ],
    "pair": [
      "lumenar-bath-wall-heater",
      "hankyung-bath-heater"
    ],
    "image": "images/products/zespa-heating-pad.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/js9295xA7w",
    "affiliateType": "partners",
    "searchQuery": "제스파 전기 온열 찜질기 SHP6751",
    "season": "winter",
    "drawback": "찜질은 일시적 온감이라 난방을 대신하지 못하고, 20분 이상 쓰면 화상 위험이 있습니다.",
    "notFor": "방을 데우려는 분, 잠들 때 켜 두려는 분"
  },
  {
    "id": "hanil-electric-knee-blanket",
    "aliases": [
      "hanil-electric-knee-blanket"
    ],
    "slug": "hanil-sj-033",
    "icon": "i-spark",
    "rank": 46,
    "cat": "bath",
    "brand": "성진의료기",
    "name": "한일전기 전기 무릎담요 (SJ-033, 80×100)",
    "short": "한일전기 무릎담요",
    "summary": "3만원대 무릎담요, 앉아 있는 시간을 데운다",
    "price": 35000,
    "listPrice": null,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "SJ-033"
      ],
      [
        "크기",
        "80×100cm"
      ],
      [
        "방식",
        "전기 온열(면상발열)"
      ],
      [
        "색상",
        "그레이"
      ],
      [
        "특징",
        "USB·저전력"
      ],
      [
        "관리",
        "컨트롤러 분리 세탁"
      ]
    ],
    "reasons": "재택·독서·TV 볼 때 무릎에 덮는 전기 담요입니다. 80×100cm라 무릎과 발을 함께 덮고, 소비전력이 낮아 하루 종일 켜 둬도 부담이 적습니다. 3만원대라 소파·침대에 하나씩 두는 선택이 됩니다.",
    "checkpoints": [
      "무릎담요는 상체를 덮지 못합니다. 어깨가 추우면 별도 담요를 겹치세요.",
      "USB 전원은 보조배터리 용량에 따라 사용 시간이 짧습니다.",
      "접어서 보관할 때 열선이 꺾이지 않게 하세요.",
      "세탁은 컨트롤러·케이블을 분리한 단독 세탁만."
    ],
    "tags": [
      "무릎담요",
      "전기담요",
      "한일전기",
      "재택",
      "저전력"
    ],
    "pair": [
      "lumenar-bath-wall-heater",
      "hankyung-bath-heater"
    ],
    "image": "images/products/hanil-electric-knee-blanket.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/js974p7F2y",
    "affiliateType": "partners",
    "searchQuery": "한일전기 전기 무릎담요 SJ-033",
    "season": "winter",
    "drawback": "덮는 면적이 좁아 상체는 따뜻하지 않고, USB 전원은 출력이 낮아 금방 따뜻해지지 않습니다.",
    "notFor": "침대에서 밤새 쓰려는 분, 넓은 면적을 덮으려는 분"
  },
  {
    "id": "lounis-foot-heater",
    "aliases": [
      "lounis-foot-heater"
    ],
    "slug": "lounis-partition-foot-heater",
    "icon": "i-spark",
    "rank": 47,
    "cat": "bath",
    "brand": "루니스",
    "name": "루니스 발난로 파티션 히터 (3면, 무릎담요 포함)",
    "short": "루니스 발난로",
    "summary": "3면 파티션으로 발·다리를 감싸는 난방",
    "price": 35700,
    "listPrice": 59900,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "3면 파티션"
      ],
      [
        "방식",
        "히팅패드(면상발열)"
      ],
      [
        "구성",
        "무릎담요 포함"
      ],
      [
        "색상",
        "그레이"
      ],
      [
        "형태",
        "발 들어가는 파티션형"
      ],
      [
        "안전",
        "과열 차단"
      ]
    ],
    "reasons": "발난로는 세 면을 세워 발과 다리를 감싸는 방식이라, 같은 전력으로 온풍기보다 몸이 따뜻하게 느껴집니다. 무릎담요가 함께 와 다리까지 덮이고, 3만원대라 책상 아래·소파 앞에 두기 좋습니다.",
    "checkpoints": [
      "발을 넣고 나오는 구조라 의자 높이와 간격을 확인하세요.",
      "열판에 직접 피부가 닿으면 화상 위험이 있습니다. 양말을 신으세요.",
      "무릎담요는 세탁 가능 여부를 확인하세요.",
      "3면이 열리므로 벽과 10cm 이상 띄워 두세요."
    ],
    "tags": [
      "발난로",
      "파티션",
      "루니스",
      "무릎담요",
      "책상"
    ],
    "pair": [
      "lumenar-bath-wall-heater",
      "hankyung-bath-heater"
    ],
    "image": "images/products/lounis-foot-heater.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/js90IZuJNY",
    "affiliateType": "partners",
    "searchQuery": "루니스 발난로 파티션 히터",
    "season": "winter",
    "drawback": "발을 넣고 있어야 효과가 있고, 열판이 뜨거워 맨발로 오래 두면 화상 위험이 있습니다.",
    "notFor": "서서 일하는 자리, 거실 전체 난방"
  },
  {
    "id": "hankyung-heated-cushion",
    "aliases": [
      "hankyung-heated-cushion"
    ],
    "slug": "hankyung-hp-400r",
    "icon": "i-spark",
    "rank": 48,
    "cat": "bath",
    "brand": "한경희생활과학",
    "name": "한경희 실리콘 양면 발열 USB 온열 방석 (HP-400R)",
    "short": "한경희 온열 방석",
    "summary": "USB로 데우는 40cm 방석, 의자 한 자리",
    "price": 29900,
    "listPrice": 69900,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "HP-400R"
      ],
      [
        "크기",
        "400×400×20mm"
      ],
      [
        "방식",
        "실리콘 면상발열(USB)"
      ],
      [
        "색상",
        "그레이"
      ],
      [
        "전원",
        "USB"
      ],
      [
        "관리",
        "커버 분리 세탁"
      ]
    ],
    "reasons": "의자에 앉아 있는 시간이 긴 사람에게 방석 하나가 난방기보다 실효가 있습니다. 실리콘 발열체라 접혀도 무리가 없고, USB 전원이라 사무실·차 안에서도 씁니다. 3만원 안팎이라 하나 사 두면 겨울 내내 씁니다.",
    "checkpoints": [
      "USB 전원은 5V·2A 이상 포트에서 제대로 작동합니다.",
      "40cm 방석이라 엉덩이만 덮습니다. 허리는 별도로 보세요.",
      "보조배터리로 쓰면 용량에 따라 2~4시간입니다.",
      "커버 세탁 후 발열부가 완전히 마르도록 하세요."
    ],
    "tags": [
      "온열방석",
      "USB",
      "한경희",
      "사무실",
      "의자"
    ],
    "pair": [
      "lumenar-bath-wall-heater",
      "hankyung-bath-heater"
    ],
    "image": "images/products/hankyung-heated-cushion.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/js94iEd8hw",
    "affiliateType": "partners",
    "searchQuery": "한경희 USB 온열 방석 HP-400R",
    "season": "winter",
    "drawback": "엉덩이만 따뜻해지고, USB 출력이 낮아 최고 온도까지 오래 걸립니다.",
    "notFor": "방 전체를 데우려는 분, 허리·어깨까지 따뜻하게 하려는 분"
  },
  {
    "id": "alocoria-hand-warmer",
    "aliases": [
      "alocoria-hand-warmer"
    ],
    "slug": "alocoria-wm503",
    "icon": "i-spark",
    "rank": 49,
    "cat": "bath",
    "brand": "알로코리아",
    "name": "알로코리아 충전식 손난로 보조배터리 알밤 (WM503)",
    "short": "알로코리아 손난로",
    "summary": "손난로 겸 보조배터리, 2만원대",
    "price": 24740,
    "listPrice": 86330,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "WM503"
      ],
      [
        "방식",
        "충전식 전기 손난로"
      ],
      [
        "부가",
        "보조배터리 겸용"
      ],
      [
        "색상",
        "베이지"
      ],
      [
        "구성",
        "C타입 케이블 포함"
      ],
      [
        "특징",
        "3단 온도"
      ]
    ],
    "reasons": "충전식 손난로는 출퇴근·등하교길에 가장 실용적인 방한템입니다. 알밤은 손난로로 쓰다가 보조배터리로도 쓸 수 있고, 3단 온도 조절에 C타입 충전이라 케이블을 따로 살 필요가 없습니다. 2만원대라 하나씩 들고 다니기 좋습니다.",
    "checkpoints": [
      "충전식은 2~3년 쓰면 배터리가 줄어듭니다. 교체가 안 되는 제품입니다.",
      "최고 온도는 50도 안팎입니다. 얇은 장갑 위로 쥐세요.",
      "비행기 기내 반입 용량 기준을 확인하세요.",
      "여름에는 보조배터리로만 쓰게 되니 방전 상태로 보관하지 마세요."
    ],
    "tags": [
      "손난로",
      "충전식",
      "알로코리아",
      "보조배터리",
      "출퇴근"
    ],
    "pair": [
      "lumenar-bath-wall-heater",
      "hankyung-bath-heater"
    ],
    "image": "images/products/alocoria-hand-warmer.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/js9105R8Fw",
    "affiliateType": "partners",
    "searchQuery": "알로코리아 충전식 손난로 알밤 WM503",
    "season": "winter",
    "drawback": "배터리 일체형이라 수명이 다하면 교체가 안 되고, 최고 온도는 난방기만큼 뜨겁지 않습니다.",
    "notFor": "장시간 야외 작업, 온열이 오래 지속되어야 하는 분"
  },
  {
    "id": "glenfield-heated-scarf",
    "aliases": [
      "glenfield-heated-scarf"
    ],
    "slug": "glenfield-shs-01",
    "icon": "i-spark",
    "rank": 50,
    "cat": "bath",
    "brand": "글랜필드",
    "name": "글랜필드 발열목도리 (SHS-01, 보조배터리 포함)",
    "short": "글랜필드 발열목도리",
    "summary": "목만 데우는 2만원대, 출근길 필수",
    "price": 26500,
    "listPrice": 58500,
    "priceSource": "쿠팡 판매가 · 2027-01-02 확인",
    "checkedAt": "2027-01-02",
    "specs": [
      [
        "모델",
        "SHS-01"
      ],
      [
        "방식",
        "나노그래핀 열선"
      ],
      [
        "구성",
        "목도리+보조배터리"
      ],
      [
        "색상",
        "아이보리"
      ],
      [
        "온도",
        "3단 조절"
      ],
      [
        "관리",
        "열선부 분리 후 손세탁"
      ]
    ],
    "reasons": "목을 데우면 같은 기온에서 훨씬 덜 춥습니다. 발열목도리는 보조배터리를 넣고 3단으로 온도를 조절하는 방식이라, 자전거·오토바이·새벽 배달처럼 바람을 맞는 이동에 특히 유용합니다. 2만원대라 하나 사 두면 겨울 내내 씁니다.",
    "checkpoints": [
      "보조배터리 포함 여부를 확인하세요. 없는 제품이 더 많습니다.",
      "열선이 들어 있어 세탁은 손세탁만, 완전히 말린 뒤 전원을 넣으세요.",
      "3단 최고 온도는 45~50도입니다. 목에 직접 대면 오래 쓰지 마세요.",
      "배터리 무게가 목에 걸립니다. 주머니형인지 확인하세요."
    ],
    "tags": [
      "발열목도리",
      "글랜필드",
      "방한",
      "출퇴근",
      "보조배터리"
    ],
    "pair": [
      "lumenar-bath-wall-heater",
      "hankyung-bath-heater"
    ],
    "image": "images/products/glenfield-heated-scarf.jpg",
    "imageReady": true,
    "fallback": "images/fallback/heat.svg",
    "affiliateUrl": "https://link.coupang.com/a/jtaaBImAQm",
    "affiliateType": "partners",
    "searchQuery": "글랜필드 발열목도리 SHS-01",
    "season": "winter",
    "drawback": "열선·배터리 무게가 목에 걸리고, 세탁이 자유롭지 않아 땀·냄새 관리가 번거롭습니다.",
    "notFor": "세탁을 자주 해야 하는 분, 목에 무게가 부담인 분"
  }
];
})();
