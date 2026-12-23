"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PlayFilm } from "./FilmLightbox";
import TagMark from "./TagMark";
import { w } from "./copy.js";
import { lines } from "../designs/kit.jsx";
import { parseVideoLink } from "../../../cms/videoLink.js";

const STREAM = "https://customer-np97ccync4jeshuk.cloudflarestream.com";
// a Cloudflare film: its still at `t` seconds, and the film itself
const cf = (video, t) => ({ video, img: `${STREAM}/${video}/thumbnails/thumbnail.jpg?time=${t}s&height=720` });

// `video` is a Cloudflare film, `yt` a YouTube one; "View work" opens the
// brand's campaign page. The AI and celebrity lines are drafts to confirm
const TABS = [
  {
    key: "ugc",
    label: "UGC Ads",
    tag: "UGC",
    line: "Real people, real places, real problems. Creator-style ads that reach beyond any one follower base.",
    ads: [
      { title: "Direct to camera", brand: "Story TV", href: "/campaign/kuku-short-video-performance", ...cf("5a93b0f0b2fc1393efc7e95136122dee", 2), img: "/services/performance-creatives/style-direct.webp" },
      { title: "Street interview", brand: "PW CuriousJr", href: "/campaign/curiousjr-concept-led-learning", yt: "yexrdea6SOs", img: "/services/performance-creatives/style-street.webp?v=2" },
      { title: "Skit", brand: "PagarBook", href: "/campaign/pagarbook-performance", yt: "C3s2-EIQhx8", img: "/services/pfc-skit.webp?v=2" },
      { title: "Podcast", brand: "Jar", href: "/campaign/jar-performance", yt: "6KS--_hASUQ", img: "/services/performance-creatives/style-expert.webp" },
      { title: "Notebook explainer", brand: "GoodScore", href: "/campaign/goodscore-performance", yt: "cyA3ozBziAg", img: "/services/pfc-notebook.webp" },
    ],
  },
  {
    key: "ai",
    label: "AI Ads",
    tag: "AI",
    line: "Scenes a shoot can\u2019t give you. AI-native ads that test hooks and USPs before a camera comes out.",
    ads: [
      { title: "AI character", brand: "Oolka", href: "/campaign/oolka-ai-credit-expert", ...cf("662a87e28fcfc08a231b2fe3fe0e363c", 2) },
      { title: "AI story", brand: "Away", href: "/campaign/away-ai-performance", ...cf("f5f22ac68fa8d4cd7b7c4b4007a358ea", 2) },
      { title: "AI music video", brand: "Oolka", href: "/campaign/oolka-ai-credit-expert", ...cf("6d66f5e2927685f01a1c1417e7d9f86f", 6) },
      { title: "AI skit", brand: "Away", href: "/campaign/away-ai-performance", ...cf("554f0c2522edf920dfc3e4b8c840c8a3", 4) },
      { title: "AI mascot", brand: "Oolka", href: "/campaign/oolka-ai-credit-expert", yt: "thbqB9zkxPE", img: "/services/pfc-mascot.webp" },
    ],
  },
  {
    key: "celebrity",
    label: "Celebrity Performance Ads",
    tag: "Celeb",
    line: "A face your audience already trusts, in ads built to convert.",
    ads: [
      { title: "Anupam Kher", brand: "PlatinumRx", href: "/campaign/platinumrx-anupam-kher-new", ...cf("876b666b84a9b82d55a0a85015cb7e08", 5) },
      { title: "Shailesh Lodha", brand: "PW CuriousJr", href: "/campaign/curiousjr-shailesh-mridul", ...cf("90aafbd2bfb547138ff0687932396ef9", 5) },
      { title: "Mandar Chandwadkar", brand: "Jar", href: "/campaign/jar-mandar-chandwadkar", ...cf("5ffbfb8594c8930dcf35abc765432e86", 5) },
      { title: "Anup Soni", brand: "Seekho", href: "/campaign/seekho-anup-soni-new", ...cf("772013a103f2cf95de581de297dea514", 5) },
      { title: "Mandar Chandwadkar", brand: "Seekho", href: "/campaign/seekho-mandar-3", ...cf("5401315db5b4d29dc403c6676d0fbab4", 1) },
    ],
  },
];

