// Case study design "curiousjr": the page's shell and its sections.
// Generated from app/(frontend)/case-study/curiousjr/page.js; every text, image,
// list and film in a section comes from the CMS (d), with today's content as
// the default (see ./content.js).
import { lines, items, films, texts, numOf } from "../../kit.jsx";
import Footer from "../../../components/Footer";
import SiteNav from "../../../components/SiteNav";
import CspSectionNav from "../../../components/CspSectionNav";
import { DeepDiveCards } from "../../../components/CaseStudies";
import SeekhoFilms from "../../../components/SeekhoFilms";
import { CAMPAIGNS } from "../../../data/campaigns";



// what PW CuriousJr wanted the campaign to do
// the rail flips light-on-dark over the Impact band
const DARK_SECTIONS = ["csp-sec-impact"];

const GOALS = ["Reduce their CPL", "Generate Quality Leads"];

// what parents weigh up when choosing an education platform
const FACTORS = [
  "Trust in the Education Institute",
  "Quality of Education",
  "Affordability",
  "Monitor Children\u2019s Education",
];

// the three things the campaign videos had to say
const COMMS = [
  {
    main: "We included a feeling of pride for the parents by talking about scenarios where children would face tests and questions from friends, relatives or family friends.",
  },
  {
    main: "We discussed how CuriousJr enabled parents to monitor their children\u2019s lectures and track their performances.",
    sub: "This was important since both the parents were mostly working and, hence, did not have enough time to check their children\u2019s performance.",
  },
  {
    main: "One thing that was kept common in the communication in all the videos: PhysicsWallah and Alakh Pandey sir\u2019s names.",
    sub: "This brought a factor of trust, high quality of education and affordability for the parents.",
  },
];

// the four video styles, each played from the CuriousJr campaign page's films
const STYLE_FILMS = CAMPAIGNS["curiousjr-performance-ads"].frames.slice(0, 4);
const STYLES = ["Street Interview", "Direct-to-Camera", "Testimonial", "Expert\u2019s Opinion"];

// the numbers: the square beside each label is yellow or lilac
const STATS = [
  { label: "FATIGUE DURATION", val: "7 Weeks", desc: "even after 7 Weeks the campaign did not stop bringing good conversion rates", tone: "acid" },
  { label: "CPL", val: "23% \u2193", desc: "for the first week", tone: "lilac" },
  { label: "MAINTAINED A STEADY CPL", val: "20% \u2193", desc: "after the first week", tone: "acid" },
];

// CPL against time: a drop of about 24% in week 1, then settling near -12%.
// (y: 61 is 0%, 4.3 units to each 1%)
const CPL_X = [59, 115, 163, 222, 278, 333, 389, 445];
const CPL_Y = [61, 164, 138, 119, 130, 125, 119, 113];
const CPL_GRID = [["0 %", 61], ["-10 %", 104], ["-20 %", 147], ["-30 %", 190]];

// a chart's word from the CMS, or the one it was drawn with
const cw = (v, fallback) => (typeof v === "string" && v.trim() ? v : fallback);
const ticks = (list, i, fallback) => cw(Array.isArray(list) ? list[i] : null, fallback);

function CplChart({ d = {} }) {
  return (
    <figure className="ccj-chart">
      <svg viewBox="0 0 466 266" role="img" aria-label="Impact of this campaign: CPL falls about 24 percent in week 1, then holds between 12 and 18 percent below the start through week 7">
        <text x="15" y="22" className="ccj-cTitle">{cw(d.chartTitle, "Impact of this Campaign")}</text>
        <circle cx="19" cy="38" r="3.5" fill="#F5FA5E" />
        <text x="28" y="41" className="ccj-cKey">{cw(d.chartKey, "Avg. CPL for our Campaign")}</text>
        <circle cx="146" cy="38" r="3.5" fill="#9A9A9A" className="ccj-key2" />
        <text x="155" y="41" className="ccj-cKey ccj-key2">{cw(d.chartKey2, "Avg. CPL for Normal Performance Campaign")}</text>
        {CPL_GRID.map(([label, y]) => (
          <g key={label}>
            <line x1="59" x2="450" y1={y} y2={y} stroke="#3A3A3A" strokeWidth="1" />
            <text x="48" y={y + 3} textAnchor="end" className="ccj-cTick">{label}</text>
          </g>
        ))}
        <line x1="59" x2="450" y1="228" y2="228" stroke="#8A8A8A" strokeWidth="1" />
        <polyline points={CPL_X.map((x, i) => `${x},${CPL_Y[i]}`).join(" ")} fill="none" stroke="#F5FA5E" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {CPL_X.map((x, w) => (
          <text key={w} x={x} y="243" textAnchor="middle" className={`ccj-cTick${w % 2 ? " csk-tickOdd" : ""}`}>
            {ticks(d.chartTicks, w, w === 0 ? "0 Week" : w === 1 ? "1 Week" : `${w} Weeks`)}
          </text>
        ))}
        <text x="250" y="260" textAnchor="middle" className="ccj-cAxis">{cw(d.chartAxis, "Time (in weeks)")}</text>
        <text transform="translate(12 150) rotate(-90)" textAnchor="middle" className="ccj-cAxis">{cw(d.chartAxisY, "CPL")}</text>
      </svg>
      <figcaption>{cw(d.chartNote, "(The Avg. CPL mentioned here is for the entire campaign and not for a single video)")}</figcaption>
    </figure>
  );
}

