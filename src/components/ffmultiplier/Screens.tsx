import { cn } from "@/lib/utils";

import { pointsForCorrect } from "./hex";
import { HEADING_FONT } from "./lp";
import { SevenSeg } from "./SevenSeg";

/**
 * 紹介ページに置く、アプリの画面の一部を描き直したもの。実際のスクリーンショットではない。
 * 画面の文字は、アプリの日本語の表示（Localizable.xcstrings）に合わせる。
 * ランキングの名前と点数は架空のもの。
 */

/** 続けて正解したときの 1 問の点。5 問ごとに 5 点ずつ増え、25 点で止まる */
export function ComboChart() {
  const steps = [0, 5, 10, 15].map((from) => ({ from, points: pointsForCorrect(from) }));
  return (
    <ol className="flex w-full items-end gap-3 sm:gap-6">
      {steps.map(({ from, points }) => (
        <li key={from} className="flex min-w-0 flex-1 flex-col gap-3">
          <span className="flex items-baseline gap-1.5 text-[#111111]">
            <SevenSeg text={String(points)} ghost={false} className="text-[clamp(26px,5vw,52px)]" />
            <span className="text-[14px]">点</span>
          </span>
          <span className="flex items-end gap-1 sm:gap-1.5" aria-hidden>
            {Array.from({ length: 5 }, (_, i) => (
              <span key={i} className="flex-1 rounded-[3px] bg-[#85BF5D]" style={{ height: points * 6 }} />
            ))}
          </span>
          <span className="text-[13px] tabular-nums text-neutral-600">
            {from + 1}〜{from === 15 ? "" : `${from + 5} `}問目
          </span>
        </li>
      ))}
    </ol>
  );
}

/** 間違えた直後に出る表示（アプリのトーストと同じ並び） */
export function MissToast() {
  return (
    <div className="flex w-full max-w-[340px] items-center justify-between gap-6 rounded-[24px] bg-[#111111] px-7 py-5 text-[#F9F8F5]" role="img" aria-label="間違えると、failed の下に A × 7 = 46 と正しい答えが出る">
      <span className="flex flex-col gap-1.5" aria-hidden>
        <span className={cn("text-[17px] font-bold", HEADING_FONT)}>failed</span>
        <span className={cn("text-[26px] font-bold text-[#85BF5D]", HEADING_FONT)}>A × 7 = 46</span>
      </span>
      <span className="flex items-center gap-1.5 text-[#FF7A7A]" aria-hidden>
        <span className="text-[24px] font-bold leading-none">−</span>
        <SevenSeg text="5" ghost={false} className="text-[34px]" />
      </span>
    </div>
  );
}

/** スコアとランキングの 1 行（アプリの ScoreRow と同じ並び） */
function ScoreRow({ rank, score, title }: { rank: number; score: number; title: string }) {
  return (
    <li className="flex items-baseline gap-2.5 border-t border-white/15 px-4 py-2">
      <span className="w-5 shrink-0 text-right text-[11px] tabular-nums text-white/60">{rank}</span>
      <span className="min-w-0 flex-1 truncate text-[13px]">{title}</span>
      <span className="flex shrink-0 items-baseline gap-0.5">
        <span className="text-[17px] font-bold tabular-nums">{score.toLocaleString("en-US")}</span>
        <span className="text-[10px] text-white/60">pt</span>
      </span>
    </li>
  );
}

/** この端末のスコアの画面（茶色の地に、点数と日付の一覧） */
export function LocalScoreScreen() {
  const rows = [
    [1, 415, "2026/12/20"],
    [2, 380, "2026/12/18"],
    [3, 340, "2026/12/20"],
    [4, 290, "2026/12/11"],
  ] as const;
  return (
    <div className={cn("flex w-full max-w-[280px] flex-col overflow-hidden rounded-[22px] bg-[#B97C50] text-[#F9F8F5] shadow-lg", HEADING_FONT)} role="img" aria-label="この端末のスコアの画面の例。自分の点数が日付と一緒に高い順に並ぶ">
      <div className="py-3 text-center text-[14px] font-bold">この端末のスコア</div>
      <ul className="flex flex-col pb-3" aria-hidden>
        {rows.map(([rank, score, date]) => (
          <ScoreRow key={rank} rank={rank} score={score} title={date} />
        ))}
      </ul>
    </div>
  );
}

