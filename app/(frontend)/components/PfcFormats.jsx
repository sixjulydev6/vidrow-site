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
// brand's campaign page. The row shows the three formats mixed: the first ad
// of each, then the second of each, and so on
const TABS = [
  {
    key: "ugc",
    label: "UGC Ads",
    tag: "UGC",
    line: "Real people, real places, real problems. Creator-style ads that reach beyond any one follower base.",
    ads: [
      { title: "Direct to camera", brand: "Story TV", href: "/campaign/kuku-short-video-performance", ...cf("5a93b0f0b2fc1393efc7e95136122dee", 2) },
      { title: "Street interview", brand: "PW CuriousJr", href: "/campaign/curiousjr-concept-led-learning", yt: "yexrdea6SOs", img: "/services/pc-live.webp" },
      { title: "Skit", brand: "PagarBook", href: "/campaign/pagarbook-performance", yt: "C3s2-EIQhx8", img: "/services/pfc-skit.webp?v=2" },
      { title: "Podcast", brand: "Jar", href: "/campaign/jar-performance", yt: "6KS--_hASUQ", img: "/services/pfc-podcast.webp" },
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
      // a film from the list above keeps its chosen still
      const known = f?.source === "stream" && TABS.flatMap((t) => t.ads).find((x) => x.video === f.videoId);
      const film = known ? { video: known.video, img: known.img } : f?.source === "stream" ? cf(f.videoId, 2) : f?.source === "youtube" ? { yt: f.videoId } : {};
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
  const tabs = tabsFrom(d.tabs);
  // UGC, AI, celebrity, UGC, AI, celebrity...
  const most = Math.max(0, ...tabs.map((t) => t.ads.length));
  const ads = Array.from({ length: most }, (_, i) => tabs.map((t) => t.ads[i]).filter(Boolean)).flat();
  const [ends, setEnds] = useState([true, false]); // at the start, at the end
  const row = useRef(null);

  const measure = useCallback(() => {
    const el = row.current;
    if (!el) return;
    setEnds([el.scrollLeft < 4, el.scrollLeft + el.clientWidth > el.scrollWidth - 4]);
  }, []);

  useEffect(() => {
    if (row.current) row.current.scrollLeft = 0;
    measure();
    addEventListener("resize", measure);
    return () => removeEventListener("resize", measure);
  }, [measure]);

  // one card at a time, the arrows' way
  const go = (dir) => {
    const el = row.current;
    const first = el.firstElementChild;
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
    const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * (first.offsetWidth + gap), behavior: smooth ? "smooth" : "auto" });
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
              {lines(w(d.heading, "See Some of the Winning\nFormats of Last Quarter."), "bc-br")}
            </h2>
          </div>
        </div>

        <div id="pff-panel" data-rv="" style={{ "--d": 120 }}>
          <ul className="pff-row" ref={row} onScroll={measure}>
            {ads.map((ad, i) => (
              <li key={`${ad.video || ad.yt || ""}-${i}`} style={{ "--k": i }}>
                <PlayFilm video={ad.video} yt={ad.yt} label={`${ad.title}, ${ad.brand}`} tall className="pff-shot">
                  <img src={ad.img} alt="" loading="lazy" />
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
            <button type="button" aria-label="Previous ads" disabled={ends[0]} onClick={() => go(-1)}>
              <Step />
            </button>
            <button type="button" aria-label="Next ads" disabled={ends[1]} onClick={() => go(1)}>
              <Step />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
