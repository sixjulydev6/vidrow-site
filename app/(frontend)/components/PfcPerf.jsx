"use client";

import { useEffect } from "react";

// Performance Creatives, from the mobile performance design (perf.js and
// mobile-fixes.js). Works on the page's own markup once it is in place.
//  - How It Works: a ring with the four steps on it; inside, a script becomes
//    three hooks, the hooks become ads, the formats are ranked, and that sets
//    the next batch. Phones: pinned, scroll picks the step.
//  - Our Approach: five cards in a row that scrolling moves along; phones swipe
//    it, with marks under it. Each card gets its icon.
//  - Hit Rate: the four cards rise together once the row is in view.
//  - The Engine: pointing at a card plays its picture again; on phones every
//    card gets the tallest card's height and a chart plays once all of it is
//    on screen.
//  - Formats: one mark per video under the row, on phones.
// The look is in services/performance-creatives/{perf,pfc-phone}.css.

const INK = "#121212", ACID = "#f5f978";
const cW = [255, 255, 255], cI = [18, 18, 18], cY = [245, 249, 120], cV = [113, 91, 228];
const STEP = [0, 3300, 6200, 9100], STOP = [3200, 6100, 9000, 12400];

const $ = (s, r) => (r || document).querySelector(s);
const all = (s, r) => [...(r || document).querySelectorAll(s)];
const clamp = (v, a, b) => Math.min(b === undefined ? 1 : b, Math.max(a || 0, v));
const plain = (el) => el.textContent.replace(/\s+/g, " ").trim();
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
  set(el, "transform", "translate(" + x.toFixed(2) + " " + y.toFixed(2) + ") scale(" + Math.max(0.001, s).toFixed(4) + ")");
  set(el, "opacity", clamp(o).toFixed(3));
}

function picture(inner, layout, render) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  let W = 0, H = 0;
  svg.setAttribute("class", "bw-film");
  svg.innerHTML = inner;
  all("rect", svg).forEach((e) => {
    if (!e.hasAttribute("rx")) e.setAttribute("rx", 2);
  });
  return {
    el: svg,
    draw(t) {
      const b = svg.getBoundingClientRect();
      if (!b.width) return;
      if (Math.abs(b.width - W) > 0.5 || Math.abs(b.height - H) > 0.5) {
        W = b.width;
        H = b.height;
        svg.setAttribute("viewBox", "0 0 " + W.toFixed(1) + " " + H.toFixed(1));
        layout(W, H);
      }
      render(t);
      svg.setAttribute("data-t", Math.round(t));
    },
  };
}

