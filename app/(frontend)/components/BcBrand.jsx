"use client";

import { useEffect } from "react";

// Brand Campaigns motion. The layout is in
// designs/services/brand-campaigns/brand.css.
//  - Why our campaigns work: two moving pictures, solid shapes only (every
//    screen). Each plays while its card is on screen, rests on its finished
//    picture, then starts again.
//  - Make + Amplify: one film. It is being shot, closes in to a reel, then
//    other pages carry the same reel; it folds back and starts over while
//    the section is on screen (every screen).
//  - Phones (700px and below): Why our campaigns work becomes a pinned
//    block; the scroll picks the step.
//  - Product first: the words stand faint, then ink runs through them and
//    "product." snaps in on its black box (the split is in the markup).
//  - What we make: card titles may break between their last two words.

const clamp = (v, a, b) => Math.min(b === undefined ? 1 : b, Math.max(a || 0, v));
const $ = (s, r) => (r || document).querySelector(s);
const all = (s, r) => [...(r || document).querySelectorAll(s)];
const plain = (el) => el.textContent.replace(/\s+/g, " ").trim();

/* ---------------- pinned block: picture on top, words and marks below ----------------
   words: [name, text]; text may be empty.
   draw(step, before, part, ms) runs on every frame while the block is on screen */
function scene({ name, words, after, art, head, draw, phone, offs }) {
  const root = document.createElement("div");
  root.className = `m-scene m-scene--${name}`;
  root.style.setProperty("--n", words.length);
  root.innerHTML = '<div class="m-pin"><div class="m-art" aria-hidden="true"></div><div class="m-capt" aria-hidden="true"></div></div>';
  const stage = $(".m-art", root);
  stage.appendChild(art);
  if (head) {
    // the section heading joins the pinned block; the original stays for larger screens
    const top = head.cloneNode(true);
    top.classList.add("m-head");
    // its parts rise in once the copy itself is on screen
    const rise = all("[data-rv]", top);
    rise.forEach((e) => e.classList.remove("is-in"));
    if (window.IntersectionObserver) {
      const seen = new IntersectionObserver(
        (es) => {
          if (es.some((e) => e.isIntersecting)) {
            seen.disconnect();
            rise.forEach((e) => e.classList.add("is-in"));
          }
        },
        { threshold: 0.4 }
      );
      seen.observe(top);
      offs.push(() => seen.disconnect());
    } else rise.forEach((e) => e.classList.add("is-in"));
    stage.parentNode.insertBefore(top, stage);
    head.classList.add("is-inPin");
  }
  const box = $(".m-capt", root);
  const marks = document.createElement("div");
  marks.className = "m-steps";
  const caps = words.map((w) => {
    const c = document.createElement("div");
    c.className = "m-cap";
    c.innerHTML = "<h3></h3>" + (w[1] ? '<p class="m-capB"></p>' : "");
    $("h3", c).textContent = w[0];
    if (w[1]) $(".m-capB", c).textContent = w[1];
    marks.appendChild(document.createElement("i"));
    return box.appendChild(c);
  });
  box.appendChild(marks);
  after.parentNode.insertBefore(root, after.nextSibling);

  let on = -1, last = 0, raf = 0, stale = true;
  const frame = (now) => {
    raf = 0;
    if (!phone.matches) {
      last = 0;
      return;
    }
    const r = root.getBoundingClientRect();
    // off screen: hold still, but keep every part in its place for when it slides in
    if (stage.getBoundingClientRect().top > innerHeight * 0.8 || r.bottom < 0) {
      if (stale) {
        stale = false;
        draw(Math.max(0, on), on, 0, 0);
      }
      last = 0;
      return;
    }
    stale = false;
    const p = clamp(-r.top / (r.height - innerHeight), 0, 0.9999) * words.length;
    const s = Math.floor(p), before = on;
    if (s !== on) {
      on = s;
      caps.forEach((c, k) => c.classList.toggle("is-on", k === s));
      all("i", marks).forEach((m, k) => m.classList.toggle("is-now", k === s));
    }
    draw(s, before, p - s, last ? Math.min(100, now - last) : 0);
    last = now;
    raf = requestAnimationFrame(frame);
  };
  const wake = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };
  const resize = () => {
    stale = true;
    wake();
  };
  caps[0].classList.add("is-on");
  marks.firstChild.classList.add("is-now");
  addEventListener("scroll", wake, { passive: true });
  addEventListener("resize", resize);
  if (phone.matches) {
    stale = false;
    draw(0, -1, 0, 0); // first picture at once
  }
  wake();
  offs.push(() => {
    cancelAnimationFrame(raf);
    removeEventListener("scroll", wake);
    removeEventListener("resize", resize);
    root.remove();
    if (head) head.classList.remove("is-inPin");
  });
}

