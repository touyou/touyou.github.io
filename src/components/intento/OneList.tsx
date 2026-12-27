"use client";

import { createContext, type ReactNode, useContext, useEffect, useReducer, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import type { IntentoCopy, TodoId } from "./copy";
import { CalendarGlyph, CheckCircle, Star } from "./todo-ui";
import { INITIAL_TODOS, mostUrgent, reduceTodos, remaining, type TodoAction, type TodoState } from "./todos";

/** ページの中の見本は、全部この 1 つのリストを見る。どこで触っても、ほかの場所も一緒に変わる */
const ListContext = createContext<{ c: IntentoCopy; todos: TodoState[]; act: (action: TodoAction) => void } | null>(null);

function useList() {
  const value = useContext(ListContext);
  if (!value) throw new Error("OneList の外では使えない");
  return value;
}

export function OneList({ c, children }: { c: IntentoCopy; children: ReactNode }) {
  const [todos, act] = useReducer(reduceTodos, INITIAL_TODOS);
  return <ListContext.Provider value={{ c, todos, act }}>{children}</ListContext.Provider>;
}

const fill = (text: string, values: Record<string, string | number>) => text.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));

const SIRI = "conic-gradient(from 180deg, #5AC8FA, #AF52DE, #FF2D55, #FF9500, #5AC8FA)";

