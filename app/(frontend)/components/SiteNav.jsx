"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// the services sit in the bar itself; the menu panel has them all, plus the
// rest of the site
const SERVICES = [
  { label: "Performance Creatives", href: "/services/performance-creatives" },
  { label: "Brand Campaigns", href: "/services/brand-campaigns" },
  { label: "Media Buying", href: "/services/media-buying" },
  { label: "Social Media", href: "/services/social-media" },
];
// the menu lists one more service than the bar has room for
const ALL_SERVICES = [
  ...SERVICES,
  { label: "Celebrity Performance Creatives", href: "/services/celebrity-performance" },
];
// phones: the numbered rows under the services; Contact Us is the last, in black
const MENU = [
  { label: "Our Work", href: "/work", also: "/campaign/" },
  { label: "Case Studies", href: "/case-study", also: "/case-study/" },
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "mailto:contact@vidrow.in?subject=Careers" },
  { label: "Contact Us", href: "/contact" },
];
// wide screens: the pages under the Services drop-down in the side panel
const SIDE = [
  { label: "Work", href: "/work", also: "/campaign/" },
  { label: "Case Studies", href: "/case-study", also: "/case-study/" },
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "mailto:contact@vidrow.in?subject=Careers" },
];

// marks the page as jumping to a section from a nav link, for a moment, so
// the hide-on-scroll-down rule in SiteNav ignores that jump. Also used by
// SmoothScrolling when a page opens on a #section from another page.
export function markNavJump() {
  const root = document.documentElement;
  root.dataset.navJump = "1";
  root.classList.remove("nav-hidden");
  clearTimeout(markNavJump.t);
  markNavJump.t = setTimeout(() => delete root.dataset.navJump, 700);
}

// a nav jump lands a section's top edge at the top of the screen, under the
// sticky nav. Sections marked data-nav-gap (Deep Dives) land just below the
// nav instead, so their tag and heading show in full; the pinned sections
// keep landing flush, where their animations expect them
export function navJumpOffset(target) {
  if (!target?.hasAttribute("data-nav-gap")) return 0;
  const bar = document.querySelector(".hx-bar, .csp-nav");
  return -(bar ? bar.getBoundingClientRect().height : 0);
}

function Step() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <path fill="currentColor" d="M0 0 H20 V20 H13.333 V13.333 H6.667 V6.667 H0 Z" />
    </svg>
  );
}