/* ---------------- Make + Amplify: one film in one go ----------------
   It is being shot, closes in to a reel, then other pages carry the same
   reel. Then it closes up and starts over, for as long as the section is on
   screen. The side reels are painted from the one video, so a single file
   plays. Steps (classes on .bc-one): s1 film on, s2 film becomes the reel,
   s3 other pages carry it */
const RAIL = [
  // as on the right of a reel: like, comment, share
  "M0-6C-2.500-10.500-10-9-9-2.500-8 2-2.500 5.500 0 8 2.500 5.500 8 2 9-2.500 10-9 2.500-10.500 0-6Z",
  "M7.200 6.200A9 9 0 1 0 2.600 8.600L8.500 9.200Z",
  "M9-8.500-9-3-1.500 1.200 2.500 9ZM9-8.500-1.500 1.200",
];
const short = (m) => (m >= 1 ? m.toFixed(1) + "M" : m > 0 ? Math.round(m * 1000) + "K" : "0");
// counts: likes, comments, shares, in millions
function reel(handle, dot, counts, i) {
  const id = "bcr" + i;
  return (
    `<svg viewBox="0 0 225 400" aria-hidden="true"><defs><linearGradient id="${id}a" x2="0" y2="1"><stop stop-opacity=".45"/><stop offset=".22" stop-opacity="0"/><stop offset=".55" stop-opacity="0"/><stop offset="1" stop-opacity=".65"/></linearGradient>` +
    `<radialGradient id="${id}c"><stop stop-opacity=".5"/><stop offset="1" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="${id}b" y1="1" x2="1" y2="0"><stop stop-color="#feda75"/><stop offset=".4" stop-color="#e1306c"/><stop offset="1" stop-color="#833ab4"/></linearGradient></defs>` +
    `<rect width="225" height="400" fill="url(#${id}a)"/><ellipse cx="208" cy="306" rx="54" ry="112" fill="url(#${id}c)"/><text x="14" y="30" font-size="17" fill="#fff">Reels</text>` +
    `<circle cx="26" cy="372" r="11" fill="${dot}" stroke="url(#${id}b)" stroke-width="2.500"/><text class="hd" x="45" y="377" fill="#fff">${handle}</text>` +
    '<g class="rail">' +
    RAIL.map(
      (d, k) =>
        `<g transform="translate(204 ${262 + k * 40})"><path d="${d}" transform="scale(.850)" ${k ? 'fill="none" stroke="#fff" stroke-width="1.900" stroke-linejoin="round" stroke-linecap="round"' : 'fill="#ff3b4e"'}/><text class="lk" y="19" text-anchor="middle" fill="#fff" data-m="${counts[k]}">${short(counts[k])}</text></g>`
    ).join("") +
    "</g></svg>"
  );
}
function one(phone, calm, offs) {
  const flow = $(".bc-amp .bc-flow");
  if (!flow) return;
  const DIR = "/services/brand-campaigns/";
  const SPREAD = [["@creator", "#f5fa5e", [1.8, 0.021, 0.64]], ["@memepage", "#715be4", [3.1, 0.046, 1.2]]];
  const says = all(".bc-stepLabel", flow).map(plain);
  const root = document.createElement("div");
  root.className = "bc-one";
  root.innerHTML =
    '<div class="bc-oneIn">' +
    '<div class="bc-oneStage" role="img" aria-label="A brand film being shot, then the same film playing as a reel on several Instagram pages">' +
    `<div class="bc-take"><video muted loop playsinline webkit-playsinline preload="none" poster="${DIR}helium-making.webp" tabindex="-1"></video><div class="bc-cam"><span class="bc-filmCorners"></span><span class="bc-filmRec">REC</span><span class="bc-filmSpec">4K · 24 fps</span><span class="bc-filmName">00:00:00</span></div></div>` +
    `<div class="bc-post bc-post--main">${reel("@yourbrand", "#fff", [4.2, 0.058, 1.6], 0)}</div>` +
    SPREAD.map((p, i) => `<div class="bc-post"><canvas width="270" height="480"></canvas>${reel(p[0], p[1], p[2], i + 1)}</div>`).join("") +
    '</div><div class="bc-oneSay"></div></div>';
  const say = $(".bc-oneSay", root);
  says.forEach((w) => {
    const p = document.createElement("p");
    p.className = "bc-say";
    const sp = document.createElement("span");
    sp.textContent = w;
    p.appendChild(sp);
    say.appendChild(p);
  });
  flow.parentNode.insertBefore(root, flow.nextSibling);

  const video = $("video", root), clock = $(".bc-filmName", root), still = new Image(), likes = all(".lk", root);
  let waits = [], raf = 0, from = 0, spread = 0, on = false;
  const screens = all("canvas", root).map((c) => ({ el: c, pen: c.getContext("2d") }));
  video.muted = true;
  function paint() {
    const ready = video.readyState > 1, src = ready ? video : still;
    const w = ready ? video.videoWidth : still.naturalWidth, h = ready ? video.videoHeight : still.naturalHeight, cut = (h * 9) / 16;
    if (w) screens.forEach((c) => { if (c.el.offsetParent) c.pen.drawImage(src, (w - cut) / 2, 0, cut, h, 0, 0, 270, 480); });
  }
  still.onload = paint;
  still.src = DIR + "helium-making.webp";
  const two = (n) => (n < 10 ? "0" : "") + n;
  // the numbers climb from nothing while the reels spread
  function count(now) {
    let k = spread ? clamp((now - spread) / 900) : 0;
    k = 1 - Math.pow(1 - k, 3);
    likes.forEach((e) => {
      const s = short(e.getAttribute("data-m") * k);
      if (e.textContent !== s) e.textContent = s;
    });
  }
  function tick(now) {
    raf = on ? requestAnimationFrame(tick) : 0;
    if (root.classList.contains("s2")) {
      paint();
      count(now);
    } else {
      const f = Math.floor((now - from) * 0.024);
      clock.textContent = "00:" + two(Math.floor(f / 24)) + ":" + two(f % 24);
    }
  }
  const at = (ms, go) => waits.push(setTimeout(go, ms));
  // one round: shot for `make` ms, closes in, spreads, stays, folds back, opens up to the shoot again
  function round(make) {
    waits = [];
    at(make, () => { spread = 0; paint(); count(0); root.classList.add("s2"); });
    at(make + 420, () => { spread = performance.now(); root.classList.add("s3"); });
    at(make + 3000, () => root.classList.remove("s3"));
    at(make + 3320, () => { from = performance.now(); root.classList.remove("s2"); round(2000); });
  }
  function load() {
    if (!video.getAttribute("src")) {
      video.preload = "auto";
      video.src = DIR + "helium-making.mp4";
    }
  }
  function run() {
    const p = on && video.paused && video.play();
    if (p && p.catch) p.catch(() => {});
  }
  // phones pause the film on their own (battery saver, app switch, screen lock): start it again
  const onPause = () => { if (on && !document.hidden) setTimeout(run, 250); };
  const onVis = () => { if (!document.hidden) run(); };
  video.addEventListener("canplay", run); // a start that came before the file was ready
  video.addEventListener("pause", onPause);
  document.addEventListener("visibilitychange", onVis);
  addEventListener("pageshow", run);
  addEventListener("touchend", run, { passive: true });
  function play() {
    if (on) return;
    on = true;
    spread = 0;
    from = performance.now();
    load();
    try { video.currentTime = 0; } catch (e) {}
    run();
    root.classList.add("s1");
    round(1600);
    raf = requestAnimationFrame(tick);
  }
  function reset() {
    if (!on) return;
    on = false;
    waits.forEach(clearTimeout);
    waits = [];
    cancelAnimationFrame(raf);
    video.pause();
    root.classList.remove("s1", "s2", "s3");
  }
  const cleanup = () => {
    reset();
    document.removeEventListener("visibilitychange", onVis);
    removeEventListener("pageshow", run);
    removeEventListener("touchend", run);
    root.remove();
  };
  if (calm.matches || !window.IntersectionObserver) {
    root.classList.add("s1", "s2", "s3");
    offs.push(cleanup);
    return;
  }
  const near = new IntersectionObserver(
    (es) => { if (es.some((e) => e.isIntersecting)) { near.disconnect(); load(); } },
    { rootMargin: "900px 0px" }
  );
  near.observe(root);
  const watch = new IntersectionObserver(
    (es) => {
      const e = es[es.length - 1];
      if (!e.isIntersecting) reset();
      else if (e.intersectionRatio >= (phone.matches ? 0.3 : 0.5)) play();
    },
    { threshold: [0, 0.3, 0.5] }
  );
  watch.observe($(".bc-oneStage", root));
  offs.push(() => {
    near.disconnect();
    watch.disconnect();
    cleanup();
  });
}

