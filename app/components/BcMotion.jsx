"use client";

import { useEffect } from "react";

/**
 * The Brand Campaigns page motion (the same set as the Media Buying page):
 * every [data-rv] element gets .is-in the first time it is on screen, and
 * every [data-count] number counts up from 0 (prefix and suffix kept).
 * The CSS hides [data-rv] only when scripting is on, so nothing is lost
 * without JS; the hero's load sequence is pure CSS.
 */
export default function BcMotion() {
  useEffect(() => {
    const root = document.querySelector(".bc");
    if (!root) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const show = (el) => el.classList.add("is-in");
    const els = [...root.querySelectorAll("[data-rv]")];
    const nums = [...root.querySelectorAll("[data-count]")];

    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach(show);
      return;
    }

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            show(e.target);
            io.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));

    // elements that turn up later (a re-render, a hot reload) are picked up
    // too, so nothing is left hidden
    const mo = new MutationObserver(() => {
      root.querySelectorAll("[data-rv]:not(.is-in)").forEach((el) => io.observe(el));
    });
    mo.observe(root, { childList: true, subtree: true });

    const raf = [];
    const count = (el) => {
      const m = el.textContent.match(/^([^\d]*)(\d+)(.*)$/);
      if (!m) return;
      const to = +m[2];
      const delay = +(el.dataset.count || 0);
      el.textContent = `${m[1]}0${m[3]}`;
      let t0 = null;
      const tick = (t) => {
        if (t0 === null) t0 = t;
        const p = Math.min(1, (t - t0) / 1100);
        el.textContent = `${m[1]}${Math.round(to * (1 - Math.pow(1 - p, 3)))}${m[3]}`;
        if (p < 1) raf.push(requestAnimationFrame(tick));
      };
      raf.push(setTimeout(() => requestAnimationFrame(tick), delay));
    };
    const cio = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            count(e.target);
            cio.unobserve(e.target);
          }
        }),
      { threshold: 0.6 }
    );
    nums.forEach((el) => cio.observe(el));

    return () => {
      io.disconnect();
      mo.disconnect();
      cio.disconnect();
      raf.forEach((id) => {
        cancelAnimationFrame(id);
        clearTimeout(id);
      });
    };
  }, []);

  return null;
}
