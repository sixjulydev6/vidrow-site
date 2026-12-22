// The about page's scroll story, drawn on a fixed-size stage that is scaled
// to fit the screen. Every screen is a function of its own time in ms, and the
// scroll position sets that time: scrolling plays it, scrolling back rewinds
// it. All the timings live here. Ported from the approved "About us"
// prototype: the wide stage keeps its exact positions and timings; the tall
// one is the same story laid out for phones.

// PLACEHOLDER: the prototype reads "only x%" until the real share of
// seed-stage startups reaching Series C is confirmed. Swap it in here.
const SERIES_C_SHARE = "only a few";

const PURPLE = "rgb(113,91,228)";

// ---------- layouts ----------
const WIDE = {
  w: 1440, h: 900, maxScale: 1.19444, cls: "ast-wide",
  decided: {
    tag: 150, h: 196, lines: ["Seed to Series C is where", "[[winners]] are decided."],
    box: 24, gap: 6, x: 573, y: 384, cap: 708, end: 870,
  },
  winners: { h: 391, lines: ["Winners don’t just build better Product,", "They build [[better marketing]] too."] },
  // text, first x,y, crossed-out x,y, tilt, icon colours
  chips: [
    ["Brief → wait → revise", 639, 211, 646, 247, 1, "plpp"],
    ["Find a production house", 940, 239, 939, 315, 2, "lppl"],
    ["Hire a growth team", 327, 240, 334, 315, -3, "pplp"],
    ["Run Meta ads", 109, 452, 113, 416, 2, "ppll"],
    ["Run Google ads", 1192, 472, 1208, 457, -2, "lplp"],
    ["Post daily on socials", 355, 606, 375, 538, 3, "pllp"],
    ["Sign an agency retainer", 926, 647, 913, 564, -2, "ppll"],
    ["Chase vanity metrics", 630, 723, 628, 627, -3, "plpl"],
  ],
  playbook: { h: 391, lines: ["But most startups get handed a", "generic marketing playbook."] },
  more: { h: 390, lines: ["Startups need more", "than [[traditional marketing.]]"] },
  edgy: { h: 391, lines: ["It needs to be [[fast, edgy]] and experimental."], sub: 450.36 },
  partner: {
    h: 160, lines: ["Startups need a growth partner.", "Not an agency."],
    step: 56, cell: 50, wait: 30, y: 504, boards: [439, 839], centres: [520, 920], textW: 320,
    title: 340, cap: 372, pill: 748, key: 826,
  },
  burst: { x: 720, y: 470, cell: 36 },
  built: { tag: 345, h: 389, lines: ["We built Vidrow to help founders reach", "their next fundraise milestone faster."] },
  systems: { h: 347, lines: ["We think in systems and stay", "close to revenue."], sub: 497 },
  result: { tag: 248, num: 276, h: 460, lines: ["of partnering startups successfully raise", "their next round while working with us"] },
};

const TALL = {
  w: 390, h: 660, maxScale: 1.6, cls: "ast-tall",
  decided: {
    tag: 98, h: 128, lines: ["Seed to Series C", "is where [[winners]]", "are decided."],
    box: 20, gap: 5, x: 72.5, y: 258, cap: 520, end: 640,
  },
  winners: { h: 245, lines: ["Winners don’t just", "build better Product,", "They build [[better]]", "[[marketing]] too."] },
  chips: [
    ["Brief → wait → revise", 116, 106, 112, 132, 1, "plpp"],
    ["Find a production house", 200, 156, 190, 176, 2, "lppl"],
    ["Hire a growth team", 16, 158, 24, 178, -3, "pplp"],
    ["Run Meta ads", 44, 210, 52, 222, 2, "ppll"],
    ["Run Google ads", 230, 212, 218, 224, -2, "lplp"],
    ["Post daily on socials", 18, 420, 28, 408, 3, "pllp"],
    ["Sign an agency retainer", 192, 456, 184, 438, -2, "ppll"],
    ["Chase vanity metrics", 82, 512, 88, 486, -3, "plpl"],
  ],
  playbook: { h: 279, lines: ["But most startups", "get handed a generic", "marketing playbook."] },
  more: { h: 279, lines: ["Startups need more", "than [[traditional]]", "[[marketing.]]"] },
  edgy: { h: 268, lines: ["It needs to be", "[[fast, edgy]] and", "experimental."], sub: 384 },
  partner: {
    h: 70, lines: ["Startups need a", "growth partner.", "Not an agency."],
    // no room beside a centred board for the waiting piece, so each board
    // starts `lean` px to the left and comes back to the centre as it arrives
    step: 26, cell: 23, wait: 14, y: 336, boards: [66.5, 254.5], lean: [[33, 10], [46, 0]], centres: [104, 292], textW: 172,
    title: 238, cap: 266, pill: 462, key: 526,
  },
  burst: { x: 195, y: 340, cell: 26 },
  built: { tag: 226, h: 256, lines: ["We built Vidrow to", "help founders reach", "their next fundraise", "milestone faster."] },
  systems: { h: 224, lines: ["We think in systems", "and stay close to", "revenue."], sub: 352 },
  result: { tag: 194, num: 218, h: 346, lines: ["of partnering startups", "successfully raise their", "next round while", "working with us"] },
};

