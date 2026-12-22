"use client";

import { useEffect, useRef } from "react";
import { mountGame } from "./game";

const KEYS = [
  [["←", "→"], "move"],
  [["↑"], "rotate"],
  [["↓"], "soft drop"],
  [["space"], "drop"],
  [["P"], "pause"],
  [["esc"], "auto"],
  [["R"], "restart"],
];

const TOUCH = [
  ["left", "Move left", "◀"],
  ["rotate", "Rotate", "Rotate"],
  ["right", "Move right", "▶"],
  ["soft", "Soft drop", "▼"],
  ["hard", "Hard drop", "Drop"],
  ["ccw", "Rotate back", "↺"],
];

export default function PlaygroundGame() {
  const rootRef = useRef(null);

  useEffect(() => mountGame(rootRef.current), []);

  return (
    <div className="pgp" ref={rootRef}>
      <header className="pg-head">
        <a className="pg-back" href="/">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" />
          </svg>
          <span>Back to home</span>
        </a>
        <h1 className="pg-title">Playground</h1>
      </header>

      <main className="pg">
        <aside className="pg-side pg-side--l">
          <section className="pg-card pg-next-card">
            <h2>Next</h2>
            <canvas id="pg-next" />
          </section>
          <section className="pg-card pg-stats">
            <div><span>Level</span><b id="pg-level">1</b></div>
            <div><span>Lines</span><b id="pg-lines">0</b></div>
          </section>
        </aside>

        <div className="pg-frame">
          <div className="pg-board">
            <canvas id="pg-canvas" aria-label="Game board" />
            <div className="pg-auto" id="pg-auto" hidden>Auto</div>
            <div className="pg-overlay" id="pg-overlay">
              <p className="pg-overlay__kicker" id="pg-kicker">Stack. Clear. Grow.</p>
              <h2 className="pg-overlay__h" id="pg-ov-title">Ready?</h2>
              <p className="pg-overlay__sub" id="pg-ov-sub">Clear lines to level up. Speed rises every 10 lines.</p>
              <button type="button" className="pg-btn" id="pg-start">Start game</button>
            </div>
          </div>
        </div>

        <aside className="pg-side pg-side--r pg-scores">
          <div className="pg-score"><span>Your score</span><b id="pg-score">0</b></div>
          <div className="pg-score pg-score--best"><span>Best</span><b id="pg-best">0</b></div>
        </aside>
      </main>

      <footer className="pg-keys" aria-label="Controls">
        {KEYS.map(([ks, label]) => (
          <span className="pg-k" key={label}>
            {ks.map((k) => <kbd key={k}>{k}</kbd>)}
            <span>{label}</span>
          </span>
        ))}
      </footer>

      <div className="pg-touch" aria-label="Touch controls">
        {TOUCH.map(([act, label, text]) => (
          <button type="button" data-act={act} aria-label={label} key={act}>{text}</button>
        ))}
      </div>
    </div>
  );
}
