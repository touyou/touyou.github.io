import type { CSSProperties } from "react";

import { cn } from "@/lib/utils";

import { PAD_COLORS, PAD_FILL, PAD_FILL_PRESSED, type PadColor } from "./pads";

/**
 * 紹介ページとストア画像（src/app/store/checkitout）で同じ絵にするための部品。
 * 位置や形は決まった式で出し、撮るたび・開くたびに同じ絵になる。
 */

/** パッド 1 個を大きく描く。枠の太さと光は大きさに比例させる */
export function NeonPad({
  color,
  size,
  pressed = false,
  label,
  className,
  style,
}: {
  color: PadColor;
  size: number;
  pressed?: boolean;
  label?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const c = PAD_COLORS[color];
  const border = Math.max(3, size * 0.055);
  const glow = pressed
    ? `0 0 ${size * 0.28}px ${c}CC, 0 0 ${size * 0.06}px ${c}, inset 0 0 ${size * 0.16}px ${c}77`
    : `0 0 ${size * 0.14}px ${c}66, inset 0 0 ${size * 0.06}px ${c}33`;
  return (
    <span
      className={cn("relative flex shrink-0 items-end", className)}
      style={{
        width: size,
        height: size,
        borderRadius: size * 0.16,
        border: `${border}px solid ${c}`,
        background: pressed ? PAD_FILL_PRESSED : PAD_FILL,
        boxShadow: glow,
        padding: size * 0.07,
        ...style,
      }}
    >
      {label && (
        <span className="font-bold leading-none text-white" style={{ fontSize: Math.max(10, size * 0.12) }}>
          {label}
        </span>
      )}
    </span>
  );
}

const ROWS: PadColor[] = ["red", "yellow", "green", "blue"];

/** ピントの外れたパッドの塊。画像の境目に置き、隣の画像へ流れて見せる */
export function BokehPads({ colors, size, blur, opacity = 0.55 }: { colors: PadColor[]; size: number; blur: number; opacity?: number }) {
  return (
    <div className="grid grid-cols-2" style={{ gap: size * 0.12, filter: `blur(${blur}px)`, opacity }} aria-hidden>
      {colors.map((color, i) => (
        <NeonPad key={i} color={color} size={size} pressed={i === 0} />
      ))}
    </div>
  );
}

/** 4×4 の全部のパッド。押しているものだけ明るくする */
export function PadGrid({ size, pressed = [], gap }: { size: number; pressed?: number[]; gap?: number }) {
  return (
    <div className="grid grid-cols-4" style={{ gap: gap ?? size * 0.14 }}>
      {Array.from({ length: 16 }, (_, i) => (
        <NeonPad key={i} color={ROWS[Math.floor(i / 4)]} size={size} pressed={pressed.includes(i)} />
      ))}
    </div>
  );
}

/**
 * 録音パネルの波形を大きくしたもの。アプリと同じく中心から上下に伸びる棒で、山が 2 つの声の形にする。
 * 高さは決まった式で出すので、撮るたびに同じ絵になる
 */
export function Waveform({ width, height, color, bars = 90 }: { width: number; height: number; color: string; bars?: number }) {
  const step = width / bars;
  const mid = height / 2;
  const amps = Array.from({ length: bars }, (_, i) => {
    const t = i / bars;
    const env = 0.85 * Math.exp(-(((t - 0.3) / 0.13) ** 2)) + Math.exp(-(((t - 0.72) / 0.11) ** 2)) + 0.05;
    const jitter = 0.45 + 0.55 * Math.abs(Math.sin(i * 12.9898) * Math.cos(i * 4.1414));
    return Math.min(1, env * jitter);
  });
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ filter: `drop-shadow(0 0 ${height * 0.05}px ${color})` }} aria-hidden>
      {amps.map((a, i) => (
        <line
          key={i}
          x1={i * step + step / 2}
          x2={i * step + step / 2}
          y1={mid - a * mid * 0.95}
          y2={mid + a * mid * 0.95}
          stroke={color}
          strokeWidth={step * 0.5}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}

/**
 * 紙吹雪。旧版のストア画像（ライブ会場に紙吹雪が舞う写真）の空気だけを借りる。写真は使わない。
 * 白い紙片を主にパッドの色を少し混ぜ、手前の何枚かはぼかして奥行きを出す。位置は決まった式で出す
 */
const CONFETTI_COLORS = ["#FFFFFF", "#FFFFFF", "#FFFFFF", PAD_COLORS.red, "#FFFFFF", PAD_COLORS.yellow, "#FFFFFF", PAD_COLORS.blue, "#FFFFFF", PAD_COLORS.green];

/** avoid（Confetti の中の座標）に入る紙片は描かない。見出しに紙片が重ならないようにする */
type Rect = { x: number; y: number; w: number; h: number };

export function Confetti({ x, y, w, h, count, unit = 1, seed = 1, avoid }: { x: number; y: number; w: number; h: number; count: number; unit?: number; seed?: number; avoid?: Rect | Rect[] }) {
  const rand = (i: number, k: number) => {
    const v = Math.sin((i + 1) * 12.9898 * seed + k * 78.233) * 43758.5453;
    return v - Math.floor(v);
  };
  const avoided = avoid ? [avoid].flat() : [];
  return (
    <div className="pointer-events-none absolute" style={{ left: x, top: y, width: w, height: h, zIndex: 2 }} aria-hidden>
      {Array.from({ length: count }, (_, i) => {
        const px = rand(i, 1) * w;
        const py = rand(i, 2) * h;
        if (avoided.some((r) => px > r.x && px < r.x + r.w && py > r.y && py < r.y + r.h)) return null;
        const near = rand(i, 5) > 0.82;
        const size = (near ? 1.8 : 1) * unit * (0.7 + rand(i, 3) * 0.6);
        return (
          <span
            key={i}
            className="absolute"
            style={{
              left: px,
              top: py,
              width: 5 * size,
              height: 11 * size,
              borderRadius: 1.5 * size,
              background: CONFETTI_COLORS[Math.floor(rand(i, 4) * CONFETTI_COLORS.length)],
              opacity: near ? 0.55 : 0.4 + rand(i, 6) * 0.45,
              transform: `rotate(${Math.round(rand(i, 7) * 180 - 90)}deg) skewX(${Math.round(rand(i, 8) * 30 - 15)}deg)`,
              filter: near ? `blur(${2.5 * unit}px)` : undefined,
            }}
          />
        );
      })}
    </div>
  );
}
