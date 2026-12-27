import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { glow } from "./lp";
import { APP_BACKGROUND, PAD_COLORS, PAD_FILL, PAD_FILL_PRESSED, type PadColor } from "./pads";

/**
 * 紹介ページの小さな図に使う、アプリの画面の部品を描き直したもの。
 * 形と色はアプリ（CheckItOut/Checkitout/Views）に合わせ、文字はシステムフォントで描く（アプリのロゴ用フォントは使わない）。
 */

const ROW_COLORS: PadColor[] = ["red", "yellow", "green", "blue"];

/** パッド 1 個。枠の色は行ごとで、うっすら光る。押している間は中が明るくなり、強く光る */
export function MiniPad({
  color,
  pressed = false,
  label,
  className,
  children,
}: {
  color: PadColor;
  pressed?: boolean;
  label?: string;
  className?: string;
  children?: ReactNode;
}) {
  return (
    <span
      className={cn("relative flex aspect-square items-end overflow-hidden rounded-[18%] border-[3px] p-1", className)}
      style={{ borderColor: PAD_COLORS[color], background: pressed ? PAD_FILL_PRESSED : PAD_FILL, boxShadow: glow(color, pressed ? 2 : 1) }}
    >
      {label && <span className="truncate text-[9px] font-semibold leading-none text-white">{label}</span>}
      {children}
    </span>
  );
}

/** 4×4 のパッド。pressed に入れた番号のパッドを押した状態で描く */
export function MiniPadGrid({
  pressed = [],
  labels = {},
  highlight,
  className,
}: {
  pressed?: number[];
  labels?: Record<number, string>;
  highlight?: number;
  className?: string;
}) {
  return (
    <div className={cn("grid grid-cols-4 gap-1", className)}>
      {Array.from({ length: 16 }, (_, i) => (
        <MiniPad
          key={i}
          color={ROW_COLORS[Math.floor(i / 4)]}
          pressed={pressed.includes(i)}
          label={labels[i]}
          className={cn("border-2", highlight === i && "ring-2 ring-white ring-offset-1 ring-offset-black")}
        />
      ))}
    </div>
  );
}

/** アプリの暗い地の上に載せる枠 */
export function DarkScreen({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-hidden rounded-2xl p-3 text-white ring-1 ring-white/10", className)} style={{ background: APP_BACKGROUND }}>
      {children}
    </div>
  );
}

/** 音の一覧の 1 行。割り当て先がなければ NONE と出す（アプリと同じ表記） */
export function SoundRow({ name, pad, selected = false }: { name: string; pad: number | null; selected?: boolean }) {
  return (
    <div className={cn("flex shrink-0 items-center justify-between gap-2 rounded-md px-2 py-1 text-[11px]", selected ? "bg-[#0A84FF]" : "bg-white/10")}>
      <span className="truncate font-semibold">{name}</span>
      <span className="shrink-0 text-[10px] text-white/70">{pad === null ? "NONE" : `PAD ${pad + 1}`}</span>
    </div>
  );
}

/** 「再生／編集」の切り替えと「録音」ボタン */
export function MiniModeControls({ mode }: { mode: "play" | "edit" }) {
  return (
    <div className="flex items-center gap-2 text-[10px] font-semibold">
      <div className="flex min-w-0 flex-1 rounded-lg bg-white/15 p-0.5">
        {(["play", "edit"] as const).map((m) => (
          <span key={m} className={cn("flex-1 rounded-md py-1 text-center", mode === m ? "bg-white/85 text-black" : "text-white/80")}>
            {m === "play" ? "再生" : "編集"}
          </span>
        ))}
      </div>
      <span className="shrink-0 rounded-full bg-white/10 px-2.5 py-1" style={{ color: PAD_COLORS.red, boxShadow: glow("red") }}>
        録音
      </span>
    </div>
  );
}
