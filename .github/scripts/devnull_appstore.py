"""App Store で直近に配信されたアップデートを dev-null.sh 用の投稿に組み立てる。

iTunes Lookup API の currentVersionReleaseDate が窓の中にあるアプリだけを拾う。
定期実行は GitHub 側で何時間も遅れ、間隔が 24 時間からずれる。窓を固定の HOURS にすると
二重投稿か取りこぼしになるので、前回の定期実行が始まった時刻から今までを窓にする。
"""

import json
import os
import urllib.request
import uuid
from datetime import datetime, timedelta, timezone

LOOKUP = "https://itunes.apple.com/lookup?id={id}&country=jp&lang=ja_jp"
MAX_NOTES = 1200
MAX_WINDOW_HOURS = 72
RUNS = "https://api.github.com/repos/{repo}/actions/workflows/{workflow}/runs?event=schedule&per_page=20"


def lookup(app_id: int) -> dict | None:
    with urllib.request.urlopen(LOOKUP.format(id=app_id), timeout=20) as res:
        results = json.load(res).get("results") or []
    return results[0] if results else None


def previous_run_created_at(runs: list[dict], current_id: int) -> datetime | None:
    # cancelled や skipped の回は prepare が走っていないので窓の起点にしない
    for run in runs:
        if run["id"] == current_id or run.get("conclusion") not in ("success", "failure"):
            continue
        return datetime.fromisoformat(run["created_at"].replace("Z", "+00:00"))
    return None


def fetch_runs() -> list[dict]:
    url = RUNS.format(repo=os.environ["GITHUB_REPOSITORY"], workflow=os.environ["WORKFLOW_FILE"])
    req = urllib.request.Request(url, headers={
        "Authorization": f"Bearer {os.environ['GH_TOKEN']}",
        "Accept": "application/vnd.github+json",
    })
    with urllib.request.urlopen(req, timeout=20) as res:
        return json.load(res).get("workflow_runs") or []


def window_start(now: datetime) -> datetime:
    hours = float(os.environ.get("HOURS") or 24)
    fallback = now - timedelta(hours=hours)
    if os.environ.get("GITHUB_EVENT_NAME") != "schedule":
        return fallback
    try:
        previous = previous_run_created_at(fetch_runs(), int(os.environ["GITHUB_RUN_ID"]))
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
