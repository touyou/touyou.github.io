"use client";

import type { ReactNode } from "react";

import { PAD_COLORS, type PadColor } from "@/components/checkitout/pads";

export { BokehPads, Confetti, NeonPad, PadGrid, Waveform } from "@/components/checkitout/neon";

/**
 * チェケラのストア画像の部品。地はアプリと同じほぼ黒、色はパッドの赤・黄・緑・青だけを使う。
 * 紹介ページ（src/app/checkitout）と同じく、アプリのロゴの書体・ロゴ画像・声のサンプルは使わない。
 * 文字の勢いは、システムの一番太いウェイトと詰めた字間で出す。
 */

export const FONT = "font-[-apple-system,BlinkMacSystemFont,'Hiragino_Sans','Hiragino_Kaku_Gothic_ProN','Noto_Sans_JP',sans-serif]";

/** アプリの background 画像の細かいざらつきを SVG のノイズで近づけたもの（紹介ページの lp.tsx と同じ） */
export const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.06 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

/** パッドの色の光を大きくぼかして、端末の下に敷く */
export function Glow({ x, y, w, h, color, opacity = 0.4, blur = 90 }: { x: number; y: number; w: number; h: number; color: PadColor; opacity?: number; blur?: number }) {
  return (
    <span
      className="absolute rounded-full"
      aria-hidden
      style={{ left: x, top: y, width: w, height: h, background: PAD_COLORS[color], opacity, filter: `blur(${blur}px)` }}
    />
  );
}

/** 見出しの上の札。パッドの色の小さな四角と英字のラベルで、6 枚に同じ形をくり返す */
export function Tag({ color, label, size }: { color: PadColor; label: string; size: number }) {
  const c = PAD_COLORS[color];
  return (
    <span className="flex items-center font-black tracking-[0.18em]" style={{ gap: size * 0.6, fontSize: size, color: c }}>
      <span style={{ width: size * 0.9, height: size * 0.9, borderRadius: size * 0.2, border: `${Math.max(2, size * 0.16)}px solid ${c}`, boxShadow: `0 0 ${size * 0.6}px ${c}` }} />
      {label}
    </span>
  );
}

/**
 * 実機のスクショを端末の枠に入れる。intento/strip.tsx の Device と同じ考え方で、横向きのスクショも入れられるようにした。
 * 角丸と枠の太さは短い辺に比例させる。黒い地に沈まないよう、枠の外側にごく細い明るい縁を付ける
 */
const KIND = {
  iphone: { pad: 0.022, radius: 0.12, aspect: 2868 / 1320 },
  ipad: { pad: 0.035, radius: 0.04, aspect: 2752 / 2064 },
} as const;

export const DEVICE_SHADOW = "0 0 0 1.5px rgba(255,255,255,0.16), 0 40px 70px -20px rgba(0,0,0,0.9), 0 12px 24px -10px rgba(0,0,0,0.7)";

export function Phone({ src, kind, width, landscape = false, children }: { src: string; kind: keyof typeof KIND; width: number; landscape?: boolean; children?: ReactNode }) {
  const { pad: padRatio, radius, aspect } = KIND[kind];
  const short = landscape ? width / aspect : width;
  const pad = Math.max(4, short * padRatio);
  const inner = short * radius;
  return (
    <div className="relative bg-[#1d1d1f]" style={{ width, padding: pad, borderRadius: inner + pad, boxShadow: DEVICE_SHADOW }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt="" className="block w-full" style={{ borderRadius: inner }} />
      {children}
    </div>
  );
}