// ---------- helpers ----------
const cl = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const seg = (t, at, dur) => cl((t - at) / dur);
const out = (p) => 1 - Math.pow(1 - p, 3);
const back = (p) => 1 + 2.70158 * Math.pow(p - 1, 3) + 1.70158 * Math.pow(p - 1, 2);
const lerp = (a, b, p) => a + (b - a) * p;
const px = (v) => `${v}px`;

function el(cls, parent, css, html) {
  const d = document.createElement("div");
  d.className = cls;
  if (css) Object.assign(d.style, css);
  if (html != null) d.innerHTML = html;
  parent.appendChild(d);
  return d;
}

// words rise in one by one, then the highlight wipes across; [[...]] marks it
function heading(root, top, lines, cls = "ast-h") {
  const h = el(`ast-abs ${cls}`, root, { top: px(top) });
  const words = [];
  const marks = [];
  lines.forEach((line, li) => {
    if (li) h.appendChild(document.createElement("br"));
    line.split(/(\[\[.*?\]\])/).filter(Boolean).forEach((part) => {
      const marked = part.startsWith("[[");
      let host = h;
      if (marked) {
        host = document.createElement("span");
        host.className = "ast-hl";
        h.appendChild(host);
        marks.push(host);
      }
      (marked ? part.slice(2, -2) : part).split(/(\s+)/).filter(Boolean).forEach((tok) => {
        if (/^\s+$/.test(tok)) return host.appendChild(document.createTextNode(" "));
        const w = document.createElement("span");
        w.className = "ast-w";
        w.textContent = tok;
        host.appendChild(w);
        words.push(w);
      });
    });
  });
  return (t, d0 = 0, markAt = d0 + words.length * 55 + 250) => {
    words.forEach((w, i) => {
      const p = out(seg(t, d0 + i * 55, 480));
      w.style.opacity = p;
      w.style.transform = `translateY(${(1 - p) * 26}px)`;
    });
    const m = out(seg(t, markAt, 520));
    marks.forEach((s) => (s.style.backgroundSize = `${m * 100}% 100%`));
  };
}

function tag(root, top, text, kind = "") {
  const t = el(`ast-tag ${kind}`, el("ast-abs ast-row", root, { top: px(top) }));
  t.textContent = text;
  return (tm) => {
    const p = seg(tm, 0, 380);
    t.style.opacity = cl(p * 2);
    t.style.transform = `scale(${0.6 + 0.4 * back(p)})`;
  };
}

function rise(node, p, dist) {
  node.style.opacity = p;
  node.style.transform = `translateY(${(1 - p) * dist}px)`;
}

function chips(root, L) {
  return L.chips.map(([text, x2, y2, x3, y3, tilt, colours]) => {
    const c = el("ast-abs ast-chip", root);
    const icon = el("ast-ic", c, null, [...colours].map((k) => `<b class="${k}"></b>`).join(""));
    const tx = el("ast-tx", c);
    tx.textContent = text;
    return { c, icon, strike: el("ast-strike", tx), x2, y2, x3, y3, tilt };
  });
}

// ---------- screens: each takes its stage and returns render(ms, clock) ------
// (the clock is only for what idles while the page is still)

