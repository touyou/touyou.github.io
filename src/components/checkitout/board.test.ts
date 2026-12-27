import { describe, expect, it } from "vitest";

import { assignToPad, BOARD_SOUNDS } from "./board";

const padOf = (sounds: typeof BOARD_SOUNDS, id: string) => sounds.find((s) => s.id === id)?.pad;

describe("assignToPad", () => {
  it("空いているパッドに置く", () => {
    const next = assignToPad(BOARD_SOUNDS, "clap", 3);
    expect(padOf(next, "clap")).toBe(3);
    expect(padOf(next, "cup")).toBe(0);
  });

  it("置いた先にあった音は外れる", () => {
    const next = assignToPad(BOARD_SOUNDS, "clap", 0);
    expect(padOf(next, "clap")).toBe(0);
    expect(padOf(next, "cup")).toBeNull();
  });

  it("同じ音を別のパッドへ置くと、元のパッドは空く", () => {
    const next = assignToPad(BOARD_SOUNDS, "cup", 9);
    expect(next.filter((s) => s.pad === 0)).toHaveLength(0);
    expect(padOf(next, "cup")).toBe(9);
  });
});
