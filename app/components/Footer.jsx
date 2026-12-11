"use client";

import { useEffect, useRef, useState } from "react";
import { FOOTER_PIECES } from "../data/footerPieces";
import { OFFICES } from "../data/offices";
import { useLenis } from "lenis/react";

// the link columns in the panel under the wordmark. An item with no href is
// written as plain text until its destination exists
const COLUMNS = [
  {
    key: "services",
    title: "Services",
    items: [
      "Performance Creatives",
      "Brand Marketing",
      "Celebrity Performance Creatives",
      "Social Media Marketing",
      "Ads Account Management",
      "AI for Marketing",
    ].map((label) => ({ label, href: label === "Brand Marketing" ? "/services/brand-campaigns" : "/#levers" })),
  },
  {
    key: "explore",
    title: "Explore",
    items: [
      { label: "About Us", href: "/about" },
      { label: "Work", href: "/work" },
      { label: "Case Studies", href: "/case-study" },
      { label: "Careers", href: "mailto:contact@vidrow.in?subject=Careers" },
    ],
  },
  {
    key: "location",
    title: "Location",
    items: OFFICES.map((o) => ({ label: o.city, href: o.map })),
  },
  {
    key: "socials",
    title: "Socials",
    items: [{ label: "Instagram" }, { label: "LinkedIn" }, { label: "X / Twitter" }],
  },
  {
    key: "contact",
    title: "Contact",
    items: [
      { label: "contact@vidrow.in", href: "mailto:contact@vidrow.in" },
      { label: "+91 7753058498", href: "tel:+917753058498" },
    ],
  },
];

const PLAYGROUND_URL = null;

// the violet or acid staircase the site's buttons carry
function Step() {
  return (
    <svg viewBox="10 10 20 20" aria-hidden="true">
      <path d="M10 10 H30 V30 H23.333 V23.333 H16.667 V16.667 H10 Z" />
    </svg>
  );
}

// the piece data's first drop is scheduled ~1.7s in; the whole timeline is
// shifted back by that lead so the fall starts the moment the well is seen
const LEAD = Math.min(...FOOTER_PIECES.filter((p) => !p.pre).map((p) => p.at));

// the last piece to flatten starts at --uat 3742ms and takes .5s — this is
// when the whole sequence is actually done, not just when the last piece
// stops falling
const REVEAL_DELAY = 4260 - LEAD;

