"use client";

import { type ReactNode, useState } from "react";

import { cn } from "@/lib/utils";

import { Caret, MONO } from "./brand";
import { AiProgress } from "./Screens";

const THEMES = ["SwiftUI", "再帰", "正規表現"];

/** ワードマークの 3 色を、暗い地で読める明るさにしたもの */
const CODE = { teal: "#5AD1E6", green: "#7FD983", magenta: "#F07FD2" };

/** テーマを選ぶと、エディタの中の文字と、アプリの出題中の表示が変わる。例はアプリの入力欄の例と同じ */
export function ThemeEditor() {
  const [theme, setTheme] = useState("再帰");
  const lines: ReactNode[] = [
    <span key="1" style={{ color: CODE.green }}>{"// 知りたいことを入れると"}</span>,
    <span key="2">
      <span style={{ color: CODE.magenta }}>let</span> theme = <span style={{ color: CODE.teal }}>&quot;{theme}&quot;</span>
      <Caret color={CODE.magenta} />
    </span>,
    <span key="3" style={{ color: CODE.green }}>{"// AI が 3 択を 5 問つくる"}</span>,
  ];
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-2.5" role="group" aria-label="テーマの例">
        {THEMES.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={t === theme}
            onClick={() => setTheme(t)}
            className={cn(
              MONO,
              "min-h-11 rounded-full px-5 text-[15px] font-semibold ring-1 ring-inset transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white",
              t === theme ? "bg-white text-[#1C1C1E] ring-white" : "text-white ring-white/35 hover:bg-white/10",
            )}
          >
            {t}
          </button>
        ))}
      </div>
      <div className={cn(MONO, "flex flex-col gap-3 rounded-[24px] bg-[#2A2A31] px-5 py-7 text-[clamp(14px,3.9vw,19px)] font-medium ring-1 ring-inset ring-white/10 sm:px-7")}>
        {lines.map((line, i) => (
          <div key={i} className="flex gap-4 whitespace-nowrap">
            <span className="w-3 text-right text-white/35" aria-hidden>
              {i + 1}
            </span>
            {line}
          </div>
        ))}
      </div>
      <AiProgress theme={theme} />
    </div>
  );
}
