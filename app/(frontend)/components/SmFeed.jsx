"use client";

import { useEffect, useRef } from "react";

// Social Media hero, ported from the Social Media design: three columns of
// posts scroll slowly (the middle one the other way). Each list is drawn
// twice for a seamless loop; the copy is hidden from screen readers. The
// columns only run while the feed is on screen.
const I = "/services/social-media/";
const COLS = [
  {
    dur: 46,
    posts: [
      { img: "r-prx-6", label: "Launch film", alt: "A PlatinumRx launch film" },
      { img: "r-apna-1", label: "Meme page", alt: "An ApnaMart post on a meme page", pos: "50% 30%" },
      { kind: "x", label: "Creator thread" },
      { img: "r-away-3", label: "Creator collab", alt: "A creator collab for Away" },
      { img: "r-helium-p2", label: "Carousel", alt: "A Helium carousel", car: true },
    ],
  },
  {
    dur: 52,
    rev: true,
    posts: [
      { img: "p-hel-f", label: "Founder reel", alt: "A founder reel on Helium's page" },
      { img: "r-groww-5", label: "Reaction video", alt: "A creator reaction video" },
      { kind: "in", label: "Founder post" },
      { img: "r-bachatt-2", label: "City page", alt: "A post on a city page" },
      { img: "r-seekho-1", label: "Launch film", alt: "A Seekho launch film" },
    ],
  },
  {
    dur: 42,
    posts: [
      { img: "r-helium-4", label: "UGC page", alt: "A UGC page post for Helium" },
      { img: "r-oolka-2", label: "Meme page", alt: "An Oolka post on a meme page" },
      { img: "r-away-2", label: "Creator collab", alt: "A creator collab for Away" },
      { img: "r-cjr-1", label: "Launch film", alt: "A CuriousJr launch film" },
      { img: "r-tlf-2", label: "UGC page", alt: "A UGC page post" },
    ],
  },
];

// the posts as edited in the CMS, sorted into the three columns (speed and
// direction stay the design's)
function colsFrom(feed) {
  if (!Array.isArray(feed) || !feed.length) return COLS;
  return COLS.map((c, i) => ({
    ...c,
    posts: feed
      .filter((r) => String(r?.col || "1") === String(i + 1))
      .map((r) => ({
        kind: r.kind === "x" || r.kind === "in" ? r.kind : undefined,
        src: r.image || "",
        label: r.label || "",
        alt: r.alt || "",
        pos: r.pos || undefined,
        car: !!r.car,
      })),
  }));
}

const Ig = () => (
  <svg viewBox="0 0 24 24">
    <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="12" cy="12" r="4.1" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="17.3" cy="6.7" r="1.25" fill="currentColor" />
  </svg>
);
const X = () => (
  <svg viewBox="0 0 24 24">
    <path fill="currentColor" d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.59-6.64 7.59H.47l8.6-9.83L0 1.15h7.6l5.24 6.93zm-1.29 19.5h2.04L6.49 3.24H4.3z" />
  </svg>
);
const In = () => (
  <svg viewBox="0 0 24 24">
    <path fill="currentColor" d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56z" />
  </svg>
);
const Acts = () => (
  <span className="smf-ic">
    <svg viewBox="0 0 24 24">
      <path fill="currentColor" d="M12 21s-8-5.2-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.8-8 11-8 11z" />
    </svg>
    <svg viewBox="0 0 24 24">
      <path fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
    </svg>
    <svg viewBox="0 0 24 24">
      <path fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" d="M22 3 11 13M22 3l-7 19-4-9-9-4z" />
    </svg>
  </span>
);

function Post({ p, copy, names }) {
  if (p.kind === "x" || p.kind === "in")
    return (
      <figure className={`smf-post smf-post--${p.kind}`} aria-hidden="true">
        <span className="smf-pf">
          {p.kind === "x" ? <X /> : <In />}
          {p.kind === "x" ? names.x : names.in}
        </span>
        <span className="smf-tx">
          <span className="smf-txH">
            <i />
            <i />
          </span>
          <i />
          <i />
          {p.kind === "x" ? (
            <>
              <i style={{ "--w": "58%" }} />
              <span className="smf-txH smf-txH--r">
                <i />
                <i />
              </span>
              <i />
              <i style={{ "--w": "72%" }} />
            </>
          ) : (
            <>
              <i />
              <i style={{ "--w": "64%" }} />
              <span className="smf-txImg" />
            </>
          )}
        </span>
        <b className="smf-l">{p.label}</b>
      </figure>
    );
  return (
    <figure className="smf-post" aria-hidden={copy || undefined}>
      <img src={p.src || `${I}${p.img}.webp`} alt={copy ? "" : p.alt} style={p.pos ? { objectPosition: p.pos } : undefined} />
      <span className="smf-pf">
        <Ig />
        {names.ig}
      </span>
      {p.car ? (
        <span className="smf-car">
          <svg viewBox="0 0 24 24">
            <path fill="none" stroke="currentColor" strokeWidth="2.2" d="M7 7V3h14v14h-4M3 7h14v14H3z" />
          </svg>
        </span>
      ) : (
        <Acts />
      )}
      <b className="smf-l">{p.label}</b>
    </figure>
  );
}

export default function SmFeed({ d = {} }) {
  const cols = colsFrom(d.feed);
  const nm = (v, f) => (typeof v === "string" && v.trim() ? v : f);
  const names = { ig: nm(d.feedIg, "Instagram"), x: nm(d.feedX, "X"), in: nm(d.feedIn, "LinkedIn") };
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("is-off", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="smf" ref={root} aria-label="Recent posts">
      {cols.map((col, c) => (
        <div className={`smf-col${col.rev ? " smf-col--rev" : ""}`} key={c} style={{ "--dur": `${col.dur}s` }}>
          <div className="smf-track">
            {[0, 1].map((copy) =>
              col.posts.map((p, k) => <Post key={`${copy}-${k}`} p={p} copy={copy === 1} names={names} />)
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
