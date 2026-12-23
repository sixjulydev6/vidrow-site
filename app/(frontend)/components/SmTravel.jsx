"use client";

import { useEffect, useRef, useState } from "react";
import TagMark from "./TagMark";
import { travelWords } from "./smTravelWords.js";
import { lines } from "../designs/kit.jsx";

/*
 * "How a Launch Travels": the Social Media page's take on the process film.
 * Four waves on a loop (Tease, Drop, Spread, Talk). The caption on the left
 * slides like the Brand Campaigns film; on the right the launch film sits in
 * the middle and the posts around it change with each wave, while the reach
 * bar underneath grows. It only plays while it is on screen.
 */

const STREAM = "https://customer-np97ccync4jeshuk.cloudflarestream.com";
const tallStill = (id, time) => `${STREAM}/${id}/thumbnails/thumbnail.jpg?time=${time}s&height=600`;

const FILM = tallStill("770d9353aef765fb940c94210897fdf8", 12);

// the four places a post can sit around the film: Reacts (top left),
// Remix (low left), Duet (low right), Debate (top right)
const STAGES = [
  {
    title: "Tease",
    kicker: "Before the drop",
    body: "Teasers and behind the scenes go out first, so people are waiting for the launch.",
    teaser: true,
    reach: 22,
    posts: [
      { slot: 0, label: "BTS", src: "/selected/soc-helium-social.webp" },
      { slot: 3, label: "Teaser", src: "/selected/soc-visualdub-social.webp" },
    ],
  },
  {
    title: "Drop",
    kicker: "The hero film",
    body: "The launch film goes live as a collab, on the brand's page and the star's page at once.",
    reach: 45,
    posts: [],
  },
  {
    title: "Spread",
    kicker: "Pages carry it",
    body: "Meme pages, infotainment pages and city pages post it to their own audiences within hours.",
    reach: 72,
    posts: [
      { slot: 0, label: "Meme page", src: "/selected/soc-vyapar-social.webp" },
      { slot: 1, label: "Infotainment", src: "/selected/soc-sharechat-hpf-live-clean.webp" },
      { slot: 2, label: "City page", src: "/selected/soc-fashion-factory-cgi.webp" },
      { slot: 3, label: "Meme page", src: "/selected/soc-away-partnership-videos.webp" },
    ],
  },
  {
    title: "Talk",
    kicker: "Creators react",
    body: "Creators react, remix and argue about it. Paid boosts go behind the posts that are already travelling.",
    reach: 100,
    posts: [
      { slot: 0, label: "Reacts", src: "/selected/soc-little-farm-creator-films.webp" },
      { slot: 1, label: "Remix", src: "/selected/soc-apnamart-social.webp" },
      { slot: 2, label: "Duet", src: tallStill("d4447351c3ae60b101dfb1bdbeb8420a", 3) },
      { slot: 3, label: "Debate", src: "/selected/soc-helium-social.webp", boost: true },
    ],
  },
];

const STEP_MS = 4600;

function Phone({ className = "", label, src, style, children }) {
  return (
    <div className={`smt-phone ${className}`} style={style}>
      {label && <span className="smt-tag">{label}</span>}
      <span className="smt-screen">
        <img src={src} alt="" loading="lazy" />
      </span>
      {children}
    </div>
  );
}

