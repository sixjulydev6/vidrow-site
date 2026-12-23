"use client";

import { useEffect, useRef } from "react";

// Performance Creatives, "How It Works", ported from the Performance
// Creatives design: one circle, four stops. The purple line runs from stop to
// stop, the current stop is yellow, its story plays inside the circle, and
// the last stretch leads back to 01. Caption on the left. Stage 860 x 530;
// phones show only the circle (the stop names are in the caption).
const STEPS = [
  {
    title: "Make Creatives",
    kicker: "Scripts in modules",
    body: "Research-led scripts, built in modules with three hooks each, then shot as UGC, AI or celebrity ads by our in-house team.",
  },
  {
    title: "Buy Media",
    kicker: "Live on Meta and Google",
    body: "Our buyers put every ad live with an equal budget, and each test is set up to answer one question.",
    link: { label: "Explore Media Buying", href: "/services/media-buying" },
  },
  {
    title: "Analyse Data",
    kicker: "Every module, read",
    body: "Our AI tags every ad by hook, format, story and CTA. We read those tags against spend, so we know which module won, not just which ad.",
  },
  {
    title: "Improve Creatives",
    kicker: "Winners, remixed",
    body: "Winning modules go back to our writers. The next batch is 50% what worked, 30% platform trends and 20% new experiments.",
  },
];

const IMG = "/services/performance-creatives/";
export const INK = "#121212", PUR = "#715be4", YEL = "#f5fa5e", GRY = "#d9d8e1", MUT = "#8d8b99";
export const D = 5400, T = D * 4, MOVE = 900; // per stop; the line travels in the last MOVE ms
export const CX = 430, CY = 262, RAD = 172;

export const clamp = (v) => Math.min(1, Math.max(0, v));
export const seg = (t, a, d) => clamp((t - a) / d);
export const eo = (p) => 1 - Math.pow(1 - p, 3);
export const eio = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
export const f1 = (n) => (+n).toFixed(2);
export const pt = (deg) => {
  const r = ((deg - 90) * Math.PI) / 180;
  return [CX + RAD * Math.cos(r), CY + RAD * Math.sin(r)];
};
export const arc = (a, b) => {
  const p = pt(a), q = pt(b);
  return `M${f1(p[0])} ${f1(p[1])}A${RAD} ${RAD} 0 ${b - a > 180 ? 1 : 0} 1 ${f1(q[0])} ${f1(q[1])}`;
};

// the drawn ad types
export const rect = (x, y, w, h, f, st, sw) =>
  `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" fill="${f || "none"}"${st ? ` stroke="${st}" stroke-width="${sw || 1.5}"` : ""}/>`;
export const text = (s, x, y, size, weight, col, al) =>
  `<text x="${f1(x)}" y="${f1(y + size * 0.969)}" font-size="${size}" font-weight="${weight}" fill="${col}"${al ? ` text-anchor="${al === "c" ? "middle" : "end"}"` : ""} xml:space="preserve">${s}</text>`;
