"use client";

import { useState } from "react";

import { cn } from "@/lib/utils";

import { baseScore, type CvssInput, DEADLINE_DAYS, type Severity, severityOf } from "./cvss";

type Option<K extends keyof CvssInput> = { value: CvssInput[K]; label: string };

export type CvssDemoCopy = {
  label: string;
  metrics: {
    vector: { name: string; options: Option<"vector">[] };
    privileges: { name: string; options: Option<"privileges">[] };
    interaction: { name: string; options: Option<"interaction">[] };
  };
  score: string;
  severity: Record<Severity, string>;
  deadline: string;
  /** {n} に日数が入る */
  days: string;
  note: string;
};

const TONE: Record<Severity, string> = {
  critical: "bg-[#FF6B63] text-[#2A0705]",
  high: "bg-[#FFB05C] text-[#2E1700]",
  medium: "bg-[#FFE08A] text-[#2B2100]",
  low: "bg-[#A9DFE8] text-[#04262D]",
};

const SCALE: { severity: Severity; width: string }[] = [
  { severity: "low", width: "40%" },
  { severity: "medium", width: "30%" },
  { severity: "high", width: "20%" },
  { severity: "critical", width: "10%" },
];

function Choice<T extends string>({ name, options, value, onChange }: { name: string; options: { value: T; label: string }[]; value: T; onChange: (value: T) => void }) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="float-left text-[14px] text-white/70">{name}</legend>
      <div className="grid grid-cols-2 gap-1 rounded-full bg-black/25 p-1">
        {options.map((option) => (
          <label
            key={option.value}
            className={cn(
              "flex min-h-10 cursor-pointer items-center justify-center rounded-full px-3 text-center text-[15px] font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-white",
              option.value === value ? "bg-white text-[#183160]" : "text-white/80 hover:bg-white/10",
            )}
          >
            <input type="radio" name={name} value={option.value} checked={option.value === value} onChange={() => onChange(option.value)} className="sr-only" />
            {option.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** アプリの「学ぶ」にある、CVSS の項目を動かすステップの見本。深刻度と期限の日数がつながっていることまで見せる */
export function CvssDemo({ copy }: { copy: CvssDemoCopy }) {
  const [input, setInput] = useState<CvssInput>({ vector: "network", privileges: "none", interaction: "none" });
  const score = baseScore(input);
  const severity = severityOf(score);

  return (
    <div role="group" aria-label={copy.label} className="flex flex-col gap-6">
      <div className="grid gap-8 rounded-[28px] bg-white/10 p-6 ring-1 ring-inset ring-white/15 sm:p-8 md:grid-cols-2 md:gap-12">
        <div className="flex flex-col justify-center gap-5">
          <Choice name={copy.metrics.vector.name} options={copy.metrics.vector.options} value={input.vector} onChange={(vector) => setInput({ ...input, vector })} />
          <Choice name={copy.metrics.privileges.name} options={copy.metrics.privileges.options} value={input.privileges} onChange={(privileges) => setInput({ ...input, privileges })} />
          <Choice name={copy.metrics.interaction.name} options={copy.metrics.interaction.options} value={input.interaction} onChange={(interaction) => setInput({ ...input, interaction })} />
        </div>
        <output className="flex flex-col justify-center gap-6">
          <span className="flex items-end justify-between gap-4">
            <span className="flex flex-col gap-1">
              <span className="text-[14px] text-white/70">{copy.score}</span>
              <span className="text-[clamp(72px,12vw,112px)] font-bold leading-none tracking-[-0.04em] tabular-nums">{score.toFixed(1)}</span>
            </span>
            <span className={cn("rounded-full px-4 py-1.5 text-[17px] font-bold", TONE[severity])}>{copy.severity[severity]}</span>
          </span>
          <span aria-hidden className="relative flex h-3 gap-0.5">
            {SCALE.map((step) => (
              <span key={step.severity} style={{ width: step.width }} className={cn("h-full first:rounded-l-full last:rounded-r-full", TONE[step.severity], step.severity !== severity && "opacity-30")} />
            ))}
            <span className="absolute -top-1 h-5 w-1 -translate-x-1/2 rounded-full bg-white shadow-[0_0_0_2px_#17496B] transition-[left] motion-reduce:transition-none" style={{ left: `${score * 10}%` }} />
          </span>
          <span className="flex items-baseline justify-between gap-4 border-t border-white/15 pt-5">
            <span className="text-[14px] text-white/70">{copy.deadline}</span>
            <span className="text-2xl font-bold tabular-nums">{copy.days.replace("{n}", String(DEADLINE_DAYS[severity]))}</span>
          </span>
        </output>
      </div>
      <p className="text-center text-[13px] leading-[1.8] text-white/65">{copy.note}</p>
    </div>
  );
}
