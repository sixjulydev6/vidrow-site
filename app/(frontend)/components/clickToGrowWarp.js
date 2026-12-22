// The "Click to grow" warp, ported from the approved prototype (V1 Warp) with
// its timings unchanged:
//   1. launch  the button dips, a black field opens out of its icon and a
//              single square lifts off and flies to the centre
//   2. warp    the square grows, column by column, into a rising staircase
//              while pixels rush past, faster and faster
//   3. break   the stair fills in to a solid box and we fly through it
//   4. land    "Let's grow.", then on to the contact page, where the yellow
//              steps away in squares (ArrivalCurtain.jsx)
// A click or Esc skips ahead. Reduced motion gets a short fade instead.
import { ARRIVE_KEY } from "./arriveKey";

const T = { launch: 320, warp: 1000, brk: 380, land: 380 }; // ms
const ACID = "#f5fa5e";
const VIOLET = "#715be4";

// the 5 x 5 box: the staircase's squares in the order they rise, then the
// rest in the order they fill in (nearest the stair first)
const N = 5;
const GROW = [];
const FILL = [];
for (let x = 0; x < N; x++) for (let k = 0; k <= x; k++) GROW.push([x, N - 1 - k]);
for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (N - 1 - y > x) FILL.push([x, y]);
FILL.sort((a, b) => b[1] + b[0] - (a[1] + a[0]) || b[1] - a[1]);

const clamp = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const outCubic = (t) => 1 - Math.pow(1 - t, 3);
const inCubic = (t) => t * t * t;
const inOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const outBack = (t) => 1 + 2.6 * Math.pow(t - 1, 3) + 1.6 * Math.pow(t - 1, 2);

// pixels rushing towards the viewer: squares at low speed, streaks at high
function warpField(canvas) {
  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const palette = ["rgba(255,255,255,.9)", "rgba(255,255,255,.55)", "rgba(255,255,255,.3)", VIOLET, VIOLET, ACID];
  let W, H, F;
  const size = () => {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    F = Math.max(W, H) * 0.5;
  };
  size();
  const spawn = (z) => {
    // the very centre stays clear, so nothing passes through the staircase
    const a = Math.random() * Math.PI * 2;
    const r = 0.25 + Math.random() * 1.6;
    return {
      x: Math.cos(a) * r,
      y: Math.sin(a) * r,
      z: z ?? 0.15 + Math.random() * 0.85,
      s: 0.012 + Math.random() * 0.03,
      c: palette[(Math.random() * palette.length) | 0],
    };
  };
  const cells = Array.from({ length: W < 700 ? 140 : 240 }, () => spawn());
  return {
    size,
    // v: depth per second
    step(dt, v, alpha) {
      ctx.clearRect(0, 0, W, H);
      if (alpha <= 0) return;
      const trail = Math.min(0.32, v * 0.05);
      cells.forEach((q, j) => {
        q.z -= dt * v;
        if (q.z <= 0.04) {
          cells[j] = spawn(1);
          return;
        }
        const tz = Math.min(1.2, q.z + trail);
        const hx = W / 2 + (q.x / q.z) * F;
        const hy = H / 2 + (q.y / q.z) * F;
        const tx = W / 2 + (q.x / tz) * F;
        const ty = H / 2 + (q.y / tz) * F;
        const w = Math.max(1, (q.s / q.z) * F);
        ctx.globalAlpha = alpha * clamp((1 - q.z) / 0.35);
        ctx.fillStyle = ctx.strokeStyle = q.c;
        if ((hx - tx) ** 2 + (hy - ty) ** 2 < w * w) {
          ctx.fillRect(hx - w / 2, hy - w / 2, w, w);
        } else {
          ctx.lineWidth = w;
          ctx.lineCap = "square";
          ctx.beginPath();
          ctx.moveTo(tx, ty);
          ctx.lineTo(hx, hy);
          ctx.stroke();
        }
      });
    },
  };
}

let clear = null;

// takes the transition off the page, if it is on it
export function clearClickToGrow() {
  clear?.();
}

