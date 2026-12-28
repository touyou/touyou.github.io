import type { Metadata, Viewport } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import { Faq, type FaqItem, MakerNote, Phrases, SafeAreaColor } from "@/components/app-lp";
import { AssignDemo } from "@/components/checkitout/AssignDemo";
import { CheckitoutIcon } from "@/components/checkitout/CheckitoutIcon";
import { EffectLab } from "@/components/checkitout/EffectLab";
import { DeviceShapes, PlayingFigures, ShortcutActions, SoundFileFigures, SpokenPhrases } from "@/components/checkitout/figures";
import { CkBand, CkHeading, CkNav, CkPage, CkPillLink } from "@/components/checkitout/lp";
import { Confetti, NeonPad } from "@/components/checkitout/neon";
import { PadDemo } from "@/components/checkitout/PadDemo";
import { APP_BACKGROUND, type PadColor } from "@/components/checkitout/pads";
import { appStoreLink } from "@/lib/app-store";
import { cn } from "@/lib/utils";

/**
 * チェケラ（CheckItOut リポジトリの iOS / iPadOS アプリ。Android 版もある）の紹介ページ。
 * 見た目はアプリに合わせる（ほぼ黒の地、光る 4 色のパッド、白い文字）。Apple の製品ページ風の app-lp の部品は使わない。
 * 機能の説明は iOS 版の実装（Checkitout/Views・Audio/VoiceEffect.swift・CheckitoutShortcuts.swift）に合わせる。機能を変えたらここも直す。
 * Android 版（CheckItOutAndroid リポジトリ）は機能が少ない。Android 版に無いものは FAQ の答えでそう断る。
 * 権利の都合で、アプリに入っている声のサンプルとロゴの書体・ロゴ画像は使わない。画面はすべて HTML で描き直す。
 */

const APP_STORE_URL = appStoreLink("https://apps.apple.com/jp/app/id1209866956", "lp-checkitout");
const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=dev.touyou.checkitoutandroid";
const SUPPORT_URL = "/checkitout/support";
const PRIVACY_URL = "/checkitout/privacy";

const faq: FaqItem[] = [
  { q: "録った音は、どこに保存されますか？", a: "お使いの端末の中にだけ保存されます。開発者に届くことはありません。iPhone・iPad 版で音を共有したときだけ、選んだ相手やアプリに渡ります。" },
  { q: "持っている音声ファイルも使えますか？", a: "iPhone・iPad 版で使えます。歯車のボタンから「ファイルから取り込む」を選び、MP3 や WAV などの音声ファイルを選んでください。録った音と同じように、パッドに置いて鳴らせます。" },
  { q: "音をほかの人やアプリに渡せますか？", a: "iPhone・iPad 版で渡せます。一覧の音を長押しするか、左にスワイプして、共有を選んでください。録った音と取り込んだ音を、WAV ファイルで渡せます。最初から入っている音は渡せません。" },
  { q: "キーボードで演奏できますか？", a: "iPad にキーボードをつなぐと演奏できます。1234・QWER・ASDF・ZXCV の 16 個のキーが、画面のパッドと同じ並びになります。" },
  { q: "保存した音に、あとからエフェクトをかけられますか？", a: "かけられません。エフェクトは、録音してから保存するまでの間に選びます。取り込んだ音にもかけられません。" },
  { q: "最初から入っている音を消してしまいました", a: "アプリの中から戻す方法はありません。アプリを削除して入れ直すと最初の状態に戻りますが、録った音と取り込んだ音はすべて消えます。残したい音は、先に共有から「ファイル」に保存しておくと、入れ直したあとに取り込めます。" },
  { q: "Android でも使えますか？", a: "使えます。Android 版を Google Play で公開しています。録音して 16 個のパッドで鳴らせますが、エフェクト、音の取り込みと共有、キーボードでの演奏、Siri は iPhone・iPad 版だけの機能です。" },
];

export const viewport: Viewport = { themeColor: APP_BACKGROUND };

