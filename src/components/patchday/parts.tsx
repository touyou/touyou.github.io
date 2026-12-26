import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { DEADLINE_DAYS, type Severity } from "./cvss";

/** Patchday の画面の部品。色と形はアプリの一覧の行・カレンダーの札に合わせる */

function DeadlineMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className}>
      <path d="M10.3 3.2 1.6 18.4A2 2 0 0 0 3.3 21.4h17.4a2 2 0 0 0 1.7-3L13.7 3.2a2 2 0 0 0-3.4 0Z" fill="currentColor" />
      <path d="M12 8.5v5.2M12 17.2v.1" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export type VulnerabilityRow = { label: string; cve: string; date: string; overdue?: boolean; title: string; vendor: string };

/** 一覧の 1 行 */
export function VulnerabilityCard({ row, className }: { row: VulnerabilityRow; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-1.5 rounded-2xl bg-white p-4 text-left text-[#1d1d1f] shadow-[0_18px_40px_-18px_rgba(10,30,60,0.45)]", className)}>
      <div className="flex items-center justify-between gap-3 text-[12px]">
        <span className="flex min-w-0 items-center gap-2">
          <span className="shrink-0 rounded-full bg-[#FDDEDE] px-2 py-0.5 font-bold text-[#C4262E]">{row.label}</span>
          <span className="truncate font-mono text-neutral-500">{row.cve}</span>
        </span>
        <span className={cn("flex shrink-0 items-center gap-1 tabular-nums", row.overdue ? "font-semibold text-[#C4262E]" : "text-neutral-500")}>
          {row.overdue && <DeadlineMark className="h-3.5 w-3.5" />}
          {row.date}
        </span>
      </div>
      <p className="text-[16px] font-semibold leading-snug">{row.title}</p>
      <p className="text-[12px] text-neutral-500">{row.vendor}</p>
    </div>
  );
}

const SEVERITIES: Severity[] = ["critical", "high", "medium", "low"];
const BAR: Record<Severity, string> = { critical: "bg-[#DB3E47]", high: "bg-[#EE8A3C]", medium: "bg-[#E2B93B]", low: "bg-[#5FA9B8]" };

/** 深刻度ごとの日数を、長さが日数に比例する棒で並べる */
export function DeadlineBars({ labels, days }: { labels: Record<Severity, string>; days: (days: number) => string }) {
  return (
    <dl className="flex w-full flex-col gap-3">
      {SEVERITIES.map((severity) => (
        <div key={severity} className="grid grid-cols-[4.2em_minmax(0,1fr)] items-center gap-3 text-[15px]">
          <dt className="font-semibold">{labels[severity]}</dt>
          <dd className="flex items-center gap-3">
            <span aria-hidden className={cn("h-7 rounded-lg", BAR[severity])} style={{ width: `calc((100% - 5em) * ${DEADLINE_DAYS[severity] / DEADLINE_DAYS.low})` }} />
            <span className="whitespace-nowrap font-bold tabular-nums">{days(DEADLINE_DAYS[severity])}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** カレンダーに出る札。期限は赤い三角、リリースの予定は青緑の丸 */
export function CalendarChip({ kind, children }: { kind: "deadline" | "release"; children: ReactNode }) {
  return (
    <span className={cn("flex items-center gap-2 rounded-lg px-3 py-2 text-[15px] font-medium text-[#1d1d1f]", kind === "deadline" ? "bg-[#FCE4E4]" : "bg-[#D9F1F5]")}>
      {kind === "deadline" ? <DeadlineMark className="h-4 w-4 shrink-0 text-[#DB3E47]" /> : <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#1E9DB5]" />}
      {children}
    </span>
  );
}

/** 進み具合の状態。current の段までを塗り、対象外は流れの外に置く */
export function StatusFlow({ steps, current, outside }: { steps: string[]; current: number; outside: string }) {
  return (
    <div className="flex flex-col items-start gap-5">
      <ol className="flex flex-col">
        {steps.map((step, i) => (
          <li key={step} className="flex items-stretch gap-4">
            <span aria-hidden className="flex w-7 flex-col items-center">
              <span className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2", i <= current ? "border-[#127C91] bg-[#127C91]" : "border-[#B7CDD3] bg-white")}>
                {i <= current && (
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5">
                    <path d="m3.5 8.5 3 3 6-7" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              {i < steps.length - 1 && <span className={cn("min-h-6 w-0.5 flex-1", i < current ? "bg-[#127C91]" : "bg-[#B7CDD3]")} />}
            </span>
            <span className={cn("text-[17px] leading-7", i === current ? "font-bold text-[#0F6B7E]" : "font-medium", i < steps.length - 1 && "pb-6")}>{step}</span>
          </li>
        ))}
      </ol>
      <span className="rounded-full border border-dashed border-neutral-400 px-3.5 py-1 text-[15px] text-neutral-600">{outside}</span>
    </div>
  );
}

function FlowArrow() {
  return (
    <svg viewBox="0 0 40 24" aria-hidden className="h-6 w-10 shrink-0 rotate-90 text-[#127C91] md:rotate-0">
      <path d="M2 12h33m-9-9 9 9-9 9" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** 情報源 → 端末 → iCloud。どこを通るかを文ではなく並びで見せる */
export function DataFlow({ sources, sourcesLabel, device, deviceBody, cloud, cloudBody }: { sources: string[]; sourcesLabel: string; device: string; deviceBody: string; cloud: string; cloudBody: string }) {
  const box = "flex w-full flex-col items-center justify-center gap-2 rounded-[24px] border border-[#BFD5DB] bg-white px-6 py-7 text-center";
  return (
    <div className="flex flex-col items-center gap-4 md:flex-row md:items-stretch">
      <div className={box}>
        <p className="text-[13px] text-neutral-500">{sourcesLabel}</p>
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[17px] font-bold">
          {sources.map((source) => (
            <li key={source}>{source}</li>
          ))}
        </ul>
      </div>
      <span className="flex items-center"><FlowArrow /></span>
      <div className={cn(box, "border-[#127C91] bg-[#EAF5F7]")}>
        <p className="text-[19px] font-bold">{device}</p>
        <p className="text-[14px] leading-[1.7] text-neutral-600">{deviceBody}</p>
      </div>
      <span className="flex items-center"><FlowArrow /></span>
      <div className={box}>
        <p className="text-[19px] font-bold">{cloud}</p>
        <p className="text-[14px] leading-[1.7] text-neutral-600">{cloudBody}</p>
      </div>
    </div>
  );
}
