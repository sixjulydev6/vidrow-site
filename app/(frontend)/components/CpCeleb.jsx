"use client";

import { useEffect } from "react";

// Celebrity Performance motion, from the mobile performance design. The
// layout is in designs/services/celebrity-performance/celeb.css.
//  - Every screen: cards come in one by one, in reading order, once they are
//    well inside the screen (Why It Works, numbers, network, signals,
//    results); the signal charts build up when a card is mostly on screen;
//    result titles put "× face" on a line of its own.
//  - Phones (700px and below): Face Testing becomes a pinned block driven by
//    scroll, which also moves on by itself after a pause; Why It Works points
//    get their short two-line wording.

const clamp = (v, a, b) => Math.min(b === undefined ? 1 : b, Math.max(a || 0, v));
const $ = (s, r) => (r || document).querySelector(s);
const all = (s, r) => [...(r || document).querySelectorAll(s)];
const plain = (el) => (el ? el.textContent.replace(/\s+/g, " ").trim() : "");

/* ---------------- pinned block: picture on top, words and marks below ----------------
   Scroll picks the step. Stay still for STAY ms and it moves on by itself,
   back to the first step after the last. The page never moves for this: only
   the unseen scroll length below the pinned block changes (--n), so a swipe
   carries on from the step on show.
   words: [number, small label, name, text]; label and text may be empty.
   draw(step, before, part, ms, again) runs on every frame while the block is
   on screen; again: the round starts over */
