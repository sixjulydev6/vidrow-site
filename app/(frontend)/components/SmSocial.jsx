"use client";

import { useEffect } from "react";

// Social Media behaviour, from the mobile performance design (social.js and
// social-art.js there). The layout is in designs/services/social-media/social.css.
//  1. How a Launch Travels: one continuous 9 s take, starting when it comes
//     into view and looping while on screen. The film stays in the middle:
//     stills tease it with Tetris pieces over the face, it drops and the
//     pieces clear, dots carry it along curves to four pages, creators fly out
//     of it and like it, and it starts over.
//  2. Always-On Pages: six cards in a row. On computers they slide past as the
//     page scrolls; on phones and tablets it is a row to swipe sideways.
//  3. Phones: Our Theory pictures play once all of a picture is on screen;
//     swipe rows get one mark per card; card titles keep a space at their break.

const $ = (s, r) => (r || document).querySelector(s);
const all = (s, r) => [...(r || document).querySelectorAll(s)];
const img = (src, cls) => `<img src="${src}" alt=""${cls ? ` class="${cls}"` : ""}>`;

const STREAM = "https://customer-np97ccync4jeshuk.cloudflarestream.com/770d9353aef765fb940c94210897fdf8/thumbnails/thumbnail.jpg";
const HEART = '<svg viewBox="0 0 24 24"><path d="M12 21.2S3.6 15.9 2 10.6C.9 6.9 3.3 3.8 6.7 3.8c2.2 0 4 1.1 5.3 3 1.3-1.9 3.1-3 5.3-3 3.4 0 5.8 3.1 4.7 6.8-1.6 5.3-10 10.6-10 10.6z"/></svg>';
/* Tetris pieces over the face, 10 x 16 squares to a picture, each in the photo's own colour: [shape, colour] for the two stills and the film */
const PIECES = [
  [["M4 6h1v1h-1zM3 7h2v1h-2zM3 8h1v1h-1z", "#998681"], ["M5 6h2v1h-2zM5 7h2v1h-2z", "#8d6558"], ["M7 6h1v1h-1zM7 7h2v1h-2zM8 8h1v1h-1z", "#6d4e3b"], ["M4 8h2v1h-2zM4 9h1v1h-1zM4 10h1v1h-1z", "#a68985"], ["M6 8h1v1h-1zM5 9h2v1h-2zM6 10h1v1h-1z", "#744c44"], ["M7 8h1v1h-1zM7 9h1v1h-1zM7 10h1v1h-1zM7 11h1v1h-1z", "#533a31"], ["M5 10h1v1h-1zM4 11h3v1h-3z", "#745752"]],
  [["M3 8h4v1h-4z", "#cc8076"], ["M1 9h1v1h-1zM1 10h2v1h-2zM1 11h1v1h-1z", "#f6cabb"], ["M2 9h2v1h-2zM3 10h2v1h-2z", "#dd9888"], ["M4 9h3v1h-3zM6 10h1v1h-1z", "#b8625f"], ["M5 10h1v1h-1zM4 11h3v1h-3z", "#c57676"], ["M2 11h2v1h-2zM3 12h1v1h-1zM3 13h1v1h-1z", "#dc8978"], ["M1 12h2v1h-2zM1 13h2v1h-2z", "#e69884"], ["M4 12h3v1h-3zM4 13h1v1h-1z", "#b65c5e"]],
  [["M7 10h1v1h-1zM6 11h2v1h-2zM6 12h1v1h-1z", "#684338"], ["M1 6h2v1h-2zM1 7h2v1h-2z", "#f1e0de"], ["M6 9h1v1h-1zM5 10h2v1h-2zM5 11h1v1h-1z", "#74443e"], ["M4 10h1v1h-1zM4 11h1v1h-1zM4 12h2v1h-2z", "#8e5e56"], ["M4 7h1v1h-1zM4 8h1v1h-1zM4 9h2v1h-2z", "#9d6e68"], ["M3 5h1v1h-1zM3 6h2v1h-2zM3 7h1v1h-1z", "#936658"], ["M2 10h1v1h-1zM2 11h2v1h-2zM3 12h1v1h-1z", "#d2b0a7"], ["M2 8h2v1h-2zM3 9h1v1h-1zM3 10h1v1h-1z", "#ae8379"], ["M1 8h1v1h-1zM1 9h2v1h-2zM1 10h1v1h-1z", "#e8d4d6"], ["M4 5h2v1h-2zM5 6h1v1h-1zM5 7h1v1h-1z", "#7c5046"], ["M7 6h1v1h-1zM7 7h1v1h-1zM7 8h1v1h-1zM7 9h1v1h-1z", "#6f513d"], ["M6 6h1v1h-1zM6 7h1v1h-1zM5 8h2v1h-2z", "#6f4339"]],
];
const hide = (k) => `<svg class="sl-hide" viewBox="0 0 10 16">${PIECES[k].map((p) => `<path d="${p[0]}" fill="${p[1]}" stroke="${p[1]}"/>`).join("")}</svg>`;