/* ---------------- Why our campaigns work: the two moving pictures ----------------
   Drawn at the size of their box, so desktop cards and the phone's upright
   screen share them. draw(t) draws any moment; END is the finished picture */
const INK = "#121212", ACID = "#f5f978", VIO = "#715be4", SOFT = "#e6e5ec", TXT = `font-weight="600" fill="${INK}"`;
const CHECK = `<rect x="-14" y="-14" width="28" height="28" fill="${INK}"/><path d="M-6.6 -1L-2.2 3.4L6.6 -5.4L8.9 -3.1L-2.2 8L-8.9 1.3Z" fill="${ACID}"/>`;
const seg = (t, a, d) => clamp((t - a) / d);
const out = (p) => 1 - Math.pow(1 - p, 3);
const soft = (p) => p * p * p * (p * (p * 6 - 15) + 10);
const lerp = (a, b, p) => a + (b - a) * p;
const mix = (a, b, p) => "rgb(" + a.map((v, i) => Math.round(lerp(v, b[i], p))).join(",") + ")";
function set(el, k, v) {
  const c = el._c || (el._c = {});
  if (c[k] !== v) {
    c[k] = v;
    if (k === "opacity") el.style.opacity = v;
    else el.setAttribute(k, v);
  }
}
function A(el, o) {
  for (const k in o) set(el, k, typeof o[k] === "number" ? o[k].toFixed(2) : o[k]);
}
function put(el, x, y, s, o) {
  set(el, "transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) scale(${Math.max(0.001, s).toFixed(4)})`);
  set(el, "opacity", clamp(o).toFixed(3));
}
function picture(inner, layout, render) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  let W = 0, H = 0;
  svg.setAttribute("class", "bw-film");
  svg.innerHTML = inner;
  all("rect", svg).forEach((e) => e.setAttribute("rx", 2)); // same 2px corners as the page
  return {
    el: svg,
    draw(t) {
      const b = svg.getBoundingClientRect();
      if (!b.width) return;
      if (Math.abs(b.width - W) > 0.5 || Math.abs(b.height - H) > 0.5) {
        W = b.width;
        H = b.height;
        svg.setAttribute("viewBox", `0 0 ${W.toFixed(1)} ${H.toFixed(1)}`);
        layout(W, H);
      }
      render(t);
      svg.setAttribute("data-t", Math.round(t));
    },
  };
}

