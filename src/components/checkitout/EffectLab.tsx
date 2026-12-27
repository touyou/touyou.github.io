"use client";

import { AudioLines, Building2, type LucideIcon, MoveDown, MoveUp, Play, Rabbit, Radio, Turtle } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { type EffectId, EFFECTS, TAKE_WINDOW, waveBars } from "./effects";
import { PadSynth } from "./synth";

const ICONS: Record<EffectId, LucideIcon> = {
  none: AudioLines,
  high: MoveUp,
  low: MoveDown,
  fast: Rabbit,
  slow: Turtle,
  echo: Radio,
  hall: Building2,
};

/** アプリの録音パネルを描き直したもの。アプリと同じく、エフェクトを選ぶとその音で再生する */
export function EffectLab() {
  const [selected, setSelected] = useState<EffectId>("none");
  const synthRef = useRef<PadSynth | null>(null);
  const headRef = useRef<HTMLSpanElement>(null);
  const effect = EFFECTS.find((e) => e.id === selected)!;

  useEffect(() => () => synthRef.current?.close(), []);

  const play = (id: EffectId) => {
    setSelected(id);
    synthRef.current ??= new PadSynth();
    synthRef.current.playTake(EFFECTS.find((e) => e.id === id)!);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const head = headRef.current;
    for (const running of head?.getAnimations() ?? []) running.cancel();
    head?.animate([{ left: "0%", opacity: 1 }, { left: "100%", opacity: 1 }], { duration: TAKE_WINDOW * 1000 });
  };

  return (
    <div className="flex w-full flex-col gap-5 rounded-[32px] bg-[#1F1F21] p-5 ring-1 ring-inset ring-white/12 sm:p-7">
      <p className="text-center text-[17px] font-bold">録音</p>
      <div className="relative flex h-32 items-center gap-[2px] overflow-hidden rounded-2xl bg-[#636668] px-3 sm:h-40" role="img" aria-label={`${effect.name}の波形`}>
        {waveBars(effect, 80).map((h, i) => (
          <span key={i} className="flex-1 rounded-full bg-black motion-safe:transition-[height] motion-safe:duration-300" style={{ height: `${h * 88}%` }} />
        ))}
        <span ref={headRef} className="absolute inset-y-0 left-0 w-[2px] bg-white opacity-0" aria-hidden />
      </div>
      <div className="flex items-center gap-3">
        <span className="flex h-11 min-w-0 flex-1 items-center rounded-lg bg-white px-3 text-[15px] font-semibold text-black">コップ</span>
        <button
          type="button"
          onClick={() => play(selected)}
          className="flex h-11 items-center gap-2 rounded-full bg-[#0A84FF] px-5 text-[14px] font-bold hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Play className="h-4 w-4 fill-current" aria-hidden />
          PLAY
        </button>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-[13px] font-semibold text-white/65">エフェクト</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="エフェクト">
          {EFFECTS.map((e) => {
            const Icon = ICONS[e.id];
            const on = e.id === selected;
            return (
              <button
                key={e.id}
                type="button"
                aria-pressed={on}
                onClick={() => play(e.id)}
                className={cn(
                  "flex h-11 items-center gap-1.5 rounded-full px-4 text-[14px] font-bold ring-1 ring-inset motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                  on ? "bg-[#FF9F0A]/15 text-[#FFB340] ring-[#FF9F0A]" : "bg-white/10 text-white ring-white/15 hover:bg-white/20",
                )}
              >
                <Icon className="h-4 w-4" aria-hidden />
                {e.name}
              </button>
            );
          })}
        </div>
        <p className="text-[15px] leading-[1.7] text-white/75" aria-live="polite">
          {effect.note}
        </p>
      </div>
    </div>
  );
}
