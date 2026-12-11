"use client";

import { useState } from "react";

// "How Vidrow works": four cards in a row, one open at a time. The open card
// is wide and yellow with its text; the others are narrow grey cards with
// their number, title and the step mark. Hovering, focusing or tapping a
// card opens it. On phones the cards stack and the open one shows its text.
export default function AboutHow({ cards }) {
  const [open, setOpen] = useState(0);

  return (
    <div className="abx-howRow">
      {cards.map((c, i) => {
        const on = i === open;
        const n = String(i + 1).padStart(2, "0");
        return (
          <article
            key={c.title}
            className={`abx-howCard${on ? " is-on" : ""}`}
            onMouseEnter={() => setOpen(i)}
          >
            <button
              type="button"
              className="abx-howBtn"
              aria-expanded={on}
              onClick={() => setOpen(i)}
              onFocus={() => setOpen(i)}
            >
              <span className="abx-howNum">{n}</span>
              <h3>
                {c.lines
                  ? c.lines.map((line) => <span className="abx-howLine" key={line}>{line}</span>)
                  : c.title}
              </h3>
            </button>
            <p className="abx-howBody">{c.body}</p>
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
