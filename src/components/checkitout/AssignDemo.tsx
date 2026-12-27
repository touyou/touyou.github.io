"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { assignToPad, BOARD_SOUNDS } from "./board";
import { glow } from "./lp";
import { APP_BACKGROUND, DEMO_PADS, PAD_COLORS, PAD_FILL } from "./pads";
import { PadSynth } from "./synth";

type Mode = "play" | "edit";

/** 編集で音を選び、パッドを押して置く。アプリと同じ手順で動く見本。置くと選択は外れる */
export function AssignDemo() {
  const [sounds, setSounds] = useState(BOARD_SOUNDS);
  const [mode, setMode] = useState<Mode>("edit");
  const [selectedId, setSelectedId] = useState<string | null>("clap");
  const [placed, setPlaced] = useState(false);
  const synthRef = useRef<PadSynth | null>(null);
  const selected = sounds.find((s) => s.id === selectedId);

  useEffect(() => () => synthRef.current?.close(), []);

  const switchTo = (next: Mode) => {
    setMode(next);
    setSelectedId(null);
    setPlaced(false);
  };

  const tap = (pad: number) => {
    if (mode === "edit") {
      if (!selectedId) return;
      setSounds((current) => assignToPad(current, selectedId, pad));
      setSelectedId(null);
      setPlaced(true);
      return;
    }
    const sound = sounds.find((s) => s.pad === pad);
    if (!sound) return;
    synthRef.current ??= new PadSynth();
    synthRef.current.play(sound.voice);
  };

  const hint =
    mode === "play"
      ? "音を置いたパッドを押すと、鳴ります。"
      : selected
        ? `「${selected.name}」を選んでいます。好きなパッドを押してみてください。`
        : placed
          ? "置けました。「再生」に切りかえると、鳴らせます。"
          : "一覧から、置きたい音を選んでください。";

  return (
    <div className="flex w-full flex-col gap-5">
      <div className="grid gap-5 rounded-[32px] p-5 ring-1 ring-inset ring-white/15 sm:grid-cols-[1.15fr_1fr] sm:gap-6 sm:p-7" style={{ background: APP_BACKGROUND }}>
        <div className="grid grid-cols-4 gap-[3%] self-center" role="group" aria-label="割り当て先のパッド">
          {DEMO_PADS.map(({ index, color }) => {
            const name = sounds.find((s) => s.pad === index)?.name;
            return (
              <button
                key={index}
                type="button"
                aria-label={`パッド ${index + 1}、${name ?? "未割り当て"}`}
                onClick={() => tap(index)}
                className="flex aspect-square touch-manipulation select-none items-center justify-center rounded-[16%] border-[3px] p-0.5 text-center text-[clamp(10px,2.6vw,12px)] font-bold leading-tight text-white outline-none hover:brightness-125 focus-visible:ring-2 focus-visible:ring-white active:!bg-[#3B3B3B] motion-safe:transition motion-safe:duration-75 motion-safe:active:scale-95"
                style={{ borderColor: PAD_COLORS[color], background: PAD_FILL, boxShadow: glow(color) }}
              >
                {name}
              </button>
            );
          })}
        </div>
        <div className="flex flex-col gap-4">
          <ul className="flex flex-1 flex-col overflow-hidden rounded-2xl bg-white/[0.14]">
            {sounds.map((sound) => {
              const on = sound.id === selectedId;
              return (
                <li key={sound.id} className="flex flex-1 border-b border-white/10 last:border-b-0">
                  <button
                    type="button"
                    disabled={mode === "play"}
                    aria-pressed={on}
                    onClick={() => setSelectedId(sound.id)}
                    className={cn(
                      "flex min-h-12 w-full items-center justify-between gap-3 px-4 text-[14px] font-bold focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white",
                      on ? "bg-[#0A84FF]" : "enabled:hover:bg-white/10",
                    )}
                  >
                    {sound.name}
                    <span className="text-[12px] font-semibold text-white/75">{sound.pad === null ? "NONE" : `PAD ${sound.pad + 1}`}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="flex rounded-xl bg-white/20 p-1" role="group" aria-label="再生と編集の切り替え">
            {(["play", "edit"] as const).map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={mode === m}
                onClick={() => switchTo(m)}
                className={cn(
                  "h-10 flex-1 rounded-lg text-[14px] font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
                  mode === m ? "bg-white text-black" : "text-white",
                )}
              >
                {m === "play" ? "再生" : "編集"}
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="text-center text-[15px] font-semibold leading-[1.7] text-white/80" aria-live="polite">
        {hint}
      </p>
    </div>
  );
}
