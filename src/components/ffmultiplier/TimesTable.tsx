"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

import { answerOf, explain, HEX_DIGITS, hexDigit } from "./hex";
import { HEADING_FONT } from "./lp";
import { SevenSeg } from "./SevenSeg";

/** 段を選ぶと 16 個の答えが並び、答えを押すとその理由が出る */
export function TimesTable() {
  const [left, setLeft] = useState(15);
  const [right, setRight] = useState(7);
  const answer = answerOf({ left, right });

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:gap-14">
      <div className="flex flex-col gap-8">
        <div role="group" aria-label="段を選ぶ" className="grid grid-cols-8 gap-1.5 lg:grid-cols-4 lg:gap-2">
          {HEX_DIGITS.map((digit, value) => (
            <button
              key={digit}
              type="button"
              aria-pressed={left === value}
              aria-label={`${digit} の段`}
              onClick={() => setLeft(value)}
              className={cn(
                "flex h-12 items-center justify-center rounded-lg transition-colors lg:h-14",
                left === value ? "bg-[#85BF5D] text-[#111111]" : "bg-white/10 text-[#F9F8F5] hover:bg-white/20",
              )}
            >
              <SevenSeg text={digit} ghost={false} className="pointer-events-none text-[22px]" />
            </button>
          ))}
        </div>
        <div className="flex min-h-[208px] flex-col gap-4" aria-live="polite">
          <p className="flex items-baseline gap-4 text-[#85BF5D]">
            <span className={cn("text-[clamp(22px,3vw,28px)] text-[#F9F8F5]", HEADING_FONT)}>
              {hexDigit(left)} × {hexDigit(right)} =
            </span>
            <SevenSeg text={answer} digits={2} label={answer} className="translate-y-1 text-[64px]" />
          </p>
          <p className="flex flex-col text-[17px] leading-[1.85] text-neutral-200">
            {explain({ left, right }).map((line) => (
              <span key={line}>{line}</span>
            ))}
          </p>
        </div>
      </div>

      <ol aria-label={`${hexDigit(left)} の段`} className="grid grid-cols-2 gap-1.5 self-start sm:grid-cols-4 sm:gap-2">
        {HEX_DIGITS.map((digit, value) => {
          const result = answerOf({ left, right: value });
          return (
            <li key={digit}>
              <button
                type="button"
                aria-pressed={right === value}
                aria-label={`${hexDigit(left)} × ${digit} = ${result}`}
                onClick={() => setRight(value)}
                className={cn(
                  "flex min-h-12 w-full items-center justify-between gap-2 rounded-lg px-4 py-3 transition-colors sm:flex-col sm:items-start sm:py-4",
                  right === value ? "bg-[#85BF5D] text-[#111111]" : "bg-white/[0.07] text-[#85BF5D] hover:bg-white/15",
                )}
              >
                <span className={cn("whitespace-nowrap text-[15px]", right === value ? "text-[#111111]" : "text-neutral-300", HEADING_FONT)}>
                  {hexDigit(left)} × {digit}
                </span>
                <SevenSeg text={result} ghost={false} className="pointer-events-none text-[26px] sm:text-[34px]" />
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