const person = (cx, hy, r, yb, c) => {
  const sy = hy + r * 1.38, rx = r * 1.95;
  return `<circle cx="${f1(cx)}" cy="${f1(hy)}" r="${f1(r)}" fill="${c}"/><path d="M${f1(cx - rx)} ${f1(yb)}V${f1(sy + rx * 0.82)}C${f1(cx - rx)} ${f1(sy + rx * 0.3)} ${f1(cx - rx * 0.62)} ${f1(sy)} ${f1(cx)} ${f1(sy)}C${f1(cx + rx * 0.62)} ${f1(sy)} ${f1(cx + rx)} ${f1(sy + rx * 0.3)} ${f1(cx + rx)} ${f1(sy + rx * 0.82)}V${f1(yb)}Z" fill="${c}"/>`;
};
const spark = (x, y, r, c) => {
  const k = r * 0.2;
  return `<path d="M${[x, y - r].map(f1)}Q${[x + k, y - k, x + r, y].map(f1)}Q${[x + k, y + k, x, y + r].map(f1)}Q${[x - k, y + k, x - r, y].map(f1)}Q${[x - k, y - k, x, y - r].map(f1)}Z" fill="${c}"/>`;
};
const star5 = (x, y, r, c) => {
  let d = "";
  for (let i = 0; i < 10; i++) {
    const q = i % 2 ? r * 0.46 : r, a = -Math.PI / 2 + (i * Math.PI) / 5;
    d += `${i ? "L" : "M"}${f1(x + q * Math.cos(a))} ${f1(y + q * Math.sin(a))}`;
  }
  return `<path d="${d}Z" fill="${c}"/>`;
};
const AD = {
  ugc: (p, w, h) => person(w / 2, h * 0.4, w * 0.17, h, p.m),
  ai: (p, w, h) => spark(w * 0.47, h * 0.5, w * 0.3, p.m) + spark(w * 0.77, h * 0.27, w * 0.11, p.m),
  celeb: (p, w, h) => person(w / 2, h * 0.46, w * 0.17, h, p.m) + star5(w / 2, h * 0.17, w * 0.14, p.m),
  actor: (p, w, h) => person(w / 2, h * 0.42, w * 0.19, h, p.a),
  talk: (p, w, h) =>
    person(w * 0.4, h * 0.5, w * 0.17, h, p.m) +
    `<path d="M${f1(w * 0.5)} ${f1(h * 0.1)}H${f1(w * 0.92)}V${f1(h * 0.32)}H${f1(w * 0.72)}L${f1(w * 0.6)} ${f1(h * 0.42)}V${f1(h * 0.32)}H${f1(w * 0.5)}Z" fill="${p.a}"/>`,
  text: (p, w, h) => [[0.72, 0.32], [0.56, 0.42], [0.66, 0.52], [0.34, 0.62]].map((q) => rect(w * 0.14, h * q[1], w * q[0], h * 0.055, p.m)).join(""),
  offer: (p, w, h) => {
    const s = w * 0.3, x = w / 2, y = h * 0.5, r = s * 0.34;
    const c = (k) => `<circle cx="${f1(x + k * s * 0.62)}" cy="${f1(y + k * s * 0.62)}" r="${f1(r)}" fill="none" stroke="${p.m}" stroke-width="${f1(s * 0.2)}"/>`;
    return c(-1) + c(1) + `<path d="M${f1(x + s * 0.8)} ${f1(y - s * 0.95)}L${f1(x - s * 0.8)} ${f1(y + s * 0.95)}" stroke="${p.m}" stroke-width="${f1(s * 0.2)}"/>`;
  },
  product: (p, w, h) => {
    const pw = w * 0.44, ph = h * 0.6, x = (w - pw) / 2, y = h * 0.22;
    return `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(pw)}" height="${f1(ph)}" rx="${f1(w * 0.06)}" fill="${p.w}" stroke="${p.m}" stroke-width="${f1(w * 0.03)}"/>` +
      rect(x + pw * 0.2, y + ph * 0.16, pw * 0.6, ph * 0.3, p.a) + rect(x + pw * 0.2, y + ph * 0.56, pw * 0.6, ph * 0.06, p.m) + rect(x + pw * 0.2, y + ph * 0.72, pw * 0.6, ph * 0.13, p.m);
  },
};
const PAL = {
  ugc: { bg: INK, m: "#fff" },
  ai: { bg: PUR, m: "#fff" },
  celeb: { bg: YEL, m: INK },
  off: { bg: "#ececf1", m: "#c0becb", a: "#d6d4df", w: "#fafafc" },
  lite: { bg: "#ececf1", m: INK, a: PUR, w: "#fff" },
};
const tile = (k, x, y, w, h, p) => `<svg x="${f1(CX + x)}" y="${f1(CY + y)}" width="${w}" height="${h}">${rect(0, 0, w, h, p.bg)}${AD[k](p, w, h)}</svg>`;
// the highlighted ad is a real one: photo with a yellow edge
const shot = (x, y, w, h) => {
  const e = w < 40 ? 2 : 4;
  return rect(CX + x, CY + y, w, h, YEL) +
    `<image href="${IMG}ph-celeb${w < 40 ? "-s" : ""}.webp" x="${f1(CX + x + e)}" y="${f1(CY + y + e)}" width="${w - 2 * e}" height="${h - 2 * e}" preserveAspectRatio="xMidYMid slice"/>`;
};
const arrow = (x, y, w) => {
  x += CX;
  y += CY;
  return `<path d="M${x} ${y}H${x + w - 2}M${x + w - 8} ${y - 6}L${x + w - 1} ${y}L${x + w - 8} ${y + 6}" fill="none" stroke="${PUR}" stroke-width="2.5"/>`;
};
const pill = (s, y, w, dot) => rect(CX - w / 2, CY + y, w, 28, "#fff", INK) + rect(CX - w / 2 + 11, CY + y + 9, 10, 10, dot, INK, 1.2) + text(s, CX - w / 2 + 29, CY + y + 6.5, 12.5, 600, INK);

