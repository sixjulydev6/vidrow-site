"use client";

import { travelWords } from "./smTravelWords.js";
import { useEffect } from "react";

// Social Media on phones (700px and below), from the mobile design. Works on
// the page's own markup once it is in place; nothing runs on wider screens.
// The layout is in services/social-media/sm-phone.css.
//  - How a Launch Travels: the scene holds the screen; the scroll picks the
//    wave, and inside a wave its beats play by themselves.
//  - Always-On Pages: the profile holds the screen; the scroll picks the step
//    (the page's own step button does the change).
//  - Our Theory: each picture plays once all of it is on screen.
//  - Our Work: one mark per card under the row.
const STREAM = "https://customer-np97ccync4jeshuk.cloudflarestream.com/";
const THUMB = "/thumbnails/thumbnail.jpg?time=";
const S = "/selected/soc-";
const V = "/services/social-media/";
const LEN = [2, 2, 3, 3]; // beats in each wave
const REACH = [[8, 14], [24, 32], [46, 60, 72], [82, 91, 100]];
const BEAT = 1270;

const all = (sel, root) => [...(root || document).querySelectorAll(sel)];
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

function marks(n) {
  const b = document.createElement("div");
  b.className = "m-steps";
  b.setAttribute("aria-hidden", "true");
  for (let i = 0; i < n; i++) b.appendChild(document.createElement("i"));
  return b;
}
const mark = (box, on) => [...box.children].forEach((m, k) => m.classList.toggle("is-now", k === on));

// the launch scene: story circles, the film, pages and creators beside it
function scene(W = travelWords()) {
  const e = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const img = (s) => `<img src="${s}" alt="">`;
  const CAP = "<em><i></i><i></i></em>", BAND = '<em class="bd"><i></i><i></i></em>';
  const page = (side, y, g, name, src, extra = "") =>
    `<div class="lf-pg ${side} ${g}" style="--y:${y}"><span>${img(src)}${extra}</span><b class="lf-lb">${name}</b><i class="lf-sh">${e(W.shared)}</i></div>`;
  const maker = (side, y, name, src, dl, boost) =>
    `<div class="lf-cr ${side}${boost ? " is-boost" : ""}" style="--y:${y};--dl:${dl}s"><span>${img(src)}</span><b class="lf-lb">${name}</b>${boost ? `<i class="lf-sh">${e(W.boost)}</i>` : ""}</div>`;
  const hero = `${STREAM}770d9353aef765fb940c94210897fdf8${THUMB}12s&amp;height=600`;
  return (
    '<div class="m-lfPin"><div class="m-lfArt" aria-hidden="true"><div class="lf-st" data-s="0" data-k="0">' +
    `<div class="lf-top"><div class="lf-sty"><span><i>${img(S + "helium-social.webp")}</i><b>${e(W.teaseTags[0])}</b></span><span><i class="bl">${img(S + "visualdub-social.webp")}</i><b>${e(W.teaseTags[1])}</b></span>` +
    '<span><i class="dk"><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square" d="M8.6 8.4a3.5 3.5 0 1 1 5.2 3.1c-1.2.7-1.8 1.4-1.8 2.8M12 18.6v.4"/></svg></i><b>' + e(W.guess) + '</b></span>' +
    '<span><i class="yl"><svg viewBox="0 0 40 40"><path fill="#715be4" d="M0 0H40V40H26.667V26.667H13.333V13.333H0Z"/></svg></i><b>' + e(W.soon) + '</b></span></div><p class="lf-chip"><u><i></i><i></i></u>' + e(W.collab) + '</p></div>' +
    `<div class="lf-hp"><div class="lf-ph">${img(hero)}<span class="lf-soon">${e(W.comingSoon)}</span><span class="lf-poll"><b>${e(W.poll)}</b><i></i><i></i></span><span class="lf-ic">` +
    '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z"/></svg><svg viewBox="0 0 24 24"><path fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" d="M22 3 11 13M22 3l-7 19-4-9-9-4z"/></svg></span></div></div>' +
    '<p class="lf-org">' + e(W.organic) + '</p>' +
    page("is-l", 0.05, "g0", e(W.pageTags[0]), S + "vyapar-social.webp", CAP) +
    page("is-l", 0.39, "g1", e(W.pageTags[1]), S + "sharechat-hpf-live-clean.webp", BAND) +
    page("is-l", 0.73, "g1", e(W.pageTags[2]), S + "fashion-factory-cgi.webp") +
    page("is-r", 0.05, "g0", e(W.pageTags[3]), S + "away-partnership-videos.webp", CAP) +
    page("is-r", 0.39, "g1", e(W.pageTags[4]), V + "r-cjr-1.webp") +
    page("is-r", 0.73, "g0", e(W.pageTags[5]), V + "r-apna-1.webp", CAP) +
    maker("is-l", 0.05, e(W.creatorTags[0]), S + "little-farm-creator-films.webp", 0) +
    maker("is-l", 0.56, e(W.creatorTags[1]), S + "apnamart-social.webp", 0.08) +
    maker("is-r", 0.05, e(W.creatorTags[3]), S + "helium-social.webp", 0.16, true) +
    maker("is-r", 0.56, e(W.creatorTags[2]), `${STREAM}d4447351c3ae60b101dfb1bdbeb8420a${THUMB}3s&amp;height=600`, 0.24) +
    '<div class="lf-reach">' + e(W.reach) + '<span><i></i></span></div></div></div><div class="m-capt" aria-hidden="true"></div></div>'
  );
}

