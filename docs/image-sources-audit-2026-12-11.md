# 상품 이미지 출처 전수 조사 — 2026-12-11 (3차: 500/500 확정)

대상: `plusaction.github.io` 아래 공개 큐레이션 10개 사이트, 상품 이미지 **500장**(사이트별 50장).

- **1차**(같은 날): `japan-shorts-30`·`nextgen-beauty-30`·`car-gear-50`·`pet-premium-50`·`camping-gear-50` 250장을 각 사이트의 내려받기 기록(links.jsonl·links.txt·이미지 폴더)으로 확인.
- **2차**(같은 날): 출처 URL 기록이 없던 5개 사이트 250장을 쿠팡 파트너스 상품검색으로 다시 확인 → 243장 확보, 7장 미확인.
- **3차**(이번): 미확인 7장을 확정 출처 이미지로 **교체·기록** → 250/250 확정. **전체 500/500.**

검증 방법: 후보 URL의 이미지를 내려받아 **로컬 이미지와 픽셀 비교**(492×492로 정규화 후 채널별 평균절대차). 평균절대차 **3 미만이면 동일 이미지**로 판정했고, 실제 일치 건은 대부분 0.0(바이트 동일)이었다. 제조사 PNG를 492 사각으로 정규화한 3건은 "같은 변환을 거친 출처 이미지"와 비교했고, 남는 차이는 JPEG 재인코딩 오차(0.3~1.2)뿐이다.

## 1. 결과 요약

| 구분 | 장수 | 상태 |
|---|---:|---|
| 2차 대상 5개 사이트 — 출처 URL 확정 | **250/250** | ✅ 100% |
| └ 이번 작업에서 해소한 미확인 7건 | 7 | ✅ 아래 3절 |
| 1차 조사 확인분(나머지 5개 사이트) | 250 | ✅ 유지 |
| **전체** | **500/500** | **✅ 전량 출처 확인** |

- 기록 위치: 사이트별 `work/records.jsonl` (한 줄 = `{id, image, sourceUrl, sourcePath, host, verifiedDiff, sourceRecord}`). `desk-setup-curation`·`beauty-health-30`·`season-home-30`·`living-appliance-30`·`home-cafe-30` 다섯 사이트가 **각 50/50**로 채워졌다.
- `work/` 아래 기록은 배포 스크립트가 복사하지 않으므로 라이브 페이지 동작·용량에는 영향이 없다.
- 이번 3차에서 **이미지 파일 7장이 바뀌었다**(교체 6장 + 동일 확인 1장). 모두 492×492 JPEG이며 페이지에서 정상 표시를 확인했다.

## 2. 사이트별 기록 현황

| 사이트 | 이미지 | 출처 URL 기록 | 492×492 | 600×600 | 판정 |
|---|---:|---:|---:|---:|---|
| `desk-setup-30` (`projects/desk-setup-curation`) | 50 | **50** | 25 | 20 | ✅ 전량 확정 (3차 6건 해소) |
| `beauty-health-30` | 50 | **50** | 30 | 20 | ✅ 전량 확정 |
| `season-home-30` | 50 | **50** | 30 | 20 | ✅ 전량 확정 (3차 1건 해소) |
| `living-appliance-30` | 50 | **50** | 30 | 20 | ✅ 전량 확정 |
| `home-cafe-30` | 50 | **50** | 50 | 0 | ✅ 전량 확정 |
| `japan-shorts-30` | 50 | 1차 기록 | 50 | 0 | 1차 조사 확인(별도 기록) |
| `nextgen-beauty-30` | 30 | 1차 기록 | 50 | 0 | 1차 조사 확인(별도 기록) |
| `car-gear-50` | 50 | 1차 기록 | 50 | 0 | 1차 조사 확인(별도 기록) |
| `pet-premium-50` | 50 | 1차 기록 | 50 | 0 | 1차 조사 확인(별도 기록) |
| `camping-gear-50` | 50 | 1차 기록 | 50 | 0 | 1차 조사 확인(별도 기록) |

