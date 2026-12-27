import { describe, expect, it } from "vitest";

import { summarize } from "./collection";
import { SAMPLE_CARDS } from "./sample-cards";

const none = SAMPLE_CARDS.map(() => 0);

describe("summarize", () => {
  it("枚数ではなく種類で数える", () => {
    const counts = [4, 0, 1, ...none.slice(3)];
    const result = summarize(SAMPLE_CARDS, counts);
    expect(result.owned).toBe(2);
    expect(result.copies).toBe(5);
    expect(result.percent).toBe(17);
  });

  it("足りないカードを番号の順に返す", () => {
    const counts = SAMPLE_CARDS.map((_, i) => (i === 1 || i === 7 ? 0 : 1));
    expect(summarize(SAMPLE_CARDS, counts).missing.map((card) => card.number)).toEqual(["SC01-002", "SC01-008"]);
  });

  it("レアリティは珍しい順に並べ、合計が全種と一致する", () => {
    const { rarities } = summarize(SAMPLE_CARDS, none);
    expect(rarities.map((r) => r.rarity)).toEqual(["SEC", "SR", "R", "C"]);
    expect(rarities.reduce((sum, r) => sum + r.total, 0)).toBe(SAMPLE_CARDS.length);
  });

  it("レアリティごとの所持は、枚数ではなく種類で数える", () => {
    const firstRare = SAMPLE_CARDS.findIndex((card) => card.rarity === "R");
    const { rarities } = summarize(SAMPLE_CARDS, none.map((_, i) => (i === firstRare ? 3 : 0)));
    expect(rarities.map((r) => r.owned)).toEqual([0, 0, 1, 0]);
  });

  it("1 種でも欠けていれば 100% にしない", () => {
    const many = Array.from({ length: 300 }, () => SAMPLE_CARDS[0]);
    expect(summarize(many, many.map((_, i) => (i === 0 ? 0 : 1))).percent).toBe(99);
    expect(summarize(many, many.map(() => 1)).percent).toBe(100);
  });
});
