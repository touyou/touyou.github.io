# CLAUDE.md

touyou (Fujii Yosuke) のポートフォリオサイト。Next.js(App Router)+ React + Tailwind CSS。
各アプリの紹介ページと規約は `src/app/<app>/`、全アプリ共通のプレスキットは `src/app/press/` に置いている。

バージョンとスクリプトは `package.json`、ディレクトリ構成は `src/` を見る。ここには
読んでも分からない前提とルールだけを書く。

## 前提

- `pnpm` を使う。確認は `pnpm lint` / `pnpm test:run` / `pnpm build`
- typed routes が有効(`next.config.ts`)。存在しないパスへの `<Link href>` は型エラーになる
- トップページは `export const dynamic = "force-dynamic"` で毎回描画している
- `@/*` は `./src/*`
- クラス名の結合は `cn()`(`clsx` + `tailwind-merge`)

## CSS / Tailwind

- **余白は子の margin ではなく親の `gap` で取る**: セクションやカードを並べるときは、親を `flex` / `grid` にして `gap-*` を付け、子に `mt-*` / `mb-*` を付けない。並びの間隔が 1 か所で揃う
  ```tsx
  // よい: 親が間隔を持つ
  <div className="flex flex-col gap-6">
    <Section />
    <Section />
  </div>

  // 避ける: 子がそれぞれ margin を持つ
  <div>
    <Section className="mt-6" />
    <Section className="mt-6" />
  </div>
  ```

## テスト

Vitest + React Testing Library(jsdom)。テストは対象の隣に `*.test.ts(x)` で置く。
ロジックを持つ関数を足すときは、先にテストを書き、`pnpm test:run` で落ちることを確かめてから実装する。

## 共通の運用ルール（全リポジトリ共通）

- **ブランチ名は役割で付ける**: `feature/` `fix/` `chore/` `docs/` `refactor/` `style/` `release/x.y.z` などの接頭辞 + 短い英語の説明（例: `fix/widget-crash`）。`claude/...` や自動生成の名前は使わない。このリポジトリに別の命名ルールが書いてあればそちらに従う
- **アップデート文は少しあたたかく**: App Store の What's New（配信時に dev-null.sh へそのまま投稿される）・Google Play のリリースノートなどの告知は、変更点を並べるだけにしない。冒頭に使う人へのひとこと（その変更で何がうれしくなるか、など）を添えてから変更点を書く。ja / en とも同じ温度にする（Play は 500 字以内）
  - 例:「いつも使ってくださり、ありがとうございます。今回は○○をもっと気持ちよく使えるようにしました。」→ 続けて変更点
- **使い終わったものは消す**: マージ済み・不要になった作業ブランチ（リモートも）、一時ファイル、ビルド成果物、書き出した画像などは作業の最後に削除して容量を空ける。`main` / `production` / 既定ブランチ / 開いている PR のブランチは消さない
