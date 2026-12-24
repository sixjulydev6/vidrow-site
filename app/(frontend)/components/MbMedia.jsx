"use client";

import { useEffect } from "react";

// Media Buying behaviour from the mobile performance design. The layout is in
// designs/services/media-buying/media.css.
//  - Every screen: "Last synced" in the Alpha window shows the visitor's own
//    time and ticks; equation box titles keep a space where they break.
//  - Phones (700px and below): Meet Alpha becomes a pinned block. Its five
//    scenes change by themselves and loop; scrolling also moves the step.

const clamp = (v, a, b) => Math.min(b === undefined ? 1 : b, Math.max(a || 0, v));
const $ = (s, r) => (r || document).querySelector(s);
const all = (s, r) => [...(r || document).querySelectorAll(s)];
const plain = (el) => (el ? el.textContent.replace(/\s+/g, " ").trim() : "");

/* ---------------- pinned block: picture on top, words and marks below ----------------
   Steps change by themselves and loop; scrolling also moves to the next or
   previous step. draw(step, before, scrolled, ms) runs on every frame while
   the block is on screen and answers true once the step has been shown long
   enough */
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
    c.innerHTML = '<div class="m-capH"><b class="m-capN"></b><h3></h3></div><p class="m-capB"></p>';
    $("b", c).textContent = w[0];
    $("h3", c).textContent = w[1];
    $(".m-capB", c).textContent = w[2];
    marks.appendChild(document.createElement("i"));
    return box.appendChild(c);
  });
  box.appendChild(marks);
  after.parentNode.insertBefore(root, after.nextSibling);
  let on = -1, last = 0, raf = 0, stale = true, turns = 0, was = 0;
  const count = words.length;
  function frame(now) {
    raf = 0;
    if (!phone.matches) { last = 0; return; }
    const r = root.getBoundingClientRect();
    if (r.top > innerHeight * 0.75 || r.bottom < 0) {
      // off screen: hold still, but keep every part in its place for when it slides in
      if (stale) { stale = false; draw(Math.max(0, on), on, 0, 0); }
      last = 0;
      return;
    }
    stale = false;
    const p = clamp(-r.top / (r.height - innerHeight), 0, 0.9999) * count, s = (Math.floor(p) + turns) % count, before = on;
    if (s !== on) {
      on = s;
      caps.forEach((c, k) => c.classList.toggle("is-on", k === s));
      all("i", marks).forEach((m, k) => m.classList.toggle("is-now", k === s));
    }
    const done = draw(s, before, p - was, last ? Math.min(100, now - last) : 0);
    was = p;
    if (done && !calm.matches && r.top < innerHeight * 0.4 && r.bottom > innerHeight * 0.6) turns = (turns + 1) % count;
    last = now;
    raf = requestAnimationFrame(frame);
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const resize = () => { stale = true; wake(); };
  caps[0].classList.add("is-on");
  marks.firstChild.classList.add("is-now");
  addEventListener("scroll", wake, { passive: true });
  addEventListener("resize", resize);
  if (phone.matches) { stale = false; draw(0, -1, 0, 0); } // first picture at once
  wake();
  offs.push(() => {
    cancelAnimationFrame(raf);
    removeEventListener("scroll", wake);
    removeEventListener("resize", resize);
    root.remove();
  });
}

/* ---------------- Meet Alpha: five scenes, each with its own clock ----------------
   The clock runs by itself, or faster if you scroll faster. A finished scene
   holds for a moment, then the next one starts; after the last comes the
   first again. */
