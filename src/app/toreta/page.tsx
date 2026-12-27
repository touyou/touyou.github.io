import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { AppNav, AppPage, Faq, type FaqItem, MakerNote, Phrases, SafeAreaColor } from "@/components/app-lp";
import { DataFlow } from "@/components/app-lp/DataFlow";
import { MissingCards } from "@/components/toreta/MissingCards";
import { ACCENT, CardFan, ImportFlow, ScanScene, Widgets } from "@/components/toreta/parts";
import { SampleCard } from "@/components/toreta/SampleCard";
import { sampleCard } from "@/components/toreta/sample-cards";
import { ToretaIcon } from "@/components/toreta/ToretaIcon";
import { appStoreLink } from "@/lib/app-store";
import { cn } from "@/lib/utils";

/**
 * Toreta（iOS アプリ）の紹介ページ。
 * 権利の都合で、実在するカードゲームの名前・カード画像・ロゴは載せない。画面の写真も絵も架空カードで見せる。
 * 機能の説明はアプリの実装（Toreta リポジトリ）に合わせる。機能を変えたらここも直す。
 * 色はストア画像と同じ、夜空の紺と画面のアクセントのインディゴを使う。
 */

const SUPPORT_URL = "/toreta/support";
const APP_STORE_URL = appStoreLink("https://apps.apple.com/jp/app/id6820005190", "lp-toreta");

export const viewport: Viewport = { themeColor: "#ffffff" };