export default function Footer({ hideCta = false, hideContactCta = false }) {
  const lenis = useLenis();
  const footerRef = useRef(null);
  const wellRef = useRef(null);
  const wellWrapRef = useRef(null);
  const pieceRefs = useRef([]);
  const [playing, setPlaying] = useState(false);
  const [revealed, setRevealed] = useState(false);

  // the 35x5 single-row wordmark at every width — narrow screens used to
  // regroup it onto a 19x11 two-line grid ("VID" / "ROW", FOOTER_PIECES_MOBILE),
  // but the word is meant to read as one line
  const pieces = FOOTER_PIECES;

  // watch the block well itself, not the whole footer — the footer's title
  // and CTA sit well above the well, so observing the footer fired this
  // before the well had scrolled into view and the fall was already over
  // by the time it did
  useEffect(() => {
    const el = wellRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setPlaying(true);
      setRevealed(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setPlaying(true);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // each piece's fall is a plain CSS transition, kicked off by its own JS
  // timer rather than a long CSS animation-delay — a delay of up to 2.68s
  // followed by a ~600ms burst is exactly the kind of animation some
  // browsers deprioritize on an offscreen/throttled timeline, skipping
  // straight to the end state instead of painting the drop. A setTimeout
  // fires a real callback at the right moment and starts the transition
  // fresh, so the fall is always actually visible.
  useEffect(() => {
    if (!playing) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timers = [];
    pieces.forEach((p, i) => {
      if (p.pre) return;
      const el = pieceRefs.current[i];
      if (!el) return;
      if (reduce) {
        el.classList.add("vfoot__piece--fallen");
        return;
      }
      timers.push(setTimeout(() => el.classList.add("vfoot__piece--fallen"), p.at - LEAD));
    });
    return () => timers.forEach(clearTimeout);
  }, [playing, pieces]);

  // the flatten-to-yellow is timed off its own --uat, independent of the
  // fall/seat above — every piece lands in its own shade first, and only
  // once the whole wordmark has assembled does it flatten to one yellow
  useEffect(() => {
    if (!playing) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const timers = [];
    pieces.forEach((p, i) => {
      const el = pieceRefs.current[i];
      if (!el) return;
      timers.push(setTimeout(() => el.classList.add("vfoot__piece--flat"), Math.max(0, p.uat - LEAD)));
    });
    return () => timers.forEach(clearTimeout);
  }, [playing, pieces]);

  // the bottom nav/legal panel only slides into view once the wordmark has
  // fully finished falling and flattening — revealing it any earlier would
  // step on the tetris sequence
  useEffect(() => {
    if (!playing) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setRevealed(true);
      return;
    }
    const t = setTimeout(() => setRevealed(true), REVEAL_DELAY);
    return () => clearTimeout(t);
  }, [playing]);

  // once the wordmark is fully formed, the well wrap's empty runway (the
  // headroom the pieces fell through) collapses away, sliding the wordmark
  // up to close the gap under the CTA — right as the nav panel below fades
  // in. Both ends of the height change are measured and set explicitly, so
  // there's a real px-to-px transition rather than an unanimatable jump
  // from an aspect-ratio-derived "auto" height.
  //
  // the footer's height is pinned to what it measures before anything
  // animates, so collapsing the runway slides the wordmark (and the legal
  // row under it) up inside a box that never changes size — the title and
  // CTA above never move, and the page below never shifts
  useEffect(() => {
    if (!revealed) return;
    const wrap = wellWrapRef.current;
    const footer = footerRef.current;
    if (!wrap || !footer) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const rect = wrap.getBoundingClientRect();
    // the well's own height: the floor the runway can't collapse past
    const wellHeight = (rect.width * 5) / 35;
    // on phones the runway is only a few px, so there's nothing to hold the
    // height for — pinning it there just kept stale extra space if the footer
    // had been measured at a larger size
    if (window.innerWidth > 640) footer.style.minHeight = `${footer.getBoundingClientRect().height}px`;
    const collapsedHeight = wellHeight;
    if (reduce) {
      wrap.style.height = `${collapsedHeight}px`;
      return;
    }
    wrap.style.height = `${rect.height}px`;
    // a plain timer, not requestAnimationFrame — rAF only fires on an
    // actual paint frame, which a throttled/backgrounded tab can withhold
    // indefinitely (the same failure mode the fall's old animation-delay
    // hit); setTimeout's callback queue keeps running regardless, so the
    // second height write is guaranteed to actually happen
    const t = setTimeout(() => {
      wrap.style.height = `${collapsedHeight}px`;
    }, 20);
    // those heights are px measured at this width; when the window is
    // resized (a desktop window narrowed to phone width), they'd hold the
    // old size and leave a tall empty gap, so re-fit them to the new width
    let lastW = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      footer.style.minHeight = "";
      wrap.style.transition = "none";
      wrap.style.height = `${(wrap.getBoundingClientRect().width * 5) / 35}px`;
      void wrap.offsetHeight;
      wrap.style.transition = "";
    };
    window.addEventListener("resize", onResize);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", onResize);
    };
  }, [revealed]);

  const toTop = () => {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const Playground = PLAYGROUND_URL ? "a" : "span";

  return (
    <footer
      className={`vfoot vfoot--v2${playing ? " is-playing" : ""}${revealed ? " is-revealed" : ""}${hideCta ? " vfoot--noCta" : ""}`}
      id="contact"
      ref={footerRef}
    >
      {/* the contact page is already where "Click to grow" points, so there
          the button reads "Back to home" (see app/contact/page.js) */}
      {!hideCta && (
        <div className="vfoot__copy">
          <h2 className="vfoot__title">
            Are You Building The <br />
            Next Unicorn?
          </h2>
          <a className="vfoot__cta" href={hideContactCta ? "/" : "/contact"}>
            <span className="vfoot__ctaLabel">{hideContactCta ? "Back to home" : "Click to grow"}</span>
            <span className="vfoot__ctaIcon">
              <Step />
            </span>
          </a>
        </div>
      )}

      <div className="vfoot__wellWrap" ref={wellWrapRef}>
        <div className="vfoot__well" ref={wellRef}>
          {pieces.map((p, i) => (
            <span
              className={`vfoot__piece${p.pre ? " vfoot__piece--pre" : ""}`}
              key={i}
              ref={(el) => {
                pieceRefs.current[i] = el;
              }}
              style={{
                "--x": p.x,
                "--y": p.y,
                "--w": p.w,
                "--h": p.h,
                "--fall": p.fall,
                "--dur": p.dur + "ms",
                "--c": `var(--shade-${p.shade})`,
              }}
            >
              <span className="vfoot__pieceIn">
                {p.cells.map(([x, y], k) => (
                  <i key={k} style={{ "--x": x, "--y": y }} />
                ))}
              </span>
            </span>
          ))}
        </div>
      </div>

      <div className="vfoot__bottomOuter">
        <div className="vfoot__bottomIn">
          <div className="vfoot__bottom">
            <div className="vfoot__panel">
              {COLUMNS.map((col) => (
                <div className={`vfoot__col vfoot__col--${col.key}`} key={col.key}>
                  <h3 className="vfoot__colTitle">{col.title}</h3>
                  <ul>
                    {col.items.map(({ label, href }) => (
                      <li key={label}>
                        {href ? (
                          <a
                            href={href}
                            {...(href.startsWith("https") && { target: "_blank", rel: "noopener noreferrer" })}
                          >
                            {label}
                          </a>
                        ) : (
                          <span>{label}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              <button type="button" className="vfoot__top" onClick={toTop}>
                Back to top
                <span aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 20V5M5.5 11.5 12 5l6.5 6.5" />
                  </svg>
                </span>
              </button>
            </div>

            <div className="vfoot__base">
              <p className="vfoot__legal">
                <a href="/privacy-policy">Privacy</a>
                <span aria-hidden="true">·</span>
                <a href="/terms-and-conditions">Terms</a>
              </p>
              <p className="vfoot__copyright">© 2026 Vidrow</p>
              <Playground className="vfoot__play" {...(PLAYGROUND_URL && { href: PLAYGROUND_URL })}>
                <span>Playground</span>
                <span className="vfoot__playIcon">
                  <Step />
                </span>
              </Playground>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
