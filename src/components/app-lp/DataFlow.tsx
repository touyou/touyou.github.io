type Colors = { strong: string; soft: string; line: string };

function FlowArrow({ color }: { color: string }) {
  return (
    <span className="flex items-center">
      <svg viewBox="0 0 40 24" aria-hidden className="h-6 w-10 shrink-0 rotate-90 md:rotate-0">
        <path d="M2 12h33m-9-9 9 9-9 9" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

const BOX = "flex w-full flex-col items-center justify-center gap-2 rounded-[24px] border px-6 py-7 text-center";

/** 情報源 → 端末 → iCloud。どこを通るかを文ではなく並びで見せる */
export function DataFlow({
  sources,
  sourcesLabel,
  device,
  deviceBody,
  cloud,
  cloudBody,
  colors,
}: {
  sources: string[];
  sourcesLabel: string;
  device: string;
  deviceBody: string;
  cloud: string;
  cloudBody: string;
  colors: Colors;
}) {
  return (
    <div className="flex flex-col items-center gap-4 md:flex-row md:items-stretch">
      <div className={BOX} style={{ borderColor: colors.line, background: "#fff" }}>
        <p className="text-[13px] text-neutral-500">{sourcesLabel}</p>
        <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[17px] font-bold">
          {sources.map((source) => (
            <li key={source}>{source}</li>
          ))}
        </ul>
      </div>
      <FlowArrow color={colors.strong} />
      <div className={BOX} style={{ borderColor: colors.strong, background: colors.soft }}>
        <p className="text-[19px] font-bold">{device}</p>
        <p className="text-[14px] leading-[1.7] text-neutral-600">{deviceBody}</p>
      </div>
      <FlowArrow color={colors.strong} />
      <div className={BOX} style={{ borderColor: colors.line, background: "#fff" }}>
        <p className="text-[19px] font-bold">{cloud}</p>
        <p className="text-[14px] leading-[1.7] text-neutral-600">{cloudBody}</p>
      </div>
    </div>
  );
}