export default function SmPhone() {
  useEffect(() => {
    const phone = matchMedia("(max-width:700px)");
    const calm = matchMedia("(prefers-reduced-motion:reduce)");
    const offs = [];
    const added = [];
    const on = (el, ev, fn, opt) => {
      el.addEventListener(ev, fn, opt);
      offs.push(() => el.removeEventListener(ev, fn, opt));
    };

    /* ---- How a Launch Travels: ten beats in four waves ---- */
    const launch = (() => {
      const sec = document.querySelector(".sm-how"), film = document.querySelector(".smt-film");
      if (!sec || !film) return () => {};
      // wording from the page's own list: "Title. Kicker. Body"
      const STEPS = all(".bc-sr li", sec).map((li) => {
        const m = li.textContent.replace(/\u00a0/g, " ").match(/^(.+?)\. (.+?)\. ([\s\S]+)$/);
        return m ? m.slice(1) : [li.textContent, "", ""];
      });
      if (STEPS.length !== 4) return () => {};
      const root = document.createElement("div");
      root.className = "m-lf";
      let cmsWords = {};
      try {
        cmsWords = JSON.parse(film.dataset.words || "{}");
      } catch {}
      root.innerHTML = scene(travelWords(cmsWords));
      const words = root.querySelector(".m-capt");
      const caps = STEPS.map(([title, kicker, body], i) => {
        const c = document.createElement("div");
        c.className = "m-cap";
        c.innerHTML = '<div class="m-capH"><b class="m-capN"></b><p class="m-capK"></p><h3></h3></div><p class="m-capB"></p>';
        c.querySelector("b").textContent = `0${i + 1}`;
        c.querySelector(".m-capK").textContent = kicker;
        c.querySelector("h3").textContent = title;
        c.querySelector(".m-capB").textContent = body;
        return words.appendChild(c);
      });
      const steps = words.appendChild(marks(STEPS.length));
      film.parentNode.insertBefore(root, film.nextSibling);
      added.push(root);

      const st = root.querySelector(".lf-st"), bar = root.querySelector(".lf-reach i");
      let wave = -1, k = 0, timer = 0, live = false;
      const show = () => {
        st.setAttribute("data-s", wave);
        st.setAttribute("data-k", k);
        bar.style.width = `${REACH[wave][k]}%`;
      };
      const run = () => {
        clearTimeout(timer);
        if (live && k < LEN[wave] - 1) timer = setTimeout(() => { k++; show(); run(); }, BEAT);
      };
      offs.push(() => clearTimeout(timer));
      // scroll picks the wave; scrolling faster plays its beats faster, so each
      // wave is complete before the next. Scrolling back shows a wave finished
      return () => {
        const box = root.getBoundingClientRect();
        const p = clamp(-box.top / (box.height - innerHeight), 0, 0.9999) * 4, s = Math.floor(p);
        let least = Math.floor((p - s) * LEN[s] * 1.1);
        const now = box.top < innerHeight * 0.5 && box.bottom > 0;
        let changed = false;
        if (s !== wave) {
          k = calm.matches || s < wave ? LEN[s] - 1 : 0;
          wave = s;
          changed = true;
          caps.forEach((c, i) => c.classList.toggle("is-on", i === s));
          mark(steps, s);
        }
        least = Math.min(least, LEN[s] - 1);
        if (least > k) {
          k = least;
          changed = true;
        }
        if (changed) show();
        if (changed || now !== live) {
          live = now;
          run();
        }
      };
    })();

    /* ---- Always-On Pages: the scroll picks the step ---- */
    const pages = (() => {
      const inn = document.querySelector(".smp-in"), list = document.querySelector(".smp-list");
      if (!inn || !list || !document.querySelector(".smp-mock")) return null;
      const items = all("li", list);
      const steps = list.appendChild(marks(items.length));
      added.push(steps);
      let first = true, hh = 0;
      return {
        size() {
          if (!phone.matches) {
            inn.style.removeProperty("--lh");
            inn.style.removeProperty("--hh");
            return;
          }
          inn.style.setProperty("--lh", `${list.offsetHeight}px`);
          hh = inn.querySelector(".smp-sub").getBoundingClientRect().bottom - inn.getBoundingClientRect().top + 32;
          inn.style.setProperty("--hh", `${hh}px`);
        },
        move() {
          const box = inn.getBoundingClientRect();
          const p = (-box.top - hh) / (box.height - hh - innerHeight);
          const k = clamp(Math.floor(p * items.length), 0, items.length - 1);
          mark(steps, k);
          if (first || !items[k].classList.contains("is-open")) {
            first = false;
            items[k].querySelector("button").click();
          }
        },
      };
    })();

    /* ---- Our Theory: each picture plays once all of it is on screen ---- */
    if ("IntersectionObserver" in window && !calm.matches) {
      const io = new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            const c = e.target.closest(".smy-card");
            if (!phone.matches) return c.classList.remove("m-wait");
            if (e.intersectionRatio >= 0.95) c.classList.remove("m-wait");
            else if (!e.isIntersecting) c.classList.add("m-wait");
          }),
        { threshold: [0, 0.95] }
      );
      all(".smy-art").forEach((a) => io.observe(a));
      offs.push(() => io.disconnect());
    }

    /* ---- Our Work: one mark per card, rebuilt when a tab swaps the row ---- */
    (() => {
      const wrap = document.querySelector(".smw-in");
      if (!wrap) return;
      const box = document.createElement("div");
      box.className = "m-dots";
      box.setAttribute("role", "group");
      box.setAttribute("aria-label", "Choose work");
      wrap.appendChild(box);
      added.push(box);
      let shown;
      const row = () => wrap.querySelector(".smw-cards");
      const now = () => {
        const r = row();
        if (!r) return;
        const max = r.scrollWidth - r.clientWidth, n = box.children.length;
        const k = max > 0 ? Math.round((r.scrollLeft / max) * (n - 1)) : 0;
        all("button", box).forEach((b, i) => b.setAttribute("aria-current", i === k));
      };
      const build = () => {
        const cards = all(".smw-card", wrap), key = cards.map((c) => c.getAttribute("href")).join();
        if (key === shown) return;
        if (shown && row()) row().scrollLeft = 0;
        shown = key;
        box.textContent = "";
        cards.forEach((c, k) => {
          const b = document.createElement("button");
          b.type = "button";
          b.setAttribute("aria-label", `Work ${k + 1} of ${cards.length}`);
          b.addEventListener("click", () => {
            const r = row();
            r.scrollTo({ left: ((r.scrollWidth - r.clientWidth) * k) / Math.max(1, cards.length - 1), behavior: calm.matches ? "auto" : "smooth" });
          });
          box.appendChild(b);
        });
        now();
      };
      on(wrap, "scroll", now, { passive: true, capture: true });
      const mo = new MutationObserver(build);
      mo.observe(wrap, { childList: true, subtree: true, attributes: true, attributeFilter: ["href"] });
      offs.push(() => mo.disconnect());
      build();
    })();

    let queued = false;
    const move = () => {
      queued = false;
      if (!phone.matches) return;
      launch();
      if (pages) pages.move();
    };
    const measure = () => {
      if (pages) pages.size();
      move();
    };
    measure();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    on(window, "scroll", () => {
      if (!queued) {
        queued = true;
        requestAnimationFrame(move);
      }
    }, { passive: true });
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
    };
  }, []);

  return null;
}
