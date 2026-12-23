"use client";

import { useEffect } from "react";
import { pinScene, plain, all, clamp } from "./phoneScene";

// Brand Campaigns on phones (700px and below), from the mobile design. Works
// on the page's own markup once it is in place; nothing runs on wider screens.
// The layout is in services/brand-campaigns/bc-phone.css.
//  - Make + amplify: the film is made, social spreads it, paid pushes it. One
//    step at a time, pinned; each step has its own clock and always finishes.
//  - Our Process: message, face, idea, shoot, reel, redrawn upright as one
//    film; each step hands its piece to the next.
//  - Product first: the black highlight waits until the sentence is well
//    inside the screen.
const D = "/bc-film/v2/", INK = "#121212", ACID = "#f5fa5e", VIO = "#715be4";

/* ---------------- Make + amplify ---------------- */
function trip(phone, calm) {
  const flow = document.querySelector(".bc-amp .bc-flow"), stages = all(".bc-amp .bc-stage");
  if (!flow) return null;
  const steps = all(".bc-step", flow), names = stages.map((s) => plain(s.querySelector("span")));
  const words = steps.map((s, i) => {
    const l = s.querySelector(".bc-stepLabel"), n = plain(l && l.querySelector("b"));
    return [n, names[i] || "", plain(l).slice(n.length).trim(), ""];
  });
  const wrap = document.createElement("div");
  wrap.className = "m-trip";
  wrap.innerHTML = '<div class="m-tripS"></div><div class="m-reach"><i><b></b></i></div>';
  const reach = wrap.querySelector(".m-reach"), bar = reach.querySelector("b");
  const FILL = stages.map((s) => {
    const b = s.querySelector(".bc-track b");
    return b ? b.style.getPropertyValue("--fill") : "0%";
  });
  const TAKE = [[".bc-film", ".bc-formats"], [".bc-phones"], [".bc-ads"]], END = [2300, 2500, 2300];
  const legs = steps.map((s, i) => {
    const leg = document.createElement("div");
    leg.className = "m-leg";
    (TAKE[i] || []).forEach((q) => {
      const el = s.querySelector(q);
      if (el) leg.appendChild(el.cloneNode(true));
    });
    all("img", leg).forEach((im) => {
      im.removeAttribute("loading");
      im.alt = "";
    });
    return wrap.querySelector(".m-tripS").appendChild(leg);
  });
  const parts = [
    [[legs[0].querySelector(".bc-film"), 60]].concat(all(".bc-formats li", legs[0]).map((l, k) => [l, 700 + k * 260])),
    all(".bc-phone", legs[1]).map((l, k) => [l, [380, 60, 700][k]]),
    all(".bc-ad", legs[2]).map((l, k) => [l, 60 + k * 700]),
  ].map((list) => list.filter((e) => e[0]));
  parts.forEach((ps) => ps.forEach((e) => e[0].classList.add("a")));
  const liked = all(".bc-phone", legs[1]), press = legs[2] && legs[2].querySelector(".bc-adFoot b");
  let step = -1, t = 0;
  const paint = () => {
    parts[step].forEach(([el, at]) => el.classList.toggle("on", t >= at));
    if (step === 1) liked.forEach((l, k) => l.classList.toggle("liked", t >= [1700, 1450, 1950][k]));
    if (step === 2 && press) press.classList.toggle("on", t >= 1500);
  };
  return pinScene({
    name: "trip",
    words,
    after: flow,
    art: wrap,
    phone,
    draw(s, before, part, ms) {
      if (!legs[s]) return;
      if (s !== step) {
        const back = s < step || calm.matches;
        step = s;
        t = 0;
        legs[s].classList.remove("is-play");
        paint();
        void legs[s].offsetWidth; // start clean, without fading old parts out
        legs.forEach((l, k) => l.classList.toggle("is-act", k === s));
        legs[s].classList.add("is-play");
        bar.style.width = FILL[s];
        reach.classList.toggle("is-full", s === 2);
        if (back) t = END[s];
      }
      t = Math.min(END[s], Math.max(t + ms, part * 1.15 * END[s]));
      paint();
    },
  });
}

