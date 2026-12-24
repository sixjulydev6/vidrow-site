"use client";

import { useEffect, useRef } from "react";

// Social Media hero, from the mobile performance design: three columns of
// photos scroll slowly (the middle one the other way). Each list is drawn
// twice for a seamless loop; the copy is hidden from screen readers. The
// columns only run while the feed is on screen.
const H = "/services/social-media/hero/";
const COLS = [
  {
    dur: 46,
    posts: [
      ["groww", "A creator video for Groww"],
      ["curiousjr", "A creator video for CuriousJr"],
      ["app", "A creator video for a payments app"],
      ["bachatt", "A creator video for Bachatt"],
    ],
  },
  {
    dur: 52,
    rev: true,
    posts: [
      ["seekho", "A launch film for Seekho"],
      ["pice", "A creator video for Pice"],
      ["street", "A street interview video"],
      ["masai", "A creator video for Masai"],
    ],
  },
  {
    dur: 42,
    posts: [
      ["helium", "A founder reel for Helium"],
      ["away", "A creator collab for Away"],
      ["jar", "A creator video for Jar"],
      ["platinumrx", "A launch film for PlatinumRx"],
    ],
  },
].map((c) => ({ ...c, posts: c.posts.map(([f, alt]) => ({ src: `${H}${f}.webp`, alt })) }));

// the photos as edited in the CMS (column, picture, description), sorted into
// the three columns; speed and direction stay the design's. Rows without a
// picture are left out.
function colsFrom(feed) {
  if (!Array.isArray(feed) || !feed.some((r) => r?.image)) return COLS;
  return COLS.map((c, i) => ({
    ...c,
    posts: feed
      .filter((r) => r?.image && String(r.col || "1") === String(i + 1))
      .map((r) => ({ src: r.image, alt: r.alt || "" })),
  }));
}

function Post({ p, copy }) {
  return (
    <figure className="smf-post" aria-hidden={copy || undefined}>
      <img src={p.src} alt={copy ? "" : p.alt} />
    </figure>
  );
}

export default function SmFeed({ d = {} }) {
  const root = useRef(null);
  const cols = colsFrom(d.feed);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("is-off", !e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div className="smf" ref={root} aria-label="Recent posts">
      {cols.map((c, i) => (
        <div key={i} className={`smf-col${c.rev ? " smf-col--rev" : ""}`} style={{ "--dur": `${c.dur}s` }}>
          <div className="smf-track">
            {[0, 1].map((copy) => c.posts.map((p, k) => <Post key={`${copy}-${k}`} p={p} copy={copy === 1} />))}
          </div>
        </div>
      ))}
    </div>
  );
}