// each stop's story: [when it appears, what it is, how]; 'g' grows from the
// left, 'd' draws, 'f' fades; otherwise it rises
// the words drawn in the circle; the CMS's where given (escaped for SVG)
export const LOOP_WORDS = {
  modules: ["Hook", "Bridge", "Story", "Product", "CTA"],
  hooks: "H1  H2  H3",
  kinds: ["UGC", "AI", "Celeb"],
  ready: "Batch 01 · ready",
  platforms: ["Meta", "Google"],
  hookWord: "Hook",
  liveWord: "Live",
  live: "Batch 01 · live",
  axisY: "Results",
  axisX: "Spend",
  winner: "Winner",
  variants: "Fresh variants",
  nextNote: "What goes into the next batch",
  mix: ["50% what worked", "30% trends", "20% new"],
  back: "Batch 02 · back to step 01",
};
const escS = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
export function loopWords(d = {}) {
  const out = {};
  for (const [k, v] of Object.entries(LOOP_WORDS)) {
    const got = d[k];
    if (Array.isArray(v)) out[k] = v.map((x, i) => escS(Array.isArray(got) && typeof got[i] === "string" && got[i].trim() ? got[i] : x));
    else out[k] = escS(typeof got === "string" && got.trim() ? got : v);
  }
  return out;
}

export function stories(W = loopWords()) {
  const S = [[], [], [], []];
  S[0].push([150, rect(CX - 120, CY - 96, 122, 160, "#fff", INK)]);
  W.modules.forEach((s, i) => {
    const y = CY - 88 + i * 29.5, w = [0, 30, 38, 24, 20][i];
    S[0].push([
      350 + i * 170,
      rect(CX - 112, y, 106, 25, i ? "#fff" : YEL, i ? "#dcdce2" : INK, 1.2) + text(s, CX - 104, y + 5.5, 11.5, i ? 500 : 600, INK) +
        (i ? rect(CX - 16 - w, y + 10, w, 5, "#dcdce2") : text(W.hooks, CX - 14, y + 6.5, 10, 600, INK, "r")),
    ]);
  });
  S[0].push([1500, arrow(12, -16, 24)]);
  ["ugc", "ai", "celeb"].forEach((k, i) =>
    S[0].push([
      1800 + i * 230,
      (k === "celeb" ? shot(50, -96 + i * 56, 34, 48) : tile(k, 50, -96 + i * 56, 34, 48, PAL[k])) + text(W.kinds[i], CX + 94, CY - 80 + i * 56, 12.5, 600, INK),
    ])
  );
  S[0].push([2750, pill(W.ready, 82, 140, YEL)]);

  [[W.platforms[0], -58, 52], [W.platforms[1], 4, 62]].forEach((p, i) =>
    S[1].push([200 + i * 160, rect(CX + p[1], CY - 112, p[2], 24, "#fff", INK) + text(p[0], CX + p[1] + p[2] / 2, CY - 107.5, 12, 600, INK, "c")])
  );
  ["ugc", "ai", "celeb"].forEach((k, i) => {
    const x = -117 + i * 82, c = i === 2;
    S[1].push([
      700 + i * 220,
      (c ? shot(x, -70, 70, 96) : tile(k, x, -70, 70, 96, PAL[k])) + (c ? rect(CX + x, CY - 70, 70, 96, null, INK, 1.2) : "") + text(`${W.hookWord} ${i + 1}`, CX + x + 35, CY + 34, 12.5, 600, INK, "c"),
    ]);
    S[1].push([1700 + i * 260, rect(CX + x + 5, CY - 65, 32, 16, c ? INK : YEL) + text(W.liveWord, CX + x + 21, CY - 63, 10, 600, c ? "#fff" : INK, "c")]);
  });
  S[1].push([2650, pill(W.live, 70, 132, YEL)]);

  S[2].push([100, `<path d="M${CX - 108} ${CY - 88}V${CY + 78}H${CX + 116}" fill="none" stroke="${INK}" stroke-width="1.8" pathLength="1" stroke-dasharray="1"/>`, "d"]);
  S[2].push([700, text(W.axisY, CX - 100, CY - 92, 12, 600, "#6c6a78") + text(W.axisX, CX + 116, CY + 85, 12, 600, "#6c6a78", "r")]);
  [[-82, 30, "ugc"], [-44, 2, "text"], [-2, 34, "offer"], [90, 8, "product"]].forEach((q, i) => S[2].push([1000 + i * 160, tile(q[2], q[0], q[1], 24, 28, PAL.off)]));
  S[2].push([1750, shot(30, -76, 46, 60) + rect(CX + 30, CY - 76, 46, 60, null, INK)]);
  S[2].push([2350, `<path d="M${CX + 29} ${CY - 47}H${CX - 106}M${CX + 53} ${CY - 14}V${CY + 77}" fill="none" stroke="${PUR}" stroke-width="1.6" stroke-dasharray="4 4"/>`, "f"]);
  S[2].push([
    2650,
    rect(CX + 66, CY - 88, 22, 22, INK) + `<path d="M${CX + 71.5} ${CY - 77}L${CX + 75.5} ${CY - 73}L${CX + 83} ${CY - 81}" fill="none" stroke="${YEL}" stroke-width="2.4"/>`,
  ]);

  S[3].push([150, shot(-116, -98, 70, 94) + rect(CX - 116, CY - 98, 70, 94, null, INK) + text(W.winner, CX - 81, CY + 1, 12, 600, INK, "c")]);
  S[3].push([700, arrow(-38, -52, 22)]);
  ["talk", "actor", "product"].forEach((k, i) => S[3].push([950 + i * 200, tile(k, -8 + i * 43, -80, 38, 56, PAL.lite)]));
  S[3].push([1550, text(W.variants, CX + 54, CY + 1, 12, 600, "#4b3bb0", "c")]);
  S[3].push([1850, text(W.nextNote, CX, CY + 25, 11, 400, "#6c6a78", "c")]);
  let mx = -123;
  [[W.mix[0], 118, INK, "#fff"], [W.mix[1], 72, PUR, "#fff"], [W.mix[2], 56, YEL, INK]].forEach((m, i) => {
    S[3].push([2000 + i * 260, rect(CX + mx, CY + 43, m[1], 26, m[2]), "g", CX + mx]);
    S[3].push([2300 + i * 260, text(m[0], CX + mx + m[1] / 2, CY + 49, 11, 600, m[3], "c"), "f"]);
    mx += m[1];
  });
  S[3].push([3000, pill(W.back, 86, 200, "#9482f0")]);
  return S;
}

