"use client";

import { useEffect, useRef, useState } from "react";
import TagMark from "./TagMark";
import Reveal from "./Reveal";
import WyMark from "./WyMark";
import { SW_TABS } from "../data/selectedWork";
import useNear from "../hooks/useNear";

// the homepage's work grid; the work page shows it under its own tag and title
// `tabs` lets the work page show its own, longer card lists
// how many cards a lazy grid puts on the page at a time
const BATCH = 9;

export default function SelectedWork({ tag = "Selected Work", title = "We make ads that people don\u2019t skip", tabs = SW_TABS, lazy = false }) {
  const [activeCat, setActiveCat] = useState(tabs[0].cat);
  // set once a tab has been clicked, so the cards animate in on a tab change
  // but not on the page's first paint
  const [switched, setSwitched] = useState(false);

  // every tab's photos are fetched quietly once the section is near the
  // screen (not with the page, where they were most of the homepage's
  // download), so a tab's cards come in with their photos ready instead of
  // blinking in empty. On a slow or data-saving connection only the open
  // tab loads, and another tab's photos are fetched when its button is
  // pointed at or focused, just before it opens
  const [sectionRef, near] = useNear();
  const fetched = useRef(new Set());
  const prefetchTab = (t) => {
    if (fetched.current.has(t.cat)) return;
    fetched.current.add(t.cat);
    // a lazy grid fetches only the first batch ahead; the rest load as the
    // visitor scrolls to them
    (lazy ? t.items.slice(0, BATCH) : t.items).forEach((it) => {
      const sources = Array.isArray(it.img) ? it.img : (it.img ? [it.img] : []);
      sources.forEach((src) => {
        const im = new Image();
        im.decoding = "async";
        im.src = src;
      });
    });
  };
  useEffect(() => {
    // a lazy grid fetches nothing in the background
    if (!near || lazy) return;
    const c = navigator.connection;
    if (c && (c.saveData || /(^|-)2g|3g/.test(c.effectiveType || ""))) return;
    const load = () => tabs.forEach(prefetchTab);
    const ric = window.requestIdleCallback;
    const id = ric ? ric(load, { timeout: 3000 }) : setTimeout(load, 1500);
    return () => (ric ? window.cancelIdleCallback(id) : clearTimeout(id));
  }, [near]);

  // a page load starts on the first tab; only coming back from a campaign page
  // (a card was opened) reopens the tab that card was in, once
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem("sw-cat");
      sessionStorage.removeItem("sw-cat");
      // the saved tab is only set when a card was opened, and is cleared
      // above, so a fresh visit or a reload starts on Brand Marketing while
      // any way back from a campaign page (Back, logo, nav) restores the tab
      if (saved && tabs.some((t) => t.cat === saved)) {
        setActiveCat(saved);
        // coming back to the spot a card was opened from: the whole tab is
        // shown, so the page is long enough to scroll back to it
        if (lazy) setShown(Infinity);
      }
    } catch {}
  }, []);

  // a campaign page is a full page load, so on Back the homepage starts over;
  // SmoothScrolling puts the page back at the spot it was left, and the tab
  // the card was opened from is saved here so it reopens too
  const rememberSpot = () => {
    try {
      sessionStorage.setItem("sw-cat", activeCat);
    } catch {}
  };

  const tab = tabs.find((t) => t.cat === activeCat) || tabs[0];

  // a lazy grid (the work page) starts with one batch of cards and adds the
  // next whenever the end of the grid comes near the screen
  const [shown, setShown] = useState(lazy ? BATCH : Infinity);
  const more = useRef(null);
  const items = lazy ? tab.items.slice(0, shown) : tab.items;
  const hasMore = items.length < tab.items.length;

  useEffect(() => {
    const el = more.current;
    if (!lazy || !hasMore || !el) return;
    if (!("IntersectionObserver" in window)) {
      setShown(Infinity);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setShown((n) => n + BATCH);
      },
      { rootMargin: "0px 0px 700px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [lazy, hasMore, shown, activeCat]);

  // a photo fades in once it has loaded rather than popping in; one that
  // finished before the page woke up never fires onLoad, so the grid is
  // checked for those whenever cards are added
  const onShot = (e) => e.currentTarget.classList.add("is-loaded");
  const grid = useRef(null);
  useEffect(() => {
    if (!lazy || !grid.current) return;
    grid.current.querySelectorAll("img.sw-lazy:not(.is-loaded)").forEach((im) => {
      if (im.complete && im.naturalWidth) im.classList.add("is-loaded");
    });
  }, [lazy, items.length, activeCat]);

  return (
    <section className="sw" id="work" ref={sectionRef}>
      <div className="sw-in">
        <Reveal className="sw-head">
          <div className="sw-headL">
            <div className="sw-tagwrap">
              <span className="sw-tag">{tag}</span>
              <TagMark />
            </div>
            <div className="sw-titleRow">
              <h2 className="sw-h">{title}</h2>
            </div>
          </div>
        </Reveal>

        <div className="sw-filters" role="group" aria-label="Filter work by service">
          {tabs.map((f) => (
            <button
              key={f.cat}
              className="sw-filter"
              data-cat={f.cat}
              aria-pressed={activeCat === f.cat}
              onPointerEnter={() => prefetchTab(f)}
              onFocus={() => prefetchTab(f)}
              onClick={() => {
                if (f.cat === activeCat) return;
                setSwitched(true);
                setActiveCat(f.cat);
                if (lazy) setShown(BATCH);
              }}
            >
              {/* data-text feeds an invisible bold copy that holds the
                  tab at its selected width, so picking one doesn't reflow
                  the row */}
              <span className="sw-filterT" data-text={f.label}>{f.label}</span>
            </button>
          ))}
        </div>

        <div className="sw-field">
          {/* keyed by tab, so a tab change mounts a fresh grid whose cards
              fade and slide up in turn */}
          <div key={tab.cat} ref={grid} className={`sw-grid sw-grid--${tab.layout}${switched ? " sw-grid--in" : ""}`}>
            {items.map((item, i) => (
              <a key={`${tab.cat}-${item.title}-${item.href || i}`} className={`sw-item${lazy && i >= BATCH ? " sw-item--late" : ""}`} href={item.href || "#work"}
                style={{ "--i": lazy ? i % BATCH : i }}
                onClick={item.href ? rememberSpot : (e) => e.preventDefault()}>
                <span className="sw-shot">
                  {Array.isArray(item.img) ? (
                    <span className="sw-triptych" aria-label={item.alt}>
                      {item.img.map((src, imgIndex) => (
                        <img key={src} src={src} alt={imgIndex === 1 ? item.alt : ""} loading="lazy" decoding="async" className={lazy ? "sw-lazy" : undefined} onLoad={lazy ? onShot : undefined} />
                      ))}
                    </span>
                  ) : item.img && (
                    <img src={item.img} alt={item.alt} loading="lazy" decoding="async" className={lazy ? "sw-lazy" : undefined} onLoad={lazy ? onShot : undefined} />
                  )}
                </span>
                <span className="sw-body">
                  <h3 className="sw-name">{item.title}</h3>
                  <span className="sw-client">{item.client}</span>
                  <span className="sw-view">
                    View Work <WyMark />
                  </span>
                </span>
                <svg
                  className="sw-corner"
                  aria-hidden="true"
                  viewBox={`0 0 ${item.corner.w} ${item.corner.h}`}
                  style={{ width: `calc(${item.corner.w} * var(--cu))` }}
                  shapeRendering="crispEdges"
                >
                  {item.corner.cells.map(([c, r]) => (
                    <rect key={`${c}-${r}`} x={c} y={r} width="1.01" height="1.01" fill="#F5F978" />
                  ))}
                </svg>
              </a>
            ))}
          </div>
          {/* the end of the grid: coming near it adds the next batch */}
          {hasMore && <div ref={more} className="sw-more" aria-hidden="true" />}
        </div>
      </div>
    </section>
  );
}