function scene({ name, words, after, art, draw, phone, calm, offs }) {
  const root = document.createElement("div");
  root.className = `m-scene m-scene--${name}`;
  root.style.setProperty("--n", words.length);
  root.innerHTML = '<div class="m-pin"><div class="m-art" aria-hidden="true"></div><div class="m-capt" aria-hidden="true"></div></div>';
  $(".m-art", root).appendChild(art);
  const box = $(".m-capt", root);
  const marks = document.createElement("div");
  marks.className = "m-steps";
  const caps = words.map((w) => {
    const c = document.createElement("div");
    c.className = "m-cap";
    c.innerHTML =
      `<div class="m-capH"><b class="m-capN"></b><div>${w[1] ? '<p class="m-capK"></p>' : ""}<h3></h3></div></div>` +
      (w[3] ? '<p class="m-capB"></p>' : "");
    $("b", c).textContent = w[0];
    $("h3", c).textContent = w[2];
    if (w[1]) $(".m-capK", c).textContent = w[1];
    if (w[3]) $(".m-capB", c).textContent = w[3];
    marks.appendChild(document.createElement("i"));
    return box.appendChild(c);
  });
  box.appendChild(marks);
  after.parentNode.insertBefore(root, after.nextSibling);

  const STAY = 4500, LAND = 0.3, STEP = 0.6, n = words.length; // STEP: one step is 60svh, as in the style sheet
  let on = -1, last = 0, raf = 0, stale = true;
  let skip = 0, held = 0, finger = false, from = 0, again = false;
  const still = () => { held = 0; };
  const down = () => { finger = true; still(); };
  const up = (t) => { finger = !!(t.touches && t.touches.length); still(); };
  const jump = (by) => { skip = by; root.style.setProperty("--n", n - skip); };
  const place = (r) => skip - r.top / ((STEP * r.height) / (1 + STEP * (n - skip)));
  function frame(now) {
    raf = 0;
    if (!phone.matches) { last = 0; return; }
    let r = root.getBoundingClientRect();
    if (r.top > innerHeight * 0.75 || r.bottom < 0) {
      // off screen: hold still, but keep every part in its place for when it slides in
      if (r.top > innerHeight && skip) { jump(0); from = 0; } // back above it: full length again
      if (stale) { stale = false; draw(Math.max(0, on), on, 0, 0); }
      last = 0;
      return;
    }
    stale = false;
    let auto = false;
    const pinned = r.top <= 0 && r.bottom >= innerHeight;
    held = pinned && !finger && !calm.matches && last && !$("#hx-menu.is-open") ? held + Math.min(100, now - last) : 0;
    if (held >= STAY) {
      const to = (on + 1) % n;
      auto = true; held = 0; again = to === 0; from = LAND;
      jump(skip + to + LAND - place(r));
      r = root.getBoundingClientRect();
    }
    const p = clamp(place(r), 0, n - 0.0001), s = Math.floor(p), before = on;
    if (s !== on) {
      if (!auto) from = 0;
      on = s;
      caps.forEach((c, k) => c.classList.toggle("is-on", k === s));
      all("i", marks).forEach((m, k) => m.classList.toggle("is-now", k === s));
    }
    draw(s, before, clamp((p - s - from) / (1 - from)), last ? Math.min(100, now - last) : 0, again);
    again = false;
    last = now;
    raf = requestAnimationFrame(frame);
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const resize = () => { stale = true; wake(); };
  caps[0].classList.add("is-on");
  marks.firstChild.classList.add("is-now");
  addEventListener("touchstart", down, { passive: true });
  addEventListener("touchend", up, { passive: true });
  addEventListener("touchcancel", up, { passive: true });
  addEventListener("scroll", still, { passive: true });
  addEventListener("scroll", wake, { passive: true });
  addEventListener("resize", resize);
  if (phone.matches) { stale = false; draw(0, -1, 0, 0); } // first picture at once
  wake();
  offs.push(() => {
    cancelAnimationFrame(raf);
    removeEventListener("touchstart", down);
    removeEventListener("touchend", up);
    removeEventListener("touchcancel", up);
    removeEventListener("scroll", still);
    removeEventListener("scroll", wake);
    removeEventListener("resize", resize);
    root.remove();
  });
}

/* ---------------- Face Testing: 600+ faces, fit filter, survey, video test, one face ----------------
   Each step has its own clock and always finishes. */
// where the winning tile of step 4 sits, so step 5 can grow out of that very spot
function winner(st) {
  const tile = $(".is-win .cpft-vtAd", st), fin = $(".cpft-fin", st);
  if (!tile || !fin || !tile.offsetWidth) return;
  let e = tile, x = 0, y = 0;
  while (e && e !== st) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; }
  [["t", y], ["l", x], ["r", st.offsetWidth - x - tile.offsetWidth], ["b", st.offsetHeight - y - tile.offsetHeight]].forEach(([k, v]) =>
    fin.style.setProperty("--w" + k, v + "px")
  );
}
function faces(phone, calm, offs) {
  const sec = $(".cpf"), live = sec && $(".cpft-st", sec);
  if (!live) return;
  const words = all(".cpf-list>li", sec).map((l) => [plain($(".smp-num", l)), plain($(".smp-lead", l)), plain($(".smp-title", l)), plain($(".smp-body", l))]);
  const wrap = document.createElement("div"), st = live.cloneNode(true);
  wrap.className = "cpft m-ft";
  wrap.appendChild(st);
  st.removeAttribute("style");
  st.setAttribute("data-s", 0);
  all("img", st).forEach((im) => im.removeAttribute("loading"));
  // [part, class it gets, when] for every step
  const rows = all(".cpft-svR", st), ads = all(".cpft-vtC", st), told = [$(".cpft-sv", st), $(".cpft-vt", st)];
  const net = all(".cpft-grid .cpft-fa", st).map((f, i) => [f, "on", 100 + i * 14]);
  const parts = [
    net,
    net.map((e) => [e[0], e[1], 0]),
    rows.flatMap((r, k) => { r.classList.add("a"); return [[r, "on", 60 + k * 110], [r, "is-full", 450 + k * 160]]; }).concat([[told[0], "is-told", 1900]]),
    ads.flatMap((c, k) => [[c, "on", 60 + k * 160], [c, "is-full", 700 + k * 160]]).concat([[told[1], "is-told", 1900]]),
    [[$(".cpft-finFace", st), "on", 0]],
  ].map((list) => list.filter((e) => e[0]));
  const END = [1700, 1300, 2600, 2700, 1900];
  let step = -1, t = 0;
  scene({
    name: "faces",
    words,
    after: $(".cpf-body", sec),
    art: wrap,
    phone,
    calm,
    offs,
    draw(s, before, part, ms, again) {
      if (again) parts[2].concat(parts[3]).forEach((e) => e[0].classList.remove(e[1])); // new round: every step plays from its start
      if (s !== step) {
        const back = (s < step && !again) || calm.matches;
        step = s;
        t = back ? END[s] : 0;
        st.setAttribute("data-s", s);
      }
      t = Math.min(END[s], Math.max(t + ms, part * 1.15 * END[s]));
      parts[s].forEach((e) => e[0].classList.toggle(e[1], t >= e[2]));
      wrap.setAttribute("data-t", s + ":" + Math.round(t));
    },
  });
  const spots = () => { winner(live); winner(st); };
  spots();
  addEventListener("resize", spots);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(spots);
  offs.push(() => removeEventListener("resize", spots));
}