/* ---- How It Works: the ring ---- */
function loop(names, phone) {
  const I = [0, 1, 2], N = [0, 1, 2, 3], cR = [220, 220, 228], cT = [107, 107, 115];
  let q, L = {}, gone = 0;
  /* three plain blocks carry the whole story: hooks, ads, ranking, next batch */
  const FILL = [ACID, "#715be4", "#b9aef3"], INKS = [INK, "#fff", INK], NAME = ["UGC", "AI", "Celeb"],
    /* phone with a play button, sparkle, star: on a 32 x 32 grid */
    SIGN = [
      "M10 2h12a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3ZM13 10.5v11l8.5-5.5Z",
      "M13 5 16 14 25 17 16 20 13 29 10 20 1 17 10 14ZM25.5 2 27 6.5 31.5 8 27 9.5 25.5 14 24 9.5 19.5 8 24 6.500Z",
      "M16 2.5 20.2 11.6 30 12.8 22.7 19.5 24.7 29.3 16 24.4 7.3 29.3 9.3 19.5 2 12.8 11.8 11.600Z",
    ],
    MIX = [[50, "What worked"], [30, "Trends"], [20, "New"]];
  const h =
    '<circle class="disc" fill="#fff"/><path class="ring" fill="none" stroke="rgb(220,220,228)"/><path class="dots" fill="none" stroke="rgb(220,220,228)"/><path class="run" fill="none" stroke="#715be4"/><path class="back" fill="none" stroke="#715be4"/>' +
    N.map((k) => '<path class="tip t' + k + '" d="M-6 -9L9 0L-6 9Z"/>').join("") +
    '<g class="in" font-weight="400"><g class="script" font-weight="500">' +
    ["Hook", "Bridge", "Story", "Product", "CTA"]
      .map((s, i) => {
        const y = -82 + i * 33.5, w = [0, 34, 44, 28, 23][i];
        return (
          '<g class="rw"><rect x="-68" y="' + y + '" width="136" height="30" fill="' + (i ? "#e8e4fb" : ACID) + '"/><text x="-58" y="' + (y + 19.8) + '" font-size="12.5" fill="' + INK + '">' + s + "</text>" +
          (i ? '<rect x="' + (58 - w) + '" y="' + (y + 12) + '" width="' + w + '" height="6" fill="#c3b9f1"/>' : "") +
          "</g>"
        );
      })
      .join("") +
    I.map((i) => '<text class="hh" text-anchor="middle" font-size="11.5" fill="' + INK + '">H' + (i + 1) + "</text>").join("") +
    "</g>" +
    I.map((i) => '<rect class="tr tr' + i + '" x="-94" y="' + (-40 + i * 52) + '" width="188" height="14" fill="#ecebf1"/>').join("") +
    I.map((i) => '<rect class="b b' + i + '" fill="' + FILL[i] + '"/>').join("") +
    I.map(
      (i) =>
        '<g fill="' + INKS[i] + '"><path class="hw-ad' + i + '" d="M-5 -7L7 0L-5 7Z"/><text class="hk hk' + i + '" text-anchor="middle" font-size="12">Hook ' + (i + 1) +
        '</text><text class="nm nm' + i + '" font-size="13.5">' + NAME[i] +
        '</text><g class="ic' + i + '"><path fill-rule="evenodd" transform="scale(.56) translate(-16 -16)" d="' + SIGN[i] +
        '"/></g></g><g class="mx mx' + i + '" fill="' + INK + '"><text x="-94" font-size="12">' + MIX[i][1] +
        '</text><text class="pc" x="94" text-anchor="end" font-size="12">' + MIX[i][0] +
        '%</text></g><text class="rk rk' + i + '" font-size="13" text-anchor="middle" fill="#6b6b73">' + (i + 1) + "</text>"
    ).join("") +
    "</g>" +
    N.map(
      (k) =>
        '<g class="node k' + k + '" data-k="' + k + '"><rect x="-20" y="-20" width="40" height="40"/><text y="5.2" text-anchor="middle" font-size="15" font-weight="600">0' + (k + 1) +
        '</text></g><text class="lb" text-anchor="' + ["middle", "start", "middle", "end"][k] + '" font-weight="400" letter-spacing="-.02em"></text>'
    ).join("");
  function arc(a, b) {
    const f = (d) => {
      d *= Math.PI / 180;
      return (L.cx + L.R * Math.sin(d)).toFixed(2) + " " + (L.cy - L.R * Math.cos(d)).toFixed(2);
    };
    return b - a < 0.4 ? "M0 0" : "M" + f(a) + "A" + L.R + " " + L.R + " 0 " + (b - a > 180 ? 1 : 0) + " 1 " + f(b);
  }
  const pic = picture(
    h,
    (W, H) => {
      const small = phone.matches,
        R = small ? Math.min(W / 2 - 38, H / 2 - 34) : Math.min(H / 2 - 86, W / 2 - (W > 1000 ? 250 : 210)),
        w = small ? 6 : 8;
      L = { cx: W / 2, cy: H / 2, R, s: small ? Math.min(0.72, R / 130) : 1.08, u: R / 150 };
      /* small rings: keep the words inside readable */
      const big = clamp((10 / (12 * L.u) - 1) / 0.6) * 0.6 + 1;
      all(".in text", pic.el).forEach((e) => {
        const f = +(e.dataset.f || (e.dataset.f = e.getAttribute("font-size")));
        e.setAttribute("font-size", (f * (e.classList.contains("hh") ? Math.min(big, 1.2) : big)).toFixed(2));
      });
      all("rect", pic.el).forEach((e) => {
        e.setAttribute("rx", (e.closest(".in") ? 1.2 / L.u : 1.2 / L.s).toFixed(2));
      });
      N.forEach((k) => {
        const d = R + 25;
        A(q.lb[k], { x: L.cx + [0, d + 18, 0, -d - 18][k], y: L.cy + [-d - 13, 7, d + 27, 7][k], "font-size": W > 1000 ? "20" : "17" });
      });
      A(q.disc, { cx: L.cx, cy: L.cy, r: R });
      A(q.ring, { d: arc(0, 270), "stroke-width": w });
      A(q.dots, { d: arc(270, 360) });
      A(q.run, { "stroke-width": w });
      /* 04 back to 01 is always dotted: square dots, evenly spread between the two numbers */
      const len = (R * Math.PI) / 2, n = Math.round(len / (w * 2.1)), step = len / n;
      [q.dots, q.back].forEach((e) => {
        A(e, { "stroke-width": w, "stroke-dasharray": w + " " + (step - w).toFixed(3), "stroke-dashoffset": (-(step - w) / 2).toFixed(3) });
      });
      N.forEach((k) => {
        const a = Math.PI / 4 + (k * Math.PI) / 2;
        A(q.tip[k], { transform: "translate(" + (L.cx + R * Math.sin(a)) + " " + (L.cy - R * Math.cos(a)) + ") rotate(" + (45 + 90 * k) + ") scale(" + L.s * 1.15 + ")" });
      });
    },
    (t) => {
      /* the ring: a quarter further at the start of each step; the dotted part closes the loop at the end */
      const run = soft(seg(t, STOP[0], 800)) + soft(seg(t, STOP[1], 800)) + soft(seg(t, STOP[2], 800)),
        shut = soft(seg(t, 11200, 1100)),
        keep = 1 - gone,
        all4 = run + shut;
      A(q.run, { d: arc(0, 90 * run) });
      A(q.back, { d: arc(270, 270 + 90 * shut) });
      [q.run, q.back].forEach((e) => set(e, "opacity", keep.toFixed(3)));
      N.forEach((k) => {
        set(q.tip[k], "fill", mix([189, 187, 200], cV, clamp((all4 - k - 0.4) * 6) * keep));
        const here = k
            ? clamp((all4 - k + 0.06) * 25) * (1 - clamp((all4 - k - 0.04) * 30))
            : Math.max(1 - clamp((all4 - 0.04) * 30), clamp((all4 - 3.94) * 25)),
          past = clamp((all4 - k - 0.04) * 30) * keep;
        const a = (Math.PI / 2) * k;
        put(q.node[k].el, L.cx + L.R * Math.sin(a), L.cy - L.R * Math.cos(a), L.s * (0.86 + 0.24 * here), 1);
        set(q.node[k].bg, "fill", here > 0 ? mix(past ? cV : cW, cY, here) : mix(cW, cV, past));
        set(q.node[k].bg, "stroke", here > 0 ? mix(past ? cV : cR, cY, here) : mix(cR, cV, past));
        set(q.node[k].tx, "fill", here > 0.5 ? INK : mix(cT, cW, past));
        set(q.lb[k], "fill", mix([116, 114, 130], cI, here));
      });
      set(q.in, "opacity", keep.toFixed(3));
      A(q.in, { transform: "translate(" + L.cx + " " + L.cy + ") scale(" + (L.u * (phone.matches ? 1 : 0.94)).toFixed(4) + ")" });
      /* 01 one script, three hooks. 02 each hook is an ad. 03 the formats are put in order. 04 the order sets the next batch */
      const a = out(seg(t, 100, 700)), off = 1 - soft(seg(t, 3200, 400));
      put(q.script, 0, 14 * (1 - a), 1, a * off);
      q.rw.forEach((e, i) => {
        const p = out(seg(t, 350 + i * 150, 550));
        put(e, 0, 8 * (1 - p), 1, p);
      });
      q.hh.forEach((e, i) => {
        const p = out(seg(t, 1450 + i * 220, 450));
        put(e, 10 + 21 * i, -62.6, 0.7 + 0.3 * p, p);
      });
      I.forEach((i) => {
        const ad = soft(seg(t, 3300 + i * 110, 950)),
          rows = soft(seg(t, 6300 + i * 60, 850)),
          sort = soft(seg(t, 7550, 800)),
          mixd = soft(seg(t, 9250 + i * 70, 900));
        const grow = soft(seg(t, 9950 + i * 260, 1000)), bar = lerp(14, 1.88 * MIX[i][0], grow);
        const to = [
          [(i - 1) * 78, 0, 70, 104],
          [12, lerp([1, 2, 0][i] - 1, i - 1, sort) * 48, 176, 40],
          [-94 + bar / 2, -33 + i * 52, bar, 14],
        ];
        let b = [10 + 21 * i, -67, 20, 20];
        [ad, rows, mixd].forEach((p, k) => {
          b = b.map((v, j) => lerp(v, to[k][j], p));
        });
        A(q.b[i], { x: b[0] - b[2] / 2, y: b[1] - b[3] / 2, width: b[2], height: b[3] });
        set(q.b[i], "opacity", clamp(ad * 4).toFixed(3));
        const gone1 = 1 - soft(seg(t, 6100, 300)), gone2 = 1 - soft(seg(t, 9000, 280));
        put(q.hk[i], b[0], b[1] + 38, 1, soft(seg(t, 3950 + i * 140, 400)) * gone1);
        put(q.pl[i], b[0], b[1] - 6, 0.6 + 0.4 * out(seg(t, 4050 + i * 140, 450)), clamp(seg(t, 4050 + i * 140, 450) * 2) * gone1);
        const said = soft(seg(t, 6900 + i * 60, 350)) * gone2;
        put(q.nm[i], b[0] - b[2] / 2 + 40, b[1] + 4.8, 1, said);
        put(q.ic[i], b[0] - b[2] / 2 + 22, b[1], 0.7 + 0.3 * said, said);
        put(q.rk[i], -98, (i - 1) * 48 + 4.6, 1, soft(seg(t, 8250 + i * 90, 350)) * gone2);
        const shown = soft(seg(t, 9650 + i * 160, 400)), n = Math.round(MIX[i][0] * grow) + "%";
        put(q.mx[i], 0, -48 + i * 52, 1, shown);
        set(q.tr[i], "opacity", shown.toFixed(3));
        if (q.pc[i].textContent !== n) q.pc[i].textContent = n;
      });
    }
  );
  const r = pic.el, each = (c) => I.map((i) => $("." + c + i, r));
  q = {
    disc: $(".disc", r), ring: $(".ring", r), dots: $(".dots", r), run: $(".run", r), back: $(".back", r), in: $(".in", r), script: $(".script", r),
    rw: all(".rw", r), hh: all(".hh", r), lb: all(".lb", r),
    b: each("b"), hk: each("hk"), pl: each("hw-ad"), nm: each("nm"), ic: each("ic"), rk: each("rk"), mx: each("mx"), tr: each("tr"), pc: all(".pc", r),
    tip: N.map((k) => $(".t" + k, r)),
    node: N.map((k) => {
      const n = $(".k" + k, r);
      return { el: n, bg: $("rect", n), tx: $("text", n) };
    }),
  };
  /* the step names are text from the page, not markup */
  if (names) q.lb.forEach((e, k) => (e.textContent = names[k] || ""));
  pic.END = STOP[3];
  pic.fade = (p) => {
    gone = p;
  };
  return pic;
}