/** オンラインランキングの画面（緑の地に、トップ50 / 自分の前後 の切り替えと自分の順位） */
export function OnlineRankingScreen() {
  const rows = [
    [1, 1265, "hexlover"],
    [2, 1180, "0xCAFE"],
    [3, 1105, "nibble"],
    [4, 990, "kuku16"],
  ] as const;
  return (
    <div
      className={cn("flex w-full max-w-[280px] flex-col overflow-hidden rounded-[22px] bg-[#85BF5D] text-[#F9F8F5] shadow-lg", HEADING_FONT)}
      role="img"
      aria-label="オンラインランキングの画面の例。上位 50 人か、自分の前後の順位を切り替えて見られる"
    >
      <div className="py-3 text-center text-[14px] font-bold">オンラインランキング</div>
      <div className="mx-5 grid grid-cols-2 rounded-lg bg-black/10 p-0.5 text-center text-[11px] font-semibold" aria-hidden>
        <span className="rounded-md bg-white py-1 text-[#1d1d1f] shadow-sm">トップ50</span>
        <span className="py-1">自分の前後</span>
      </div>
      <ul className="flex flex-col pt-2" aria-hidden>
        {rows.map(([rank, score, name]) => (
          <ScoreRow key={rank} rank={rank} score={score} title={name} />
        ))}
      </ul>
      <div className="mt-2 bg-[#F9F8F5] py-1.5 text-center text-[11px] text-[#555555]" aria-hidden>
        あなたの順位: 4
      </div>
    </div>
  );
}

/** ゲームが終わったときの結果のカード */
export function ResultCard() {
  return (
    <div
      className={cn("flex w-full max-w-[280px] flex-col items-center gap-4 rounded-[28px] bg-white p-6 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.3)] ring-1 ring-black/5", HEADING_FONT)}
      role="img"
      aria-label="結果の画面の例。点数とハイスコアの印、シェアと閉じるのボタンが並ぶ"
    >
      <span className="text-[17px] font-bold" aria-hidden>
        結果
      </span>
      <span className="rounded-full bg-[#B33737] px-3.5 py-1 text-[12px] font-bold text-white" aria-hidden>
        ハイスコア
      </span>
      <span className="flex w-full justify-center rounded-2xl bg-[#111111] py-4 text-[#85BF5D]" aria-hidden>
        <SevenSeg text="415" className="text-[44px]" />
      </span>
      <span className="grid w-full grid-cols-2 gap-2.5 text-[13px] font-bold" aria-hidden>
        <span className="rounded-full bg-[#85BF5D] py-2 text-center text-white">シェア</span>
        <span className="rounded-full bg-neutral-200 py-2 text-center text-neutral-600">閉じる</span>
      </span>
    </div>
  );
}

/** シェアを押したときに送られる文（Localizable.xcstrings の日本語と同じ） */
export function ShareMessage() {
  return (
    <div className="flex w-full max-w-[300px] flex-col gap-2">
      <div className="self-end rounded-[20px] rounded-br-md bg-[#0A84FF] px-4 py-2.5 text-[14px] leading-snug text-white">
        415 点取れたよ！ FFMultiplier で一緒に遊ぼう！ #FFMultiplier
      </div>
      <div className="self-end rounded-[14px] bg-white px-4 py-2.5 text-[12px] text-neutral-500 shadow-sm ring-1 ring-black/5">App Store の FFMultiplier へのリンク</div>
    </div>
  );
}
