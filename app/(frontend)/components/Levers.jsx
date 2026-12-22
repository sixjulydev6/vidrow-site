"use client";

import { useEffect, useMemo, useRef } from "react";
import TagMark from "./TagMark";
import { CUBE_PX, CUBE_W, PIECES } from "../data/levers";

function seg(x, a, b) {
  return Math.min(1, Math.max(0, (x - a) / (b - a)));
}
function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}
function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}
function easeOut(t) {
  return 1 - Math.pow(1 - t, 3);
}
function lerp(a, b, t) {
  return a + (b - a) * t;
}

export default function Levers() {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const cubesRef = useRef(null);
  const sectionRef = useRef(null);
  const aRef = useRef(null);
  const bRef = useRef(null)
  const hyRef = useRef(null);
  const eyebrowRef = useRef(null);
  const midRef = useRef(null);
  const colRefs = useRef([]);
  const slotRefs = useRef([]);
  const cellRefs = useRef([]);
  const flightRef = useRef(0);

  // derive per-piece bounds and a flat cell list, same shape the original script built at runtime
  const { pieceMeta, cells } = useMemo(() => {
    const pieceMeta = PIECES.map((pc) => {
      const xs = pc.cells.map((c) => c[0]);
      const ys = pc.cells.map((c) => c[1]);
      const minX = Math.min(...xs);
      const minY = Math.min(...ys);
      const w = Math.max(...pc.cells.map((c) => c[0] + c[2])) - minX;
      const h = Math.max(...pc.cells.map((c) => c[1] + c[3])) - minY;
      return { minX, minY, w, h };
    });
    const cells = [];
    PIECES.forEach((pc, pi) => {
      pc.cells.forEach((c) => cells.push({ pi, x: c[0], y: c[1], w: c[2], h: c[3], fill: c[4] }));
    });
    return { pieceMeta, cells };
  }, []);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const levTrack = trackRef.current;
    const levStage = stageRef.current;
    const levA = aRef.current;
    const levB = bRef.current;
    const levHy = hyRef.current;
    const levEyebrow = eyebrowRef.current;
    const levMid = midRef.current;
    const levCols = colRefs.current;
    const levSlots = slotRefs.current;
    if (sectionRef.current) sectionRef.current.classList.add("js-lev");

    let L = null;

    function measureLevers() {
      levA.style.transform = levB.style.transform = levHy.style.transform = "";
      levMid.style.transform = "";
      levCols.forEach((c) => {
        c.style.transform = "";
      });

      const sr = levStage.getBoundingClientRect();
      const split = window.innerWidth >= 900;
      const aR = levA.getBoundingClientRect();
      const bR = levB.getBoundingClientRect();
      const hR = levHy.getBoundingClientRect();
      // the size each piece settles at in its column: a touch smaller on
      // mobile, where the three columns are narrow and the pieces were
      // crowding their own labels
      //
      // the pinned stage is exactly one screen tall and clips what doesn't
      // fit, so on a screen shorter than the 900 this was drawn for the
      // pieces come down with it — otherwise the bottom row was cut off.
      // Held above two thirds, below which the pieces stop reading.
      const hs = split ? Math.min(1, Math.max(0.68, sr.height / 900)) : 1;
      const ex = (split ? 80 / 200 : 62 / 200) * hs;
      const ey = ex;

      [[0, 3], [3, 6]].forEach((rng) => {
        let tallest = 0;
        for (let i = rng[0]; i < rng[1]; i++) tallest = Math.max(tallest, pieceMeta[i].h);
        for (let i = rng[0]; i < rng[1]; i++) levSlots[i].style.height = tallest * ey + "px";
      });
      // each slot is exactly as wide as its settled piece, so a column that
      // centres or right-aligns its slot (the mobile ring layout) lands the
      // piece centred / flush right too, since pieces fly to the slot's left
      pieceMeta.forEach((m, i) => {
        levSlots[i].style.width = m.w * ex + "px";
      });
      const sR = levSlots[0].getBoundingClientRect();

      const fit = (sr.width * 0.94 - aR.width - bR.width) / (1.18 * CUBE_W);
      // the assembled cube sits on the heading line between the two rows, so
      // it answers to the stage's height as well as its width — a third of
      // the stage is the 280px it's drawn at on a 900-tall screen
      const fitY = (sr.height * 0.311) / CUBE_W;
      const kx = split
        ? Math.max(ex * 1.2, Math.min(CUBE_PX / CUBE_W, fit, fitY))
        : Math.max(ex * 1.15, Math.min(CUBE_PX / CUBE_W, sr.width / 760));
      const ky = kx;

      const gap = CUBE_W * kx * 1.18;
      const Sx = sr.width / 2;
      let head = null;
      let midOffset = 0;
      let cx;
      let cy;

      if (split) {
        const total = aR.width + gap + bR.width;
        const left = Sx - total / 2;
        cx = left + aR.width + gap / 2;
        cy = aR.top - sr.top + aR.height / 2;
        head = {
          a: left + aR.width / 2 - (aR.left - sr.left + aR.width / 2),
          b: left + aR.width + gap + bR.width / 2 - (bR.left - sr.left + bR.width / 2),
          hy: cx - (hR.left - sr.left + hR.width / 2),
        };
      } else {
        // on mobile the heading + cube start as one centered block
        // (eyebrow and heading on top, the cube right under them, like the
        // reference). lev-mid stays in its natural in-flow spot between the
        // two card rows the whole time — only its start position is faked
        // with a transform, so once settled there's no leftover reserved gap
        const midR = levMid.getBoundingClientRect();
        const midTop = midR.top - sr.top;
        const midGap = 40;
        const cubeH = CUBE_W * kx;
        const total = midR.height + midGap + cubeH;

        const startMidTop = sr.height / 2 - total / 2;
        cx = Sx;
        cy = startMidTop + midR.height + midGap + cubeH / 2;

        midOffset = startMidTop - midTop;
      }

      const ox = cx - (CUBE_W * kx) / 2;
      const oy = cy - (CUBE_W * ky) / 2;

      L = {
        split,
        kx,
        ky,
        ex,
        ey,
        head,
        midOffset,
        anchors: PIECES.map((pc, i) => {
          const slot = levSlots[i].getBoundingClientRect();
          return {
            from: [ox + pieceMeta[i].minX * kx, oy + pieceMeta[i].minY * ky],
            to: [slot.left - sr.left, slot.top - sr.top + (slot.height - pieceMeta[i].h * ey)],
          };
        }),
        cells: cells.map((c, idx) => ({
          el: cellRefs.current[idx],
          pi: c.pi,
          dx: c.x - pieceMeta[c.pi].minX,
          dy: c.y - pieceMeta[c.pi].minY,
          // its place on the Playbook's 4x4 board, row by row
          board: Math.round(c.y / (c.h * 1.06)) * 4 + Math.round(c.x / (c.w * 1.06)),
          size: c.w,
          fill: c.fill,
        })),
      };
    }

    function renderLevers(p) {
      if (!L) return;

      const hj = easeInOut(seg(p, 0.06, 0.8));
      if (L.split) {
        levA.style.transform = "translateX(" + L.head.a * (1 - hj) + "px)";
        levB.style.transform = "translateX(" + L.head.b * (1 - hj) + "px)";
        levHy.style.transform = "translateX(" + L.head.hy * (1 - hj) + "px)";
        levHy.style.opacity = seg(hj, 0.62, 1);
      } else {
        levMid.style.transform = "translateY(" + L.midOffset * (1 - hj) + "px)";
      }

      const an = PIECES.map((pc, i) => {
        const t = seg(p, 0.05 + i * 0.085, 0.46 + i * 0.085);
        const tx = easeInOut(seg(t, 0, 0.6));
        const ty = easeInOut(seg(t, 0.5, 1));
        const e = easeInOut(t);
        const a = L.anchors[i];
        return {
          x: lerp(a.from[0], a.to[0], tx),
          y: lerp(a.from[1], a.to[1], ty),
          sx: lerp(L.kx, L.ex, e),
          sy: lerp(L.ky, L.ey, e),
        };
      });

      L.cells.forEach((c) => {
        const a = an[c.pi];
        if (!c.el) return;
        c.el.style.transform =
          "translate(" + (a.x + c.dx * a.sx) + "px," + (a.y + c.dy * a.sy) + "px) scale(" +
          a.sx + "," + a.sy + ")";
      });

      // mobile shows the eyebrow from the start, as part of the heading
      // block the cube sits under
      levEyebrow.style.opacity = L.split ? easeOut(seg(p, 0.26, 0.52)) : 1;
      levCols.forEach((col, i) => {
        const t = easeOut(seg(p, 0.24 + i * 0.085, 0.46 + i * 0.085));
        col.style.opacity = t;
        col.style.transform = "translateY(" + (1 - t) * 14 + "px)";
      });
    }

    // desktop: the Playbook's lit board and this section's cube are one
    // object. From the moment the Playbook unpins until this section pins,
    // the cube's own tiles (in a fixed layer, so the stage can't clip them)
    // glide as one block from the board into the gap in the heading, while
    // the board they left is hidden. Returns true while in flight.
    const wyTrack = document.querySelector("#stage .wy-track");
    const wyGrid = wyTrack && wyTrack.querySelector(".wy-grid");
    let flying = false;

    function endFlight() {
      if (wyGrid) wyGrid.style.visibility = "";
      if (!flying) return;
      flying = false;
      cancelAnimationFrame(flightRef.current);
      cubesRef.current.classList.remove("is-flying");
      L?.cells.forEach((c) => c.el && (c.el.style.backgroundColor = c.fill));
      lastProgress = null; // back to the pinned positions
    }

    function fly() {
      if (!L || !L.split || !wyGrid || !wyTrack.classList.contains("scroll-on")) {
        endFlight();
        return false;
      }
      const st = levStage.getBoundingClientRect();
      const top = levTrack.getBoundingClientRect().top;
      // both sections move with the page, so this distance never changes
      const span = top - wyTrack.getBoundingClientRect().bottom + window.innerHeight;
      const tr = 1 - top / span;
      if (tr <= 0 || tr >= 1 || !wyGrid.offsetWidth) {
        endFlight();
        if (tr >= 1) wyGrid.style.visibility = "hidden";
        return false;
      }
      flying = true;
      cubesRef.current.classList.add("is-flying");
      wyGrid.style.visibility = "hidden";
      const e = easeInOutCubic(tr);
      // the tiles draw in a little mid-flight, so the block breathes
      const breathe = 1 - 0.07 * Math.sin(Math.PI * e);
      const tiles = [...wyGrid.children].map((el) => ({
        r: el.getBoundingClientRect(),
        lit: parseFloat(getComputedStyle(el, "::before").opacity),
      }));
      L.cells.forEach((c) => {
        const from = tiles[c.board];
        if (!c.el || !from) return;
        const a = L.anchors[c.pi].from;
        const w = lerp(from.r.width, c.size * L.kx, e);
        const inset = (w * (1 - breathe)) / 2;
        const x = lerp(from.r.left, st.left + a[0] + c.dx * L.kx, e) + inset;
        const y = lerp(from.r.top, st.top + a[1] + c.dy * L.ky, e) + inset;
        c.el.style.transform = `translate(${x}px,${y}px) scale(${(w * breathe) / c.size})`;
        // a tile still fading up on the board keeps fading up in flight
        c.el.style.backgroundColor =
          from.lit < 1 ? `color-mix(in srgb, ${c.fill} ${from.lit * 100}%, #2E2E2E)` : c.fill;
      });
      return true;
    }
    // drawn every frame while in flight, so it keeps up with the page
    function flightLoop() {
      cancelAnimationFrame(flightRef.current);
      if (fly()) flightRef.current = requestAnimationFrame(flightLoop);
      else onLevScroll();
    }

    let levTicking = false;
    let lastProgress = null;
    function onLevScroll() {
      if (levTicking) return;
      levTicking = true;
      requestAnimationFrame(() => {
        levTicking = false;
        if (!levTrack.classList.contains("scroll-on")) return;
        const r = levTrack.getBoundingClientRect();
        // measured against the pinned stage (one screen tall in CSS), not the
        // window, whose height changes as a phone's browser bar slides
        const span = r.height - levStage.offsetHeight;
        const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1;
        const inFlight = flying;
        if (fly()) {
          // the words wait either side of the gap (positions set at p = 0,
          // and again if the layout was re-measured mid-flight)
          if (!inFlight || lastProgress === null) {
            renderLevers(0);
            lastProgress = 0;
            flightLoop();
          }
          return;
        }
        // progress clamps to 0/1 whenever the track is off-screen, so this
        // skips re-writing every piece's styles on each frame elsewhere
        if (p === lastProgress) return;
        lastProgress = p;
        renderLevers(p);
      });
    }

    function setupLevers() {
      // the cube-forming scroll animation isn't desktop-only — the same
      // rig (measureLevers/renderLevers) already supports a single-column
      // "not split" mode for the heading, so mobile gets the identical
      // scroll-driven piece assembly, just flying into the 2-column card
      // grid instead of the two 3-up desktop rows
      const scrolls = !reduce;
      levTrack.classList.toggle("scroll-on", scrolls);
      measureLevers();
      lastProgress = null;
      if (scrolls) onLevScroll();
      else renderLevers(1);
    }

    setupLevers();
    // a phone's browser bar sliding in and out while scrolling fires resize
    // events with only the height changed; re-measuring on each of them made
    // the pieces jitter mid-scroll, so only a change of width re-measures (the
    // stage's own size changes are caught by the observer below)
    let lastW = document.documentElement.clientWidth;
    const onResize = () => {
      if (document.documentElement.clientWidth === lastW) return;
      lastW = document.documentElement.clientWidth;
      setupLevers();
    };
    window.addEventListener("scroll", onLevScroll, { passive: true });
    window.addEventListener("resize", onResize);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(setupLevers);

    // the pieces land on slot positions measured up front, so any layout
    // change that isn't a window resize (a label's spacing or wrap, a late
    // style update) would leave them parked where the slots used to be —
    // re-measure whenever the stage or a column changes size
    let roFrame = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(roFrame);
      roFrame = requestAnimationFrame(setupLevers);
    });
    ro.observe(levStage);
    levCols.forEach((c) => c && ro.observe(c));

    return () => {
      endFlight();
      ro.disconnect();
      cancelAnimationFrame(roFrame);
      window.removeEventListener("scroll", onLevScroll);
      window.removeEventListener("resize", onResize);
    };
  }, [cells, pieceMeta]);

  const topPieces = PIECES.slice(0, 3);
  const botPieces = PIECES.slice(3);

  // the levers with a service page of their own open it
  const LINKS = {
    "Performance Creatives": "/services/performance-creatives",
    "Celebrity Performance Creatives": "/services/celebrity-performance",
    "Social Media Marketing": "/services/social-media",
  };

  const Col = ({ pc, index }) => {
    const href = LINKS[pc.lever];
    const Tag = href ? "a" : "div";
    return (
    <Tag
      className={href ? "lev-col lev-col--link" : "lev-col"}
      href={href}
      ref={(el) => {
        colRefs.current[index] = el;
      }}
    >
      <span
        className="lev-slot"
        aria-hidden="true"
        ref={(el) => {
          slotRefs.current[index] = el;
        }}
      />
      {/* mobile breaks every label before its last word, so each reads as
          two lines ("Social Media / Marketing"); desktop hides the break */}
      <h3>
        {pc.lever.slice(0, pc.lever.lastIndexOf(" "))}{" "}
        <br className="lev-br" />
        {pc.lever.slice(pc.lever.lastIndexOf(" ") + 1)}
      </h3>
      <p>
        {pc.copy.includes("\n")
          ? pc.copy.split("\n").map((l, k) => (
              <span className="lev-line" key={k}>
                {k ? " " : ""}
                {l}
              </span>
            ))
          : pc.copy}
      </p>
    </Tag>
    );
  };

  return (
    <section className="lev" id="levers" ref={sectionRef}>
      <div className="lev-track" id="levTrack" ref={trackRef}>
        <div className="lev-stage" id="levStage" ref={stageRef}>
          <div className="lev-row" id="levRowTop">
            {topPieces.map((pc, i) => (
              <Col pc={pc} index={i} key={pc.lever} />
            ))}
          </div>
          <div className="lev-mid" ref={midRef}>
            <div className="lev-eyebrow" ref={eyebrowRef}>
              <span className="lev-eyebrow-t">
                The Levers
                <TagMark />
              </span>
            </div>
            <h2 className="lev-h">
              <span className="lev-a" ref={aRef}>
                Unlock high
              </span>
              <span className="lev-hy" ref={hyRef}>
                -
              </span>
              <span className="lev-b" ref={bRef}>
                velocity growth.
              </span>
            </h2>
          </div>
          <div className="lev-row" id="levRowBot">
            {botPieces.map((pc, i) => (
              <Col pc={pc} index={i + 3} key={pc.lever} />
            ))}
          </div>
          <div className="lev-cubes" ref={cubesRef} aria-hidden="true">
            {cells.map((c, i) => (
              <span
                key={i}
                className="lev-cell"
                ref={(el) => {
                  cellRefs.current[i] = el;
                }}
                style={{ width: c.w + "px", height: c.h + "px", background: c.fill }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