export function runClickToGrow(link) {
  if (clear) return;
  const href = link.href;
  const root = document.createElement("div");
  root.className = "c2g";
  root.setAttribute("aria-hidden", "true");

  // a head start on the page this is leading to
  const pre = document.createElement("link");
  pre.rel = "prefetch";
  pre.href = href;
  document.head.appendChild(pre);

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.classList.add("c2g--fade");
    document.body.appendChild(root);
    clear = () => {
      root.remove();
      clear = null;
    };
    requestAnimationFrame(() => root.classList.add("is-on"));
    setTimeout(() => window.location.assign(href), 220);
    return;
  }

  const icon = link.querySelector(".hx-cta-i, .hx-contact-i, .vfoot__ctaIcon") || link;
  const r = icon.getBoundingClientRect();
  root.innerHTML =
    '<div class="c2g-field"></div><canvas></canvas>' +
    `<div class="c2g-mark">${"<i></i>".repeat(N * N)}</div>` +
    '<div class="c2g-cap"><span>Taking you to your <b>next stage</b></span><span class="c2g-stage">Stage 01 / 05</span></div>' +
    '<div class="c2g-word"><strong>Let’s grow.</strong><span>Tell us where you want to be</span></div>';
  document.body.appendChild(root);

  const $ = (s) => root.querySelector(s);
  const fieldEl = $(".c2g-field");
  const mark = $(".c2g-mark");
  const cap = $(".c2g-cap");
  const stageEl = $(".c2g-stage");
  const title = $(".c2g-word strong");
  const sub = $(".c2g-word span");
  const cellAt = ([x, y]) => mark.children[y * N + x];
  const growEls = GROW.map(cellAt);
  const fillEls = FILL.map(cellAt);
  const field = warpField($("canvas"));

  const W = window.innerWidth;
  const H = window.innerHeight;
  const S1 = Math.min(230, Math.min(W, H) * 0.34);
  const cellPx = S1 / N;
  mark.style.setProperty("--s", `${S1}px`);
  // it starts with the first square (the box's bottom left) on the icon
  const s0 = (r.width * 0.55) / cellPx;
  const off = 2 * cellPx * s0;
  const from = { x: r.left + r.width / 2 + off, y: r.top + r.height / 2 - off };
  const cover = (Math.hypot(W, H) / S1) * 1.15;

  const e1 = T.launch;
  const e2 = e1 + T.warp;
  const e3 = e2 + T.brk;
  const e4 = e3 + T.land;
  const t0 = performance.now();
  let last = t0;
  let stage = 1;
  let raf = 0;
  let gone = false;

  const go = () => {
    if (gone) return;
    gone = true;
    cancelAnimationFrame(raf);
    try {
      sessionStorage.setItem(ARRIVE_KEY, "1");
    } catch {}
    window.location.assign(href);
  };
  const onKey = (e) => e.key === "Escape" && go();
  const still = (e) => e.preventDefault(); // the page behind stays put
  root.addEventListener("click", go);
  root.addEventListener("wheel", still, { passive: false });
  root.addEventListener("touchmove", still, { passive: false });
  document.addEventListener("keydown", onKey);
  window.addEventListener("resize", field.size);
  clear = () => {
    cancelAnimationFrame(raf);
    document.removeEventListener("keydown", onKey);
    window.removeEventListener("resize", field.size);
    link.classList.remove("c2g-press");
    root.remove();
    clear = null;
  };

  const frame = (now) => {
    const t = Math.max(0, now - t0);
    const dt = Math.min(0.05, Math.max(0, now - last) / 1000);
    last = now;

    // 1. launch
    const a = outCubic(clamp(t / e1));
    const ins = (edge) => `${(edge * (1 - a)).toFixed(1)}px`;
    fieldEl.style.clipPath = `inset(${ins(r.top)} ${ins(W - r.right)} ${ins(H - r.bottom)} ${ins(r.left)})`;
    link.classList.toggle("c2g-press", t < 140);
    const m = inOut(clamp(t / (e1 * 1.15)));
    let x = from.x + (W / 2 - from.x) * m;
    let y = from.y + (H / 2 - from.y) * m;
    let s = s0 + (1 - s0) * outBack(clamp(t / (e1 * 1.15)));

    // 2. warp: speed ramps up, the staircase hums and climbs
    const w = clamp((t - e1) / T.warp);
    const v = t < e1 ? 0.3 * a : 0.35 + 5.2 * inCubic(w);
    const warping = t > e1 && t < e2;
    const shake = warping ? 0.6 + 2.4 * w : 0;
    x += (Math.random() - 0.5) * shake;
    y += (Math.random() - 0.5) * shake;
    cap.style.opacity = t > e1 * 0.8 && t < e2 ? 1 : 0;
    let shown = 0;
    growEls.forEach((el, i) => {
      const p = i ? clamp((w - ((i - 1) / (growEls.length - 1)) * 0.86) / 0.1) : clamp(t / (e1 * 0.4));
      if (i && p > 0) shown = i;
      el.style.transform = `scale(${outBack(p).toFixed(3)})`;
    });
    // the newest square is violet, like the head of a rising chart
    growEls.forEach((el, i) => el.classList.toggle("tip", warping && i === shown));
    if (GROW[shown][0] + 1 !== stage) {
      stage = GROW[shown][0] + 1;
      stageEl.textContent = `Stage 0${stage} / 05`;
    }

    // 3. break
    const bk = clamp((t - e2) / T.brk);
    const close = clamp((bk - 0.15) / 0.25);
    mark.style.setProperty("--g", (0.05 * (1 - close)).toFixed(4));
    fillEls.forEach((el, i) => {
      el.style.transform = `scale(${outBack(clamp((bk - i * 0.022) / 0.16)).toFixed(3)})`;
    });
    const fly = inCubic(clamp((bk - 0.4) / 0.6));
    s *= 1 + (cover - 1) * fly;
    field.step(dt, t < e2 ? v : v * (1 + bk * 3), 1 - clamp((bk - 0.2) / 0.5));
    mark.style.transform = `translate(${(x - S1 / 2).toFixed(1)}px,${(y - S1 / 2).toFixed(1)}px) scale(${s.toFixed(4)})`;
    if (close >= 1) mark.style.background = ACID; // no hairline seams while it scales
    if (fly >= 1) root.style.background = ACID;

    // 4. land
    if (t > e3) {
      const l = outCubic(clamp((t - e3) / (T.land * 0.8)));
      title.style.opacity = l;
      title.style.transform = `translateY(${((1 - l) * 0.25).toFixed(3)}em)`;
      sub.style.opacity = clamp((t - e3 - 120) / 200);
    }
    if (t >= e4) go();
    else raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
}
