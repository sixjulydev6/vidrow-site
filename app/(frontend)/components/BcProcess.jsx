"use client";

import { useEffect, useRef } from "react";
import TagMark from "./TagMark";

/*
 * "How it works": the process film from the Media Buying reference.
 * Three chapters on a loop: Test (four A/B tests go live), Read (every ad is
 * tagged, spend vs results, the winner is picked), Scale (budget moves to the
 * winner, which goes back to the editors for fresh variants).
 * The caption on the left changes with the chapter; the scene on the right is
 * one SVG drawn frame by frame, and only plays while it is on screen.
 */

const STEPS = [
  ["Test", "Structured experiments", "New hooks, formats, faces and audiences go live every week. Each test is set up to answer one question."],
  ["Read", "Signals, ranked", "Our AI tags every ad by hook, format, language and audience. We read those tags against spend, so the next test starts from data, not a guess."],
  ["Scale", "Budget to winners", "Budget shifts daily to the ads pulling their weight. Winning hooks go straight back to our editors for fresh variants."],
];
const CHAP = [0, 6000, 12000];
const T = 18600;

// real Vidrow ads of every kind: celeb, UGC, AI, brand, creator, offer; 8
// test ads in pairs (Hook, Format, Face, Audience). 0 = the winning hook
const P = "/services/media-buying/";
const IM = [
  { s: `${P}face_b.webp`, w: 360, h: 360, f: [0.5, 0.42] },
  { s: `${P}ugc.webp`, w: 280, h: 496, f: [0.5, 0.47] },
  { s: `${P}ai.webp`, w: 280, h: 496, f: [0.5, 0.5] },
  { s: `${P}brand.webp`, w: 280, h: 496, f: [0.4, 0.3] },
  { s: `${P}aiface.webp`, w: 280, h: 496, f: [0.5, 0.32] },
  { s: `${P}anupam.webp`, w: 1000, h: 1443, f: [0.5, 0.3] },
  { s: `${P}street.webp`, w: 280, h: 496, f: [0.5, 0.32] },
  { s: `${P}offer.webp`, w: 280, h: 496, f: [0.5, 0.5] },
];

