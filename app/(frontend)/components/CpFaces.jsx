"use client";

import { useEffect, useRef, useState } from "react";
import TagMark from "./TagMark";

/*
 * "Face Testing" on the Celebrity Performance page: five steps from the
 * whole network to one face. The board on the right narrows with each step
 * (60 faces, then 38, 12, 3 and 1). It steps on its own while on screen;
 * picking a step stops that.
 */

const STEPS = [
  {
    lead: "The network",
    title: "600+ Faces",
    body: "Mid-level film, TV and OTT faces your audience already trusts, at rates we\u2019ve negotiated hard.",
    chip: "600+ faces, rates already negotiated",
    get: "A network of 600+ faces at performance prices.",
    keep: 60,
  },
  {
    lead: "Category, audience, budget",
    title: "Fit Filter",
    body: "We narrow the network to the faces that suit your category, your audience and your budget.",
    chip: "38 faces fit your brief",
    get: "A shortlist that fits your category and budget.",
    keep: 38,
  },
  {
    lead: "Proprietary",
    title: "AI Population Survey",
    body: "Our AI survey asks a sample of your audience which faces they know, like and trust.",
    chip: "12 faces your audience trusts most",
    get: "The faces your audience already trusts most.",
    keep: 12,
  },
  {
    lead: "Low-scale tests",
    title: "AI Video Face Test",
    body: "The same script runs with each finalist as a low-budget AI video, and the numbers pick the winner.",
    chip: "3 faces tested on the same script",
    get: "Real performance data before anyone signs.",
    keep: 3,
  },
  {
    lead: "Signed and scripted",
    title: "One Final Face",
    body: "We sign the winner and write the performance scripts around the character people already love.",
    chip: "1 face, signed and scripted",
    get: "One face, picked by your audience.",
    keep: 1,
  },
];

const N = 60;
// each face gets a fixed rank, so every step keeps a subset of the last one
// (the winner is rank 0, the finalists ranks 0-2, and so on)
const RANK = (() => {
  const order = Array.from({ length: N }, (_, i) => i);
  let seed = 7;
  for (let i = N - 1; i > 0; i--) {
    seed = (seed * 9301 + 49297) % 233280;
    const j = Math.floor((seed / 233280) * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  const rank = new Array(N);
  order.forEach((face, r) => {
    rank[face] = r;
  });
  return rank;
})();

const STEP_MS = 3600;

function Person() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="10.6" r="3.4" />
      <path d="M5.6 24c.5-4.9 3-7.7 6.4-7.7s5.9 2.8 6.4 7.7z" />
    </svg>
  );
}

export default function CpFaces() {
  const ref = useRef(null);
  const picked = useRef(false);
  const tick = useRef(0);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        clearInterval(tick.current);
        tick.current = 0;
        if (e.isIntersecting && !picked.current)
          tick.current = setInterval(() => setOpen((o) => (o + 1) % STEPS.length), STEP_MS);
      },
      { threshold: 0.35 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(tick.current);
    };
  }, []);

  const pick = (i) => {
    // once someone picks a step, the auto steps stop
    picked.current = true;
    clearInterval(tick.current);
    setOpen(i);
  };

  const s = STEPS[open];

  return (
    <div className="cpf-in" ref={ref}>
      <div className="mb-chHead">
        <div>
          <div className="ab-tagwrap" data-rv="">
            <span className="ab-tag">Face Testing</span>
            <TagMark />
          </div>
          <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
            We Don&rsquo;t Pick the Face. <br className="bc-br" />
            Your Audience Does.
          </h2>
        </div>
        <p className="mb-chSub" data-rv="" style={{ "--d": 160 }}>
          A proprietary AI population survey and low-budget AI video tests find the face that fits your brand and
          category, before anyone signs a contract.
        </p>
      </div>

      <div className="cpf-body">
        <ol className="smp-list cpf-list" data-rv="" style={{ "--d": 200 }}>
          {STEPS.map((st, i) => (
            <li key={st.title} className={i === open ? "is-open" : undefined}>
              <button type="button" onClick={() => pick(i)} aria-expanded={i === open}>
                <span className="smp-num">0{i + 1}</span>
                <span className="smp-lead">{st.lead}</span>
                <span className="smp-title">{st.title}</span>
              </button>
              <div className="smp-body">
                <p>{st.body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="cpf-side" data-rv="" style={{ "--d": 260 }}>
          <div className={`cpf-board cpf-board--${open}`}>
            <span className="cpf-label">Our network &middot; 600+ faces</span>
            <div className="cpf-grid" aria-hidden="true">
              {RANK.map((r, i) => {
                const lit = r < s.keep;
                const cls = ["cpf-face"];
                if (!lit) cls.push("is-out");
                if (lit && open === 3) cls.push("is-test");
                if (lit && open === 4) cls.push("is-pick");
                return (
                  <span className={cls.join(" ")} key={i} style={{ "--r": r }}>
                    <Person />
                    {lit && open === 3 && <i style={{ "--w": `${[88, 54, 36][r]}%` }} />}
                  </span>
                );
              })}
            </div>
            <span className="cpf-chip" key={s.chip}>
              {s.chip}
            </span>
          </div>
          <p className="cpf-get">
            <span>What you get</span>
            <b key={s.get}>{s.get}</b>
          </p>
        </div>
      </div>
    </div>
  );
}
