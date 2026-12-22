"use client";

import { useEffect, useRef, useState } from "react";

// Media Buying, "Meet Alpha": four steps on the left, one open at a time
// (they advance on their own until someone picks one), and the Alpha
// dashboard on the right. Steps 01, 03 and 04 bodies are drafts to confirm.
const STEPS = [
  {
    kicker: "Expert",
    title: "Business strategy into campaign strategy",
    body: "Our media buyers start from your goals, unit economics and markets, and turn them into a campaign plan for every channel.",
  },
  {
    kicker: "Alpha",
    title: "Take ads live at scale",
    body: "Alpha launches every approved ad across channels, with the same structure, naming and tracking each time. No manual setup holding up a launch.",
  },
  {
    kicker: "Alpha",
    title: "Spend reallocation",
    body: "Alpha watches every ad set and moves budget toward what is converting, inside the limits your buyer sets.",
  },
  {
    kicker: "Alpha",
    title: "Full-funnel reporting",
    body: "From first impression to paying user, every number in one live dashboard, and an MCP server to ask about it in plain English.",
  },
];

const NAV = ["Dashboard", "Campaigns", "Creatives", "Search", "Leaderboard", "Alerts"];

const STREAM = "https://customer-np97ccync4jeshuk.cloudflarestream.com";
const thumb = (id, t) => `${STREAM}/${id}/thumbnails/thumbnail.jpg?time=${t}s&width=120&height=160&fit=crop`;
const FILMS = [
  thumb("775fd2d492dce0d98cace5046f00e5aa", 12),
  thumb("770d9353aef765fb940c94210897fdf8", 12),
  thumb("c5183e74e4233770bd96ec0b0ada5c0f", 18),
  thumb("3a1fe7a7c49a99b2257b49048fdfd7b7", 35),
  thumb("08e6995af62f3fabb0122e8bf9a917a9", 30),
  thumb("657c5f2e5a98fbde0c93db528d575840", 38),
];
const CHANNELS = [
  { name: "Meta", code: "META", films: [0, 1, 2] },
  { name: "Google", code: "GGL", films: [0, 1, 3] },
  { name: "TikTok", code: "TT", films: [4, 2, 5] },
];

const ADVANCE_MS = 5500;

export default function MbAlpha() {
  const [open, setOpen] = useState(1);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const root = useRef(null);

  // advance only while the section is on screen
  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!auto || !seen) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setTimeout(() => setOpen((o) => (o + 1) % STEPS.length), ADVANCE_MS);
    return () => clearTimeout(t);
  }, [auto, seen, open]);

  return (
    <div className="mb-alpha" ref={root}>
      <ol className="mb-steps" data-rv="">
        {STEPS.map((s, i) => {
          const on = i === open;
          return (
            <li key={s.title} className={`mb-stepItem${on ? " is-on" : ""}`}>
              <button
                type="button"
                className="mb-stepBtn"
                aria-expanded={on}
                onClick={() => {
                  setOpen(i);
                  setAuto(false);
                }}
              >
                <span className="mb-stepNum">{String(i + 1).padStart(2, "0")}</span>
                <span className="mb-stepText">
                  <small>{s.kicker}</small>
                  <b>{s.title}</b>
                </span>
              </button>
              <div className="mb-stepBody">
                <p>{s.body}</p>
              </div>
              {on && auto && seen && <i className="mb-stepTimer" style={{ "--ms": `${ADVANCE_MS}ms` }} aria-hidden="true" />}
            </li>
          );
        })}
      </ol>

      <div className="mb-dash" data-rv="" style={{ "--d": 140 }} aria-label="The Alpha dashboard, showing nine ads live across Meta, Google and TikTok" role="img">
        <div className="mb-dashBar" aria-hidden="true">
          <span className="mb-dashDots">
            <i />
            <i />
            <i />
          </span>
          <span className="mb-dashUrl">alpha.vidrow.co/dashboard</span>
          <span className="mb-dashLive">Live</span>
        </div>

        <div className="mb-dashIn" aria-hidden="true">
          <aside className="mb-dashSide">
            <p className="mb-dashLogo">
              <svg viewBox="0 0 20 20">
                <rect x="1" y="1" width="8" height="8" fill="#F5F978" stroke="#111" strokeWidth="1.4" />
                <rect x="11" y="1" width="8" height="8" fill="#111" />
                <rect x="11" y="11" width="8" height="8" fill="#F5F978" stroke="#111" strokeWidth="1.4" />
              </svg>
              Alpha
            </p>
            <p className="mb-dashLabel">Manage client</p>
            <span className="mb-dashSelect">Your Brand</span>
            <ul className="mb-dashNav">
              {NAV.map((n) => (
                <li key={n} className={n === "Creatives" ? "is-on" : undefined}>
                  {n}
                </li>
              ))}
            </ul>
            <p className="mb-dashSync">Last synced 2:01 AM</p>
          </aside>

          <div className="mb-dashMain">
            <div className="mb-dashHead">
              <b>Ads live</b>
              <strong data-count="900">9</strong>
            </div>
            <div className="mb-dashCols">
              {CHANNELS.map((ch, c) => (
                <div className="mb-dashCol" key={ch.name}>
                  <p>{ch.name}</p>
                  <ul>
                    {ch.films.map((f, r) => (
                      <li key={r} style={{ "--k": c * 3 + r }}>
                        <img src={FILMS[f]} alt="" loading="lazy" />
                        <code>{`VID_${ch.code}_0${r + 1}`}</code>
                        <span className="mb-chip">Live</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
