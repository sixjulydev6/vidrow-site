"use client";

import { useEffect, useRef, useState } from "react";
import TagMark from "./TagMark";

const STREAM = "https://customer-np97ccync4jeshuk.cloudflarestream.com";
const still = (id, t) => `${STREAM}/${id}/thumbnails/thumbnail.jpg?time=${t}s&height=480`;

const ADS = {
  street: "/services/pc-live.webp",
  away: "/selected/away.webp",
  shop: still("eee4958ae733d09721531e8d5884f5ef", 2),
  explainer: "/services/pc-ugc.webp",
  invest: still("f3e6e8c48d59541d586c9e99eecd047d", 6),
  course: still("d511b23b5036e711f169b555a2943b8d", 12),
  grocery: still("943da20a1cc5d509e8fb03d0a3952a12", 12),
  concert: still("6d66f5e2927685f01a1c1417e7d9f86f", 6),
  clock: still("662a87e28fcfc08a231b2fe3fe0e363c", 2),
  creator: still("dc3992d364642b29328432e4fc8d6e86", 2),
  flight: still("f5f22ac68fa8d4cd7b7c4b4007a358ea", 2),
  celeb: "/selected/celeb-platinumrx-anupam-kher-new.webp",
};

// "Our Approach": the five feeds. `ads` fill the wall, `wins` are the ones
// marked as winning. Only feed 01's copy is from the design: the body and
// `adds` line of 02 to 05 are drafts to confirm
const FEEDS = [
  {
    kicker: "Your category",
    title: "Competitor Agent",
    body: "Tracks every winning ad in your category and from your competitors, so we know what your audience already responds to.",
    adds: "Angles your competitors are already winning with.",
    ads: ["street", "away", "shop", "explainer", "course", "invest"],
    wins: [1, 5],
  },
  {
    kicker: "The top advertisers",
    title: "Unicorn Hunter",
    body: "Follows the ads India\u2019s biggest startups keep running, so we can see which ideas hold up as spend grows.",
    adds: "Ideas that hold up at scale.",
    ads: ["invest", "concert", "flight", "grocery", "shop", "clock"],
    wins: [0, 4],
  },
  {
    kicker: "What people watch",
    title: "Content Crawler",
    body: "Watches the reels, formats and trends people are stopping for right now, before they turn into ads.",
    adds: "Formats your audience already stops for.",
    ads: ["creator", "street", "concert", "course", "away", "explainer"],
    wins: [2, 3],
  },
  {
    kicker: "What we have learnt",
    title: "Cross-Industry Tracker",
    body: "Takes what has worked for our partners in one industry and finds where it could work in yours.",
    adds: "Winning ideas from outside your category.",
    ads: ["grocery", "clock", "explainer", "away", "invest", "street"],
    wins: [1, 3],
  },
  {
    kicker: "Your winners",
    title: "Double Down Intelligence",
    body: "Takes the ads already winning in your account and turns them into fresh variants, faster and at a lower cost.",
    adds: "More of what is already working for you.",
    ads: ["shop", "creator", "away", "street", "flight", "grocery"],
    wins: [0, 2, 3],
  },
];

const BATCH = [
  ["explainer", "UGC"],
  ["away", "AI"],
  ["street", "UGC"],
  ["concert", "AI"],
  ["celeb", "Celeb"],
];

const ADVANCE_MS = 5000;

function Person() {
  return (
    <svg viewBox="0 0 24 28" aria-hidden="true">
      <circle cx="12" cy="7" r="6" />
      <path d="M0 28c0-7 5-12 12-12s12 5 12 12z" />
    </svg>
  );
}

export default function PfcApproach() {
  const [open, setOpen] = useState(0);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const root = useRef(null);
  const feed = FEEDS[open];

  // step through the feeds only while the section is on screen
  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // until someone picks one. Not on stacked layouts, where a feed opening on
  // its own would push the page around under the reader
  useEffect(() => {
    if (!auto || !seen) return;
    if (!matchMedia("(min-width:1241px) and (prefers-reduced-motion: no-preference)").matches) return;
    const t = setTimeout(() => setOpen((open + 1) % FEEDS.length), ADVANCE_MS);
    return () => clearTimeout(t);
  }, [auto, seen, open]);

  const pick = (i) => {
    setAuto(false);
    setOpen(i);
  };

  return (
    <section className="pfc-approach" id="approach">
      <div className="pfc-in">
        <div className="mb-chHead">
          <div>
            <div className="ab-tagwrap" data-rv="">
              <span className="ab-tag">Our Approach</span>
              <TagMark />
            </div>
            <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
              Every Ad Is a Hypothesis. <br className="bc-br" />
              Every Winning Ad Is a Proof of Concept.
            </h2>
          </div>
          <p className="mb-chSub pfc-apSub" data-rv="" style={{ "--d": 160 }}>
            Five feeds tell our team which hypotheses are worth making, and which winners to make more of.
          </p>
        </div>

        <div className="pfc-ap" ref={root}>
          <ol className="pfc-feeds" data-rv="">
            {FEEDS.map((f, i) => (
              <li key={f.title} className={i === open ? "is-on" : undefined}>
                <button type="button" aria-expanded={i === open} aria-controls={`pfc-feed-${i}`} onClick={() => pick(i)}>
                  <span className="pfc-feedNum">{`0${i + 1}`}</span>
                  <span>
                    <small>{f.kicker}</small>
                    <b>{f.title}</b>
                  </span>
                </button>
                <div className="pfc-feedBody" id={`pfc-feed-${i}`} aria-hidden={i !== open}>
                  <div>
                    <p>{f.body}</p>
                    {/* phones: the line under the panel is off screen while
                        someone is choosing a feed, so it shows here instead */}
                    <p className="pfc-feedAdds">
                      <small>What it adds to the batch</small> {f.adds}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="pfc-screen" data-rv="" style={{ "--d": 120 }}>
            <div className="pfc-bar" aria-hidden="true">
              <i /><i /><i />
              <b>Vidrow creative engine</b>
              <span>Next batch &middot; building</span>
            </div>

            <div className="pfc-stage" aria-hidden="true">
              <div className="pfc-src">
                <span className="pfc-label">{feed.kicker}</span>
                <div className="pfc-ads" key={open}>
                  {feed.ads.map((ad, i) => (
                    <span key={ad} className={feed.wins.includes(i) ? "is-win" : undefined} style={{ "--k": i }}>
                      <img src={ADS[ad]} alt="" loading="lazy" />
                      {feed.wins.includes(i) && <em>Winning</em>}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pfc-core">
                <div>
                  <h3>The Vidrow Creative Engine</h3>
                  <p>Strategists, writers and editors decide what gets made.</p>
                  <span className="pfc-people">
                    <Person /><Person /><Person />
                  </span>
                </div>
              </div>

              <div className="pfc-out">
                <span className="pfc-label">Your next batch</span>
                <ul>
                  {BATCH.map(([ad, kind]) => (
                    <li key={ad}>
                      <img src={ADS[ad]} alt="" loading="lazy" />
                      <em className={`is-${kind.toLowerCase()}`}>{kind}</em>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="pfc-adds" aria-live={auto ? "off" : "polite"}>
              <small>What it adds to the batch</small>
              <strong key={open}>{feed.adds}</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
