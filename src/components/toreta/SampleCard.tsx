import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

import type { CardSymbol, Rarity, SampleCardData } from "./sample-cards";

const FRAME: Record<Rarity, string> = {
  SEC: "linear-gradient(150deg, #FBE7A1, #D9A520 55%, #F6DB86)",
  SR: "linear-gradient(150deg, #CDB2F7, #8E62D9)",
  R: "linear-gradient(150deg, #8FB4F5, #3F6FD1)",
  C: "linear-gradient(150deg, #D9DCE4, #A6ABB8)",
};

const FILLED: Partial<Record<CardSymbol, string>> = {
  sparkle: "M14 5l1.9 6.1L22 13l-6.1 1.9L14 21l-1.9-6.1L6 13l6.1-1.9zM6 3l.9 2.6L9.5 6.5l-2.6.9L6 10l-.9-2.6L2.5 6.5l2.6-.9z",
  bolt: "M13.5 2L4.5 13.5h6.5L9.5 22l10-12.5H13z",
  moon: "M15.5 3a9 9 0 1 0 5.5 13.6A7.2 7.2 0 0 1 15.5 3z",
  flame: "M12.5 2c.6 3.8 5.5 6 5.5 12a6 6 0 0 1-12 0c0-2.6 1.4-4.2 2.6-5.5.3 1.5 1 2.4 2 2.8C10.2 8 10.8 4.6 12.5 2z",
  drop: "M12 2.5S5 10.2 5 15a7 7 0 0 0 14 0c0-4.8-7-12.5-7-12.5z",
  star: "M12 2l2.9 6.5 7.1.8-5.3 4.8 1.5 7L12 17.5 5.8 21.1l1.5-7L2 9.3l7.1-.8z",
};
const STROKED: Partial<Record<CardSymbol, string>> = {
  snow: "M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 3.5l3 2.5 3-2.5M9 20.5l3-2.5 3 2.5",
  leaf: "M4.5 19.5C4.5 10 10.5 4.5 20 4.5c0 9.5-5.5 15-15.5 15zM4.5 19.5L14 10",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8",
};

function CardMark({ symbol }: { symbol: CardSymbol }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="absolute left-1/2 top-[40%] w-[42%] -translate-x-1/2 -translate-y-1/2">
      {FILLED[symbol] ? (
        <path d={FILLED[symbol]} fill="#fff" />
      ) : (
        <path d={STROKED[symbol]} fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  );
}

/**
 * 架空のカード 1 枚。縦横比は実物のトレカ（63×88）。中の寸法はカードの幅に対する割合（cqw）なので、幅だけを className で決める。
 * owned が false のときは、アプリの一覧と同じく灰色にする
 */
export function SampleCard({ card, owned = true, className, style }: { card: SampleCardData; owned?: boolean; className?: string; style?: CSSProperties }) {
  return (
    <div className={cn("[container-type:inline-size]", className)} style={style}>
      <div
        className={cn("aspect-[63/88] w-full overflow-hidden rounded-[6cqw] p-[4.5cqw] transition-[filter,opacity] duration-300 motion-reduce:transition-none", !owned && "opacity-45 grayscale")}
        style={{ background: FRAME[card.rarity] }}
      >
        <div className="flex h-full flex-col gap-[3cqw]">
          <div className="relative flex-1 overflow-hidden rounded-[2.5cqw]" style={{ background: `radial-gradient(circle at 50% 42%, rgba(255,255,255,0.45), transparent 58%), linear-gradient(180deg, ${card.art[0]}, ${card.art[1]})` }}>
            {(card.rarity === "SR" || card.rarity === "SEC") && (
              <div className="absolute inset-0 bg-[repeating-linear-gradient(118deg,transparent_0_12%,rgba(255,255,255,0.22)_12%_19%,transparent_19%_31%)]" />
            )}
            <CardMark symbol={card.symbol} />
          </div>
          <div className="flex flex-col gap-[2cqw] rounded-[2.5cqw] bg-[#211D36] px-[4cqw] py-[4cqw] leading-none text-white">
            <span className="whitespace-nowrap text-center text-[9cqw] font-bold">{card.name}</span>
            <span className="flex justify-between text-[5cqw] font-medium text-white/75">
              <span>{card.number}</span>
              <span>{card.rarity}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
