"use client";

import { useEffect, useRef, useState } from "react";
import Reveal from "./Reveal";
import WyMark from "./WyMark";
import { STAGES, STAGE_PIECES, CELL_SHADES } from "../data/stages";

const CELL_COUNT = 16;
// desktop: screens of scroll the section stays pinned for (the .wy-track
// .scroll-on height in globals.css is 100vh plus this)
const SPAN_SCREENS = 2.5;
const ACID_CELLS = new Set(STAGE_PIECES.filter((p) => p.acid).flatMap((p) => p.cells));

export default function WhereYouAreNow() {
  const trackRef = useRef(null);
  const [active, setActive] = useState(-1);
  const [allOn, setAllOn] = useState(false);
  const [scrollOn, setScrollOn] = useState(false);
  // desktop: the section has unpinned and its board is on its way to the
  // Levers (see fly in Levers.jsx), so it stays fully lit whatever is hovered
  const [released, setReleased] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(0);
  const stickyRef = useRef(null);
  // the mobile pin's current geometry, kept for the title taps (see openStage)
  const pinRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("requestAnimationFrame" in window)) {
      setAllOn(true);
      return;
    }

    let ticking = false;
    const scan = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        if (window.innerWidth < 900) {
          // mobile runs its own pinned scroll (see the effect below), which
          // opens one stage at a time through mobileOpen — so this must NOT
          // force every stage open the way the true reduced-motion/no-rAF
          // fallback below does
          setScrollOn(false);
          setAllOn(false);
          return;
        }
        setScrollOn(true);
        const track = trackRef.current;
        if (!track) return;
        // compute the span from the .scroll-on height formula (400vh) rather
        // than measuring the track's current offsetHeight — scrollOn was
        // just requested via setState, which hasn't re-rendered yet, so the
        // element is still measuring its pre-scroll-on (short) height here
        const span = window.innerHeight * SPAN_SCREENS;
        if (span < 80) {
          setAllOn(true);
          return;
        }
        setAllOn(false);
        let pr = -track.getBoundingClientRect().top / span;
        pr = pr < 0 ? 0 : pr > 1 ? 1 : pr;
        // collapsed until the section comes up to the screen, then the first
        // stage opens at once; one extra stretch at the end keeps the last
        // stage open while the whole board lights
        setReleased(pr >= 1);
        const arrived = track.getBoundingClientRect().top <= window.innerHeight * 0.3;
        setActive(arrived ? Math.min(STAGES.length, Math.floor(pr * (STAGES.length + 1))) : -1);
      });
    };

    window.addEventListener("scroll", scan, { passive: true });
    window.addEventListener("resize", scan);
    scan();

    return () => {
      window.removeEventListener("scroll", scan);
      window.removeEventListener("resize", scan);
    };
  }, []);

  // mobile: the section pins while it's scrolled through, and each stretch
  // of that scroll opens the next stage (closing the one before), the way
  // desktop steps through them. The pinned block is sized from its own
  // rendered height, which changes as stages open and close, so a
  // ResizeObserver keeps the track and the pin's offset in step with it.
  useEffect(() => {
    const track = trackRef.current;
    const sticky = stickyRef.current;
    if (!track || !sticky) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = STAGES.length;
    // the screen height the pin is sized from. A phone's browser bar sliding
    // in and out while scrolling resizes the window by its own height, and
    // re-sizing from that grew and shrank the whole track by several screens'
    // worth of that height, so everything below the section jumped mid-scroll.
    // It's taken again only when the width changes (a rotation, a resize)
    let vhPin = window.innerHeight;
    let wPin = document.documentElement.clientWidth;

    const clear = () => {
      pinRef.current = null;
      track.style.height = "";
      sticky.style.position = "";
      sticky.style.top = "";
    };

    const layout = () => {
      if (reduce || window.innerWidth >= 900) {
        clear();
        return;
      }
      const vh = vhPin;
      const h = sticky.offsetHeight;
      // about one swipe per stage, the same pace as the testimonial cards
      // above (a new card every ~0.8 screen), so the page doesn't seem to
      // stall here; the first stage is already open on arrival and so only
      // needs a short stretch
      const first = Math.round(vh * 0.4);
      const per = Math.round(vh * 0.8);
      const span = first + per * (n - 1);
      // centred when it fits. When it doesn't, it's bottom-aligned — but
      // never pinned higher than the dark panel's own top, so the section
      // heading scrolls away first and the open card is never cut off at
      // the top (only the closed titles under it can run off the bottom)
      const panel = sticky.querySelector(".wy-panel");
      const panelTop = panel
        ? panel.getBoundingClientRect().top - sticky.getBoundingClientRect().top
        : 0;
      const top = h <= vh ? Math.round((vh - h) / 2) : Math.round(Math.max(vh - h, -panelTop));
      pinRef.current = { span, top, first, per };
      sticky.style.position = "sticky";
      sticky.style.top = `${top}px`;
      track.style.height = `${h + span}px`;
    };

    // one rect read per scroll event; setMobileOpen bails out on its own
    // when the stage hasn't changed, so this needs no rAF throttle
    const onScroll = () => {
      const pin = pinRef.current;
      if (!pin) return;
      const d = pin.top - track.getBoundingClientRect().top;
      const target = d < pin.first ? 0 : Math.min(n - 1, 1 + Math.floor((d - pin.first) / pin.per));
      // step one stage at a time: opening a stage changes the pinned block's
      // height (and so its offset), which can make the target jump past the
      // next stage if it were applied directly
      setMobileOpen((cur) => (target > cur ? cur + 1 : target < cur ? cur - 1 : cur));
    };

    const onResize = () => {
      if (document.documentElement.clientWidth !== wPin) {
        wPin = document.documentElement.clientWidth;
        vhPin = window.innerHeight;
        layout();
      }
      onScroll();
    };

    const ro = new ResizeObserver(layout);
    ro.observe(sticky);
    layout();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      clear();
    };
  }, []);

  // a tapped title scrolls to its own stretch of the pinned scroll rather
  // than opening directly, so the scroll position and the open stage agree
  const openStage = (i) => {
    const pin = pinRef.current;
    if (!pin) {
      if (scrollOn) {
        // desktop: land in the middle of this stage's stretch of the scroll
        // (plus one lit-board stretch at the end)
        const trackTop = trackRef.current.getBoundingClientRect().top + window.scrollY;
        const span = window.innerHeight * SPAN_SCREENS;
        window.scrollTo({
          top: trackTop + (span * (i + 0.5)) / (STAGES.length + 1),
          behavior: "smooth",
        });
        return;
      }
      setMobileOpen(i);
      return;
    }
    const trackTop = trackRef.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: trackTop - pin.top + (i === 0 ? pin.first / 2 : pin.first + pin.per * (i - 0.5)),
      behavior: "smooth",
    });
  };

  // desktop: hovering a stage's title opens it (and lights its piece) on the
  // spot. The hovered stage holds until the scroll moves on to another stage,
  // so moving the pointer off the list doesn't snap it shut
  const [hovered, setHovered] = useState(null);
  useEffect(() => {
    setHovered(null);
  }, [active]);
  // opening a stage animates the cards' heights, which slides the other
  // titles under the pointer. Acting on the pointer while that runs made the
  // stages flick back and forth, so a title only opens once the pointer has
  // rested on it for a moment, and never while a change is still settling
  // A title that only slid under a still pointer is ignored: the pointer
  // has to actually move after a stage opens before another one can open.
  const hoverTimer = useRef(0);
  const settleUntil = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const openedAt = useRef({ x: -999, y: -999 });
  useEffect(() => {
    const onMove = (e) => {
      pointer.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      clearTimeout(hoverTimer.current);
    };
  }, []);
  const hoverStage = (i) => {
    clearTimeout(hoverTimer.current);
    if (!scrollOn || i === hovered) return;
    const wait = Math.max(140, settleUntil.current - performance.now());
    hoverTimer.current = setTimeout(() => {
      const p = pointer.current;
      const o = openedAt.current;
      if (Math.abs(p.x - o.x) + Math.abs(p.y - o.y) < 6) return;
      openedAt.current = { ...p };
      settleUntil.current = performance.now() + 750;
      setHovered(i);
    }, wait);
  };
  const leaveStage = () => clearTimeout(hoverTimer.current);
  const shown = scrollOn && hovered !== null && !released ? hovered : active;

  const isOn = (i) => {
    if (allOn) return true;
    if (scrollOn) return i === Math.min(shown, STAGES.length - 1);
    return i === mobileOpen;
  };
  const isLit = (cellIndex) => {
    if (allOn) return true;
    if (shown < 0) return false;
    if (shown >= STAGES.length) return true;
    // only the open stage's piece is highlighted; once the last card has
    // opened and scrolled past, the whole board lights (allOn / active >= length)
    return STAGE_PIECES[shown].cells.includes(cellIndex);
  };

  return (
    <section className="wy" id="stage">
      <div className={`wy-track${scrollOn ? " scroll-on" : ""}`} ref={trackRef}>
        <div className="wy-sticky" ref={stickyRef}>
          <div className="wy-in">
            <Reveal className="wy-head">
              <div className="wy-tagwrap">
                <span className="wy-tag">The Playbook</span>
                <WyMark className="wy-tagMark" />
              </div>
              <h2 className="wy-h">
                Hit Your Milestone Faster
              </h2>
            </Reveal>

            <div className="wy-panel">
              <div className="wy-left">
                {STAGES.map((s, i) => (
                  <article
                    className={`wy-item${isOn(i) ? " on" : ""}`}
                    key={s.title}
                    onClick={(e) => {
                      // the open card is one big link to its case study; the
                      // links inside it already go there on their own. A full
                      // page load like every other link, so the homepage saves
                      // this spot and browser Back returns to it
                      if (isOn(i) && !e.target.closest("a")) window.location.assign(s.href);
                    }}
                  >
                    <h3
                      className="wy-title"
                      onMouseEnter={() => hoverStage(i)}
                      onMouseLeave={leaveStage}
                      onClick={() => {
                        // an open stage's title is part of its card, which
                        // opens the case study (see the article). Otherwise
                        // desktop opens on hover, and phones scroll to the
                        // tapped stage
                        if (!scrollOn && !isOn(i)) openStage(i);
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          if (scrollOn) setHovered(i);
                          else openStage(i);
                        }
                      }}
                    >
                      {s.title}
                    </h3>
                    <div className="wy-body">
                      <div>
                        <div className="wy-bodyIn">
                          <div className="wy-lead">
                            <h3 className="wy-leadTitle">{s.title}</h3>
                            <p className="wy-copy">{s.copy.split(/(\*\*[^*]+\*\*)/).map((t, k) => (t.startsWith("**") ? <b key={k}>{t.slice(2, -2)}</b> : t))}</p>
                          </div>
                          {/* desktop: the link sits in the card's lower notch */}
                          <a className="wy-read wy-read--d" href={s.href}>
                            Read Case Study <WyMark />
                          </a>
                          <div className="wy-cardwrap">
                            <div className="wy-card">
                              <div>
                                <span className="wy-stat">{s.stat}</span>
                                <p className="wy-quote">&ldquo;{s.quote}&rdquo;</p>
                              </div>
                              <a className="wy-read" href={s.href}>
                                Read full story <WyMark />
                              </a>
                            </div>
                            <span className="wy-client">{s.client}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              <div className="wy-boardwrap" aria-hidden="true">
                <div className="wy-grid">
                  {Array.from({ length: CELL_COUNT }).map((_, k) => (
                    <span
                      key={k}
                      className={`wy-cell${ACID_CELLS.has(k) ? " wy-cell--y" : ""}${isLit(k) ? " lit" : ""}`}
                      style={{ "--wy-shade": CELL_SHADES[k] }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
