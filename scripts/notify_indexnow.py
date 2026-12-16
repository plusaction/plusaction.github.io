#!/usr/bin/env python3
"""IndexNow 일괄 전송 — plusaction.github.io 제휴 사이트 10개 + 로띠앙 별도 사이트 1개.

사용법
  python3 projects/plusaction-root/scripts/notify_indexnow.py                  # 11개 사이트 전체
  python3 projects/plusaction-root/scripts/notify_indexnow.py season-home-30    # 한 사이트만
  python3 projects/plusaction-root/scripts/notify_indexnow.py lottien-curation  # 로띠앙 사이트만
  python3 projects/plusaction-root/scripts/notify_indexnow.py --dry-run         # 전송 없이 URL만 확인

동작
  - 키 파일은 이 저장소 루트의 `<32자리 hex>.txt`(내용도 같은 키)를 자동으로 찾는다.
  - 각 사이트의 sitemap.xml(라이브 우선, 실패하면 로컬 파일)에서 URL을 모아
    https://api.indexnow.org/indexnow 에 JSON POST 한다(host·key·keyLocation·urlList).
  - IndexNow 는 한 요청에 최대 10,000 URL 까지 받으므로 사이트별로 1회씩 보낸다.
  - 응답 200/202 면 성공. 실패가 하나라도 있으면 exit 1.
  - 전송 결과는 `projects/.indexnow-log.jsonl` 에 한 줄씩 남긴다(저장소 밖, 커밋 대상 아님).
"""

from __future__ import annotations

import json
import os
import re
import sys
import time
import urllib.error
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

HOST = "plusaction.github.io"
ENDPOINT = "https://api.indexnow.org/indexnow"
REPO_ROOT = Path(__file__).resolve().parent.parent          # projects/plusaction-root
WORKSPACE_ROOT = REPO_ROOT.parent.parent                    # workspace 루트
LOG_PATH = WORKSPACE_ROOT / "projects" / ".indexnow-log.jsonl"

# 사이트 slug → 로컬 sitemap 경로(라이브 sitemap 이 없을 때만 사용)
SITES = {
    "desk-setup-30": REPO_ROOT.parent / "desk-setup-curation" / "sitemap.xml",
    "beauty-health-30": REPO_ROOT / "beauty-health-30" / "sitemap.xml",
    "season-home-30": REPO_ROOT / "season-home-30" / "sitemap.xml",
    "living-appliance-30": REPO_ROOT / "living-appliance-30" / "sitemap.xml",
    "home-cafe-30": REPO_ROOT / "home-cafe-30" / "sitemap.xml",
    "japan-shorts-30": REPO_ROOT / "japan-shorts-30" / "sitemap.xml",
    "nextgen-beauty-30": REPO_ROOT / "nextgen-beauty-30" / "sitemap.xml",
    "car-gear-50": REPO_ROOT / "car-gear-50" / "sitemap.xml",
    "pet-premium-50": REPO_ROOT / "pet-premium-50" / "sitemap.xml",
    "camping-gear-50": REPO_ROOT / "camping-gear-50" / "sitemap.xml",
    # 별도 운영 사이트(기존 10개와 분리) — 배포 때 이 slug 로 부른다
    "lottien-curation": REPO_ROOT / "lottien-curation" / "sitemap.xml",
}

LOC_RE = re.compile(r"<loc>\s*([^<\s]+)\s*</loc>")


def find_key() -> str:
    """저장소 루트에서 <32 hex>.txt 키 파일을 찾아 이름과 내용이 같은지 확인한다."""
    env_key = os.environ.get("INDEXNOW_KEY")
    if env_key:
        return env_key
    for p in REPO_ROOT.glob("*.txt"):
        stem = p.stem
        if re.fullmatch(r"[0-9a-fA-F]{8,128}", stem):
            content = p.read_text(encoding="utf-8").strip()
            if content == stem:
                return stem
    raise SystemExit("IndexNow 키 파일을 찾지 못했습니다: projects/plusaction-root/<key>.txt")


