"use client";

import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";

// links always point back at the homepage's own sections — from the case
// study page that's a real navigation, from the homepage itself the browser
// just scrolls (same path, only the fragment differs)
const NAV_LINKS = [
  { label: "Work", href: "/work" },
  { label: "Case Study", href: "/case-study" },
  { label: "About Us", href: "/about" },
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

function ContactButton({ className = "hx-contact", onClick }) {
  return (
    <a className={className} href="/contact" onClick={onClick}>
      <span>Click to grow</span>
      <span className="hx-contact-i" aria-hidden="true">
        <svg viewBox="0 0 40 40" aria-hidden="true">
          <g fill="var(--acid)">
            <path d="M10 10 H30 V30 H23.333 V23.333 H16.667 V16.667 H10 Z" />
          </g>
        </svg>
      </span>
    </a>
  );
}

// the logo + links + contact button shared by the homepage hero bar and the
// case study page nav — each page supplies its own wrapper (.hx-bar /
// .csp-nav) for positioning, this just renders the elements. Below 900px the
// links + contact button fold into a hamburger-triggered full-screen menu
// carrying the same options, plus its own contact button.
export default function SiteNav({ logoHref = "/" }) {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();

  // on the homepage itself, scroll to the section without writing the #hash
  // into the URL — otherwise a reload would land back on that section
  // instead of the hero
  const goToSection = (e, href) => {
    if (window.location.pathname !== "/") return;
    const target = document.getElementById(href.split("#")[1]);
    if (!target) return;
    e.preventDefault();
    // the jump is the visitor choosing a section, not scrolling down past
    // the nav: keep the nav on screen when they land (see the scroll
    // handler below)
    markNavJump();
    // straight to the section, no glide
    const offset = navJumpOffset(target);
    if (lenis) lenis.scrollTo(target, { immediate: true, force: true, offset });
    else window.scrollTo({ top: target.getBoundingClientRect().top + window.scrollY + offset, behavior: "instant" });
  };

  // the menu is a full-screen overlay, so lock the page behind it while open
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  // sticky nav: hides on a deliberate scroll down, and only comes back once
  // the page has been scrolled up a real distance in one go — a small nudge
  // up mid-read leaves it hidden. A toggled class on <html> rather than
  // component state, so .hx-bar (and any other nav wrapper that opts in) can
  // just style off it in CSS without this component knowing which page it's
  // on. Never hides while the mobile menu is open or near the very top.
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

  return (
    <>
      <a className="hx-logo" href={logoHref} aria-label="Vidrow">
        <img src="/Logo.svg" alt="Vidrow" />
      </a>

      <div className="hx-right">
        <nav className="hx-links" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a key={link.label} href={link.href} onClick={(e) => goToSection(e, link.href)}>
              {link.label}
            </a>
          ))}
        </nav>

        <ContactButton className="hx-contact hx-contact--bar" />

        <button
          type="button"
          className={`hx-burger${open ? " is-open" : ""}`}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="hx-mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`hx-mobileMenu${open ? " is-open" : ""}`} id="hx-mobile-menu">
        <nav className="hx-mobileLinks" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                close();
                goToSection(e, link.href);
              }}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <ContactButton onClick={close} />
      </div>
    </>
  );
}
