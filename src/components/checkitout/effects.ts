/**
 * 録音パネルのエフェクト。名前と値は iOS 版の VoiceEffect.swift に合わせる。
 * 音はアプリの録音ではなく、コップをたたいた音をブラウザで合成したもの。
 */
export type EffectId = "none" | "high" | "low" | "fast" | "slow" | "echo" | "hall";

export type Effect = {
  id: EffectId;
  name: string;
  note: string;
  /** 高さの変化（半音） */
  semitones: number;
  /** 速さ。長さはこの値で割った分になる */
  rate: number;
};

export const EFFECTS: Effect[] = [
  { id: "none", name: "そのまま", note: "録ったままの音", semitones: 0, rate: 1 },
  { id: "high", name: "高い声", note: "長さはそのまま、高く", semitones: 7, rate: 1 },
  { id: "low", name: "低い声", note: "長さはそのまま、低く", semitones: -6, rate: 1 },
  { id: "fast", name: "早回し", note: "高さはそのまま、1.5 倍の速さ", semitones: 0, rate: 1.5 },
  { id: "slow", name: "スロー", note: "高さはそのまま、0.7 倍の速さ", semitones: 0, rate: 0.7 },
  { id: "echo", name: "エコー", note: "少し遅れて、くり返す", semitones: 0, rate: 1 },
  { id: "hall", name: "ホール", note: "広い会場のように響く", semitones: 0, rate: 1 },
];

export const ECHO = { delay: 0.22, feedback: 0.45, wet: 0.35 };

/** 見本の「録った音」。コップを 4 回たたく */
export const TAKE_HITS = [
  { at: 0, gain: 1 },
  { at: 0.34, gain: 0.7 },
  { at: 0.51, gain: 0.75 },
  { at: 0.68, gain: 1 },
];
export const HIT_DECAY = 0.11;

/** 波形の枠に入る長さ（秒）。どのエフェクトでも同じ幅で描き、速さと余韻の違いを長さで見せる */
export const TAKE_WINDOW = 2;

export const pitchRatio = (effect: Effect) => 2 ** (effect.semitones / 12);

type Hit = { at: number; gain: number; decay: number };

function hitsFor(effect: Effect): Hit[] {
  const dry = TAKE_HITS.map((h) => ({ at: h.at / effect.rate, gain: h.gain, decay: HIT_DECAY / effect.rate }));
  if (effect.id === "echo") {
    const repeats = [1, 2, 3, 4].flatMap((n) =>
      dry.map((h) => ({ at: h.at + ECHO.delay * n, gain: h.gain * 0.6 * ECHO.feedback ** (n - 1), decay: h.decay })),
    );
    return [...dry, ...repeats];
  }
  if (effect.id === "hall") return [...dry, ...dry.map((h) => ({ at: h.at + 0.02, gain: h.gain * 0.4, decay: 0.45 }))];
  return dry;
}

/** 波形の絵。0〜1 の高さを左から順に返す。高い音ほど細かく、低い音ほどゆったり波打つ */
export function waveBars(effect: Effect, count: number): number[] {
  const hits = hitsFor(effect);
  return Array.from({ length: count }, (_, i) => {
    const t = (i / count) * TAKE_WINDOW;
    const envelope = Math.min(
      1,
      hits.reduce((sum, h) => (t < h.at ? sum : sum + h.gain * Math.exp(-(t - h.at) / h.decay)), 0),
    );
    const ripple = 0.6 + 0.4 * Math.abs(Math.cos(2 * Math.PI * 7 * pitchRatio(effect) * t));
    return Math.round(Math.max(0.03, envelope * ripple) * 1000) / 1000;
  });
}
