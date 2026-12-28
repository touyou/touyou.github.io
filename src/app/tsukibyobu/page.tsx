import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { DeviceFrame, Faq, type FaqItem, MakerNote, Phrases, SafeAreaColor, SkipLink } from "@/components/app-lp";
import { DuoUnfold } from "@/components/tsukibyobu/DuoUnfold";
import { MoonTalk } from "@/components/tsukibyobu/MoonTalk";
import { Rooms } from "@/components/tsukibyobu/Rooms";
import { Tonight } from "@/components/tsukibyobu/Tonight";
import { TsukibyobuIcon } from "@/components/tsukibyobu/TsukibyobuIcon";
import { cn } from "@/lib/utils";
import { appStoreLink } from "@/lib/app-store";

/**
 * 月屏風（Tsukibyobu リポジトリの iPhone・iPad アプリ）の紹介ページ。
 * 見た目はアプリに合わせる（夜の紺の地、金箔の線、明朝）。Apple の製品ページ風の app-lp の帯は使わない。
 * 文言は App Store の説明文（Tsukibyobu/metadata/ios/version/<バージョン>/ja.json）に合わせ、絵はすべて byobu-render で書き出したアプリと同じ画素を使う。
 */

const APP_STORE_URL = appStoreLink("https://apps.apple.com/jp/app/id6826440511", "lp-tsukibyobu");
const SUPPORT_URL = "/tsukibyobu/support";
const PRIVACY_URL = "/tsukibyobu/privacy";

const GOLD = "#C9A55A";

export const viewport: Viewport = { themeColor: "#0B0C18" };

