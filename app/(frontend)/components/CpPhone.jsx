"use client";

import { useEffect } from "react";
import { pinScene, plain, all } from "./phoneScene";

// Celebrity Performance on phones (700px and below), from the mobile design.
// Works on the page's own markup once it is in place; nothing runs on wider
// screens. The layout is in services/celebrity-performance/cp-phone.css.
//  - Face Testing: 600+ faces, the fit filter, the survey, the video test and
//    the one face, pinned and driven by scroll; each step always finishes.
//  - Is It Right For You: each chart builds up when its card is mostly on
//    screen, and again each time it comes back.
const GET = [
  "A network of 600+ faces at performance prices.",
  "A shortlist that already fits your brand.",
  "The faces your audience is most likely to trust.",
  "Proof from live ads, before you pay for a shoot.",
  "One face, chosen by data, ready to shoot.",
];
const END = [1700, 1300, 2600, 2700, 1900]; // ms each step takes

export default function CpPhone() {
  useEffect(() => {
    const phone = matchMedia("(max-width:700px)");
    const calm = matchMedia("(prefers-reduced-motion:reduce)");
    const offs = [];

    /* ---- the three signal charts ---- */
    if ("IntersectionObserver" in window) {
      const cards = all(".cpr-card");
      const io = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (!phone.matches) return e.target.removeAttribute("data-play");
            if (e.intersectionRatio >= 0.6) e.target.setAttribute("data-play", 1);
            else if (!e.isIntersecting) e.target.setAttribute("data-play", 0);
          }),
        { threshold: [0, 0.6] }
      );
      cards.forEach((c) => {
        if (phone.matches) c.setAttribute("data-play", 0);
        io.observe(c);
      });
      offs.push(() => {
        io.disconnect();
        cards.forEach((c) => c.removeAttribute("data-play"));
      });
    }

    /* ---- Face Testing ---- */
    const sec = document.querySelector(".cpf"), live = sec && sec.querySelector(".cpft-st");
    if (live) {
      const words = all(".cpf-list>li", sec).map((l, i) => [
        plain(l.querySelector(".smp-num")),
        plain(l.querySelector(".smp-lead")),
        plain(l.querySelector(".smp-title")),
        plain(l.querySelector(".smp-body")),
        GET[i],
      ]);
      const wrap = document.createElement("div");
      const st = live.cloneNode(true);
      wrap.className = "cpft m-ft";
      wrap.appendChild(st);
      st.removeAttribute("style");
      st.setAttribute("data-s", 0);
      all("img", st).forEach((im) => im.removeAttribute("loading"));
      // [part, class it gets, when] for every step
      const q = (s) => st.querySelector(s);
      const rows = all(".cpft-svR", st), ads = all(".cpft-vtC", st), told = [q(".cpft-sv"), q(".cpft-vt")];
      const net = all(".cpft-grid .cpft-fa", st).map((f, i) => [f, "on", 100 + i * 14]).concat([[q(".cpft-tag"), "on", 1000]]);
      const parts = [
        net,
        net.map((e) => [e[0], e[1], 0]),
        rows.flatMap((r, k) => {
          r.classList.add("a");
          return [[r, "on", 60 + k * 110], [r, "is-full", 450 + k * 160]];
        }).concat([[told[0], "is-told", 1900]]),
        ads.flatMap((c, k) => [[c, "on", 60 + k * 160], [c, "is-full", 700 + k * 160]]).concat([[told[1], "is-told", 1900]]),
        [[q(".cpft-finFace"), "on", 80], [q(".cpft-finB>b"), "on", 550]].concat(all(".cpft-finCh i", st).map((c, k) => [c, "on", 850 + k * 160])),
      ].map((list) => list.filter((e) => e[0]));
      let step = -1, t = 0;
      offs.push(
        pinScene({
          name: "faces",
          words,
          after: sec.querySelector(".cpf-body"),
          art: wrap,
          phone,
          draw(s, before, part, ms) {
            if (s !== step) {
              const back = s < step || calm.matches;
              step = s;
              t = back ? END[s] : 0;
              st.setAttribute("data-s", s);
            }
            t = Math.min(END[s], Math.max(t + ms, part * 1.15 * END[s]));
            parts[s].forEach(([el, cls, at]) => el.classList.toggle(cls, t >= at));
          },
        })
      );
    }

    return () => offs.forEach((f) => f());
  }, []);

  return null;
}