export default function SmTravel({ d = {} }) {
  const W = travelWords(d);
  const pick = (v, f) => (typeof v === "string" && v.trim() ? v : f);
  // each wave's words over the design's; the posts' tags from the shared lists
  const stages = STAGES.map((st, i) => {
    const r = Array.isArray(d.stages) ? d.stages[i] : null;
    const tag = (p) =>
      i === 0 ? W.teaseTags[p.slot ? 1 : 0] : i === 2 ? W.pageTags[p.slot] : i === 3 ? W.creatorTags[p.slot] : p.label;
    return {
      ...st,
      title: pick(r?.title, st.title),
      kicker: pick(r?.kicker, st.kicker),
      body: pick(r?.body, st.body),
      posts: st.posts.map((p) => ({ ...p, label: tag(p) })),
    };
  });
  const filmRef = useRef(null);
  const [stage, setStage] = useState(3);
  const [leaving, setLeaving] = useState(false);
  const [capCls, setCapCls] = useState("");

  useEffect(() => {
    const film = filmRef.current;
    if (!film) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let cur = 3, visible = false, tick = 0;
    const timers = [];
    const next = () => {
      // caption and posts leave together, then the next wave comes in
      setLeaving(true);
      setCapCls("out");
      timers.push(setTimeout(() => {
        cur = (cur + 1) % STAGES.length;
        setStage(cur);
        setLeaving(false);
        setCapCls("inn");
      }, 340));
    };
    const start = () => {
      if (tick) return;
      // the first time it comes into view, start from the first wave
      if (cur === 3 && !film.dataset.started) {
        film.dataset.started = "1";
        cur = 0;
        setStage(0);
        setCapCls("inn");
      }
      tick = setInterval(next, STEP_MS);
    };
    const stop = () => {
      clearInterval(tick);
      tick = 0;
    };
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.35 }
    );
    io.observe(film);
    return () => {
      io.disconnect();
      stop();
      timers.forEach(clearTimeout);
    };
  }, []);

  const s = stages[stage];

  return (
    <div className="bc-proc smt">
      <div className="bc-procHead">
        <div>
          <div className="ab-tagwrap" data-rv="">
            <span className="ab-tag">{pick(d.label, "How a Launch Travels")}</span>
            <TagMark />
          </div>
          <h2 className="bc-h2 bc-procH" data-rv="" style={{ "--d": 80 }}>
            {lines(pick(d.heading, "We Create Brand Campaigns,\nThen Make Them Travel."), "bc-br")}
          </h2>
        </div>
        <p className="bc-procNote" data-rv="" style={{ "--d": 160 }}>
          {lines(pick(d.note, "Every launch we amplify moves in four waves,\nso people see it again and again in the same week."), "bc-br")}
        </p>
      </div>

      <div className="bc-film2 smt-film" ref={filmRef} data-words={JSON.stringify(W)} data-rv="" style={{ "--d": 240 }}>
        <div className="bc-filmCap">
          <div className={`bc-capIn ${capCls}`} key={`${stage}-${capCls}`}>
            <span className={`bc-capN${stage === 3 ? " is-end" : ""}`}>0{stage + 1}</span>
            <h3>{s.title}</h3>
            <p className="bc-capK">{s.kicker}</p>
            <p>{s.body}</p>
          </div>
        </div>

        <div className={`smt-scene smt-scene--${stage}${leaving ? " is-leaving" : ""}`} aria-hidden="true">
          <Phone className={`smt-film1${s.teaser ? " is-teaser" : ""}`} src={FILM}>
            <span className="smt-collab">
              <i />
              {s.teaser ? W.comingSoon : W.collab}
            </span>
            {stage === 1 && <span className="smt-ping" key="ping" />}
          </Phone>

          {s.posts.map((p, k) => (
            <Phone
              key={`${stage}-${p.slot}`}
              className={`smt-post smt-slot${p.slot}${p.boost ? " is-boost" : ""}`}
              label={p.label}
              src={p.src}
              style={{ "--k": k }}
            >
              {p.boost && <span className="smt-boost">{W.boost}</span>}
            </Phone>
          ))}

          <div className="smt-reach">
            <span>{W.reach}</span>
            <span className="smt-reachTrack">
              <i style={{ width: `${s.reach}%` }} />
            </span>
          </div>
        </div>
      </div>

      <ol className="bc-sr" aria-label="How a launch travels">
        {stages.map((st, i) => (
          <li key={i}>{`${st.title}. ${st.kicker}. ${st.body}`}</li>
        ))}
      </ol>
    </div>
  );
}
