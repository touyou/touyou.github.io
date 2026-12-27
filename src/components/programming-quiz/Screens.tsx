import type { ReactNode } from "react";

import { Phrases } from "@/components/app-lp";
import { cn } from "@/lib/utils";

import { CATEGORIES, CategoryGlyph, INDIGO, PlayGlyph, PURPLE, ResultMark, ShuffleGlyph, Sparkles, StarMark } from "./quiz-ui";

/**
 * 紹介ページの図として描き直したアプリの画面（スクリーンショットではない）。
 * 文言は QuizLiT/Quiz/Views/QuizView.swift・ResultView.swift・Intents/QuizIntents.swift の表記に合わせる。
 */

/** AI が作った問題を解いているときの、画面上部の進み具合 */
export function AiProgress({ theme = "再帰" }: { theme?: string }) {
  return (
    <div
      className="flex w-full flex-col gap-2 rounded-[24px] bg-[#F2F2F7] p-5 text-left text-[#1C1C1E]"
      role="img"
      aria-label={`AI が作った問題の画面の上部。「AI出題・${theme}」「第 1 問 / 5 問」と、内容に誤りを含む場合がある旨の注意が出る`}
    >
      <div className="flex items-center justify-between gap-2 text-[11px] font-bold text-neutral-500" aria-hidden>
        <span className="flex items-center gap-1">
          <Sparkles className="h-3.5 w-3.5" color="#8E8E93" />
          AI出題・{theme}
        </span>
        <span className="shrink-0">第 1 問 / 5 問</span>
      </div>
      <div className="h-1 overflow-hidden rounded-full bg-black/10" aria-hidden>
        <div className="h-full w-1/5 rounded-full" style={{ background: INDIGO }} />
      </div>
      <span className="text-[11px] leading-[1.6] text-neutral-500" aria-hidden>
        AI生成のため、内容に誤りを含む場合があります。
      </span>
    </div>
  );
}

const SHORTCUTS: { title: string[]; phrase: string; glyph: ReactNode }[] = [
  { title: ["カテゴリ別", "クイズ"], phrase: "Programming Quizでアルゴリズム編のクイズを始める", glyph: <PlayGlyph className="h-5 w-5" /> },
  { title: ["全カテゴリ", "で出題"], phrase: "Programming Quizでごちゃ混ぜクイズ", glyph: <ShuffleGlyph className="h-5 w-5" /> },
  { title: ["AIクイズ"], phrase: "Programming QuizでAIに問題を作ってもらう", glyph: <Sparkles className="h-5 w-5" color="white" /> },
];

/** ショートカット App に出る 3 つと、それを始める言い方。名前と言い方は QuizShortcuts に合わせる */
export function ShortcutList() {
  return (
    <ul className="flex flex-col gap-3">
      {SHORTCUTS.map(({ title, phrase, glyph }) => (
        <li key={phrase} className="grid grid-cols-[104px_minmax(0,1fr)] items-center gap-4 sm:grid-cols-[132px_minmax(0,1fr)]">
          <span className="flex min-h-[84px] flex-col justify-between gap-2 rounded-[20px] p-3.5 text-white" style={{ background: PURPLE }}>
            <span aria-hidden>{glyph}</span>
            <span className="text-[13px] font-bold leading-snug">
              <Phrases phrases={title} />
            </span>
          </span>
          <span className="text-[15px] font-semibold leading-[1.6]">「{phrase}」</span>
        </li>
      ))}
    </ul>
  );
}

const SPLIT_CHOICES = ["幅優先探索", "深さ優先探索", "木の根探索"];

/** 横長の画面の問題（QuizView の ArrangementView）。左に問題、右に選択肢が分かれる */
export function SplitQuiz() {
  const { title } = CATEGORIES.algorithm;
  return (
    <div
      className="w-full rounded-[22px] bg-[#1d1d1f] p-2 text-[#1C1C1E] shadow-[0_24px_50px_-24px_rgba(20,30,50,0.45)] sm:p-2.5"
      role="img"
      aria-label="iPad を横にした問題の画面。左に問題文、右に 3 つの選択肢が並び、正解の「深さ優先探索」に印が付いている"
    >
      <div className="grid aspect-[4/3] grid-cols-2 gap-3 rounded-[14px] bg-[#F2F2F7] p-3 text-left sm:gap-4 sm:p-5" aria-hidden>
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex items-center justify-between gap-1 text-[8px] font-bold text-neutral-500 sm:text-[10px]">
            <span className="flex min-w-0 items-center gap-1">
              <CategoryGlyph id="algorithm" className="h-3 w-3 shrink-0" />
              <span className="truncate">{title}</span>
            </span>
            <span className="shrink-0">第 4 問 / 10 問</span>
          </div>
          <div className="h-1 overflow-hidden rounded-full bg-black/10">
            <div className="h-full w-2/5 rounded-full" style={{ background: INDIGO }} />
          </div>
          <p className="rounded-[12px] bg-white p-3 text-[10px] font-semibold leading-[1.7] sm:p-4 sm:text-[13px]">再帰関数を用いて木の根をたどるように探索するアルゴリズムといえば？</p>
        </div>
        <div className="flex min-w-0 flex-col gap-2">
          {SPLIT_CHOICES.map((choice, i) => (
            <span
              key={choice}
              className={cn("flex min-h-9 items-center justify-between gap-1 rounded-[11px] px-3 text-[10px] font-semibold sm:min-h-11 sm:text-[13px]", i === 1 ? "bg-[#34C759]/20 text-[#1F7A35] ring-2 ring-inset ring-[#34C759]" : "bg-white text-neutral-400")}
            >
              {choice}
              {i === 1 && <ResultMark correct className="h-4 w-4 shrink-0" />}
            </span>
          ))}
          <span className="text-center text-[13px] font-bold text-[#1F7A35] sm:text-[17px]">正解！</span>
          <span className="mt-auto rounded-full py-2 text-center text-[11px] font-bold text-white sm:py-2.5 sm:text-[13px]" style={{ background: INDIGO }}>
            次の問題へ
          </span>
        </div>
      </div>
    </div>
  );
}

