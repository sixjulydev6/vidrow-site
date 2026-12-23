"use client";

import { useEffect, useRef, useState } from "react";
import TagMark from "./TagMark";
import { w as cw, list, row } from "./copy.js";
import { lines } from "../designs/kit.jsx";

const A = "/services/performance-creatives/ads/";
const CELEB = "/services/performance-creatives/ph-celeb-s.webp";

// "Our Approach": the five feeds, copy from the Performance Creatives design.
// Each feed plays its own scene in the engine window, sends a hypothesis down
// the pipes and fills one slot of "Your next batch"
const FEEDS = [
  {
    kicker: "Your category",
    title: "Competitor Agent",
    body: "Tracks every winning ad in your category and from your competitors, so we know what your audience already responds to.",
    adds: "Angles your competitors are already winning with.",
  },
  {
    kicker: "The top advertisers",
    title: "Unicorn Hunter",
    body: "Follows the top advertisers and works out which of their ads are winning, and why.",
    adds: "Formats and hooks proven by the best advertisers.",
  },
  {
    kicker: "What people watch",
    title: "Content Crawler",
    body: "Tracks the top content pages in your category and picks the posts worth turning into ads.",
    adds: "Stories people already stop scrolling for.",
  },
  {
    kicker: "What we have learnt",
    title: "Cross-Industry Tracker",
    body: "Winning ads from every industry, paired with real performance data from the ads Vidrow has run.",
    adds: "Patterns backed by our own performance data.",
  },
  {
    kicker: "Your winners",
    title: "Double Down Intelligence",
    body: "Picks the ads worth doubling down on, and launches variations with a new actor, format or language.",
    adds: "More of what is working: new actor, format or language.",
  },
];

// your next batch: one slot per feed
const SLOTS = [
  { img: `${A}b-ugc.svg`, kind: "UGC", c: "u" },
  { img: `${A}b-ai.svg`, kind: "AI", c: "a" },
  { img: `${A}b-ugc.svg`, kind: "UGC", c: "u" },
  { img: `${A}b-ai.svg`, kind: "AI", c: "a" },
  { img: CELEB, kind: "Celeb", c: "c", ph: true },
];

// 01: competitor ads, two flagged as winning
const WALL = [
  { off: "a-talk-off" },
  { off: "a-ai-off", on: "ph-winning-ai" },
  { off: "a-text-off" },
  { off: "a-ugc-off" },
  { off: "a-offer-off" },
  { off: "a-product-off", on: "ph-winning-app" },
];
// 03: the feed that scrolls; one post is picked
const FEED = [
  "p-product-dark",
  "p-ai-dark",
  "p-offer-dark",
  "p-talk-dark",
  "p-text-dark",
  "p-ugc-dark",
  "p-product-dark",
];
const INDUSTRIES = [
  ["Fintech", "13%", "14%"],
  ["Edtech", "50%", "8%"],
  ["D2C", "87%", "14%"],
  ["Health", "13%", "86%"],
  ["Gaming", "50%", "92%"],
  ["Travel", "87%", "86%"],
];

const ADVANCE_MS = 4500;
// when each scene has made its point, in seconds: on phones the dots and the
// engine follow it (pfc-phone.css)
const READY = [1.6, 1.6, 2.4, 2.2, 1.6];

