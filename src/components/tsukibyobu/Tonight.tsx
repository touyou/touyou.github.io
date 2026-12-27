"use client";

import Image from "next/image";
import { useState, useSyncExternalStore } from "react";

import { moonOf } from "./moon";

const LAST = 29;
let openedAt: number | null = null;
const opened = () => (openedAt ??= Date.now());
const never = () => () => {};

/** ホーム画面の「今宵の月」（大）。日付を動かすと、その夜の月の絵と呼び名に替わる */
export function Tonight() {
  const now = useSyncExternalStore(never, opened, () => null);
  const [ahead, setAhead] = useState(0);
  // サーバーでは今日が分からないので、望の絵を置いて待つ
  const date = now === null ? null : new Date(now);
  date?.setDate(date.getDate() + ahead);
  const moon = date && moonOf(date);
  const day = date?.toLocaleDateString("ja-JP", { month: "long", day: "numeric", weekday: "short" });

  return (
    <div className="flex w-full max-w-[420px] flex-col gap-8">
      <div className="relative aspect-[364/382] w-full overflow-hidden rounded-[28px] bg-[#090808] ring-1 ring-white/10">
        <Image
          src={`/tsukibyobu/tonight/${String(moon?.image ?? 15).padStart(2, "0")}.webp`}
          alt={moon ? `東山の冬の屏風にかかる${moon.name}` : ""}
          width={728}
          height={632}
          unoptimized
          className="w-full [mask-image:linear-gradient(to_bottom,black_62%,transparent)]"
        />
        <div className="absolute inset-x-0 bottom-0 flex min-h-[92px] flex-col justify-end gap-2 p-4 sm:p-5">
          {moon && (
            <>
              <p className="flex items-center justify-between">
                <span className="rounded-[2px] border border-[#E0604A] px-1.5 py-0.5 text-[14px] font-semibold text-[#E0604A]">{moon.name}</span>
                <span className="text-[13px] tabular-nums text-[#ECE9DF]/75">月齢 {moon.age.toFixed(1)}</span>
              </p>
              <p className="min-h-[3.4em] text-[14px] leading-[1.7] text-[#ECE9DF]/90">{moon.note}</p>
            </>
          )}
        </div>
      </div>
      <label className="flex flex-col gap-2 font-sans">
        <span className="flex items-baseline justify-between text-[14px] text-[#B9B6C8]">
          <span>日付を動かすと、その夜の月になります</span>
          <span className="tabular-nums text-[#ECE9DF]">{ahead === 0 ? "今夜" : day}</span>
        </span>
        <input
          type="range"
          min={0}
          max={LAST}
          value={ahead}
          onChange={(e) => setAhead(Number(e.target.value))}
          aria-valuetext={moon ? `${ahead === 0 ? "今夜" : day}、${moon.name}` : undefined}
          className="h-11 w-full cursor-pointer accent-[#C9A55A]"
        />
      </label>
    </div>
  );
}