> 1차 5개 사이트 250장은 이 문서의 2차 `records.jsonl` 형식이 아니라 사이트별 기존 기록(`work/*/links.jsonl`·`links.txt`·`fetch_images.py` 내려받기 로그)으로 확인된 분량이다. 따라서 위 표의 "출처 URL 기록" 숫자는 2차 대상 5개 사이트에만 해당한다.

## 3. 미확인 7건 — 처리 내역 (전부 해소)

| 사이트 | 상품 id | 처리 | 확정 출처 | 차이 |
|---|---|---|---|---|
| desk | `odyssey-oled-g8` | **교체**: 삼성전자 공식 제품 이미지(G85SD, R-Dynamic 컷) → 492 사각 정규화 | `images.samsung.com/is/image/samsung/p6pim/us/ls34dg850snxza/gallery/us-odyssey-oled-g8-g85sd-ls34dg850snxza-551981572` | 1.231 |
| desk | `ugreen-revodok-max-213` | **교체**: 파트너스 검색 리스팅 대표 이미지 | `thumbnail14.coupangcdn.com/.../image/vendor_inventory/d4b2/4f8a34b1…be.jpg` | **0.000** |
| desk | `blackwidow-v4-pro` | **교체**: 제휴 링크가 가리키는 상품(PID 7248578157) 대표 이미지 | `thumbnail5.coupangcdn.com/.../image/retail/images/2024/02/05/17/8/806435a2…46.jpg` | **0.000** |
| desk | `aeron-b` | **교체**: 파트너스에 새로 잡힌 리스팅(허먼밀러 뉴 에어론 풀 의자, 그라파이트) 대표 이미지 → 492 정규화 | `thumbnail5.coupangcdn.com/.../image/retail/images/161340061496955-2adf7dc7…c9.png` | 0.414 |
| desk | `steelcase-leap-v2` | **교체**: 스틸케이스 공식 제품 이미지(Café Leather–Candied Pecan, 3D 렌더) → 492 정규화 | `productvisualization.steelcase.com/prod/threekit_stage/8e/8ef64e2c…/d5f97fd5….png` | 0.349 |
| desk | `flexispot-e7-pro` | **확인만**: 파트너스 검색 리스팅 대표 이미지와 **바이트 동일** | `thumbnail5.coupangcdn.com/.../image/retail/images/901930467417686-7ef0ed93…60.jpg` | **0.000** |
| season | `smartcara-400pro` | **교체**: `work/season/links.jsonl` 기록 리스팅(PID 8220061642)의 대표 이미지 | `thumbnail14.coupangcdn.com/.../image/vendor_inventory/3176/2341b815…d2.jpg` | **0.000** |

- `odyssey-oled-g8`: 쿠팡 PID `8412694665` 상품 페이지가 삭제되어(접속 시 "사용권한 없음") 파트너스에 34인치 G8 리스팅이 없다. 같은 모델(G85SD / LS34DG850)의 삼성전자 공식 갤러리 이미지로 대체했다.
- `flexispot-e7-pro`: 쿠팡 PID `9291642773` 페이지도 삭제 상태였으나, 파트너스 검색에 `플랜티엠 플렉시스팟 E7 PRO 하이엔드 듀얼모터` 리스팅이 다수 남아 있어 그중 대표 이미지가 기존 파일과 **바이트까지 동일**함을 확인했다(교체 불필요).
- `smartcara-400pro`: 2차에서 "다른 컷(차이 21.8)"으로 남겼던 건은, 같은 리스팅의 대표 이미지로 파일을 맞춰 차이 0.000으로 정리했다.
- 원본 7장은 `work/img-sources/orig7/`에 백업했고, 재현 스크립트는 `work/img-sources/build7.py`(교체·정규화), `record7.py`(records.jsonl 반영)이다.

### 이미 고친 것
- `season-home-30` `ecoplanet-cleanup`: 기록된 URL 호스트가 `thumbnail14.coupang.com`(도메인 오타)이라 이미지가 열리지 않던 건. `thumbnail14.coupangcdn.com`으로 확인한 결과 로컬 이미지와 일치(차이 0.33) → `work/season/links.jsonl`의 기록을 정정하고 `work/records.jsonl`에 확정 기록.

## 4. 호스트(도메인) 규칙 — 기록 해석 시 주의

