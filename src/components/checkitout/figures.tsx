import { ArrowDown, FileAudio, FileDown, Grid2x2, type LucideIcon, Mic, Share, Trash2, Volume2 } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { DarkScreen, MiniModeControls, MiniPad, MiniPadGrid, SoundRow } from "./mini-ui";
import { DEMO_PADS, PAD_COLORS, type PadColor } from "./pads";

/** 1 つのパッドの音を、左から右へ流れる帯で描く。cut は途中で切れて次が頭から鳴る音 */
type Clip = { start: number; length: number; cut?: boolean };

function Lane({ color, clips }: { color: PadColor; clips: Clip[] }) {
  return (
    <div className="flex items-center gap-4">
      <MiniPad color={color} className="w-11 shrink-0" />
      <div className="relative h-11 flex-1 rounded-lg bg-white/[0.05]">
        {clips.map(({ start, length, cut }) => (
          <span
            key={start}
            className={cn("absolute inset-y-0", cut ? "rounded-md" : "rounded-l-md")}
            style={{
              left: `${start}%`,
              width: `calc(${length}% - ${cut ? 3 : 0}px)`,
              background: `linear-gradient(90deg, ${PAD_COLORS[color]}, ${PAD_COLORS[color]}${cut ? "99" : "00"})`,
            }}
          />
        ))}
      </div>
    </div>
  );
}

function Panel({ title, body, children }: { title: ReactNode; body: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-col justify-between gap-8 rounded-[28px] bg-[#151515] p-6 ring-1 ring-inset ring-white/10 sm:p-8">
      <div className="flex flex-col gap-2">
        <h3 className="text-[22px] font-black leading-snug tracking-tight">{title}</h3>
        <p className="text-[16px] leading-[1.8] text-white/70">{body}</p>
      </div>
      {children}
    </div>
  );
}

export function PlayingFigures() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Panel title="同じパッドは、頭から鳴り直す" body="鳴っている途中で押すと、すぐ最初に戻ります。連打で刻めます。">
        <div className="flex flex-col gap-3" role="img" aria-label="同じパッドを 4 回押した図。押すたびに前の音が切れて、頭から鳴り直す">
          <Lane
            color="red"
            clips={[
              { start: 0, length: 16, cut: true },
              { start: 16, length: 16, cut: true },
              { start: 32, length: 24, cut: true },
              { start: 56, length: 44 },
            ]}
          />
        </div>
      </Panel>
      <Panel title="ちがうパッドは、重なって鳴る" body="リズムの上に、だれかの声を乗せられます。">
        <div className="flex flex-col gap-3" role="img" aria-label="ちがう色のパッドを 3 つ押した図。音がそれぞれ最後まで重なって鳴る">
          <Lane color="yellow" clips={[{ start: 0, length: 70 }]} />
          <Lane color="green" clips={[{ start: 18, length: 60 }]} />
          <Lane color="blue" clips={[{ start: 36, length: 64 }]} />
        </div>
      </Panel>
      <div className="lg:col-span-2">
        <Panel title="鳴るタイミングも選べる" body="設定の「触れた瞬間に鳴らす」で切りかえます。">
          <TouchFigure />
        </Panel>
      </div>
      <div className="lg:col-span-2">
        <Panel title="iPad では、キーボードでも鳴らせる" body="16 個のキーが、画面のパッドと同じ並びです。">
          <KeyboardFigure />
        </Panel>
      </div>
    </div>
  );
}

const KEY_ROWS = [0, 4, 8, 12].map((first) => DEMO_PADS.slice(first, first + 4));