export const metadata: Metadata = {
  title: "月屏風｜満ちては欠ける、てのひらの屏風",
  description:
    "閉じれば朔、ひらけば望。折りたたみの iPhone をひらく角度が、そのまま月の満ち欠けになる屏風絵のアプリ。ホーム画面には、今夜の空と同じ月をかけられます。通知も、広告も、ログインもありません。",
  // 紹介画像は public/og/tsukibyobu.png（byobu-render で書き出した 1200×630）
  openGraph: {
    title: "月屏風",
    description: "満ちては欠ける、てのひらの屏風。",
    url: "https://www.touyou.dev/tsukibyobu",
    siteName: "touyou.dev",
    locale: "ja_JP",
    type: "website",
    images: [{ url: "https://www.touyou.dev/og/tsukibyobu.png", width: 1200, height: 630, alt: "月屏風の紹介画像" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "月屏風",
    description: "満ちては欠ける、てのひらの屏風。",
    images: ["https://www.touyou.dev/og/tsukibyobu.png"],
  },
};

const faq: FaqItem[] = [
  { q: "iPhone Duo でなくても使えますか？", a: "使えます。折りたたみでない iPhone や iPad では、ひらくと今夜の空と同じ月がかかります。画面の下のスライダーで、朔から望まで動かすこともできます。" },
  { q: "どうして、閉じると暗くなるのですか？", a: "閉じた姿が朔（新月）にあたるからです。真っ暗にはならず、星がいちばん多い夜になり、月は地球照でうっすら輪郭だけが残ります。" },
  { q: "料金はかかりますか？", a: "月屏風は無料です。買い切りの「音の箱」を開けると、湖の水音や東山の鐘といった場所の音と、笙・尺八の音色、絵と別の季節の曲も選べます。同じく買い切りの「屏風の棚」を開けると、武蔵野と宇治の屏風が加わります。" },
];

const shelf = [
  { src: "/tsukibyobu/byobu/musashino-autumn.webp", name: "武蔵野", alt: "武蔵野の秋の屏風絵。月の高さまで薄が伸びる" },
  { src: "/tsukibyobu/byobu/uji-winter.webp", name: "宇治", alt: "宇治の冬の屏風絵。雪の反り橋と水車" },
];

const siri = [
  { does: "今夜の月", say: "月屏風で今夜の月を聞く" },
  { does: "月の話", say: "月屏風で月の雑学を聞く" },
  { does: "季節", say: "月屏風の季節を秋にする" },
  { does: "音楽", say: "月屏風で音楽を流す" },
];

function Section({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn("mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-20 sm:py-28", className)}>{children}</section>;
}

function Words({ title, children, className }: { title: string[]; children?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-6", className)}>
      <h2 className="text-[clamp(28px,4.2vw,44px)] font-semibold leading-[1.45] tracking-[0.04em]">
        <Phrases phrases={title} />
      </h2>
      {children && <div className="flex max-w-[34em] flex-col gap-4 text-[16px] leading-[2] text-[#C4C1D0] sm:text-[17px]">{children}</div>}
    </div>
  );
}

function StoreLink({ size = "lg" }: { size?: "sm" | "lg" }) {
  return (
    <a
      href={APP_STORE_URL}
      className={cn(
        "inline-flex items-center rounded-full font-sans font-medium text-[#0b0c18] transition hover:brightness-110",
        size === "lg" ? "min-h-12 px-7 text-[17px]" : "min-h-8 px-4 text-[13px]",
      )}
      style={{ background: GOLD }}
    >
      {size === "lg" ? "App Store で入手" : "入手"}
    </a>
  );
}

export default function TsukibyobuPage() {
  return (
    <div className="min-h-screen bg-[#0B0C18] font-['Hiragino_Mincho_ProN','Yu_Mincho','YuMincho','Noto_Serif_JP',serif] text-[#ECE9DF] antialiased [word-break:auto-phrase]">
      <SkipLink />
      <SafeAreaColor top="#0B0C18" />
      <header className="sticky top-0 z-20 border-b border-white/5 bg-[#0B0C18]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-12 w-full max-w-6xl items-center justify-between px-6">
          <a href="/tsukibyobu" className="flex items-center gap-2 text-[15px] tracking-[0.08em]">
            <TsukibyobuIcon className="h-6 w-6 shadow-none" />
            月屏風
          </a>
          <nav className="flex items-center gap-5 font-sans text-[13px] text-[#B9B6C8]">
            <a href={SUPPORT_URL} className="hidden hover:text-white sm:inline">
              サポート
            </a>
            <a href={PRIVACY_URL} className="hidden hover:text-white sm:inline">
              プライバシー
            </a>
            <StoreLink size="sm" />
          </nav>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="flex flex-col outline-none">
        {/* 縦書きの題を右に立て、ひらいた屏風を左に置く */}
        <section className="mx-auto grid w-full max-w-6xl gap-x-12 gap-y-8 px-6 pb-20 pt-10 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-y-10">
          <div className="flex items-end justify-between lg:col-start-2 lg:self-center">
            <TsukibyobuIcon className="h-20 w-20 lg:hidden" />
            <h1 className="flex h-[21rem] flex-col text-[clamp(38px,4.6vw,56px)] font-semibold leading-[1.6] tracking-[0.06em] [writing-mode:vertical-rl] sm:h-[24rem] lg:h-[34rem]">
              <span>満ちては欠ける、</span>
              <span>てのひらの屏風。</span>
            </h1>
          </div>
          <Image
            src="/tsukibyobu/hero-duo-open.webp"
            alt="ひらいた iPhone Duo に、富士と湖の秋の屏風絵と満ちかけた月"
            width={2400}
            height={1743}
            priority
            className="w-full max-lg:-mx-3 max-lg:w-[calc(100%+1.5rem)] max-lg:max-w-none lg:col-start-1 lg:row-start-1 lg:self-center"
            sizes="(min-width: 1152px) 960px, 100vw"
          />
          <div className="flex flex-col gap-6 lg:col-span-2 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-2">
              <p className="text-[20px] tracking-[0.1em]">閉じれば朔、ひらけば望。</p>
              <p className="text-[16px] leading-[1.9] text-[#C4C1D0]">iPhone や iPad を一隻の屏風に見立てて、夜を飾るアプリです。</p>
            </div>
            <div className="flex flex-col items-start gap-3 lg:items-end">
              <StoreLink />
              <span className="font-sans text-[13px] text-[#A9A6BA]">無料。「音の箱」と「屏風の棚」は買い切りです</span>
            </div>
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-6xl gap-x-12 px-6 pt-10 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <div className="lg:sticky lg:top-12 lg:flex lg:h-[calc(100svh-3rem)] lg:items-center">
            <Words title={["ひらく角度が、", "そのまま月に。"]}>
              <p>折りたたみの iPhone では、少しひらけば三日月が、半ばで上弦が、まっすぐ広げれば望月がのぼります。月の名前が変わるところで、軽い手ごたえが返ります。</p>
              <p>半分ひらいて机に立てれば、二枚の画面が二曲の屏風になります。</p>
            </Words>
          </div>
          <DuoUnfold />
        </section>

        <section className="bg-[#090808]">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-x-20 gap-y-12 px-6 py-20 sm:py-28 lg:grid-cols-[420px_minmax(0,1fr)]">
            <div className="max-lg:order-2">
              <Tonight />
            </div>
            <Words title={["今夜の空と、", "同じ月。"]}>
              <p>ホーム画面には「今宵の月」を置けます。いつもの屏風に、今夜の月がかかります。十六夜や有明月など、欠けていく夜も描きます。</p>
              <p>ロック画面には、月の形と呼び名を置けます。</p>
              <p>折りたたみでない iPhone や iPad では、アプリをひらくと新月から満ちていき、今夜の月で止まります。</p>
            </Words>
          </div>
        </section>

        <Section>
          <Words title={["景色は四つ、", "季節も四つ。"]}>
            <p>絵は琳派の屏風に倣いました。くすんだ金箔の霞、群青と緑青の山、銀箔の月、夜空に散らした金砂子。季節が変わると、手前の草木も変わります。</p>
          </Words>
          <Rooms />
          <div className="grid gap-x-12 gap-y-8 pt-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:items-end">
            <p className="max-w-[26em] text-[16px] leading-[2] text-[#C4C1D0]">買い切りの「屏風の棚」を開けると、月の高さまで薄が伸びる武蔵野と、反り橋と水車の宇治が加わります。どちらも四季があります。</p>
            <ul className="grid grid-cols-2 gap-4 sm:gap-6">
              {shelf.map((p) => (
                <li key={p.name}>
                  <figure className="flex flex-col gap-2">
                    <Image src={p.src} alt={p.alt} width={1200} height={844} className="w-full" sizes="(min-width: 1024px) 360px, 45vw" />
                    <figcaption className="text-[15px] tracking-[0.06em]">{p.name}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <section className="bg-[#090808]">
          <div className="mx-auto grid w-full max-w-6xl gap-x-16 gap-y-12 px-6 py-20 sm:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)]">
            <Image
              src="/tsukibyobu/duo-landscape-floor.webp"
              alt="横に持った iPhone Duo。上の画面に富士と湖の屏風、下の画面の黒漆の床にその絵が映る"
              width={2600}
              height={3578}
              className="w-full max-lg:order-2"
              sizes="(min-width: 1024px) 580px, 100vw"
            />
            <div className="flex flex-col justify-between gap-12 max-lg:contents">
              <Words title={["黒漆の床に、", "夜がうつる。"]} className="max-lg:order-1">
                <p>縦の画面では、屏風の下に黒漆の床がのびて、絵がほのかに映ります。足もとはくっきりと、離れるほど淡く。</p>
                <p>iPhone Duo を横に持てば、上の画面に屏風、下の画面に床。眺めているあいだは、ボタンが溶けて消えます。</p>
              </Words>
              <DeviceFrame device="iphone" dark className="w-[62%] max-w-[260px] max-lg:order-3 max-lg:justify-self-end">
                <Image
                  src="/tsukibyobu/iphone-portrait-floor.webp"
                  alt="縦向きの iPhone。富士と湖の秋の屏風の下に黒漆の床がのび、絵が淡く映る"
                  width={1320}
                  height={2868}
                  sizes="260px"
                />
              </DeviceFrame>
            </div>
            <figure className="flex flex-col gap-5 max-lg:order-4 lg:col-span-2 lg:pt-8">
              <DeviceFrame device="ipad" dark>
                <Image
                  src="/tsukibyobu/ipad-landscape.webp"
                  alt="横向きの iPad いっぱいに、松原の夏の屏風が立つ"
                  width={2064}
                  height={1548}
                  sizes="(min-width: 1152px) 1104px, 100vw"
                />
              </DeviceFrame>
              <figcaption className="text-[16px] text-[#C4C1D0]">iPad では、大きな画面いっぱいに屏風が立ちます。</figcaption>
            </figure>
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-6xl gap-x-20 gap-y-12 px-6 py-20 sm:py-28 lg:grid-cols-[minmax(0,1fr)_460px]">
          <div className="flex flex-col gap-14 max-lg:contents">
            <Words title={["月に触れると、", "話をひとつ。"]}>
              <p>その夜の月にちなんだ話が出ます。見本の月にも触れてみてください。</p>
              <p>音を入れれば、箏のような音がかすかに鳴ります。音階は季節ごとに変わり、春は明るく、冬は静かに。買い切りの「音の箱」を開けると、湖の水音や東山の鐘、笙と尺八の音色も選べます。</p>
            </Words>
            <div className="flex flex-col gap-5 max-lg:order-3">
              <h3 className="text-[20px] font-semibold tracking-[0.04em]">Siri にも頼めます</h3>
              <dl className="max-w-[34em] border-b border-white/15">
                {siri.map((row) => (
                  <div key={row.say} className="grid grid-cols-[6em_minmax(0,1fr)] items-baseline gap-4 border-t border-white/15 py-4">
                    <dt className="font-sans text-[13px] text-[#A9A6BA]">{row.does}</dt>
                    <dd className="text-[17px]">{row.say}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="max-lg:order-2">
            <MoonTalk />
          </div>
        </section>

        <section className="bg-[#090808]">
          <div className="mx-auto grid w-full max-w-6xl gap-x-20 gap-y-12 px-6 py-20 sm:py-28 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <h2 className="flex h-[17rem] flex-col text-[clamp(28px,4.2vw,44px)] font-semibold leading-[1.8] tracking-[0.08em] [writing-mode:vertical-rl] lg:col-start-2 lg:row-start-1 lg:h-[27rem]">
              <span>通知も、</span>
              <span>広告も、</span>
              <span>ログインもなし。</span>
            </h2>
            <div className="flex max-w-[30em] flex-col gap-5 text-[16px] leading-[2] text-[#C4C1D0] sm:text-[17px]">
              <p>置いて、眺めて、閉じれば夜が終わります。</p>
              <p>絵も音も端末の中で描きます。集めるデータはありません。</p>
              <a href={PRIVACY_URL} className="inline-flex min-h-11 items-center self-start font-sans text-[15px] hover:underline" style={{ color: GOLD }}>
                プライバシーポリシー ›
              </a>
            </div>
          </div>
        </section>

        <section className="mx-auto grid w-full max-w-6xl gap-x-16 gap-y-10 px-6 py-20 sm:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <Words title={["よくある質問"]} />
          <div className="font-sans">
            <Faq items={faq} moreHref={SUPPORT_URL} dark accentClassName="text-[#C9A55A]" />
          </div>
        </section>

        <Section className="pt-0 font-sans sm:pt-0">
          <MakerNote contactHref={SUPPORT_URL} dark accentClassName="text-[#C9A55A]">
            ひとりで描いて、ひとりで作っています。お気に入りの夜が見つかったら、どの景色と季節だったか、ぜひ教えてください。
          </MakerNote>
        </Section>

        <section className="relative isolate flex min-h-[80svh] flex-col justify-end overflow-hidden">
          <Image src="/tsukibyobu/byobu/fuji-winter.webp" alt="" fill sizes="100vw" className="-z-20 object-cover object-[70%_0]" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-[#0B0C18] via-[#0B0C18]/70 to-transparent" />
          <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-6 px-6 pb-16 pt-[40svh]">
            <h2 className="text-[clamp(32px,5vw,52px)] font-semibold leading-[1.4] tracking-[0.06em]">
              <Phrases phrases={["今夜の月を、", "てのひらに。"]} />
            </h2>
            <StoreLink />
            <p className="max-w-[42em] font-sans text-[13px] leading-[1.8] text-[#C4C1D0]">
              無料。「音の箱」と「屏風の棚」は買い切りです。iOS 27 以降の iPhone と iPad で動きます。ひらく角度を読むのは、iOS 27.1 以降の iPhone Duo です。
            </p>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/5">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 py-8 font-sans text-xs leading-[1.8] text-[#A9A6BA]">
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
          <p>このページの絵は、アプリと同じ描き方で書き出したものです。</p>
          <p>Apple、iPhone、App Store は Apple Inc. の商標です。</p>
          <p>© 2026 touyou</p>
        </div>
      </footer>
    </div>
  );
}
