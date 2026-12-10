# 시즌 팩 (data/packs)

시즌마다 30선을 통째로 바꾸는 단위입니다.

```
data/packs/
  winter.js   ← 지금 있는 팩 (겨울 12~2월, 30개)
  spring.js   ← 3월 전에 추가 (형식 동일)
  summer.js   ← 6월 전에 추가
  autumn.js   ← 9월 전에 추가
```

## 규칙

- 파일 하나가 `window.CATEGORIES`(5개)와 `window.PRODUCTS`(30개)를 정의합니다.
  `data/products.js` 와 같은 형식이고, 각 상품에 `season: 'spring'` 처럼 시즌 id를 넣습니다.
- 분류 id는 시즌이 달라도 같게 씁니다: `climate`(가습·공기), `heat`(난방), `laundry`(건조·스타일러), `clean`(청소), `kitchen`(주방).
  여름 팩이라면 `climate` 안에 에어컨·제습기를 넣는 식입니다.
- `rank` 는 1~30 연속, 분류별 6개를 지켜야 `tests/validate.py` 가 통과합니다.
- 팩이 없으면 교체 스크립트가 **아무 것도 바꾸지 않고** 실패를 보고합니다. 이전 팩이 그대로 남습니다.

## 교체

```bash
# 지금 달 기준으로 무엇이 바뀌는지 확인
python3 scripts/season_rollover.py

# 실제 교체 (팩이 있을 때만)
python3 scripts/season_rollover.py --write
```

교체하면 `data/products.js` 가 새 팩으로 바뀌고, 이전 파일은
`data/backups/products-{이전시즌}-{YYYYMMDD}.js` 로 남습니다. 이어서
`scripts/render_static.py` 가 index.html 의 정적 목록·ItemList JSON-LD 를 새 팩에 맞춰 갱신합니다.

교체 이력은 `data/season-state.json` 에 남습니다.
