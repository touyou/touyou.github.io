import type { Metadata, Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Faq, type FaqItem, MakerNote, Phrases, SafeAreaColor } from "@/components/app-lp";
import { BrandBackdrop, Caret } from "@/components/programming-quiz/brand";
import { GenreMix } from "@/components/programming-quiz/GenreMix";
import { QuizNav, QuizPage, Section, StoreButton, Title } from "@/components/programming-quiz/lp";
import { QUESTIONS_PER_GAME } from "@/components/programming-quiz/mix";
import { QuizDemo } from "@/components/programming-quiz/QuizDemo";
import { QuizIcon } from "@/components/programming-quiz/QuizIcon";
import { TOTAL_QUESTIONS } from "@/components/programming-quiz/quiz-ui";
import { ResultPhone, ShortcutList, SplitQuiz, ThemeRoute } from "@/components/programming-quiz/Screens";
import { ThemeEditor } from "@/components/programming-quiz/ThemeEditor";
import { appStoreLink } from "@/lib/app-store";

/**
 * Programming Quiz（QuizLiT リポジトリの iOS / iPadOS アプリ）の紹介ページ。
 * ページの色はアイコンのワードマークから、画面の図はアプリの見た目から取る。
 * 機能と文言はアプリの実装（Quiz/Models・Quiz/Views・Quiz/Intents）に合わせる。機能を変えたらここも直す。
 * 問題はオリジナルだが、ページに載せるのは体験版の 3 問だけにする。
 */

const APP_STORE_URL = appStoreLink("https://apps.apple.com/jp/app/id1089599534", "lp-programming-quiz");
const SUPPORT_URL = "/programming-quiz/support";
const PRIVACY_URL = "/programming-quiz/privacy";

const faq: FaqItem[] = [
  {
    q: "「AIにおまかせ出題」は、どの端末で使えますか？",
    a: "Apple Intelligence に対応した端末で使えます。iOS 26・iPadOS 26 では、「設定」で Apple Intelligence をオンにしてください。",
  },
  {
    q: "AI の問題は正確ですか？",
    a: "問題文・選択肢・正誤を自動で作るため、誤りを含むことがあります。AI の問題を解いている間は、画面にも同じ注意が出ます。",
  },
  {
    q: "オフラインでも遊べますか？",
    a: `ジャンルのクイズは、${TOTAL_QUESTIONS} 問がすべてアプリに入っているので遊べます。AI の出題は、端末の中の AI が使える端末ならオフラインでも作れます。`,
  },
  { q: "成績は記録されますか？", a: "記録されません。結果はその場で表示するだけで、アプリを閉じると残りません。" },
];

const FACTS: [string, ReactNode][] = [
  ["料金", "無料です。アプリ内課金はありません。"],
  ["広告", "ホーム画面の下に表示します。トラッキングを許可しなくても、すべての機能を使えます。"],
  ["アカウント", "登録はありません。メールアドレスの入力もいりません。"],
  ["対応する端末", "iPhone と iPad（iOS 26・iPadOS 26 以降）"],
];

export const viewport: Viewport = { themeColor: "#F5F5F9" };

