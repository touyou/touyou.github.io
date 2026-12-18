"""App Store で直近に配信されたアップデートを dev-null.sh 用の投稿に組み立てる。

iTunes Lookup API の currentVersionReleaseDate が窓の中にあるアプリだけを拾う。
定期実行は GitHub 側で何時間も遅れ、間隔が 24 時間からずれる。窓を固定の HOURS にすると
二重投稿か取りこぼしになるので、前回の定期実行で収集した時刻から今までを窓にする。
"""

import json
import os
import urllib.request
import uuid
from datetime import datetime, timedelta, timezone

LOOKUP = "https://itunes.apple.com/lookup?id={id}&country=jp&lang=ja_jp"
MAX_NOTES = 1200
MAX_WINDOW_HOURS = 72
COLLECT_STEP = "devnull_appstore.py"
LOOKBACK_RUNS = 5


def lookup(app_id: int) -> dict | None:
    with urllib.request.urlopen(LOOKUP.format(id=app_id), timeout=20) as res:
        results = json.load(res).get("results") or []
    return results[0] if results else None


def collected_at(jobs: list[dict]) -> datetime | None:
    # 窓の起点は前回この収集ステップが走った時刻。checkout で落ちた回などは収集していないので使わない
    for job in jobs:
        if job.get("name") != "prepare":
            continue
        for step in job.get("steps") or []:
            if COLLECT_STEP in step.get("name", "") and step.get("conclusion") == "success":
                return datetime.fromisoformat(step["started_at"].replace("Z", "+00:00"))
    return None


def previous_collection(runs: list[dict], current_id: int, fetch_jobs) -> datetime | None:
    for run in runs[:LOOKBACK_RUNS]:
        if run["id"] == current_id or run.get("status") != "completed":
            continue
        when = collected_at(fetch_jobs(run["id"]))
        if when:
            return when
    return None


def github_get(path: str) -> dict:
    req = urllib.request.Request(f"https://api.github.com/repos/{os.environ['GITHUB_REPOSITORY']}/{path}", headers={
        "Authorization": f"Bearer {os.environ['GH_TOKEN']}",
        "Accept": "application/vnd.github+json",
    })
    with urllib.request.urlopen(req, timeout=20) as res:
        return json.load(res)


def window_start(now: datetime) -> datetime:
    hours = float(os.environ.get("HOURS") or 24)
    fallback = now - timedelta(hours=hours)
    if os.environ.get("GITHUB_EVENT_NAME") != "schedule":
        return fallback
    try:
        runs = github_get(f"actions/workflows/{os.environ['WORKFLOW_FILE']}/runs?event=schedule&per_page=10")
        previous = previous_collection(
            runs.get("workflow_runs") or [],
            int(os.environ["GITHUB_RUN_ID"]),
            lambda run_id: github_get(f"actions/runs/{run_id}/jobs").get("jobs") or [],
        )
    except Exception as error:
        print(f"::warning::前回の実行を取得できなかったので直近 {hours:g} 時間を見る: {error}")
        return fallback
    if not previous:
        return fallback
    return max(previous, now - timedelta(hours=MAX_WINDOW_HOURS))


def released_at(info: dict) -> datetime | None:
    raw = info.get("currentVersionReleaseDate")
    if not raw:
        return None
    return datetime.fromisoformat(raw.replace("Z", "+00:00"))


def truncate(text: str, limit: int) -> str:
    if len(text) <= limit:
        return text
    cut = text[:limit]
    end = max(cut.rfind("\n"), cut.rfind("。"))
    return cut[: end + 1].rstrip() if end >= limit // 3 else cut.rstrip() + "…"


def build(app: dict, info: dict) -> dict:
    name = app.get("name") or info.get("trackName")
    lines = [f"{name} {info['version']} を配信しました", ""]
    notes = (info.get("releaseNotes") or "").strip().replace("\r\n", "\n")
    if notes:
        lines += [truncate(notes, MAX_NOTES), ""]
    lines.append(info["trackViewUrl"].split("?")[0])
    shots = info.get("screenshotUrls") or info.get("ipadScreenshotUrls") or []
    return {"name": name, "body": "\n".join(lines), "image": shots[0] if shots else ""}


def main() -> None:
    since = window_start(datetime.now(timezone.utc))
    print(f"{since.isoformat()} 以降の配信を拾う")
    with open(os.environ["APPS_FILE"], encoding="utf-8") as f:
        apps = json.load(f)

    posts = []
    for app in apps:
        try:
            info = lookup(app["id"])
        except Exception as error:  # 1 アプリの失敗で他の告知を止めない
            print(f"::warning::{app['id']} の取得に失敗: {error}")
            continue
        when = info and released_at(info)
        if not when or when < since:
            continue
        post = build(app, info)
        print(f"--- {post['name']} ({when.isoformat()})\n{post['body']}\n")
        posts.append(post)

    if not posts:
        print("窓の中に配信されたアップデートは無い")
    if os.environ.get("HAS_KEY") != "true":
        if posts:
            print("DEVNULL_SSH_KEY が無いので投稿しない")
        posts = []
    delimiter = uuid.uuid4().hex
    with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as out:
        out.write(f"posts<<{delimiter}\n{json.dumps(posts, ensure_ascii=False)}\n{delimiter}\n")


if __name__ == "__main__":
    main()
