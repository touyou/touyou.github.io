import { describe, expect, it } from "vitest";

import { baseScore, DEADLINE_DAYS, severityOf } from "./cvss";

describe("baseScore", () => {
  it.each([
    [{ vector: "network", privileges: "none", interaction: "none" }, 9.8],
    [{ vector: "network", privileges: "none", interaction: "required" }, 8.8],
    [{ vector: "network", privileges: "high", interaction: "none" }, 7.2],
    [{ vector: "local", privileges: "none", interaction: "none" }, 8.4],
    [{ vector: "local", privileges: "none", interaction: "required" }, 7.8],
    [{ vector: "local", privileges: "high", interaction: "required" }, 6.5],
  ] as const)("%o は %s", (input, score) => {
    expect(baseScore(input)).toBe(score);
  });
});

describe("severityOf", () => {
  it.each([
    [10, "critical"],
    [9, "critical"],
    [8.9, "high"],
    [7, "high"],
    [6.9, "medium"],
    [4, "medium"],
    [3.9, "low"],
  ] as const)("%s は %s", (score, severity) => {
    expect(severityOf(score)).toBe(severity);
  });

  it("深刻度が高いほど期限が短い", () => {
    const { critical, high, medium, low } = DEADLINE_DAYS;
    expect([critical, high, medium, low]).toEqual([...[critical, high, medium, low]].sort((a, b) => a - b));
  });
});
