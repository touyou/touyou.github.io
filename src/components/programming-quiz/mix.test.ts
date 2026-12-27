import { describe, expect, it } from "vitest";

import { mix, QUESTIONS_PER_GAME } from "./mix";

const count = (picked: string[], id: string) => picked.filter((p) => p === id).length;
const POOL = { basic: 29, iphone: 28, algorithm: 25 };

describe("mix", () => {
  it("1 回分は 10 問", () => {
    expect(QUESTIONS_PER_GAME).toBe(10);
    expect(mix(["basic"], POOL)).toHaveLength(10);
  });

  it("選んだジャンルから 1 問ずつ順番に取るので、数の差は 1 問まで", () => {
    const picked = mix(["basic", "iphone", "algorithm"], POOL);
    expect([count(picked, "basic"), count(picked, "iphone"), count(picked, "algorithm")]).toEqual([4, 3, 3]);
    expect(count(mix(["iphone", "algorithm"], POOL), "iphone")).toBe(5);
  });

  it("選んだ順番によらず、端数はジャンルの並び順で先のものに付く", () => {
    expect(count(mix(["algorithm", "iphone", "basic"], POOL), "basic")).toBe(4);
  });

  it("問題が足りないジャンルの分は、残りのジャンルから出す", () => {
    const picked = mix(["basic", "iphone"], { basic: 2, iphone: 28, algorithm: 25 });
    expect(count(picked, "basic")).toBe(2);
    expect(picked).toHaveLength(10);
  });

  it("何も選ばなければ空", () => {
    expect(mix([], POOL)).toEqual([]);
  });

  it("順番は渡した乱数で入れ替わり、内訳は変わらない", () => {
    const reversed = mix(["basic", "algorithm"], POOL, () => 0);
    expect(reversed).not.toEqual(mix(["basic", "algorithm"], POOL, () => 0.999));
    expect(count(reversed, "basic")).toBe(5);
  });
});