// 100 startups fill in; most fade out through uneven greys, the few left stay
// purple, and the second half of the sentence takes the place of the first
function decided(root, L) {
  const D = L.decided;
  const tg = tag(root, D.tag, "About Us");
  const h = heading(root, D.h, D.lines);
  const KEEP = new Set([12, 27, 34, 51, 68, 75, 82]);
  const grid = el("ast-abs", root, { left: px(D.x), top: px(D.y) });
  // seeded, so the boxes drop out in the same order every time
  let seed = 7122026;
  const rnd = () => (seed = (seed * 1664525 + 1013904223) % 4294967296) / 4294967296;
  const cells = Array.from({ length: 100 }, (_, i) => {
    const step = D.box + D.gap;
    const c = el("ast-g", grid, {
      left: px((i % 10) * step), top: px(Math.floor(i / 10) * step), width: px(D.box), height: px(D.box),
    });
    return { c, keep: KEEP.has(i), fadeAt: 2200 + rnd() * 900 };
  });
  const cap = el("ast-abs ast-cap ast-swap", root, { top: px(D.cap) },
    `<span>100 startups raise a Seed round,</span><span>but <b>${SERIES_C_SHARE}</b> reach Series C.</span>`);
  const [c1, c2] = cap.children;
  const cue = el("ast-abs ast-cue", root, null, "SCROLL<i></i>");
  const dot = cue.querySelector("i");
  const GREY = [128, 127, 132];
  const LIGHT = [238, 237, 243];
  const mix = (p) => `rgb(${GREY.map((v, k) => Math.round(v + (LIGHT[k] - v) * p)).join(",")})`;
  return (t, now) => {
    tg(t);
    h(t, 200, 1000);
    cells.forEach((k, i) => {
      const p = seg(t, 900 + i * 6, 320);
      let s = 0.4 + 0.6 * back(p);
      let bg = PURPLE;
      if (k.keep) s *= 1 + 0.25 * Math.sin(Math.PI * seg(t, 3750, 420));
      else {
        const f = seg(t, k.fadeAt, 900);
        if (f > 0) bg = mix(f);
        s *= 1 - 0.14 * Math.sin(Math.PI * seg(t, k.fadeAt, 240));
      }
      k.c.style.opacity = p > 0 ? 1 : 0;
      k.c.style.background = bg;
      k.c.style.transform = `scale(${s})`;
    });
    rise(c1, out(seg(t, 1250, 400)), 10);
    if (t > 3450) c1.style.opacity = 1 - seg(t, 3450, 250);
    rise(c2, out(seg(t, 3700, 400)), 10);
    cue.style.opacity = seg(t, 1600, 500);
    dot.style.transform = `translateY(${Math.sin(now / 260) * 4}px)`;
  };
}

function winners(root, L) {
  const h = heading(root, L.winners.h, L.winners.lines);
  return (t) => h(t);
}

// the generic playbook drops in around the line
function playbook(root, L) {
  const cs = chips(root, L);
  const h = heading(root, L.playbook.h, L.playbook.lines);
  return (t, now) => {
    h(t);
    cs.forEach((k, i) => {
      const p = seg(t, 500 + i * 90, 520);
      const bob = Math.sin((now + i * 400) / 700) * 3 * seg(t, 1400, 400);
      k.c.style.opacity = cl(p * 2);
      k.c.style.transform = `translate(${k.x2}px, ${k.y2 - 30 * (1 - back(p)) + bob}px) rotate(${k.tilt}deg)`;
    });
  };
}

// the same chips close in, grey out and get struck through
function more(root, L) {
  const cs = chips(root, L);
  const h = heading(root, L.more.h, L.more.lines);
  return (t) => {
    h(t, 250);
    const p = out(seg(t, 0, 800));
    cs.forEach((k, i) => {
      const g = seg(t, 450 + i * 50, 450);
      k.c.style.opacity = lerp(1, 0.62, g);
      k.c.style.transform = `translate(${lerp(k.x2, k.x3, p)}px, ${lerp(k.y2, k.y3, p)}px) rotate(${k.tilt}deg) scale(${lerp(1, 0.88, p)})`;
      k.c.style.color = g > 0.5 ? "#A6A4B2" : "";
      k.icon.style.filter = `grayscale(${g})`;
      k.icon.style.opacity = lerp(1, 0.45, g);
      k.strike.style.transform = `scaleX(${out(seg(t, 900 + i * 70, 380))})`;
    });
  };
}