- 쿠팡 이미지 CDN은 `thumbnail1~15`, `t1a~t5c.coupangcdn.com` 등 여러 호스트가 **같은 파일을 서빙하는 미러**다. 같은 `/thumbnails/remote/{크기}ex/{경로}`라면 호스트 번호가 달라도 동일 파일(바이트 동일)이다.
- 따라서 `sourceUrl`의 호스트 번호는 확인 시점의 것이고, **경로(`sourcePath`)가 자산 식별자**다.
- 크기 파라미터(`212x212ex`/`492x492ex`/`600x600ex`)를 바꾸면 쿠팡이 리사이즈해 준다. 기록은 로컬 파일 크기와 같은 파라미터로 통일했다(대부분 492×492, 데스크셋업 20장은 600×600).
- 제조사 이미지(삼성·스틸케이스)는 원본이 정사각이 아니므로 **흰 배경 합성 → 내용 경계 크롭 → 492 사각 맞춤 → JPEG q95**로 정규화했고, `sourceRecord`에 그 사실을 적었다.

## 5. 권리 관점 분류 (갱신)

| 분류 | 대상 | 판단 |
|---|---|---|
| A. 쿠팡 CDN 상품 썸네일(출처 확인) | 498장 | 상품 식별을 위한 제휴 큐레이션 용도. 이미지 권리는 판매자·브랜드에 있으며, 쿠팡 파트너스 활동 맥락에서 상품 소개용으로 사용 중. 권리자 요청 시 즉시 교체·삭제 필요. |
| B. 제조사 공식 이미지(출처 확인) | 2장 (`odyssey-oled-g8` 삼성전자, `steelcase-leap-v2` 스틸케이스) | 제품 소개 목적 사용, 출처 URL 기록 완료. 권리자 요청 시 즉시 교체·삭제. |
| C. 출처 미확인 | **0장** | — |

## 6. 남은 조치

1. 600×600 이미지 80장을 492×492로 통일하면 페이지 로딩과 카드 정렬이 일관된다(선택, 급하지 않음).
2. 권리 침해 신고 창구는 그대로 안내 중이다(`privacy.html` §9 이미지와 저작권, `contact.html` 권리 관련 문의).
3. 이미지 출처가 바뀌는 상품(단종·리스팅 삭제)이 생기면 같은 절차로 `work/records.jsonl`을 갱신한다.

## 7. 재현 방법

```bash
# 1) 사이트별 이미지 수·해상도
python3 - <<'PY'
from PIL import Image; import glob, collections
for s in ["desk-setup-curation","beauty-health-30","season-home-30","living-appliance-30","home-cafe-30"]:
    fs=[f for f in glob.glob(f"{s}/images/*.jpg")+glob.glob(f"{s}/images/products/*.jpg") if "og-cover" not in f]
    print(s, len(fs), collections.Counter(Image.open(f).size for f in fs))
PY

# 2) 기록 확인 (사이트별 work/records.jsonl)
for s in desk-setup-curation beauty-health-30 season-home-30 living-appliance-30 home-cafe-30; do
  echo "$s $(wc -l < $s/work/records.jsonl)"
done

# 3) 기록된 출처 URL을 다시 내려받아 로컬 이미지와 픽셀 비교
python3 - <<'PY'
import json, subprocess, os
from PIL import Image; import numpy as np
for site in ["desk-setup-curation","season-home-30"]:
    for line in open(f"{site}/work/records.jsonl", encoding="utf-8"):
        r=json.loads(line); out=f"/tmp/{r['id']}"
        subprocess.run(["curl","-sS","-f","-A","Mozilla/5.0","-o",out,r["sourceUrl"]],check=True)
        a=Image.open(os.path.join(site,r["image"])).convert("RGB").resize((492,492))
        b=Image.open(out).convert("RGB").resize((492,492))
        print(r["id"], round(float(np.abs(np.asarray(a,int)-np.asarray(b,int)).mean()),3))
PY
```

작업 스크립트: `/workspace/work/img-sources/` (`verify.py` 1차 대조, `match.py` dHash+픽셀 대조, `chk.py` 단건 확인, `finalize.py` records.jsonl 생성, `build7.py`·`record7.py` 3차 7건 교체·기록, `PROGRESS.md` 진행 기록).