const HD = ["Hook", "Format", "Face", "Audience"];
const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const PX = [145, 315, 485, 655];
const CW = 70, CH = 124, CY = 262;
// scatter: spend -> x, results -> y (the winner sits highest)
const SC = [[468, 150], [250, 332], [560, 300], [350, 262], [640, 352], [212, 384], [420, 376], [612, 214]];
// budget rows: the winner + three others; bars Day 1 -> Day 7
const BR = [0, 3, 4, 7], BRY = [182, 248, 314, 380], BV0 = [25, 25, 25, 25], BV1 = [52, 30, 12, 6];
const TX = 262, TW = 350; // budget track x / width
const VX = [528, 610, 692]; // fresh variants
const CHECK = '<path d="M-6 0L-2 4L6 -5" fill="none" stroke="#121212" stroke-width="2.6" stroke-linecap="square"/>';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (t, a, d) => clamp((t - a) / d);
const eo = (p) => 1 - Math.pow(1 - p, 3);
const eio = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
const lerp = (a, b, p) => a + (b - a) * p;
const A = (el, o) => {
  for (const k in o) el.setAttribute(k, typeof o[k] === "number" ? o[k].toFixed(2) : o[k]);
};
const put = (el, x, y, s, o) => {
  el.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${Math.max(0.001, s).toFixed(4)})`);
  el.style.opacity = clamp(o).toFixed(3);
};
const op = (el, o) => {
  el.style.opacity = clamp(o).toFixed(3);
};
function cover(el, X, Y, W, H, im, z = 1) {
  const k = Math.max(W / im.w, H / im.h) * z, dw = im.w * k, dh = im.h * k;
  const x = Math.min(X, Math.max(X + W - dw, X + W / 2 - im.f[0] * dw));
  const y = Math.min(Y, Math.max(Y + H - dh, Y + H / 2 - im.f[1] * dh));
  A(el, { x, y, width: dw, height: dh });
}

const SCENE_WORDS = { axisY: "Results", axisX: "Spend", budget: "Daily budget", day: "Day", editors: "Editors", live: "Live", fresh: "New", tests: HD };
const sceneWords = (d = {}) => {
  const o = {};
  for (const [k, v] of Object.entries(SCENE_WORDS))
    o[k] = Array.isArray(v) ? v.map((x, i) => esc(Array.isArray(d[k]) && d[k][i]?.trim?.() ? d[k][i] : x)) : esc(typeof d[k] === "string" && d[k].trim() ? d[k] : v);
  return o;
};

function sceneMarkup(W = sceneWords()) {
  let h = '<defs><pattern id="fdots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#dddce5"/></pattern>';
  IM.forEach((_, i) => { h += `<clipPath id="fcc${i}"><rect id="fccr${i}"/></clipPath>`; });
  VX.forEach((_, k) => { h += `<clipPath id="fvc${k}"><rect id="fvcr${k}"/></clipPath>`; });
  h += '</defs><rect width="800" height="520" fill="url(#fdots)"/>';
  // read: axes + guides
  h += '<path id="fax" d="M120 104V430H708" fill="none" stroke="#121212" stroke-width="1.5" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>' +
    `<text id="faxY" x="120" y="90" font-size="12.5" font-weight="600" fill="#6c6a78">${W.axisY}</text>` +
    `<text id="faxX" x="708" y="456" text-anchor="end" font-size="12.5" font-weight="600" fill="#6c6a78">${W.axisX}</text>` +
    '<path id="fgd" fill="none" stroke="#9482f0" stroke-width="1.5" stroke-dasharray="4 5"/>';
  // scale: budget panel
  h += `<text id="fbdH" x="196" y="132" font-size="13" font-weight="600" fill="#121212">${W.budget}</text>` +
    `<g id="fbdD"><rect x="-34" y="-14" width="68" height="28" fill="#f5fa5e" stroke="#121212" stroke-width="1.5"/><text id="fbdDt" y="4.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="#121212" style="font-variant-numeric:tabular-nums">${W.day} 1</text></g>`;
  BR.forEach((_, r) => {
    h += `<g id="fbr${r}"><rect x="${TX}" y="${BRY[r] - 12}" width="${TW}" height="24" fill="#e7e6ed"/>` +
      `<rect id="fbf${r}" x="${TX}" y="${BRY[r] - 12}" height="24" fill="${r ? "#cfc7f7" : "#f5fa5e"}"${r ? "" : ' stroke="#121212" stroke-width="1.5"'}/>` +
      `<text id="fbp${r}" x="${TX + TW + 44}" y="${BRY[r] + 5}" text-anchor="end" font-size="13" font-weight="600" fill="#121212" style="font-variant-numeric:tabular-nums">25%</text></g>`;
  });
  // editors board with a cut icon
  h += '<g id="fed"><rect x="-120" y="-75" width="240" height="150" fill="#f5fa5e" stroke="#121212" stroke-width="2"/>' +
    '<g transform="translate(78 -40)" fill="none" stroke="#121212" stroke-width="3"><circle cx="-9" cy="14" r="6"/><circle cx="9" cy="14" r="6"/><path d="M-5 9L10 -14M5 9L-10 -14"/></g>' +
    `<g transform="translate(0 98)"><rect x="-40" y="-13" width="80" height="26" fill="#fff" stroke="#dadada"/><text y="4.5" text-anchor="middle" font-size="12" font-weight="600" fill="#121212">${W.editors}</text></g></g>`;
  // test cards
  IM.forEach((im, i) => {
    h += `<g id="fc${i}"><rect id="fcb${i}" fill="#fff" stroke="#dadada" stroke-width="1.5"/>` +
      `<image id="fci${i}" href="${im.s}" preserveAspectRatio="none" clip-path="url(#fcc${i})"/>` +
      `<rect id="fcs${i}" fill="none" stroke-width="1.5"/>` +
      `<rect id="fta${i}" height="7" fill="#cfc7f7"/><rect id="ftb${i}" height="7" fill="#dddce5"/>` +
      `<g id="flv${i}"><rect width="30" height="14" fill="#f5fa5e"/><rect x="4" y="5" width="4" height="4" fill="#121212"/><text x="11" y="10.4" font-size="8.5" font-weight="700" fill="#121212">${W.live}</text></g></g>`;
  });
  // winner frame + badge (drawn over the cards)
  h += `<rect id="fwf" fill="none" stroke="#121212" stroke-width="3"/><g id="fwb"><rect x="-13" y="-13" width="26" height="26" fill="#f5fa5e" stroke="#121212" stroke-width="1.5"/>${CHECK}</g>`;
  // fresh variants of the winner
  VX.forEach((_, k) => {
    h += `<g id="fv${k}"><rect id="fvb${k}" fill="#fff" stroke="#121212" stroke-width="1.5"/><image id="fvi${k}" href="${IM[0].s}" preserveAspectRatio="none" clip-path="url(#fvc${k})"/>` +
      `<g id="fvn${k}"><rect width="32" height="14" fill="#f5fa5e" stroke="#121212"/><text x="16" y="10.4" text-anchor="middle" font-size="8.5" font-weight="700" fill="#121212">${W.fresh}</text></g></g>`;
  });
  // test headers, question marks, scan line
  W.tests.forEach((w, k) => {
    const bw = w.length * 7.4 + 24;
    h += `<g id="fhd${k}"><rect x="${-bw / 2}" y="-14" width="${bw}" height="28" fill="#fff" stroke="#dadada"/><text y="4.5" text-anchor="middle" font-size="12.5" font-weight="600" fill="#121212">${w}</text></g>` +
      `<g id="fq${k}"><rect x="-12" y="-12" width="24" height="24" fill="#121212"/><text y="5" text-anchor="middle" font-size="14" font-weight="700" fill="#fff">?</text></g>`;
  });
  h += '<g id="fscan"><rect y="120" width="44" height="300" fill="#f5fa5e" opacity=".35" transform="translate(-44 0)"/><rect y="120" width="3" height="300" fill="#121212" transform="translate(-1.5 0)"/></g>';
  return h;
}

