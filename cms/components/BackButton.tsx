"use client";
// A "Back" button at the start of the CMS's top bar, on every screen but the
// home dashboard and the login pages. It goes back one step in the browser
// when the last screen was in the CMS, otherwise up one level (an item's page
// goes to its list, a list goes to the dashboard).
import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { usePathname, useRouter } from "next/navigation";

const HIDDEN = /^\/admin\/?$|^\/admin\/(login|logout|forgot|reset|create-first-user|signup)/;

function parentOf(path: string) {
  const parts = path.replace(/\/$/, "").split("/");
  // /admin/collections/x/123 -> /admin/collections/x ; /admin/collections/x -> /admin
  if (parts[2] === "collections" && parts.length > 4) return parts.slice(0, 4).join("/");
  return "/admin";
}

export function BackButton({ children }: { children?: ReactNode }) {
  const path = usePathname() || "";
  const router = useRouter();
  const [slot, setSlot] = useState<HTMLElement | null>(null);

  // remember that the CMS has been moved around in, so Back can use history
  useEffect(() => {
    const n = Number(sessionStorage.getItem("vidrow-cms-steps") || "0");
    sessionStorage.setItem("vidrow-cms-steps", String(n + 1));
  }, [path]);

  // a spot just before the breadcrumbs, made again whenever the bar redraws
  useEffect(() => {
    if (HIDDEN.test(path)) {
      setSlot(null);
      return;
    }
    const place = () => {
      const crumbs = document.querySelector(".app-header .step-nav");
      if (!crumbs?.parentElement) return;
      let el = document.getElementById("vidrow-back");
      if (el && el.nextElementSibling === crumbs) return;
      el?.remove();
      el = document.createElement("div");
      el.id = "vidrow-back";
      crumbs.parentElement.insertBefore(el, crumbs);
      setSlot(el);
    };
    place();
    const mo = new MutationObserver(place);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      document.getElementById("vidrow-back")?.remove();
      setSlot(null);
    };
  }, [path]);

  const back = () => {
    const steps = Number(sessionStorage.getItem("vidrow-cms-steps") || "0");
    const fromCms = document.referrer.startsWith(location.origin + "/admin") || steps > 1;
    if (fromCms && window.history.length > 1) router.back();
    else router.push(parentOf(path));
  };

  return (
    <>
      {children}
      {slot &&
        createPortal(
          <>
            <style>{CSS}</style>
            <button type="button" className="vidrow-back" onClick={back} aria-label="Go back">
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path d="M10 3 5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Back
            </button>
          </>,
          slot
        )}
    </>
  );
}

const CSS = `
#vidrow-back{display:flex;align-items:center;margin-right:14px;flex:none}
.vidrow-back{display:inline-flex;align-items:center;gap:5px;height:30px;padding:0 12px 0 9px;border:1px solid var(--theme-elevation-150);border-radius:999px;background:var(--theme-elevation-50);color:var(--theme-text);font:inherit;font-size:13px;cursor:pointer;transition:background .15s ease,border-color .15s ease}
.vidrow-back:hover{background:var(--theme-elevation-100);border-color:#715BE4}
`;
