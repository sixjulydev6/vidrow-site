"use client";

import { useEffect, useRef, useState } from "react";
import TagMark from "./TagMark";
import { w, list, row } from "./copy.js";
import { lines } from "../designs/kit.jsx";

/*
 * "Always-On Pages": the six kinds of post we run a page with, beside a
 * month of a brand's Instagram page. The open kind lights up its posts in
 * the grid (stories light up the highlights). It steps through the kinds on
 * its own while on screen; picking one stops that.
 */

const F = "/services/social-media/formats/";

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
// the profile grid, as in the Social Media design: every post is a grey
// placeholder of its kind until that kind is picked, then its photo shows
// on a yellow frame with the kind's mark in the corner
const GRID = [
  { kind: "collab", n: 1 },
  { kind: "founder", n: 1 },
  { kind: "carousel", n: 1 },
  { kind: "moment", n: 1 },
  { kind: "ugc", n: 1 },
  { kind: "founder", n: 2 },
  { kind: "carousel", n: 2 },
  { kind: "collab", n: 2 },
  { kind: "ugc", n: 2 },
];

const PLAY = <path d="M8 6.4L16 11L8 15.6Z" fill="#121212" />;
const MARK = {
  collab: (
    <>
      <circle cx="8.6" cy="11" r="4.1" fill="#121212" />
      <circle cx="13.6" cy="11" r="4.1" fill="#715be4" />
    </>
  ),
  founder: PLAY,
  ugc: PLAY,
  carousel: (
    <>
      <path d="M8.5 5H17V13.5H8.5Z" fill="#715be4" />
      <path d="M5 8.5H13.5V17H5Z" fill="#121212" />
    </>
  ),
  moment: <path d="M11 4Q12.3 9.7 18 11Q12.3 12.3 11 18Q9.7 12.3 4 11Q9.7 9.7 11 4Z" fill="#121212" />,
};

const HIGHLIGHTS = [
  { label: "Launch", src: `${F}hl-launch.svg` },
  { label: "BTS", src: `${F}hl-bts.svg` },
  { label: "Reviews", src: `${F}hl-reviews.svg` },
  { label: "Offers", acid: true },
  { label: "Team", src: `${F}hl-team.svg` },
];

const STEP_MS = 3800;

function Step() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path d="M0 0 H40 V40 H26.667 V26.667 H13.333 V13.333 H0 Z" />
    </svg>
  );
}

export default function SmPages({ d = {} }) {
  // the words, from the CMS where given (six kinds, each lighting its posts)
  const kinds = KINDS.map((k, i) => ({ ...row(d.kinds, i, k), key: k.key }));
  const tag = { ...LABEL, ...Object.fromEntries(kinds.map((k, i) => [k.key, w(d.kinds?.[i]?.tag, LABEL[k.key])])) };
  const hls = list(d.highlights, HIGHLIGHTS.map((h) => h.label));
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

  const active = kinds[open].key;

  return (
    <div className="smp-in" ref={ref}>
      <div className="smp-copy">
        <div className="ab-tagwrap" data-rv="">
          <span className="ab-tag">{w(d.label, "Always-On Pages")}</span>
          <TagMark />
        </div>
        <h2 className="smp-h" data-rv="" style={{ "--d": 80 }}>
          {lines(w(d.heading, "Vidrow Run Pages Grow 3X\nFaster Than Average."), "bc-br")}
        </h2>
        <p className="smp-sub" data-rv="" style={{ "--d": 160 }}>
          {w(d.text, "Every month mixes founder, creator and brand content, so your page never feels like an ad account.")}
        </p>

        <ol className="smp-list" data-rv="" style={{ "--d": 240 }}>
          {kinds.map((k, i) => (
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
            <span>{w(d.barTitle, "@yourbrand · this month")}</span>
          </div>
          <div className="smp-profile">
            <span className="smp-avatar" aria-hidden="true">
              <Step />
            </span>
            <b>{w(d.handle, "@yourbrand")}</b>
          </div>
          <ul className={`smp-hl${active === "story" ? " is-lit" : ""}`} aria-hidden="true">
            {HIGHLIGHTS.map((h, i) => (
              <li key={i}>
                <span className={h.acid ? "is-acid" : undefined}>{h.src ? <img src={h.src} alt="" loading="lazy" /> : <Step />}</span>
                {hls[i] || h.label}
              </li>
            ))}
          </ul>
          <div className="smp-grid">
            {GRID.map((g, i) => (
              <span key={i} className={`smp-tile${g.kind === active ? " is-lit" : ""}`}>
                <img src={`${F}${g.kind}-off.svg`} alt="" />
                <span className="smp-on">
                  <img src={`${F}${g.kind}-${g.n}.webp`} alt="" loading="lazy" />
                  <svg viewBox="0 0 22 22" aria-hidden="true">
                    {MARK[g.kind]}
                  </svg>
                </span>
                <em>{tag[g.kind]}</em>
              </span>
            ))}
          </div>
        </div>
        <figcaption>
          {w(d.caption, "A typical month: 4 founder reels · 4–6 creator collabs · 4 carousels · stories on alternate days")}
        </figcaption>
      </figure>
    </div>
  );
}
