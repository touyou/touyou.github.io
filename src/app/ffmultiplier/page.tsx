import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";

import { Faq, type FaqItem, MakerNote, Phrases, SafeAreaColor } from "@/components/app-lp";
import { FFIcon } from "@/components/ffmultiplier/FFIcon";
import { GameDemo } from "@/components/ffmultiplier/GameDemo";
import { FFHeading, FFNav, FFPage, GOOGLE_PLAY_URL, HEADING_FONT, PRIVACY_URL, Section, StoreButton, SUPPORT_URL } from "@/components/ffmultiplier/lp";
import { ComboChart, LocalScoreScreen, MissToast, OnlineRankingScreen, ResultCard, ShareMessage } from "@/components/ffmultiplier/Screens";
import { TimesTable } from "@/components/ffmultiplier/TimesTable";
import { cn } from "@/lib/utils";

/**
 * FFMultiplier（iOS は FFMultiply、Android は FFMultiplierAndroid リポジトリ）の紹介ページ。
 * 見た目はアプリに寄せる（FFGreen の地、ゲーム画面の黒、白い地、Futura の見出し、7 セグメントの数字）。
 * 遊び方・点数・ランキングの説明は、アプリの実装（GameViewModel.swift / RankingService.swift / ScoreStore.swift など）に合わせる。
 * 「FF」は 16 進数の 0xFF のこと。ゲームの決まりを変えたら、ここと components/ffmultiplier/hex.ts も直す。
 */

const faq: FaqItem[] = [
  {
    q: "どうやって遊びますか？",
    a: "表示された 2 つの数を掛けた答えを、16 進数で入力して「DONE」を押します。制限時間は 60 秒。1 桁の答えの前に 0 は付けません（2 × 3 は「6」）。",
  },
  {
    q: "ランキングに載せずに遊べますか？",
    a: "遊べます。名前を聞かれたときに「キャンセル」を押せば、点数は端末の中にだけ残ります。",
  },
  { q: "広告を消せますか？", a: "広告の収益で無料にしているため、消す方法はありません。アプリ内課金もありません。" },
  { q: "Android でも遊べますか？", a: "遊べます。Google Play で配信しています（Android 7.0 以降）。" },
];

const phrases = [
  ["始める", "FFMultiplier でタイムアタック"],
  ["ハイスコアを聞く", "FFMultiplier のハイスコアは"],
  ["ランキングを開く", "FFMultiplier のランキングを見る"],
  ["ハイスコアを登録する", "FFMultiplier でランキングに登録"],
];

export const viewport: Viewport = { themeColor: "#F9F8F5" };

