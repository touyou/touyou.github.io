import { cn } from "@/lib/utils";

/** アイコンのワードマークの色（AppIcon.icon の前景から測った値） */
export const BRAND = { teal: "#00A0BE", green: "#41B645", magenta: "#B21889", bg: "#F5F5F9", ink: "#1C1C1E" } as const;

export const MONO = "font-[ui-monospace,'SF_Mono',Menlo,'Hiragino_Sans',monospace]";

/** 見出しの終わりに置くカーソル。ワードマークの右端の縦線と i のマゼンタから */
export function Caret({ color = BRAND.magenta }: { color?: string }) {
  return <span className="ml-[0.08em] inline-block h-[0.92em] w-[0.09em] translate-y-[0.12em] rounded-[1px]" style={{ background: color }} aria-hidden />;
}

/** ワードマークの 3 色のぼかしと、等幅の記号の線画。置く側の section に relative を付ける。中央に文字が来る所では brace を付けない */
export function BrandBackdrop({ brace = false }: { brace?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {(
        [
          ["-left-[12%] top-[38%]", BRAND.teal, 0.3],
          ["left-[30%] top-[62%]", BRAND.green, 0.24],
          ["-right-[8%] -top-[12%]", BRAND.magenta, 0.2],
        ] as const
      ).map(([position, color, opacity]) => (
        <span
          key={position}
          className={cn("absolute aspect-square w-[max(420px,52%)]", position)}
          style={{ background: `radial-gradient(closest-side, ${color}, ${color}99 35%, transparent)`, opacity }}
        />
      ))}
      {(
        [
          ["-left-[2%] top-[4%] rotate-[8deg] text-[clamp(200px,30vw,400px)]", "?", BRAND.teal],
          ["right-[2%] bottom-[2%] -rotate-[8deg] text-[clamp(140px,20vw,280px)]", "//", BRAND.green],
          ["left-[46%] top-[6%] hidden rotate-[8deg] lg:block text-[clamp(160px,22vw,300px)]", "{", BRAND.magenta],
        ] as const
      )
        .filter(([, text]) => brace || text !== "{")
        .map(([style, text, color]) => (
        <span
          key={text}
          className={cn(MONO, "absolute whitespace-nowrap font-bold leading-none text-transparent opacity-25", style)}
          style={{ WebkitTextStroke: `3px ${color}` }}
        >
          {text}
        </span>
      ))}
    </div>
  );
}