export const metadata: Metadata = {
  title: "チェケラ｜すべての音が楽器になる音楽アプリ",
  description:
    "声や身の回りの音を録音して、16 個のパッドで鳴らせる音楽アプリ。みんなでつくって、みんなで楽しめます。iPhone・iPad・Android に対応。",
  // 紹介画像は public/og/checkitout.png（ページの絵を 1200×630 で撮ったもの）
  openGraph: {
    title: "チェケラ",
    description: "すべての音が、楽器になる。録音した音を 16 個のパッドで鳴らせる音楽アプリ。",
    url: "https://www.touyou.dev/checkitout",
    siteName: "touyou.dev",
    locale: "ja_JP",
    type: "website",
    images: [{ url: "https://www.touyou.dev/og/checkitout.png", width: 1200, height: 630, alt: "チェケラの紹介画像" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "チェケラ",
    description: "すべての音が、楽器になる。録音した音を 16 個のパッドで鳴らせる音楽アプリ。",
    images: ["https://www.touyou.dev/og/checkitout.png"],
  },
};

const facts: { name: string; value: ReactNode }[] = [
  { name: "料金", value: "無料です。広告もありません。iPhone・iPad 版では任意でチップを送れますが、チップで増える機能はありません。" },
  { name: "録った音", value: "端末の中にだけ保存します。開発者にも送られません。" },
  { name: "アカウント", value: "登録はありません。メールアドレスの入力もいりません。" },
  { name: "ことば", value: "日本語と英語（iPhone・iPad 版）" },
  { name: "対応する端末", value: "iPhone・iPad（iOS 26・iPadOS 26 以降）、Android" },
];

const WALL_ROWS: PadColor[] = ["red", "yellow", "green", "blue"];

/** 締めの節の後ろに敷く、画面いっぱいのパッド */
function PadWall() {
  return (
    <div className="absolute inset-0 -z-10 flex flex-col items-center justify-center gap-5 opacity-60 [mask-image:radial-gradient(ellipse_60%_70%_at_center,transparent_35%,black_85%)]" aria-hidden>
      {WALL_ROWS.map((color, row) => (
        <div key={color} className="flex gap-5">
          {Array.from({ length: 16 }, (_, i) => (
            <NeonPad key={i} color={color} size={124} pressed={(i * 5 + row * 3) % 7 === 0} />
          ))}
        </div>
      ))}
    </div>
  );
}

function StoreLinks({ centered = false }: { centered?: boolean }) {
  return (
    <div className={cn("flex flex-wrap gap-3", centered && "justify-center")}>
      <CkPillLink href={APP_STORE_URL} color="blue">
        App Store で入手
      </CkPillLink>
      <CkPillLink href={GOOGLE_PLAY_URL} color="green">
        Google Play で入手
      </CkPillLink>
    </div>
  );
}

export default function CheckitoutPage() {
  return (
    <CkPage>
      <SafeAreaColor top={APP_BACKGROUND} bottom="#0f0f10" />
      <CkNav icon={<CheckitoutIcon className="h-6 w-6 shadow-none" />} name="チェケラ" home="/checkitout">
        <Link href={SUPPORT_URL} className="hidden sm:inline">
          サポート
        </Link>
        <Link href={PRIVACY_URL} className="hidden sm:inline">
          プライバシー
        </Link>
        <CkPillLink href="#get" size="sm">
          入手
        </CkPillLink>
      </CkNav>

      <main id="main" tabIndex={-1} className="flex flex-col outline-none">
        <section className="relative isolate overflow-hidden">
          {/* 紙吹雪は、文字の後ろには舞わせない */}
          <div className="absolute left-1/2 top-0 -z-20 h-[900px] w-[1920px] -translate-x-1/2 max-lg:hidden" aria-hidden>
            <Confetti
              x={0}
              y={0}
              w={1920}
              h={900}
              count={130}
              unit={1.3}
              seed={4}
              avoid={[
                { x: 370, y: 60, w: 600, h: 640 },
                { x: 990, y: 640, w: 540, h: 170 },
              ]}
            />
          </div>
          <div className="absolute left-1/2 top-0 -z-20 h-[1200px] w-[768px] -translate-x-1/2 lg:hidden" aria-hidden>
            <Confetti x={0} y={0} w={768} h={1200} count={90} unit={1.1} seed={7} avoid={[{ x: 0, y: 60, w: 768, h: 570 }, { x: 0, y: 980, w: 768, h: 220 }]} />
          </div>
          <div className="mx-auto grid w-full max-w-6xl items-center gap-16 px-6 pb-24 pt-14 sm:pt-20 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
            <div className="flex flex-col gap-8">
              <div className="flex items-center gap-3">
                <CheckitoutIcon className="h-12 w-12 ring-1 ring-white/15" />
                <p className="text-[20px] font-bold">チェケラ</p>
              </div>
              <h1 className="text-[clamp(42px,11vw,82px)] font-black leading-[1.1] tracking-[-0.04em] [font-feature-settings:'palt'] lg:text-[clamp(60px,6.2vw,82px)]">
                <span className="block">すべての音が、</span>
                <span className="block">楽器になる。</span>
              </h1>
              <p className="max-w-lg text-[clamp(17px,2.2vw,21px)] leading-[1.8] text-white/80">
                声も、机をたたく音も。録って 16 個のパッドに置けば、押すだけで鳴らせます。みんなでつくって、みんなで楽しむ音楽アプリです。
              </p>
              <div className="flex flex-col gap-3">
                <StoreLinks />
                <span className="text-[14px] text-white/65">無料・広告なし・iOS 26 以降 / Android</span>
              </div>
            </div>
            <div className="flex justify-center">
              <PadDemo />
            </div>
          </div>
        </section>

        <CkBand glow="yellow" side="left">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
            <CkHeading title={["録った音は、", "変えて遊べる。"]}>
              エフェクトを選ぶと、かけた音をすぐに聞けます。気に入ったら、名前を付けて保存します。
            </CkHeading>
            <div className="flex flex-col gap-4">
              <EffectLab />
              <p className="text-center text-[13px] text-white/60">コップをたたいた音を、ブラウザで合成しています。</p>
            </div>
          </div>
        </CkBand>

        <CkBand glow="green">
          <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_1fr]">
            <CkHeading title={["好きなパッドに", "置いて、", "鳴らす。"]} className="lg:order-2">
              「編集」で音を選んで、パッドを押すだけ。はじめは 3 つの音が入っていて、残りの 13 個が空いています。
            </CkHeading>
            <AssignDemo />
          </div>
        </CkBand>

        <CkBand glow="blue">
          <CkHeading title={["持っている音を足せる。", "録った音を渡せる。"]} />
          <SoundFileFigures />
        </CkBand>

        <CkBand glow="red" side="left">
          <CkHeading title={["みんなで録って、", "みんなで鳴らす。"]}>
            その場にいる人の声や、机をたたく音を並べれば、すぐに演奏できます。
          </CkHeading>
          <PlayingFigures />
        </CkBand>

        <CkBand glow="green">
          <CkHeading title={["Siri に頼んで、", "鳴らしたり録ったり", "できます。"]} />
          <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
            <SpokenPhrases />
            <ShortcutActions />
          </div>
        </CkBand>

        <CkBand glow="blue" side="left">
          <CkHeading title={["画面の形に合わせて、", "並びが変わる。"]}>iPad でウィンドウの大きさを変えたときも、その形に並べ直します。</CkHeading>
          <DeviceShapes />
        </CkBand>

        <CkBand className="py-12 sm:py-16">
          <div className="flex flex-col gap-6 rounded-[28px] bg-[#151515] p-8 ring-1 ring-inset ring-white/10 sm:flex-row sm:items-center sm:justify-between sm:p-10">
            <div className="flex flex-col gap-1.5">
              <h2 className="text-[clamp(26px,3.6vw,38px)] font-black leading-tight tracking-tight">
                <Phrases phrases={["Android でも", "使えます。"]} />
              </h2>
              <p className="text-[16px] leading-[1.8] text-white/75">Google Play で Android 版を公開しています。</p>
            </div>
            <CkPillLink href={GOOGLE_PLAY_URL} color="green">
              Google Play で入手
            </CkPillLink>
          </div>
        </CkBand>

        <CkBand>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <CkHeading title={["入れたら、", "すぐ鳴らせます。"]} />
            <div className="flex flex-col gap-8">
              <dl className="flex flex-col">
                {facts.map(({ name, value }) => (
                  <div key={name} className="grid gap-1 border-t border-white/15 py-5 last:border-b sm:grid-cols-[140px_1fr] sm:gap-6">
                    <dt className="text-[15px] font-semibold leading-[1.8] text-white/60">{name}</dt>
                    <dd className="text-[17px] font-medium leading-[1.7]">{value}</dd>
                  </div>
                ))}
              </dl>
              <Link href={PRIVACY_URL} className="self-start text-[16px] text-[#4FC3F7] hover:underline">
                プライバシーポリシー ›
              </Link>
            </div>
          </div>
        </CkBand>

        <CkBand>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <CkHeading title={["よくある質問"]} />
            <Faq items={faq} moreHref={SUPPORT_URL} dark accentClassName="text-[#4FC3F7]" />
          </div>
        </CkBand>

        <CkBand className="py-16 sm:py-20">
          <MakerNote contactHref={SUPPORT_URL} dark accentClassName="text-[#4FC3F7]">
            個人で作っているアプリです。おもしろい音がパッドに並んだら、どんな音を録ったのか、ぜひ聞かせてください。
          </MakerNote>
        </CkBand>

        <section id="get" className="relative isolate flex min-h-[640px] scroll-mt-12 flex-col items-center justify-center gap-8 overflow-hidden px-6 py-28 text-center">
          <PadWall />
          <CheckitoutIcon className="h-20 w-20 ring-1 ring-white/15" />
          <h2 className="text-[clamp(40px,8vw,84px)] font-black leading-[1.12] tracking-[-0.04em] [font-feature-settings:'palt']">
            <Phrases phrases={["身の回りの音を、", "録って鳴らして", "みてください。"]} />
          </h2>
          <StoreLinks centered />
          <span className="text-[14px] text-white/75">
            <Phrases phrases={["無料・", "iPhone・iPad", "（iOS 26・iPadOS 26 以降）", "/ Android"]} />
          </span>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-black/40">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-6 py-8 text-xs leading-[1.8] text-white/55">
          <div className="flex flex-wrap gap-x-5 gap-y-2 [&_a:hover]:text-white">
            <Link href={SUPPORT_URL}>サポート</Link>
            <Link href={PRIVACY_URL}>プライバシーポリシー</Link>
            <Link href="/">touyou.dev</Link>
          </div>
          <p>機能の説明は iPhone・iPad 版のものです。このページの画面は、説明のために描き直したイメージです。鳴る音はブラウザで合成したもので、アプリに入っている音とは違います。</p>
          <p>Apple、iPhone、iPad、App Store、Siri は Apple Inc. の商標です。Google Play および Google Play ロゴは Google LLC の商標です。</p>
          <p>© 2026 touyou</p>
        </div>
      </footer>
    </CkPage>
  );
}
