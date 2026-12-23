// Case study design "masai": the page's shell and its sections.
// Generated from app/(frontend)/case-study/masai/page.js; every text, image,
// list and film in a section comes from the CMS (d), with today's content as
// the default (see ./content.js).
import { lines, items, films, texts } from "../../kit.jsx";
import Footer from "../../../components/Footer";
import SiteNav from "../../../components/SiteNav";
import { DeepDiveCards } from "../../../components/CaseStudies";
import CspSectionNav from "../../../components/CspSectionNav";
import SeekhoFilms from "../../../components/SeekhoFilms";
import { CAMPAIGNS } from "../../../data/campaigns";



const SECTIONS = [
  { id: "csp-sec-hero", label: "Overview" },
  { id: "csp-sec-aoc", label: "The Audience" },
  { id: "csp-sec-mid", label: "Where It Landed" },
  { id: "csp-sec-how", label: "How We Did It" },
  { id: "csp-sec-celeb", label: "What We Won" },
  { id: "csp-sec-ads", label: "Ads" },
  { id: "csp-sec-more", label: "More Stories" },
];

// the first four films of the Masai campaign page (/campaign/masai-performance-ads)
const ADS = CAMPAIGNS["masai-performance-ads"].frames.slice(0, 4);

const AOC = [
  {
    n: "01",
    title: "Window",
    head: "6 Months",
    desc: "First 3 months for testing and 3 months scaling.",
  },
  {
    n: "02",
    title: "Scope",
    head: "9 Different Courses",
    desc: "AI & ML, product management, analytics, MBA and more.",
  },
  {
    n: "03",
    title: "Reach",
    head: "3 Languages",
    desc: "Hindi-English, Tamil and Telugu.",
  },
  {
    n: "04",
    title: "Output",
    head: "~306 Ads made",
    desc: "Each shipped with multiple hooks into the account across the six months.",
  },
];

export function Shell({ children, rail }) {
  return (
    <>
    <main className="csp csp--masai">
      <header className="hx-bar hx-bar--page">
        <SiteNav logoHref="/" />
      </header>
      <div className="hx-bar-gap" aria-hidden="true" />

      <CspSectionNav sections={rail} />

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

        <p className="csp-bannerCaption">
          <b>{lines(d.bold)}</b>{" "}
          <span style={{ fontSize: "0.8em" }}>{lines(d.text2)}</span>
        </p>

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
              <h2 className="csp-aoc-h">{lines(d.heading)}</h2>
            </div>
            <p className="csp-aoc-copy">{lines(d.text)}</p>
          </div>

          <div className="csp-aoc-cols csp-aoc-cols--4">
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
            <p className="csp-mid-copy">{lines(d.text2)}</p>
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
              <div className="csp-statGrid csp-statGrid--lg" style={{ "--rows": 5 }}>
                <span className="csp-statVal">{lines(d.number3)}</span>
                <span className="csp-cell" />
                <span className="csp-cell" />
                <span className="csp-cell" />
                <span className="csp-cell" />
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
        <section className="csp-flow" id="csp-sec-how">
          <div className="csp-flow-top">
            <div>
              <div className="csp-eyebrow2">
                <span className="csp-eyebrow2-dot" aria-hidden="true" />
                <b>{lines(d.number)}</b>
                <span className="csp-eyebrow2-sep">·</span>{lines(d.label)}</div>
              <h2 className="csp-flow-h">{lines(d.heading)}</h2>
            </div>
            <p className="csp-flow-copy">{lines(d.text)}</p>
          </div>

          <div className="csp-flow-diagram">
            <div className="csp-flow-stack">
              <div className="csp-flow-box csp-flow-box--yellow">{lines(d.text2)}</div>
              <div className="csp-flow-box csp-flow-box--yellow">{lines(d.text3)}</div>
              <div className="csp-flow-box csp-flow-box--yellow" id="csp-flow-doubledown">{lines(d.text4)}</div>
            </div>

            <div className="csp-flow-connector">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0,17 H50 V50 M0,50 H50 M0,83 H50 V50 M50,50 H100" />
              </svg>
              <span className="csp-flow-arrowhead" style={{ top: "50%" }} />
            </div>

            <div className="csp-flow-box csp-flow-box--violet">
              <h3>{lines(d.subheading)}</h3>
              <p>{lines(d.text5)}</p>
            </div>

            <div className="csp-flow-connector">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0,50 H100" />
              </svg>
              <span className="csp-flow-arrowhead" style={{ top: "50%" }} />
            </div>

            <div className="csp-flow-box csp-flow-box--violet">
              <h3>{lines(d.subheading2)}</h3>
              <p>{lines(d.text6)}</p>
            </div>

            <div className="csp-flow-connector">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0,50 H50 V17 H100 M50,50 V83 H100 M50,50 H0" />
              </svg>
              <span className="csp-flow-arrowhead" style={{ top: "17%" }} />
              <span className="csp-flow-arrowhead" style={{ top: "83%" }} />
            </div>

            <div className="csp-flow-outcomes">
              <div className="csp-flow-box csp-flow-box--yellow csp-flow-box--outcome">{lines(d.text7)}</div>
              <span className="csp-flow-metaLabel">{lines(d.label2)}</span>
              <div className="csp-flow-box csp-flow-box--yellow csp-flow-box--outcome" id="csp-flow-worked">{lines(d.text8)}</div>
            </div>
          </div>

          <div className="csp-flow-loop">
            <svg viewBox="0 0 1000 90" preserveAspectRatio="none" aria-hidden="true">
              <path d="M910,0 V70 H105 V0" />
            </svg>
            <span className="csp-flow-arrowhead csp-flow-arrowhead--up" style={{ left: "10.5%" }} />
            <span className="csp-flow-loopLabel">{lines(d.label3)}</span>
          </div>

          <p className="csp-howNote">{lines(d.text9)}</p>
        </section>
      </div>
  ),
  "celeb": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-out" id="csp-sec-celeb">
          <div className="csp-out-left">
            <div className="csp-eyebrow2">
              <span className="csp-eyebrow2-dot" aria-hidden="true" />
              <b>{lines(d.number)}</b>
              <span className="csp-eyebrow2-sep">·</span>{lines(d.label)}</div>
            <h2 className="csp-out-h">{lines(d.heading)}</h2>
            <p className="csp-out-note">{lines(d.text)}</p>
          </div>
          <div className="csp-out-stair">
            <span className="csp-out-val">{lines(d.number2)}</span>
            <span className="csp-out-label">{lines(d.label2)}</span>
          </div>
        </section>
      </div>
  ),
  "ads": (d, ctx) => (
    <div className="csp-in">
        <section className="csk-sec" id="csp-sec-ads">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>
            <span className="csp-eyebrow2-sep">·</span>{lines(d.label)}</div>
          <h2 className="cst-secH">{lines(d.heading)}</h2>
          <SeekhoFilms films={films(d.ads)} className="cms-ads" />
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