/* four messages; a glass passes over each while its result fills. The
   strongest one takes the full width and turns solid yellow */
function message() {
  const FILL = [0.42, 0.62, 0.3, 0.95], WIN = 3, I4 = [0, 1, 2, 3], AT = 1300, GO = 800, PICK = 4500, CW = 240, CH = 88;
  let h = "";
  I4.forEach((i) => {
    h +=
      `<g class="msg"><rect class="bg" y="-44" height="88" fill="#fff"/><rect class="tile" y="-16" width="32" height="32" fill="${SOFT}"/>` +
      `<text class="let" y="5" text-anchor="middle" font-size="14" ${TXT}>${"ABCD"[i]}</text><rect class="l1" y="-11" width="70" height="8" fill="#d6d4df"/><rect class="l2" y="4" width="46" height="8" fill="${SOFT}"/>` +
      `<rect class="off" y="-4" height="9" fill="${INK}" fill-opacity=".08"/><rect class="on" y="-4" height="9" fill="${i === WIN ? VIO : "#b9aef3"}"/>` +
      (i === WIN ? `<g class="ok">${CHECK}</g>` : "") +
      "</g>";
  });
  h +=
    `<text class="end" font-size="16" ${TXT}>Hero message</text>` +
    `<g class="mag"><path d="M15 15L31 31" stroke="${VIO}" stroke-width="8"/><circle r="20" fill="#fff" fill-opacity=".45" stroke="${VIO}" stroke-width="5"/></g>`;
  let L = {}, q;
  const pic = picture(
    h,
    (W, H) => {
      const wide = W > 440, pad = wide ? 40 : 16, g = wide ? 18 : 12;
      const s = wide ? (W - pad * 2 - g) / 2 / CW : Math.min(1, (H - 32 - g * 3) / 4 / CH);
      const dx = CW * s + g, dy = CH * s + g, cx = W / 2, cy = H / 2 + (wide ? 6 : 0), big = wide ? s * 1.3 : Math.max(s, 1.1);
      L = {
        s,
        cw: wide ? CW : (W - pad * 2) / s,
        cx,
        cy: cy - 14,
        big,
        full: (W - pad * 2) / big,
        p: I4.map((i) => (wide ? [cx + (i % 2 ? 0.5 : -0.5) * dx, cy + (i > 1 ? 0.5 : -0.5) * dy] : [cx, cy + (i - 1.5) * dy])),
      };
      A(q.end, { x: pad, y: L.cy + (CH * big) / 2 + 32 });
    },
    (t) => {
      const w = soft(seg(t, PICK, 1200));
      q.msg.forEach((m, i) => {
        const a = out(seg(t, 100 + i * 130, 1000)), p = L.p[i];
        let x = p[0], y = p[1] + 22 * (1 - a), s = L.s, o = a, cw = L.cw;
        if (i !== WIN) o *= 1 - soft(seg(t, PICK, 500));
        else {
          x = lerp(x, L.cx, w);
          y = lerp(y, L.cy, w);
          s = lerp(s, L.big, w);
          cw = lerp(L.cw, L.full, w);
        }
        const l = -cw / 2, bar = cw - 166; // everything hangs from the left edge; only the result bar grows with the card
        A(m.bg, { x: l, width: cw });
        A(m.tile, { x: l + 18 });
        A(m.let, { x: l + 34 });
        A(m.l1, { x: l + 64 });
        A(m.l2, { x: l + 64 });
        A(m.off, { x: l + 148, width: bar });
        A(m.on, { x: l + 148, width: bar * FILL[i] * soft(seg(t, AT + i * GO - 150, 900)) });
        if (m.ok) put(m.ok, cw / 2 - 9 / s, -44 + 9 / s, (18 / 28 / s) * (0.6 + 0.4 * out(seg(t, PICK + 1000, 700))), seg(t, PICK + 1000, 350));
        put(m.el, x, y, s, o);
      });
      const m = q.msg[WIN];
      set(m.bg, "fill", mix([255, 255, 255], [245, 249, 120], w));
      set(m.tile, "fill", mix([230, 229, 236], [18, 18, 18], w));
      set(m.let, "fill", mix([18, 18, 18], [255, 255, 255], w));
      set(m.l1, "fill", mix([214, 212, 223], [18, 18, 18], w));
      set(m.l2, "fill", mix([230, 229, 236], [170, 172, 92], w));
      set(q.end, "opacity", soft(seg(t, PICK + 1000, 500)).toFixed(3));
      let gx = L.p[0][0] + 20 * L.s, gy = L.p[0][1] - 50 * L.s;
      for (let k = 0; k < 4; k++) {
        const e = soft(seg(t, AT - 500 + k * GO, 650));
        gx = lerp(gx, L.p[k][0] + 66 * L.s, e);
        gy = lerp(gy, L.p[k][1] + 4 * L.s, e);
      }
      put(q.mag, gx, gy, L.s, soft(seg(t, AT - 500, 400)) * (1 - soft(seg(t, PICK - 200, 400))));
    }
  );
  q = {
    end: $(".end", pic.el),
    mag: $(".mag", pic.el),
    msg: all(".msg", pic.el).map((g) => {
      const m = { el: g };
      ["bg", "tile", "let", "l1", "l2", "off", "on", "ok"].forEach((c) => (m[c] = $("." + c, g)));
      return m;
    }),
  };
  pic.END = 6300;
  return pic;
}

