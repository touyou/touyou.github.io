import type { ReactNode } from "react";

import { Phrases } from "@/components/app-lp";
import { cn } from "@/lib/utils";

import { SampleCard } from "./SampleCard";
import { sampleCard } from "./sample-cards";

export const ACCENT = "#5146D9";

/** 扇に開いたカード。nos は奥から手前の順 */
export function CardFan({ nos, className }: { nos: number[]; className?: string }) {
  const middle = (nos.length - 1) / 2;
  return (
    <div aria-hidden className={cn("flex justify-center", className)}>
      {nos.map((no, i) => (
        <SampleCard
          key={no}
          card={sampleCard(no)}
          className={cn("w-[34%] shrink-0 drop-shadow-[0_14px_20px_rgba(20,16,70,0.28)]", i > 0 && "-ml-[12%]")}
          style={{ transform: `translateY(${Math.abs(i - middle) * 8}%) rotate(${(i - middle) * 9}deg)` }}
        />
      ))}
    </div>
  );
}

/** URL → 読み取り → 一覧。1 枚の面の中で左から右（狭い幅では上から下）に読ませる */
export function ImportFlow() {
  const read = sampleCard(1);
  const steps: { title: string; body: string; visual: ReactNode }[] = [
    {
      title: "URL を貼る",
      body: "公式サイトのカードリストのページを開いて、URL をコピーします。",
      visual: (
        <div className="flex w-full max-w-[280px] items-center gap-3 rounded-full bg-white py-2.5 pl-3 pr-5 shadow-[0_12px_28px_-14px_rgba(40,30,120,0.45)]">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#5146D9]">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
              <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
            </svg>
          </span>
          <span className="flex min-w-0 flex-col leading-snug">
            <span className="text-[13px] text-neutral-600">公式カードリストの URL</span>
            <span className="truncate text-[16px] font-semibold">https://…/cardlist/</span>
          </span>
        </div>
      ),
    },
    {
      title: "カードを読み取る",
      body: "番号・名前・レアリティ・画像を見つけます。最初の数枚で、正しく読めているかを確かめられます。",
      visual: (
        <div className="flex items-center gap-5">
          <SampleCard card={read} className="w-[104px] shrink-0" />
          <dl className="flex flex-col gap-2">
            {[
              ["番号", read.number],
              ["名前", read.name],
              ["レアリティ", read.rarity],
            ].map(([label, value]) => (
              <div key={label} className="flex flex-col">
                <dt className="text-[13px] text-neutral-600">{label}</dt>
                <dd className="whitespace-nowrap text-[16px] font-semibold">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ),
    },
    {
      title: "シリーズができる",
      body: "新しいカードが増えたら、記録はそのままで一覧だけを更新できます。",
      visual: <CardFan nos={[4, 6, 10, 8]} className="w-full max-w-[270px]" />,
    },
  ];
  return (
    <ol className="grid grid-cols-[minmax(0,1fr)] gap-12 rounded-[32px] bg-[#F1F0FA] p-6 py-10 sm:p-10 lg:grid-cols-3 lg:gap-10">
      {steps.map((step, i) => (
        <li key={step.title} className="flex flex-col gap-6">
          <div className="flex items-center justify-center lg:h-[170px]">{step.visual}</div>
          <div className="flex flex-col gap-2">
            <h3 className="flex items-center gap-3 text-xl font-bold tracking-tight">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#5146D9] text-[15px] tabular-nums text-white">{i + 1}</span>
              {step.title}
            </h3>
            <p className="text-[16px] leading-[1.8] text-neutral-600">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** カメラの読み取り。枠の中のカードと、見つかったカードの知らせ */
export function ScanScene() {
  const found = sampleCard(8);
  const corner = "absolute h-10 w-10 border-white";
  return (
    <div role="img" aria-label="カードにカメラを向けると、番号から「星詠みのユナ」が見つかる" className="relative mx-auto flex w-full max-w-[380px] justify-center pb-16">
      <div className="relative p-8">
        <span className={cn(corner, "left-0 top-0 rounded-tl-2xl border-l-4 border-t-4")} />
        <span className={cn(corner, "right-0 top-0 rounded-tr-2xl border-r-4 border-t-4")} />
        <span className={cn(corner, "bottom-0 left-0 rounded-bl-2xl border-b-4 border-l-4")} />
        <span className={cn(corner, "bottom-0 right-0 rounded-br-2xl border-b-4 border-r-4")} />
        <SampleCard card={found} className="w-[210px] rotate-3 drop-shadow-[0_24px_40px_rgba(5,4,25,0.6)] sm:w-[240px]" />
      </div>
      <div className="absolute inset-x-0 bottom-0 flex items-center gap-3.5 rounded-[24px] bg-white p-3.5 text-[#1d1d1f] shadow-[0_24px_50px_-16px_rgba(5,4,25,0.8)]">
        <SampleCard card={found} className="w-11 shrink-0" />
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="text-[13px] tabular-nums text-neutral-600">{found.number}</span>
          <span className="text-[17px] font-bold leading-snug">{found.name}</span>
          <span className="text-[13px] text-neutral-600">所持 0 枚</span>
        </div>
        <span className="shrink-0 rounded-full bg-[#5146D9] px-4 py-2 text-[15px] font-bold text-white">＋ 追加</span>
      </div>
    </div>
  );
}

function Ring({ percent, className, track, color, children }: { percent: number; className?: string; track: string; color: string; children: ReactNode }) {
  return (
    <span className={cn("relative flex items-center justify-center", className)}>
      <svg viewBox="0 0 100 100" aria-hidden className="absolute inset-0 h-full w-full -rotate-90">
        <circle cx="50" cy="50" r="44" fill="none" stroke={track} strokeWidth="11" />
        <circle cx="50" cy="50" r="44" fill="none" stroke={color} strokeWidth="11" strokeLinecap="round" pathLength="100" strokeDasharray={`${percent} 100`} />
      </svg>
      <span className="relative flex flex-col items-center leading-tight tabular-nums">{children}</span>
    </span>
  );
}

/** ホーム画面（中）とロック画面（円形）のウィジェット。並びはアプリの SeriesProgressWidget に合わせる */
export function Widgets() {
  return (
    <div role="img" aria-label="ホーム画面のウィジェットに収集率 69%、36 種中 25 種、ねらい 6 種中 2 種と出ている" className="flex flex-col items-center gap-6 sm:flex-row sm:justify-center">
      <div className="flex w-full max-w-[360px] items-center gap-4 rounded-[26px] bg-white p-4 sm:gap-5 sm:p-5 text-[#1d1d1f] shadow-[0_20px_40px_-20px_rgba(10,8,50,0.7)]">
        <Ring percent={69} track="#DDDAF6" color={ACCENT} className="h-[92px] w-[92px] shrink-0 sm:h-[104px] sm:w-[104px]">
          <span className="text-[24px] font-bold">69%</span>
          <span className="text-[13px] text-neutral-600">25 / 36</span>
        </Ring>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex flex-col gap-0.5">
            <span className="truncate text-[13px] font-semibold text-[#4338C2]">スターライト・クロニクル</span>
            <span className="text-[16px] font-bold leading-snug">
              <Phrases phrases={["第1弾", "「はじまりの星」"]} />
            </span>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-[14px] tabular-nums">★ ねらい 2 / 6</span>
            <span className="h-1.5 overflow-hidden rounded-full bg-[#DDDAF6]">
              <span className="block h-full w-1/3 rounded-full bg-[#5146D9]" />
            </span>
          </div>
        </div>
      </div>
      <Ring percent={69} track="rgba(255,255,255,0.28)" color="#fff" className="h-[84px] w-[84px] shrink-0 text-white">
        <span className="text-[22px] font-semibold">69%</span>
      </Ring>
    </div>
  );
}
