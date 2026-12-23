"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { FOOTER_PIECES } from "../data/footerPieces";
import { OFFICES } from "../data/offices";
import { useLenis } from "lenis/react";

// the link columns in the panel under the wordmark. An item with no href is
// written as plain text until its destination exists
const COLUMNS = [
  {
    key: "services",
    title: "Services",
    // only the services that have a page of their own
    items: [
      { label: "Performance Creatives", href: "/services/performance-creatives" },
      { label: "Brand Campaigns", href: "/services/brand-campaigns" },
      { label: "Celebrity Performance Creatives", href: "/services/celebrity-performance" },
      { label: "Social Media Marketing", href: "/services/social-media" },
      { label: "Media Buying", href: "/services/media-buying" },
    ],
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

// opens the game in a new tab, like the footer prototype
const PLAYGROUND_URL = "/playground";

// the violet or acid staircase the site's buttons carry
function Step() {
  return (
    <svg viewBox="10 10 20 20" aria-hidden="true">
      <path d="M10 10 H30 V30 H23.333 V23.333 H16.667 V16.667 H10 Z" />
    </svg>
  );
}

// the footer prototype's timeline: every piece falls from an empty row, from
// the moment the whole word is on screen; the last flatten (--uat 3742ms,
// .5s) is done at 4260ms, and only then do the menu panel and legal row open
const REVEAL_DELAY = 4260;

// `cta` swaps the footer's "Next Unicorn" line for a page's own closing
// pitch (the service pages): { title: [lines], body, primary: { label, href },
// secondary: { label, href } }. `short` is an optional shorter label for
// phones, where the two buttons share one row
export default function Footer({ hideCta = false, hideContactCta = false, cta = null }) {
  const lenis = useLenis();
  const footerRef = useRef(null);
  const wellRef = useRef(null);
  const pieceRefs = useRef([]);
  const [playing, setPlaying] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [open, setOpen] = useState(false);

  // the 35x5 single-row wordmark at every width
  const pieces = FOOTER_PIECES;

  // the drop starts once the whole word is in view, not its first sliver
  useEffect(() => {
    const el = wellRef.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      setPlaying(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          setPlaying(true);
          obs.disconnect();
        });
      },
      { threshold: 0.95 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // each piece's fall and its flatten to one yellow are plain CSS
  // transitions, each started by its own timer: a long CSS delay before a
  // short burst is what some browsers skip straight to the end of
  useEffect(() => {
    if (!playing) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setRevealed(true);
      return;
    }
    const timers = [];
    pieces.forEach((p, i) => {
      const el = pieceRefs.current[i];
      if (!el) return;
      timers.push(setTimeout(() => el.classList.add("vfoot__piece--fallen"), p.at));
      timers.push(setTimeout(() => el.classList.add("vfoot__piece--flat"), p.uat));
    });
    timers.push(setTimeout(() => setRevealed(true), REVEAL_DELAY));
    return () => timers.forEach(clearTimeout);
  }, [playing, pieces]);

  // the menu panel and legal row open under the finished word and the footer
  // grows to fit them. Someone already scrolled to the very bottom is kept
  // there while it grows, so the panel rises into view rather than below it.
  // On phones the panel is taller than the screen, and keeping to the bottom
  // would run straight past it: there the page only eases up until the top of
  // the menu is well in view, and stops for any touch
  useEffect(() => {
    if (!revealed) return;
    const doc = document.documentElement;
    const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 40;
    const toEnd = () => {
      if (lenis) {
        lenis.resize?.();
        lenis.scrollTo(doc.scrollHeight, { immediate: true, force: true });
      } else window.scrollTo(0, doc.scrollHeight);
    };
    const phone = window.matchMedia("(max-width: 640px)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = window.scrollY;
    const rise = window.innerHeight * 0.42;
    const EASE_MS = 1500;
    let held = false; // the reader has taken over
    const easeUp = (t) => {
      const p = calm ? 1 : Math.min(1, Math.max(0, (t - t0) / EASE_MS));
      const y = from + rise * (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
      if (lenis) {
        lenis.resize?.();
        lenis.scrollTo(y, { immediate: true, force: true });
      } else window.scrollTo(0, y);
    };
    const hold = () => {
      held = true;
    };
    window.addEventListener("touchstart", hold, { passive: true });
    window.addEventListener("touchmove", hold, { passive: true });
    let raf = 0;
    const t0 = performance.now();
    const follow = (t) => {
      if (atBottom && !held) phone ? easeUp(t) : toEnd();
      if (t - t0 < (phone ? EASE_MS + 50 : 1300)) raf = requestAnimationFrame(follow);
    };
    raf = requestAnimationFrame(follow);
    const t = setTimeout(() => {
      setOpen(true);
      lenis?.resize?.();
      if (atBottom && !phone) toEnd();
    }, phone ? 1900 : 1400);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
      window.removeEventListener("touchstart", hold);
      window.removeEventListener("touchmove", hold);
    };
  }, [revealed, lenis]);

  const toTop = () => {
    if (lenis) lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // drawn twice, one shown at a time: phones have it beside "Back to top",
  // wider screens in the legal row
  const Playground = PLAYGROUND_URL ? "a" : "span";
  const playground = (className) => (
    <Playground className={className} {...(PLAYGROUND_URL && { href: PLAYGROUND_URL, target: "_blank", rel: "noopener" })}>
      <span>Playground</span>
      <span className="vfoot__playIcon">
        <Step />
      </span>
    </Playground>
  );

  return (
    <footer
      className={`vfoot vfoot--v2${playing ? " is-playing" : ""}${revealed ? " is-revealed" : ""}${open ? " is-open" : ""}${hideCta ? " vfoot--noCta" : ""}`}
      id="contact"
      ref={footerRef}
    >
      {/* the contact page is already where "Click to grow" points, so there
          the button reads "Back to home" (see app/contact/page.js) */}
      {!hideCta && cta && (
        <div className="vfoot__copy vfoot__copy--pitch">
          <h2 className="vfoot__title">
            {cta.title.map((line, i) => (
              <Fragment key={line}>
                {/* a title of three lines takes two on phones */}
                {i > 0 && <> <br className={cta.title.length > 2 ? "vfoot__br" : undefined} /></>}
                {line}
              </Fragment>
            ))}
          </h2>
          <div className="vfoot__pitch">
            <p>{cta.body}</p>
            <div className="vfoot__ctas">
              {[cta.primary, cta.secondary].filter(Boolean).map((b, i) => (
                <a key={b.label} className={`vfoot__cta${i ? " vfoot__cta--ghost" : ""}`} href={b.href}>
                  <span className="vfoot__ctaLabel" data-short={b.short}>
                    {b.label}
                  </span>
                  <span className="vfoot__ctaIcon">
                    <Step />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      )}
      {!hideCta && !cta && (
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

      <div className="vfoot__wellWrap">
        <div className="vfoot__well" ref={wellRef}>
          {pieces.map((p, i) => (
            <span
              className="vfoot__piece"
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
              {playground("vfoot__play vfoot__play--panel")}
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
              {playground("vfoot__play vfoot__play--base")}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
