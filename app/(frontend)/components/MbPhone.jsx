"use client";

import { useEffect } from "react";
import { pinScene, plain, all, clamp } from "./phoneScene";

// Media Buying on phones (700px and below), from the mobile design. Works on
// the page's own markup once it is in place; nothing runs on wider screens.
// The layout is in services/media-buying/mb-phone.css.
//  - Meet Alpha: the page's own Alpha window, set upright and pinned. Each of
//    the five scenes has its own clock: it runs by itself, or faster if you
//    scroll faster, so every scene is complete before the next. Scrolling back
//    shows a scene finished.
//  - How It Works: Test, Read, Scale redrawn upright as one film, pinned.
const D = "/services/media-buying/";

/* ---------------- Meet Alpha ---------------- */
function alpha(phone, calm) {
  const live = document.querySelector(".mb-tool .mba"), src = live && live.querySelector(".mba-aw");
  if (!src) return null;
  const words = all(".mba-i", live).map((li) => [
    plain(li.querySelector(".mba-n")),
    plain(li.querySelector(".mba-who")),
    plain(li.querySelector(".mba-t")),
    plain(li.querySelector(".mba-p p")),
  ]);
  const wrap = document.createElement("div");
  wrap.className = "mba m-alW";
  const aw = src.cloneNode(true);
  ["role", "aria-label", "style"].forEach((a) => aw.removeAttribute(a));
  wrap.appendChild(aw);
  all(".mba-side", aw).forEach((x) => x.remove());
  all("img", aw).forEach((i) => i.removeAttribute("loading"));
  // narrow phones: no room for both words over one column
  if (innerWidth < 375) all(".mba-an__k", aw).forEach((k) => { if (plain(k) === "Brand ads" && k.lastChild) k.lastChild.nodeValue = "Brand"; });
  const cur = aw.querySelector(".mba-cur");
  if (cur) cur.removeAttribute("style");
  const scenes = all(".mba-sc", aw), END = [4400, 3500, 4700, 7500, 4100];
  const EXTRA = [[], [[".mba-dr__c", 150], [".mba-dr", 950]], [], [[".mba-rp", 3400], [".mba-ask", 3400], [".mba-ask__q", 4100], [".mba-ask__typing", 4800, 6000], [".mba-ask__a", 6100]], []];
  const parts = scenes.map((sc, i) => {
    sc.classList.remove("is-act", "is-play", "is-drawn");
    return all('[style*="--t"]', sc)
      .map((el) => [el, parseFloat(el.style.getPropertyValue("--t")) || 0])
      .concat(EXTRA[i].map((e) => [sc.querySelector(e[0]), e[1], e[2]]))
      .filter((e) => e[0]);
  });
  // 01: the Expert's cursor walks the plan
  const rows = all(".mba-pl__r", scenes[0]);
  const WALK = rows.length >= 4
    ? [
        [200, rows[0].querySelector(".mba-ch:last-child")],
        [950, rows[1].querySelector(".mba-ch:last-child")],
        [1700, rows[2].querySelector(".mba-pl__bar")],
        [2600, all(".mba-pl__ads>span", rows[3])[3]],
        [3700, rows[3].querySelector(".mba-pl__ok")],
      ].filter((w) => w[1])
    : [];
  let at = -2;
  const walk = (t) => {
    if (!cur) return;
    let k = -1;
    WALK.forEach((w, i) => { if (t >= w[0]) k = i; });
    if (k === at) return;
    at = k;
    const a = aw.getBoundingClientRect();
    let x = a.width * 0.8, y = a.height * 0.92;
    // own offsets, so a part still sliding in is measured where it will rest
    if (k >= 0) {
      const el = WALK[k][1];
      x = el.offsetWidth * 0.6;
      y = el.offsetHeight * 0.55;
      for (let n = el; n && n !== aw; n = n.offsetParent) {
        x += n.offsetLeft;
        y += n.offsetTop;
      }
    }
    cur.style.transform = `translate(${Math.round(Math.min(x, a.width - 66))}px,${Math.round(Math.min(y, a.height - 34))}px)`;
  };
  const count = scenes[1] && scenes[1].querySelector(".mba-lnCount");
  const LIVE = scenes[1] ? all(".mba-lv", scenes[1]).map((l) => +l.style.getPropertyValue("--t")) : [];
  const day = scenes[2] && scenes[2].querySelector(".mba-bdDay"), lines = scenes[2] ? all(".mba-bd__r", scenes[2]) : [];
  const BD = [[25, 25, 25, 25], [31, 22, 26, 21], [36, 18, 27, 19], [41, 14, 28, 17], [45, 11, 28, 16], [49, 8, 28, 15], [52, 6, 28, 14]];
  const nums = scenes[3] ? all("b[data-to]", scenes[3]) : [];
  let shown = -1, step = -1, t = 0;
  const text = (el, v) => { if (el && el.textContent !== v) el.textContent = v; };
  const paint = () => {
    parts[step].forEach(([el, from, to]) => el.classList.toggle("on", t >= from && !(t >= to)));
    if (step === 0) walk(t);
    if (step === 1) text(count, String(LIVE.filter((ms) => t >= ms).length));
    if (step === 2 && day) {
      const d = clamp(Math.floor((t - 600) / 640) + 1, 0, 6);
      if (d !== shown) {
        shown = d;
        day.textContent = `Day ${d + 1}`;
        lines.forEach((r, i) => {
          const bar = r.querySelector(".mba-bd__t i"), pc = r.querySelector(".mba-bd__pc");
          if (bar) bar.style.width = `${BD[d][i]}%`;
          if (pc) pc.textContent = `${BD[d][i]}%`;
          r.classList.toggle("win", d > 0 && i === 0);
          r.classList.toggle("lose", d > 2 && i === 1);
        });
      }
    }
    if (step === 3) {
      const p = 1 - Math.pow(1 - clamp(t / 1300), 3);
      nums.forEach((el) => text(el, (el.dataset.cur || "") + Math.round(+el.dataset.to * p).toLocaleString("en-IN")));
      scenes[3].classList.toggle("is-drawn", t >= 250);
    }
  };
  return pinScene({
    name: "alpha",
    words,
    after: live,
    art: wrap,
    phone,
    draw(s, before, part, ms) {
      if (!scenes[s]) return;
      if (s !== step) {
        const back = s < step || calm.matches;
        step = s;
        t = 0;
        scenes[s].classList.remove("is-play");
        paint();
        void scenes[s].offsetWidth; // start clean, without fading old parts out
        scenes.forEach((sc, k) => sc.classList.toggle("is-act", k === s));
        scenes[s].classList.add("is-play");
        if (cur) cur.classList.toggle("is-on", s === 0);
        aw.setAttribute("data-s", s);
        if (back) t = END[s];
      }
      t = Math.min(END[s], Math.max(t + ms, part * 1.15 * END[s]));
      paint();
    },
  });
}

