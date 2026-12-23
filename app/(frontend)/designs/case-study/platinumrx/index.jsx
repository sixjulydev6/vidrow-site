// Case study design "platinumrx": the page's shell and its sections.
// Generated from app/(frontend)/case-study/platinumrx/page.js; every text, image,
// list and film in a section comes from the CMS (d), with today's content as
// the default (see ./content.js).
import { lines, items, films, texts } from "../../kit.jsx";
import Footer from "../../../components/Footer";
import SiteNav from "../../../components/SiteNav";
import CspHooksRow from "../../../components/CspHooksRow";
import CampaignFrame from "../../../components/CampaignFrame";
import SeekhoFilms from "../../../components/SeekhoFilms";
import { CAMPAIGNS } from "../../../data/campaigns";
import { DeepDiveCards } from "../../../components/CaseStudies";
import CspSectionNav from "../../../components/CspSectionNav";



// the side rail's sections (this page has no CAC section)
const SECTIONS = [
  { id: "csp-sec-hero", label: "Overview" },
  { id: "csp-sec-aoc", label: "The Audience" },
  { id: "csp-sec-mid", label: "Where It Landed" },
  { id: "csp-sec-how", label: "How We Did It" },
  { id: "csp-sec-hooks", label: "The Hooks" },
  { id: "csp-sec-anupam", label: "Anupam Kher's Ads" },
  { id: "csp-sec-anup", label: "Anup Soni's Ads" },
  { id: "csp-sec-mandar", label: "Mandar's Ads" },
  { id: "csp-sec-reel2", label: "Performance Ads" },
  { id: "csp-sec-more", label: "More Stories" },
];
const NO_DARK = [];

const AOC = [
  {
    n: "01",
    title: "The Audience",
    head: "The monthly refill",
    desc: "Diabetes, BP, thyroid and cardiac patients, people who buy the same medicine every month, for years.",
  },
  {
    n: "02",
    title: "The Objective",
    head: "Win them onto the app",
    desc: "Acquire that patient, move them onto the app, and become the default place they reorder.",
  },
  {
    n: "03",
    title: "The Constraint",
    head: "CAC that holds",
    desc: "All of it while the spend scaled. Volume bought by paying more per customer is a bill, not growth.",
  },
];

const HOOKS = [
  {
    n: "01",
    title: "One objection\nper ad",
    desc: "Every film answers a single reason not to switch.",
  },
  {
    n: "02",
    title: "Hinglish and\nregional",
    desc: "Written in the language the refill actually happens in.",
  },
  {
    n: "03",
    title: "Three hooks\neach",
    desc: "Every script shot three ways, batched weekly.",
  },
  {
    n: "04",
    title: "Test before\nscale",
    desc: "A hook reached the scale campaigns only after a test campaign paid for it.",
  },
];

// Mandar's celebrity performance ads, played from Cloudflare Stream
const MANDAR_ADS = [
  "cd59e82990a150751c03f6b3c983fa6a",
  "0b739df253459bf37a739f0bd4f9e479",
  "e6d8902f09d51d8b0b4f28a2bf22801b",
  "d9fa6917635347f5832caef15c378cb5",
  "2cc431f574102866499b8fad7da3953b",
  "f84f23ec86c4fd1cc43e02321d3587d1",
].map((video, i) => ({ video, alt: `PlatinumRx celebrity performance ad with Mandar, film ${i + 1}` }));

// all six films from each of the Anupam Kher and Anup Soni campaigns
const ANUPAM_ADS = CAMPAIGNS["platinumrx-anupam-kher"].frames;
const ANUP_ADS = CAMPAIGNS["platinumrx-anup-soni"].frames;

const PERF_ADS = CAMPAIGNS["platinumrx-performance-ads"].frames;

export function Shell({ children, rail }) {
  return (
    <>
    <main className="csp csp--prx">
      <header className="hx-bar hx-bar--page">
        <SiteNav logoHref="/" />
      </header>
      <div className="hx-bar-gap" aria-hidden="true" />

      <CspSectionNav sections={rail} darkSectionIds={NO_DARK} />

      {children}
    </main>
    <Footer />
    </>
  );
}