/* three plain figures, no features. Each gets a score out of five blocks; the
   one with all five turns yellow */
const HAIR = [
  '<path d="M31 46C30 24 39 17 50 17S70 24 69 46H66C66 37 60 31 50 31S34 37 34 46Z"/>',
  '<path d="M31 46C29 23 39 16 51 16C64 16 71 25 69 46H66C66 38 63 32 58 29C50 32 41 31 37 30C35 34 34 39 34 46Z"/>',
  '<path d="M28 66V40C28 24 38 16 50 16S72 24 72 40V66H64V40C60 36 54 32 50 28C46 32 40 36 36 40V66Z"/>',
];
function survey(phone) {
  const N = [3, 5, 2], PICK = 1, T0 = 1200, STEP = 300;
  let h = "";
  N.forEach((n, i) => {
    h +=
      `<g class="who"><rect class="bg" fill="#fff"/><g class="man"><path class="body" d="M14 100C14 80 30 72 50 72S86 80 86 100Z" fill="#c9c5dc"/><path class="neck" d="M42 56H58V76Q50 82 42 76Z" fill="#e6e4ee"/><ellipse class="head" cx="50" cy="43" rx="18" ry="21" fill="#e6e4ee"/><g class="hair" fill="#c9c5dc">${HAIR[i]}</g></g>` +
      `<text class="nm" font-size="15" ${TXT}>Celeb ${i + 1}</text>`;
    for (let k = 0; k < 5; k++) h += '<rect class="off" fill="#e0dfe7"/>';
    for (let k = 0; k < n; k++) h += `<rect class="on" fill="${i === PICK ? VIO : "#a9a4c4"}"/>`;
    h += "</g>";
  });
  h += `<text class="fit" font-size="16" ${TXT}>Best fit</text><g class="ok">${CHECK}</g>`;
  let L = {}, q;
  const pic = picture(
    h,
    (W, H) => {
      const wide = W > 440, pad = wide ? 40 : 16, g = wide ? 18 : 12, tw = (W - pad * 2 - g * 2) / 3, th = Math.min(tw, 170);
      const small = phone.matches, gp = small ? 3 : wide ? 5 : 4, b = Math.min(small ? 11 : 28, (tw - gp * 4) / 5);
      const nameY = small ? 22 : 27, boxY = small ? 32 : 42, top = (H - (30 + th + boxY + b)) / 2 + 30;
      L = { x: [0, 1, 2].map((i) => pad + i * (tw + g)), top, tw, b };
      q.who.forEach((w) => {
        A(w.bg, { width: tw, height: th });
        A(w.man, { transform: `translate(${(tw - th) / 2} 0) scale(${th / 100})` });
        A(w.nm, { x: 0, y: th + nameY, "font-size": small ? 13 : 15 });
        [w.off, w.on].forEach((r) => r.forEach((e, k) => A(e, { x: k * (b + gp), y: th + boxY, width: b, height: b })));
      });
      A(q.fit, { x: L.x[PICK], y: top - 13 });
    },
    (t) => {
      const pick = T0 + 5 * STEP + 700, w = soft(seg(t, pick, 900));
      q.who.forEach((e, i) => {
        const a = out(seg(t, 100 + i * 140, 1000));
        e.on.forEach((r, k) => set(r, "opacity", soft(seg(t, T0 + k * STEP, 550)).toFixed(3)));
        put(e.el, L.x[i], L.top + 22 * (1 - a), 1, a * (i === PICK ? 1 : 1 - 0.5 * w));
      });
      const m = q.who[PICK];
      set(m.bg, "fill", mix([255, 255, 255], [245, 249, 120], w));
      set(m.body, "fill", mix([201, 197, 220], [18, 18, 18], w));
      set(m.hair, "fill", mix([201, 197, 220], [18, 18, 18], w));
      [m.head, m.neck].forEach((e) => set(e, "fill", mix([230, 228, 238], [255, 255, 255], w)));
      set(q.fit, "opacity", soft(seg(t, pick + 500, 500)).toFixed(3));
      put(q.ok, L.x[PICK] + L.tw - 9, L.top + 9, (18 / 28) * (0.6 + 0.4 * out(seg(t, pick + 600, 700))), seg(t, pick + 600, 350));
    }
  );
  q = {
    fit: $(".fit", pic.el),
    ok: $(".ok", pic.el),
    who: all(".who", pic.el).map((g) => {
      const m = { el: g, off: all(".off", g), on: all(".on", g) };
      ["bg", "man", "body", "neck", "head", "hair", "nm"].forEach((c) => (m[c] = $("." + c, g)));
      return m;
    }),
  };
  pic.END = T0 + 5 * STEP + 700 + 1400;
  return pic;
}
const makeArt = (kind, phone) => (kind === "survey" ? survey(phone) : message());

