import { describe, expect, it } from "vitest";

import { INITIAL_TODOS, mostUrgent, reduceTodos, remaining } from "./todos";

describe("reduceTodos", () => {
  it("足すと先頭に 1 件増え、もう一度足しても重ならない", () => {
    const once = reduceTodos(INITIAL_TODOS, { type: "add" });
    expect(once[0]).toEqual({ id: "umbrella", done: false });
    expect(reduceTodos(once, { type: "add" })).toHaveLength(INITIAL_TODOS.length + 1);
  });

  it("完了したものは残りの数から外れ、切り替えると戻る", () => {
    const done = reduceTodos(INITIAL_TODOS, { type: "complete", id: "dentist" });
    expect(remaining(done)).toHaveLength(3);
    expect(remaining(reduceTodos(done, { type: "toggle", id: "dentist" }))).toHaveLength(4);
  });
});

describe("mostUrgent", () => {
  it("期限の近い順に、終わっていないものを選ぶ", () => {
    expect(mostUrgent(INITIAL_TODOS)).toBe("rehearsal");
    expect(mostUrgent(reduceTodos(INITIAL_TODOS, { type: "complete", id: "rehearsal" }))).toBe("build");
  });

  it("全部終わっていれば何も選ばない", () => {
    expect(mostUrgent(INITIAL_TODOS.map((t) => ({ ...t, done: true })))).toBeNull();
  });
});
