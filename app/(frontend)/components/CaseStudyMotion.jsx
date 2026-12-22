"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

const EASE = "cubic-bezier(.22, 1, .36, 1)";
const BLOCKS = ".csp > .csp-in:not(.csp-sideNav + .csp-in) > section > *, .csp > .cst-outputBand > .csp-in > section > *";

/** The parts of a block that come in one after another: the children of a
 *  list or of a row/grid. Anything else (or a carousel, whose slides are
 *  stacked on top of each other) moves as one piece. */
function partsOf(block) {
  const kids = [...block.children].filter((k) => k.getClientRects().length);
  if (kids.length < 2) return null;
  if (kids.some((k) => /absolute|fixed/.test(getComputedStyle(k).position))) return null;
  const isRow = /grid|flex/.test(getComputedStyle(block).display);
  return isRow || /^(OL|UL)$/.test(block.tagName) ? kids : null;
}

/** Big figures inside a block ("20X", "-27%", "3 Lakh") count up from 0. The
 *  text node is edited in place, so React still owns it. */
function countUp(root, delay, stops) {
  const walk = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const found = [];
  while (walk.nextNode()) found.push(walk.currentNode);
  found.forEach((node) => {
    const full = node.data;
    const m = full.match(/^([^\d]*)(\d[\d,]*(?:\.\d+)?)([^\d]*)$/);
    if (!m || full.trim().length > 12 || /^0\d/.test(m[2])) return;
    if (parseFloat(getComputedStyle(node.parentElement).fontSize) < 32) return;
    const to = parseFloat(m[2].replace(/,/g, ""));
    if (to < 2) return;
    const dec = (m[2].split(".")[1] || "").length;
    const put = (v) => {
      const n = m[2].includes(",") ? Math.round(v).toLocaleString("en-IN") : v.toFixed(dec);
      node.data = m[1] + n + m[3];
    };
    let raf;
    let t0 = null;
    const tick = (t) => {
      if (t0 === null) t0 = t + delay;
      const p = Math.min(1, Math.max(0, (t - t0) / 1100));
      if (p < 1) {
        put(to * (1 - Math.pow(1 - p, 3)));
        raf = requestAnimationFrame(tick);
      } else node.data = full;
    };
    put(0);
    raf = requestAnimationFrame(tick);
    stops.push(() => {
      cancelAnimationFrame(raf);
      node.data = full;
    });
  });
}

/** Chart pieces: the stat blocks stack up from the bottom, the arrow draws. */
function buildCharts(root, delay) {
  root.querySelectorAll(".csp-statGrid, .cst-barGrid").forEach((grid) => {
    const cells = [...grid.querySelectorAll(":scope > .csp-cell, :scope > span:not(.csp-statVal)")].reverse();
    cells.forEach((c, i) =>
      c.animate([{ opacity: 0, translate: "0 -28px" }, {}], {
        duration: 450,
        delay: delay + 200 + i * 70,
        easing: EASE,
        fill: "backwards",
      })
    );
  });
  root.querySelectorAll(".cst-arrow").forEach((a) =>
    a.animate([{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0 0 0)" }], {
      duration: 1000,
      delay: delay + 300,
      easing: "ease-in-out",
      fill: "backwards",
    })
  );
}

/**
 * Scroll motion for every case study, matching the service pages: headings,
 * copy and cards rise in as they reach the screen, big figures count up.
 * It works from the pages' shared markup, so a new case study gets it for
 * free. case-study-motion.css hides a block until it carries data-in="1"
 * (only with scripting on and motion allowed); the hero's load sequence is
 * pure CSS. `translate` is animated rather than `transform`, so elements that
 * already use a transform keep it.
 */
export default function CaseStudyMotion() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const main = document.querySelector("main.csp");
    if (!main || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const stops = [];

    const show = (el, delay) => {
      el.dataset.in = "1";
      el.animate([{ opacity: 0, translate: "0 24px" }, {}], {
        duration: 800,
        delay,
        easing: EASE,
        fill: "backwards",
      });
      buildCharts(el, delay);
      countUp(el, delay, stops);
    };

    const io = new IntersectionObserver(
      (entries) => {
        const due = new Set();
        entries.forEach(({ target, isIntersecting, boundingClientRect: r }) => {
          if (target.dataset.in === "1") return;
          if (!isIntersecting) {
            // already scrolled past (a reload or a link part-way down)
            if (r.height && r.bottom < 0) {
              target.dataset.in = "1";
              io.unobserve(target);
            }
            return;
          }
          due.add(target);
          // the rest of its row comes with it, including cards that sit off
          // to the side in a swipeable row
          [...target.parentElement.children].forEach((s) => {
            if (s.dataset.in !== "0") return;
            const b = s.getBoundingClientRect();
            if (b.height && b.top < r.bottom && b.bottom > r.top) due.add(s);
          });
        });
        [...due]
          .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
          .forEach((el, i) => {
            io.unobserve(el);
            show(el, Math.min(i, 7) * 80);
          });
      },
      { rootMargin: "0px 0px -10% 0px" }
    );

    const scan = () =>
      main.querySelectorAll(BLOCKS).forEach((block) => {
        if (block.dataset.in) return;
        const parts = partsOf(block);
        block.dataset.in = parts ? "1" : "0";
        (parts || [block]).forEach((el) => {
          el.dataset.in = "0";
          io.observe(el);
        });
      });
    scan();

    // blocks that turn up later (a re-render, a hot reload) are picked up too
    const mo = new MutationObserver(scan);
    mo.observe(main, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      stops.forEach((stop) => stop());
      // a second run (Strict Mode, or the same page kept alive) starts clean
      main.querySelectorAll('[data-in="0"]').forEach((el) => delete el.dataset.in);
      main.querySelectorAll(BLOCKS).forEach((el) => {
        if (el.querySelector(":scope > :not([data-in])")) delete el.dataset.in;
      });
    };
  }, [pathname]);

  return null;
}
