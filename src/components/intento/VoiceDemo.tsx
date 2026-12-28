import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Siri に話しかけた言葉の吹き出し。縁は Siri の色 */
export function SiriBubble({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn("relative rounded-[30px] p-[2px]", className)}
      style={{ background: "conic-gradient(from 180deg, #5AC8FA, #AF52DE, #FF2D55, #FF9500, #5AC8FA)" }}
    >
      <div className="line-clamp-2 rounded-[28px] bg-white px-5 py-3 text-[15px] font-medium leading-snug text-neutral-900 shadow-lg">{children}</div>
    </div>
  );
}
