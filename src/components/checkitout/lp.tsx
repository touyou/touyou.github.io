import type { ReactNode } from "react";

import { Phrases, SkipLink } from "@/components/app-lp";
import { cn } from "@/lib/utils";

import { APP_BACKGROUND, PAD_COLORS, type PadColor } from "./pads";

/**
 * チェケラの紹介ページ・文書ページの部品。
 * アプリの見た目（ほぼ黒の地、光る 4 色のパッド、白い文字）に合わせるため、app-lp の白い部品は使わずにここで作る。
 * 地の質感は、アプリの background 画像の細かいざらつきを SVG のノイズで近づけたもの（画像は使わない）。
 */

export const RAISED = "#151515";

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.05 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")";

/** パッドの色で光らせる影。strength を上げると押したときのように強く光る */
export function glow(color: PadColor, strength: 1 | 2 = 1): string {
  const c = PAD_COLORS[color];
  return strength === 1 ? `0 0 10px ${c}55, inset 0 0 6px ${c}22` : `0 0 18px ${c}AA, 0 0 4px ${c}, inset 0 0 12px ${c}55`;
}

/** ページ全体。システムフォントにし、日本語を文節の切れ目で折り返す */
export function CkPage({ children }: { children: ReactNode }) {
  return (
    <div
      className="min-h-screen font-[-apple-system,BlinkMacSystemFont,'Hiragino_Sans','Hiragino_Kaku_Gothic_ProN','Noto_Sans_JP',sans-serif] text-white antialiased [word-break:auto-phrase]"
      style={{ backgroundColor: APP_BACKGROUND, backgroundImage: GRAIN }}
    >
      <SkipLink />
      {children}
    </div>
  );
}

/** 上部に貼り付く半透明のナビゲーション */
export function CkNav({ icon, name, home, children }: { icon: ReactNode; name: string; home: string; children: ReactNode }) {
  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex h-12 w-full max-w-5xl items-center justify-between px-6">
        <a href={home} className="flex items-center gap-2 text-[15px] font-semibold">
          {icon}
          {name}
        </a>
        <nav className="flex items-center gap-5 text-[13px] text-white/60 [&_a:hover]:text-white">{children}</nav>
      </div>
    </header>
  );
}

/** 節。glow を渡すと、そのパッドの色の光を片側に敷く */
export function CkBand({ glow: color, side = "right", children, className }: { glow?: PadColor; side?: "left" | "right"; children: ReactNode; className?: string }) {
  return (
    <section className="relative isolate overflow-hidden">
      {color && (
        <span
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.26]"
          // 上下の端でちょうど消える大きさにして、節の境目に光の切れ目を出さない
          style={{ background: `radial-gradient(ellipse min(75%, 900px) 50% at ${side === "right" ? "100%" : "0%"} 50%, ${PAD_COLORS[color]}, transparent)` }}
          aria-hidden
        />
      )}
      <div className={cn("mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-20 sm:py-28", className)}>{children}</div>
    </section>
  );
}

/** 節の見出し。title は折り返してよい位置で区切って渡す */
export function CkHeading({ title, children, className }: { title: string[]; children?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex max-w-2xl flex-col gap-5", className)}>
      <h2 className="text-[clamp(34px,5.4vw,60px)] font-black leading-[1.16] tracking-[-0.03em] [font-feature-settings:'palt']">
        <Phrases phrases={title} />
      </h2>
      {children && <p className="text-[clamp(17px,2vw,20px)] leading-[1.8] text-white/75">{children}</p>}
    </div>
  );
}

/** 光る枠のボタン型リンク。アプリの旧版のボタン（黒い地に色の文字）に合わせる */
export function CkPillLink({
  href,
  color = "blue",
  size = "lg",
  children,
}: {
  href: string;
  color?: PadColor;
  size?: "sm" | "lg";
  children: ReactNode;
}) {
  const c = PAD_COLORS[color];
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full border-2 font-bold hover:brightness-125 motion-safe:transition",
        size === "lg" ? "min-h-12 px-7 py-2.5 text-[17px]" : "px-3 py-0.5 text-[12px]",
      )}
      style={{ borderColor: c, color: c, background: RAISED, boxShadow: glow(color) }}
    >
      {children}
    </a>
  );
}

/** サポート・プライバシーポリシーの枠。装飾は見出しと本文の書体・色までに抑え、「見出し → 本文」が機械的に読める構造に保つ */
export function CkDocsShell({ nav, footer, children }: { nav: ReactNode; footer: ReactNode; children: ReactNode }) {
  return (
    <CkPage>
      {nav}
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-3xl px-6 py-16 text-[17px] leading-[1.9] text-white/75 [&_a]:text-[#4FC3F7] [&_a]:underline-offset-4 hover:[&_a]:underline [&_h1]:mb-3 [&_h1]:text-[clamp(26px,6vw,44px)] [&_h1]:font-bold [&_h1]:leading-tight [&_h1]:tracking-tight [&_h1]:text-white [&_h2]:mb-3 [&_h2]:mt-14 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-white [&_h3]:mb-2 [&_h3]:mt-8 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:text-white [&_li]:mb-1.5 [&_p]:mb-4 [&_strong]:text-white [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 outline-none">
        {children}
      </main>
      <footer className="border-t border-white/10 bg-black/40">
        <div className="mx-auto flex w-full max-w-3xl flex-wrap gap-x-5 gap-y-2 px-6 py-8 text-xs text-white/55 [&_a:hover]:text-white">{footer}</div>
      </footer>
    </CkPage>
  );
}