/* ---------------- How It Works: Test, Read, Scale ---------------- */
function film(phone, calm) {
  const live = document.querySelector(".mb-how .bc-film2");
  if (!live) return null;
  const words = all(".mb-how .bc-sr li").map((li, i) => {
    const m = plain(li).match(/^(.+?)\. (.+?)\. (.+)$/);
    return m ? [`0${i + 1}`, m[2], m[1], m[3]] : [`0${i + 1}`, "", plain(li), ""];
  });
  const seg = (t, a, d) => clamp((t - a) / d), eo = (p) => 1 - Math.pow(1 - p, 3);
  const eio = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2), lerp = (a, b, p) => a + (b - a) * p;
  const A = (el, o) => { for (const k in o) el.setAttribute(k, typeof o[k] === "number" ? o[k].toFixed(2) : o[k]); };
  const op = (el, o) => { el.style.opacity = clamp(o).toFixed(3); };
  const put = (el, x, y, s, o) => { el.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${Math.max(0.001, s).toFixed(4)})`); op(el, o); };
  const IM = [["face_b", 1, 0.5, 0.42], ["ugc", 1.77, 0.5, 0.47], ["ai", 1.77, 0.5, 0.5], ["brand", 1.77, 0.4, 0.3], ["aiface", 1.77, 0.5, 0.32], ["anupam", 1.443, 0.5, 0.3], ["street", 1.77, 0.5, 0.32], ["offer", 1.77, 0.5, 0.5]]
    .map((a) => ({ s: `${D}${a[0]}.webp`, w: 100, h: 100 * a[1], f: [a[2], a[3]] }));
  const cover = (el, X, Y, W, H, im, z) => {
    const k = Math.max(W / im.w, H / im.h) * (z || 1), dw = im.w * k, dh = im.h * k;
    A(el, { x: Math.min(X, Math.max(X + W - dw, X + W / 2 - im.f[0] * dw)), y: Math.min(Y, Math.max(Y + H - dh, Y + H / 2 - im.f[1] * dh)), width: dw, height: dh });
  };
  const HD = ["Hook", "Format", "Face", "Audience"], SC = [[468, 150], [250, 332], [560, 300], [350, 262], [640, 352], [212, 384], [420, 376], [612, 214]];
  const BR = [0, 3, 4, 7], BV0 = [25, 25, 25, 25], BV1 = [52, 30, 12, 6], TX = 82, TW = 206, VX = [76, 180, 284], PX = [94, 266];
  const T12 = 'font-size="13" font-weight="600" fill="#121212"';
  const CHECK = '<path d="M-6 0L-2 4L6 -5" fill="none" stroke="#121212" stroke-width="2.6" stroke-linecap="square"/>';
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", "m-film");
  let h = "<defs>";
  IM.forEach((_, i) => { h += `<clipPath id="mfcc${i}"><rect id="mfccr${i}" rx="2"/></clipPath>`; });
  VX.forEach((_, k) => { h += `<clipPath id="mfvc${k}"><rect id="mfvcr${k}" rx="2"/></clipPath>`; });
  h +=
    '</defs><path id="mfax" fill="none" stroke="#121212" stroke-width="1.5" pathLength="1" stroke-dasharray="1"/><text id="mfaxY" x="34" font-size="13" font-weight="600" fill="#5f5d6b">Results</text><text id="mfaxX" x="344" text-anchor="end" font-size="13" font-weight="600" fill="#5f5d6b">Spend</text>' +
    '<path id="mfgd" fill="none" stroke="#9482f0" stroke-width="1.5" stroke-dasharray="4 5"/>' +
    `<text id="mfbdH" x="24" font-size="15" font-weight="600" fill="#121212">Daily budget</text><g id="mfbdD"><rect x="-32" y="-14" width="64" height="28" rx="2" fill="#f5fa5e" stroke="#121212" stroke-width="1.5"/><text id="mfbdDt" y="4.5" text-anchor="middle" ${T12}>Day 1</text></g>`;
  BR.forEach((_, r) => {
    h += `<g id="mfbr${r}"><rect x="${TX}" y="-13" width="${TW}" height="26" rx="2" fill="#e4e3ea"/><rect id="mfbf${r}" x="${TX}" y="-13" height="26" rx="2" fill="${r ? "#cfc7f7" : '#f5fa5e" stroke="#121212" stroke-width="1.5'}"/><text id="mfbp${r}" x="336" y="5" text-anchor="end" ${T12}>25%</text></g>`;
  });
  h += '<g id="mfed"><rect x="-116" y="-64" width="232" height="128" rx="2" fill="#f5fa5e" stroke="#121212" stroke-width="2"/><g transform="translate(30 -30)"><rect y="12" width="26" height="11" fill="#121212"/><rect x="29" y="12" width="35" height="11" fill="#121212"/><rect x="8.75" y="27.75" width="38.5" height="9.5" fill="#fff" stroke="#121212" stroke-width="1.5"/><rect y="42" width="18" height="11" fill="#715be4"/><rect x="21" y="42" width="30" height="11" fill="#715be4"/><g id="mfph"><rect x="-1" y="4" width="2" height="52" fill="#121212"/><rect x="-5" width="10" height="9" fill="#121212"/></g></g></g>';
  IM.forEach((im, i) => {
    h +=
      `<g id="mfc${i}"><rect id="mfcb${i}" rx="2" fill="#fff" stroke="#dadada" stroke-width="1.5"/><image id="mfci${i}" href="${im.s}" preserveAspectRatio="none" clip-path="url(#mfcc${i})"/><rect id="mfcs${i}" rx="2" fill="none" stroke-width="1.5"/>` +
      `<rect id="mfta${i}" height="6" fill="#b9aef3"/><rect id="mftb${i}" height="6" fill="#d3d1dd"/><g id="mflv${i}"><rect width="37" height="17" rx="2" fill="#f5fa5e"/><rect x="5" y="6" width="5" height="5" fill="#121212"/><text x="13" y="12.4" font-size="10.5" font-weight="700" fill="#121212">Live</text></g>` +
      `<g id="mfpl${i}"><rect width="16" height="16" rx="2" fill="#121212"/><path d="M5.6 4.5L11.4 8L5.6 11.5Z" fill="#fff"/></g></g>`;
  });
  h +=
    `<rect id="mfwf" rx="2" fill="none" stroke="#121212" stroke-width="3"/><g id="mfwb"><rect x="-13" y="-13" width="26" height="26" rx="2" fill="#f5fa5e" stroke="#121212" stroke-width="1.5"/>${CHECK}</g>` +
    `<g id="mfel"><rect x="-38" y="-14" width="76" height="28" rx="2" fill="#fff" stroke="#121212"/><text y="4.5" text-anchor="middle" ${T12}>Editors</text></g>`;
  VX.forEach((_, k) => {
    h += `<g id="mfv${k}"><rect id="mfvb${k}" rx="2" fill="#fff" stroke="#121212" stroke-width="1.5"/><image id="mfvi${k}" href="${IM[0].s}" preserveAspectRatio="none" clip-path="url(#mfvc${k})"/><g id="mfvn${k}"><rect width="34" height="17" rx="2" fill="#f5fa5e" stroke="#121212"/><text x="17" y="12.4" text-anchor="middle" font-size="10.5" font-weight="700" fill="#121212">New</text></g></g>`;
  });
  HD.forEach((w, k) => {
    const bw = w.length * 7.4 + 24;
    h += `<g id="mfhd${k}"><rect x="${-bw / 2}" y="-14" width="${bw}" height="28" rx="2" fill="#fff" stroke="#dadada"/><text y="4.5" text-anchor="middle" ${T12}>${w}</text></g><g id="mfq${k}"><rect x="-13" y="-13" width="26" height="26" rx="2" fill="#121212"/><text y="5" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">?</text></g>`;
  });
  h += '<g id="mfscan"><rect id="mfscanA" x="-44" width="44" fill="#f5fa5e" opacity=".35"/><rect id="mfscanB" x="-1.5" width="3" fill="#121212"/></g>';
  svg.innerHTML = h;
  const E = {};
  all("[id]", svg).forEach((el) => { E[el.id.slice(1)] = el; });

  // the drawing is 360 wide and as tall as the room it gets
  let H = 0, RH, CW, CH, PY, SY, BY, EY, VY, AT, AB;
  const AX = 34;
  const layout = () => {
    const b = svg.getBoundingClientRect();
    if (!b.width) return false;
    const n = clamp((360 * b.height) / b.width, 320, 640);
    if (Math.abs(n - H) < 1) return true;
    H = n;
    svg.setAttribute("viewBox", `0 0 360 ${H.toFixed(1)}`);
    RH = Math.min(H / 2 - 8, 268);
    const top = (H - 2 * RH) / 2;
    CH = Math.min(136, RH - 72);
    CW = Math.min(72, CH * 0.57);
    const used = 28 + 10 + CH + 22, pad = (RH - used) / 2;
    PY = [0, 1].map((r) => top + r * RH + pad + 14);
    AT = Math.max(46, H * 0.1);
    AB = H - Math.max(38, H * 0.09);
    SY = SC.map((s) => [lerp(AX, 344, (s[0] - 120) / 588), lerp(AT, AB, (s[1] - 104) / 326)]);
    const gap = Math.min(78, (H - 110) / 4), y0 = (H - (44 + gap * 3.5)) / 2 + 14;
    BY = { head: y0, rows: [0, 1, 2, 3].map((r) => y0 + 30 + gap * (r + 0.5)) };
    const vh = Math.min(136, H - 128 - 74), free = (H - 128 - vh) / 3;
    EY = free + 64;
    VY = free * 2 + 128 + vh / 2 + 4;
    BY.vh = vh;
    BY.vw = Math.min(84, vh * 0.62);
    A(E.fscanA, { y: 8, height: H - 16 });
    A(E.fscanB, { y: 8, height: H - 16 });
    return true;
  };
  const render = (t) => {
    HD.forEach((_, k) => {
      const a = eo(seg(t, 200 + k * 150, 600)), q = eo(seg(t, 2300 + k * 150, 500)), y = PY[k >> 1];
      put(E[`fhd${k}`], PX[k & 1], y - 12 * (1 - a), 1, a * (1 - seg(t, 7600, 500)));
      put(E[`fq${k}`], PX[k & 1], y + 24 + CH, 0.7 + 0.3 * q, q * (1 - seg(t, 5300, 400)));
    });
    const sx = lerp(-6, 366, eio(seg(t, 6200, 1800)));
    E.fscan.setAttribute("transform", `translate(${sx.toFixed(1)} 0)`);
    op(E.fscan, seg(t, 6100, 200) * (1 - seg(t, 8000, 250)));
    const ax = 1 - seg(t, 11100, 400);
    A(E.fax, { d: `M${AX} ${AT}V${AB}H344`, "stroke-dashoffset": 1 - eio(seg(t, 7700, 800)) });
    op(E.fax, t > 7700 ? ax : 0);
    E.faxY.setAttribute("y", AT - 12);
    E.faxX.setAttribute("y", AB + 20);
    op(E.faxY, seg(t, 8100, 400) * ax);
    op(E.faxX, seg(t, 8100, 400) * ax);
    let win;
    IM.forEach((im, i) => {
      const k = i >> 1, cx = PX[k & 1] + (i & 1 ? 1 : -1) * (CW / 2 + 2), rise = eo(seg(t, 500 + i * 120, 700)), wipe = eio(seg(t, 650 + i * 120, 650));
      let X = cx - CW / 2, Y = PY[k >> 1] + 24 + 40 * (1 - rise), W = CW, hh = CH, o = Math.min(1, rise * 2.5);
      const m = eio(seg(t, 8300 + i * 60, 1100));
      if (m > 0) {
        X = lerp(X, SY[i][0] - 21, m);
        Y = lerp(Y, SY[i][1] - 21, m);
        W = lerp(CW, 42, m);
        hh = lerp(CH, 42, m);
      }
      if (i) o *= 1 - 0.2 * seg(t, 9500, 500);
      const r = BR.indexOf(i);
      if (r < 0) o *= 1 - seg(t, 11000, 500);
      else {
        const b = eio(seg(t, 11300 + r * 90, 900));
        if (b > 0) {
          X = lerp(X, 24, b);
          Y = lerp(Y, BY.rows[r] - 22, b);
          W = lerp(W, 44, b);
          hh = lerp(hh, 44, b);
          if (i) o = lerp(o, 1, b);
        }
        if (i) o *= (r > 1 ? 1 - 0.55 * seg(t, 14000, 900) : 1) * (1 - seg(t, 15600, 450));
        else {
          const e = eio(seg(t, 15700, 900));
          if (e > 0) {
            X = lerp(X, 76, e);
            Y = lerp(Y, EY - 52, e);
            W = lerp(W, 104, e);
            hh = lerp(hh, 104, e);
          }
        }
      }
      A(E[`fcb${i}`], { x: X, y: Y, width: W, height: hh });
      A(E[`fccr${i}`], { x: X, y: Y + hh * (1 - wipe), width: W, height: hh * wipe });
      cover(E[`fci${i}`], X, Y, W, hh, im);
      const tg = eo((t < 8000 ? clamp((sx - cx) / 40) : 1) * (1 - seg(t, 8300, 300)));
      A(E[`fta${i}`], { x: X, y: Y + hh + 7, width: CW * 0.6 * tg });
      A(E[`ftb${i}`], { x: X, y: Y + hh + 16, width: CW * 0.42 * tg });
      A(E[`fcs${i}`], { x: X, y: Y, width: W, height: hh, stroke: t > 6000 && t < 8300 && sx > cx ? "#121212" : "#dadada" });
      op(E[`fcs${i}`], !i && t > 9500 ? 0 : 1);
      const lv = eo(seg(t, 3000 + i * 90, 450)) * (t < 6000 ? 1 : 1 - clamp((sx - cx + 20) / 30));
      put(E[`flv${i}`], X + 4, Y + 4, 0.8 + 0.2 * lv, lv);
      const ps = lerp(16, 13, m);
      put(E[`fpl${i}`], i & 1 ? X + W - ps - 3 : X + 3, Y + hh - ps - 3, ps / 16, eo(seg(t, 1100 + i * 120, 400)) * (i ? 1 : 1 - seg(t, 15700, 400)));
      op(E[`fc${i}`], t < 500 ? 0 : o);
      if (!i) win = [X, Y, W, hh];
    });
    const pick = eo(seg(t, 9500, 500)), gp = eio(seg(t, 9800, 700)), [x, y, w, hh] = win;
    A(E.fwf, { x: x - 1.5, y: y - 1.5, width: w + 3, height: hh + 3 });
    op(E.fwf, pick);
    put(E.fwb, x + w, y, 0.6 + 0.4 * pick, pick * (1 - seg(t, 11100, 300)));
    A(E.fgd, { d: `M${x + w / 2} ${y + hh}V${lerp(y + hh, AB, gp)}M${x} ${y + hh / 2}H${lerp(x, AX, gp)}` });
    op(E.fgd, (gp > 0 ? 1 : 0) * (1 - seg(t, 11000, 250)));
    const pan = seg(t, 12000, 500) * (1 - seg(t, 15600, 450)), dp = eio(seg(t, 12900, 2300));
    E.fbdH.setAttribute("y", BY.head + 5);
    op(E.fbdH, pan);
    put(E.fbdD, 304, BY.head, 1, pan);
    E.fbdDt.textContent = `Day ${1 + Math.round(6 * dp)}`;
    BR.forEach((_, r) => {
      const v = lerp(BV0[r], BV1[r], dp);
      put(E[`fbr${r}`], 0, BY.rows[r], 1, pan * (r > 1 ? 1 - 0.55 * seg(t, 14000, 900) : 1));
      A(E[`fbf${r}`], { width: (TW * v) / 100 });
      E[`fbp${r}`].textContent = `${Math.round(v)}%`;
    });
    const ed = eo(seg(t, 15800, 600));
    put(E.fed, 180, EY, 0.92 + 0.08 * ed, ed);
    put(E.fel, 180, EY + 64, 1, ed);
    E.fph.setAttribute("transform", `translate(${lerp(3, 61, eio(seg(t, 16000, 1500))).toFixed(1)} 0)`);
    VX.forEach((vx, k) => {
      const p = eio(seg(t, 16700 + k * 170, 800)), X = lerp(180, vx, p) - BY.vw / 2, Y = lerp(EY, VY, p) - BY.vh / 2, box = { x: X, y: Y, width: BY.vw, height: BY.vh };
      A(E[`fvb${k}`], box);
      A(E[`fvcr${k}`], box);
      cover(E[`fvi${k}`], X, Y, BY.vw, BY.vh, { w: 100, h: 100, f: [[0.5, 0.42], [0.42, 0.4], [0.56, 0.45]][k] }, [1.15, 1.45, 1.8][k]);
      put(E[`fvn${k}`], X + 4, Y + 4, 1, seg(t, 17300 + k * 170, 300));
      op(E[`fv${k}`], Math.min(1, p * 3));
    });
  };
  // each part ends on its finished picture and waits there; going back runs the film backwards
  const FROM = [0, 5250, 10900], TO = [4200, 10700, 18000];
  let t = 0;
  return pinScene({
    name: "film",
    words,
    after: live,
    art: svg,
    phone,
    draw(s, before, part, ms) {
      if (!layout() || s > 2) return;
      if (calm.matches) t = TO[s];
      else if (t > TO[s]) t = Math.max(TO[s], t - ms * 9);
      else if (t < FROM[s]) t = Math.min(FROM[s], t + ms * 6);
      else t = Math.min(TO[s], Math.max(t + ms, Math.min(t + ms * 6, lerp(FROM[s], TO[s], part * 1.2))));
      render(t);
    },
  });
}

export default function MbPhone() {
  useEffect(() => {
    const phone = matchMedia("(max-width:700px)");
    const calm = matchMedia("(prefers-reduced-motion:reduce)");
    const offs = [alpha(phone, calm), film(phone, calm)].filter(Boolean);
    return () => offs.forEach((f) => f());
  }, []);
  return null;
}
