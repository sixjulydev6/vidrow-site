// Case study design "stealth-app": the page's shell and its sections.
// Generated from app/(frontend)/case-study/stealth-app/page.js; every text, image,
// list and film in a section comes from the CMS (d), with today's content as
// the default (see ./content.js).
import { lines, items, films, texts, numOf } from "../../kit.jsx";
import Footer from "../../../components/Footer";
import SiteNav from "../../../components/SiteNav";
import CspSectionNav from "../../../components/CspSectionNav";
import { DeepDiveCards } from "../../../components/CaseStudies";



// the eight steps from first ad to paying user — the last two (the trial
// converting, autopay switching on) are the ones that make money, in acid
const JOURNEY = [
  { tag: "The feature", title: "One feature", desc: "2\u20133 different ads. Different hooks. Same destination." },
  { tag: "The ad", title: "Sees Ad", desc: "Sees the feature in a way that speaks to them and clicks." },
  { tag: "The install", title: "Downloads", desc: "Downloads the app directly from that same ad." },
  { tag: "The set-up", title: "Set-up", desc: "Language & phone number. 2 taps and they are in." },
  { tag: "The landing", title: "Launches", desc: "Opens on that feature. No home screen, no searching." },
  { tag: "The \u20b91 trial", title: "Takes Trial", desc: "Takes the \u20b91 trial for a 3-day period." },
  { tag: "Conversion", title: "Trial Run", desc: "Experiences the feature during trial. Product does the selling.", hi: true },
  { tag: "The autopay", title: "Paid User", desc: "Trial ends. Autopay charges the first payment automatically.", hi: true },
];

// test → measure → pick → scale, each card's number sitting in an acid step
const WINS = [
  {
    tag: "Test",
    val: "12",
    title: "Total Features to talk about",
    desc: "We tested ads across each feature. 10 ad sets were tried for each feature separately",
  },
  {
    tag: "Measure",
    val: "1",
    title: "Measure of Success",
    desc: "We only tracked the first autopay payment and nothing else",
  },
  {
    tag: "Pick",
    val: "3",
    title: "Features worth Backing",
    desc: "At the end 3 features came out as winners and a very clear audience cohort emerged. We doubled down on scaling these features within the audience cohort",
    strong: true,
  },
  {
    tag: "Scale",
    val: "77%",
    title: "of All Paying Users came from these 3 features",
    desc: "came from the 3 features they first landed on.",
  },
];

// share of paying users that came from the three winning features, by month
const SHARES = [
  { month: "June", val: 19 },
  { month: "July", val: 56 },
  { month: "August", val: 77 },
];

// the scale-up phase in four numbers; the swatch alternates acid / lilac
const OUTPUT = [
  { tag: "Creative", val: "600+", desc: "ad sets made for 3 features during scale up phase" },
  { tag: "Customer payback period", val: "~3 Months" },
  { tag: "Paying users acquired", val: "3,00,000" },
  { tag: "Daily acquisition rate achieved", val: "10,000", desc: "paid users / day" },
];

const SECTIONS = [
  { id: "csp-sec-hero", label: "Stealth App" },
  { id: "csp-sec-problem", label: "Problem Statement" },
  { id: "csp-sec-outcome", label: "The Outcome" },
  { id: "csp-sec-journey", label: "The User Journey" },
  { id: "csp-sec-how", label: "How We Did It" },
  { id: "csp-sec-pmf", label: "Product-Market Fit" },
  { id: "csp-sec-output", label: "The Output" },
  { id: "csp-sec-more", label: "More Stories" },
];

// the rail flips light-on-dark over The Output band
const DARK_SECTIONS = ["csp-sec-output"];