function stage(S, steps = STEPS) {
  let h =
    `<defs><pattern id="pflDots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#dddce5"/></pattern></defs><rect width="860" height="530" fill="url(#pflDots)"/>` +
    `<circle cx="${CX}" cy="${CY}" r="${RAD}" fill="#fff" stroke="${GRY}" stroke-width="7"/><path id="lpArc" d="" fill="none" stroke="${PUR}" stroke-width="7"/>` +
    `<g id="lpBack"><path id="lpBackM" fill="none" stroke="#f4f4f7" stroke-width="9"/><path id="lpBackD" fill="none" stroke="${PUR}" stroke-width="7" stroke-dasharray="12 9"/></g>`;
  [45, 135, 225, 315].forEach((a, i) => {
    const p = pt(a);
    const tr = `translate(${f1(p[0])} ${f1(p[1])}) rotate(${a})`;
    h += `<path id="lpH${i}" d="M-9 -12L12 0L-9 12Z" transform="${tr}" fill="#bdbbc8"/><path id="lpHp${i}" d="M-9 -12L12 0L-9 12Z" transform="${tr}" fill="${PUR}"/>`;
  });
  S.forEach((list, k) => {
    h += `<g id="lpS${k}">${list.map((x) => `<g>${x[1]}</g>`).join("")}</g>`;
  });
  steps.forEach((s0, i) => {
    const [x, y] = pt(i * 90), n = `0${i + 1}`;
    const s = { title: escS(s0.title) };
    const lab = (c, w) => {
      const z = 17;
      return i === 0 ? text(s.title, x, y - 60, z, w, c, "c")
        : i === 1 ? text(s.title, x + 42, y - 10, z, w, c)
        : i === 2 ? text(s.title, x, y + 38, z, w, c, "c")
        : text(s.title, x - 42, y - 10, z, w, c, "r");
    };
    h +=
      `<g id="lpN${i}" transform="translate(${f1(x)} ${f1(y)})"><g class="n0">${rect(-22, -22, 44, 44, "#fff", "#cfcdd8")}${text(n, 0, -9, 15, 600, MUT, "c")}</g>` +
      `<g class="n1">${rect(-22, -22, 44, 44, PUR, PUR)}${text(n, 0, -9, 15, 600, "#fff", "c")}</g>` +
      `<g class="n2">${rect(-29, -29, 58, 58, YEL, INK, 2)}${text(n, 0, -11, 18, 600, INK, "c")}</g></g>` +
      `<g class="pfl-lab"><g id="lpL${i}">${lab(MUT, 500)}</g><g id="lpK${i}">${lab(INK, 600)}</g></g>`;
  });
  return h;
}

