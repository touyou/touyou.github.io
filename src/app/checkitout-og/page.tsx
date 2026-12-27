import { CheckitoutIcon } from "@/components/checkitout/CheckitoutIcon";
import { CkPage } from "@/components/checkitout/lp";
import { Confetti, NeonPad } from "@/components/checkitout/neon";
import type { PadColor } from "@/components/checkitout/pads";

const ROWS: PadColor[] = ["red", "yellow", "green", "blue"];
export default function Og() {
  return (
    <CkPage>
      <div className="relative isolate h-[630px] w-[1200px] overflow-hidden">
        <span className="absolute inset-0 -z-20" style={{ background: "radial-gradient(45% 75% at 82% 50%, #E63C3566, transparent)" }} />
        <div className="absolute inset-0 -z-10"><Confetti x={0} y={0} w={1200} h={630} count={70} unit={1.5} seed={4} avoid={{ x: 40, y: 120, w: 640, h: 400 }} /></div>
        <div className="absolute left-[72px] top-[128px] flex flex-col gap-9">
          <div className="flex items-center gap-5"><CheckitoutIcon className="h-[72px] w-[72px] ring-1 ring-white/15" /><p className="text-[34px] font-bold">チェケラ</p></div>
          <p className="text-[84px] font-black leading-[1.12] tracking-[-0.04em] [font-feature-settings:'palt']"><span className="block">すべての音が、</span><span className="block">楽器になる。</span></p>
          <p className="text-[27px] font-bold text-white/75">録って、16 個のパッドで鳴らす</p>
        </div>
        <div className="absolute left-[690px] top-[72px] grid rotate-[6deg] grid-cols-4 gap-4">
          {ROWS.flatMap((color, r) => Array.from({ length: 4 }, (_, c) => <NeonPad key={`${r}${c}`} color={color} size={112} pressed={[1, 6, 11, 12].includes(r * 4 + c)} />))}
        </div>
      </div>
    </CkPage>
  );
}