export const metadata: Metadata = {
  title: "Toreta — 公式カードリストを、そのままコレクション帳に",
  description:
    "トレーディングカードゲームの公式カードリストの URL を貼るだけで、持っているカードとほしいカードを記録できる iPhone・iPad アプリ。",
  // 紹介画像は public/og/toreta.png（ページの絵を 1200×630 で撮ったもの）
  openGraph: {
    title: "Toreta",
    description: "公式カードリストを、そのままコレクション帳に。トレーディングカードの所持枚数を記録する iPhone・iPad アプリ。",
    url: "https://www.touyou.dev/toreta",
    siteName: "touyou.dev",
    locale: "ja_JP",
    type: "website",
    images: [{ url: "https://www.touyou.dev/og/toreta.png", width: 1200, height: 630, alt: "Toreta の紹介画像" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Toreta",
    description: "公式カードリストを、そのままコレクション帳に。トレーディングカードの所持枚数を記録する iPhone・iPad アプリ。",
    images: ["https://www.touyou.dev/og/toreta.png"],
  },
};

const NIGHT = "bg-[radial-gradient(ellipse_at_78%_20%,#4A3FC4_0%,transparent_55%),radial-gradient(ellipse_at_10%_95%,#6A2FA8_0%,transparent_50%),linear-gradient(180deg,#211C5E,#110F36)]";
const LINK = "text-[#4338C2] underline-offset-4 hover:underline";
const PANEL = "flex flex-col rounded-[32px] bg-[#F1F0FA]";

const faq: FaqItem[] = [
  {
    q: "どのカードゲームで使えますか？",
    a: "公式サイトにカードリストのページがあるゲームなら、その URL を貼ると一覧を読み取ります。サイトのつくりによっては取り込めないこともあります。",
  },
  {
    q: "料金はかかりますか？",
    a: (
      <>
        カードの記録・取り込み・カメラでの読み取り・デッキ 3 個までは無料です。Toreta Plus は買い切りで、定期的な支払いはありません。価格は
        <Link href="/legal" className={LINK}>
          特定商取引法に基づく表記
        </Link>
        に載せています。
      </>
    ),
  },
  {
    q: "公式サイトに負担はかかりませんか？",
    a: "間隔を空けて少しずつ読み込み、同じシリーズの更新は 10 分に 1 回までにしています。",
  },
  {
    q: "英語でも使えますか？",
    a: "使えます。端末の言語が日本語以外のときは、アプリもウィジェットも英語で表示します。",
  },
  {
    q: "カードの公式とは関係がありますか？",
    a: "関係ありません。個人が開発しているアプリです。カードの情報と画像はアプリに含まれておらず、入力した公式サイトから、お使いの端末が読み込んで表示します。",
  },
];

function Section({ children, className, inner }: { children: ReactNode; className?: string; inner?: string }) {
  return (
    <section className={className}>
      <div className={cn("mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-20 sm:py-28", inner)}>{children}</div>
    </section>
  );
}

function Title({ phrases, children, center = false, dark = false }: { phrases: string[]; children?: ReactNode; center?: boolean; dark?: boolean }) {
  return (
    <div className={cn("flex max-w-3xl flex-col gap-4", center && "mx-auto items-center text-center")}>
      <h2 className="text-[clamp(30px,5vw,48px)] font-bold leading-[1.2] tracking-[-0.015em] [font-feature-settings:'palt']">
        <Phrases phrases={phrases} />
      </h2>
      {children && <p className={cn("text-[clamp(16px,2vw,19px)] leading-[1.8]", dark ? "text-white/80" : "text-neutral-600")}>{children}</p>}
    </div>
  );
}

function PanelText({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
      <p className="text-[16px] leading-[1.8] text-neutral-600">{children}</p>
    </div>
  );
}

/** 端末の枠を焼き込んだ画面写真 */
function Phone({ name, alt, className, priority = false }: { name: string; alt: string; className?: string; priority?: boolean }) {
  return <Image src={`/toreta/screens/${name}.webp`} alt={alt} width={600} height={1224} priority={priority} className={cn("h-auto drop-shadow-[0_30px_40px_rgba(10,8,50,0.35)]", className)} />;
}

function StoreButton() {
  return (
    <a href={APP_STORE_URL} className="flex min-h-12 items-center justify-center rounded-full bg-white px-7 text-[17px] font-semibold text-[#2C2496] transition-colors hover:bg-[#E9E7FB]">
      App Store で入手
    </a>
  );
}

const NOTE = "無料（アプリ内課金あり）・iPhone・iPad・iOS\u00a027\u00a0以降";

export default function ToretaPage() {
  return (
    <AppPage>
      <SafeAreaColor top="#ffffff" bottom="#F5F5F7" />
      <AppNav icon={<ToretaIcon className="h-6 w-6 shadow-none" />} name="Toreta" home="/toreta">
        <Link href="/toreta/support" className="hidden hover:text-neutral-900 sm:inline">
          サポート
        </Link>
        <Link href="/toreta/privacy" className="hidden hover:text-neutral-900 sm:inline">
          プライバシー
        </Link>
        <a href={APP_STORE_URL} className="rounded-full bg-[#5146D9] px-3 py-1 text-[12px] font-semibold text-white transition-colors hover:bg-[#4338C2]">
          入手
        </a>
      </AppNav>

      <main id="main" tabIndex={-1} className="flex flex-col outline-none">
        <section className={cn("overflow-hidden text-white", NIGHT)}>
          <div className="mx-auto grid w-full max-w-5xl grid-cols-[minmax(0,1fr)] gap-12 px-6 pt-14 sm:pt-20 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:gap-8 lg:pt-24">
            <div className="flex flex-col items-start gap-8 lg:pb-28">
              <div className="flex items-center gap-3.5">
                <ToretaIcon className="h-14 w-14" />
                <p className="text-2xl font-bold">Toreta</p>
              </div>
              <div className="flex flex-col gap-5">
                <h1 className="text-[clamp(35px,5.4vw,56px)] font-bold leading-[1.2] tracking-[-0.02em] [font-feature-settings:'palt']">
                  <Phrases phrases={["公式カードリストを、", "そのまま", "コレクション帳に。"]} />
                </h1>
                <p className="max-w-[30em] text-[clamp(17px,1.8vw,19px)] leading-[1.8] text-white/85">
                  カードゲームの公式サイトにあるカードリストの URL を貼ると、カードの一覧ができます。持っている枚数を記録していけば、あと何が足りないかもわかります。
                </p>
              </div>
              <div className="flex flex-col items-start gap-4">
                <StoreButton />
                <p className="text-[14px] leading-[1.7] text-white/75">{NOTE}</p>
              </div>
            </div>
            <div className="relative h-[470px] sm:h-[600px] lg:h-auto lg:min-h-[620px]">
              <SampleCard card={sampleCard(8)} className="absolute left-0 top-[96px] w-[34%] max-w-[170px] -rotate-[14deg] sm:left-[14%] lg:-left-2" />
              <SampleCard card={sampleCard(6)} className="absolute left-[2%] top-[270px] w-[32%] max-w-[160px] -rotate-6 sm:left-[16%] lg:left-0 lg:top-[330px]" />
              <SampleCard card={sampleCard(10)} className="absolute right-0 top-[40px] w-[32%] max-w-[160px] rotate-12 sm:right-[14%] lg:-right-6" />
              <SampleCard card={sampleCard(5)} className="absolute right-[1%] top-[250px] w-[34%] max-w-[170px] rotate-6 sm:right-[15%] lg:-right-4 lg:top-[320px]" />
              <Phone name="ja-02-collection" alt="Toreta のコレクションの画面。36 種のうち 25 種を持っていて、まだ持っていないカードは灰色で並ぶ" priority className="absolute left-1/2 top-0 w-[256px] -translate-x-1/2 sm:w-[310px]" />
            </div>
          </div>
        </section>

        <Section className="bg-[#E9E7F8]">
          <Title phrases={["足りないカードが、", "ひと目でわかる。"]}>
            持っているカードは色つき、まだのカードは灰色で並びます。カードを押すと、アプリの「クイック追加」と同じように 1 枚ずつ増えます。
          </Title>
          <MissingCards />
        </Section>

        <Section>
          <Title phrases={["URL を貼るだけ。", "一覧は Toreta が作ります。"]}>作品ごとの専用アプリではありません。公式サイトのカードリストから、集めているシリーズの一覧を作ります。</Title>
          <ImportFlow />
          <p className="text-[15px] leading-[1.8] text-neutral-600">サイトのつくりによっては、取り込めないこともあります。</p>
        </Section>

        <Section className={cn("overflow-hidden text-white", NIGHT)} inner="grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <Title phrases={["パックを開けたら、", "カメラにかざす。"]} dark>
              カード番号を読み取って、一覧の中から見つけます。「自動追加」にすると、次々にかざすだけで記録できます。
            </Title>
            <p className="text-[15px] leading-[1.8] text-white/75">
              映像は保存せず、端末の外へも送りません。読み取りを安定させる部分は{" "}
              <a href="https://github.com/touyou/ToreScan" target="_blank" rel="noreferrer" className="text-white underline underline-offset-4">
                ToreScan
              </a>{" "}
              としてオープンソースで公開しています。
            </p>
          </div>
          <ScanScene />
        </Section>

        <Section>
          <Title phrases={["デッキを組むときも、", "交換するときも。"]} />
          <div className="grid grid-cols-[minmax(0,1fr)] gap-5 md:grid-cols-2">
            <div className={cn(PANEL, "gap-10 overflow-hidden p-6 pb-0 sm:p-10 sm:pb-0")}>
              <PanelText title="デッキに、あと何枚">必要な枚数と持っている枚数を並べて、足りない分を出します。足りないカードは、まとめて「ねらい」に入れられます。</PanelText>
              <div className="mt-auto flex h-[400px] justify-center sm:h-[440px]">
                <Phone name="ja-05-deck" alt="Toreta のデッキの画面。18 枚のうち 10 枚がそろい、足りないカードに「あと 3 枚」と出ている" className="w-[270px] self-start sm:w-[300px]" />
              </div>
            </div>
            <div className={cn(PANEL, "gap-10 overflow-hidden p-6 pb-0 sm:p-10 sm:pb-0")}>
              <PanelText title="ゆずる・もとめるのリスト">余っているカードと探しているカードを、所持枚数から選び出します。画像やテキストにして送れます。</PanelText>
              <div className="mt-auto flex h-[400px] justify-center sm:h-[440px]">
                <Phone name="ja-04-trade" alt="Toreta のトレードの画面。ゆずれるカードと枚数が並んでいる" className="w-[270px] self-start sm:w-[300px]" />
              </div>
            </div>
          </div>
        </Section>

        <Section className="bg-[#E9E7F8]">
          <Title phrases={["アプリを開かなくても、", "いまの収集率。"]} />
          <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <div className="flex flex-col justify-between gap-10 rounded-[32px] bg-white p-6 sm:p-10">
              <PanelText title="ホーム画面とロック画面に">収集率と、「ねらい」のカードがいくつそろったかを、シリーズごとに置けます。</PanelText>
              <div className={cn("flex flex-1 items-center justify-center rounded-[24px] px-3 py-10 sm:px-6", NIGHT)}>
                <Widgets />
              </div>
            </div>
            <div className="grid grid-cols-[minmax(0,1fr)] gap-5">
              <div className="flex flex-col justify-between gap-8 rounded-[32px] bg-white p-6 sm:p-10">
                <PanelText title="Siri に聞く">収集率や、デッキに足りないカードを答えます。</PanelText>
                <ul className="flex flex-col items-end gap-2.5">
                  {["Toreta で収集率を調べる", "Toreta でデッキに足りないカードを調べる"].map((phrase) => (
                    <li key={phrase} className="rounded-[20px] rounded-br-md bg-[#5146D9] px-4 py-2.5 text-[15px] font-semibold leading-[1.6] text-white">
                      {phrase}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-col justify-between gap-8 rounded-[32px] bg-white p-6 sm:p-10">
                <PanelText title="Spotlight で探す">カードの名前や番号で検索して、そのまま開けます。</PanelText>
                <div aria-hidden className="flex items-center gap-3 rounded-2xl bg-[#F1F0FA] p-3">
                  <SampleCard card={sampleCard(3)} className="w-9 shrink-0" />
                  <span className="flex flex-col leading-snug">
                    <span className="text-[16px] font-bold">{sampleCard(3).name}</span>
                    <span className="text-[13px] tabular-nums text-neutral-600">{sampleCard(3).number}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Section>

        <Section>
          <Title phrases={["記録は、", "あなたの端末と\u00a0", "iCloud に。"]} center>
            アカウントも、開発者のサーバーもありません。記録が開発者に送られることはなく、広告やアクセス解析の SDK も入っていません。
          </Title>
          <DataFlow
            sourcesLabel="カードの情報と画像"
            sources={["公式サイト"]}
            device="あなたの端末"
            deviceBody="カードの読み取りも、記録もここで"
            cloud="あなたの iCloud"
            cloudBody="シリーズ・枚数・ねらい・デッキを、ほかの端末と同期"
            colors={{ strong: ACCENT, soft: "#F1F0FA", line: "#C9C5EC" }}
          />
          <p className="text-center text-[15px] leading-[1.8] text-neutral-600">iCloud での同期は、設定アプリの「Apple アカウント」›「iCloud」からオフにできます。</p>
        </Section>

        <Section className="bg-[#E9E7F8]" inner="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-2">
          <Title phrases={["記録は無料。", "Plus は買い切り。"]}>
            取り込みも、記録も、カメラでの読み取りも無料です。Toreta Plus にすると、カードの絵からシリーズの色を作れて、デッキも好きなだけ増やせます。
          </Title>
          <div className="flex flex-col gap-3">
            {[
              { no: 8, title: "第1弾「はじまりの星」", color: "#A8478F", width: "69%" },
              { no: 6, title: "第2弾「ふたつの月」", color: "#1F7FB8", width: "40%" },
              { no: 10, title: "スターターデッキ「森の守り手」", color: "#2F7D3A", width: "100%" },
            ].map((row) => (
              <div key={row.no} aria-hidden className="flex items-center gap-4 rounded-[24px] bg-white p-4">
                <SampleCard card={sampleCard(row.no)} className="w-12 shrink-0" />
                <div className="flex min-w-0 flex-1 flex-col gap-2.5">
                  <span className="text-[16px] font-bold leading-snug">{row.title}</span>
                  <span className="h-2 overflow-hidden rounded-full bg-black/10">
                    <span className="block h-full rounded-full" style={{ width: row.width, background: row.color }} />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section>
          <Title phrases={["集めはじめる前に、", "よく聞かれること。"]} center />
          <Faq items={faq} moreHref={SUPPORT_URL} accentClassName={LINK} />
        </Section>

        <Section className="border-t border-black/5">
          <MakerNote contactHref={SUPPORT_URL} accentClassName={LINK}>
            個人で作っているアプリです。うまく取り込めないカードリストがあれば、その URL を送ってください。読み取れるように対応を検討します。
          </MakerNote>
        </Section>

        <section className={cn("overflow-hidden text-white", NIGHT)}>
          <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-14 px-6 pb-24 pt-20 text-center sm:gap-20">
            <CardFan nos={[4, 6, 1, 8, 10, 3, 5]} className="w-full max-w-[560px] [&>*]:w-[22%] [&>*+*]:-ml-[7%]" />
            <h2 className="text-[clamp(30px,5vw,44px)] font-bold leading-[1.2] tracking-tight">
              <Phrases phrases={["次の 1 パックを、", "もっと楽しみに。"]} />
            </h2>
            <div className="flex flex-col items-center gap-4">
              <StoreButton />
              <p className="text-[14px] leading-[1.7] text-white/75">{NOTE}</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#F5F5F7]">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-6 py-8 text-xs leading-[1.8] text-neutral-500">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/toreta/support" className="hover:text-neutral-900">
              サポート
            </Link>
            <Link href="/toreta/privacy" className="hover:text-neutral-900">
              プライバシーポリシー
            </Link>
            <Link href="/legal" className="hover:text-neutral-900">
              特定商取引法に基づく表記
            </Link>
            <Link href="/press" className="hover:text-neutral-900">
              プレスキット
            </Link>
            <Link href="/" className="hover:text-neutral-900">
              touyou.dev
            </Link>
          </div>
          <p>
            Toreta は個人が開発しているアプリで、各カードゲームの公式とは関係ありません。カードの名称・画像などの権利は、それぞれの権利者に帰属します。カードの情報と画像はアプリに含まれておらず、利用者が入力した公式サイトから、利用者の端末が読み込んで表示します。
          </p>
          <p>このページの画面やカードは説明のためのイメージで、カードはすべて架空のものです。</p>
          <p>Apple、iPhone、iPad、Siri、Spotlight、iCloud、App Store は Apple Inc. の商標です。</p>
          <p>© 2026 touyou</p>
        </div>
      </footer>
    </AppPage>
  );
}