/* ---------------- Our Process ---------------- */
function film(phone, calm) {
  const live = document.querySelector(".bc-process .bc-film2");
  if (!live) return null;
  const words = all(".bc-process .bc-sr li").map((li) => {
    const m = plain(li).match(/^(\d+) (.+?)\. (.+)$/);
    return m ? [m[1], "", m[2], m[3]] : ["", "", plain(li), ""];
  });
  const seg = (t, a, d) => clamp((t - a) / d), eo = (p) => 1 - Math.pow(1 - p, 3), ei = (p) => p * p * p;
  const eio = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2), lerp = (a, b, p) => a + (b - a) * p;
  const kf = (t, K) => {
    if (t <= K[0][0]) return K[0][1];
    for (let i = 1; i < K.length; i++)
      if (t <= K[i][0]) {
        const p = eio((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])), b = K[i][1];
        return K[i - 1][1].map((v, j) => lerp(v, b[j], p));
      }
    return K[K.length - 1][1];
  };
  const mix = (a, b, p) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], p))).join(",")})`;
  const A = (el, o) => { for (const k in o) el.setAttribute(k, typeof o[k] === "number" ? o[k].toFixed(2) : o[k]); };
  const op = (el, o) => { el.style.opacity = clamp(o).toFixed(3); };
  const put = (el, x, y, s, o, r) => {
    el.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})${r ? ` rotate(${r})` : ""} scale(${Math.max(0.001, s).toFixed(4)})`);
    op(el, o);
  };
  const HEART = "M6 10.6L1.2 5.9C-.4 4.2 0 1.4 2.2.6 3.7 0 5.2.6 6 1.9 6.8.6 8.3 0 9.8.6 12 1.4 12.4 4.2 10.8 5.9Z";
  const check = (c) => `<path d="M-4.5 .5L-1.5 3.5L4.5 -3.5" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="square"/>`;
  const SKO = [[0, 0], [0, 0], [0, -7], [-8, 0]];
  const SK = [
    "M11 20a5 5 0 1 0 10 0a5 5 0 1 0-10 0|M16 25V38M16 29L10 34M16 29L22 34M16 38L11 47M16 38L21 47|M30 10H72V30H44L38 36V30H30Z",
    "M22 12H62V40H22Z|M34 40L30 48M50 40L54 48|M30 20H46M30 27H54",
    "M10 41H74|M18 41V33H30L36 25H52L58 33H66V41|M24 41a4 4 0 1 0 8 0M52 41a4 4 0 1 0 8 0",
    "M34 8H50V48H34Z|M39 42H45|M61 26L56 21A3 3 0 0 1 61 17A3 3 0 0 1 66 21Z",
  ];
  const SH = [["shot_10", 0.52, 0.4], ["shot_18", 0.53, 0.36], ["shot_24", 0.45, 0.36], ["shot_1", 0.45, 0.36]];
  // frames are 1440 x 809; subtitles in the bottom 13% and the logo top right are kept out of every crop
  const cover = (el, X, Y, w, h, S, z) => {
    const a = w / h, ch = Math.min(809 * 0.87, (1440 * 0.86) / a) / (z || 1), cw = ch * a, k = w / cw;
    const cx = clamp(S[1] * 1440 - cw / 2, 0, 1440 * 0.86 - cw), cy = clamp(S[2] * 809 - ch / 2, 0, 809 * 0.87 - ch);
    A(el, { x: X - cx * k, y: Y - cy * k, width: 1440 * k, height: 809 * k });
  };
  const MV = [0.35, 0.55, 0.25, 0.95, 0.45, 0.3], FK = ["a", "c2", "b", "d2", "e"], VC = [3, 5, 9, 4, 2];
  const N6 = [0, 1, 2, 3, 4, 5], N5 = [0, 1, 2, 3, 4], N4 = [0, 1, 2, 3];
  const NT = [[-1, 0, "Creator"], [-1, 1, "Meme page"], [1, 0, "Creator"], [1, 1, "Meme page"]]; // side, row (0 phone, 1 post)
  const CL = [[0, 90, VIO], [94, 70, ACID], [168, 110, "#9482f0"], [282, 60, INK], [346, 120, VIO], [470, 90, ACID]], TK = 320 / 560;
  const votes = [];
  for (let k = 0, n = 0; k < 9; k++) VC.forEach((c, row) => { if (k < c) votes.push({ row, k, n: n++ }); });
  const T = 'font-weight="600" text-anchor="middle"';

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "m-film");
  let h = '<defs><clipPath id="bfvc"><rect id="bfvcR"/></clipPath><clipPath id="bfnP"><rect x="-38" y="-71" width="76" height="142" rx="11"/></clipPath><clipPath id="bfnQ"><rect x="-49" y="-30" width="98" height="79"/></clipPath></defs>';
  N4.forEach((j) => { h += `<path id="bfln${j}" pathLength="1" fill="none" stroke="#9482f0" stroke-width="2" stroke-dasharray="1"/>`; });
  votes.forEach((v, i) => { h += `<rect id="bfvt${i}" fill="${v.row === 2 ? VIO : "#bdbbc9"}"/>`; });
  N4.forEach((j) => {
    h +=
      `<g id="bfb${j}"><g id="bfbf${j}"><rect x="-115" y="-75" width="230" height="150" rx="2" fill="#fff" stroke="#dadada" stroke-width="2"/><g transform="translate(${-115 + SKO[j][0] * 2.738} ${-75 + SKO[j][1] * 2.738}) scale(2.738)" fill="none" stroke="#a09eb0" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">` +
      SK[j].split("|").map((d) => `<path class="bfsk" data-b="${j}" pathLength="1" stroke-dasharray="1" d="${d}"/>`).join("") +
      "</g></g>";
    if (j === 1)
      h += `<g id="bfbb"><rect x="-115" y="-75" width="230" height="150" rx="2" fill="${ACID}" stroke="${INK}" stroke-width="2"/><g transform="translate(85 -28)"><path d="M4 -22L-14 4H-1L-5 22L14 -5H1Z" fill="${INK}"/><g id="bfrays" stroke="${INK}" stroke-width="3" stroke-linecap="square"><path d="M0 -38V-31M0 31V38M-38 0H-31M31 0H38M-27 -27L-22 -22M27 -27L22 -22M-27 27L-22 22M27 27L22 22"/></g></g></g>`;
    h += "</g>";
  });
  // message cards: the fourth wins and travels on
  N6.forEach((i) => {
    h +=
      `<g id="bfm${i}"><clipPath id="bfmc${i}"><rect id="bfmr${i}" x="-122" y="-30" width="0" height="60"/></clipPath><g clip-path="url(#bfmc${i})"><rect x="-120" y="-28" width="240" height="56" rx="2" fill="#fff" stroke="#dadada" stroke-width="1.5"/><rect x="-106" y="-12" width="24" height="24" rx="2" fill="#eeedf3"/><text x="-94" y="4.5" font-size="12" ${T} fill="#6c6a78">${"ABCDEF"[i]}</text>` +
      `<rect x="-70" y="-11" width="74" height="7" fill="#d9d8e0"/><rect x="-70" y="3" width="48" height="7" fill="#e6e5ec"/><rect x="16" y="-4" width="90" height="8" fill="#eeedf3"/><rect id="bfmp${i}" x="16" y="-4" width="0" height="8" fill="${i === 3 ? VIO : "#bdbbc9"}"/>` +
      (i === 3 ? `<g id="bfink"><rect x="-119" y="-27" width="238" height="54" rx="2" fill="none" stroke="${INK}" stroke-width="2"/><rect x="-106" y="-12" width="24" height="24" rx="2" fill="${INK}"/><text x="-94" y="4.5" font-size="12" ${T} fill="#fff">D</text><rect x="-70" y="-11" width="74" height="7" fill="${INK}"/></g>` : "") +
      "</g>" +
      (i === 3 ? `<g transform="translate(116 -26)"><g id="bfmb"><rect x="-13" y="-13" width="26" height="26" rx="2" fill="${ACID}" stroke="${INK}" stroke-width="1.5"/>${check(INK)}</g></g>` : "") +
      "</g>";
  });
  h += `<g id="bfmag"><circle r="20" fill="#fff" fill-opacity=".35" stroke="${INK}" stroke-width="3.5"/><path d="M15 15L29 29" stroke="${INK}" stroke-width="6"/></g>`;
  N5.forEach((j) => {
    h +=
      `<g id="bff${j}"><rect x="-52" y="-52" width="104" height="104" rx="2" fill="${VIO}"/><clipPath id="bffc${j}"><rect id="bffr${j}" x="-53" y="53" width="106" height="0"/></clipPath><g clip-path="url(#bffc${j})"><image href="${D}face_${FK[j]}.jpg" x="-52" y="-52" width="104" height="104" preserveAspectRatio="xMidYMid slice"/></g>` +
      (j === 2 ? `<rect id="bfpick" x="-52" y="-52" width="104" height="104" fill="none" stroke="${ACID}" stroke-width="6"/><g transform="translate(48 -48)"><g id="bffb"><rect x="-14" y="-14" width="28" height="28" rx="2" fill="${INK}"/>${check(ACID)}</g></g>` : "") +
      "</g>";
  });
  // camera view, then the reel in a phone
  h +=
    `<rect id="bfphB" fill="${INK}"/><g id="bfvf"><rect id="bfvR"/><g clip-path="url(#bfvc)"><g id="bfpics">` +
    [0, 1, 2].map((k) => `<image id="bfsh${k}" href="${D}${SH[k][0]}.jpg" preserveAspectRatio="none"/>`).join("") +
    '</g><rect id="bfshade" fill="#000"/>' +
    `<g id="bfui"><rect id="bfu0" fill="${INK}" opacity=".35"/><rect id="bfu1" height="6" fill="#fff" opacity=".9"/><rect id="bfu2" height="6" fill="#fff" opacity=".6"/><path id="bfu3" d="${HEART}" fill="#fff"/><path id="bfu4" d="M7 8L15 4L7 0V3C3 3 1 5 0 9C2 7 4 6 7 6Z" fill="#fff"/></g></g>` +
    `<g id="bfcam"><path id="bfcor" fill="none" stroke="#fff" stroke-width="3"/><circle id="bfrec" r="5.5" fill="#ff4d3d"/><text id="bfrecT" font-size="13" font-weight="600" fill="#fff" stroke="#000" stroke-opacity=".45" stroke-width="3" paint-order="stroke">REC</text></g></g><rect id="bfnotch" width="34" height="6" rx="3" fill="${INK}"/>`;
  h += `<g id="bfclap"><rect x="-32" y="-8" width="64" height="40" rx="2" fill="${INK}"/><rect x="-24" y="4" width="40" height="4" fill="#fff" opacity=".7"/><rect x="-24" y="14" width="26" height="4" fill="#fff" opacity=".45"/><g id="bfarm"><rect x="-32" y="-21" width="64" height="13" fill="#fff" stroke="${INK}" stroke-width="2.5"/><path d="M-22 -21L-29 -8M-6 -21L-13 -8M10 -21L3 -8M26 -21L19 -8" stroke="${INK}" stroke-width="6"/></g></g>`;
  h +=
    '<g id="bftrk"><rect width="320" height="26" fill="#e2e1e8"/>' +
    CL.map((c, k) => `<rect id="bfcl${k}" x="${(1 + c[0] * TK).toFixed(1)}" y="2" width="${(c[1] * TK - 2).toFixed(1)}" height="22" fill="${c[2]}"/>`).join("") +
    `<rect width="320" height="26" fill="none" stroke="${INK}" stroke-width="1.5"/><g id="bfhead"><rect x="-1.5" y="-8" width="3" height="42" fill="${INK}"/><rect x="-7" y="-14" width="14" height="9" fill="${INK}"/></g></g>`;
  NT.forEach((n, j) => {
    const ph = !n[1], tint = j % 3 ? ACID : "#d8d2fb", w = ph ? 72 : 88;
    h +=
      `<g id="bfn${j}">` +
      (ph
        ? `<rect x="-42" y="-75" width="84" height="150" rx="14" fill="${INK}"/><g clip-path="url(#bfnP)"><rect x="-38" y="-71" width="76" height="142" fill="${tint}"/><image id="bfni${j}" preserveAspectRatio="none"/><rect x="-30" y="48" width="40" height="5" fill="#fff"/><rect x="-30" y="57" width="26" height="5" fill="#fff" opacity=".7"/></g>`
        : `<rect x="-55" y="-55" width="110" height="110" rx="2" fill="#fff" stroke="${INK}" stroke-width="2"/><rect x="-47" y="-46" width="72" height="6" fill="${INK}"/><rect x="-47" y="-37" width="48" height="5" fill="${INK}" opacity=".5"/><g clip-path="url(#bfnQ)"><rect x="-49" y="-30" width="98" height="79" fill="${tint}"/><image id="bfni${j}" preserveAspectRatio="none"/></g>`) +
      `<g transform="translate(0 ${ph ? 92 : 72})"><rect x="${-w / 2}" y="-13" width="${w}" height="26" rx="2" fill="#fff" stroke="#dadada"/><text y="4.8" font-size="13" ${T} fill="${INK}">${n[2]}</text></g></g>`;
  });
  for (let k = 0; k < 16; k++) h += `<path id="bfht${k}" d="${HEART}" fill="#ff4d3d"/>`;
  const TG = [[66, 76], [168, 104], [284, 104]];
  TG.forEach((g, i) => {
    const dark = i === 2;
    h += `<g id="bftg${i}"><rect x="${-g[1] / 2}" y="-15" width="${g[1]}" height="30" rx="2" fill="${dark ? INK : "#fff"}" stroke="${dark ? INK : "#dadada"}"/>${i ? "" : `<path d="${HEART}" transform="translate(-27 -5.5)" fill="#ff4d3d"/>`}<text id="bftv${i}" x="${i ? 0 : 9}" y="4.8" font-size="13" ${T} fill="${dark ? ACID : INK}" style="font-variant-numeric:tabular-nums"></text></g>`;
  });
  svg.innerHTML = h;
  // have the photos ready before the shoot
  SH.forEach((s) => {
    const im = new Image();
    im.src = `${D}${s[0]}.jpg`;
    if (im.decode) im.decode().catch(() => {});
  });
  const E = {};
  all("[id]", svg).forEach((el) => { E[el.id.slice(2)] = el; });
  const sketch = all(".bfsk", svg);
  NT.forEach((n, j) => {
    const S = SH[[1, 0, 3, 2][j]], ph = !n[1];
    E[`ni${j}`].setAttribute("href", `${D}${S[0]}.jpg`);
    cover(E[`ni${j}`], ph ? -38 : -49, ph ? -71 : -30, ph ? 76 : 98, ph ? 142 : 79, S, ph ? 1 : 1.6);
  });

  // the drawing is 360 wide and as tall as the room it gets
  let H = 0;
  const L = {};
  const layout = () => {
    const b = svg.getBoundingClientRect();
    if (!b.width) return false;
    const n = clamp((360 * b.height) / b.width, 320, 640);
    if (Math.abs(n - H) < 1) return true;
    H = n;
    svg.setAttribute("viewBox", `0 0 360 ${H.toFixed(1)}`);
    // 1 cards
    const rh = Math.min(84, (H - 36) / 6);
    L.ms = Math.min(1.16, rh / 66);
    L.my = N6.map((i) => H / 2 + (i - 2.5) * rh);
    // 2 faces, votes run to the right
    const fr = Math.min(104, (H - 76) / 5), f0 = (H - 62 - fr * 5) / 2 + 6;
    L.fs = Math.min(80, fr - 10);
    L.fy = N5.map((j) => f0 + fr * (j + 0.5));
    L.fx = 20 + L.fs / 2;
    L.v0 = 20 + L.fs + 18;
    L.vd = Math.min(28, (344 - L.v0) / 9);
    L.vq = Math.min(18, L.vd - 6);
    // 3 boards
    const room = H - 76;
    L.bs = Math.min(0.7, (room / 2 - 14) / 150);
    const gapY = Math.min(room / 2, 150 * L.bs + 30), gx = 115 * L.bs + 6, cy = 8 + room / 2;
    L.b = N4.map((j) => [180 + (j % 2 ? gx : -gx), cy + (j > 1 ? gapY / 2 : -gapY / 2)]);
    // 4 camera and edit strip
    L.vh = Math.min(H - 110, 262);
    const top = (H - L.vh - 66) / 2;
    L.vy = top + L.vh / 2;
    L.ty = top + L.vh + 38;
    // 5 reel in the middle, two shares on each side, numbers below
    const ah = H - 66;
    L.ns = Math.min(0.86, (ah - 14) / 332);
    const slack = (ah - 318 * L.ns) / 3;
    L.ny = [12 + slack + 75 * L.ns, 12 + ah - slack - 84 * L.ns];
    L.nx = 8 + 55 * L.ns;
    L.ph = Math.min(ah - 40, 210);
    L.pw = L.ph * 0.5;
    L.py = 12 + ah / 2;
    L.gy = H - 28;
    return true;
  };

  const render = (t) => {
    // 1 Hero messaging: six messages, one sells
    const B1 = kf(t, [[14500, [L.b[1][0], L.b[1][1], L.bs]], [15400, [180, L.vy, 1.4]]]);
    const inB = (x, y, s) => [B1[0] + x * B1[2], B1[1] + y * B1[2], s * B1[2]];
    N6.forEach((i) => {
      const wp = eio(seg(t, 150 + i * 150, 650));
      let x = 180, y = L.my[i], s = L.ms, o = wp > 0 ? 1 : 0;
      A(E[`mr${i}`], { width: 244 * wp });
      A(E[`mp${i}`], { width: 90 * MV[i] * eio(seg(t, 1000 + i * 170, 900)) });
      if (i !== 3) o *= (1 - 0.72 * seg(t, 3000, 300)) * (1 - seg(t, 3300, 300));
      else if (t >= 3600) {
        let W = kf(t, [[3600, [180, L.my[3], L.ms]], [4400, [180, H / 2, 1.3]], [5200, [180, H / 2, 1.3]], [5900, [180, H - 30, 0.66]], [8900, [180, H - 30, 0.66]], [9800, [180, H / 2 + 80, 1.06]], [10450, [180, H / 2 + 80, 1.06]], [11100, [204, H - 36, 0.74]]]);
        if (t > 13600) {
          const M = inB(56, 40, 0.358), p = eio(seg(t, 13600, 800));
          W = W.map((v, k) => lerp(v, M[k], p));
        }
        [x, y, s] = W;
        o = 1 - seg(t, 15600, 300);
      }
      put(E[`m${i}`], x, y, s, o);
    });
    op(E.ink, seg(t, 3000, 300));
    put(E.mb, 0, 0, eo(seg(t, 3100, 420)), 1 - seg(t, 5200, 300));
    const gx = 180 + 62 * L.ms;
    const G6 = [[700, [330, 30]]].concat(N6.map((i) => [1000 + i * 300, [i % 2 ? gx + 34 : gx, L.my[i] + 4]]), [[2750, [gx + 34, L.my[5] + 4]], [3050, [gx, L.my[3] + 4]]]);
    const mg = kf(t, G6);
    put(E.mag, mg[0], mg[1], 1, seg(t, 700, 250) * (1 - seg(t, 3300, 300)));

    // 2 Celebrity: picked by survey
    N5.forEach((j) => {
      const st = 5900 + j * 120, sq = eo(seg(t, st, 420)), rv = eio(seg(t, st + 260, 480)), s0 = L.fs / 104;
      let x = L.fx, y = L.fy[j], s = s0 * sq, o = sq > 0 ? 1 : 0;
      A(E[`fr${j}`], { y: 53 - 106 * rv, height: 106 * rv });
      if (j !== 2) o *= (1 - 0.65 * seg(t, 8350, 250)) * (1 - seg(t, 8600, 300));
      else if (t >= 8900) {
        let P = kf(t, [[8900, [L.fx, L.fy[2], s0]], [9800, [180, H / 2 - 48, 1.5]], [10450, [180, H / 2 - 48, 1.5]], [11100, [76, H - 36, 0.46]]]);
        if (t > 13600) {
          const M = inB(-49, 0, 0.96), p = eio(seg(t, 13600, 800));
          P = P.map((v, k) => lerp(v, M[k], p));
        }
        [x, y, s] = P;
        o = 1 - seg(t, 15600, 300);
      }
      put(E[`f${j}`], x, y, s, o);
    });
    op(E.pick, seg(t, 8350, 250) * (1 - seg(t, 13600, 400)));
    put(E.fb, 0, 0, eo(seg(t, 8400, 420)), 1 - seg(t, 13400, 300));
    votes.forEach((v, i) => {
      const p = seg(t, 6500 + v.n * 60, 400), el = E[`vt${i}`];
      let o = p > 0 ? 1 : 0;
      if (v.row !== 2) o *= 1 - 0.7 * seg(t, 8350, 250);
      A(el, { x: lerp(372, L.v0 + v.k * L.vd, eo(p)), y: L.fy[v.row] - L.vq / 2, width: L.vq, height: L.vq });
      op(el, o * (1 - seg(t, 8600, 300)));
    });

    // 3 Viral concept: four ideas, the bold one flips
    N4.forEach((j) => {
      const a = eo(seg(t, 11150 + j * 130, 500));
      let x = L.b[j][0], y = L.b[j][1], s = L.bs * (0.92 + 0.08 * a), o = a;
      if (j !== 1) o *= (1 - 0.7 * seg(t, 12900, 300)) * (1 - seg(t, 13250, 300));
      else {
        x = B1[0];
        y = B1[1];
        s = (0.92 + 0.08 * a) * B1[2];
        o *= 1 - seg(t, 15650, 250);
      }
      put(E[`b${j}`], x, y, s, o);
    });
    sketch.forEach((p) => p.setAttribute("stroke-dashoffset", (1 - eio(seg(t, 11400 + p.dataset.b * 220, 1000))).toFixed(3)));
    const f1 = 1 - ei(seg(t, 12900, 250)), f2 = eo(seg(t, 13150, 300)), rp = seg(t, 13450, 600);
    E.bf1.setAttribute("transform", `scale(${Math.max(0.001, f1).toFixed(3)} 1)`);
    op(E.bf1, f1 < 0.02 ? 0 : 1);
    E.bb.setAttribute("transform", `scale(${Math.max(0.001, f2).toFixed(3)} 1)`);
    op(E.bb, f2 < 0.02 ? 0 : 1);
    put(E.rays, 0, 0, 0.6 + 0.7 * rp, Math.sin(Math.PI * rp));

    // 4 Shoot: the board opens into the camera view
    const G = kf(t, [[15600, [180, L.vy, 322, 210]], [16400, [180, L.vy, 328, L.vh]], [20800, [180, L.vy, 328, L.vh]], [21700, [180, L.py, L.pw, L.ph]]]);
    const w = G[2], hh = G[3], X = G[0] - w / 2, Y = G[1] - hh / 2, rx = lerp(2, 14, seg(t, 20800, 900)), on = t >= 15600;
    op(E.vf, on ? seg(t, 15600, 220) : 0);
    A(E.vR, { x: X, y: Y, width: w, height: hh, rx, fill: mix([245, 250, 94], [43, 37, 64], eio(seg(t, 15600, 700))) });
    A(E.vcR, { x: X, y: Y, width: w, height: hh, rx });
    const z = 1 + 0.05 * eio(seg(t, 16400, 4300));
    [0, 1, 2].forEach((k) => cover(E[`sh${k}`], X, Y, w, hh, SH[k], z));
    op(E.pics, seg(t, 15800, 500));
    op(E.sh1, seg(t, 18700, 160));
    op(E.sh2, seg(t, 19600, 160));
    op(E.ui, seg(t, 21600, 350));
    A(E.u0, { x: X, y: Y + hh - 44, width: w, height: 44 });
    A(E.u1, { x: X + 10, y: Y + hh - 31, width: 50 });
    A(E.u2, { x: X + 10, y: Y + hh - 20, width: 32 });
    E.u3.setAttribute("transform", `translate(${X + w - 21} ${Y + hh - 82}) scale(1.15)`);
    E.u4.setAttribute("transform", `translate(${X + w - 22} ${Y + hh - 63})`);
    const cam = seg(t, 16300, 300) * (1 - seg(t, 20800, 250)), c = 14, l = 24;
    op(E.cam, cam);
    A(E.shade, { x: X, y: Y, width: w, height: hh });
    op(E.shade, 0.2 * cam);
    E.cor.setAttribute(
      "d",
      `M${X + c} ${Y + c + l}V${Y + c}H${X + c + l}M${X + w - c - l} ${Y + c}H${X + w - c}V${Y + c + l}M${X + c} ${Y + hh - c - l}V${Y + hh - c}H${X + c + l}M${X + w - c - l} ${Y + hh - c}H${X + w - c}V${Y + hh - c - l}`
    );
    A(E.rec, { cx: X + 34, cy: Y + 35 });
    op(E.rec, Math.floor(t / 500) % 2 ? 1 : 0.25);
    A(E.recT, { x: X + 45, y: Y + 39.5 });
    const body = on ? seg(t, 21250, 450) : 0;
    A(E.phB, { x: X - 6, y: Y - 6, width: w + 12, height: hh + 12, rx: rx + 6 });
    op(E.phB, body);
    A(E.notch, { x: 163, y: Y + 5 });
    op(E.notch, body);
    const low = L.vy + L.vh / 2 - 40, cp = kf(t, [[16300, [-60, low + 60]], [16700, [70, low]], [17500, [70, low]], [17950, [-60, low + 60]]]);
    put(E.clap, cp[0], cp[1], 1, t > 16300 && t < 17950 ? 1 : 0, -6);
    E.arm.setAttribute("transform", `rotate(${(t < 16950 ? -30 : lerp(-30, 0, ei(seg(t, 16950, 90)))).toFixed(1)} -32 -8)`);
    put(E.trk, 20, L.ty, 1, seg(t, 17200, 300) * (1 - seg(t, 20800, 300)));
    CL.forEach((_, k) => {
      const p = eo(seg(t, 17500 + k * 280, 420));
      put(E[`cl${k}`], 36 * (1 - p), 0, 1, p);
    });
    put(E.head, 320 * eio(seg(t, 17800, 2600)), 0, 1, 1);

    // 5 Social amplification
    NT.forEach((n, j) => {
      const p = eo(seg(t, 21900 + j * 180, 700)), tx = 180 + n[0] * (180 - L.nx), ty = L.ny[n[1]];
      put(E[`n${j}`], lerp(180, tx, p), lerp(L.py, ty, p), lerp(0.3, 1, p) * L.ns, Math.min(1, p * 3));
      const x1 = 180 + n[0] * (L.pw / 2 + 6), x2 = tx - n[0] * (n[1] ? 55 : 42) * L.ns, y1 = L.py + (n[1] ? 34 : -34), mx = (x1 + x2) / 2;
      A(E[`ln${j}`], { d: `M${x1} ${y1}C${mx} ${y1} ${mx} ${ty} ${x2} ${ty}` });
      E[`ln${j}`].setAttribute("stroke-dashoffset", (1 - eio(seg(t, 22350 + j * 180, 500))).toFixed(3));
      op(E[`ln${j}`], t > 22300 ? 1 : 0);
    });
    for (let k = 0; k < 16; k++) {
      const hp = seg(t, 22300 + k * 175, 1500), nn = NT[k % 4];
      const sx = k % 3 ? 180 + nn[0] * (180 - L.nx) + (nn[1] ? 40 : 27) * L.ns : 180 + L.pw / 2 - 16, sy = k % 3 ? L.ny[nn[1]] - 10 : L.py + 50;
      put(E[`ht${k}`], sx + 8 * Math.sin(hp * 6 + k), sy - 70 * eo(hp), 0.9 + 0.5 * hp, Math.sin(Math.PI * hp));
    }
    TG.forEach((g, i) => {
      const a = 23300 + i * 260;
      put(E[`tg${i}`], g[0], L.gy, eo(seg(t, a, 450)), seg(t, a, 120));
    });
    const cnt = (i, to, more) => {
      const a = 23300 + i * 260;
      return to * eo(seg(t, a + 120, 1700)) + more * seg(t, a + 1820, 900);
    };
    E.tv0.textContent = `${Math.round(cnt(0, 86, 4))}K`;
    E.tv1.textContent = `${Math.round(cnt(1, 12, 2))}K shares`;
    E.tv2.textContent = `${cnt(2, 2.4, 0.3).toFixed(1)}M views`;
  };
  // each part ends on its finished picture and waits there; going back runs the film backwards
  const FROM = [0, 5200, 10450, 15550, 20800], TO = [5150, 10400, 15500, 20750, 26600];
  let t = 0;
  return pinScene({
    name: "film",
    words,
    after: live,
    art: svg,
    phone,
    draw(s, before, part, ms) {
      if (!layout() || s > 4) return;
      if (calm.matches) t = TO[s];
      else if (t > TO[s]) t = Math.max(TO[s], t - ms * 9);
      else if (s && t < FROM[s - 1]) t = FROM[s]; // flicked past whole steps: go straight to this one
      else if (t < FROM[s]) t = Math.min(FROM[s], t + ms * 6);
      else t = Math.min(TO[s], Math.max(t + ms, Math.min(t + ms * 6, lerp(FROM[s], TO[s], part * 1.2))));
      render(t);
    },
  });
}

export default function BcPhone() {
  useEffect(() => {
    const phone = matchMedia("(max-width:700px)");
    const calm = matchMedia("(prefers-reduced-motion:reduce)");
    const offs = [trip(phone, calm), film(phone, calm)].filter(Boolean);

    /* ---- Product first: the highlight waits until the sentence is well on screen ---- */
    const head = document.querySelector(".bc-firstH");
    if (head && "IntersectionObserver" in window && phone.matches) {
      head.setAttribute("data-lit", 0);
      const io = new IntersectionObserver(
        (es) => {
          if (es[0].isIntersecting) {
            head.setAttribute("data-lit", 1);
            io.disconnect();
          }
        },
        { rootMargin: "0px 0px -22% 0px", threshold: 1 }
      );
      io.observe(head);
      offs.push(() => {
        io.disconnect();
        head.removeAttribute("data-lit");
      });
    }

    return () => offs.forEach((f) => f());
  }, []);
  return null;
}
