"use client";

import { useEffect, useRef } from "react";
import TagMark from "./TagMark";

/*
 * Brand Campaigns "Our process": the approved Version 2 motion flow. The five
 * steps play one by one as a short film that loops, each scene handing its
 * piece to the next: message -> face -> idea -> shoot -> reel.
 * Ported from the Brand Campaigns prototype (brand-campaigns.js, V2 film).
 * The scene is one SVG drawn frame by frame; it only plays while on screen.
 */

const STEPS = [
  ["Hero messaging", "Research and testing find the one message that sells."],
  ["Celebrity", "A face your users trust, picked by survey."],
  ["Viral concept", "The boldest idea that still carries the message."],
  ["Shoot", "Shot and edited by our in-house team."],
  ["Social amplification", "Creators and meme pages take it further."],
];

const HEART = "M6 10.6L1.2 5.9C-.4 4.2 0 1.4 2.2.6 3.7 0 5.2.6 6 1.9 6.8.6 8.3 0 9.8.6 12 1.4 12.4 4.2 10.8 5.9Z";
const CHECK = (x, y, col, w = 2.2) =>
  `<path d="M${x + 2.5} ${y + 7.5}L${x + 5.5} ${y + 10.5}L${x + 11.5} ${y + 3.5}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="square"/>`;
// tiny storyboard sketches, 84 x 56 board, and the nudges that centre each one
const SKO = [[0, 0], [0, 0], [0, -7], [-8, 0]];
const SK = [
  "M11 20a5 5 0 1 0 10 0a5 5 0 1 0-10 0|M16 25V38M16 29L10 34M16 29L22 34M16 38L11 47M16 38L21 47|M30 10H72V30H44L38 36V30H30Z",
  "M22 12H62V40H22Z|M34 40L30 48M50 40L54 48|M30 20H46M30 27H54",
  "M10 41H74|M18 41V33H30L36 25H52L58 33H66V41|M24 41a4 4 0 1 0 8 0M52 41a4 4 0 1 0 8 0",
  "M34 8H50V48H34Z|M39 42H45|M61 26L56 21A3 3 0 0 1 61 17A3 3 0 0 1 66 21Z",
];

// real photos from Vidrow's own campaigns; the hero is the Helium Smart Air
// lead, whose shoot frames carry through Shoot and Social amplification
const P = "/bc-film/v2/";
const PH = { A: `${P}face_a.jpg`, B: `${P}face_b.jpg`, C: `${P}face_c2.jpg`, D: `${P}face_d2.jpg`, E: `${P}face_e.jpg` };
const SH = {
  s10: { src: `${P}shot_10.jpg`, f: [0.5, 0.4] },
  s18: { src: `${P}shot_18.jpg`, f: [0.505, 0.36] },
  s24: { src: `${P}shot_24.jpg`, f: [0.555, 0.34] },
  s1: { src: `${P}shot_1.jpg`, f: [0.41, 0.36] },
};