/* Our Approach: solid icons on a yellow square, the same set as the format cards on the Social Media page */
const MARK = [
  /* magnifying glass */ ["M13 2.5a10.5 10.5 0 1 1 0 21 10.5 10.5 0 0 1 0-21ZM13 6.7a6.3 6.3 0 1 0 0 12.6 6.3 6.3 0 0 0 0-12.6Z", "M19.2 22.2 22.2 19.2 29.6 26.6 26.6 29.6Z"],
  /* crown */ ["M2.5 7.5 9.4 13 16 3.5 22.6 13 29.5 7.5 27 22.5H5ZM5 25H27V28.5H5Z"],
  /* reel */ ["M10 2h12a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3ZM13 10.5v11l8.5-5.5Z"],
  /* from one industry to another */ ["M19 3 28.5 9.5 19 16V11.7H4V7.3H19ZM13 16 3.5 22.5 13 29V24.7H28V20.3H13Z"],
  /* a copy, and more */ ["M12 10h15a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H12a2 2 0 0 1-2-2V12a2 2 0 0 1 2-2ZM18.2 14.5v3.7h-3.7v2.6h3.7v3.7h2.6v-3.7h3.7v-2.6h-3.7v-3.7ZM5 3h15a2 2 0 0 1 2 2v2.5H9.5a2 2 0 0 0-2 2V22H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z"],
];