/** パッドに当たる 16 個のキー。実際のキーボードと同じく、段ごとに少しずつ右へずらす */
function KeyboardFigure() {
  return (
    <div className="mx-auto flex w-full max-w-[400px] flex-col gap-2" role="img" aria-label="キーボードの 1234、QWER、ASDF、ZXCV のキーに、パッドの 4 色を付けた図">
      {KEY_ROWS.map((row, r) => (
        <div key={row[0].key} className="grid w-[86%] grid-cols-4 gap-2" style={{ marginLeft: `${r * 4.5}%` }}>
          {row.map(({ key, color }) => (
            <span
              key={key}
              className="flex h-12 items-center justify-center rounded-lg border-2 bg-white/[0.06] text-[18px] font-bold sm:h-14"
              style={{ borderColor: PAD_COLORS[color] }}
            >
              {key.toUpperCase()}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/** 音声ファイルの取り込みと、音の共有。文言と並びはアプリの歯車のメニューと一覧のスワイプに合わせる */
export function SoundFileFigures() {
  return (
    <div className="grid gap-5 lg:grid-cols-2">
      <Panel title="音声ファイルを取り込む" body="歯車のボタンの「ファイルから取り込む」で選びます。まとめて選べます。">
        <div className="flex flex-col items-center gap-3" role="img" aria-label="音声ファイルを 2 つ選ぶと、音の一覧に加わる図">
          <div className="flex w-full flex-wrap justify-center gap-2.5">
            {["雨の音.mp3", "ギター.wav"].map((name) => (
              <span key={name} className="flex items-center gap-2 rounded-xl bg-white/10 px-3.5 py-2.5 text-[14px] font-semibold">
                <FileAudio className="h-[18px] w-[18px] text-white/70" />
                {name}
              </span>
            ))}
          </div>
          <ArrowDown className="h-5 w-5 text-white/60" />
          <div className="flex w-full flex-col gap-1.5">
            <SoundLine name="雨の音" />
            <SoundLine name="ギター" />
          </div>
        </div>
      </Panel>
      <Panel title="音を共有する" body="一覧の音を長押しするか、左にスワイプします。録った音も取り込んだ音も、WAV ファイルで渡せます。">
        <div className="flex flex-col gap-1.5" role="img" aria-label="一覧の音を左にスワイプして、共有のボタンを出した図">
          <SoundLine name="手拍子" />
          <div className="flex gap-1.5 overflow-hidden">
            <SoundLine name="コップ" className="-ml-10 flex-1 shrink pl-14" />
            <span className="flex h-12 w-14 shrink-0 items-center justify-center rounded-xl bg-[#0A84FF]">
              <Share className="h-5 w-5" />
            </span>
            <span className="flex h-12 w-14 shrink-0 items-center justify-center rounded-xl bg-[#FF453A] text-[13px] font-bold">削除</span>
          </div>
          <SoundLine name="おはよう" />
        </div>
      </Panel>
    </div>
  );
}

function SoundLine({ name, className }: { name: string; className?: string }) {
  return (
    <div className={cn("flex h-12 min-w-0 shrink-0 items-center justify-between gap-3 rounded-xl bg-white/10 px-4 text-[14px] font-bold", className)}>
      <span className="truncate">{name}</span>
      <span className="text-[12px] font-semibold text-white/70">NONE</span>
    </div>
  );
}

const TOUCH_ROWS = [
  { name: "オフ", note: "指を離すと鳴る。ずらせば取り消せる", start: 50 },
  { name: "オン", note: "指が触れたとたんに鳴る", start: 14 },
];

/** 指が触れてから離れるまでと、音の鳴り始めをくらべる */
function TouchFigure() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 sm:gap-10">
      {TOUCH_ROWS.map(({ name, note, start }) => (
        <div key={name} className="flex flex-col gap-4">
          <div className="flex flex-col gap-0.5">
            <h4 className="text-[17px] font-bold">{name}</h4>
            <p className="text-[15px] leading-[1.7] text-white/70">{note}</p>
          </div>
          <div className="relative h-[92px]" aria-hidden>
            <span className="absolute left-[14%] top-0 text-[12px] font-semibold text-white/70">触れる</span>
            <span className="absolute left-1/2 top-0 text-[12px] font-semibold text-white/70">離す</span>
            <span className="absolute left-[14%] top-6 h-5 w-[36%] rounded-md bg-white/25" />
            <span
              className="absolute bottom-0 h-9 rounded-l-md"
              style={{ left: `${start}%`, right: `${50 - start}%`, background: `linear-gradient(90deg, ${PAD_COLORS.blue}, ${PAD_COLORS.blue}00)` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

const SPOKEN: { color: PadColor; before: string; name?: string; after?: string; result: string }[] = [
  { color: "green", before: "チェケラで", name: "コップ", after: "を鳴らして", result: "その名前の音が鳴る" },
  { color: "red", before: "チェケラで録音して", result: "録音の画面がひらく" },
];

export function SpokenPhrases() {
  return (
    <ul className="flex flex-col gap-8">
      {SPOKEN.map(({ color, before, name, after, result }) => (
        <li key={before} className="flex items-center gap-4 sm:gap-6">
          <MiniPad color={color} pressed className="w-14 shrink-0 sm:w-20" />
          <div className="flex flex-col gap-2">
            <p className="text-[clamp(21px,3.4vw,34px)] font-black leading-[1.3] tracking-tight [font-feature-settings:'palt']">
              <span className="inline-block">「{before}</span>
              {name && (
                <span className="inline-block" style={{ color: "#8FD957" }}>
                  {name}
                </span>
              )}
              {after && <span className="inline-block">{after}</span>}」
            </p>
            <p className="text-[16px] text-white/70">{result}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** ショートカット App に出るアクション。名前はアプリの Intents/ の title と同じ */
const ACTIONS: { name: string; icon: LucideIcon }[] = [
  { name: "サウンドを鳴らす", icon: Volume2 },
  { name: "録音を始める", icon: Mic },
  { name: "サウンドを取り込む", icon: FileDown },
  { name: "サウンドをパッドに割り当てる", icon: Grid2x2 },
  { name: "サウンドを削除", icon: Trash2 },
];

export function ShortcutActions() {
  return (
    <div className="flex flex-col gap-4">
      <h3 className="text-[18px] font-bold">ショートカット App のアクション</h3>
      <ul className="flex flex-col gap-2.5">
        {ACTIONS.map(({ name, icon: Icon }) => (
          <li key={name} className="flex min-h-14 items-center gap-3.5 rounded-2xl bg-[#1F1F21] px-4 ring-1 ring-inset ring-white/10">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[9px] bg-[#FF9F0A] text-black" aria-hidden>
              <Icon className="h-[18px] w-[18px]" />
            </span>
            <span className="text-[16px] font-semibold">{name}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** 端末の枠。画面の角丸は「外側の角丸 − ベゼルの太さ」にする。fold を渡すと、折り目の側は枠も角丸も付けずに画面をつなげる */
function DeviceFrame({ radius, bezel, fold, children }: { radius: number; bezel: number; fold?: "left" | "right"; children: ReactNode }) {
  const corners = (r: number) => {
    const left = fold === "left" ? 0 : r;
    const right = fold === "right" ? 0 : r;
    return `${left}px ${right}px ${right}px ${left}px`;
  };
  return (
    <div
      className="w-full overflow-hidden bg-[#2A2A2C] shadow-[0_0_0_1px_rgba(255,255,255,0.14),0_30px_80px_-30px_rgba(0,0,0,0.9)]"
      style={{
        borderRadius: corners(radius),
        padding: `${bezel}px ${fold === "right" ? 0 : bezel}px ${bezel}px ${fold === "left" ? 0 : bezel}px`,
      }}
    >
      <div className="relative h-full overflow-hidden" style={{ borderRadius: corners(radius - bezel) }}>
        {children}
      </div>
    </div>
  );
}

function SidePane() {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-2 self-stretch">
      <p className="text-center text-[13px] font-bold">チェケラ</p>
      <div className="flex flex-1 flex-col gap-1 rounded-lg bg-white/[0.06] p-1 ring-1 ring-white/10">
        <SoundRow name="手拍子" pad={0} />
        <SoundRow name="コップ" pad={1} />
        <SoundRow name="おはよう" pad={null} />
      </div>
      <MiniModeControls mode="play" />
    </div>
  );
}

function Figure({ caption, note, className, children }: { caption: string; note: string; className?: string; children: ReactNode }) {
  return (
    <figure className={cn("flex w-full flex-col items-center gap-5", className)}>
      <div className="flex w-full justify-center" aria-hidden>
        {children}
      </div>
      <figcaption className="flex flex-col gap-0.5 text-center">
        <span className="text-[17px] font-bold">{caption}</span>
        <span className="text-[14px] leading-[1.7] text-white/65">{note}</span>
      </figcaption>
    </figure>
  );
}

export function DeviceShapes() {
  return (
    <div className="grid items-end gap-12 sm:grid-cols-2 sm:gap-8 lg:grid-cols-[180px_1fr_1fr]">
      <Figure caption="縦長" note="上から順に" className="max-lg:mx-auto max-lg:max-w-[200px] sm:max-lg:col-span-2">
        <DeviceFrame radius={30} bezel={7}>
          {/* 下端の操作は、ホームインジケータの分だけ離す（この大きさでは 24px） */}
          <DarkScreen className="flex aspect-[9/19.5] flex-col gap-2 rounded-none px-2.5 pb-6 pt-7 ring-0">
            <p className="text-center text-[12px] font-bold">チェケラ</p>
            <MiniPadGrid pressed={[5]} />
            <div className="flex flex-col gap-1 rounded-lg bg-white/[0.06] p-1 ring-1 ring-white/10">
              <SoundRow name="手拍子" pad={0} />
              <SoundRow name="コップ" pad={1} />
            </div>
            <div className="mt-auto">
              <MiniModeControls mode="play" />
            </div>
          </DarkScreen>
        </DeviceFrame>
      </Figure>
      <Figure caption="横長" note="パッドが左、一覧とボタンが右">
        <DeviceFrame radius={26} bezel={10}>
          <DarkScreen className="flex aspect-[4/3] items-center gap-3 rounded-none p-4 ring-0">
            <MiniPadGrid className="w-1/2 shrink-0" pressed={[10]} />
            <SidePane />
          </DarkScreen>
        </DeviceFrame>
      </Figure>
      <Figure caption="半分ひらいた iPhone Duo" note="折り目の片側に、16 個のパッド">
        <div className="flex w-full [perspective:900px]">
          <div className="w-1/2 origin-right [transform:rotateY(16deg)]">
            <DeviceFrame radius={22} bezel={8} fold="right">
              <DarkScreen className="flex aspect-[3/4] items-center rounded-none p-3 ring-0">
                <MiniPadGrid className="w-full" pressed={[0, 14]} />
              </DarkScreen>
            </DeviceFrame>
          </div>
          <div className="w-1/2 origin-left [transform:rotateY(-16deg)]">
            <DeviceFrame radius={22} bezel={8} fold="left">
              <DarkScreen className="flex aspect-[3/4] rounded-none p-3 ring-0">
                <SidePane />
              </DarkScreen>
            </DeviceFrame>
          </div>
        </div>
      </Figure>
    </div>
  );
}