/* ---------------- 1. How a Launch Travels ---------------- */
function launch(calm, offs) {
  const box = $(".sml-art");
  if (!box) return;
  const film = (t, h) => img(`${STREAM}?time=${t}s&height=${h}`, "is-film");
  const FX = 50, FY = 43, T = 9000, CHAP = [0, 1900, 3400, 6000];
  const WORDS = [["Tease", "People start guessing"], ["Drop", "The film goes live"], ["Spread", "Pages post it"], ["Talk", "Creators react"]];
  const STILL = [[12, 25], [88, 25]], PAGE = [[12, 24], [88, 24], [12, 64], [88, 64]];
  const REPLY = matchMedia("(max-width:700px)").matches ? [[13, 24], [87, 24], [13, 63], [87, 63]] : [[12, 25], [88, 25], [22.5, 61], [77.5, 61]];
  const FACE = ["formats/ugc-2", "hero/masai", "hero/jar", "hero/street"];
  const card = (cls, at, pic) => `<div class="sl-p ${cls}" style="--x:${at[0]};--y:${at[1]}">${pic}</div>`;
  /* curve from the film to a page, in % of the picture */
  const PATH = PAGE.map((p) => [FX, FY, (FX + p[0]) / 2, Math.min(FY, p[1]) - 14, p[0], p[1]]);
  /* phones show this under the picture, two lines at most: the list's own text, tightened */
  const PHONE = [
    "Teasers and behind the scenes go first, so people wait for the launch.",
    "The film goes live as a collab, on the brand’s and the star’s pages at once.",
    "Meme, infotainment and city pages post it to their audiences within hours.",
    "Creators react, remix and argue. Paid boosts go behind what is travelling.",
  ];
  box.innerHTML =
    '<svg class="sl-lines" viewBox="0 0 100 100" preserveAspectRatio="none">' + PATH.map((p) => `<path d="M${p[0]} ${p[1]} Q${p.slice(2).join(" ")}"/>`).join("") + "</svg>" +
    [0, 3].map((t, i) => card("sl-still", STILL[i], film(t, 600) + hide(i))).join("") +
    PAGE.map((p) => card("sl-page", p, film(11, 600))).join("") +
    REPLY.map((p, i) => card("sl-reply", p, img(`/services/social-media/${FACE[i]}.webp`) + `<i class="sl-like is-up">${HEART}</i><i class="sl-like">${HEART}</i>`)).join("") +
    PAGE.map(() => '<i class="sl-dot"></i>').join("") +
    `<div class="sl-p sl-film">${film(11, 1080)}${hide(2)}</div>` +
    WORDS.map((w, i) => `<span class="sl-word"><b>${w[0]}</b><i>${w[1]}</i><em>${PHONE[i]}</em></span>`).join("");
  offs.push(() => { box.innerHTML = ""; });
  const hero = $(".sl-film", box), veil = all(".sl-hide path", hero), likes = all(".sl-like", box), stills = all(".sl-still", box), copies = all(".sl-page", box), replies = all(".sl-reply", box);
  const lines = all("path", box), dots = all(".sl-dot", box), words = all(".sl-word", box);
  let W = 1, H = 1, t = 0, last = 0, raf = 0, seen = false, word = -1;

  /* phones play the same take as desktop, without pauses */
  const rest = 0;
  function restart(to) { t = to; }
  function step(d) {
    t += d;
    if (t >= T) restart(t - T);
  }
  /* phones: the numbered captions under the picture, from the page's own list; they follow the take */
  const capt = document.createElement("div");
  capt.className = "sml-capt";
  const caps = all(".sml-steps li", box.parentNode).map((li, i) => {
    const c = document.createElement("div");
    c.className = "m-cap";
    c.innerHTML = '<div class="m-capH"><b class="m-capN"></b><h3></h3></div><p class="m-capB"></p>';
    c.querySelector("b").textContent = `0${i + 1}`;
    c.querySelector("h3").textContent = li.querySelector("h3")?.textContent || "";
    c.querySelector(".m-capB").textContent = li.querySelector("p")?.textContent || "";
    return capt.appendChild(c);
  });
  const marks = capt.appendChild(document.createElement("div"));
  marks.className = "m-steps";
  marks.setAttribute("aria-hidden", "true");
  caps.forEach(() => marks.appendChild(document.createElement("i")));
  capt.setAttribute("aria-hidden", "true");
  box.parentNode.insertBefore(capt, box.nextSibling);
  offs.push(() => capt.remove());
  const seg = (a, d) => Math.min(1, Math.max(0, (t - a) / d));
  const out = (p) => 1 - Math.pow(1 - p, 3);
  const both = (p) => (p < 0.5 ? 4 * p * p * p : 1 - Math.pow(2 - 2 * p, 3) / 2);
  const put = (el, o, x, y, s, r) => {
    el.style.opacity = o.toFixed(3);
    el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) scale(${s.toFixed(3)})` + (r ? ` rotate(${r.toFixed(2)}deg)` : "");
  };

  function paint() {
    /* the film: Tetris pieces hide the face, leave one after another at the drop, and come back just before the loop starts over */
    veil.forEach((el, i) => { el.style.opacity = (1 - seg(1900 + i * 45, 130) * (1 - seg(8480 + i * 30, 130))).toFixed(3); });
    put(hero, 1, 0, 0, 0.93 + 0.07 * out(seg(1900, 550)) * (1 - both(seg(8500, 480))));
    /* tease: stills pop up beside it, then move off */
    stills.forEach((el, i) => {
      const p = out(seg(120 + i * 220, 420)), x = both(seg(1700, 330));
      put(el, p * (1 - x), (i ? 1 : -1) * 24 * x, 0, 0.6 + 0.4 * p);
    });
    /* spread: a dot rides each curve, the page lands where it arrives; all leave sideways before Talk */
    copies.forEach((el, i) => {
      const a = 3450 + i * 210, run = both(seg(a, 560)), p = out(seg(a + 440, 380)), x = both(seg(5700 + i * 50, 420)), c = PATH[i], u = 1 - run;
      put(el, p * (1 - x), (PAGE[i][0] < FX ? -1 : 1) * 40 * x, (1 - p) * 14, 0.8 + 0.2 * p - 0.1 * x);
      lines[i].style.opacity = (Math.min(1, run * 3) * (1 - seg(5650, 350))).toFixed(3);
      dots[i].style.opacity = run > 0 && run < 1 ? 1 : 0;
      dots[i].style.transform = `translate(${(((u * u * c[0] + 2 * u * run * c[2] + run * run * c[4]) * W) / 100).toFixed(1)}px,${(((u * u * c[1] + 2 * u * run * c[3] + run * run * c[5]) * H) / 100).toFixed(1)}px)`;
    });
    /* talk: creators fly out of the film one after the other */
    replies.forEach((el, i) => {
      const p = both(seg(6080 + i * 230, 620)), x = both(seg(8350 + i * 40, 420)), back = 1 - p;
      put(el, Math.min(1, p * 2.5) * (1 - x), (((FX - REPLY[i][0]) * W) / 100) * back, (((FY - REPLY[i][1]) * H) / 100) * back, 0.5 + 0.5 * p - 0.1 * x, (i % 2 ? 3 : -3) * p);
      /* a like lands on the corner of each creator's post, and one more drifts up from it */
      const q = out(seg(6560 + i * 230, 360)), u = Math.min(1, Math.max(0, (t + rest - 6800 - i * 230) / 1100)), up = likes[2 * i], on = likes[2 * i + 1];
      on.style.opacity = q.toFixed(3);
      on.style.transform = `scale(${(0.5 + 0.5 * q).toFixed(3)})`;
      up.style.opacity = (u > 0 && u < 1 ? Math.min(1, u * 6) * (1 - u) : 0).toFixed(3);
      up.style.transform = `translateY(${(-190 * out(u)).toFixed(1)}%) scale(.8)`;
    });
    const n = t < CHAP[1] ? 0 : t < CHAP[2] ? 1 : t < CHAP[3] ? 2 : 3;
    if (n !== word) {
      word = n;
      words.forEach((w, i) => w.classList.toggle("is-on", i === n));
      caps.forEach((c, i) => c.classList.toggle("is-on", i === n));
      [...marks.children].forEach((m, i) => m.classList.toggle("is-now", i === n));
    }
  }
  function frame(now) {
    raf = 0;
    if (!seen) return;
    step(Math.min(100, now - (last || now)));
    last = now;
    paint();
    raf = requestAnimationFrame(frame);
  }
  function fit() {
    W = box.clientWidth;
    H = box.clientHeight;
    box.style.setProperty("--cw", W / 100 + "px");
    box.style.setProperty("--ch", H / 100 + "px");
    paint();
  }
  if (calm.matches) t = 8000;
  fit();
  const ro = new ResizeObserver(fit);
  ro.observe(box);
  offs.push(() => { ro.disconnect(); cancelAnimationFrame(raf); });
  if (calm.matches) return;
  /* the take starts at Tease when the picture reaches the middle of the screen, and goes back to its first frame once it is fully out of view */
  const io1 = new IntersectionObserver((e) => {
    if (!e[e.length - 1].isIntersecting || seen) return;
    seen = true;
    last = 0;
    if (!raf) raf = requestAnimationFrame(frame);
  }, { rootMargin: "-30% 0px" });
  const io2 = new IntersectionObserver((e) => {
    if (!e[e.length - 1].isIntersecting) { seen = false; restart(0); paint(); }
  });
  io1.observe(box);
  io2.observe(box);
  offs.push(() => { io1.disconnect(); io2.disconnect(); });
}

/* ---------------- 2. Always-On Pages ----------------
   six cards in a row; the section holds still while page scroll slides them
   past, first to last */
function cards(calm, offs) {
  const box = $(".smo"), pin = $(".smo-pin"), row = $(".smo-row"), head = $(".smo-head");
  if (!box || !row) return;
  let travel = 0, room = 0, raf = 0;
  const REST = 60, touch = matchMedia("(max-width:1100px),(pointer:coarse)");
  /* the section fills the screen and holds completely still; only the cards move, with a short rest before the first and after the last */
  function move() {
    raf = 0;
    if (!travel) return;
    const p = Math.min(1, Math.max(0, (-box.getBoundingClientRect().top - REST) / (room - 2 * REST)));
    row.style.transform = `translate3d(${(-travel * p).toFixed(1)}px,0,0)`;
  }
  function fit() {
    box.classList.add("is-pinned");
    box.style.height = row.style.transform = "";
    travel = Math.max(0, row.scrollWidth - row.clientWidth);
    /* phone, tablet, screen too low to show heading and cards together, or reduced motion: a plain row to swipe */
    if (touch.matches || calm.matches || head.offsetHeight + row.offsetHeight + 96 > innerHeight || !travel) {
      travel = 0;
      box.classList.remove("is-pinned");
      row.tabIndex = 0;
      return;
    }
    row.removeAttribute("tabindex");
    room = travel + 2 * REST;
    box.style.height = Math.round(pin.offsetHeight + room) + "px";
    move();
  }
  let w = 0, h = 0;
  /* phones change height while their address bar hides: only a real resize counts */
  const resize = () => {
    if (innerWidth === w && Math.abs(innerHeight - h) < 120) return;
    w = innerWidth;
    h = innerHeight;
    fit();
  };
  const scroll = () => { if (!raf) raf = requestAnimationFrame(move); };
  /* a sideways swipe on a trackpad moves the cards too, while the section holds still */
  const wheel = (e) => {
    if (!travel || e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    const b = box.getBoundingClientRect().top;
    if (b > 1 || b < -room - 1) return;
    e.preventDefault();
    const to = scrollY + b + Math.min(room - REST, Math.max(REST, -b + e.deltaX));
    if (window.lenis && window.lenis.scrollTo) window.lenis.scrollTo(to, { immediate: true });
    else scrollTo(0, to);
  };
  addEventListener("resize", resize);
  addEventListener("scroll", scroll, { passive: true });
  box.addEventListener("wheel", wheel, { passive: false });
  calm.addEventListener("change", fit);
  touch.addEventListener("change", fit);
  w = innerWidth;
  h = innerHeight;
  fit();
  let live = true;
  if (document.fonts) document.fonts.ready.then(() => live && fit());
  offs.push(() => {
    live = false;
    cancelAnimationFrame(raf);
    removeEventListener("resize", resize);
    removeEventListener("scroll", scroll);
    box.removeEventListener("wheel", wheel);
    calm.removeEventListener("change", fit);
    touch.removeEventListener("change", fit);
    box.classList.remove("is-pinned");
    box.style.height = row.style.transform = "";
  });
}

/* ---------------- 3. phones ---------------- */
/* Our Theory: each picture plays once all of it is on screen */
function theory(calm, offs) {
  if (!("IntersectionObserver" in window) || calm.matches) return;
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      const c = e.target.closest(".smy-card");
      if (e.intersectionRatio >= 0.95) c.classList.remove("m-wait");
      else if (!e.isIntersecting) c.classList.add("m-wait");
    });
  }, { threshold: [0, 0.95] });
  all(".smy-art").forEach((a) => io.observe(a));
  offs.push(() => io.disconnect());
}

/* a row to swipe: one mark per card */
function dots(at, rowAt, cardAt, name, calm, offs) {
  const wrap = $(at);
  if (!wrap) return;
  const box = document.createElement("div");
  let shown;
  box.className = "m-dots";
  box.setAttribute("role", "group");
  box.setAttribute("aria-label", "Choose " + name.toLowerCase());
  wrap.appendChild(box);
  const row = () => $(rowAt, wrap);
  function now() {
    const r = row(), max = r.scrollWidth - r.clientWidth, n = box.children.length, on = max > 0 ? Math.round((r.scrollLeft / max) * (n - 1)) : 0;
    all("button", box).forEach((b, k) => b.setAttribute("aria-current", k === on));
  }
  function build() {
    const list = all(cardAt, wrap), key = list.map((c) => c.getAttribute("href") || c.textContent).join();
    if (key === shown) return;
    if (shown) row().scrollLeft = 0;
    shown = key;
    box.textContent = "";
    list.forEach((c, k) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", `${name} ${k + 1} of ${list.length}`);
      b.addEventListener("click", () => {
        const r = row();
        r.scrollTo({ left: ((r.scrollWidth - r.clientWidth) * k) / Math.max(1, list.length - 1), behavior: calm.matches ? "auto" : "smooth" });
      });
      box.appendChild(b);
    });
    now();
  }
  wrap.addEventListener("scroll", now, { passive: true, capture: true });
  const mo = new MutationObserver(build);
  mo.observe(wrap, { childList: true, subtree: true, attributes: true, attributeFilter: ["href"] });
  build();
  offs.push(() => {
    mo.disconnect();
    wrap.removeEventListener("scroll", now, { capture: true });
    box.remove();
  });
}

/* the hero and footer buttons: short names for screen readers on phones */
function labels(phone) {
  all(".bc-hero .mb-cta, .vfoot__cta").forEach((a) => {
    if (phone.matches) a.setAttribute("aria-label", /ghost/.test(a.className) ? "See work" : "Plan your launch");
    else a.removeAttribute("aria-label");
  });
}

export default function SmSocial() {
  useEffect(() => {
    const phone = matchMedia("(max-width:700px)");
    const calm = matchMedia("(prefers-reduced-motion:reduce)");
    const offs = [];
    // the two moving parts start at once (as in the design, right after React
    // has the markup); the phone extras a moment later
    const art = setTimeout(() => {
      launch(calm, offs);
      cards(calm, offs);
    }, 50);
    const relabel = () => labels(phone);
    const go = setTimeout(() => {
      dots(".smw-in", ".smw-cards", ".smw-card", "Work", calm, offs);
      dots(".smo-pin", ".smo-row", ".smo-card", "Card", calm, offs);
      theory(calm, offs);
      /* these titles break after the first word on desktop; on phones they run on one line and need the space back */
      all(".sm-card h3 br, .smi-box h3 br").forEach((br) => {
        if (br.dataset.sp) return;
        br.dataset.sp = "1";
        br.parentNode.insertBefore(document.createTextNode(" "), br);
      });
      relabel();
      phone.addEventListener("change", relabel);
      offs.push(() => phone.removeEventListener("change", relabel));
    }, 300);
    return () => {
      clearTimeout(art);
      clearTimeout(go);
      offs.forEach((f) => f());
    };
  }, []);
  return null;
}