function alpha(phone, calm, offs) {
  const live = $(".mb-tool .mba"), src = live && $(".mba-aw", live);
  if (!src) return;
  const words = all(".mba-i", live).map((li) => [plain($(".mba-n", li)), plain($(".mba-t", li)), plain($(".mba-p p", li))]);
  const wrap = document.createElement("div");
  wrap.className = "mba m-alW";
  const aw = src.cloneNode(true);
  ["role", "aria-label", "style"].forEach((a) => aw.removeAttribute(a));
  wrap.appendChild(aw);
  all(".mba-side", aw).forEach((x) => x.remove());
  all("img", aw).forEach((i) => i.removeAttribute("loading"));
  // narrow phones: no room for both words over one column
  if (innerWidth < 375) all(".mba-an__k", aw).forEach((k) => { if (plain(k) === "Brand ads") k.lastChild.nodeValue = "Brand"; });
  $(".mba-cur", aw).removeAttribute("style");
  const scenes = all(".mba-sc", aw), cur = $(".mba-cur", aw);
  const END = [4400, 5600, 4700, 4300, 4100], HOLD = [1100, 900, 1200, 2400, 1500];
  const EXTRA = [
    [],
    [[".mba-dr__c", 1200], [".mba-dr", 0]],
    [],
    [[".mba-rp", 1500], [".mba-ask", 1500], [".mba-ask__me", 2000], [".mba-ask__q", 2000], [".mba-ask__al", 2500], [".mba-ask__typing", 2500, 3400], [".mba-ask__a", 3500]],
    [],
  ];
  let held = 0;
  const parts = scenes.map((sc, i) => {
    sc.classList.remove("is-act", "is-play", "is-drawn");
    return all('[style*="--t"]', sc)
      .map((el) => [el, parseFloat(el.style.getPropertyValue("--t")) || 0])
      .concat(EXTRA[i].map((e) => [$(e[0], sc), e[1], e[2]]))
      .filter((e) => e[0]);
  });
  // 01: the Expert's cursor walks the plan
  const rows = all(".mba-pl__r", scenes[0]);
  const WALK = [
    [200, $(".mba-ch:last-child", rows[0])],
    [950, $(".mba-ch:last-child", rows[1])],
    [1700, $(".mba-pl__bar", rows[2])],
    [2600, all(".mba-pl__ads>span", rows[3])[1]],
    [3900, $(".mba-pl__ok", rows[3])],
  ];
  let at = -2;
  function walk(t) {
    let k = -1;
    WALK.forEach((w, i) => { if (t >= w[0]) k = i; });
    if (k === at) return;
    at = k;
    const a = aw.getBoundingClientRect();
    let x = a.width * 0.8, y = a.height * 0.92;
    // own offsets, so a part still sliding in is measured where it will rest
    if (k >= 0 && WALK[k][1]) {
      const el = WALK[k][1];
      x = el.offsetWidth * 0.6;
      y = el.offsetHeight * 0.55;
      for (let n = el; n && n !== aw; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
    }
    cur.style.transform = `translate(${Math.round(Math.min(x, a.width - 66))}px,${Math.round(Math.min(y, a.height - 34))}px)`;
  }
  const day = $(".mba-bdDay", scenes[2]), bars = all(".mba-bd__r", scenes[2]);
  let shown = -1;
  const BD = [[25, 25, 25, 25], [31, 22, 26, 21], [36, 18, 27, 19], [41, 14, 28, 17], [45, 11, 28, 16], [49, 8, 28, 15], [52, 6, 28, 14]];
  const nums = all("b[data-to]", scenes[3]);
  let step = -1, t = 0;
  // 02: the picture moves in on "Upload from Drive", the cursor presses it,
  // then it moves back out and the ads go live
  const drive = $(".mba-dr", scenes[1]), rest = [$(".mba-h>b", scenes[1]), $(".mba-sub", scenes[1]), $(".mba-ln", scenes[1])].filter(Boolean);
  const ease = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
  function zoom(t) {
    if (!drive) return;
    const z = ease(clamp((t - 150) / 750)) * (1 - ease(clamp((t - 2750) / 750))), sc = scenes[1];
    rest.forEach((el) => { el.style.opacity = z ? (1 - 0.82 * z).toFixed(3) : ""; });
    if (!z) { sc.style.transform = ""; return; }
    let x = drive.offsetWidth / 2, y = drive.offsetHeight / 2;
    const W = sc.offsetWidth, H = sc.offsetHeight;
    for (let n = drive; n && n !== sc; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
    const k = 1 + (Math.min(2.4, (W * 0.74) / drive.offsetWidth) - 1) * z;
    sc.style.transformOrigin = "0 0";
    sc.style.transform = `translate(${((W / 2 - x) * z + x - x * k).toFixed(2)}px,${((H * 0.42 - y) * z + y - y * k).toFixed(2)}px) scale(${k.toFixed(4)})`;
  }
  const text = (el, v) => { if (el.textContent !== v) el.textContent = v; };
  function paint() {
    parts[step].forEach((e) => e[0].classList.toggle("on", t >= e[1] && !(t >= e[2])));
    if (step === 0) walk(t);
    if (step === 1) zoom(t);
    if (step === 2 && day) {
      const d = clamp(Math.floor((t - 600) / 640) + 1, 0, 6);
      if (d !== shown) {
        shown = d;
        day.textContent = "Day " + (d + 1);
        bars.forEach((r, i) => {
          $(".mba-bd__t i", r).style.width = BD[d][i] + "%";
          $(".mba-bd__pc", r).textContent = BD[d][i] + "%";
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
  }
  scene({
    name: "alpha",
    words,
    after: live,
    art: wrap,
    phone,
    calm,
    offs,
    draw(s, before, moved, ms) {
      if (s !== step) {
        step = s; t = 0; held = 0; moved = 0;
        scenes[s].classList.remove("is-play");
        paint();
        void scenes[s].offsetWidth; // start clean, without fading old parts out
        scenes.forEach((sc, k) => sc.classList.toggle("is-act", k === s));
        scenes[s].classList.add("is-play");
        cur.classList.toggle("is-on", s === 0);
        aw.setAttribute("data-s", s);
        if (calm.matches) t = END[s];
      }
      if (t >= END[s]) held += ms;
      t = Math.min(END[s], t + Math.max(ms, moved * 1.15 * END[s]));
      paint();
      return held >= HOLD[s];
    },
  });
}

/* "Last synced" shows the visitor's own time and ticks. Starts once the window
   has been set up (--k), so its first render is left alone */
function clock(offs) {
  const aw = $(".mba-fit .mba-aw"), el = $(".mba-fit .mba-sync");
  if (!el) return;
  const tick = () => {
    if (aw && aw.style.getPropertyValue("--k"))
      el.textContent = "Last synced " + new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", second: "2-digit" });
  };
  tick();
  const id = setInterval(tick, 1000);
  offs.push(() => clearInterval(id));
}

/* phone footer buttons: short names for screen readers, as on the buttons */
function labels(phone) {
  all(".vfoot__cta").forEach((a) => {
    if (phone.matches) a.setAttribute("aria-label", /ghost/.test(a.className) ? "See work" : "Free ad audit");
    else a.removeAttribute("aria-label");
  });
}

export default function MbMedia() {
  useEffect(() => {
    const phone = matchMedia("(max-width:700px)");
    const calm = matchMedia("(prefers-reduced-motion:reduce)");
    const offs = [];
    const relabel = () => labels(phone);
    const go = setTimeout(() => {
      relabel();
      phone.addEventListener("change", relabel);
      offs.push(() => phone.removeEventListener("change", relabel));
      clock(offs);
      all(".mb-eqBox h3 br").forEach((br) => {
        if (br.dataset.sp) return;
        br.dataset.sp = "1";
        br.parentNode.insertBefore(document.createTextNode(" "), br);
      });
      alpha(phone, calm, offs);
    }, 300);
    return () => {
      clearTimeout(go);
      offs.forEach((f) => f());
    };
  }, []);
  return null;
}