/* box titles sit on one line on phones: keep a space where the line break was */
function titles() {
  all(".cps-box h3 br").forEach((b) => {
    if (b.dataset.sp) return;
    b.dataset.sp = "1";
    b.parentNode.insertBefore(document.createTextNode(" "), b);
  });
}

/* the three signal charts: build up when a card is mostly on screen, reset once it has left */
function charts(offs) {
  if (!window.IntersectionObserver) return;
  const cards = all(".cpr-card");
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.intersectionRatio >= 0.6) e.target.setAttribute("data-play", 1);
        else if (!e.isIntersecting) e.target.setAttribute("data-play", 0);
      }),
    { threshold: [0, 0.6] }
  );
  cards.forEach((c) => { c.setAttribute("data-play", 0); io.observe(c); });
  offs.push(() => io.disconnect());
}

/* result titles: brand on line one, "× face" on line two, on every card */
function pairs() {
  all(".cpx-res h3").forEach((h) => {
    if (h.querySelector("span")) return;
    const t = h.textContent, i = t.indexOf("\u00d7");
    if (i < 1) return;
    const s = document.createElement("span");
    s.textContent = t.slice(i);
    h.textContent = t.slice(0, i);
    h.appendChild(s);
  });
}

/* cards come in one by one, in reading order, only when they are well inside
   the screen. On phones the side-scrolling rows stay as they are */
function arrive(phone, calm, offs) {
  const why = $(".cp-card--ad"), GAP = 220;
  if (!window.IntersectionObserver || calm.matches) {
    [why, $(".cp-points")].forEach((e) => { if (e) e.setAttribute("data-go", ""); });
    return;
  }
  const timers = [];
  function seen(el, part, low, go) {
    if (!el) return;
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if ((e.isIntersecting && e.intersectionRatio >= part) || e.boundingClientRect.bottom < 0) {
            io.disconnect();
            go();
          }
        });
      },
      { threshold: [0, part], rootMargin: `0px 0px -${low}% 0px` }
    );
    io.observe(el);
    offs.push(() => io.disconnect());
  }
  if (why) {
    seen($(".cp-faces", why), 0.6, 10, () => why.setAttribute("data-go", ""));
    seen($(".cp-points", why), 0.3, 8, () => $(".cp-points", why).setAttribute("data-go", ""));
  }
  (phone.matches ? [".cpk-grid"] : [".cpk-grid", ".cpn-grid", ".cpr-grid", ".cpx-res"]).forEach((q) => {
    const row = $(q), cards = row ? all("[data-rv]", row) : [];
    let next = 0, timer = 0;
    function pump() {
      timer = 0;
      // waits for its own turn and its own place
      if (next >= cards.length || cards[next].getBoundingClientRect().top > innerHeight * 0.82) return;
      cards[next++].setAttribute("data-go", "");
      timer = setTimeout(pump, GAP);
      timers.push(timer);
    }
    cards.forEach((c) => {
      c.setAttribute("data-seq", "");
      seen(c, 0.01, 18, () => { if (!timer) pump(); });
    });
  });
  offs.push(() => timers.forEach(clearTimeout));
}

/* phones: each point is short, on two lines; wider screens keep the full sentence */
function points(phone, offs) {
  const SHORT = ["Unlocks premium\naudiences", "Cuts CAC as\nspends scale", "Builds lasting\ntrust", "Every hook tested\non data"];
  const li = all(".cp-points li"), full = li.map((e) => e.textContent);
  const set = () => li.forEach((e, i) => { e.textContent = phone.matches && SHORT[i] ? SHORT[i] : full[i]; });
  set();
  phone.addEventListener("change", set);
  offs.push(() => phone.removeEventListener("change", set));
}

export default function CpCeleb() {
  useEffect(() => {
    const phone = matchMedia("(max-width:700px)");
    const calm = matchMedia("(prefers-reduced-motion:reduce)");
    const offs = [];
    const html = document.documentElement;
    html.classList.add("cp-seq");
    // after the page's own effects have settled
    const go = setTimeout(() => {
      titles();
      points(phone, offs);
      pairs();
      charts(offs);
      arrive(phone, calm, offs);
      faces(phone, calm, offs);
    }, 300);
    return () => {
      clearTimeout(go);
      offs.forEach((f) => f());
      html.classList.remove("cp-seq");
    };
  }, []);
  return null;
}