export default function PfcPerf() {
  useEffect(() => {
    const phone = matchMedia("(max-width:700px)");
    const calm = matchMedia("(prefers-reduced-motion:reduce)");
    const offs = [];
    let dead = false;
    const on = (el, ev, fn, opt) => {
      el.addEventListener(ev, fn, opt);
      offs.push(() => el.removeEventListener(ev, fn, opt));
    };
    const added = (el) => {
      offs.push(() => el.remove());
      return el;
    };
    const watch = (io) => {
      offs.push(() => io.disconnect());
      return io;
    };
    // pending frames, cancelled on the way out
    const rafs = new Set();
    offs.push(() => rafs.forEach((id) => cancelAnimationFrame(id)));
    const frame = (fn) => {
      const id = requestAnimationFrame((now) => {
        rafs.delete(id);
        if (!dead) fn(now);
      });
      rafs.add(id);
      return id;
    };

    /* runs tick(ms since last frame) while the box is on screen */
    function whileSeen(box, tick) {
      let raf = 0, last = 0, seen = false;
      function step(now) {
        raf = 0;
        if (!seen) {
          last = 0;
          return;
        }
        const ms = last ? Math.min(100, now - last) : 0;
        last = now;
        tick(ms);
        raf = frame(step);
      }
      if (!window.IntersectionObserver) return;
      watch(
        new IntersectionObserver(
          (es) => {
            seen = es[es.length - 1].isIntersecting;
            if (seen && !raf) raf = frame(step);
          },
          { threshold: 0.3 }
        )
      ).observe(box);
    }

    /* pinned block, same as on Brand Campaigns: heading, picture, words and marks share one screen */
    function scene(cls, words, after, art, draw) {
      const root = document.createElement("div");
      root.className = "m-scene m-scene--" + cls;
      root.style.setProperty("--n", words.length);
      root.innerHTML = '<div class="m-pin"><div class="m-art" aria-hidden="true"></div><div class="m-capt"></div></div>';
      const stage = $(".m-art", root), box = $(".m-capt", root), marks = document.createElement("div");
      stage.appendChild(art);
      marks.className = "m-steps";
      marks.setAttribute("aria-hidden", "true");
      const caps = words.map((w) => {
        const c = document.createElement("div");
        c.className = "m-cap";
        c.innerHTML = '<h3></h3><p class="m-capB"></p>';
        $("h3", c).textContent = w[0];
        $("p", c).textContent = w[1];
        if (w[2]) c.appendChild(w[2]);
        marks.appendChild(document.createElement("i"));
        return box.appendChild(c);
      });
      box.appendChild(marks);
      added(root);
      after.parentNode.insertBefore(root, after.nextSibling);
      let at = -1, last = 0, raf = 0, stale = true;
      function step(now) {
        raf = 0;
        if (!phone.matches) {
          last = 0;
          return;
        }
        const r = root.getBoundingClientRect();
        if (stage.getBoundingClientRect().top > innerHeight * 0.8 || r.bottom < 0) {
          if (stale) {
            stale = false;
            draw(Math.max(0, at), at, 0, 0);
          }
          last = 0;
          return;
        }
        stale = false;
        const p = clamp(-r.top / (r.height - innerHeight), 0, 0.9999) * words.length, s = Math.floor(p), before = at;
        if (s !== at) {
          at = s;
          caps.forEach((c, k) => c.classList.toggle("is-on", k === s));
          all("i", marks).forEach((m, k) => m.classList.toggle("is-now", k === s));
        }
        draw(s, before, p - s, last ? Math.min(100, now - last) : 0);
        last = now;
        raf = frame(step);
      }
      const wake = () => {
        if (!raf) raf = frame(step);
      };
      caps[0].classList.add("is-on");
      marks.firstChild.classList.add("is-now");
      on(window, "scroll", wake, { passive: true });
      on(window, "resize", () => {
        stale = true;
        wake();
      });
      wake();
    }

    function how() {
      const root = $(".pcl"), box = $(".pcl-art", root || undefined);
      if (!root || !box) return;
      const items = all(".pcl-steps li", root);
      const pic = loop(items.map((li) => plain($("h3", li))), phone);
      let t = 0, at = -1;
      box.appendChild(added(pic.el));
      function show() {
        pic.fade(soft(seg(t, pic.END + 1800, 600)));
        pic.draw(Math.min(t, pic.END));
        let s = 0;
        STEP.forEach((v, k) => {
          if (t >= v) s = k;
        });
        if (s !== at) {
          at = s;
          items.forEach((li, k) => li.classList.toggle("is-on", k === s));
        }
      }
      if (calm.matches) {
        root.classList.add("is-calm");
        offs.push(() => root.classList.remove("is-calm"));
        t = pic.END;
        pic.draw(t);
        on(window, "resize", () => pic.draw(t));
      } else {
        root.classList.add("is-live");
        offs.push(() => root.classList.remove("is-live"));
        show();
        whileSeen(box, (ms) => {
          if (phone.matches) return;
          t += ms;
          if (t > pic.END + 2450) t = 0;
          show();
        });
        on(window, "resize", show);
        /* the Media Buying link stays on show, whatever the step */
        let go = $(".pcl-steps a", root);
        if (go) {
          go = go.cloneNode(true);
          go.classList.add("pcl-go");
          root.appendChild(added(go));
        }
        /* the numbers on the ring jump to their step */
        on(box, "click", (e) => {
          const n = e.target.closest(".node");
          if (n) {
            t = STEP[+n.dataset.k];
            show();
          }
        });
      }

      /* phones */
      const film = loop(null, phone);
      let u = 0;
      scene(
        "loop",
        items.map((li) => {
          const a = $("a", li);
          return [plain($("h3", li)), plain($("p", li)), a && a.cloneNode(true)];
        }),
        root,
        film.el,
        (s, before, part, ms) => {
          const to = STOP[s];
          if (calm.matches) u = to;
          else if (u < to) u = Math.min(to, u + ms * (u < STEP[s] ? 6 : 1));
          else u = Math.max(to, u - ms * 8);
          film.draw(u);
        }
      );
    }

    /* Hit Rate: hold the row until it is in view, then let all four cards rise together, a beat apart */
    function hits() {
      const row = $(".pfc-hits");
      if (!row || calm.matches || !window.IntersectionObserver || row.getBoundingClientRect().top < innerHeight) return;
      row.classList.add("is-held");
      offs.push(() => row.classList.remove("is-held", "is-go"));
      watch(
        new IntersectionObserver(
          (es, io) => {
            if (!es[es.length - 1].isIntersecting) return;
            io.disconnect();
            frame(() => {
              row.classList.remove("is-held");
              row.classList.add("is-go");
            });
          },
          { rootMargin: "0px 0px -18% 0px" }
        )
      ).observe(row);
    }

    /* Our Approach: when the five cards are wider than the page, the section holds still and scrolling moves the row along; on phones the row is swiped by hand */
    function row() {
      const sec = $(".pfc-approach"), box = sec && $(".pfc-in", sec), list = sec && $(".pfc-ideas", sec);
      if (!list) return;
      let over = 0, pin = 0, raf = 0;
      const cards = all(".pfc-idea", list);
      /* phones: the same marks as under Formats */
      const dots = added(document.createElement("div"));
      dots.className = "m-dots";
      dots.setAttribute("role", "group");
      dots.setAttribute("aria-label", "Choose card");
      function mark() {
        const max = list.scrollWidth - list.clientWidth, at = max > 0 ? Math.round((list.scrollLeft / max) * (cards.length - 1)) : 0;
        all("button", dots).forEach((b, k) => b.setAttribute("aria-current", k === at));
      }
      cards.forEach((c, k) => {
        const b = document.createElement("button");
        b.type = "button";
        b.setAttribute("aria-label", "Card " + (k + 1) + " of " + cards.length);
        b.addEventListener("click", () => {
          list.scrollTo({ left: ((list.scrollWidth - list.clientWidth) * k) / (cards.length - 1), behavior: calm.matches ? "auto" : "smooth" });
        });
        dots.appendChild(b);
      });
      list.parentNode.insertBefore(dots, list.nextSibling);
      mark();
      on(list, "scroll", mark, { passive: true });
      function move() {
        raf = 0;
        const top = sec.getBoundingClientRect().top;
        if (top < innerHeight * 0.7) cards.forEach((c) => c.classList.add("is-in"));
        if (over) {
          const hold = innerHeight * 0.08;
          list.style.transform = "translate3d(" + (-over * clamp((pin - top - hold) / over)).toFixed(1) + "px,0,0)";
        }
      }
      function size() {
        if (dead) return;
        sec.classList.remove("is-run");
        sec.style.height = list.style.transform = "";
        list.classList.remove("is-swipe");
        const wide = list.scrollWidth - list.clientWidth;
        over = 0;
        if (wide > 4) {
          sec.classList.add("is-run");
          /* phones, not enough height to hold it on screen, or calm motion asked for: a plain row to swipe */
          const pad = getComputedStyle(box), tall = box.offsetHeight - parseFloat(pad.paddingTop) - parseFloat(pad.paddingBottom);
          if (phone.matches || calm.matches || tall + 40 > innerHeight) {
            sec.classList.remove("is-run");
            list.classList.add("is-swipe");
          } else {
            list.scrollLeft = 0;
            over = wide;
            pin = Math.round((innerHeight - box.offsetHeight) / 2);
            box.style.top = pin + "px";
            sec.style.height = Math.round(box.offsetHeight + over + innerHeight * 0.2) + "px";
          }
        }
        move();
      }
      offs.push(() => {
        sec.classList.remove("is-run");
        sec.style.height = list.style.transform = box.style.top = "";
        list.classList.remove("is-swipe");
      });
      let w = 0, h = 0;
      function resized() {
        if (innerWidth === w && (phone.matches || innerHeight === h)) return;
        w = innerWidth;
        h = innerHeight;
        size();
      }
      resized();
      on(window, "resize", resized);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(size);
      on(window, "scroll", () => {
        if (!raf) raf = frame(move);
      }, { passive: true });
    }

    /* The Engine: pointing at a card plays its picture again */
    function again() {
      if (calm.matches || !matchMedia("(hover:hover)").matches) return;
      all(".pfc-engCard").forEach((card) => {
        on(card, "mouseenter", () => {
          if (!card.classList.contains("is-in")) return;
          card.classList.add("is-reset", "is-again");
          void card.offsetWidth;
          card.classList.remove("is-reset");
        });
      });
    }

    function marks() {
      all(".pfc-idea").forEach((card, n) => {
        if (!MARK[n] || $(".pfc-ideaIcon", card)) return;
        const s = document.createElement("span");
        s.className = "pfc-ideaIcon";
        s.setAttribute("aria-hidden", "true");
        s.innerHTML = '<svg viewBox="0 0 32 32">' + MARK[n].map((d) => '<path fill-rule="evenodd" d="' + d + '"/>').join("") + "</svg>";
        card.appendChild(added(s));
      });
    }

    /* ---- phones (mobile-fixes.js) ---- */

    /* every engine card gets the height of the tallest, so each covers the one before it */
    function stack() {
      const row = $(".pfc-engCards");
      if (!row) return;
      row.style.setProperty("--h", "0px");
      if (!phone.matches) return row.style.removeProperty("--h");
      const h = Math.max(...all(".pfc-engCard", row).map((c) => c.offsetHeight));
      row.style.setProperty("--h", h + "px");
    }

    /* Formats: one dot per video */
    function formatDots() {
      const panel = document.getElementById("pff-panel");
      if (!panel) return;
      const box = added(document.createElement("div"));
      box.className = "m-dots";
      box.setAttribute("role", "group");
      box.setAttribute("aria-label", "Choose video");
      panel.appendChild(box);
      let row, cards, shown;
      function mark() {
        if (!row) return;
        const max = row.scrollWidth - row.clientWidth, at = max > 0 ? Math.round((row.scrollLeft / max) * (cards.length - 1)) : 0;
        all("button", box).forEach((b, k) => b.setAttribute("aria-current", k === at));
      }
      function build() {
        const now = panel.querySelector(".pff-row");
        if (!now || now === shown) return;
        shown = row = now;
        cards = all("li", row);
        box.textContent = "";
        cards.forEach((card, k) => {
          const b = document.createElement("button");
          b.type = "button";
          b.setAttribute("aria-label", "Video " + (k + 1) + " of " + cards.length);
          b.addEventListener("click", () => {
            const max = row.scrollWidth - row.clientWidth;
            row.scrollTo({ left: (max * k) / Math.max(1, cards.length - 1), behavior: calm.matches ? "auto" : "smooth" });
          });
          box.appendChild(b);
        });
        mark();
      }
      on(panel, "scroll", mark, { passive: true, capture: true });
      const mo = new MutationObserver(build);
      mo.observe(panel, { childList: true });
      offs.push(() => mo.disconnect());
      build();
    }

    let celeb;
    /* the short button labels are drawn by the stylesheet; give screen readers the same words */
    function labels() {
      all(".bc-hero .mb-cta, .vfoot__cta").forEach((a) => {
        if (phone.matches) a.setAttribute("aria-label", /ghost/.test(a.className) ? "See work" : "Free creative audit");
        else a.removeAttribute("aria-label");
      });
      /* the long link ran into the corner piece */
      const link = $('.pfc-card .bc-link[href$="/celebrity-performance"]'), word = link && $("span", link);
      if (word) {
        celeb = celeb || word.textContent;
        word.textContent = phone.matches ? "Explore" : celeb;
        if (phone.matches) link.setAttribute("aria-label", celeb);
        else link.removeAttribute("aria-label");
      }
    }
    offs.push(() => {
      const link = $('.pfc-card .bc-link[href$="/celebrity-performance"]'), word = link && $("span", link);
      if (word && celeb) word.textContent = celeb;
    });

    /* each engine chart waits until all of it is on screen, then plays; it is ready to play again after it has left */
    function charts() {
      if (!("IntersectionObserver" in window) || calm.matches) return;
      const io = watch(
        new IntersectionObserver(
          (es) => {
            es.forEach((e) => {
              const card = e.target.closest(".pfc-engCard");
              if (e.intersectionRatio >= 0.95) card.classList.remove("m-wait");
              else if (!e.isIntersecting) card.classList.add("m-wait");
            });
          },
          { threshold: [0, 0.95] }
        )
      );
      all(".pfc-engCard .pfc-chart").forEach((c) => io.observe(c));
    }

    function perf() {
      marks();
      hits();
      row();
      how();
      again();
    }
    function fixes() {
      let width = 0;
      formatDots();
      charts();
      const measure = () => {
        if (dead) return;
        stack();
        labels();
      };
      measure();
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
      /* only a width change re-measures: phone toolbars change the height while scrolling */
      on(window, "resize", () => {
        if (innerWidth !== width) {
          width = innerWidth;
          measure();
        }
      });
      width = innerWidth;
    }

    /* after the page's own code has taken over the markup */
    const t1 = setTimeout(perf, 200);
    const t2 = setTimeout(fixes, 300);
    return () => {
      dead = true;
      clearTimeout(t1);
      clearTimeout(t2);
      offs.splice(0).reverse().forEach((f) => f());
    };
  }, []);
  return null;
}