/** Siri に話しかけるボタンと、それで変わる iPhone の一覧。children は紹介文とストアのボタン */
export function SayIt({ children }: { children: ReactNode }) {
  const { c, todos, act } = useList();
  const [spoken, setSpoken] = useState<string | null>(null);
  const [reply, setReply] = useState<string | null>(null);
  const [touched, setTouched] = useState<TodoId | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  // 返事を待つあいだにほかの面でチェックされても、いまの一覧で答える
  const latest = useRef(todos);
  useEffect(() => {
    latest.current = todos;
  }, [todos]);

  const say = (item: IntentoCopy["says"][number]) => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const at = (ms: number, run: () => void) => timers.current.push(setTimeout(run, ms));
    const apply = () => {
      const urgent = mostUrgent(latest.current);
      const target: TodoId | null = item.id === "add" ? "umbrella" : item.id === "complete" ? "dentist" : item.id === "urgent" ? urgent : null;
      if (item.id === "add") act({ type: "add" });
      else if (target) act({ type: "complete", id: target });
      setTouched(target);
      const title = target ? c.todos[target].title : "";
      setReply(item.id === "urgent" && !target ? fill(c.says[3].reply, { n: 0 }) : fill(item.reply, { n: remaining(latest.current).length, title }));
    };
    setTouched(null);
    setReply(null);
    setSpoken(item.say);
    if ("ask" in item && item.ask && item.answer) {
      const { ask, answer } = item;
      at(900, () => setReply(ask));
      at(2100, () => {
        setSpoken(answer);
        setReply(null);
      });
      at(3000, apply);
    } else {
      at(900, apply);
    }
  };

  return (
    <div className="grid w-full grid-cols-[minmax(0,1fr)] gap-x-10 gap-y-12 md:grid-cols-[minmax(0,1fr)_300px] md:grid-rows-[auto_1fr] lg:gap-x-20">
      <div>{children}</div>
      <div className="flex flex-col gap-4 max-md:order-3">
        <p className="text-[15px] font-semibold text-neutral-600">{c.hero.try}</p>
        <ul className="flex flex-col items-start gap-3">
          {c.says.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => say(item)}
                className={cn(
                  "min-h-11 rounded-[24px] px-5 py-2.5 text-left text-[16px] font-medium leading-[1.5] transition-colors",
                  spoken === item.say ? "bg-[#1d1d1f] text-white" : "bg-white text-[#1d1d1f] shadow-sm ring-1 ring-black/10 hover:bg-neutral-100",
                )}
              >
                {item.say}
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => {
            timers.current.forEach(clearTimeout);
            setSpoken(null);
            setReply(null);
            setTouched(null);
            act({ type: "reset" });
          }}
          className="min-h-11 self-start text-[15px] text-[#0066CC] hover:underline"
        >
          {c.hero.reset}
        </button>
      </div>

      <div className="relative mx-auto w-full max-w-[280px] md:col-start-2 md:row-span-2 md:row-start-1 md:max-w-[300px]">
        <PhoneList todos={todos} touched={touched} />
        <div
          role="status"
          className={cn("absolute inset-x-3 bottom-6 rounded-[26px] p-[2px] transition-opacity duration-300", spoken ? "opacity-100" : "opacity-0")}
          style={{ background: SIRI }}
        >
          <div className="flex min-h-[76px] flex-col justify-center gap-1 rounded-[24px] bg-white px-4 py-3 leading-snug">
            <span className="text-[12px] text-neutral-500">{spoken}</span>
            <span className="text-[14px] font-semibold text-[#1d1d1f]">{reply ?? "…"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function PhoneList({ todos, touched }: { todos: TodoState[]; touched: TodoId | null }) {
  const { c, act } = useList();
  return (
    <div className="aspect-[9/19.5] w-full overflow-hidden rounded-[48px] border-[10px] border-[#1d1d1f] bg-[#1d1d1f] shadow-[0_30px_80px_-24px_rgba(20,40,90,0.45)]">
      <div className="flex h-full flex-col overflow-hidden rounded-[38px] bg-[#F2F2F7] text-left">
        <div aria-hidden className="flex items-center justify-between px-6 pt-3 text-[12px] font-semibold">
          <span>9:41</span>
          <span className="h-[22px] w-[74px] rounded-full bg-[#1d1d1f]" />
          <span className="h-[10px] w-[20px] rounded-[3px] bg-[#1d1d1f]" />
        </div>
        <p className="px-5 pt-9 text-[27px] font-bold tracking-tight">{c.hero.listTitle}</p>
        <ul className="mx-3 mt-3 overflow-hidden rounded-[18px] bg-white">
          {todos.map(({ id, done }) => {
            const todo = c.todos[id];
            return (
              <li key={id} className={cn("transition-colors duration-500 motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-2", touched === id && "bg-[#0A84FF]/10")}>
                <button type="button" aria-pressed={done} onClick={() => act({ type: "toggle", id })} className="flex min-h-[52px] w-full items-center gap-3 px-3.5 py-2 text-left">
                  <CheckCircle done={done} className="h-[22px] w-[22px]" />
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className={cn("truncate text-[13px]", done ? "text-neutral-400 line-through" : "text-neutral-900")}>{todo.title}</span>
                    {todo.date && (
                      <span className="flex items-center gap-1 text-[11px] text-neutral-500">
                        <CalendarGlyph className="h-2.5 w-2.5" />
                        {todo.date}
                      </span>
                    )}
                  </span>
                  <Star filled={id === "rehearsal"} className="h-4 w-4" />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function Spot({ title, body, className, children }: { title: string; body: string; className?: string; children: ReactNode }) {
  return (
    <div className={cn("flex flex-col gap-5", className)}>
      {children}
      <div className="flex flex-col gap-1">
        <h3 className="text-[19px] font-bold tracking-tight">{title}</h3>
        <p className="text-[15px] leading-[1.7] text-neutral-600">{body}</p>
      </div>
    </div>
  );
}

const WALLPAPER = "bg-[linear-gradient(155deg,#8FC7F5_0%,#5E8FEA_45%,#7E6AD8_100%)]";

export function Places() {
  const { c, todos, act } = useList();
  const p = c.places;
  const left = remaining(todos);
  const urgent = mostUrgent(todos);
  const shown = [...left, ...todos.filter((t) => t.done)].slice(0, 5);
  const rehearsal = todos.find((t) => t.id === "rehearsal");
  const next = left.map((t) => c.todos[t.id]).find((t) => t.due);

  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-12">
      <Spot title={p.widget.t} body={p.widget.d} className="sm:col-span-2 lg:col-span-7">
        <div className={cn("flex min-h-[340px] flex-1 items-center justify-center rounded-[32px] p-6 sm:p-10", WALLPAPER)}>
          <div className="w-full max-w-[380px] rounded-[26px] bg-white p-5 shadow-[0_24px_50px_-20px_rgba(20,30,90,0.55)]">
            <div className="flex items-baseline justify-between pb-2 text-[14px]">
              <span className="font-semibold text-[#0066CC]">{p.widget.header}</span>
              <span className="tabular-nums text-neutral-500">{fill(p.widget.left, { n: left.length })}</span>
            </div>
            <ul className="flex flex-col">
              {shown.map(({ id, done }) => (
                <li key={id}>
                  <button type="button" aria-pressed={done} onClick={() => act({ type: "toggle", id })} className="flex min-h-11 w-full items-center gap-3 rounded-lg text-left hover:bg-black/[0.04]">
                    <CheckCircle done={done} className="h-[22px] w-[22px]" />
                    <span className={cn("truncate text-[16px]", done ? "text-neutral-500 line-through" : "text-neutral-900")}>{c.todos[id].title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Spot>

      <Spot title={p.control.t} body={p.control.d} className="lg:col-span-5">
        <div className="flex min-h-[340px] flex-1 items-center justify-center rounded-[32px] bg-[linear-gradient(155deg,#33406B,#1C2138)] p-6">
          <div className="grid grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => act({ type: "add" })}
              aria-label={p.control.add}
              className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-white/20 text-4xl font-light text-white hover:bg-white/30 motion-safe:transition motion-safe:active:scale-90"
            >
              +
            </button>
            <button
              type="button"
              onClick={() => urgent && act({ type: "complete", id: urgent })}
              aria-label={p.control.urgent}
              className="flex h-[88px] w-[88px] items-center justify-center rounded-full bg-white text-[#1d1d1f] hover:bg-neutral-200 motion-safe:transition motion-safe:active:scale-90"
            >
              <svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden>
                <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="col-span-2 flex h-[88px] items-center justify-between rounded-full bg-white/20 px-7 text-white" aria-live="polite">
              <span className="text-[15px]">{p.control.left}</span>
              <span key={left.length} className="text-4xl font-semibold tabular-nums motion-safe:animate-in motion-safe:zoom-in-75">
                {left.length}
              </span>
            </div>
          </div>
        </div>
      </Spot>

      <Spot title={p.watch.t} body={p.watch.d} className="lg:col-span-5">
        <div className="flex min-h-[320px] flex-1 items-center justify-center rounded-[32px] bg-[#E3ECFB] p-6">
          <div className="rounded-[52px] bg-[#1d1d1f] p-3 shadow-[0_24px_50px_-20px_rgba(20,30,90,0.55)]">
            <div className="flex h-[212px] w-[176px] flex-col justify-between rounded-[42px] bg-black p-5 text-white">
              <span className="self-end text-[26px] font-light tabular-nums">9:41</span>
              <div className="flex items-end gap-2">
                <span className="text-[52px] font-semibold leading-none tabular-nums text-[#5EB1FF]">{left.length}</span>
                <span className="pb-1 text-[14px] text-white/70">{p.watch.left}</span>
              </div>
              <div className="flex min-h-9 flex-col">
                <span className="text-[11px] text-white/60">{p.watch.next}</span>
                <span className="truncate text-[13px]">{next?.due ?? "—"}</span>
              </div>
            </div>
          </div>
        </div>
      </Spot>

      <Spot title={p.lock.t} body={p.lock.d} className="sm:col-span-2 lg:col-span-7">
        <div className="flex min-h-[320px] flex-1 flex-col items-center justify-between gap-8 rounded-[32px] bg-[linear-gradient(to_bottom,#2C3E66,#5B4A8A_55%,#C0708A)] p-6 pt-10 text-white sm:px-10">
          <span className="text-6xl font-semibold tracking-tight tabular-nums">9:41</span>
          <div className="flex w-full max-w-[440px] items-center gap-4 rounded-[26px] bg-black/50 p-4" aria-live="polite">
            <CheckCircle done={rehearsal?.done ?? false} className="h-7 w-7 border-white/70" />
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate text-[16px] font-semibold">{c.todos.rehearsal.title}</span>
              <span className="text-[13px] text-white/80">{rehearsal?.done ? p.lock.done : c.todos.rehearsal.due}</span>
            </span>
            <button type="button" onClick={() => act({ type: "toggle", id: "rehearsal" })} className="min-h-11 shrink-0 rounded-full bg-white/25 px-5 text-[14px] font-semibold hover:bg-white/35">
              {rehearsal?.done ? p.lock.undo : p.lock.complete}
            </button>
          </div>
        </div>
      </Spot>
    </div>
  );
}

export function FocusDemo() {
  const { c, todos } = useList();
  const [mode, setMode] = useState(1);
  const f = c.focus;
  const visible = todos.filter((t) => mode === 0 || c.todos[t.id].tag === f.modes[mode]);
  return (
    <div className="flex flex-col gap-5 rounded-[32px] bg-white p-6 sm:p-8">
      <div role="group" aria-label={f.label} className="flex self-start rounded-full bg-[#E9EEF7] p-1">
        {f.modes.map((name, i) => (
          <button
            key={name}
            type="button"
            onClick={() => setMode(i)}
            aria-pressed={mode === i}
            className={cn("min-h-11 rounded-full px-5 text-[15px] font-medium transition-colors", mode === i ? "bg-[#1d1d1f] text-white" : "text-neutral-700 hover:text-black")}
          >
            {name}
          </button>
        ))}
      </div>
      <ul className="flex min-h-[260px] flex-col">
        {visible.map(({ id, done }) => (
          <li key={id} className="flex min-h-[52px] items-center gap-3 border-t border-black/[0.08] first:border-t-0 motion-safe:animate-in motion-safe:fade-in">
            <CheckCircle done={done} className="h-[22px] w-[22px]" />
            <span className={cn("min-w-0 flex-1 truncate text-[16px]", done && "text-neutral-500 line-through")}>{c.todos[id].title}</span>
            <span className="text-[13px] text-neutral-500">{c.todos[id].tag}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
