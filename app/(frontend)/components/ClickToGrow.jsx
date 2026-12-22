"use client";

import { useEffect } from "react";
import { runClickToGrow, clearClickToGrow } from "./clickToGrowWarp";

// every "Click to grow" button (the hero's, the nav's, the footer's) plays
// the warp transition before it opens the contact page. One listener for the
// whole site: the buttons stay plain links, so opening one in a new tab, or
// clicking before the site's scripts arrive, just goes to the page.
const BUTTONS = "a.hx-cta, a.hx-contact, a.vfoot__cta";

export default function ClickToGrow() {
  useEffect(() => {
    const onClick = (e) => {
      const link = e.target.closest?.(BUTTONS);
      if (!link || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      // only the ones that lead to the contact page, and not from that page
      // itself (its footer button reads "Back to home")
      if (link.pathname !== "/contact" || window.location.pathname === "/contact") return;
      e.preventDefault();
      runClickToGrow(link);
    };
    // browser Back can bring this page back exactly as it was left: under
    // the finished transition
    const onShow = (e) => e.persisted && clearClickToGrow();
    document.addEventListener("click", onClick);
    window.addEventListener("pageshow", onShow);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("pageshow", onShow);
    };
  }, []);

  return null;
}
