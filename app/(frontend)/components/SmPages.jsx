"use client";

import { useEffect, useRef, useState } from "react";
import TagMark from "./TagMark";

/*
 * "Always-On Pages": the six kinds of post we run a page with, beside a
 * month of a brand's Instagram page. The open kind lights up its posts in
 * the grid (stories light up the highlights). It steps through the kinds on
 * its own while on screen; picking one stops that.
 */

const STREAM = "https://customer-np97ccync4jeshuk.cloudflarestream.com";
const sq = (id, time, size = 320) =>
  `${STREAM}/${id}/thumbnails/thumbnail.jpg?time=${time}s&width=${size}&height=${size}&fit=crop`;

const KINDS = [
  {
    key: "founder",
    lead: "Founder-led",
    title: "Founder Reels",
    body: "An episodic series where the founder talks about building the product, in their own voice.",
  },
  {
    key: "collab",
    lead: "Creator-led",
    title: "Creator Collabs",
    body: "Creators from our network post with the brand every month, to their audience and yours.",
  },
  {
    key: "ugc",
    lead: "Creator-led",
    title: "UGC Pages",
    body: "Real people using the product, posted on pages built around them.",
  },
  {
    key: "carousel",
    lead: "Brand-led",
    title: "Carousels",
    body: "Explainers and lists people save and send to a friend.",
  },
  {
    key: "story",
    lead: "Brand-led",
    title: "Stories",
    body: "Stories on alternate days, kept in highlights so new visitors find them.",
  },
  {
    key: "moment",
    lead: "Brand-led",
    title: "Moments",
    body: "Quick posts on what the internet is talking about that day.",
  },
];

const LABEL = { founder: "Founder reel", collab: "Collab", ugc: "UGC", carousel: "Carousel", moment: "Moment" };

// a month of the page, three by three
const GRID = [
  { kind: "collab", src: sq("373a4711947b624836b9103e7269f1d3", 4) },
  { kind: "founder", src: sq("f05f15baef6f3fa850ca99e97ff2d73a", 6) },
  { kind: "carousel", src: sq("657c5f2e5a98fbde0c93db528d575840", 3) },
  { kind: "moment", src: sq("d95e32d974e4e016c2e6df6705d6687e", 5) },
  { kind: "ugc", src: sq("adc15feb64d00dac356f310912609945", 4) },
  { kind: "founder", src: sq("a5c4fb593ce18c3f6f93d8de815734c8", 8) },
  { kind: "carousel", src: sq("8c73913bf4b4860395987d69107c9af9", 3) },
  { kind: "collab", src: sq("ab2e49fdf301543299b8d0e49c5d6611", 4) },
  { kind: "ugc", src: sq("48c0a5373c29bec7f99f01f0ced0c193", 5) },
];

const HIGHLIGHTS = [
  { label: "Launch", src: sq("770d9353aef765fb940c94210897fdf8", 12, 120) },
  { label: "BTS", src: sq("2ab02974e87da78cd515ef4221feb116", 4, 120) },
  { label: "Reviews", src: sq("f32bd7904ee5d4a802c40e6cebbf4584", 4, 120) },
  { label: "Offers", acid: true },
  { label: "Team", src: sq("67807f2c240d690a4b6cae9b48b0f672", 4, 120) },
];

const STEP_MS = 3800;

function Step() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path d="M0 0 H40 V40 H26.667 V26.667 H13.333 V13.333 H0 Z" />
    </svg>
  );
}

export default function SmPages() {
  const ref = useRef(null);
  const picked = useRef(false);
  const tick = useRef(0);
  const [open, setOpen] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        clearInterval(tick.current);
        tick.current = 0;
        if (e.isIntersecting && !picked.current)
          tick.current = setInterval(() => setOpen((o) => (o + 1) % KINDS.length), STEP_MS);
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(tick.current);
    };
  }, []);

  const pick = (i) => {
    // once someone picks a kind, the auto steps stop
    picked.current = true;
    clearInterval(tick.current);
    setOpen(i);
  };

  const active = KINDS[open].key;

  return (
    <div className="smp-in" ref={ref}>
      <div className="smp-copy">
        <div className="ab-tagwrap" data-rv="">
          <span className="ab-tag">Always-On Pages</span>
          <TagMark />
        </div>
        <h2 className="smp-h" data-rv="" style={{ "--d": 80 }}>
          Vidrow Run Pages Grow 3X <br className="bc-br" />
          Faster Than Average.
        </h2>
        <p className="smp-sub" data-rv="" style={{ "--d": 160 }}>
          Every month mixes founder, creator and brand content, so your page never feels like an ad account.
        </p>

        <ol className="smp-list" data-rv="" style={{ "--d": 240 }}>
          {KINDS.map((k, i) => (
            <li key={k.key} className={i === open ? "is-open" : undefined}>
              <button type="button" onClick={() => pick(i)} aria-expanded={i === open}>
                <span className="smp-num">0{i + 1}</span>
                <span className="smp-lead">{k.lead}</span>
                <span className="smp-title">{k.title}</span>
              </button>
              <div className="smp-body">
                <p>{k.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <figure className="smp-mock" data-rv="" style={{ "--d": 200 }}>
        <div className="smp-win">
          <div className="smp-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span>@yourbrand &middot; this month</span>
          </div>
          <div className="smp-profile">
            <span className="smp-avatar" aria-hidden="true">
              <Step />
            </span>
            <b>@yourbrand</b>
          </div>
          <ul className={`smp-hl${active === "story" ? " is-lit" : ""}`} aria-hidden="true">
            {HIGHLIGHTS.map((h) => (
              <li key={h.label}>
                <span className={h.acid ? "is-acid" : undefined}>{h.src && <img src={h.src} alt="" loading="lazy" />}</span>
                {h.label}
              </li>
            ))}
          </ul>
          <div className="smp-grid">
            {GRID.map((g, i) => (
              <span key={i} className={`smp-tile${g.kind === active ? " is-lit" : ""}`}>
                <img src={g.src} alt="" loading="lazy" />
                <em>{LABEL[g.kind]}</em>
              </span>
            ))}
          </div>
        </div>
        <figcaption>
          A typical month: 4 founder reels &middot; 4&ndash;6 creator collabs &middot; 4 carousels &middot; stories on
          alternate days
        </figcaption>
      </figure>
    </div>
  );
}