def urls_from_sitemap_xml(xml_text: str, slug: str) -> list[str]:
    urls: list[str] = []
    for loc in LOC_RE.findall(xml_text):
        if f"://{HOST}/{slug}/" in loc and loc not in urls:
            urls.append(loc)
    return urls


def fetch(url: str, timeout: int = 30) -> str:
    req = urllib.request.Request(url, headers={"User-Agent": "plusaction-indexnow/1.0"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8", "replace")


def sitemap_urls(slug: str) -> tuple[list[str], str]:
    """라이브 sitemap 우선, 실패하면 로컬 파일. (urls, 출처) 반환."""
    live = f"https://{HOST}/{slug}/sitemap.xml"
    try:
        urls = urls_from_sitemap_xml(fetch(live), slug)
        if urls:
            return urls, "live"
    except Exception as exc:  # noqa: BLE001 - 라이브 실패는 로컬 폴백으로 처리
        print(f"  ! 라이브 sitemap 실패({exc.__class__.__name__}) → 로컬 파일 사용")
    local = SITES[slug]
    if local.exists():
        urls = urls_from_sitemap_xml(local.read_text(encoding="utf-8"), slug)
        if urls:
            return urls, "local"
    return [], "none"


def post(payload: dict) -> int:
    data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(
        ENDPOINT,
        data=data,
        headers={
            "Content-Type": "application/json; charset=utf-8",
            "User-Agent": "plusaction-indexnow/1.0",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.status
    except urllib.error.HTTPError as exc:
        return exc.code
    except Exception as exc:  # noqa: BLE001
        print(f"  ! 요청 실패: {exc}")
        return 0


def main(argv: list[str]) -> int:
    dry_run = "--dry-run" in argv
    args = [a for a in argv if not a.startswith("--")]
    unknown = [a for a in args if a not in SITES]
    if unknown:
        print(f"알 수 없는 사이트 slug: {', '.join(unknown)}")
        print("사용 가능: " + ", ".join(SITES))
        return 2
    targets = args or list(SITES)

    key = find_key()
    key_location = f"https://{HOST}/{key}.txt"
    print(f"IndexNow key : {key}")
    print(f"keyLocation  : {key_location}")
    print(f"대상 사이트  : {len(targets)}개" + (" (dry-run)" if dry_run else ""))

    results = []
    total = 0
    for slug in targets:
        urls, src = sitemap_urls(slug)
        if not urls:
            print(f"- {slug}: URL 없음(sitemap 파싱 실패) → 건너뜀")
            results.append({"site": slug, "urls": 0, "status": None, "source": src})
            continue
        total += len(urls)
        if dry_run:
            print(f"- {slug}: {len(urls)}개 URL ({src})")
            for u in urls:
                print(f"    {u}")
            results.append({"site": slug, "urls": len(urls), "status": "dry-run", "source": src})
            continue
        status = post(
            {
                "host": HOST,
                "key": key,
                "keyLocation": key_location,
                "urlList": urls,
            }
        )
        ok = status in (200, 202)
        print(f"- {slug}: {len(urls)}개 URL ({src}) → HTTP {status} {'OK' if ok else 'FAIL'}")
        results.append({"site": slug, "urls": len(urls), "status": status, "source": src})
        time.sleep(1)  # 요청 사이 간격

    print(f"총 URL {total}개 / 사이트 {len(targets)}개")

    if not dry_run:
        record = {
            "at": datetime.now(timezone.utc).astimezone().isoformat(timespec="seconds"),
            "key": key,
            "total_urls": total,
            "sites": results,
        }
        try:
            LOG_PATH.parent.mkdir(parents=True, exist_ok=True)
            with LOG_PATH.open("a", encoding="utf-8") as f:
                f.write(json.dumps(record, ensure_ascii=False) + "\n")
            print(f"로그: {LOG_PATH}")
        except OSError as exc:
            print(f"(로그 기록 실패: {exc})")

    failed = [r for r in results if r["status"] not in (200, 202, "dry-run")]
    if failed:
        print("실패: " + ", ".join(f"{r['site']}(HTTP {r['status']})" for r in failed))
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