const ARROW = `<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M0 0 H40 V40 H26.667 V26.667 H13.333 V13.333 H0 Z"/></svg>`;
function captionMarkup(i, steps = STEPS) {
  const r = steps[i] || STEPS[i];
  const s = { title: escS(r.title), kicker: escS(r.kicker), body: escS(r.body), link: r.link && r.link.label && r.link.href ? { label: escS(r.link.label), href: escS(r.link.href) } : null };
  return (
    `<span class="bc-capN">0${i + 1}</span><h3>${s.title}</h3><p class="bc-capK">${s.kicker}</p><p class="pfl-body">${s.body}</p>` +
    (s.link ? `<a class="pfl-link" href="${s.link.href}">${s.link.label} ${ARROW}</a>` : "")
  );
}

// a step from the CMS over the built-in one (empty fields keep the built-in words)
const stepsFrom = (list) =>
  STEPS.map((b, i) => {
    const r = Array.isArray(list) ? list[i] : null;
    const pick = (v, f) => (typeof v === "string" && v.trim() ? v : f);
    if (!r || typeof r !== "object") return b;
    const label = pick(r.linkLabel, b.link?.label), href = pick(r.linkHref, b.link?.href);
    return { title: pick(r.title, b.title), kicker: pick(r.kicker, b.kicker), body: pick(r.body, b.body), link: label && href ? { label, href } : null };
  });