export const metadata: Metadata = {
  title: "FFMultiplier｜16進数の掛け算ゲーム",
  description: "16 進数の掛け算に 60 秒で答えていくタイムアタックゲーム。16 進数での九九、覚えてみませんか？",
  // 紹介画像は public/og/ffmultiplier.png（ページの絵を 1200×630 で撮ったもの）
  openGraph: {
    title: "FFMultiplier",
    description: "16 進数の掛け算に 60 秒で答えていくタイムアタックゲーム。",
    url: "https://www.touyou.dev/ffmultiplier",
    siteName: "touyou.dev",
    locale: "ja_JP",
    type: "website",
    images: [{ url: "https://www.touyou.dev/og/ffmultiplier.png", width: 1200, height: 630, alt: "FFMultiplier の紹介画像" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FFMultiplier",
    description: "16 進数の掛け算に 60 秒で答えていくタイムアタックゲーム。",
    images: ["https://www.touyou.dev/og/ffmultiplier.png"],
  },
};

export default function FFMultiplierPage() {
  return (
    <FFPage>
      <SafeAreaColor top="#F9F8F5" bottom="#111111" />
      <FFNav icon={<FFIcon className="h-6 w-6 shadow-none" />}>
        <a href={SUPPORT_URL} className="hidden hover:text-[#111111] sm:inline">
          サポート
        </a>
        <a href={PRIVACY_URL} className="hidden hover:text-[#111111] sm:inline">
          プライバシー
        </a>
        <StoreButton size="sm">入手</StoreButton>
      </FFNav>

      <main id="main" tabIndex={-1} className="flex flex-col outline-none">
        <section className="bg-[#85BF5D] text-[#111111]">
          <div className="mx-auto grid w-full max-w-5xl grid-cols-[minmax(0,1fr)] items-center gap-12 px-6 pb-16 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
            <div className="flex min-w-0 flex-col items-start gap-8">
              <div className="flex items-center gap-3.5">
                <FFIcon className="h-14 w-14 shrink-0" />
                <p className={cn("text-[26px] leading-none tracking-wide", HEADING_FONT)}>FFMultiplier</p>
              </div>
              <h1 className={cn("text-[clamp(48px,10vw,104px)] font-bold leading-[1.12] tracking-[-0.02em]", HEADING_FONT)}>
                <span className="inline-block">九九を、</span>
                <br />
                <span className="inline-block">F の段まで。</span>
              </h1>
              <p className="max-w-lg text-[clamp(17px,2.2vw,20px)] leading-[1.8]">
                16&nbsp;進数の掛け算に、60&nbsp;秒で何問答えられるかを競うゲームです。16&nbsp;進数での九九、覚えてみませんか？
              </p>
              <div className="flex flex-col items-start gap-3">
                <div className="flex flex-wrap gap-3">
                  <StoreButton>App Store で入手</StoreButton>
                  <StoreButton href={GOOGLE_PLAY_URL}>Google Play で入手</StoreButton>
                </div>
                <p className="text-[14px]">無料（広告あり）。iOS 18 以降、Android 7.0 以降</p>
              </div>
            </div>
            <GameDemo />
          </div>
        </section>

        <Section tone="dark">
          <FFHeading tone="dark" title={["0 の段から、", "F の段まで。"]}>
            16&nbsp;進数では、9 の次に A、B、C、D、E、F と続きます。段を選んで答えを押すと、どうしてその答えになるのかが出ます。
          </FFHeading>
          <TimesTable />
          <p className="max-w-2xl text-[17px] leading-[1.85] text-neutral-300">
            F の段には覚え方があります。F&nbsp;×&nbsp;2 から先は、答えの 2 つの桁を足すと全部 F になります。九九の 9 の段で、足すと 9 になるのと同じです。
          </p>
        </Section>

        <Section>
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
            <figure className="flex flex-col gap-6">
              <blockquote className={cn("text-[clamp(30px,5vw,48px)] font-bold leading-[1.35]", HEADING_FONT)}>
                <Phrases phrases={["「九九じゃなくて\u00a0", "FF を", "覚えましょう」"]} />
              </blockquote>
              <figcaption className="max-w-xl text-[17px] leading-[1.85] text-neutral-600">
                ある教授のこのひとことがきっかけで、このゲームを作りました。FF は、16&nbsp;進数の 2 桁でいちばん大きい数です。
              </figcaption>
            </figure>
            <Image src="/ffmultiplier/key-visual.png" alt="FFMultiplier のロゴ" width={431} height={199} className="h-auto w-full max-w-[380px]" />
          </div>
        </Section>

        <section className="bg-white">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-20 sm:gap-14 sm:py-28">
            <FFHeading title={["続けて正解すると、", "点が増えます。"]}>
              正解は 1 問 10 点から。5 問続けて正解するたびに 5 点ずつ増え、16 問目からは 1 問 25 点になります。20 問続けて正解すると 350 点です。
            </FFHeading>
            <ComboChart />
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
              <MissToast />
              <p className="max-w-md text-[17px] leading-[1.85] text-neutral-600">
                間違えると 5 点減り、1 問 10 点に戻ります。正しい答えは、その場で出ます。
              </p>
            </div>
          </div>
        </section>

        <Section>
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <FFHeading title={["ハイスコアは", "ランキングに載ります。"]}>
              遊んだ点数は、日付と一緒に端末に残ります。ユーザー名を決めておくと、ハイスコアを出したときにオンラインランキングへ登録されます。上位 50 人と、自分の前後の順位を見られます。
            </FFHeading>
            <div className="grid grid-cols-[minmax(0,1fr)] justify-items-center gap-5 sm:grid-cols-2">
              <LocalScoreScreen />
              <OnlineRankingScreen />
            </div>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="lg:order-2">
              <FFHeading title={["取れた点数を", "友だちに送れます。"]}>結果の画面からは点数を、ランキングの画面からは自分の順位を送れます。</FFHeading>
            </div>
            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-end lg:order-1">
              <ResultCard />
              <ShareMessage />
            </div>
          </div>
        </Section>

        <section className="bg-white">
          <div className="mx-auto grid w-full max-w-5xl grid-cols-[minmax(0,1fr)] gap-10 px-6 py-20 sm:py-28 lg:grid-cols-2 lg:gap-16">
            <FFHeading title={["Siri に頼んで", "始められます。"]}>iPhone と iPad では、こう話しかけてください。</FFHeading>
            <dl className="border-b border-black/10">
              {phrases.map(([name, phrase]) => (
                <div key={name} className="flex flex-col gap-1 border-t border-black/10 py-4">
                  <dt className="text-[14px] text-neutral-600">{name}</dt>
                  <dd className="text-[18px] font-bold leading-[1.5]">{phrase}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <Section>
          <FFHeading title={["よくある質問"]} />
          <Faq items={faq} moreHref={SUPPORT_URL} accentClassName="text-[#3F6F1F]" />
        </Section>

        <Section>
          <MakerNote contactHref={SUPPORT_URL} accentClassName="text-[#3F6F1F]">
            個人で作っているゲームです。ランキングの上のほうで待っています。もっと遊びやすくなる案があれば、気軽に送ってください。
          </MakerNote>
        </Section>

        <section className="bg-[#111111] text-[#F9F8F5]">
          <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-8 px-6 py-24">
            <h2 className={cn("text-[clamp(36px,7vw,72px)] font-bold leading-[1.2]", HEADING_FONT)}>
              <Phrases phrases={["F × F は", "もう言えますか？"]} />
            </h2>
            <div className="flex flex-col items-start gap-3">
              <div className="flex flex-wrap gap-3">
                <StoreButton variant="green">App Store で入手</StoreButton>
                <StoreButton variant="green" href={GOOGLE_PLAY_URL}>
                  Google Play で入手
                </StoreButton>
              </div>
              <p className="text-[14px] text-neutral-300">無料（広告あり）。iOS 18 以降、Android 7.0 以降</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#111111]">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 border-t border-white/10 px-6 py-8 text-xs leading-[1.8] text-neutral-400">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <a href={SUPPORT_URL} className="hover:text-white">
              サポート
            </a>
            <a href={PRIVACY_URL} className="hover:text-white">
              プライバシーポリシー
            </a>
            <Link href="/" className="hover:text-white">
              touyou.dev
            </Link>
          </div>
          <p>このページの画面は、説明のために描き直したイメージです。ランキングの名前と点数は架空のものです。</p>
          <p>Apple、iPhone、App Store は Apple Inc. の商標です。Google Play および Google Play ロゴは Google LLC の商標です。</p>
          <p>© 2026 touyou</p>
        </div>
      </footer>
    </FFPage>
  );
}
