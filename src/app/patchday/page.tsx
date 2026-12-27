import type { Metadata, Viewport } from "next";

import { type PatchdayCopy, PatchdayLp } from "@/components/patchday/lp";
import { appStoreLink } from "@/lib/app-store";

/**
 * Patchday（iOS / iPadOS / macOS アプリ）の紹介ページ。骨組みは components/patchday/lp.tsx。
 * 機能の説明はアプリの実装（Patchday リポジトリの docs/PLAN.md）に合わせる。機能を変えたら英語のページと一緒に直す。
 */
const APP_STORE_BASE = "https://apps.apple.com/jp/app/id6831397385";

export const viewport: Viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  title: "Patchday — 脆弱性の対応期限を、チームの手元に",
  description:
    "CISA KEV・JVN・NVD の脆弱性を対応期限のカレンダーで見て、アナウンスした・話し合えた、を記録できる iPhone・iPad・Mac アプリ。",
  // 紹介画像は public/og/patchday.png（/store/patchday-og の絵を 1200×630 で撮ったもの）
  alternates: { languages: { ja: "https://www.touyou.dev/patchday", en: "https://www.touyou.dev/patchday/en" } },
  openGraph: {
    title: "Patchday",
    description: "脆弱性の対応期限を、チームの手元に。",
    url: "https://www.touyou.dev/patchday",
    siteName: "touyou.dev",
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: "https://www.touyou.dev/og/patchday.png",
        width: 1200,
        height: 630,
        alt: "Patchday の紹介画像",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Patchday",
    description: "脆弱性の対応期限を、チームの手元に。",
    images: ["https://www.touyou.dev/og/patchday.png"],
  },
};

