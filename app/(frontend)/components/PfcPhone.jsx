"use client";

import { useEffect } from "react";
import { INK, PUR, YEL, GRY, D, MOVE, CX, CY, RAD, clamp, seg, eo, eio, f1, pt, arc, rect, text, stories, loopWords } from "./PfcLoop";

// Performance Creatives on phones (700px and below), from the mobile design.
// Works on the page's own markup once it is in place; nothing runs on wider
// screens. The layout is in services/performance-creatives/pfc-phone.css.
//  - The Engine: every card gets the tallest card's height, so each covers the
//    one before it; a chart plays once all of it is on screen.
//  - Our Approach: the block is pinned and the scroll picks the feed (the
//    page's own feed button does the change); marks show the progress.
//  - How It Works: caption and circle are pinned; the scroll moves the line
//    from stop to stop and that stop's story plays inside the circle.
//  - Formats: one mark per video under the row.
const MUTED = "#6c6a78";
const HOLD = 4400, BACK = 3700, SPEED = 1.5;

const all = (sel, root) => [...(root || document).querySelectorAll(sel)];

export default function PfcPhone() {
  useEffect(() => {
    const phone = matchMedia("(max-width:700px)");
    const calm = matchMedia("(prefers-reduced-motion:reduce)");
    const offs = [];
    const on = (el, ev, fn, opt) => {
      el.addEventListener(ev, fn, opt);
      offs.push(() => el.removeEventListener(ev, fn, opt));
    };
    const added = [];

    /* ---- the engine cards: one height, so each covers the one before ---- */
    const stack = () => {
      const row = document.querySelector(".pfc-engCards");
      if (!row) return;
      row.style.setProperty("--h", "0px");
      if (!phone.matches) return row.style.removeProperty("--h");
      const h = Math.max(...all(".pfc-engCard", row).map((c) => c.offsetHeight));
      row.style.setProperty("--h", `${h}px`);
    };

    /* ---- each engine chart waits until all of it is on screen ---- */
    if ("IntersectionObserver" in window && !calm.matches) {
      const io = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            const card = e.target.closest(".pfc-engCard");
            if (!phone.matches) return card.classList.remove("m-wait");
            if (e.intersectionRatio >= 0.95) card.classList.remove("m-wait");
            else if (!e.isIntersecting) card.classList.add("m-wait");
          }),
        { threshold: [0, 0.95] }
      );
      all(".pfc-engCard .pfc-chart").forEach((c) => io.observe(c));
      offs.push(() => io.disconnect());
    }

    /* ---- Our Approach: the scroll inside the pinned block picks the feed ---- */
    const approach = (() => {
      const ap = document.querySelector(".pfc-ap"), list = document.querySelector(".pfc-feeds");
      if (!ap || !list) return { size() {} };
      const items = all("li", list);
      let last = 0, queued = false;
      const bar = document.createElement("div");
      bar.className = "m-steps";
      bar.setAttribute("aria-hidden", "true");
      const steps = items.map(() => bar.appendChild(document.createElement("i")));
      list.appendChild(bar);
      added.push(bar);
      const update = () => {
        queued = false;
        if (!phone.matches) return;
        const box = ap.getBoundingClientRect(), room = box.height - innerHeight;
        const k = Math.max(0, Math.min(items.length - 1, Math.floor((-box.top / room) * items.length)));
        steps.forEach((s, i) => s.classList.toggle("is-now", i === k));
        if (k !== last) {
          last = k;
          items[k].querySelector("button").click();
        }
      };
      on(window, "scroll", () => {
        if (!queued) {
          queued = true;
          requestAnimationFrame(update);
        }
      }, { passive: true });
      return {
        size() {
          if (!phone.matches) {
            ap.style.removeProperty("--lh");
            ap.classList.remove("is-tall");
            return;
          }
          ap.style.setProperty("--lh", `${list.offsetHeight}px`);
          ap.classList.toggle("is-tall", innerHeight - list.offsetHeight >= 500);
          update();
        },
      };
    })();

    /* ---- Formats: one mark per video, rebuilt when a tab swaps the row ---- */
    (() => {
      const panel = document.getElementById("pff-panel");
      if (!panel) return;
      const box = document.createElement("div");
      box.className = "m-dots";
      box.setAttribute("role", "group");
      box.setAttribute("aria-label", "Choose video");
      panel.appendChild(box);
      added.push(box);
      let row, cards, shown;
      const mark = () => {
        if (!row) return;
        const max = row.scrollWidth - row.clientWidth;
        const k = max > 0 ? Math.round((row.scrollLeft / max) * (cards.length - 1)) : 0;
        all("button", box).forEach((b, i) => b.setAttribute("aria-current", i === k));
      };
      const build = () => {
        const now = panel.querySelector(".pff-row");
        if (!now || now === shown) return;
        shown = row = now;
        cards = all("li", row);
        box.textContent = "";
        cards.forEach((card, k) => {
          const b = document.createElement("button");
          b.type = "button";
          b.setAttribute("aria-label", `Video ${k + 1} of ${cards.length}`);
          b.addEventListener("click", () => {
            const max = row.scrollWidth - row.clientWidth;
            row.scrollTo({ left: (max * k) / Math.max(1, cards.length - 1), behavior: calm.matches ? "auto" : "smooth" });
          });
          box.appendChild(b);
        });
        mark();
      };
      on(panel, "scroll", mark, { passive: true, capture: true });
      const mo = new MutationObserver(build);
      mo.observe(panel, { childList: true, subtree: true });
      offs.push(() => mo.disconnect());
      build();
    })();

    /* ---- words that need a shorter form on a phone ---- */
    let celeb, batch;
    const labels = () => {
      const week = document.querySelector(".pfc-week p");
      if (week) {
        batch = batch || week.textContent;
        week.textContent = phone.matches ? "A fresh batch" : batch;
      }
      // the long link ran into the corner piece
      const link = document.querySelector('.pfc-card .bc-link[href$="/celebrity-performance"]');
      const word = link && link.querySelector("span");
      if (word) {
        celeb = celeb || word.textContent;
        word.textContent = phone.matches ? "Explore" : celeb;
        if (phone.matches) link.setAttribute("aria-label", celeb);
        else link.removeAttribute("aria-label");
      }
    };

    /* ---- How It Works: the scroll picks the stop ---- */
    const how = (() => {
      const sec = document.querySelector(".pfc-how"), film = sec && sec.querySelector(".bc-film2");
      if (!sec || !film) return { size() {} };
      // wording from the page's own list: "Title. Kicker. Body"
      const STEPS = all(".bc-sr li", sec).map((li) => {
        const m = li.textContent.match(/^(.+?)\. (.+?)\. ([\s\S]+)$/);
        return m ? m.slice(1) : [li.textContent, "", ""];
      });
      if (STEPS.length !== 4) return { size() {} };
      // the circle's words and the step 02 link, as the CMS set them on the film
      const json = (v, f) => {
        try {
          return v ? JSON.parse(v) : f;
        } catch {
          return f;
        }
      };
      const words = loopWords(json(film.dataset.words, {}) || {});
      const link = json(film.dataset.link, { label: "Explore Media Buying", href: "/services/media-buying" });
      const root = document.createElement("div");
      root.className = "m-how";
      root.innerHTML = '<div class="m-howPin"><div class="m-howArt" aria-hidden="true"><svg viewBox="234 66 392 392"></svg></div><div class="m-howCaps"></div></div>';
      const caps = STEPS.map((s, i) => {
        const c = document.createElement("div");
        c.className = "m-howCap";
        [["b", "", `0${i + 1}`], ["p", "m-howK", s[1]], ["h3", "m-howT", s[0]], ["p", "m-howB", s[2]]].forEach(([tag, cls, words]) => {
          const el = document.createElement(tag);
          el.className = cls;
          el.textContent = words;
          c.appendChild(el);
        });
        if (i === 1 && link) {
          const l = document.createElement("a");
          l.href = link.href;
          l.textContent = link.label;
          c.appendChild(l);
        }
        return root.querySelector(".m-howCaps").appendChild(c);
      });
      film.parentNode.insertBefore(root, film.nextSibling);
      added.push(root);
      const svg = root.querySelector("svg");

      const S = stories(words);
      let h =
        `<defs><pattern id="mhDots" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="#dddce5"/></pattern></defs><rect width="860" height="530" fill="url(#mhDots)"/>` +
        `<circle cx="${CX}" cy="${CY}" r="${RAD}" fill="#fff" stroke="${GRY}" stroke-width="7"/><path data-k="arc" d="" fill="none" stroke="${PUR}" stroke-width="7"/>` +
        `<g data-k="back"><path data-k="backM" fill="none" stroke="#f4f4f7" stroke-width="9"/><path data-k="backD" fill="none" stroke="${PUR}" stroke-width="7" stroke-dasharray="12 9"/></g>`;
      [45, 135, 225, 315].forEach((a, i) => {
        const p = pt(a), tr = `translate(${f1(p[0])} ${f1(p[1])}) rotate(${a})`;
        h += `<path d="M-9 -12L12 0L-9 12Z" transform="${tr}" fill="#bdbbc8"/><path data-k="hp${i}" d="M-9 -12L12 0L-9 12Z" transform="${tr}" fill="${PUR}"/>`;
      });
      S.forEach((list, k) => {
        h += `<g data-k="s${k}">${list.map((x) => `<g>${x[1]}</g>`).join("")}</g>`;
      });
      STEPS.forEach((_, i) => {
        const [x, y] = pt(i * 90), n = `0${i + 1}`;
        h +=
          `<g data-k="n${i}" transform="translate(${f1(x)} ${f1(y)}) scale(.7)"><g class="n0">${rect(-22, -22, 44, 44, "#fff", "#cfcdd8")}${text(n, 0, -10.5, 18, 600, MUTED, "c")}</g>` +
          `<g class="n1">${rect(-22, -22, 44, 44, PUR, PUR)}${text(n, 0, -10.5, 18, 600, "#fff", "c")}</g>` +
          `<g class="n2">${rect(-29, -29, 58, 58, YEL, INK, 2)}${text(n, 0, -12.5, 21, 600, INK, "c")}</g></g>`;
      });
      svg.innerHTML = h;
      const E = {};
      all("[data-k]", svg).forEach((el) => (E[el.dataset.k] = el));
      const kids = S.map((_, k) => [...E[`s${k}`].children]);
      const nodes = STEPS.map((_, i) => {
        const g = E[`n${i}`];
        return [g, g.querySelector(".n0"), g.querySelector(".n1"), g.querySelector(".n2")];
      });
      const op = (el, o) => (el.style.opacity = clamp(o).toFixed(3));

      const render = (t) => {
        const k = Math.min(3, Math.floor(t / D)), u = t - k * D;
        const mv = k === 3 ? 0 : eio(seg(u, D - MOVE, MOVE)), home = k === 3 ? seg(u, BACK + 1000, 200) : 0;
        // the line: full up to the current stop, then on to the next; 04 leads back to 01 with a dashed line
        const a = Math.min(269.9, k * 90 + (k < 3 ? mv * 90 : 0));
        E.arc.setAttribute("d", a > 0.5 ? arc(0, a) : "M0 0");
        const bk = k === 3 ? seg(u, BACK, 1000) : 0;
        if (bk > 0.01) {
          E.backM.setAttribute("d", arc(270, 270 + 89.9 * bk));
          E.backD.setAttribute("d", arc(272, 272 + 86 * bk));
        }
        op(E.back, bk > 0.01 ? 1 : 0);
        for (let i = 0; i < 4; i++) {
          const hp = i < 3 ? clamp((a - (45 + i * 90) + 6) / 12) : clamp((bk - 0.4) / 0.2);
          op(E[`hp${i}`], hp);
          // the stop: yellow while it is on, purple once done
          const cur = k === 3 ? (i === 3 ? 1 - home : i === 0 ? home : 0)
            : i === k ? 1 - seg(u, D - MOVE * 0.7, MOVE * 0.6)
            : i === (k + 1) % 4 ? seg(u, D - MOVE * 0.35, MOVE * 0.35) : 0;
          let done = i < k || (i === k && k < 3) ? 1 : 0;
          if (k === 3) done = i < 3 ? 1 : home;
          const n = nodes[i];
          op(n[2], done);
          op(n[3], cur);
          n[3].setAttribute("transform", `scale(${(0.76 + 0.24 * eo(cur)).toFixed(3)})`);
        }
        // the story inside the circle
        const out = k === 3 ? 1 : 1 - seg(u, D - 420, 360);
        kids.forEach((list, s) => {
          const g = E[`s${s}`];
          if (s !== k) {
            g.style.display = "none";
            return;
          }
          g.style.display = "";
          op(g, out);
          list.forEach((el, j) => {
            const d = S[s][j], p = eo(seg(u, d[0], 620)), kind = d[2];
            if (kind === "g") el.setAttribute("transform", `translate(${f1(d[3] * (1 - p))} 0) scale(${Math.max(0.001, p).toFixed(4)} 1)`);
            else if (kind === "d") el.firstChild.setAttribute("stroke-dashoffset", (1 - eio(seg(u, d[0], 1000))).toFixed(3));
            else if (!kind) el.setAttribute("transform", `translate(0 ${f1(10 * (1 - p))})`);
            op(el, kind === "g" || kind === "d" ? (u > d[0] ? 1 : 0) : p);
          });
        });
      };

      // the clock runs to the hold point of the stop the scroll is on: quickly
      // when it has to catch up, and back when you scroll up
      let lt = 0, step = -1, back = 0, last = 0, raf = 0, near = false;
      const goal = () => step * D + (step === 3 ? BACK + 1200 * back : HOLD);
      const tick = (now) => {
        raf = 0;
        if (!near || step < 0) return;
        const dt = Math.min(1000, now - (last || now)), to = goal(), at = Math.floor(lt / D);
        last = now;
        if (calm.matches) lt = to;
        else if (lt < to && back) lt = Math.min(to, lt + Math.max(dt * 4, (to - lt) * Math.min(1, dt / 90)));
        else if (lt < to) lt = Math.min(to, lt + dt * (at < step ? ((lt % D) >= D - MOVE ? 1.6 : 9) * (step - at) : SPEED));
        else lt = Math.max(to, lt - dt * 9 * Math.max(1, at - step));
        render(lt);
        if (lt !== to) raf = requestAnimationFrame(tick);
        else last = 0;
      };
      const wake = () => {
        if (!raf && near) {
          last = 0;
          raf = requestAnimationFrame(tick);
        }
      };
      const place = () => {
        if (!phone.matches) return;
        const box = (sec.classList.contains("is-whole") ? sec : root).getBoundingClientRect(), room = box.height - innerHeight;
        near = box.top < innerHeight * 0.6 && box.bottom > 0;
        // four equal stops, then the last part of the scroll closes the line from 04 back to 01
        const at = Math.max(0, -box.top / room) * 6.2, k = Math.min(3, Math.floor(at));
        back = Math.max(0, Math.min(1, (at - 3.7) / 1.4));
        if (k !== step) {
          step = k;
          caps.forEach((c, i) => c.classList.toggle("is-on", i === k));
        }
        if (lt !== goal()) wake();
      };
      let queued = false;
      on(window, "scroll", () => {
        if (!queued) {
          queued = true;
          requestAnimationFrame(() => {
            queued = false;
            place();
          });
        }
      }, { passive: true });
      offs.push(() => cancelAnimationFrame(raf));
      render(0);
      return {
        // tall screens hold the heading too, others only the caption and circle
        size() {
          sec.classList.remove("is-whole");
          if (!phone.matches) return;
          const need = 36 + sec.querySelector(".mb-chHead").offsetHeight + 24 + root.querySelector(".m-howCaps").offsetHeight + 40 + innerWidth * 0.86;
          sec.classList.toggle("is-whole", need <= innerHeight);
          place();
        },
      };
    })();

    const measure = () => {
      stack();
      approach.size();
      labels();
      how.size();
    };
    measure();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    // only a width change re-measures: phone toolbars change the height while scrolling
    let width = innerWidth;
    on(window, "resize", () => {
      if (innerWidth !== width) {
        width = innerWidth;
        measure();
      }
    });

    return () => {
      offs.forEach((f) => f());
      added.forEach((el) => el.remove());
      const row = document.querySelector(".pfc-engCards");
      if (row) row.style.removeProperty("--h");
    };
  }, []);

  return null;
}
