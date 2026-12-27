"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

import { MONO } from "./brand";
import { mix, QUESTIONS_PER_GAME } from "./mix";
import { CATEGORIES, CATEGORY_IDS, CategoryGlyph, type CategoryId, CheckCircle } from "./quiz-ui";

const POOL = { basic: CATEGORIES.basic.count, iphone: CATEGORIES.iphone.count, algorithm: CATEGORIES.algorithm.count };

const TOPICS: Record<CategoryId, string[]> = {
  basic: ["言語の名前の由来", "言語をつくった人", "マスコット"],
  iphone: ["Swift の書き方", "SwiftUI", "Xcode と TestFlight"],
  algorithm: ["探索とソート", "計算量", "スタックとキュー"],
};

// サーバーとブラウザで同じ並びを描くため、最初の 1 回分だけ固定の並びにする
const FIRST_GAME: CategoryId[] = ["algorithm", "basic", "basic", "algorithm", "basic", "algorithm", "algorithm", "basic", "algorithm", "basic"];

/** ジャンルを選ぶと、1 回分の 10 問がどう混ざるかが変わる図。混ぜ方はアプリと同じ（mix.ts） */
export function GenreMix() {
  const [selected, setSelected] = useState<CategoryId[]>(["basic", "algorithm"]);
  const [game, setGame] = useState<CategoryId[]>(FIRST_GAME);

  const choose = (next: CategoryId[]) => {
    setSelected(next);
    setGame(mix(next, POOL));
  };
  const summary = CATEGORY_IDS.filter((id) => selected.includes(id)).map((id) => `${CATEGORIES[id].title} ${game.filter((g) => g === id).length} 問`);

  return (
    <div className="flex flex-col gap-5">
      <ul className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-3">
        {CATEGORY_IDS.map((id) => {
          const { title, color, count } = CATEGORIES[id];
          const on = selected.includes(id);
          return (
            <li key={id}>
              <button
                type="button"
                aria-pressed={on}
                onClick={() => choose(on ? selected.filter((s) => s !== id) : [...selected, id])}
                className="grid h-full w-full grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-3 rounded-[28px] bg-[#F5F5F9] p-6 text-left transition-[background-color,box-shadow] hover:bg-[#ECECF3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1C1C1E] sm:p-7"
                style={on ? { background: `${color}14`, boxShadow: `inset 0 0 0 2.5px ${color}` } : undefined}
              >
                <span className="flex items-center gap-2.5">
                  <CategoryGlyph id={id} className="h-7 w-7 shrink-0" />
                  <span className="text-[17px] font-bold leading-snug">{title}</span>
                </span>
                <CheckCircle checked={on} color={color} className="h-7 w-7" />
                <span className={cn(MONO, "col-span-2 text-[56px] font-bold leading-none tracking-[-0.04em] tabular-nums")}>
                  {count}
                  <span className="text-[20px] font-semibold tracking-normal text-neutral-500"> 問</span>
                </span>
                <span className="col-span-2 flex flex-wrap gap-x-4 gap-y-1 text-[15px] leading-[1.7] text-neutral-600 lg:flex-col">
                  {TOPICS[id].map((topic) => (
                    <span key={topic}>{topic}</span>
                  ))}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="flex flex-col gap-5 rounded-[28px] bg-[#F5F5F9] p-6 sm:p-7">
        <div className="flex min-h-11 flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <p className="text-[17px] font-bold">1 回分の {QUESTIONS_PER_GAME} 問</p>
          <button
            type="button"
            disabled={selected.length === 0}
            onClick={() => setGame(mix(selected, POOL))}
            className="min-h-11 rounded-full bg-white px-5 text-[15px] font-semibold ring-1 ring-inset ring-black/15 transition-colors hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1C1E] disabled:text-neutral-400"
          >
            もう一回まぜる
          </button>
        </div>
        <ol className="grid grid-cols-5 gap-2 sm:grid-cols-10 sm:gap-3" aria-label="1 回分の問題のジャンルの並び">
          {Array.from({ length: QUESTIONS_PER_GAME }, (_, i) => {
            const id = game[i];
            return (
              <li
                key={i}
                className="flex aspect-square items-center justify-center rounded-[16px] bg-white ring-1 ring-inset ring-black/10 transition-colors"
                style={id && { background: `${CATEGORIES[id].color}26`, boxShadow: `inset 0 0 0 1.5px ${CATEGORIES[id].color}80` }}
              >
                {id && (
                  <>
                    <CategoryGlyph id={id} className="h-[46%] w-[46%]" />
                    <span className="sr-only">{CATEGORIES[id].title}</span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
        <p className="min-h-[1.8em] text-[15px] leading-[1.8] text-neutral-600" aria-live="polite">
          {summary.length ? summary.join("、") : "ジャンルを選ぶと、ここに 10 問が並びます。"}
        </p>
      </div>
    </div>
  );
}