const CHAP = 5200, T = CHAP * 5;

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (t, a, d) => clamp((t - a) / d);
const eo = (p) => 1 - Math.pow(1 - p, 3);
const ei = (p) => p * p * p;
const eio = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const back = (p) => eo(p); // no overshoot on this site
const lerp = (a, b, p) => a + (b - a) * p;
const kf = (t, K, e = eio) => {
  if (t <= K[0][0]) return K[0][1];
  for (let i = 1; i < K.length; i++)
    if (t <= K[i][0]) {
      const p = e((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])), a = K[i - 1][1], b = K[i][1];
      return Array.isArray(a) ? a.map((v, j) => lerp(v, b[j], p)) : lerp(a, b, p);
    }
  return K[K.length - 1][1];
};
const mix = (a, b, p) => `rgb(${a.map((v, i) => Math.round(lerp(v, b[i], p))).join(",")})`;
const put = (el, x, y, s = 1, o = 1, r = 0) => {
  el.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})${r ? ` rotate(${r.toFixed(2)})` : ""} scale(${s.toFixed(4)})`);
  el.style.opacity = Math.max(0, Math.min(1, o)).toFixed(3);
};
const A = (el, o) => {
  for (const k in o) el.setAttribute(k, typeof o[k] === "number" ? o[k].toFixed(2) : o[k]);
};

// shoot frames are 1440 x 809; burnt-in subtitles sit in the bottom 13% and the
// campaign logo in the top-right corner: both kept out of every crop
const IW = 1440, IH = 809, SAFE = 0.87, XR = 0.86;
const cover = (el, X, Y, w, h, S, z = 1) => {
  const a = w / h;
  const ch = Math.min(IH * SAFE, (IW * XR) / a) / z, cw = ch * a;
  const cx = Math.max(0, Math.min(IW * XR - cw, S.f[0] * IW - cw / 2)), cy = Math.max(0, Math.min(IH * SAFE - ch, S.f[1] * IH - ch / 2)), k = w / cw;
  A(el, { x: X - cx * k, y: Y - cy * k, width: IW * k, height: IH * k });
};

const MG = [[260, 174], [540, 174], [260, 260], [540, 260], [260, 346], [540, 346]], MV = [0.35, 0.55, 0.25, 0.95, 0.45, 0.3];
const FX = [160, 280, 400, 520, 640], FK = ["A", "C", "B", "D", "E"], VC = [3, 5, 9, 4, 2];
const BC = [[250, 150], [500, 150], [250, 330], [500, 330]];
const NT = [[150, 150, "phone", "Creator"], [150, 372, "post", "Meme page"], [650, 150, "phone", "Creator"], [650, 372, "post", "Meme page"]];
const CL = [[0, 90, "#715be4"], [94, 70, "#f5fa5e"], [168, 110, "#9482f0"], [282, 60, "#121212"], [346, 120, "#715be4"], [470, 90, "#f5fa5e"]];
const TG = [[290, 76, "\u2665 00K", 0], [388, 100, "00K shares", 0], [498, 100, "00M views", 1]];

// the votes in act 2: a column per face, the picked face (col 2) gets the most
const VOTES = [];
{
  let n = 0;
  for (let k = 0; k < 9; k++) VC.forEach((c, col) => { if (k < c) VOTES.push({ col, k, n: n++ }); });
}

// every id that url() points at carries a prefix, so nothing else on the page can clash
function sceneMarkup(tags = {}) {
  let h = `<defs>
    <pattern id="bv-dots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#dddce5"/></pattern>
    <clipPath id="bv-vfc"><rect id="vfcR"/></clipPath>
    <clipPath id="bv-ncP"><rect x="-38" y="-71" width="76" height="142" rx="11"/></clipPath>
    <clipPath id="bv-ncQ"><rect x="-49" y="-30" width="98" height="79"/></clipPath>
  </defs><rect width="800" height="520" fill="url(#bv-dots)"/>`;
  // network lines (behind everything in act 5)
  h += NT.map((_, j) => `<path id="ln${j}" pathLength="1" fill="none" stroke="#9482f0" stroke-width="2" stroke-dasharray="1" stroke-dashoffset="1"/>`).join("");
  // act 2 votes
  h += VOTES.map((v, i) => `<rect id="vt${i}" width="14" height="14" fill="${v.col === 2 ? "#715be4" : "#bdbbc9"}"/>`).join("");
  // act 3 boards
  h += BC.map((_, j) => `<g id="b${j}"><g id="bf${j}">
      <rect x="-115" y="-75" width="230" height="150" fill="#fff" stroke="#dadada" stroke-width="1.5"/>
      <g transform="translate(${-115 + SKO[j][0] * 2.738} ${-75 + SKO[j][1] * 2.738}) scale(2.738)" fill="none" stroke="#a9a7b8" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round">${SK[j].split("|").map((d) => `<path class="sk2" data-b="${j}" pathLength="1" stroke-dasharray="1" d="${d}"/>`).join("")}</g></g>
      ${j === 1 ? `<g id="bb1"><rect x="-115" y="-75" width="230" height="150" fill="#f5fa5e" stroke="#121212" stroke-width="2"/>
        <g transform="translate(85 -28)"><path d="M4 -22L-14 4H-1L-5 22L14 -5H1Z" fill="#121212"/>
          <g id="rays" stroke="#121212" stroke-width="3" stroke-linecap="square"><path d="M0 -38V-31M0 31V38M-38 0H-31M31 0H38M-27 -27L-22 -22M27 -27L22 -22M-27 27L-22 22M27 27L22 22"/></g></g></g>` : ""}
    </g>`).join("");
  // act 1 message cards (card 3 is the winner and travels on as "the message")
  h += MG.map((_, i) => `<g id="m${i}"><clipPath id="bv-mc${i}"><rect id="mcr${i}" x="-122" y="-30" width="0" height="60"/></clipPath><g clip-path="url(#bv-mc${i})">
      <rect x="-120" y="-28" width="240" height="56" fill="#fff" stroke="#dadada" stroke-width="1.5"/>
      <rect x="-106" y="-12" width="24" height="24" fill="#eeedf3"/><text x="-94" y="4.5" text-anchor="middle" font-size="12" font-weight="600" fill="#6c6a78" font-family="Inter">${"ABCDEF"[i]}</text>
      <rect x="-70" y="-11" width="74" height="7" fill="#d9d8e0"/><rect x="-70" y="3" width="48" height="7" fill="#e6e5ec"/>
      <rect x="16" y="-4" width="90" height="8" fill="#eeedf3"/><rect id="mp${i}" x="16" y="-4" width="0" height="8" fill="${i === 3 ? "#715be4" : "#bdbbc9"}"/>
      ${i === 3 ? `<g id="mInk" opacity="0"><rect x="-119" y="-27" width="238" height="54" fill="none" stroke="#121212" stroke-width="2"/>
        <rect x="-106" y="-12" width="24" height="24" fill="#121212"/><text x="-94" y="4.5" text-anchor="middle" font-size="12" font-weight="600" fill="#fff" font-family="Inter">D</text>
        <rect x="-70" y="-11" width="74" height="7" fill="#121212"/></g>` : ""}</g>
      ${i === 3 ? `<g transform="translate(118 -28)"><g id="mBadge"><rect x="-14" y="-14" width="28" height="28" fill="#f5fa5e" stroke="#121212" stroke-width="1.5"/>${CHECK(-7, -7, "#121212", 2.6)}</g></g>` : ""}
    </g>`).join("");
  h += `<g id="mag"><circle r="22" fill="#fff" fill-opacity=".35" stroke="#121212" stroke-width="3.5"/><path d="M16 16L32 32" stroke="#121212" stroke-width="6.5"/></g>`;
  // act 2 faces
  h += FX.map((_, j) => `<g id="f${j}"><rect x="-52" y="-52" width="104" height="104" fill="#715be4"/><clipPath id="bv-fc${j}"><rect id="fcr${j}" x="-53" y="53" width="106" height="0"/></clipPath><g clip-path="url(#bv-fc${j})"><image href="${PH[FK[j]]}" x="-52" y="-52" width="104" height="104" preserveAspectRatio="xMidYMid slice"/></g>
      ${j === 2 ? `<rect id="fPick" x="-52" y="-52" width="104" height="104" fill="none" stroke="#f5fa5e" stroke-width="6" opacity="0"/>
        <g transform="translate(48 -48)"><g id="fBadge"><rect x="-14" y="-14" width="28" height="28" fill="#121212"/>${CHECK(-7, -7, "#f5fa5e", 2.6)}</g></g>` : ""}</g>`).join("");
  // acts 4-5: phone body, viewfinder, set, actor
  h += `<rect id="phB" fill="#121212"/>
    <g id="vf"><rect id="vfR"/>
      <g clip-path="url(#bv-vfc)"><circle id="vfL1" fill="#3b3458"/><circle id="vfL2" fill="#4a426c"/><rect id="vfFl" fill="#221d33"/>
        <rect id="reelTop" fill="#f5fa5e"/>
        <g id="bust"><image id="sh0" href="${SH.s10.src}" preserveAspectRatio="none"/><image id="sh1" href="${SH.s18.src}" preserveAspectRatio="none"/><image id="sh2" href="${SH.s24.src}" preserveAspectRatio="none"/></g>
        <rect id="vfShade" fill="#000"/>
        <g id="reelUI"><rect id="ru0" fill="#121212" opacity=".35"/><rect id="ru1" height="7" fill="#fff" opacity=".9"/><rect id="ru2" height="7" fill="#fff" opacity=".6"/>
          <path id="ru3" d="${HEART}" fill="#fff" stroke="#000" stroke-opacity=".35" stroke-width="1.2" paint-order="stroke"/><path id="ru4" d="M7 8L15 4L7 0V3C3 3 1 5 0 9C2 7 4 6 7 6Z" fill="#fff" stroke="#000" stroke-opacity=".35" stroke-width="1.2" paint-order="stroke"/></g>
      </g>
      <g id="vfUI"><path id="vfCorners" fill="none" stroke="#fff" stroke-width="3"/><circle id="rec" r="6" fill="#ff4d3d"/><text id="recT" font-size="14" font-weight="600" fill="#fff" stroke="#000" stroke-opacity=".45" stroke-width="3" paint-order="stroke" font-family="Inter">REC</text></g>
    </g>
    <rect id="notch" width="54" height="8" rx="4" fill="#121212"/>`;
  h += `<g id="clap"><rect x="-32" y="-8" width="64" height="40" fill="#121212"/><rect x="-24" y="4" width="40" height="4" fill="#fff" opacity=".7"/><rect x="-24" y="14" width="26" height="4" fill="#fff" opacity=".45"/>
      <g id="clapArm"><rect x="-32" y="-21" width="64" height="13" fill="#fff" stroke="#121212" stroke-width="2.5"/><path d="M-22 -21L-29 -8M-6 -21L-13 -8M10 -21L3 -8M26 -21L19 -8" stroke="#121212" stroke-width="6"/></g></g>`;
  h += `<g id="trk"><rect x="120" y="402" width="560" height="26" fill="#e2e1e8"/>${CL.map(([x, w, c], k) => `<rect id="cl${k}" x="${122 + x}" y="404" width="${w - 4}" height="22" fill="${c}"/>`).join("")}
      <rect x="120" y="402" width="560" height="26" fill="none" stroke="#121212" stroke-width="1.5"/>
      <g id="phd"><rect x="-1.5" y="394" width="3" height="42" fill="#121212"/><rect x="-7" y="388" width="14" height="9" fill="#121212"/></g></g>`;
  // act 5 network: creators + meme pages
  h += NT.map(([, , type, built], j) => {
    const label = esc((type === "phone" ? tags.creator : tags.meme) || built);
    return type === "phone"
    ? `<g id="n${j}"><rect x="-42" y="-75" width="84" height="150" rx="14" fill="#121212"/><g clip-path="url(#bv-ncP)"><rect x="-38" y="-71" width="76" height="142" fill="${j ? "#f5fa5e" : "#d8d2fb"}"/>
        <image class="nimg" data-j="${j}" preserveAspectRatio="none"/><rect x="-30" y="48" width="40" height="5" fill="#fff"/><rect x="-30" y="57" width="26" height="5" fill="#fff" opacity=".7"/></g>
        <g transform="translate(0 92)"><rect x="-34" y="-12" width="68" height="24" fill="#fff" stroke="#dadada"/><text y="4.5" text-anchor="middle" font-size="11.5" font-weight="600" fill="#121212" font-family="Inter">${label}</text></g></g>`
    : `<g id="n${j}"><rect x="-55" y="-55" width="110" height="110" fill="#fff" stroke="#121212" stroke-width="2"/><rect x="-47" y="-46" width="72" height="6" fill="#121212"/><rect x="-47" y="-37" width="48" height="5" fill="#121212" opacity=".5"/>
        <g clip-path="url(#bv-ncQ)"><rect x="-49" y="-30" width="98" height="79" fill="${j === 1 ? "#f5fa5e" : "#d8d2fb"}"/><image class="nimg" data-j="${j}" preserveAspectRatio="none"/></g>
        <g transform="translate(0 72)"><rect x="-42" y="-12" width="84" height="24" fill="#fff" stroke="#dadada"/><text y="4.5" text-anchor="middle" font-size="11.5" font-weight="600" fill="#121212" font-family="Inter">${label}</text></g></g>`;
  }).join("");
  h += Array.from({ length: 16 }, (_, k) => `<path id="ht${k}" d="${HEART}" fill="#ff4d3d"/>`).join("");
  h += TG.map(([x, w, s, dark], k) => `<g id="tg${k}"><rect x="${-w / 2}" y="-15" width="${w}" height="30" fill="${dark ? "#121212" : "#fff"}" stroke="${dark ? "#121212" : "#dadada"}"/>
      ${k === 0 ? `<path d="${HEART}" transform="translate(-26 -5.5)" fill="#ff4d3d"/><text id="tv0" x="-8" y="5" font-size="13" font-weight="600" fill="#121212" font-family="Inter" style="font-variant-numeric:tabular-nums">0K</text>`
        : `<text id="tv${k}" y="5" text-anchor="middle" font-size="13" font-weight="600" fill="${dark ? "#f5fa5e" : "#121212"}" font-family="Inter" style="font-variant-numeric:tabular-nums">${s}</text>`}</g>`).join("");
  return h;
}