function edgy(root, L) {
  const h = heading(root, L.edgy.h, L.edgy.lines);
  const sub = el("ast-abs ast-sub24", root, { top: px(L.edgy.sub) }, "Not slow, expensive and conservative.");
  return (t) => {
    h(t, 0, 800);
    rise(sub, out(seg(t, 1250, 600)), 14);
  };
}

// two rounds: the startup's gap changes shape, the agency brings the same
// 2 x 3 box and sticks both times, the growth partner reshapes and slides in
function partner(root, L) {
  const P = L.partner;
  const h = heading(root, P.h, P.lines);
  const ST = P.step;
  const half = P.cell / 2;
  const k0 = ST / 56; // the small nudges below are drawn for a 56px step
  const boxCx = (ST + P.cell) / 2;
  const boxCy = (2 * ST + P.cell) / 2;
  const R2 = 3700; // round two starts
  const ST_A = [[0, 0], [1, 0], [0, 1], [0, 2], [0, 3], [1, 3]];
  const ST_B = [[0, 0], [1, 1], [0, 1], [0, 2], [0, 3], [1, 2]];
  const GAP_A = [[2, 0], [1, 1], [2, 1], [1, 2], [2, 2], [2, 3]];
  const GAP_B = [[2, 0], [1, 0], [2, 1], [1, 3], [2, 2], [2, 3]];
  const LOGO = [[0, 0], [1, 0], [2, 0], [1, 1], [2, 1], [2, 2]];
  const BOX = [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2]];
  const PILL = [["× Doesn’t fit", "✓ Fits"], ["× Still doesn’t fit", "✓ Fits again"]];
  const size = { width: px(P.cell), height: px(P.cell) };
  const cols = P.boards.map((bx, i) => {
    const text = { left: px(P.centres[i] - P.textW / 2), width: px(P.textW) };
    const title = el("ast-abs ast-ctitle", root, { ...text, top: px(P.title) },
      `<span class="ast-sw ${i ? "l" : "g"}"></span>${i ? "Growth partner" : "Agency"}`);
    const cap = el("ast-abs ast-ccap", root, { ...text, top: px(P.cap) },
      i ? "Changes shape to fit you." : "Brings the same box every time.");
    const board = el("ast-abs", root, { left: px(bx), top: px(P.y) });
    const cells = ST_A.map(() => el("ast-abs ast-c", board, { ...size, zIndex: 1 }));
    const slots = GAP_A.map(() => el("ast-abs ast-s", board, size));
    const status = el("ast-abs ast-status", root, { ...text, top: px(P.pill) });
    const pill = el(`ast-pill ${i ? "ok" : "no"}`, status);
    const sq = LOGO.map(() => el(`ast-abs ast-q ${i ? "l" : "g"}`, root, size));
    // what the squares stand for, one label under each column
    const key = el("ast-abs ast-key", root, { ...text, top: px(P.key) },
      i ? "<span><b class=\"dash\"></b>What it needs</span>" : "<span><b></b>Startup</span>");
    return { bx, board, title, cap, cells, slots, status, pill, sq, key };
  });
  let round = -1;
  return (t) => {
    h(t);
    const cp = out(seg(t, 500, 500));
    const kp = out(seg(t, 1150, 400));
    const appear = seg(t, 1400, 320);
    const grow = 0.5 + 0.5 * back(appear);
    const morph = out(seg(t, R2 + 400, 450));
    const rd = t < R2 + 200 ? 0 : 1;
    if (rd !== round) {
      round = rd;
      cols.forEach((c, i) => (c.pill.textContent = PILL[rd][i]));
    }
    cols.forEach((col, i) => {
      const inA = out(seg(t, 1700, 500)) * (1 - out(seg(t, R2, 400))) + out(seg(t, R2 + 900, 500));
      const inP = out(seg(t, 2450, 450)) * (1 - out(seg(t, R2, 400))) + out(seg(t, R2 + 1650, 450));
      const lean = P.lean ? lerp(...P.lean[i], i ? inP : inA) : 0;
      const bx = col.bx - lean;
      col.board.style.transform = `translateX(${-lean}px)`;
      col.title.style.opacity = cp;
      col.cap.style.opacity = cp;
      col.key.style.opacity = kp;
      col.cells.forEach((c, k) => {
        const p = seg(t, 800 + k * 50, 280);
        const x = lerp(ST_A[k][0], ST_B[k][0], morph) * ST;
        const y = lerp(ST_A[k][1], ST_B[k][1], morph) * ST;
        c.style.opacity = p;
        c.style.transform = `translate(${x}px, ${y}px) scale(${0.4 + 0.6 * back(p)})`;
      });
      const sp = seg(t, 1150, 300);
      col.slots.forEach((s, k) => {
        const x = lerp(GAP_A[k][0], GAP_B[k][0], morph) * ST;
        const y = lerp(GAP_A[k][1], GAP_B[k][1], morph) * ST;
        s.style.opacity = sp;
        s.style.transform = `translate(${x}px, ${y}px)`;
      });
      const sx = bx + 3 * ST + P.wait; // pieces wait just right of the board
      let pin1, pin2;
      if (i === 0) {
        const m = inA;
        const ox = lerp(sx, bx + 2 * ST - 10 * k0, m);
        const oy = lerp(P.y, P.y + 6 * k0, m);
        let rot = lerp(0, -10, m);
        [2200, R2 + 1400].forEach((at) => {
          const w = seg(t, at, 380);
          if (w > 0 && w < 1) rot += Math.sin(w * Math.PI * 3) * 4 * (1 - w);
        });
        const a = (rot * Math.PI) / 180;
        const ca = Math.cos(a);
        const sa = Math.sin(a);
        col.sq.forEach((s, k) => {
          const lx = BOX[k][0] * ST + half - boxCx;
          const ly = BOX[k][1] * ST + half - boxCy;
          const x = ox + boxCx + lx * ca - ly * sa - half;
          const y = oy + boxCy + lx * sa + ly * ca - half;
          s.style.opacity = cl(appear * 2);
          s.style.transform = `translate(${x}px, ${y}px) rotate(${rot}deg) scale(${grow})`;
        });
        pin1 = 2500;
        pin2 = R2 + 1700;
      } else {
        const slide = inP;
        col.sq.forEach((s, k) => {
          const mA = back(seg(t, 1700 + k * 60, 450));
          const mB = back(seg(t, R2 + 900 + k * 60, 450));
          const lx = lerp(lerp(LOGO[k][0], GAP_A[k][0] - 1, mA), GAP_B[k][0] - 1, mB);
          const ly = lerp(lerp(LOGO[k][1], GAP_A[k][1], mA), GAP_B[k][1], mB);
          const x = sx + lx * ST - (sx - bx - ST) * slide;
          s.style.opacity = cl(appear * 2);
          s.style.transform = `translate(${x}px, ${P.y + ly * ST}px) scale(${grow})`;
        });
        pin1 = 2950;
        pin2 = R2 + 2150;
      }
      const pp = rd ? seg(t, pin2, 300) : seg(t, pin1, 300) * (1 - seg(t, R2, 200));
      col.status.style.opacity = pp;
      col.pill.style.transform = `scale(${0.85 + 0.15 * back(pp)})`;
    });
  };
}