export default function PfcApproach({ d = {} }) {
  // the words, from the CMS where given (five feeds, one scene each)
  const feeds = FEEDS.map((f, i) => row(d.feeds, i, f));
  const t = (k, fallback) => cw(d[k], fallback);
  const slotKinds = list(d.slotKinds, SLOTS.map((sl) => sl.kind));
  const inds = list(d.industries, INDUSTRIES.map(([n]) => n));
  const why = list(d.whyWords, ["Hook", "Format", "Offer"]);
  const vars = list(d.variants, ["New actor", "New format", "New language"]);
  const [open, setOpen] = useState(0);
  const [auto, setAuto] = useState(true);
  const [seen, setSeen] = useState(false);
  const root = useRef(null);
  const fe = useRef(null);
  const feed = feeds[open];

  // each feed replays its scene: drop the play class, then put it back
  useEffect(() => {
    const el = fe.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.remove("is-go");
    void el.offsetWidth;
    el.classList.add("is-go");
  }, [open]);

  // step through the feeds only while the section is on screen
  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // until someone picks one. Not on stacked layouts, where a feed opening on
  // its own would push the page around under the reader
  useEffect(() => {
    if (!auto || !seen) return;
    if (
      !matchMedia(
        "(min-width:1241px) and (prefers-reduced-motion: no-preference)",
      ).matches
    )
      return;
    const t = setTimeout(() => setOpen((open + 1) % feeds.length), ADVANCE_MS);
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
              <span className="ab-tag">{t("label", "Our Approach")}</span>
              <TagMark />
            </div>
            <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
              {lines(t("heading", "Every Ad Is a Hypothesis.\nEvery Winning Ad Is a Proof of Concept."), "bc-br")}
            </h2>
          </div>
          <p className="mb-chSub pfc-apSub" data-rv="" style={{ "--d": 160 }}>
            {t("text", "Five feeds tell our team which hypotheses are worth making, and which winners to make more of.")}
          </p>
        </div>

        <div className="pfc-ap" ref={root}>
          <ol className="pfc-feeds" data-rv="">
            {feeds.map((f, i) => (
              <li key={i} className={i === open ? "is-on" : undefined}>
                <button
                  type="button"
                  aria-expanded={i === open}
                  aria-controls={`pfc-feed-${i}`}
                  onClick={() => pick(i)}
                >
                  <span className="pfc-feedNum">{(typeof f.num === "string" && f.num.trim()) || `0${i + 1}`}</span>
                  <span>
                    <small>{f.kicker}</small>
                    <b>{f.title}</b>
                  </span>
                </button>
                <div
                  className="pfc-feedBody"
                  id={`pfc-feed-${i}`}
                  aria-hidden={i !== open}
                >
                  <div>
                    <p>{f.body}</p>
                    {/* phones: the line under the panel is off screen while
                        someone is choosing a feed, so it shows here instead */}
                    <p className="pfc-feedAdds">
                      <small>{t("addsLabel", "What it adds to the batch")}</small> {f.adds}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="pfc-screen" data-rv="" style={{ "--d": 120 }}>
            <div className="pfa" ref={fe} data-s={open} style={{ "--t": READY[open] }} aria-hidden="true">
              <div className="pfa-win">
                <div className="pfa-bar">
                  <i />
                  <i />
                  <i />
                  <span>{t("winTitle", "Vidrow creative engine")}</span>
                  <em>{t("winStatus", "Next batch · building")}</em>
                </div>
                <div className="pfa-body">
                  <div className="pfa-feed">
                    <p className="pfa-k">
                      {feeds.map((f, k) => (
                        <span key={k}>{f.kicker}</span>
                      ))}
                    </p>
                    <div className="pfa-scene">
                      <div className="pfa-fes pfa-s0">
                        <span className="pfa-s0__g">
                          {WALL.map((w, i) => (
                            <i key={i} className={w.on ? "w" : undefined}>
                              <img src={`${A}${w.off}.svg`} alt="" />
                              {w.on && (
                                <>
                                  <img
                                    className="on ph"
                                    src={`${A}${w.on}.webp`}
                                    alt=""
                                    loading="lazy"
                                  />
                                  <b>{t("winningWord", "Winning")}</b>
                                </>
                              )}
                            </i>
                          ))}
                        </span>
                        <span className="pfa-s0__scan" />
                      </div>
                      <div className="pfa-fes pfa-s1">
                        {[94, 72, 56, 40].map((w, k) => (
                          <span
                            key={k}
                            className="pfa-s1__r"
                            style={{ "--w": `${w}%`, "--k": k }}
                          >
                            <b>{`#${k + 1}`}</b>
                            <i className="av" />
                            <i className="br" />
                          </span>
                        ))}
                        <span className="pfa-s1__why">
                          {why.map((x, k) => (
                            <em key={k}>{x}</em>
                          ))}
                        </span>
                      </div>
                      <div className="pfa-fes pfa-s2">
                        <span className="pfa-s2__ph">
                          <span className="pfa-s2__col">
                            {FEED.map((p, i) => (
                              <i key={i}>
                                <img src={`${A}${p}.svg`} alt="" />
                                {i === 3 && (
                                  <img
                                    className="on ph"
                                    src={`${A}ph-picked.webp`}
                                    alt=""
                                    loading="lazy"
                                  />
                                )}
                              </i>
                            ))}
                          </span>
                        </span>
                        <span className="pfa-s2__pick">
                          <b>{t("pickedWord", "Picked")}</b>
                        </span>
                      </div>
                      <div className="pfa-fes pfa-s3">
                        <svg
                          className="pfa-s3__ln"
                          viewBox="0 0 300 220"
                          preserveAspectRatio="none"
                        >
                          <path d="M40 30 L150 110" />
                          <path d="M150 18 L150 110" />
                          <path d="M260 30 L150 110" />
                          <path d="M40 190 L150 110" />
                          <path d="M150 202 L150 110" />
                          <path d="M260 190 L150 110" />
                        </svg>
                        <span className="pfa-s3__n">
                          {INDUSTRIES.map(([n, x, y], k) => (
                            <i key={k} style={{ "--x": x, "--y": y }}>
                              {inds[k] || n}
                            </i>
                          ))}
                        </span>
                        <span className="pfa-s3__core">
                          <b>{t("patternWord", "Pattern")}</b>
                        </span>
                      </div>
                      <div className="pfa-fes pfa-s4">
                        <span className="pfa-s4__w">
                          <img
                            className="ph"
                            src={`${A}ph-winner.webp`}
                            alt=""
                            loading="lazy"
                          />
                          <b>{t("winnerWord", "Winner")}</b>
                        </span>
                        {[
                          ["v-actor", "New actor"],
                          ["v-format", "New format", "sq"],
                          ["v-language", "New language"],
                        ].map(([img, label, sq], k) => (
                          <span
                            key={img}
                            className="pfa-s4__v"
                            style={{ "--k": k }}
                          >
                            <img src={`${A}${img}.svg`} alt="" className={sq} />
                            <em>{vars[k] || label}</em>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  <span className="pfa-pipe">
                    <i className="pfa-dot" />
                  </span>
                  <div className="pfa-eng">
                    <b>{t("engineTitle", "The Vidrow Creative Engine")}</b>
                    <p>{t("engineText", "Strategists, writers and editors decide what gets made.")}</p>
                    <span className="pfa-ppl">
                      <i />
                      <i />
                      <i />
                    </span>
                  </div>
                  <span className="pfa-pipe pfa-pipe--o">
                    <i className="pfa-dot" />
                  </span>
                  <div className="pfa-out">
                    <p className="pfa-k pfa-k--o">{t("batchLabel", "Your next batch")}</p>
                    <div className="pfa-slots">
                      {SLOTS.map((sl, i) => (
                        <span
                          key={i}
                          className={`pfa-sl${i <= open ? " is-f" : ""}${i === open ? " is-new" : ""}`}
                          style={{ "--k": i }}
                        >
                          <i>
                            <img
                              className={sl.ph ? "ph ph--s" : undefined}
                              src={sl.img}
                              alt=""
                            />
                          </i>
                          <b className={sl.c}>{slotKinds[i] || sl.kind}</b>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <p className="pfc-adds" aria-live={auto ? "off" : "polite"}>
              <small>{t("addsLabel", "What it adds to the batch")}</small>
              <strong key={open}>{feed.adds}</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