// the four factors overlap as circles: yellow, violet, lilac and grey
// a factor's name over two lines, split near the middle
function twoLines(t) {
  const w = String(t || "").split(" ");
  if (w.length < 2) return [t || ""];
  let best = 1;
  for (let k = 1; k < w.length; k++)
    if (Math.abs(w.slice(0, k).join(" ").length - w.slice(k).join(" ").length) < Math.abs(w.slice(0, best).join(" ").length - w.slice(best).join(" ").length)) best = k;
  return [w.slice(0, best).join(" "), w.slice(best).join(" ")];
}
// where each circle's name sits (top, left, right, bottom)
const VENN_AT = [
  [208, 38],
  [58, 208],
  [358, 208],
  [208, 378],
];

function FactorsVenn({ factors }) {
  const names = (Array.isArray(factors) && factors.length ? factors : FACTORS).slice(0, 4);
  return (
    <svg className="ccj-venn" viewBox="0 0 418 426" role="img" aria-label={`Four overlapping circles: ${names.join(", ")}`}>
      <circle cx="208" cy="119" r="119" fill="#F5FA5E" opacity=".85" />
      <circle cx="118" cy="214" r="119" fill="#C5BEFA" opacity=".85" style={{ mixBlendMode: "multiply" }} />
      <circle cx="298" cy="214" r="119" fill="#E1DDF8" opacity=".9" style={{ mixBlendMode: "multiply" }} />
      <circle cx="208" cy="307" r="119" fill="#D9D9D9" opacity=".9" style={{ mixBlendMode: "multiply" }} />
      {names.map((name, i) => {
        const [x, y] = VENN_AT[i];
        const parts = twoLines(name);
        return (
          <text key={i} x={x} y={parts.length === 1 ? y + 10 : y} textAnchor="middle">
            {parts.map((line, k) => (
              <tspan key={k} x={x} dy={k ? 21 : 0}>
                {line}
              </tspan>
            ))}
          </text>
        );
      })}
    </svg>
  );
}

const SECTIONS = [
  { id: "csp-sec-hero", label: "PW CuriousJr" },
  { id: "csp-sec-problem", label: "Problem Statement" },
  { id: "csp-sec-factors", label: "Parent Insights" },
  { id: "csp-sec-creative", label: "Creative Solution" },
  { id: "csp-sec-styles", label: "Video Styles" },
  { id: "csp-sec-impact", label: "Impact" },
  { id: "csp-sec-more", label: "More Stories" },
];

// the Vidrow step mark, for the co-brand tag on the hero image
function VidrowMark() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path fill="#0B0B0D" d="M0 0 H40 V40 H26.667 V26.667 H13.333 V13.333 H0 Z" />
    </svg>
  );
}

export function Shell({ children, rail }) {
  return (
    <>
    <main className="csp csp--seekho csp--cjr">
      <header className="hx-bar hx-bar--page">
        <SiteNav logoHref="/" />
      </header>
      <div className="hx-bar-gap" aria-hidden="true" />

      <CspSectionNav sections={rail} darkSectionIds={DARK_SECTIONS} />

      {children}
    </main>
    <Footer />
    </>
  );
}