// the bar shared by every page: logo, the four services, the contact button
// and the dots that open the menu. Each page supplies its own .hx-bar wrapper
// for positioning, this renders what goes in it. Wide screens get a
// full-height panel from the right; below 900px the menu fills the screen
// under the bar and lists the services open.
export default function SiteNav({ logoHref = "/" }) {
  const [open, setOpen] = useState(false);
  const [svOpen, setSvOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef(null);
  const dimRef = useRef(null);
  const dotsRef = useRef(null);

  // the Services drop-down folds back once the panel is out of sight
  useEffect(() => {
    if (open) return;
    const t = setTimeout(() => setSvOpen(false), 500);
    return () => clearTimeout(t);
  }, [open]);

  // the bar gets its white strip once the page has moved (wide screens)
  useEffect(() => {
    const root = document.documentElement;
    const set = () => root.classList.toggle("nav-solid", window.scrollY > 8);
    set();
    window.addEventListener("scroll", set, { passive: true });
    return () => {
      window.removeEventListener("scroll", set);
      root.classList.remove("nav-solid");
    };
  }, []);

  // phones: the bar holds still while the menu's rows slide back out
  const wasOpen = useRef(false);
  useEffect(() => {
    if (open === wasOpen.current) return;
    wasOpen.current = open;
    const root = document.documentElement;
    root.classList.toggle("m-menuClosing", !open);
    if (open) return;
    const t = setTimeout(() => root.classList.remove("m-menuClosing"), 1200);
    return () => clearTimeout(t);
  }, [open]);

  // while the menu is open: Esc closes it, and so does scrolling the page
  useEffect(() => {
    if (!open) return;
    const from = window.scrollY;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      dotsRef.current?.focus();
    };
    const onScroll = () => Math.abs(window.scrollY - from) > 40 && setOpen(false);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll);
    };
  }, [open]);

  // a wheel or swipe over the open menu stays there: the page's smooth scroll
  // and the hero's curtain both listen on the window, and would move the page
  // underneath. Only a menu taller than the screen scrolls, within itself
  useEffect(() => {
    const menu = menuRef.current;
    const els = [menu, dimRef.current];
    const types = ["wheel", "touchstart", "touchmove", "touchend"];
    const hold = (e) => {
      e.stopPropagation();
      if (e.type !== "wheel" && e.type !== "touchmove") return;
      const scrolls = e.currentTarget === menu && menu.scrollHeight > menu.clientHeight + 1;
      if (!scrolls && e.cancelable) e.preventDefault();
    };
    els.forEach((el) => types.forEach((t) => el.addEventListener(t, hold, { passive: false })));
    return () => els.forEach((el) => types.forEach((t) => el.removeEventListener(t, hold)));
  }, []);

  // sticky nav: hides on a deliberate scroll down, and only comes back once
  // the page has been scrolled up a real distance in one go — a small nudge
  // up mid-read leaves it hidden. A toggled class on <html> rather than
  // component state, so .hx-bar (and any other nav wrapper that opts in) can
  // just style off it in CSS without this component knowing which page it's
  // on. Never hides while the menu is open or near the very top.
  useEffect(() => {
    if (open) return;
    const root = document.documentElement;
    let lastY = window.scrollY;
    let upFrom = null; // where the current upward run began
    let ticking = false;
    const DELTA = 6; // ignores sub-pixel/jitter scroll noise
    const SHOW_AFTER = 400; // px of continuous upward scroll before it shows
    const NEAR_TOP = 40; // always show once back near the page top

    const setHidden = (hidden) => {
      root.classList.toggle("nav-hidden", hidden);
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const y = Math.max(0, window.scrollY);
        const delta = y - lastY;
        lastY = y;
        // a jump from a nav link lands with the nav showing
        if (root.dataset.navJump) {
          upFrom = null;
          setHidden(false);
          return;
        }
        // the page moving itself (FeaturedWork holding a card in place
        // while the one above collapses) isn't the user scrolling up
        if (root.dataset.scrollHold || root.dataset.heroCurtain) {
          upFrom = null;
          return;
        }
        if (y <= NEAR_TOP) {
          upFrom = null;
          setHidden(false);
        } else if (delta > DELTA) {
          upFrom = null;
          setHidden(true);
        } else if (delta < 0) {
          if (upFrom === null) upFrom = y - delta;
          if (upFrom - y >= SHOW_AFTER) setHidden(false);
        }
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      setHidden(false);
    };
  }, [open]);

  const close = () => setOpen(false);
  // phones: a menu link shows its arrow only for a moment, when it is tapped
  const tap = (e) => {
    const a = e.currentTarget;
    a.classList.add("is-tap");
    setTimeout(() => a.classList.remove("is-tap"), 700);
    close();
  };
  // the open page's link is marked (yellow); a case study or a campaign marks
  // the section it belongs to
  const here = (l) =>
    pathname === l.href ? "page" : l.also && pathname?.startsWith(l.also) ? "true" : undefined;

  return (
    <>
      <a className="hx-logo" href={logoHref} aria-label="Vidrow">
        <img src="/Logo.svg" alt="Vidrow" />
      </a>

      <nav className="hx-links" aria-label="Services">
        {SERVICES.map((l) => (
          <a key={l.href} href={l.href} aria-current={here(l)}>
            {l.label}
          </a>
        ))}
      </nav>

      <div className="hx-right">
        <a className="hx-contact" href="/contact" onClick={close}>
          <span>Contact us</span>
          <span className="hx-contact-i" aria-hidden="true">
            <Step />
          </span>
        </a>
        <button
          type="button"
          ref={dotsRef}
          className={`hx-dots${open ? " is-open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="hx-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {/* 5 x 3 dots; open, the outer rows fold into an X (see .hx-dots) */}
          <span className="hx-dotsIn" aria-hidden="true">
            {Array.from({ length: 15 }, (_, i) => (
              <i key={i} style={{ "--c": i % 5, "--r": Math.floor(i / 5) - 1 }} />
            ))}
          </span>
        </button>
      </div>

      <div className={`hx-dim${open ? " is-open" : ""}`} ref={dimRef} onClick={close} aria-hidden="true" />
      <div className={`hx-menu${open ? " is-open" : ""}`} id="hx-menu" ref={menuRef}>
        {/* the services. Phones: listed open under a yellow heading. Wide
            screens: a drop-down at the top of the panel */}
        <nav className="hx-menuServices" aria-labelledby="hx-menuServices">
          <p id="hx-menuServices">
            <span className="hx-row-n" aria-hidden="true" />
            Services
          </p>
          <button
            type="button"
            className="hx-row hx-svBtn"
            aria-expanded={svOpen}
            aria-controls="hx-svList"
            onClick={() => setSvOpen((v) => !v)}
          >
            <span className="hx-row-n" aria-hidden="true" />
            <span className="hx-row-t">Services</span>
            <span className="hx-svPlus" aria-hidden="true" />
          </button>
          <div className={`hx-svList${svOpen ? " is-open" : ""}`} id="hx-svList">
            <div>
              {ALL_SERVICES.map((l, i) => (
                <a key={l.href} href={l.href} aria-current={here(l)} style={{ "--s": i + 1 }} onClick={tap}>
                  <span className="hx-svT">{l.label}</span>
                  <Step />
                </a>
              ))}
            </div>
          </div>
        </nav>
        {/* phones: numbered rows, from 02 */}
        <nav aria-label="Primary">
          {MENU.map((l, i) => (
            <a key={l.href} className="hx-row" href={l.href} aria-current={here(l)} style={{ "--i": i }} onClick={tap}>
              <span className="hx-row-n" aria-hidden="true" />
              <span className="hx-row-t">{l.label}</span>
              <Step />
            </a>
          ))}
        </nav>
        {/* wide screens: the other pages, Contact us at the foot */}
        <nav className="hx-side" aria-label="Primary">
          {SIDE.map((l, i) => (
            <a key={l.href} className="hx-sideA" href={l.href} aria-current={here(l)} style={{ "--n": i + 1 }} onClick={close}>
              <span className="hx-sideT">{l.label}</span>
              <Step />
            </a>
          ))}
          <a className="hx-contact hx-sideC" href="/contact" onClick={close}>
            <span>Contact us</span>
            <span className="hx-contact-i" aria-hidden="true">
              <Step />
            </span>
          </a>
        </nav>
      </div>
    </>
  );
}