// the tabs as edited in the CMS: each ad's film is a pasted link
function tabsFrom(list) {
  if (!Array.isArray(list) || !list.length) return TABS;
  return list.map((tb, i) => ({
    key: `t${i}`,
    label: tb?.label || "",
    tag: tb?.tag || "",
    line: tb?.line || "",
    ads: (Array.isArray(tb?.ads) ? tb.ads : []).map((ad) => {
      const f = parseVideoLink(ad?.film);
      const film = f?.source === "stream" ? cf(f.videoId, 2) : f?.source === "youtube" ? { yt: f.videoId } : {};
      return { title: ad?.title || "", brand: ad?.brand || "", href: ad?.href || "", ...film, ...(ad?.image ? { img: ad.image } : {}) };
    }),
  }));
}

function Step() {
  return (
    <svg viewBox="10 10 20 20" aria-hidden="true">
      <path d="M10 10 H30 V30 H23.333 V23.333 H16.667 V16.667 H10 Z" />
    </svg>
  );
}

export default function PfcFormats({ d = {} }) {
  const TABS_ = tabsFrom(d.tabs);
  const [tab, setTab] = useState(0);
  const [ends, setEnds] = useState([true, false]); // at the start, at the end
  const row = useRef(null);
  const tabs = useRef([]);
  const t = TABS_[tab] || TABS_[0];

  const measure = useCallback(() => {
    const el = row.current;
    if (el) setEnds([el.scrollLeft < 4, el.scrollLeft + el.clientWidth > el.scrollWidth - 4]);
  }, []);

  useEffect(() => {
    if (row.current) row.current.scrollLeft = 0;
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [tab, measure]);

  const move = (dir) => {
    const el = row.current;
    const card = el.firstElementChild;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (card.offsetWidth + gap), behavior: smooth ? "smooth" : "auto" });
  };

  const onKey = (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!d) return;
    const n = (tab + d + TABS_.length) % TABS_.length;
    setTab(n);
    tabs.current[n]?.focus();
  };

  return (
    <section className="pfc-formats" id="examples">
      <div className="pfc-in">
        <div className="mb-chHead pff-headRow">
          <div>
            <div className="ab-tagwrap" data-rv="">
              <span className="ab-tag">{w(d.label, "Formats")}</span>
              <TagMark />
            </div>
            <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
              {lines(w(d.heading, "UGC Ads, AI Ads and\nCelebrity Performance Ads."), "bc-br")}
            </h2>
          </div>
          <p className="mb-chSub pff-sub" data-rv="" style={{ "--d": 160 }}>
            {w(d.text, "In performance, relatable beats aspirational. We pick the cast, location and script for each audience, in the format that audience stops for.")}
          </p>
        </div>

        <div className="pff-tabs" role="tablist" aria-label="Ad formats" onKeyDown={onKey} data-rv="">
          {TABS_.map((x, i) => (
            <button
              key={x.key}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`pff-tab-${x.key}`}
              aria-selected={i === tab}
              aria-controls="pff-panel"
              tabIndex={i === tab ? 0 : -1}
              onClick={() => setTab(i)}
            >
              {x.label}
            </button>
          ))}
        </div>

        <div id="pff-panel" role="tabpanel" aria-labelledby={`pff-tab-${t.key}`} data-rv="" style={{ "--d": 120 }}>
          <p className="pff-line">{t.line}</p>
          <ul className="pff-row" ref={row} onScroll={measure} key={t.key}>
            {t.ads.map((ad, i) => (
              <li key={i} style={{ "--k": i }}>
                <PlayFilm video={ad.video} yt={ad.yt} label={`${ad.title}, ${ad.brand}`} tall className="pff-shot">
                  <img src={ad.img} alt="" loading="lazy" />
                  <span className="pfc-tag">{t.tag}</span>
                  <span className="pff-play">
                    <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z" /></svg>
                  </span>
                </PlayFilm>
                <div className="pff-text">
                  <h3>{ad.title}</h3>
                  <p>{ad.brand}</p>
                  <a className="mb-resLink" href={ad.href} aria-label={`View work: ${ad.title}, ${ad.brand}`}>
                    {w(d.viewWork, "View work")} <Step />
                  </a>
                </div>
              </li>
            ))}
          </ul>
          <div className="pff-nav">
            <button type="button" aria-label="Previous ads" disabled={ends[0]} onClick={() => move(-1)}><Step /></button>
            <button type="button" aria-label="Next ads" disabled={ends[1]} onClick={() => move(1)}><Step /></button>
          </div>
        </div>
      </div>
    </section>
  );
}