// lime squares grow out from the logo until they fill the whole screen
// (the canvas covers the screen, not just the stage)
function burst(root, L, view) {
  const { x: CX, y: CY, cell: C } = L.burst;
  const cv = document.createElement("canvas");
  cv.className = "ast-burst";
  root.parentNode.insertBefore(cv, root);
  const ctx = cv.getContext("2d");
  const logo = el("ast-abs ast-logo", root, { left: px(CX - 38), top: px(CY - 38) },
    [["V", 0, 0], ["I", 1, 0], ["D", 2, 0], ["R", 1, 1], ["O", 2, 1], ["W", 2, 2]]
      .map(([ch, c, r]) => `<i style="left:${c * 26}px;top:${r * 26}px">${ch}</i>`).join(""));
  let cells = [];
  let far = 1;
  let drawnFor = "";
  let lastR = null;
  const layout = () => {
    const k = view.dpr * view.s;
    cv.width = Math.round(view.w * view.dpr);
    cv.height = Math.round(view.h * view.dpr);
    ctx.setTransform(k, 0, 0, k, view.x * view.dpr, view.y * view.dpr);
    const x0 = -view.x / view.s, y0 = -view.y / view.s;
    const x1 = x0 + view.w / view.s, y1 = y0 + view.h / view.s;
    far = Math.hypot(Math.max(CX - x0, x1 - CX), Math.max(CY - y0, y1 - CY));
    cells = [];
    for (let gx = CX - C * Math.ceil((CX - x0) / C); gx < x1 + C; gx += C)
      for (let gy = CY - C * Math.ceil((CY - y0) / C); gy < y1 + C; gy += C)
        cells.push([gx, gy, Math.hypot(gx - CX, gy - CY)]);
    lastR = null;
    return [x0, y0, x1 - x0, y1 - y0];
  };
  let rect;
  return (t) => {
    const key = [view.w, view.h, view.s, view.dpr].join();
    if (key !== drawnFor) {
      drawnFor = key;
      rect = layout();
    }
    const lp = seg(t, 0, 420);
    logo.style.opacity = cl(lp * 2);
    logo.style.transform = `scale(${0.5 + 0.5 * back(lp)})`;
    // 1120 and 220 are drawn for the 1440 x 900 stage, 860 from logo to corner
    const u = far / 860;
    const r = lerp(-60 * u, 1120 * u, Math.pow(seg(t, 350, 2000), 1.6));
    if (lastR !== null && Math.abs(r - lastR) < 0.5) return;
    lastR = r;
    ctx.clearRect(...rect);
    ctx.fillStyle = "#F5FA5E";
    for (const [x, y, d] of cells) {
      const s = d <= r ? 1 : cl(1 - (d - r) / (220 * u));
      if (s < 0.06) continue;
      const z = (C - 2) * s;
      ctx.fillRect(x - z / 2, y - z / 2, z, z);
    }
  };
}