const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// the five steps' words: the CMS's where given, else the built-in ones
const stepsFrom = (list) =>
  STEPS.map(([t, b], i) => {
    const r = Array.isArray(list) ? list[i] : null;
    return [r?.title?.trim() ? r.title : t, r?.body?.trim() ? r.body : b];
  });

function captionMarkup(i, steps = STEPS) {
  const [title, body] = (steps[i] || STEPS[i]).map(esc);
  return `<span class="bc-capN${i === 4 ? " is-end" : ""}">0${i + 1}</span><h3>${title}</h3><p>${body}</p>`;
}

export default function BcFilm({
  tag = "Our Process",
  title = "How we build for Product Virality fit",
  note = "Five steps, one team.",
  steps: stepList,
  creatorLabel,
  memeLabel,
}) {
  const steps = stepsFrom(stepList);
  // the animation reads the latest words without restarting
  const stepsRef = useRef(steps);
  stepsRef.current = steps;
  const filmRef = useRef(null);
  const svgRef = useRef(null);
  const capRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current, capIn = capRef.current, film = filmRef.current;
    if (!svg || !capIn || !film) return;
    svg.innerHTML = sceneMarkup({ creator: creatorLabel, meme: memeLabel });

    const E = {};
    svg.querySelectorAll("[id]").forEach((el) => { E[el.id] = el; });
    const $ = (id) => E[id];

    // act 5: creators and meme pages share stills of the same ad (phones
    // portrait, meme posts zoomed on the face)
    svg.querySelectorAll(".nimg").forEach((el) => {
      const j = +el.dataset.j, ph = NT[j][2] === "phone", S = [SH.s18, SH.s10, SH.s1, SH.s24][j];
      el.setAttribute("href", S.src);
      cover(el, ph ? -38 : -49, ph ? -71 : -30, ph ? 76 : 98, ph ? 142 : 79, S, ph ? 1 : 1.6);
    });

    const m = MG.map((_, i) => $("m" + i)), mp = MG.map((_, i) => $("mp" + i)), mcr = MG.map((_, i) => $("mcr" + i));
    const f = FX.map((_, j) => $("f" + j)), fcr = FX.map((_, j) => $("fcr" + j)), vt = VOTES.map((_, i) => $("vt" + i));
    const b = BC.map((_, j) => $("b" + j)), bf = BC.map((_, j) => $("bf" + j)), sk = [...svg.querySelectorAll(".sk2")];
    const n = NT.map((_, j) => $("n" + j)), ln = NT.map((_, j) => $("ln" + j));
    const ht = Array.from({ length: 16 }, (_, k) => $("ht" + k)), tg = TG.map((_, k) => $("tg" + k)), tv = TG.map((_, k) => $("tv" + k));
    const cl = CL.map((_, k) => $("cl" + k));

    function render(t) {
      const endFade = 1 - seg(t, 25300, 600);
      /* ACT 1 · Hero messaging */
      // board 1 transform (needed early: the message + face fly into it)
      const B1 = kf(t, [[14500, [500, 150, 1]], [15500, [400, 236, 1.6]]]);
      const inB = (lx, ly, ls) => [B1[0] + lx * B1[2], B1[1] + ly * B1[2], ls * B1[2]];
      for (let i = 0; i < 6; i++) {
        const wp = eio(seg(t, 150 + i * 150, 650));
        A(mcr[i], { width: 244 * wp });
        let [x, y] = MG[i], s = 1, o = wp > 0 ? 1 : 0;
        A(mp[i], { width: 90 * MV[i] * eio(seg(t, 1000 + i * 170, 900)) });
        if (i !== 3) {
          o *= (1 - 0.72 * seg(t, 3000, 400)) * (1 - seg(t, 3600, 400));
          s *= 1 - 0.05 * seg(t, 3000, 400);
        } else if (t >= 3600) {
          let W = kf(t, [[3600, [540, 260, 1]], [4400, [400, 250, 1.55]], [5200, [400, 250, 1.55]], [5900, [668, 476, 0.62]], [8800, [668, 476, 0.62]], [9800, [560, 250, 0.9]], [10400, [560, 250, 0.9]], [11100, [715, 312, 0.5]]]);
          if (t > 13600) {
            const M = inB(56, 40, 0.358), p = eio(seg(t, 13600, 800));
            W = W.map((v, k) => lerp(v, M[k], p));
          }
          [x, y, s] = W;
          o = 1 - seg(t, 15600, 300);
        }
        put(m[i], x, y, s, t < 150 ? 0 : o);
      }
      $("mInk").style.opacity = seg(t, 3000, 300);
      put($("mBadge"), 0, 0, back(seg(t, 3100, 420)), 1 - seg(t, 5200, 300));
      const MP = kf(t, [[800, [740, 90]], [1100, [320, 174]], [1450, [600, 174]], [1800, [320, 260]], [2150, [600, 260]], [2500, [320, 346]], [2850, [600, 346]], [3150, [600, 260]]]);
      put($("mag"), MP[0], MP[1], 1, seg(t, 800, 250) * (1 - seg(t, 3300, 300)));

      /* ACT 2 · Celebrity */
      for (let j = 0; j < 5; j++) {
        const st = 5300 + j * 150, sq = back(seg(t, st, 420)), rv = eio(seg(t, st + 300, 520));
        A(fcr[j], { y: 53 - 106 * rv, height: 106 * rv });
        let x = FX[j], y = 130, s = Math.max(0.001, sq), o = sq > 0 ? 1 : 0;
        if (j !== 2) o *= (1 - 0.65 * seg(t, 8000, 400)) * (1 - seg(t, 8800, 500));
        else if (t >= 8800) {
          let Pk = kf(t, [[8800, [400, 130, 1]], [9800, [300, 250, 1.55]], [10400, [300, 250, 1.55]], [11100, [715, 172, 0.62]]]);
          if (t > 13600) {
            const M = inB(-49, 0, 0.96), p = eio(seg(t, 13600, 800));
            Pk = Pk.map((v, k) => lerp(v, M[k], p));
          }
          [x, y, s] = Pk;
          o = 1 - seg(t, 15600, 300);
        }
        put(f[j], x, y, s, o);
      }
      $("fPick").style.opacity = seg(t, 8000, 300) * (1 - seg(t, 13600, 400));
      put($("fBadge"), 0, 0, back(seg(t, 8150, 420)), 1 - seg(t, 13400, 300));
      VOTES.forEach((v, i) => {
        const st = 5900 + v.n * 82, p = seg(t, st, 420), ty = 432 - (v.k + 1) * 16;
        let y = lerp(-20, ty, ei(p));
        if (p >= 1) y = ty - 5 * Math.sin(Math.PI * seg(t, st + 420, 170));
        let o = p > 0 ? 1 : 0;
        if (v.col !== 2) o *= 1 - 0.7 * seg(t, 8000, 400);
        o *= 1 - seg(t, 8800, 500);
        A(vt[i], { x: FX[v.col] - 7, y });
        vt[i].style.opacity = o;
      });

      /* ACT 3 · Viral concept */
      for (let j = 0; j < 4; j++) {
        const a = eo(seg(t, 10900 + j * 150, 500));
        let [x, y] = BC[j], s = 0.92 + 0.08 * a, o = a;
        if (j !== 1) o *= (1 - 0.7 * seg(t, 12900, 400)) * (1 - seg(t, 14400, 500));
        else {
          [x, y] = B1;
          s *= B1[2];
          o *= 1 - seg(t, 15650, 250);
        }
        put(b[j], x, y, s, t > 16000 ? 0 : o);
      }
      sk.forEach((p) => {
        const j = +p.dataset.b;
        p.setAttribute("stroke-dashoffset", (1 - eio(seg(t, 11200 + j * 250, 1100))).toFixed(3));
      });
      const fsx = 1 - ei(seg(t, 12900, 250)), bsx = eo(seg(t, 13150, 300));
      bf[1].setAttribute("transform", `scale(${Math.max(0.001, fsx).toFixed(3)} 1)`);
      bf[1].style.opacity = fsx < 0.02 ? 0 : 1;
      $("bb1").setAttribute("transform", `scale(${Math.max(0.001, bsx).toFixed(3)} 1)`);
      $("bb1").style.opacity = bsx < 0.02 ? 0 : 1;
      const rp = seg(t, 13450, 600);
      put($("rays"), 0, 0, 0.6 + 0.7 * rp, Math.sin(Math.PI * rp));

      /* ACT 4 · Shoot */
      const G = kf(t, [[15600, [400, 236, 368, 240]], [16400, [400, 210, 560, 315]], [20800, [400, 210, 560, 315]], [21700, [400, 250, 180, 330]]]);
      const [gx, gy, gw, gh] = G, X0 = gx - gw / 2, Y0 = gy - gh / 2, rx = 22 * seg(t, 20800, 900);
      const vOn = t >= 15600;
      $("vf").style.opacity = vOn ? (seg(t, 15600, 220) * endFade).toFixed(3) : 0;
      const col = t < 20800 ? mix([245, 250, 94], [43, 37, 64], eio(seg(t, 15600, 700))) : mix([43, 37, 64], [216, 210, 251], eio(seg(t, 20800, 800)));
      A($("vfR"), { x: X0, y: Y0, width: gw, height: gh, rx, fill: col });
      A($("vfcR"), { x: X0, y: Y0, width: gw, height: gh, rx });
      // the drawn set is replaced by the real shoot frames
      A($("vfL1"), { cx: X0 + gw * 0.8, cy: Y0 + gh * 0.26, r: gh * 0.34 });
      A($("vfL2"), { cx: X0 + gw * 0.8, cy: Y0 + gh * 0.26, r: gh * 0.18 });
      A($("vfFl"), { x: X0, y: Y0 + gh * 0.84, width: gw, height: gh * 0.16 });
      [$("vfL1"), $("vfL2"), $("vfFl")].forEach((e) => (e.style.opacity = 0));
      A($("reelTop"), { x: X0, y: Y0, width: gw, height: gh * 0.3 });
      $("reelTop").style.opacity = 0;
      // real shoot frames: fade in as the board opens into the viewfinder, slow
      // push-in, two edit cuts, then the last frame becomes the reel
      const z = 1 + 0.05 * eio(seg(t, 16400, 4400));
      cover($("sh0"), X0, Y0, gw, gh, SH.s10, z);
      cover($("sh1"), X0, Y0, gw, gh, SH.s18, z);
      cover($("sh2"), X0, Y0, gw, gh, SH.s24, z);
      $("bust").style.opacity = seg(t, 15800, 500);
      $("sh1").style.opacity = seg(t, 18700, 160);
      $("sh2").style.opacity = seg(t, 19600, 160);
      // reel UI (phone)
      $("reelUI").style.opacity = seg(t, 21600, 350);
      A($("ru0"), { x: X0, y: Y0 + gh - 62, width: gw, height: 62 });
      A($("ru1"), { x: X0 + 16, y: Y0 + gh - 44, width: 92 });
      A($("ru2"), { x: X0 + 16, y: Y0 + gh - 30, width: 58 });
      $("ru3").setAttribute("transform", `translate(${X0 + gw - 26} ${Y0 + gh - 104}) scale(1.4)`);
      $("ru4").setAttribute("transform", `translate(${X0 + gw - 26} ${Y0 + gh - 80}) scale(1.3)`);
      // viewfinder UI
      const uiO = seg(t, 16300, 300) * (1 - seg(t, 20800, 250)), c = 18, L = 30;
      $("vfUI").style.opacity = uiO;
      A($("vfShade"), { x: X0, y: Y0, width: gw, height: gh });
      $("vfShade").style.opacity = (0.2 * uiO).toFixed(3); // light dim so the white camera marks read on a bright shot
      $("vfCorners").setAttribute("d", `M${X0 + c} ${Y0 + c + L}V${Y0 + c}H${X0 + c + L}M${X0 + gw - c - L} ${Y0 + c}H${X0 + gw - c}V${Y0 + c + L}M${X0 + c} ${Y0 + gh - c - L}V${Y0 + gh - c}H${X0 + c + L}M${X0 + gw - c - L} ${Y0 + gh - c}H${X0 + gw - c}V${Y0 + gh - c - L}`);
      A($("rec"), { cx: X0 + 46, cy: Y0 + 46 });
      $("rec").style.opacity = Math.floor(t / 500) % 2 ? 0.25 : 1;
      A($("recT"), { x: X0 + 58, y: Y0 + 51 });
      // phone body
      const pbO = seg(t, 21250, 450) * endFade;
      A($("phB"), { x: X0 - 9, y: Y0 - 9, width: gw + 18, height: gh + 18, rx: rx + 9 });
      $("phB").style.opacity = vOn ? pbO : 0;
      A($("notch"), { x: gx - 27, y: Y0 + 6 });
      $("notch").style.opacity = pbO;
      // clapper
      const CP = kf(t, [[16300, [-80, 470]], [16700, [200, 336]], [17500, [200, 336]], [17950, [-80, 480]]]);
      put($("clap"), CP[0], CP[1], 1, t > 16300 && t < 17950 ? 1 : 0, -6);
      const ang = t < 16950 ? -30 : lerp(-30, 0, ei(seg(t, 16950, 90)));
      $("clapArm").setAttribute("transform", `rotate(${ang.toFixed(1)} -32 -8)`);
      // edit track
      $("trk").style.opacity = seg(t, 17200, 300) * (1 - seg(t, 20800, 300));
      cl.forEach((r, k) => {
        const p = eo(seg(t, 17500 + k * 280, 420));
        r.setAttribute("transform", `translate(${(60 * (1 - p)).toFixed(1)} 0)`);
        r.style.opacity = p;
      });
      $("phd").setAttribute("transform", `translate(${(120 + 560 * eio(seg(t, 17800, 2600))).toFixed(1)} 0)`);

      /* ACT 5 · Social amplification */
      NT.forEach(([tx, ty], j) => {
        const p = eo(seg(t, 21900 + j * 180, 700));
        put(n[j], lerp(400, tx, p), lerp(250, ty, p), lerp(0.3, 1, p), (p > 0 ? 1 : 0) * Math.min(1, p * 3) * endFade);
        const x1 = tx < 400 ? 300 : 500, x2 = tx < 400 ? tx + (j === 1 ? 56 : 44) : tx - (j === 3 ? 56 : 44);
        A(ln[j], { d: `M${x1} ${ty < 250 ? 200 : 300}C${(x1 + x2) / 2} ${ty < 250 ? 200 : 300} ${(x1 + x2) / 2} ${ty} ${x2} ${ty}` });
        ln[j].setAttribute("stroke-dashoffset", (1 - eio(seg(t, 22350 + j * 180, 500))).toFixed(3));
        ln[j].style.opacity = t > 22000 ? endFade : 0;
      });
      ht.forEach((e, k) => {
        const st = 22300 + k * 175, p = seg(t, st, 1500);
        const src = k % 3 === 0 ? [470, 330] : NT[k % 4].slice(0, 2).map((v, i) => (i ? v - 10 : v + (v < 400 ? 22 : -22)));
        if (p <= 0 || p >= 1) {
          e.style.opacity = 0;
          return;
        }
        put(e, src[0] + 12 * Math.sin(p * 6 + k), src[1] - 110 * eo(p), 0.9 + 0.6 * p, Math.sin(Math.PI * p) * endFade);
      });
      TG.forEach(([x], k) => put(tg[k], x, 470, back(seg(t, 23300 + k * 260, 450)), seg(t, 23300 + k * 260, 120) * endFade));
      // sample numbers: count up, then keep ticking
      const cnt = (k, to, more) => {
        const st = 23300 + k * 260;
        return to * eo(seg(t, st + 120, 1700)) + more * seg(t, st + 1820, 1900);
      };
      tv[0].textContent = Math.round(cnt(0, 86, 4)) + "K";
      tv[1].textContent = Math.round(cnt(1, 12, 2)) + "K shares";
      tv[2].textContent = cnt(2, 2.4, 0.3).toFixed(1) + "M views";
    }

    // caption: the old one slides up and out, the next rises in
    let shown = -1;
    const timers = [];
    function setCap(i, anim) {
      if (!anim) {
        capIn.innerHTML = captionMarkup(i, stepsRef.current);
        capIn.className = "bc-capIn";
        return;
      }
      capIn.className = "bc-capIn out";
      timers.push(setTimeout(() => {
        capIn.innerHTML = captionMarkup(i, stepsRef.current);
        capIn.className = "bc-capIn";
        void capIn.offsetWidth;
        capIn.className = "bc-capIn inn";
      }, 300));
    }

    let t = 0, last = 0, raf = 0, visible = false;
    function paint() {
      render(t);
      const ch = Math.min(4, Math.floor(t / CHAP));
      if (ch !== shown) {
        setCap(ch, shown !== -1);
        shown = ch;
      }
    }
    function frame(now) {
      raf = 0;
      if (!visible) return;
      t += Math.min(1000, now - (last || now));
      if (t >= T) t = 0;
      last = now;
      paint();
      raf = requestAnimationFrame(frame);
    }

    // reduced motion: one still frame from the first chapter, no loop
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      t = 4400;
      paint();
      return () => timers.forEach(clearTimeout);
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
      { threshold: 0.35 }
    );
    io.observe(film);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, [creatorLabel, memeLabel]);

  return (
    <div className="bc-proc">
      <div className="bc-procHead">
        <div>
          <div className="ab-tagwrap" data-rv="">
            <span className="ab-tag">{tag}</span>
            <TagMark />
          </div>
          <h2 className="bc-h2 bc-procH" data-rv="" style={{ "--d": 80 }}>{title}</h2>
        </div>
        <p className="bc-procNote" data-rv="" style={{ "--d": 160 }}>
          {note}
        </p>
      </div>

      <div className="bc-film2 bc-film2--v2" ref={filmRef} data-rv="" style={{ "--d": 240 }}>
        <div className="bc-filmCap">
          <div className="bc-capIn" ref={capRef} />
        </div>
        <div className="bc-filmScene">
          <svg ref={svgRef} viewBox="0 0 800 520" aria-hidden="true" />
        </div>
      </div>

      <ol className="bc-sr" aria-label="Our process">
        {steps.map(([title, body], i) => (
          <li key={title}>{`0${i + 1} ${title}. ${body}`}</li>
        ))}
      </ol>
    </div>
  );
}
