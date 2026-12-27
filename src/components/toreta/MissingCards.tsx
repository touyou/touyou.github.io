"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

import { summarize } from "./collection";
import { SampleCard } from "./SampleCard";
import { SAMPLE_CARDS } from "./sample-cards";

const INITIAL = [4, 0, 1, 1, 0, 2, 1, 0, 3, 1, 2, 1];
const WANTED = new Set(["SC01-002", "SC01-008"]);

function StarBadge() {
  return (
    <span className="flex h-[22cqw] w-[22cqw] items-center justify-center rounded-full bg-white shadow-sm">
      <svg viewBox="0 0 24 24" aria-hidden className="h-[14cqw] w-[14cqw]">
        <path d="M12 2l2.9 6.5 7.1.8-5.300 4.800 1.500 7L12 17.5 5.8 21.100l1.500-7L2 9.300l7.100-.8z" fill="#5146D9" />
      </svg>
    </span>
  );
}

/** コレクションの画面の見本。アプリのクイック追加と同じく、カードを押すと所持枚数が 1 枚ずつ増える */
export function MissingCards() {
  const [counts, setCounts] = useState<number[]>(INITIAL);
  const { owned, total, copies, percent, missing, rarities } = summarize(SAMPLE_CARDS, counts);
  const missingLabel = missing.length > 0 ? `足りないカード ${missing.length} 種` : "コンプリート";
  const changed = counts.some((count, i) => count !== INITIAL[i]);

  return (
    <div role="group" aria-label="コレクションの見本" className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12">
      <div className="flex flex-col gap-5 rounded-[28px] bg-white p-6 sm:p-7">
        <p role="status" className="sr-only">
          {total} 種のうち {owned} 種、{percent}%、合計 {copies} 枚。{missingLabel}
        </p>
        <div className="flex items-end justify-between gap-4">
          <p className="flex flex-col gap-2">
            <span className="text-[14px] text-neutral-600">持っているカード</span>
            <span className="flex items-baseline gap-1.5 tabular-nums">
              <span className="text-[56px] font-bold leading-none tracking-[-0.03em]">{owned}</span>
              <span className="text-[20px] text-neutral-600">/ {total} 種</span>
            </span>
          </p>
          <p className="flex flex-col items-end gap-1 tabular-nums">
            <span className="text-[24px] font-bold leading-none text-[#5146D9]">{percent}%</span>
            <span className="text-[14px] text-neutral-600">合計 {copies} 枚</span>
          </p>
        </div>
        <div aria-hidden className="h-2.5 overflow-hidden rounded-full bg-[#E4E2F5]">
          <div className="h-full rounded-full bg-[#5146D9] transition-[width] duration-500 motion-reduce:transition-none" style={{ width: `${(owned / total) * 100}%` }} />
        </div>
        <dl className="grid grid-cols-4 gap-2">
          {rarities.map((r) => (
            <div key={r.rarity} className="flex flex-col items-center gap-0.5 rounded-xl bg-[#F1F0FA] py-2">
              <dt className="text-[13px] font-bold">{r.rarity}</dt>
              <dd className="text-[14px] tabular-nums text-neutral-700">
                {r.owned}/{r.total}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 sm:gap-4 lg:col-start-2 lg:row-span-2 lg:row-start-1">
        {SAMPLE_CARDS.map((card, i) => (
          <li key={card.number}>
            <button
              type="button"
              onClick={() => setCounts((current) => current.map((count, j) => (j === i ? count + 1 : count)))}
              aria-label={`${card.name}を 1 枚追加（いま ${counts[i]} 枚）`}
              className="relative block w-full rounded-[6%/4.3%] outline-none [container-type:inline-size] hover:brightness-105 focus-visible:ring-4 focus-visible:ring-[#5146D9] motion-safe:transition-transform motion-safe:active:scale-95"
            >
              <SampleCard card={card} owned={counts[i] > 0} />
              {WANTED.has(card.number) && (
                <span className="absolute left-[4cqw] top-[4cqw]">
                  <StarBadge />
                </span>
              )}
              {counts[i] > 0 && (
                <span
                  key={counts[i]}
                  className="absolute right-[4cqw] top-[4cqw] rounded-full bg-[#5146D9] px-[7cqw] text-[13cqw] font-bold leading-[21cqw] text-white motion-safe:animate-in motion-safe:zoom-in-50"
                >
                  ×{counts[i]}
                </span>
              )}
            </button>
          </li>
        ))}
      </ul>

      <div className="flex min-h-[248px] flex-col gap-4 rounded-[28px] bg-white p-6 sm:p-7 lg:col-start-1 lg:self-start">
        <div className="flex min-h-9 items-center justify-between gap-4">
          <h3 className="whitespace-nowrap max-[359px]:whitespace-normal text-[17px] font-bold">{missingLabel}</h3>
          <button
            type="button"
            onClick={() => setCounts(INITIAL)}
            className={cn("shrink-0 rounded-full border border-[#C9C5EC] px-3.5 py-1.5 text-[14px] font-medium text-[#4338C2] hover:bg-[#F1F0FA]", !changed && "invisible")}
          >
            元に戻す
          </button>
        </div>
        {missing.length > 0 ? (
          <ul className="flex flex-col">
            {missing.map((card) => (
              <li key={card.number} className="flex items-center gap-3 border-t border-black/10 py-2.5">
                <SampleCard card={card} owned={false} className="w-7 shrink-0" />
                <span className="flex-1 text-[15px] font-semibold">{card.name}</span>
                <span className="text-[14px] tabular-nums text-neutral-600">{card.number}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-[15px] leading-[1.8] text-neutral-600">この弾の {total} 種が、全部そろいました。</p>
        )}
      </div>
    </div>
  );
}
