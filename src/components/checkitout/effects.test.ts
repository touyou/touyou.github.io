import { describe, expect, it } from "vitest";

import { type EffectId, EFFECTS, pitchRatio, waveBars } from "./effects";

const effect = (id: EffectId) => EFFECTS.find((e) => e.id === id)!;
const COUNT = 100;
/** 音が鳴り終わる位置（最後に 0.1 を超える棒） */
const end = (id: EffectId) => waveBars(effect(id), COUNT).reduce((last, v, i) => (v > 0.1 ? i : last), 0);

describe("EFFECTS", () => {
  it("アプリと同じ 7 つを同じ順に並べる", () => {
    expect(EFFECTS.map((e) => e.name)).toEqual(["そのまま", "高い声", "低い声", "早回し", "スロー", "エコー", "ホール"]);
  });

  it("高い声は高く、低い声は低くなる", () => {
    expect(pitchRatio(effect("high"))).toBeGreaterThan(1);
    expect(pitchRatio(effect("low"))).toBeLessThan(1);
    expect(pitchRatio(effect("fast"))).toBe(1);
  });
});

describe("waveBars", () => {
  it("指定した数の、0〜1 の高さを返す", () => {
    for (const e of EFFECTS) {
      const bars = waveBars(e, COUNT);
      expect(bars).toHaveLength(COUNT);
      expect(Math.min(...bars)).toBeGreaterThan(0);
      expect(Math.max(...bars)).toBeLessThanOrEqual(1);
    }
  });

  it("早回しは短く、スローは長くなる", () => {
    expect(end("fast")).toBeLessThan(end("none"));
    expect(end("slow")).toBeGreaterThan(end("none"));
  });

  it("エコーとホールは余韻が残る", () => {
    expect(end("echo")).toBeGreaterThan(end("none"));
    expect(end("hall")).toBeGreaterThan(end("none"));
  });
});