// the three steps' words: the CMS's where given, else the built-in ones
const stepsFrom = (list) =>
  STEPS.map(([t, k, b], i) => {
    const r = Array.isArray(list) ? list[i] : null;
    return [r?.title?.trim() ? r.title : t, r?.kicker?.trim() ? r.kicker : k, r?.body?.trim() ? r.body : b];
  });

function captionMarkup(i, steps = STEPS) {
  const [title, kicker, body] = (steps[i] || STEPS[i]).map(esc);
  return `<span class="bc-capN${i === 2 ? " is-end" : ""}">0${i + 1}</span><h3>${title}</h3><p class="bc-capK">${kicker}</p><p>${body}</p>`;
}

export default function BcProcess({
  tag = "Our Process",
  title = "How we build for Product Virality fit",
  note = "Five steps, one team.",
  steps: stepList,
  words: wordList,
}) {
  const words = sceneWords(wordList || {});
  const wordsKey = JSON.stringify(words);
  const wordsRef = useRef(words);
  wordsRef.current = words;
  const dayWord = typeof wordList?.day === "string" && wordList.day.trim() ? wordList.day : "Day";
  const steps = stepsFrom(stepList);
  const stepsRef = useRef(steps);
  stepsRef.current = steps;
  const filmRef = useRef(null);
  const svgRef = useRef(null);
  const capRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current, capIn = capRef.current, film = filmRef.current;
    if (!svg || !capIn || !film) return;
    svg.innerHTML = sceneMarkup(wordsRef.current);

    // phones: crop the 800 x 520 stage to the area the story uses (CSS matches the ratio)
    const mq = matchMedia("(max-width:760px)");
    const vb = () => svg.setAttribute("viewBox", mq.matches ? "60 76 680 392" : "0 0 800 520");
    vb();
    mq.addEventListener("change", vb);

    const E = {};
    svg.querySelectorAll("[id]").forEach((el) => { E[el.id] = el; });
    const cards = IM.map((_, i) => ({
      g: E[`fc${i}`], b: E[`fcb${i}`], img: E[`fci${i}`], clip: E[`fccr${i}`], st: E[`fcs${i}`],
      ta: E[`fta${i}`], tb: E[`ftb${i}`], lv: E[`flv${i}`],
    }));

    function render(t) {
      const endFade = 1 - seg(t, 18000, 600);
      // TEST: headers drop in, cards rise with a wipe, "?" per pair, then Live
      HD.forEach((_, k) => {
        const a = eo(seg(t, 200 + k * 150, 600));
        put(E[`fhd${k}`], PX[k], 172 - 14 * (1 - a), 1, a * (1 - seg(t, 7600, 500)));
        const qa = eo(seg(t, 2300 + k * 150, 500));
        put(E[`fq${k}`], PX[k], 352, 0.7 + 0.3 * qa, qa * (1 - seg(t, 5300, 400)));
      });
      // READ: the scan line passes, every card gets its tags
      const sp = seg(t, 6200, 1800), sx = lerp(60, 740, eio(sp));
      E.fscan.setAttribute("transform", `translate(${sx.toFixed(1)} 0)`);
      op(E.fscan, seg(t, 6100, 200) * (1 - seg(t, 8000, 250)));
      const axP = eio(seg(t, 7700, 800)), axO = 1 - seg(t, 11300, 500);
      E.fax.setAttribute("stroke-dashoffset", (1 - axP).toFixed(3));
      op(E.fax, axO);
      op(E.faxY, seg(t, 8100, 400) * axO);
      op(E.faxX, seg(t, 8100, 400) * axO);

      cards.forEach((c, i) => {
        const k = i >> 1, side = i & 1 ? 1 : -1, cx = PX[k] + side * 39;
        const rise = eo(seg(t, 500 + i * 120, 700)), wipe = eio(seg(t, 650 + i * 120, 650));
        let X = cx - CW / 2, Y = CY - CH / 2 + 50 * (1 - rise), W = CW, H = CH;
        let o = rise > 0 ? Math.min(1, rise * 2.5) : 0;
        // to the scatter: shrink to a square at its point
        const m = eio(seg(t, 8300 + i * 60, 1100));
        if (m > 0) {
          const s = SC[i];
          X = lerp(X, s[0] - 24, m); Y = lerp(Y, s[1] - 24, m); W = lerp(CW, 48, m); H = lerp(CH, 48, m);
        }
        // the losers fade; the winner is picked
        if (i !== 0) o *= 1 - 0.5 * seg(t, 9500, 500);
        const r = BR.indexOf(i);
        if (r < 0) o *= 1 - seg(t, 11200, 500);
        else {
          // to the budget rows
          const b = eio(seg(t, 11500 + r * 90, 900));
          if (b > 0) {
            X = lerp(X, 196, b); Y = lerp(Y, BRY[r] - 22, b); W = lerp(W, 44, b); H = lerp(H, 44, b);
            if (i !== 0) o = lerp(o, 1, b);
          }
          if (i !== 0) o *= (r > 1 ? 1 - 0.55 * seg(t, 14000, 900) : 1) * (1 - seg(t, 15600, 450));
          else {
            // the winner goes into the editors board
            const e = eio(seg(t, 15700, 900));
            if (e > 0) { X = lerp(X, 186, e); Y = lerp(Y, 189, e); W = lerp(W, 122, e); H = lerp(H, 122, e); }
            o *= endFade;
          }
        }
        if (t < 500) o = 0;
        A(c.b, { x: X, y: Y, width: W, height: H });
        A(c.clip, { x: X, y: Y + H * (1 - wipe), width: W, height: H * wipe });
        cover(c.img, X, Y, W, H, IM[i]);
        // tags: show once the scan has passed this card, until the cards move
        const tg = (t < 8000 ? clamp((sx - cx) / 50) : 1) * (1 - seg(t, 8300, 300));
        A(c.ta, { x: X, y: Y + H + 8, width: 40 * eo(tg) });
        A(c.tb, { x: X, y: Y + H + 19, width: 28 * eo(tg) });
        op(c.ta, tg > 0 ? 1 : 0);
        op(c.tb, tg > 0 ? 1 : 0);
        const scanned = t > 6000 && t < 8300 ? clamp((sx - cx) / 30) : 0;
        A(c.st, { x: X, y: Y, width: W, height: H, stroke: scanned > 0.5 ? "#121212" : "#dadada" });
        op(c.st, i === 0 && t > 9500 ? 0 : 1);
        // Live tag: on in Test, off when the scan reaches the card
        const lv = eo(seg(t, 3000 + i * 90, 450)) * (t < 6000 ? 1 : 1 - clamp((sx - cx + 20) / 30));
        put(c.lv, X + 4, Y + 4, 0.8 + 0.2 * lv, lv);
        op(c.g, o);
      });

      // winner frame + badge + guides to the axes
      const wb = cards[0].b;
      const wX = +wb.getAttribute("x"), wY = +wb.getAttribute("y"), wW = +wb.getAttribute("width"), wH = +wb.getAttribute("height");
      const pick = eo(seg(t, 9500, 500));
      A(E.fwf, { x: wX - 1.5, y: wY - 1.5, width: wW + 3, height: wH + 3 });
      op(E.fwf, pick * endFade);
      put(E.fwb, wX + wW, wY, 0.6 + 0.4 * pick, pick * (1 - seg(t, 11400, 300)));
      const gp = eio(seg(t, 9800, 700));
      A(E.fgd, { d: `M${wX + wW / 2} ${wY + wH}V${lerp(wY + wH, 430, gp)}M${wX} ${wY + wH / 2}H${lerp(wX, 120, gp)}` });
      op(E.fgd, (gp > 0 ? 1 : 0) * (1 - seg(t, 11200, 400)));

      // SCALE: Day 1 -> Day 7, budget follows the winner
      const pan = seg(t, 12000, 500) * (1 - seg(t, 15600, 450));
      const dp = eio(seg(t, 12900, 2700)), day = 1 + Math.round(6 * dp);
      op(E.fbdH, pan);
      put(E.fbdD, TX + TW + 10, 126, 1, pan);
      E.fbdDt.textContent = `${dayWord} ${day}`;
      BR.forEach((_, r) => {
        const v = lerp(BV0[r], BV1[r], dp);
        A(E[`fbf${r}`], { width: (TW * v) / 100 });
        E[`fbp${r}`].textContent = `${Math.round(v)}%`;
        op(E[`fbr${r}`], pan * (r > 1 ? 1 - 0.55 * seg(t, 14000, 900) : 1));
      });
      // editors board, then three fresh variants of the winning hook
      const ed = eo(seg(t, 15800, 600));
      put(E.fed, 290, 250, 0.92 + 0.08 * ed, ed * endFade);
      VX.forEach((vx, k) => {
        const p = eio(seg(t, 16700 + k * 170, 800)), x = lerp(290, vx, p) - CW / 2, y = 250 - CH / 2, z = [1.15, 1.45, 1.8][k];
        A(E[`fvb${k}`], { x, y, width: CW, height: CH });
        A(E[`fvcr${k}`], { x, y, width: CW, height: CH });
        cover(E[`fvi${k}`], x, y, CW, CH, { w: 360, h: 360, f: [[0.5, 0.42], [0.42, 0.4], [0.56, 0.45]][k] }, z);
        put(E[`fvn${k}`], x + 4, y + 4, 1, seg(t, 17300 + k * 170, 300));
        op(E[`fv${k}`], (p > 0 ? Math.min(1, p * 3) : 0) * endFade);
      });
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
      const ch = t < CHAP[1] ? 0 : t < CHAP[2] ? 1 : 2;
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

    // reduced motion: one still frame from the Test chapter, no loop
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      t = 4600;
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
      mq.removeEventListener("change", vb);
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wordsKey]);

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

      <div className="bc-film2" ref={filmRef} data-rv="" style={{ "--d": 240 }}>
        <div className="bc-filmCap">
          <div className="bc-capIn" ref={capRef} />
        </div>
        <div className="bc-filmScene">
          <svg ref={svgRef} viewBox="0 0 800 520" aria-hidden="true" />
        </div>
      </div>

      <ol className="bc-sr" aria-label="How it works">
        {steps.map(([title, kicker, body]) => (
          <li key={title}>{`${title}. ${kicker}. ${body}`}</li>
        ))}
      </ol>
    </div>
  );
}