export default function PfcLoop({ d = {} }) {
  const steps = stepsFrom(d.steps);
  const words = loopWords(d);
  const key = JSON.stringify([steps, words]);
  const filmRef = useRef(null);
  const svgRef = useRef(null);
  const capRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current, capIn = capRef.current, film = filmRef.current;
    if (!svg || !capIn || !film) return;
    const S = stories(words);
    svg.innerHTML = stage(S, steps);
    const E = {};
    svg.querySelectorAll("[id]").forEach((el) => (E[el.id] = el));
    const kids = S.map((_, k) => [...E[`lpS${k}`].children]);
    const nodes = steps.map((_, i) => {
      const g = E[`lpN${i}`];
      return [g, g.querySelector(".n0"), g.querySelector(".n1"), g.querySelector(".n2")];
    });
    const op = (el, o) => (el.style.opacity = clamp(o).toFixed(3));

    // phones: only the circle, the stop names are already in the caption
    const mq = matchMedia("(max-width:760px)");
    const vb = () => {
      svg.setAttribute("viewBox", mq.matches ? "214 46 432 432" : "0 0 860 530");
      svg.querySelectorAll(".pfl-lab").forEach((g) => (g.style.display = mq.matches ? "none" : ""));
    };
    vb();
    mq.addEventListener("change", vb);

    const render = (t) => {
      const k = Math.min(3, Math.floor(t / D)), u = t - k * D, mv = eio(seg(u, D - MOVE, MOVE));
      // the line: full up to the current stop, then on to the next one; stop 04 leads back to 01 with a dashed line
      const wrap = k === 3 ? mv : 0, a = Math.min(269.9, k * 90 + (k < 3 ? mv * 90 : 0));
      E.lpArc.setAttribute("d", a > 0.5 ? arc(0, a) : "M0 0");
      op(E.lpArc, 1 - wrap);
      const bk = k === 3 ? eio(seg(u, 2900, 1200)) : 0;
      if (bk > 0.01) {
        E.lpBackM.setAttribute("d", arc(270, 270 + 89.9 * bk));
        E.lpBackD.setAttribute("d", arc(272, 272 + 86 * bk));
        E.lpBackD.setAttribute("stroke-dashoffset", f1(-(u - 2900) / 60));
      }
      op(E.lpBack, bk > 0.01 ? 1 - wrap : 0);
      for (let i = 0; i < 4; i++) {
        const hp = i < 3 ? clamp((a - (45 + i * 90) + 6) / 12) : clamp((bk - 0.4) / 0.2);
        op(E[`lpHp${i}`], hp * (1 - wrap));
        // the stop: yellow while it is on, purple once done
        const cur = i === k ? 1 - seg(u, D - MOVE * 0.7, MOVE * 0.6) : i === (k + 1) % 4 ? seg(u, D - MOVE * 0.35, MOVE * 0.35) : 0;
        let done = i < k || (i === k && k < 3) ? 1 : 0;
        if (k === 3) done = i < 3 ? 1 - wrap : 0;
        const n = nodes[i], q = eo(cur);
        op(n[2], done);
        op(n[3], cur);
        n[3].setAttribute("transform", `scale(${(0.76 + 0.24 * q).toFixed(3)})`);
        op(E[`lpL${i}`], 1 - cur);
        op(E[`lpK${i}`], cur);
      }
      // the story inside the circle
      const out = 1 - seg(u, D - 420, 360);
      kids.forEach((list, s) => {
        const g = E[`lpS${s}`];
        if (s !== k) {
          g.style.display = "none";
          return;
        }
        g.style.display = "";
        op(g, out);
        list.forEach((el, j) => {
          const d = S[s][j], p = eo(seg(u, d[0], 620)), kind = d[2];
          if (kind === "g") el.setAttribute("transform", `translate(${f1(d[3] * (1 - p))} 0) scale(${Math.max(0.001, p).toFixed(4)} 1)`);
          else if (kind === "d") el.firstChild.setAttribute("stroke-dashoffset", (1 - eio(seg(u, d[0], 1000))).toFixed(3));
          else if (!kind) el.setAttribute("transform", `translate(0 ${f1(10 * (1 - p))})`);
          op(el, kind === "g" || kind === "d" ? (u > d[0] ? 1 : 0) : p);
        });
      });
    };

    // caption: the old one slides up and out, the next rises in
    let shown = -1, swap = 0;
    const setCap = (i) => {
      clearTimeout(swap);
      if (shown === -1) {
        capIn.innerHTML = captionMarkup(i, steps);
        capIn.className = "bc-capIn";
        return;
      }
      capIn.className = "bc-capIn out";
      swap = setTimeout(() => {
        capIn.innerHTML = captionMarkup(i, steps);
        capIn.className = "bc-capIn";
        void capIn.offsetWidth;
        capIn.className = "bc-capIn inn";
      }, 300);
    };

    let lt = 0, last = 0, raf = 0, visible = false;
    const paint = () => {
      render(lt);
      const c = Math.min(3, Math.floor(lt / D));
      if (c !== shown) {
        setCap(c);
        shown = c;
      }
    };
    const frame = (now) => {
      raf = 0;
      if (!visible) return;
      lt += Math.min(1000, now - (last || now));
      if (lt >= T) lt -= T;
      last = now;
      paint();
      raf = requestAnimationFrame(frame);
    };

    // reduced motion: one still frame from step 02, no loop
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      lt = D + 4300;
      paint();
      return () => mq.removeEventListener("change", vb);
    }

    paint();
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf) {
          last = 0;
          raf = requestAnimationFrame(frame);
        }
      },
      { threshold: 0.3 }
    );
    io.observe(film);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(swap);
      mq.removeEventListener("change", vb);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return (
    <>
      <div className="bc-film2 pfl" ref={filmRef} data-words={JSON.stringify(d)} data-link={JSON.stringify(steps[1]?.link || null)} data-rv="" style={{ "--d": 240 }}>
        <div className="bc-filmCap">
          <div className="bc-capIn" ref={capRef} />
        </div>
        <div className="bc-filmScene">
          <svg ref={svgRef} viewBox="0 0 860 530" aria-hidden="true" />
        </div>
      </div>
      <ol className="bc-sr" aria-label="How it works">
        {steps.map((x, i) => (
          <li key={i}>{`${x.title}. ${x.kicker}. ${x.body}`}</li>
        ))}
      </ol>
    </>
  );
}