export const render = {
  "hero": (d, ctx) => (
    <div className="csp-in" id="csp-sec-hero">
        <div className="csp-head">
          <h1 className="csp-h">{lines(d.title)}</h1>
          <p className="csp-note">{lines(d.text)}</p>
        </div>

        <div className="csp-banner">
          <img fetchPriority="high"
            src={d.image}
            alt={d.imageAlt}
          />
          <span className="csp-bannerTag">
            <img src={d.image2} alt={d.imageAlt2} />
          </span>
        </div>

        <div className="csp-meta">
          <div className="csp-metaItem">
            <span className="csp-metaLabel">{lines(d.label)}</span>
            <span className="csp-metaValue">{lines(d.value)}</span>
          </div>
          <div className="csp-metaItem">
            <span className="csp-metaLabel">{lines(d.label2)}</span>
            <span className="csp-metaValue">{lines(d.value2)}</span>
          </div>
          <div className="csp-metaItem">
            <span className="csp-metaLabel">{lines(d.label3)}</span>
            <span className="csp-metaValue">{lines(d.value3)}</span>
          </div>
        </div>
      </div>
  ),
  "aoc": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-aoc" id="csp-sec-aoc">
          <div className="csp-aoc-head">
            <div>
              <div className="csp-eyebrow2">
                <span className="csp-eyebrow2-dot" aria-hidden="true" />
                <b>{lines(d.number)}</b>
                <span className="csp-eyebrow2-sep">·</span>{lines(d.label)}</div>
              <h2 className="csp-aoc-h">{lines(d.heading, "cprx-brD")}<span className="cprx-brM"> </span>{lines(d.heading2)}</h2>
            </div>
            <p className="csp-aoc-copy">{lines(d.text)}</p>
          </div>

          <div className="csp-aoc-cols">
            {items(d.aoc, AOC, ["n","title","head","desc"]).map((item) => (
              <div className="csp-aoc-col" key={item.n}>
                <div className="csp-aoc-colHead">
                  <span className="csp-aoc-num">{item.n}</span>
                  <span className="csp-aoc-tag">{item.title}</span>
                </div>
                <h3 className="csp-aoc-title">{item.head}</h3>
                <p className="csp-aoc-desc">{item.desc}</p>
              </div>
            ))}
          </div>

          <p className="csp-aoc-note">{lines(d.text2)}</p>
        </section>
      </div>
  ),
  "mid": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-mid" id="csp-sec-mid">
          <div className="csp-mid-left">
            <div className="csp-eyebrow2">
              <span className="csp-eyebrow2-dot" aria-hidden="true" />
              <b>{lines(d.number)}</b>
              <span className="csp-eyebrow2-sep">·</span>{lines(d.label)}</div>
            <h2 className="csp-mid-h">{lines(d.heading)}</h2>
            <p className="csp-mid-copy">{lines(d.text)}</p>
          </div>

          <div className="csp-mid-right">
            <div className="csp-statCol">
              <div className="csp-statGrid csp-statGrid--sm" style={{ "--rows": 1 }}>
                <span className="csp-statVal">{lines(d.number2)}</span>
                <span className="csp-cell" />
                <span className="csp-cell" />
              </div>
              <span className="csp-statLabel">{lines(d.label2)}</span>
            </div>
            <div className="csp-statCol">
              <div className="csp-statGrid csp-statGrid--lg" style={{ "--rows": 3 }}>
                <span className="csp-statVal">{lines(d.number3)}</span>
                <span className="csp-cell" />
                <span className="csp-cell" />
                <span className="csp-cell" />
                <span className="csp-cell" />
                <span className="csp-cell" />
                <span className="csp-cell" />
              </div>
              <span className="csp-statLabel">{lines(d.label3)}</span>
            </div>
          </div>
        </section>
      </div>
  ),
  "how": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-how" id="csp-sec-how">
          <div className="csp-how-top">
            <div className="csp-eyebrow2">
              <span className="csp-eyebrow2-dot" aria-hidden="true" />
              <b>{lines(d.number)}</b>
              <span className="csp-eyebrow2-sep">·</span>{lines(d.label)}</div>
            <h2 className="csp-how-h">{lines(d.heading)}</h2>
            <p className="csp-how-copy">{lines(d.text)}</p>
          </div>

          <div className="csp-how-row csp-how-row--portrait">
            <div className="csp-how-left">
              <div className="csp-howBlock">
                <span className="csp-howTag">{lines(d.label2)}</span>
                <h3 className="csp-howSub">{lines(d.subheading)}</h3>
                <p className="csp-howDesc">{lines(d.text2)}</p>
              </div>
              <hr className="csp-howDiv" />

              <div className="csp-howBlock">
                <span className="csp-howTag">{lines(d.label3)}</span>
                <h3 className="csp-howSub">{lines(d.subheading2)}</h3>
                <p className="csp-howDesc">{lines(d.text3)}</p>
              </div>
              <hr className="csp-howDiv" />

              <p className="csp-howNote">{lines(d.text4)}</p>
            </div>

            <div className="csp-how-right">
              {/* the generic-medicines performance ad itself, playable in place */}
              <CampaignFrame frame={films(d.perfAds)[0]} title="PlatinumRx performance ad on generic medicines" />
            </div>
          </div>
        </section>
      </div>
  ),
  "hooks": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-hooks" id="csp-sec-hooks">
          <h2 className="csp-hooks-h">{lines(d.heading)}</h2>

          <CspHooksRow hooks={items(d.hooks, HOOKS, ["n","title","desc"])} />
        </section>
      </div>
  ),
  "anupam": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-reel" id="csp-sec-anupam">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>
            <span className="csp-eyebrow2-sep">·</span>{lines(d.label)}</div>
          <h2 className="csp-reel-h">{lines(d.heading)}</h2>

          <SeekhoFilms films={films(d.anupamAds)} className="cprx-films cprx-films--6" />
        </section>
      </div>
  ),
  "anup": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-reel" id="csp-sec-anup">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>
            <span className="csp-eyebrow2-sep">·</span>{lines(d.label)}</div>
          <h2 className="csp-reel-h">{lines(d.heading)}</h2>

          <SeekhoFilms films={films(d.anupAds)} className="cprx-films cprx-films--6" />
        </section>
      </div>
  ),
  "mandar": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-reel" id="csp-sec-mandar">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>
            <span className="csp-eyebrow2-sep">·</span>{lines(d.label)}</div>
          <h2 className="csp-reel-h">{lines(d.heading)}</h2>

          <SeekhoFilms films={MANDAR_ADS} className="cprx-films cprx-films--6" />
        </section>
      </div>
  ),
  "reel2": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-reel" id="csp-sec-reel2">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>
            <span className="csp-eyebrow2-sep">·</span>{lines(d.label)}</div>
          <h2 className="csp-reel-h">{lines(d.heading)}</h2>

          <SeekhoFilms films={films(d.perfAds)} className="cprx-films" />
        </section>
      </div>
  ),
  "more": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-more" id="csp-sec-more">
          <div className="csp-more-head">
            <h2 className="csp-more-h">{lines(d.heading)}</h2>
            <a className="csp-more-cta csp-more-cta--desktop" href={d.link}>
              <span className="csp-more-cta-label">{lines(d.label)}</span>
              <span className="csp-more-cta-i" aria-hidden="true">
                <svg viewBox="0 0 40 40" aria-hidden="true">
                  <path fill="var(--violet)" d="M0 0 H40 V40 H26.667 V26.667 H13.333 V13.333 H0 Z" />
                </svg>
              </span>
            </a>
          </div>

          <DeepDiveCards embed exclude={ctx.path} dives={ctx.dives} />
          <div className="csp-more-ctaMobile">
            <a className="csp-more-cta csp-more-cta--mobile" href={d.link2}>
              <span className="csp-more-cta-label">{lines(d.label2)}</span>
              <span className="csp-more-cta-i" aria-hidden="true">
                <svg viewBox="0 0 40 40" aria-hidden="true">
                  <path fill="var(--violet)" d="M0 0 H40 V40 H26.667 V26.667 H13.333 V13.333 H0 Z" />
                </svg>
              </span>
            </a>
          </div>
        </section>
      </div>
  ),
};
