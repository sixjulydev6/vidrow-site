"use client";

import { useRef, useState } from "react";
import useReveal from "../hooks/useReveal";

// "How Vidrow works": four cards in a row, one open at a time. The open card
// is wide and yellow with its text; the others are narrow grey cards with
// their number, title and the step mark. Hovering, focusing or tapping a
// card opens it. On phones the cards stack and the open one unfolds its text.
// The row waits for the reader, then its cards rise in one after another.
export default function AboutHow({ cards }) {
  const [open, setOpen] = useState(0);
  const [row, seen] = useReveal(false, false, "0px 0px -12% 0px", 0);
  const timer = useRef(0);

  // stacked, the card above folds up as this one unfolds: once both have
  // settled, bring the opened card fully into view if it isn't
  const tap = (i, e) => {
    setOpen(i);
    if (!window.matchMedia("(max-width: 900px)").matches) return;
    const card = e.currentTarget.closest(".abx-howCard");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    clearTimeout(timer.current);
    timer.current = setTimeout(
      () => card.isConnected && card.scrollIntoView({ block: "nearest", behavior: calm ? "auto" : "smooth" }),
      560
    );
  };

  return (
    <div className={`abx-howRow${seen ? " in" : ""}`} ref={row}>
      {cards.map((c, i) => {
        const on = i === open;
        const n = String(i + 1).padStart(2, "0");
        return (
          <article
            key={c.title}
            className={`abx-howCard${on ? " is-on" : ""}`}
            style={{ "--i": i }}
            onMouseEnter={() => setOpen(i)}
          >
            <button
              type="button"
              className="abx-howBtn"
              aria-expanded={on}
              onClick={(e) => tap(i, e)}
              onFocus={() => setOpen(i)}
            >
              <span className="abx-howNum">{n}</span>
              <h3>
                {c.lines
                  ? c.lines.map((line) => <span className="abx-howLine" key={line}>{line}</span>)
                  : c.title}
              </h3>
            </button>
            <div className="abx-howFold">
              <p className="abx-howBody">{c.body}</p>
            </div>
            <span className="abx-howMark" aria-hidden="true">
              <svg viewBox="10 10 20 20">
                <path d="M10 10 H30 V30 H23.333 V23.333 H16.667 V16.667 H10 Z" />
              </svg>
            </span>
          </article>
        );
      })}
    </div>
  );
}