/* larger screens: each card plays while it is on screen, rests on its finished
   picture, then starts again */
function why(phone, calm, offs) {
  const REST = 2600;
  all(".bc-whyArt").forEach((box) => {
    const pic = makeArt(box.getAttribute("data-art"), phone);
    let t = 0, last = 0, raf = 0, seen = false, io;
    box.appendChild(pic.el);
    const frame = (now) => {
      raf = 0;
      if (!seen || phone.matches) {
        last = 0;
        return;
      }
      t += last ? Math.min(100, now - last) : 0;
      last = now;
      if (t > pic.END + REST + 800) t = 0;
      pic.draw(Math.min(t, pic.END));
      pic.el.style.opacity = 1 - soft(seg(t, pic.END + REST, 700));
      raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (calm.matches || !window.IntersectionObserver) pic.draw(pic.END);
      else if (!raf) raf = requestAnimationFrame(frame);
    };
    if (window.IntersectionObserver && !calm.matches) {
      io = new IntersectionObserver(
        (es) => {
          seen = es[es.length - 1].isIntersecting;
          if (seen) wake();
        },
        { threshold: 0.35 }
      );
      io.observe(box);
    }
    pic.draw(calm.matches ? pic.END : 0);
    const resize = () => {
      if (calm.matches || seen) wake();
      else pic.draw(Math.min(t, pic.END));
    };
    addEventListener("resize", resize);
    offs.push(() => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      removeEventListener("resize", resize);
      pic.el.remove();
    });
  });
}

