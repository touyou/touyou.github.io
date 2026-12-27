import type { ReactNode } from "react";

import { Phrases, SkipLink } from "@/components/app-lp";
import { cn } from "@/lib/utils";

import { QuizIcon } from "./QuizIcon";

/**
 * Programming Quiz の紹介ページの部品。
 * ページの色はアイコンのワードマーク（ティール・グリーン・マゼンタ）から取り、ストア画像とそろえる。
 * アプリの画面を描き直した図の中だけ、アプリの色（systemGroupedBackground・インディゴ・紫）を使う。
 */

/** ページ全体。書体と折り返しは app-lp の AppPage と同じにする */
export function QuizPage({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-white font-[-apple-system,BlinkMacSystemFont,'Hiragino_Sans','Hiragino_Kaku_Gothic_ProN','Noto_Sans_JP',sans-serif] text-[#1C1C1E] antialiased [word-break:auto-phrase]">
      <SkipLink />
      {children}
    </div>
  );
}

/** 上部に貼り付くナビゲーション。紹介ページと文書のページで共通に使う */
export function QuizNav({ children }: { children: ReactNode }) {
  return (
    <header className="sticky top-0 z-20 border-b border-black/5 bg-[#F5F5F9]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-12 w-full max-w-5xl items-center justify-between gap-4 px-6">
        <a href="/programming-quiz" className="flex min-w-0 items-center gap-2 text-[15px] font-bold">
          <QuizIcon className="h-6 w-6 shrink-0 shadow-none" />
          {/* 幅 320px 前後では文書ページのリンクと並びきらないので、名前は読み上げだけにする */}
          <span className="truncate max-[359px]:sr-only">Programming Quiz</span>
        </a>
        <nav className="flex shrink-0 items-center gap-4 text-[13px] text-neutral-600">{children}</nav>
      </div>
    </header>
  );
}

export function StoreButton({ href, children, size = "lg" }: { href: string; children: ReactNode; size?: "sm" | "lg" }) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-[#1C1C1E] font-semibold text-white transition-colors hover:bg-[#3A3A3C]",
        size === "lg" ? "min-h-12 px-8 text-[17px]" : "px-3.5 py-1 text-[12px]",
      )}
    >
      {children}
    </a>
  );
}

export function Section({ children, className, inner }: { children: ReactNode; className?: string; inner?: string }) {
  return (
    <section className={className}>
      <div className={cn("mx-auto flex w-full max-w-5xl flex-col gap-12 px-6 py-20 sm:py-28", inner)}>{children}</div>
    </section>
  );
}

/** 見出し。title は文節ごとに渡す */
export function Title({ phrases, children, dark = false }: { phrases: string[]; children?: ReactNode; dark?: boolean }) {
  return (
    <div className="flex max-w-3xl flex-col gap-4">
      <h2 className="text-[clamp(30px,5vw,48px)] font-bold leading-[1.2] tracking-[-0.015em] [font-feature-settings:'palt']">
        <Phrases phrases={phrases} />
      </h2>
      {children && <p className={cn("text-[clamp(16px,2vw,19px)] leading-[1.8]", dark ? "text-white/80" : "text-neutral-600")}>{children}</p>}
    </div>
  );
}