function built(root, L) {
  const tg = tag(root, L.built.tag, "Vidrow", "dark");
  const h = heading(root, L.built.h, L.built.lines);
  return (t) => {
    tg(t);
    h(t, 200);
  };
}

function systems(root, L) {
  const h = heading(root, L.systems.h, L.systems.lines);
  const sub = el("ast-abs ast-sub18", root, { top: px(L.systems.sub) },
    "We measure what investors measure, <br>and make sure you hit your <b>next fundraise goal months early</b>.");
  return (t) => {
    h(t);
    rise(sub, out(seg(t, 900, 600)), 12);
  };
}

function result(root, L) {
  const tg = tag(root, L.result.tag, "Result", "darkw");
  const n = el("ast-abs ast-num", root, { top: px(L.result.num) });
  const h = heading(root, L.result.h, L.result.lines, "ast-h35");
  return (t) => {
    tg(t);
    const text = `${Math.round(90 * out(seg(t, 200, 1500)))}%`;
    if (n.textContent !== text) n.textContent = text;
    n.style.opacity = seg(t, 200, 300);
    h(t, 1100);
  };
}

// screen, background, how long its animation is (ms), and how much scroll it
// gets (in screen heights)
const STORY = [
  [decided, "", 4170, 1.3], [winners, "", 1350, 0.7], [playbook, "", 1800, 0.8], [more, "", 1800, 0.8],
  [edgy, "", 1850, 0.8], [partner, "", 6150, 2], [burst, "", 2350, 0.8], [built, "lime", 1400, 0.8],
  [systems, "lime", 1500, 0.8], [result, "lime", 2200, 0.9],
];
const LAST = STORY.length - 1;
const LENGTH = STORY.reduce((n, [, , , w]) => n + w, 0);
// the height of the track, in screens: the scroll above plus the pinned screen
export const TRACK_SCREENS = Math.round((LENGTH + 1) * 100) / 100;

const PLAY = 0.8; // a screen plays over this much of its scroll, then holds to be read
const INTRO = 2150; // the first screen opens by itself up to here; scroll does the rest
const FADE = 380; // ms a screen takes to cover the one before
const MAX_SPEED = 3.5; // a fast scroll can't play the story faster than this,
const CATCH_UP = 1500; // unless it is so far ahead that catching up would drag (ms)

// where each screen starts, in scroll (0 to 1) and on the story's clock (ms)
const AT = [];
STORY.reduce(([y, ms], [, , dur, w]) => {
  AT.push({ y: y / LENGTH, w: w / LENGTH, ms, dur, done: (y + w * PLAY) / LENGTH });
  return [y + w, ms + dur];
}, [0, 0]);

const screenAt = (key, v) => {
  let i = LAST;
  while (i > 0 && v < AT[i][key]) i--;
  return i;
};
const storyTime = (y) => {
  const i = screenAt("y", y);
  const from = i ? 0 : INTRO;
  return AT[i].ms + from + (AT[i].dur - from) * cl((y - AT[i].y) / (AT[i].w * PLAY));
};

