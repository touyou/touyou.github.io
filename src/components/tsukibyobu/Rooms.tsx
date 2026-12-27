"use client";

import Image from "next/image";
import { useState } from "react";

import { cn } from "@/lib/utils";

const PLACES = [
  { id: "fuji", name: "富士と湖" },
  { id: "higashiyama", name: "東山" },
  { id: "matsubara", name: "松原" },
  { id: "yamazato", name: "山里" },
];
const SEASONS = [
  { id: "spring", name: "春", note: "手前に梅" },
  { id: "summer", name: "夏", note: "手前に燕子花" },
  { id: "autumn", name: "秋", note: "手前にすすき" },
  { id: "winter", name: "冬", note: "手前に雪をかぶった笹" },
];

function Choices({ label, items, value, onChange }: { label: string; items: { id: string; name: string }[]; value: string; onChange: (id: string) => void }) {
  return (
    <fieldset className="flex flex-col gap-1">
      <legend className="pb-1 font-sans text-[13px] text-[#A9A6BA]">{label}</legend>
      <div className="flex flex-wrap gap-x-6">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={item.id === value}
            onClick={() => onChange(item.id)}
            className={cn(
              "min-h-11 border-b-2 text-[18px] tracking-[0.06em] transition-colors",
              item.id === value ? "border-[#C9A55A] text-[#ECE9DF]" : "border-transparent text-[#A9A6BA] hover:text-[#ECE9DF]",
            )}
          >
            {item.name}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** 場所と季節を選ぶと、屏風が替わる */
export function Rooms() {
  const [place, setPlace] = useState("matsubara");
  const [season, setSeason] = useState("spring");
  const p = PLACES.find((x) => x.id === place) ?? PLACES[0];
  const s = SEASONS.find((x) => x.id === season) ?? SEASONS[0];

  return (
    <div className="flex flex-col gap-6">
      <Image
        src={`/tsukibyobu/byobu/${place}-${season}.webp`}
        alt={`${p.name}の${s.name}の屏風絵。${s.note}`}
        width={1200}
        height={844}
        className="w-full"
        sizes="(min-width: 1152px) 1104px, 100vw"
      />
      <div className="flex flex-col gap-5 sm:flex-row sm:flex-wrap sm:justify-between sm:gap-x-12">
        <Choices label="場所" items={PLACES} value={place} onChange={setPlace} />
        <Choices label="季節" items={SEASONS} value={season} onChange={setSeason} />
      </div>
    </div>
  );
}