/** 結果の画面（ResultView）。下へ送ると、まちがえた問題が自分の答えと正解つきで並ぶ */
export function ResultPhone({ className }: { className?: string }) {
  return (
    <div
      className={cn("rounded-t-[48px] bg-[#1d1d1f] px-[10px] pt-[10px] text-[#1C1C1E]", className)}
      role="img"
      aria-label="結果の画面。9 / 10 問正解で「お見事！かなりの実力者です。」と出て、その下に、まちがえた問題が自分の答えと正解つきで並ぶ"
    >
      <div className="flex flex-col items-center gap-4 rounded-t-[38px] bg-[#F2F2F7] px-4 pt-8 text-center" aria-hidden>
        <StarMark className="h-12 w-12" />
        <p className="text-[20px] font-bold">結果発表</p>
        <div className="flex w-full flex-col gap-1.5 rounded-[22px] bg-white px-3 py-5">
          <p className="text-[30px] font-extrabold leading-tight [font-family:ui-rounded,-apple-system,sans-serif]">
            9 / 10<span className="text-[15px] text-neutral-500"> 問正解</span>
          </p>
          <p className="text-[12px] font-semibold text-neutral-500">お見事！かなりの実力者です。</p>
        </div>
        <div className="flex w-full flex-col gap-2 text-[14px] font-bold">
          <span className="rounded-full py-2.5 text-white" style={{ background: INDIGO }}>
            もう一度チャレンジ
          </span>
          <span className="rounded-full bg-white py-2.5" style={{ color: INDIGO }}>
            結果を共有
          </span>
        </div>
        <div className="flex w-full flex-col gap-2 text-left">
          <p className="text-[14px] font-bold">間違えた問題</p>
          <div className="flex flex-col gap-2 rounded-t-[16px] bg-white p-4 pb-7">
            <p className="text-[13px] font-semibold leading-[1.6]">Swiftにおいて配列の大きさを取得するために書くのは？</p>
            <p className="flex items-center gap-1.5 text-[12px] text-neutral-500">
              <ResultMark correct={false} className="h-4 w-4" />
              あなたの答え：.length
            </p>
            <p className="flex items-center gap-1.5 text-[12px] font-semibold">
              <ResultMark correct className="h-4 w-4" />
              正解：.count
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function FlowArrow() {
  return (
    <svg viewBox="0 0 40 24" aria-hidden className="h-6 w-10 shrink-0 rotate-90 self-center md:rotate-0">
      <path d="M2 12h33m-9-9 9 9-9 9" fill="none" stroke="rgba(255,255,255,0.7)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const FLOW_BOX = "flex flex-1 flex-col justify-center gap-1.5 rounded-[22px] px-6 py-6 ring-1 ring-inset ring-white/25";

/** AI 出題のテーマがどこで使われるか。アプリの QuizGenerator の選び方（使えるときは Private Cloud Compute、だめなら端末の中）に合わせる */
export function ThemeRoute() {
  return (
    <div className="flex flex-col gap-4 md:flex-row">
      <div className={FLOW_BOX}>
        <p className="text-[17px] font-bold">入れたテーマ</p>
        <p className="text-[14px] leading-[1.7] text-white/75">空のままなら、プログラミング全般から</p>
      </div>
      <FlowArrow />
      <div className="flex flex-col gap-3 md:flex-[2.4]">
        <div className={cn(FLOW_BOX, "bg-white/10")}>
          <p className="text-[17px] font-bold">Apple の Private Cloud Compute</p>
          <p className="text-[14px] leading-[1.7] text-white/75">iOS 27 以降で、使えるときはこちら</p>
        </div>
        <div className={cn(FLOW_BOX, "bg-white/10")}>
          <p className="text-[17px] font-bold">端末の中の AI</p>
          <p className="text-[14px] leading-[1.7] text-white/75">オフラインや、1 日の上限に届いたとき。iOS 26 でもこちら</p>
        </div>
      </div>
      <FlowArrow />
      <div className={FLOW_BOX}>
        <p className="text-[17px] font-bold">3 択が 5 問</p>
        <p className="text-[14px] leading-[1.7] text-white/75">アプリを閉じると残りません</p>
      </div>
    </div>
  );
}
