# 상품 사진 자리

다음 단계에서 상품 사진을 내려받아 이 폴더에 `{id}.jpg` 로 저장합니다.
파일명은 `data/packs/winter.js` 의 각 상품 `image` 값과 같습니다 (예: `lg-as183hwwa.jpg`).

저장한 뒤 해당 상품의 `imageReady` 를 `true` 로 바꾸고 `python3 scripts/season_rollover.py --sync` 를 실행하면
카드·상세·비교표가 실제 사진으로 바뀝니다. 파일이 없으면 `images/fallback/{분류}.svg` 가 대신 표시됩니다.
