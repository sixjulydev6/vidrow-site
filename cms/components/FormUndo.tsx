"use client";
// Undo / Redo beside Save in the form editor: steps back through what was
// typed, added, moved or removed in this form since it was opened.
import { useCallback, useEffect, useRef, useState } from "react";
import { useAllFormFields, useForm } from "@payloadcms/ui";

type State = Record<string, { value?: unknown } & Record<string, unknown>>;

const MAX = 60;
// a real copy of the form: Payload may change field objects in place later
const snap = (s: State): State => {
  const out: State = {};
  for (const [k, f] of Object.entries(s)) {
    let value = f?.value;
    try {
      value = value === undefined ? undefined : JSON.parse(JSON.stringify(value));
    } catch {}
    let rows = (f as { rows?: unknown }).rows;
    try {
      rows = rows === undefined ? undefined : JSON.parse(JSON.stringify(rows));
    } catch {}
    out[k] = { ...f, value, ...(rows !== undefined ? { rows } : {}) };
  }
  return out;
};
// what the form holds, leaving out validity and other bookkeeping (the times
// and status an autosave rewrites are not edits)
const SKIP = new Set(["updatedAt", "createdAt", "_status", "id"]);
const signature = (s: State) =>
  JSON.stringify(
    Object.keys(s)
      .filter((k) => !SKIP.has(k))
      .sort()
      .map((k) => [k, s[k]?.value ?? null]),
  );

export function FormUndo() {
  const [fields, dispatchFields] = useAllFormFields();
  const { setModified } = useForm();
  const past = useRef<State[]>([]);
  const future = useRef<State[]>([]);
  const current = useRef<{ state: State; sig: string } | null>(null);
  const restoring = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [, tick] = useState(0);

  // after a pause in changes, the form as it was before them becomes a step
  useEffect(() => {
    const state = snap(fields as unknown as State);
    const sig = signature(state);
    if (!current.current) {
      current.current = { state, sig };
      return;
    }
    if (restoring.current) {
      restoring.current = false;
      current.current = { state, sig };
      return;
    }
    if (sig === current.current.sig) return;
    if (timer.current) clearTimeout(timer.current);
    const before = current.current.state;
    timer.current = setTimeout(() => {
      timer.current = null;
      past.current = [...past.current.slice(-(MAX - 1)), before];
      future.current = [];
      current.current = { state, sig };
      tick((t) => t + 1);
    }, 500);
    tick((t) => t + 1);
  }, [fields]);

  const go = useCallback(
    (from: React.MutableRefObject<State[]>, to: React.MutableRefObject<State[]>) => {
      // a change still waiting to be recorded counts as the latest step
      if (timer.current) {
        clearTimeout(timer.current);
        timer.current = null;
        if (from === past && current.current) {
          past.current = [...past.current, current.current.state];
          future.current = [];
          const now = snap(fields as unknown as State);
          current.current = { state: now, sig: signature(now) };
        }
      }
      const target = from.current[from.current.length - 1];
      if (!target || !current.current) return;
      from.current = from.current.slice(0, -1);
      to.current = [...to.current, current.current.state];
      restoring.current = true;
      // the words go back; the save time and status stay as they are now
      const live = fields as unknown as State;
      const state: State = snap(target);
      for (const k of SKIP) if (live[k]) state[k] = live[k];
      dispatchFields({ type: "REPLACE_STATE", state: state as never });
      setModified(true);
      tick((t) => t + 1);
    },
    [dispatchFields, setModified, fields],
  );
  const undo = useCallback(() => go(past, future), [go]);
  const redo = useCallback(() => go(future, past), [go]);

  // ⌘Z / ⇧⌘Z (or ⌘Y) when not typing in a box: boxes keep their own undo
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (!(e.metaKey || e.ctrlKey)) return;
      const t = e.target as HTMLElement | null;
      if (t?.closest?.("input,textarea,[contenteditable='true']")) return;
      const k = e.key.toLowerCase();
      if (k === "z" && !e.shiftKey) {
        e.preventDefault();
        undo();
      } else if ((k === "z" && e.shiftKey) || k === "y") {
        e.preventDefault();
        redo();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [undo, redo]);

  const canUndo = past.current.length > 0 || !!timer.current;
  const btn: React.CSSProperties = {
    border: "1px solid var(--theme-elevation-150)",
    background: "var(--theme-elevation-50)",
    color: "var(--theme-text)",
    borderRadius: 4,
    padding: "6px 10px",
    font: "inherit",
    fontSize: 13,
    cursor: "pointer",
    whiteSpace: "nowrap",
  };
  return (
    <div style={{ display: "flex", gap: 6, alignItems: "center", marginRight: 8 }}>
      <button type="button" title="Undo (⌘Z)" style={{ ...btn, opacity: canUndo ? 1 : 0.45 }} disabled={!canUndo} onClick={undo}>
        ↶ Undo
      </button>
      <button type="button" title="Redo (⇧⌘Z)" style={{ ...btn, opacity: future.current.length ? 1 : 0.45 }} disabled={!future.current.length} onClick={redo}>
        ↷ Redo
      </button>
    </div>
  );
}