export const metadata: Metadata = {
  title: "Programming Quiz — 3 択で腕だめし、プログラミングの知識",
  description: `プログラミング言語の由来、iPhone アプリ開発、アルゴリズムの ${TOTAL_QUESTIONS} 問から、1 回 ${QUESTIONS_PER_GAME} 問の 3 択クイズに挑戦できる iPhone・iPad アプリ。好きなテーマで AI に問題をつくってもらうこともできます。`,
  // 紹介画像は public/og/programming-quiz.png（ページの絵を 1200×630 で撮ったもの）
  openGraph: {
    title: "Programming Quiz",
    description: "3 択で腕だめし、プログラミングの知識。",
    url: "https://www.touyou.dev/programming-quiz",
    siteName: "touyou.dev",
    locale: "ja_JP",
    type: "website",
    images: [{ url: "https://www.touyou.dev/og/programming-quiz.png", width: 1200, height: 630, alt: "Programming Quiz の紹介画像" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Programming Quiz",
    description: "3 択で腕だめし、プログラミングの知識。",
    images: ["https://www.touyou.dev/og/programming-quiz.png"],
  },
};

export default function ProgrammingQuizPage() {
  return (
    <QuizPage>
      <SafeAreaColor top="#F5F5F9" bottom="#F5F5F9" />
      <QuizNav>
        <Link href={SUPPORT_URL} className="hidden hover:text-neutral-900 sm:inline">
          サポート
        </Link>
        <Link href={PRIVACY_URL} className="hidden hover:text-neutral-900 sm:inline">
          プライバシー
        </Link>
        <StoreButton href={APP_STORE_URL} size="sm">
          入手
        </StoreButton>
      </QuizNav>

      <main id="main" tabIndex={-1} className="flex flex-col outline-none">
        {/* 右（スマートフォンでは下）の iPhone は、その場で解ける体験版 */}
        <section className="relative overflow-hidden bg-[#F5F5F9]">
          <BrandBackdrop brace />
          <div className="relative mx-auto grid w-full max-w-5xl grid-cols-[minmax(0,1fr)] items-center gap-14 px-6 pb-20 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-8 lg:pb-24">
            <div className="flex flex-col items-start gap-8">
              <Image src="/programming-quiz/wordmark.png" alt="Programming Quiz" width={800} height={230} priority className="h-auto w-[min(300px,82%)]" />
              <h1 className="text-[clamp(36px,5.8vw,60px)] font-bold leading-[1.2] tracking-[-0.02em] [font-feature-settings:'palt']">
                <Phrases phrases={["3 択で腕だめし、", "プログラミングの"]} />
                <span className="inline-block">
                  知識。
                  <Caret />
                </span>
              </h1>
              <p className="max-w-[30em] text-[clamp(17px,1.8vw,19px)] leading-[1.8] text-neutral-700">
                言語の名前の由来から、SwiftUI、計算量まで。1 回 {QUESTIONS_PER_GAME} 問、答えるたびにその場で答え合わせができるクイズアプリです。
              </p>
              <div className="flex flex-col items-start gap-4">
                <StoreButton href={APP_STORE_URL}>App Store で入手</StoreButton>
                <p className="text-[14px] text-neutral-600">無料（広告あり）・iPhone・iPad・iOS{"\u00a0"}26{"\u00a0"}以降</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-5">
              <QuizDemo />
              <p className="text-[15px] font-semibold text-neutral-700">この画面で 3 問、試せます</p>
            </div>
          </div>
        </section>

        <Section>
          <Title phrases={[`${TOTAL_QUESTIONS} 問の中から、`, `1 回に ${QUESTIONS_PER_GAME} 問。`]}>問題は毎回選び直します。ジャンルを組み合わせると、かたよらないように混ざって出ます。</Title>
          <GenreMix />
        </Section>

        <Section className="bg-[#1C1C1E] text-white" inner="gap-16">
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-12 lg:grid-cols-2 lg:gap-14">
            <Title phrases={["知りたいテーマで、", "AI に出題してもらう。"]} dark>
              「AIにおまかせ出題」にテーマを入れると、そのテーマの 3 択を 5 問つくります。自動で作るので、まちがいが混じることもあります。
            </Title>
            <ThemeEditor />
          </div>
          <div className="flex flex-col gap-6">
            <h3 className="text-2xl font-bold tracking-tight">入れたテーマの行き先</h3>
            <ThemeRoute />
            <p className="text-[15px] leading-[1.8] text-white/80">
              テーマも、できた問題も、開発者には届きません。Private Cloud Compute に送ったデータは保存されず、Apple も見ることができないと、Apple は説明しています。
            </p>
          </div>
        </Section>

        <Section className="bg-[#F5F5F9]" inner="gap-0 pb-0 sm:pb-0">
          <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-14 lg:grid-cols-2">
            <div className="flex flex-col gap-10 lg:pb-28">
              <Title phrases={["まちがえた問題は、", "最後にまとめて見返せる。"]}>結果の画面に、自分の答えと正解が並びます。</Title>
              <div className="flex flex-col gap-3">
                <h3 className="text-[17px] font-bold">結果はそのまま共有できます</h3>
                <p className="max-w-[26em] self-start rounded-[22px] rounded-bl-[6px] bg-white px-5 py-4 text-[15px] leading-[1.7] ring-1 ring-inset ring-black/10">
                  Programming Quiz の「iPhoneアプリ開発編」で 10 問中 9 問正解しました！
                </p>
              </div>
            </div>
            <ResultPhone className="mx-auto w-full max-w-[310px]" />
          </div>
        </Section>

        <Section>
          <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-2">
            <div className="flex flex-col gap-10 rounded-[32px] bg-[#F5F5F9] p-6 sm:p-10">
              <h2 className="text-[clamp(26px,3.4vw,34px)] font-bold leading-[1.25] tracking-tight">
                <Phrases phrases={["Siri に話しかけて、", "すぐ 1 問目。"]} />
              </h2>
              <ShortcutList />
            </div>
            <div className="flex flex-col gap-10 rounded-[32px] bg-[#F5F5F9] p-6 sm:p-10">
              <div className="flex flex-col gap-3">
                <h2 className="text-[clamp(26px,3.4vw,34px)] font-bold leading-[1.25] tracking-tight">
                  <Phrases phrases={["横長の画面では、", "問題と選択肢が左右に。"]} />
                </h2>
                <p className="text-[15px] leading-[1.8] text-neutral-600">iOS・iPadOS 27.1 以降</p>
              </div>
              <div className="flex flex-1 items-center">
                <SplitQuiz />
              </div>
            </div>
          </div>
        </Section>

        <Section className="bg-[#F5F5F9]" inner="gap-16">
          <div className="flex flex-col gap-10">
            <Title phrases={["入れたら、", "すぐ始められます。"]} />
            <dl className="border-t border-black/15">
              {FACTS.map(([term, description]) => (
                <div key={term} className="grid grid-cols-[minmax(0,1fr)] gap-1 border-b border-black/15 py-5 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-6">
                  <dt className="text-[15px] font-bold leading-[1.8]">{term}</dt>
                  <dd className="text-[16px] leading-[1.8] text-neutral-700">{description}</dd>
                </div>
              ))}
            </dl>
            <Link href={PRIVACY_URL} className="self-start text-[15px] font-semibold text-[#00708A] hover:underline">
              プライバシーポリシー ›
            </Link>
          </div>
        </Section>

        <Section>
          <Title phrases={["よくある質問"]} />
          <Faq items={faq} moreHref={SUPPORT_URL} accentClassName="font-semibold text-[#00708A]" />
        </Section>

        <Section inner="pt-0 sm:pt-0">
          <MakerNote contactHref={SUPPORT_URL} accentClassName="font-semibold text-[#00708A]">
            個人で作っているアプリです。答えが怪しい問題や、出してほしいテーマがあれば、気軽に送ってください。
          </MakerNote>
        </Section>

        <section className="relative overflow-hidden bg-[#F5F5F9]">
          <BrandBackdrop />
          <div className="relative mx-auto flex w-full max-w-5xl flex-col items-center gap-7 px-6 py-24 text-center sm:py-32">
            <QuizIcon className="h-24 w-24" />
            <h2 className="text-[clamp(32px,5.4vw,52px)] font-bold leading-[1.2] tracking-[-0.015em] [font-feature-settings:'palt']">
              <Phrases phrases={["すきま時間に、"]} />
              <span className="inline-block">
                {QUESTIONS_PER_GAME} 問。
                <Caret />
              </span>
            </h2>
            <StoreButton href={APP_STORE_URL}>App Store で入手</StoreButton>
          </div>
        </section>
      </main>

      <footer className="bg-[#F5F5F9]">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-6 py-8 text-xs leading-[1.8] text-neutral-500">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href={SUPPORT_URL} className="hover:text-neutral-900">
              サポート
            </Link>
            <Link href={PRIVACY_URL} className="hover:text-neutral-900">
              プライバシーポリシー
            </Link>
            <Link href="/press" className="hover:text-neutral-900">
              プレスキット
            </Link>
            <Link href="/" className="hover:text-neutral-900">
              touyou.dev
            </Link>
          </div>
          <p>このページの画面は、説明のために描き直したイメージです。</p>
          <p>Programming Quiz は個人が開発したアプリで、Apple Inc. とは関係ありません。</p>
          <p>
            Apple、iPhone、iPad、App Store、Siri、Swift、Xcode、Apple Intelligence は Apple Inc. の商標です。その他の名称は各社の商標です。
          </p>
          <p>© 2026 touyou</p>
        </div>
      </footer>
    </QuizPage>
  );
}