// the Vidrow step mark, for the co-brand plate in the banner's corner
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
    <main className="csp csp--stealth">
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
        <h1 className="cst-h">{lines(d.title)}</h1>

        <div className="cst-banner">
          <img fetchPriority="high"
            className="cst-bannerImg"
            src={d.image}
            alt={d.imageAlt}
          />
          <span className="cst-plate">
            <VidrowMark />
            <i aria-hidden="true" />
            <span className="cst-appIcon" aria-hidden="true">{lines(d.text)}</span>
            <span className="cst-appName">{lines(d.name)}</span>
          </span>
        </div>

        <div className="cst-meta">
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
          <p className="cst-metaNote">{lines(d.text2)}</p>
        </div>
      </div>
  ),
  "problem": (d, ctx) => (
    <div className="csp-in">
        <section className="cst-problem" id="csp-sec-problem">
          <div>
            <div className="csp-eyebrow2">
              <span className="csp-eyebrow2-dot" aria-hidden="true" />
              <b>{lines(d.number)}</b>{lines(d.label)}</div>
            <h2 className="cst-secH">{lines(d.heading)}</h2>
          </div>
          <p className="cst-problemCopy">{lines(d.text)}</p>
        </section>
      </div>
  ),
  "outcome": (d, ctx) => (
    <div className="csp-in">
        <section className="cst-outcome" id="csp-sec-outcome">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="cst-secH">{lines(d.heading)}</h2>

          <div className="cst-outcomeRow">
            <div className="cst-outcomeCopy">
              <p>{lines(d.text)}</p>
              <p>{lines(d.text2)}</p>
            </div>

            <figure className="cst-chart">
              <figcaption className="cst-chartCap">{lines(d.caption)}</figcaption>
              <div className="cst-plot">
                <span className="cst-zero">{lines(d.number2)}</span>
                <svg className="cst-arrow" viewBox="0 0 160 160" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M6 150 C 60 130, 110 95, 146 14" />
                  <path className="cst-arrowHead" d="M134 22 L146 12 L150 28" />
                </svg>
                <div className="cst-bar">
                  <span className="cst-barVal">{lines(d.number3)}</span>
                  <div className="cst-barGrid" aria-hidden="true">
                    {Array.from({ length: 8 }, (_, i) => (
                      <span key={i} className={i === 1 ? "is-top" : ""} />
                    ))}
                  </div>
                </div>
              </div>
              <div className="cst-axis">
                <span>{lines(d.text3)}</span>
                <span className="cst-axisEnd">{lines(d.text4)}</span>
              </div>
            </figure>
          </div>
        </section>
      </div>
  ),
  "journey": (d, ctx) => (
    <div className="csp-in">
        <section className="cst-journey" id="csp-sec-journey">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="cst-secH">{lines(d.heading)}</h2>

          <ol className="cst-steps">
            {items(d.journey, JOURNEY, ["tag","title","desc"]).map((step, i) => (
              <li className={`cst-step${step.hi ? " cst-step--hi" : ""}`} key={step.title}>
                <span className="cst-stepNum">{numOf(d.journey?.[i], i)}</span>
                <span className="cst-stepTag">{step.tag}</span>
                <h3 className="cst-stepTitle">{step.title}</h3>
                <p className="cst-stepDesc">{step.desc}</p>
              </li>
            ))}
          </ol>

          <p className="cst-journeyNote">
            <b>{lines(d.bold)}</b>{" "}{lines(d.text)}</p>
        </section>
      </div>
  ),
  "how": (d, ctx) => (
    <div className="csp-in">
        <section className="cst-how" id="csp-sec-how">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="cst-secH">{lines(d.heading)}</h2>
          <p className="cst-howCopy">{lines(d.text)}</p>

          <div className="cst-wins">
            {items(d.wins, WINS, ["tag","val","title","desc"]).map((w) => (
              <article className={`cst-win${w.strong ? " cst-win--strong" : ""}`} key={w.tag}>
                <span className="cst-winTag">{w.tag}</span>
                <span className="cst-winVal">{w.val}</span>
                <h3 className="cst-winTitle">{w.title}</h3>
                <p className="cst-winDesc">{w.desc}</p>
              </article>
            ))}
          </div>
        </section>
      </div>
  ),
  "pmf": (d, ctx) => (
    <div className="csp-in">
        <section className="cst-pmf" id="csp-sec-pmf">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="cst-secH">{lines(d.heading)}</h2>

          <div className="cst-pmfRow">
            <div className="cst-pmfL">
              <span className="cst-pmfCap cst-pmfCap--violet">{lines(d.caption)}</span>
              <ul className="cst-shares">
                {items(d.shares, SHARES, ["month"]).map((m, i) => (
                  <li key={m.month} className={`cst-share cst-share--${i + 1}`}>
                    <span className="cst-shareBar" style={{ "--v": m.val }}>
                      {m.val}{lines(d.text)}</span>
                    <span className="cst-shareMonth">{lines(d.text2)}{" "}{m.month}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cst-pmfR">
              <span className="cst-pmfCap">{lines(d.caption2)}</span>
              <span className="cst-ltv">{lines(d.text3)}</span>
              <p className="cst-ltvSub">{lines(d.text4)}</p>
              <p className="cst-ltvNote">{lines(d.text5)}</p>
            </div>
          </div>
        </section>
      </div>
  ),
  "output": (d, ctx) => (
    <div className="cst-outputBand">
        <div className="csp-in">
          <section className="cst-output" id="csp-sec-output">
            <div className="csp-eyebrow2">
              <span className="csp-eyebrow2-dot" aria-hidden="true" />
              <b>{lines(d.number)}</b>{lines(d.label)}</div>
            <h2 className="cst-secH">{lines(d.heading)}</h2>
            <p className="cst-outputCopy">{lines(d.text)}</p>

            <div className="cst-outStats">
              {items(d.output, OUTPUT, ["tag","val","desc"]).map((o, i) => (
                <div className="cst-outStat" key={o.tag}>
                  <span className={`cst-outTag${i % 2 ? " cst-outTag--lilac" : ""}`}>{o.tag}</span>
                  <span className="cst-outVal">{o.val}</span>
                  {o.desc && <p className="cst-outDesc">{o.desc}</p>}
                </div>
              ))}
            </div>

            <p className="cst-outNote">{lines(d.text2)}</p>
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