/* phones: the same two pictures, one after the other in the pinned screen */
function whyPhone(phone, calm, offs) {
  const grid = $(".bc-whys");
  if (!grid) return;
  const cards = all(".bc-why", grid);
  const words = cards.map((c) => [plain($("h3", c)), plain($("p", c))]);
  const pics = cards.map((c) => makeArt($(".bc-whyArt", c)?.getAttribute("data-art"), phone));
  if (!pics.length) return;
  const box = document.createElement("div");
  let step = -1, t = 0;
  box.style.cssText = "position:absolute;inset:0";
  pics.forEach((p) => {
    p.el.classList.add("m-pic");
    box.appendChild(p.el);
  });
  scene({
    name: "why",
    words,
    after: grid,
    art: box,
    head: $(".bc-procHead"),
    phone,
    offs,
    draw(s, before, part, ms) {
      if (s !== step) {
        t = s < step || calm.matches ? pics[s].END : 0;
        step = s;
        pics.forEach((p, k) => p.el.classList.toggle("is-act", k === s));
      }
      t = Math.min(pics[s].END, Math.max(t + ms, Math.min(t + ms * 5, part * 1.15 * pics[s].END)));
      pics[s].draw(t);
    },
  });
}

/* Product first: inked in quickly when the section is reached, then
   "product." snaps in on its black box. The spans and their timings are in
   the markup; this only switches the effect on */
function first(calm, offs) {
  const h = $(".bc-firstH");
  if (!h || calm.matches || !window.IntersectionObserver) return;
  h.classList.add("is-split");
  void h.offsetWidth;
  const io = new IntersectionObserver(
    (es) => {
      if (es[es.length - 1].isIntersecting) {
        h.classList.add("is-on");
        io.disconnect();
      }
    },
    { rootMargin: "0px 0px -28% 0px", threshold: 0.5 }
  );
  io.observe(h);
  offs.push(() => {
    io.disconnect();
    h.classList.remove("is-split", "is-on");
  });
}

/* the site glues the last two words of a heading; the card titles need that
   space to break */
function titles() {
  all(".bc-kinds .bc-card h3").forEach((h) => {
    if (h.firstChild && h.firstChild.nodeType === 3) h.firstChild.data = h.firstChild.data.replace(/\u00a0/g, " ");
  });
}

export default function BcBrand() {
  useEffect(() => {
    const phone = matchMedia("(max-width:700px)");
    const calm = matchMedia("(prefers-reduced-motion:reduce)");
    const offs = [];
    // after the page has settled, as on the design
    const go = setTimeout(() => {
      titles();
      first(calm, offs);
      one(phone, calm, offs);
      why(phone, calm, offs);
      whyPhone(phone, calm, offs);
    }, 300);
    return () => {
      clearTimeout(go);
      offs.forEach((f) => f());
    };
  }, []);
  return null;
}