export const render = {
  "hero": (d, ctx) => (
    <div className="csp-in" id="csp-sec-hero">
        <div className="csk-top">
          <h1 className="cst-h">{lines(d.title)}</h1>
          <p className="csk-note">{lines(d.text)}</p>
        </div>

        <div className="csp-banner csk-banner">
          <img fetchPriority="high"
            className="csk-hero"
            src={d.image}
            alt={d.imageAlt}
          />
          <span className="csp-bannerTag">
            <span className="csp-lockup">
              <VidrowMark />
              <i aria-hidden="true" />
              <img src={d.image2} alt={d.imageAlt2} />
            </span>
          </span>
        </div>

        <div className="csk-meta">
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
  "problem": (d, ctx) => (
    <div className="csp-in">
        <section className="csk-problem" id="csp-sec-problem">
          <div className="csk-problemTop">
            <div>
              <div className="csp-eyebrow2">
                <span className="csp-eyebrow2-dot" aria-hidden="true" />
                <b>{lines(d.number)}</b>{lines(d.label)}</div>
              <h2 className="cst-secH">{lines(d.heading)}</h2>
            </div>
            <p className="csk-problemCopy">{lines(d.text)}</p>
          </div>

          <div className="csk-split csk-split--face">
            <div className="csk-prose">
              <p>{lines(d.text2)}</p>
              <p>{lines(d.text3)}</p>
            </div>
            <div className="ccj-wanted">
              <h3>{lines(d.subheading)}</h3>
              <ol className="csk-traits">
                {(d.goals || []).map((g, i) => (
                  <li className="csk-trait" key={g}>
                    <span className="cst-reqNum">{numOf(d.goals?.[i], i)}</span>
                    <p>{g}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </div>
  ),
  "factors": (d, ctx) => (
    <div className="csp-in">
        <section className="csk-sec" id="csp-sec-factors">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="cst-secH">{lines(d.heading, "csk-brD")}</h2>

          <div className="csk-split ccj-factors">
            <div className="csk-prose">
              <p>{lines(d.text)}</p>
              <p>{lines(d.text2)}</p>
              <ol className="csk-traits ccj-list">
                {(d.factors || []).map((f, i) => (
                  <li className="csk-trait" key={f}>
                    <span className="cst-reqNum">{numOf(d.factors?.[i], i)}</span>
                    <p>{f}</p>
                  </li>
                ))}
              </ol>
              <p className="ccj-after">{lines(d.text3)}</p>
            </div>
            <FactorsVenn factors={d.factors} />
          </div>
        </section>
      </div>
  ),
  "creative": (d, ctx) => (
    <div className="csp-in">
        <section className="csk-sec" id="csp-sec-creative">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="cst-secH">{lines(d.heading, "csk-brD")}</h2>

          <p className="ccj-commsLabel">{lines(d.label2)}</p>
          <ol className="ccj-comms">
            {items(d.comms, COMMS, ["main","sub"]).map((c, i) => (
              <li className="ccj-comm" key={i}>
                <span className="cst-reqNum">{numOf(d.comms?.[i], i)}</span>
                <p className="ccj-commMain">{c.main}</p>
                {c.sub && <p className="ccj-commSub">{c.sub}</p>}
              </li>
            ))}
          </ol>
        </section>
      </div>
  ),
  "styles": (d, ctx) => (
    <div className="csp-in">
        <section className="csk-sec" id="csp-sec-styles">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>

          <div className="ccj-stylesTop">
            <h2 className="cst-secH">{lines(d.heading)}</h2>
            <div className="ccj-stylesCopy">
              <p>{lines(d.text)}</p>
              <p>{lines(d.text2)}</p>
            </div>
          </div>

          <SeekhoFilms films={films(d.styleFilms)} captions={(d.styles || [])} className="ccj-films" />
        </section>
      </div>
  ),
  "impact": (d, ctx) => (
    <div className="cst-outputBand csk-band">
        <div className="csp-in">
          <section className="cst-output csk-impact" id="csp-sec-impact">
            <div className="csp-eyebrow2">
              <span className="csp-eyebrow2-dot" aria-hidden="true" />
              <b>{lines(d.number)}</b>{lines(d.label)}</div>
            <h2 className="cst-secH csk-impactH ccj-impactH">{lines(d.heading)}</h2>

            <div className="ccj-impactRow">
              <div className="ccj-stats">
                {items(d.stats, STATS, ["label","val","desc"]).map((st) => (
                  <div className="ccj-stat" key={st.label}>
                    <p className="ccj-statLabel">
                      <i className={`ccj-sq ccj-sq--${st.tone}`} aria-hidden="true" />
                      {st.label}
                    </p>
                    <span className="ccj-statVal">{st.val}</span>
                    <p className="ccj-statDesc">{st.desc}</p>
                  </div>
                ))}
              </div>
              <CplChart d={d} />
            </div>
          </section>
        </div>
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