const copy: PatchdayCopy = {
  lang: "ja",
  home: "/patchday",
  iconAlt: "Patchday のアイコン",
  appStore: appStoreLink(APP_STORE_BASE, "lp-patchday"),
  macAppStore: appStoreLink(APP_STORE_BASE, "lp-patchday-mac", { platform: "mac" }),
  nav: {
    links: [
      { href: "/patchday/en", label: "English", lang: "en" },
      { href: "/patchday/support", label: "サポート" },
      { href: "/patchday/privacy", label: "プライバシー" },
    ],
    get: "入手",
  },
  buttons: { appStore: "App Store で入手", macAppStore: "Mac App Store で入手" },
  hero: {
    title: ["脆弱性の", "対応期限を、", "チームの手元に。"],
    body: "悪用が確認された脆弱性や、国内で公表された脆弱性を、直す期限の日に並べるカレンダーです。使っている製品だけを残して、チームに伝えた・話し合えた、まで記録できます。",
    note: "無料・iPhone・iPad・Mac（iOS 27・iPadOS 27・macOS 27 以降）",
    mac: { src: "/patchday/mac-calendar.jpg", alt: "Mac の Patchday。11 月のカレンダーに、期限の来る製品の名前が並んでいる" },
    phone: { src: "/patchday/screens/ja-01-calendar.webp", alt: "iPhone の Patchday のカレンダー" },
  },
  deadlines: {
    title: ["どれを、", "いつまでに直すか。"],
    body: "情報源ごとに期限を決めて、1 つのカレンダーに並べます。",
    exploited: {
      title: "悪用が確認されたもの",
      body: "CISA KEV の脆弱性です。米国の CISA が示す期限をそのまま使います。",
      row: { label: "悪用確認", cve: "CVE-2026-88779", date: "10月7日", overdue: true, title: "Citrix NetScaler", vendor: "KEV への追加日 10月4日" },
    },
    published: {
      title: "公表されたもの",
      body: "国内の JVN と、米国の NVD の脆弱性です。公開日から、深刻度ごとの日数で数えます。",
      severity: { critical: "緊急", high: "重要", medium: "警告", low: "注意" },
      days: (days) => `${days} 日`,
    },
    releases: {
      title: "これから出る更新",
      body: "リリースの予定も同じカレンダーに出します。期限とは印を分けています。",
      items: ["Node.js のセキュリティリリース", "Microsoft の Patch Tuesday", "Oracle の定例パッチ"],
    },
    note: "期限の日数は「設定」›「期限のルール」で、社内のルールに合わせられます。",
  },
  watch: {
    title: ["使う製品だけを、", "残す。"],
    body: "製品やベンダーをウォッチすると、それだけが並びます。関係のないものは、詳細からその場でミュートできます。",
    productsLabel: "JVN と KEV に加えて、NVD から拾う製品（一部）",
    products: ["Chrome", "Firefox", "Acrobat Reader", "Java", "iOS", "macOS", "Xcode", "Node.js", "Git", "OpenSSL"],
    groupTitle: "155 件でも、1 行に",
    groupBody: "1 日に何十件も出る製品は、製品と日ごとにまとめます。",
    row: { label: "緊急", cve: "CVE-2026-120931 +154", date: "11月10日(火)", title: "Google Chrome の脆弱性 155 件", vendor: "Google · Chrome" },
    phone: { src: "/patchday/screens/ja-04-new.webp", alt: "Patchday の新着の一覧" },
  },
  progress: {
    title: ["チームに伝えたか、", "決まったか。"],
    body: "脆弱性ごとに状態を選び、日付つきのメモを書き足します。記録は iCloud で iPhone・iPad・Mac に同期します。",
    steps: ["未着手", "アナウンス済み", "対応協議済み", "完了"],
    outside: "対象外",
    phone: { src: "/patchday/screens/ja-03-detail.webp", alt: "Patchday の脆弱性の詳細。状態は「アナウンス済み」で、全社に周知したというメモがある" },
  },
  learn: {
    title: ["深刻度の読み方も、", "アプリの中で。"],
    body: "「学ぶ」タブに、脆弱性情報の読み方のレッスンが 5 本あります。攻撃の条件を変えると深刻度がどう動くかを、手を動かして確かめられます。いまは iPhone と iPad で使えます。",
    demo: {
      label: "条件を変えると深刻度が変わる見本",
      metrics: {
        vector: {
          name: "どこから攻撃できるか",
          options: [
            { value: "network", label: "ネットワーク" },
            { value: "local", label: "端末の中だけ" },
          ],
        },
        privileges: {
          name: "攻撃に管理者の権限が",
          options: [
            { value: "none", label: "いらない" },
            { value: "high", label: "いる" },
          ],
        },
        interaction: {
          name: "利用者の操作が",
          options: [
            { value: "none", label: "いらない" },
            { value: "required", label: "いる" },
          ],
        },
      },
      score: "CVSS の点数",
      severity: { critical: "緊急", high: "重要", medium: "警告", low: "注意" },
      deadline: "対応の期限",
      days: "公開から {n} 日",
      note: "このページ用の見本です。CVSS v3.1 の式で、情報や動作への影響をいちばん大きい値にして計算しています。",
    },
  },
  anywhere: {
    title: ["席でも、", "移動中でも。"],
    wide: { title: "広い画面では、詳細を横に", body: "Mac と横向きの iPad、開いた iPhone Duo では、カレンダーを見ながら右で詳細を読めます。" },
    tiles: [
      {
        title: "英語は端末の中で日本語に",
        body: "概要と求められる対応を訳せます。機械翻訳と示し、原文にもすぐ戻せます。",
        visual: (
          <div className="flex flex-col gap-2 text-[14px] leading-[1.7]">
            <p lang="en" className="rounded-2xl bg-white px-4 py-3 text-neutral-500">
              … a memory buffer vulnerability that could allow for a denial of service.
            </p>
            <p className="rounded-2xl bg-[#127C91] px-4 py-3 font-medium text-white">…サービス拒否につながるおそれのある、メモリバッファの脆弱性があります。</p>
          </div>
        ),
      },
      {
        title: "Siri とウィジェットで今週分",
        body: "話しかけると、期限の近い脆弱性を答えます。ホーム画面とロック画面には、今週の件数と次の期限が出ます。",
        visual: <p className="self-end rounded-[22px] rounded-br-md bg-[#127C91] px-5 py-3 text-[16px] font-semibold text-white">Patchday で今週の期限</p>,
      },
    ],
  },
  privacy: {
    title: ["サーバーなし、", "アカウントなし。"],
    body: "情報源からは端末が直接受け取ります。記録が開発者に送られることはありません。",
    flow: {
      sourcesLabel: "情報源",
      sources: ["CISA", "JVN", "NVD", "Node.js"],
      device: "あなたの端末",
      deviceBody: "期限の計算も、翻訳もここで",
      cloud: "あなたの iCloud",
      cloudBody: "進み具合とメモだけを同期",
    },
    sources:
      "出典: CISA Known Exploited Vulnerabilities Catalog ／ JVN・JVN iPedia（IPA・JPCERT/CC）／ NIST National Vulnerability Database ／ Node.js Security Releases。Patchday は CISA・IPA・JPCERT/CC・NIST・OpenJS Foundation とは関係のない個人のアプリです。This product uses data from the NVD API but is not endorsed or certified by the NVD.",
  },
  faq: {
    title: ["導入の前に、", "よく聞かれること。"],
    items: [
      { q: "料金はかかりますか？", a: "無料で、すべての機能を使えます。気に入ってもらえたら、アプリの中から任意で開発を支援できます。支援しても機能は変わりません。" },
      {
        q: "CISA の期限ではなく、社内の日数で数えられますか？",
        a: "数えられます。「設定」›「期限のルール」で切り替えると、KEV の脆弱性は悪用が確認済みなので「緊急」の日数で数えます。",
      },
      {
        q: "ほかの端末でも同じ表示になりますか？",
        a: "進み具合とメモは、同じ Apple アカウントでサインインした iPhone・iPad・Mac の間で同期されます。ウォッチ・ミュートなどの表示の設定は端末ごとです。",
      },
      { q: "ショートカットから使えますか？", a: "使えます。進み具合の記録、メモの書き足し、ウォッチ・ミュート、情報の更新ができます。" },
    ],
  },
  maker: "個人で作っているアプリです。チームの期限のルールや、追ってほしい製品があれば教えてください。",
  closing: { title: ["次の期限を、", "落ち着いて。"], note: "無料・iOS 27・iPadOS 27・macOS 27 以降" },
  footer: {
    links: [
      { href: "/patchday/support", label: "サポート" },
      { href: "/patchday/privacy", label: "プライバシーポリシー" },
      { href: "/legal", label: "特定商取引法に基づく表記" },
      { href: "/press", label: "プレスキット" },
      { href: "/", label: "touyou.dev" },
    ],
    notes: [
      "このページの画面は表示例です。表示される脆弱性は、情報源の更新によって変わります。",
      "Apple、iPhone、iPad、Mac、Siri、iCloud、App Store は Apple Inc. の商標です。",
      "© 2026 touyou",
    ],
  },
};

export default function PatchdayPage() {
  return <PatchdayLp copy={copy} />;
}
