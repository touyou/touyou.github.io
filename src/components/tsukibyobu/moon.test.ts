import { describe, expect, it } from "vitest";

import { elongation, lunarDay, moonOf } from "./moon";

describe("moon", () => {
  it("朔と望の時刻で、離角が 0 度と 180 度になる", () => {
    const newMoon = elongation(new Date("2026-12-09T00:52:00Z"));
    expect(Math.min(newMoon, 360 - newMoon)).toBeLessThan(2);
    expect(Math.abs(elongation(new Date("2026-12-24T01:28:00Z")) - 180)).toBeLessThan(2);
  });

  it("朔の日を 1 日目と数える", () => {
    const noon = (day: number) => new Date(2026, 11, day, 12);
    const first = [8, 9].find((d) => lunarDay(noon(d)) === 1);
    expect(first).toBeDefined();
    expect(lunarDay(noon(first! + 2))).toBe(3);
    expect(moonOf(noon(first! + 2)).name).toBe("三日月");
    expect(moonOf(noon(first! + 14)).name).toBe("望月");
  });

  it("絵は 30 枚の中から選ぶ", () => {
    for (let d = 0; d < 60; d++) {
      const { image } = moonOf(new Date(2026, 11, 1 + d, 21));
      expect(image).toBeGreaterThanOrEqual(0);
      expect(image).toBeLessThan(30);
    }
  });
});
