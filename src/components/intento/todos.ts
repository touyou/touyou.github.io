import type { TodoId } from "./copy";

export type TodoState = { id: TodoId; done: boolean };

/** 期限の近い順。期限の無いものは後ろに置く */
export const URGENCY: TodoId[] = ["rehearsal", "build", "dentist", "mail", "umbrella"];

export const INITIAL_TODOS: TodoState[] = [
  { id: "rehearsal", done: false },
  { id: "build", done: false },
  { id: "dentist", done: false },
  { id: "mail", done: false },
];

export type TodoAction = { type: "toggle"; id: TodoId } | { type: "complete"; id: TodoId } | { type: "add" } | { type: "reset" };

export const remaining = (todos: TodoState[]) => todos.filter((t) => !t.done);

export function mostUrgent(todos: TodoState[]): TodoId | null {
  return URGENCY.find((id) => todos.some((t) => t.id === id && !t.done)) ?? null;
}

export function reduceTodos(todos: TodoState[], action: TodoAction): TodoState[] {
  switch (action.type) {
    case "toggle":
      return todos.map((t) => (t.id === action.id ? { ...t, done: !t.done } : t));
    case "complete":
      return todos.map((t) => (t.id === action.id ? { ...t, done: true } : t));
    case "add":
      return [{ id: "umbrella", done: false }, ...todos.filter((t) => t.id !== "umbrella")];
    case "reset":
      return INITIAL_TODOS;
  }
}