// ---------- engine ----------
export function mountAboutStory({ track, pin, area, host, progress }) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const view = { w: 0, h: 0, x: 0, y: 0, s: 1, dpr: 1 };
  let L = null;
  let screens = [];
  let at = null; // where the story is, in ms; it follows the scroll
  let last = 0;
  let raf = 0;
  let onScreen = true;
  let dead = false;

  function build() {
    host.replaceChildren();
    screens = STORY.map(([make, bg], i) => {
      const root = el(`ast-scr ${bg}`, host);
      root.hidden = true;
      root.style.zIndex = i + 1;
      const stage = el(`ast-stage ${L.cls}`, root, { width: px(L.w), height: px(L.h) });
      return { root, stage, render: make(stage, L, view) };
    });
  }

  function fit() {
    const w = area.clientWidth;
    const h = area.clientHeight;
    if (!w || !h) return;
    const next = w < h ? TALL : WIDE;
    const swapped = next !== L;
    L = next;
    view.w = pin.clientWidth;
    view.h = pin.clientHeight;
    view.dpr = Math.min(window.devicePixelRatio || 1, 2);
    view.s = Math.min(w / L.w, h / L.h, L.maxScale);
    view.x = (w - L.w * view.s) / 2;
    view.y = (h - L.h * view.s) / 2;
    if (swapped) build();
    screens.forEach((s, i) => {
      let { x, y, s: k } = view;
      // the first screen shares the page top with the fixed bar: on short
      // screens it shrinks and drops to clear it
      const top = (document.querySelector(".hx-bar")?.offsetHeight || 0) + 8;
      const from = L.decided.tag - 8;
      if (i === 0 && y + from * k < top) {
        k = Math.min(k, (h - top) / (L.decided.end - from));
        x = (w - L.w * k) / 2;
        y = top - from * k;
      }
      s.stage.style.transform = `translate(${x}px, ${y}px) scale(${k})`;
    });
    // opened at the top, the first screen plays its opening; opened further
    // down, the story is already there
    if (at === null) at = scrolled() > 2 ? storyTime(scrollShare()) : 0;
    draw(performance.now());
  }

  const room = () => track.offsetHeight - pin.offsetHeight;
  const scrolled = () => -track.getBoundingClientRect().top;
  const scrollShare = () => cl(scrolled() / room());

  function draw(now) {
    const i = reduce ? screenAt("y", scrollShare()) : screenAt("ms", at);
    const t = reduce ? AT[i].dur : Math.min(at - AT[i].ms, AT[i].dur);
    // a screen fades in over the finished one before it, so it is never blank
    const cover = reduce || !i ? 1 : out(seg(t, 0, FADE));
    screens.forEach((s, k) => {
      const show = k === i || (k === i - 1 && cover < 1);
      if (s.root.hidden === show) s.root.hidden = !show;
      if (!show) return;
      s.root.style.opacity = k === i ? cover : 1;
      s.render(k === i ? t : AT[k].dur, reduce ? 0 : now);
    });
    progress.style.transform = `scaleX(${(i + t / AT[i].dur) / STORY.length})`;
  }

  function frame(now) {
    raf = 0;
    const dt = Math.min(now - last, 50);
    last = now;
    if (at !== null) {
      const to = storyTime(scrollShare());
      const gap = to - at;
      const speed = Math.max(gap < 0 ? 2 * MAX_SPEED : MAX_SPEED, Math.abs(gap) / CATCH_UP);
      let step = Math.min(Math.abs(gap) * (1 - Math.exp(-dt / 70)), dt * speed);
      // the opening runs at its own pace until the page is scrolled
      if (at < INTRO && gap > 0) step = Math.min(gap, dt * (to > INTRO ? MAX_SPEED : 1));
      at = Math.abs(gap) < 1 ? to : at + Math.sign(gap) * step;
      draw(now);
    }
    wake();
  }
  // the story only draws while it is on screen
  function wake() {
    if (!raf && onScreen && !dead) raf = requestAnimationFrame(frame);
  }

  // the line steps aside once the story starts to scroll away
  const onScroll = () => progress.classList.toggle("is-leaving", pin.getBoundingClientRect().top < -2);

  // touch: the finger moves the story and a flick carries it on, but one swipe
  // goes no further than the next finished screen, so a fast flick can't run
  // past the story. Swiping on from the last screen, or back from the first,
  // scrolls the page as usual
  const GLIDE = 325; // ms, how slowly a flick dies down
  let swipe = null;
  let glide = 0;
  const go = (y) =>
    window.scrollTo({ top: track.getBoundingClientRect().top + window.scrollY + y, behavior: "instant" });
  const stops = () => [0, ...AT.map((a) => a.done * room())];
  const onTouchStart = (e) => {
    cancelAnimationFrame(glide);
    const y = scrolled();
    const pinned = y >= -2 && y <= room() + 2;
    const finger = e.touches[0].clientY;
    swipe = e.touches.length === 1 && pinned && at !== null
      ? { finger, y, to: y, mine: null, trail: [[e.timeStamp, finger]] } : null;
  };
  const onTouchMove = (e) => {
    if (!swipe) return;
    if (e.touches.length > 1) return void (swipe = null);
    const finger = e.touches[0].clientY;
    const dy = swipe.finger - finger;
    if (swipe.mine === null) {
      if (!dy) return;
      const all = stops();
      swipe.max = all.find((v) => v > swipe.y + 4);
      swipe.min = all.findLast((v) => v < swipe.y - 4);
      swipe.mine = e.cancelable && (dy > 0 ? swipe.max : swipe.min) !== undefined;
      swipe.max ??= swipe.y;
      swipe.min ??= swipe.y;
    }
    if (!swipe.mine) return void (swipe = null);
    if (e.cancelable) e.preventDefault();
    swipe.trail = [...swipe.trail.filter(([t]) => e.timeStamp - t < 100), [e.timeStamp, finger]];
    swipe.to = Math.max(swipe.min, Math.min(swipe.max, swipe.y + dy));
    go(swipe.to);
  };
  const onTouchEnd = (e) => {
    const s = swipe;
    swipe = null;
    if (!s?.mine) return;
    const [t0, y0] = s.trail[0];
    const [t1, y1] = s.trail[s.trail.length - 1];
    // a finger that rested before lifting is not a flick
    if (t1 - t0 < 8 || e.timeStamp - t1 > 80) return;
    const reach = ((y0 - y1) / (t1 - t0)) * GLIDE;
    const start = performance.now();
    const run = (now) => {
      const p = 1 - Math.exp(-Math.max(0, now - start) / GLIDE);
      const y = s.to + reach * p;
      go(Math.max(s.min, Math.min(s.max, y)));
      if (y > s.min && y < s.max && p < 0.995) glide = requestAnimationFrame(run);
    };
    glide = requestAnimationFrame(run);
  };

  const ro = new ResizeObserver(fit);
  const io = new IntersectionObserver(([e]) => {
    // back on screen after being away: pick up where the scroll is
    if (e.isIntersecting && !onScreen && at !== null) at = storyTime(scrollShare());
    onScreen = e.isIntersecting;
    wake();
  });

  // wait for the display font (but not for long), so no word changes face mid-rise
  let started = false;
  const start = () => {
    if (started || dead) return;
    started = true;
    last = performance.now();
    fit();
    ro.observe(area);
    ro.observe(pin);
    io.observe(track);
    window.addEventListener("scroll", onScroll, { passive: true });
    pin.addEventListener("touchstart", onTouchStart, { passive: true });
    pin.addEventListener("touchmove", onTouchMove, { passive: false });
    pin.addEventListener("touchend", onTouchEnd, { passive: true });
    pin.addEventListener("touchcancel", onTouchEnd, { passive: true });
    wake();
  };
  document.fonts?.load('400 56px "Stack Sans Notch"').then(start, start);
  const timer = setTimeout(start, 1200);

  return () => {
    dead = true;
    clearTimeout(timer);
    cancelAnimationFrame(raf);
    cancelAnimationFrame(glide);
    ro.disconnect();
    io.disconnect();
    window.removeEventListener("scroll", onScroll);
    pin.removeEventListener("touchstart", onTouchStart);
    pin.removeEventListener("touchmove", onTouchMove);
    pin.removeEventListener("touchend", onTouchEnd);
    pin.removeEventListener("touchcancel", onTouchEnd);
    host.replaceChildren();
  };
}
