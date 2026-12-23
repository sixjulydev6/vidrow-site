// Case study design "goodscore": the page's shell and its sections.
// Generated from app/(frontend)/case-study/goodscore/page.js; every text, image,
// list and film in a section comes from the CMS (d), with today's content as
// the default (see ./content.js).
import { lines, items, films, texts, numOf } from "../../kit.jsx";
import Footer from "../../../components/Footer";
import SiteNav from "../../../components/SiteNav";
import CspSectionNav from "../../../components/CspSectionNav";
import { DeepDiveCards } from "../../../components/CaseStudies";
import SeekhoFilms from "../../../components/SeekhoFilms";



// the production system: one shoot to twenty-nine live ads
const SYSTEM = [
  { val: "1", label: "shoot day", desc: "an 8-hour shoot, designed for maximum output" },
  { val: "6", label: "scripts", desc: "each mapped to a real user intent and structures derived from winning ad formats" },
  { val: "3", label: "hooks per script", desc: "openings tested independently" },
  { val: "29", label: "live ad assets", desc: "cut for Meta feed + YouTube, 16:9 and vertical", hi: true },
];

// the celebrity ads' share of the top-50 cohort (bar width is the value)
const SHARES = [
  { val: 27, label: "share of spend", tone: "grey" },
  { val: 30, label: "share of conversions", tone: "violet" },
  { val: 34, label: "share of app installs", tone: "violet" },
];

// Meta cost indexed to the rest of the account (= 100)
const COSTS = [
  { title: "cost / conversion", rest: 100, celeb: 85 },
  { title: "cost / install", rest: 100, celeb: 59 },
];

// how the celebrity ads did against the rest, stage by stage
const FUNNEL = [
  { stage: "STOP", title: "Hook rate", sub: "A recognised face earns the pause in-feed.", val: "+13%" },
  { stage: "WATCH", title: "Completion rate", sub: "Viewers stayed through the message, not just the hook.", val: "+27%" },
  { stage: "ACT", title: "Click \u2192 conversion", sub: "Clicks arrived pre-sold; trust carried into the store.", val: "+15%" },
  { stage: "COMMIT", title: "Install \u2192 registration", sub: "Higher-intent users, more installs became accounts.", val: "+18%" },
];

// Google: three numbers
const GOOGLE = [
  { val: "4 of 5", desc: "top assets by investment were celebrity cuts: the auction voted with budget." },
  { val: "37%", desc: "of channel spend absorbed at cost-per-conversion parity. Scale that normally degrades efficiency didn\u2019t." },
  { val: "2.2\u00d7", desc: "the click-through rate of non-celebrity assets." },
];

// why it worked
const WHY = [
  { title: "Credibility transfer", desc: "a face the audience already trusts, matched to a product built on trust" },
  { title: "Performance-first scripting", desc: "scripts mapped to real user intents, not brand monologues" },
  { title: "Hooks tested like UGC", desc: "launched and killed on data, no celebrity exemption" },
  { title: "Channel-role split", desc: "efficiency on Meta, scale on Google, from one shoot" },
];

// the rail flips light-on-dark over the full-funnel band
const DARK_SECTIONS = ["csp-sec-funnel"];

// the celebrity performance ads, played from Cloudflare Stream
const CELEB_ADS = [
  "34e76d0281d7c9cd4c812090b02a47a4",
  "176be89389f8c8c9bd9dd9ccaf49fb32",
  "507416cbb711064bb5c3375bcebe18a6",
  "d9d0db097aadcb71225eb55162af52b2",
  "9b233c0fc34439e03669a62f6369790d",
  "07c0b8a05d0dbc20983b32cde8f0065b",
].map((video, i) => ({ video, alt: `GoodScore celebrity performance ad, film ${i + 1}` }));

const SECTIONS = [
  { id: "csp-sec-hero", label: "GoodScore" },
  { id: "csp-sec-setup", label: "The Setup" },
  { id: "csp-sec-system", label: "The System" },
  { id: "csp-sec-headline", label: "The Headline" },
  { id: "csp-sec-cheaper", label: "Cheaper, Too" },
  { id: "csp-sec-funnel", label: "Full-Funnel" },
  { id: "csp-sec-hero-ad", label: "The Hero Ad" },
  { id: "csp-sec-google", label: "The Other Channel" },
  { id: "csp-sec-why", label: "Why It Worked" },
  { id: "csp-sec-celeb", label: "Celebrity Ads" },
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
    <main className="csp csp--seekho csp--gs">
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
          <h1 className="cst-h cgs-h">{lines(d.title)}</h1>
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
  "setup": (d, ctx) => (
    <div className="csp-in">
        <section className="csk-problem" id="csp-sec-setup">
          <div className="csk-problemTop">
            <div>
              <div className="csp-eyebrow2">
                <span className="csp-eyebrow2-dot" aria-hidden="true" />
                <b>{lines(d.number)}</b>{lines(d.label)}</div>
              <h2 className="cst-secH">{lines(d.heading)}</h2>
            </div>
            <div className="csk-problemCopy cgs-setupCopy">
              <p>{lines(d.text)}</p>
              <p>{lines(d.text2)}</p>
            </div>
          </div>

          <p className="cgs-callout">{lines(d.text3)}</p>
          <p className="cgs-caps">{lines(d.caption)}</p>
        </section>
      </div>
  ),
  "system": (d, ctx) => (
    <div className="csp-in">
        <section className="csk-sec" id="csp-sec-system">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="cst-secH">{lines(d.heading)}</h2>

          <ol className="cgs-flow">
            {items(d.system, SYSTEM, ["val","label","desc"]).map((st, i) => (
              <li className={`cgs-step${st.hi ? " cgs-step--hi" : ""}`} key={st.label}>
                <span className="cgs-stepVal">{st.val}</span>
                <span className="cgs-stepLabel">{st.label}</span>
                <p>{st.desc}</p>
                {i < items(d.system, SYSTEM, ["val","label","desc"]).length - 1 && (
                  <svg className="cgs-arrow" viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="#8A8A8A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </li>
            ))}
          </ol>

          <p className="cgs-callout">{lines(d.text)}</p>
        </section>
      </div>
  ),
  "headline": (d, ctx) => (
    <div className="csp-in">
        <section className="csk-sec" id="csp-sec-headline">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>

          <div className="cgs-headRow">
            <h2 className="cst-secH cgs-bigH">{lines(d.heading)}</h2>

            <div className="cgs-shares">
              <p className="cgs-sharesLabel">{lines(d.label2)}</p>
              {items(d.shares, SHARES, ["label"]).map((sh) => (
                <div className="cgs-share" key={sh.label}>
                  <span className={`cgs-bar cgs-bar--${sh.tone}`} style={{ "--v": sh.val }}>
                    {sh.val}{lines(d.text)}</span>
                  <span className="cgs-shareLabel">{sh.label}</span>
                </div>
              ))}
              <p className="cgs-callout cgs-callout--r">{lines(d.text2)}</p>
            </div>
          </div>
        </section>
      </div>
  ),
  "cheaper": (d, ctx) => (
    <div className="csp-in">
        <section className="csk-sec" id="csp-sec-cheaper">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="cst-secH">{lines(d.heading)}</h2>

          <div className="cgs-panel">
            <p className="cgs-panelLabel">{lines(d.label2)}</p>
            <div className="cgs-charts">
              {items(d.costs, COSTS, ["title"]).map((c) => (
                <figure className="cgs-chart" key={c.title}>
                  <div className="cgs-bars">
                    {[
                      { v: c.rest, name: "rest", tone: "grey" },
                      { v: c.celeb, name: "celebrity", tone: "violet" },
                    ].map((b) => (
                      <div className="cgs-col" key={b.name}>
                        <span className="cgs-colVal">{b.v}</span>
                        <span className={`cgs-colBar cgs-colBar--${b.tone}`} style={{ "--v": b.v }} />
                      </div>
                    ))}
                  </div>
                  <div className="cgs-names">
                    <span>{lines(d.text)}</span>
                    <span>{lines(d.text2)}</span>
                  </div>
                  <figcaption>{c.title}</figcaption>
                </figure>
              ))}
            </div>
          </div>

          <p className="cgs-callout">{lines(d.text3)}</p>
        </section>
      </div>
  ),
  "funnel": (d, ctx) => (
    <div className="cst-outputBand csk-band">
        <div className="csp-in">
          <section className="cst-output csk-impact" id="csp-sec-funnel">
            <div className="csp-eyebrow2">
              <span className="csp-eyebrow2-dot" aria-hidden="true" />
              <b>{lines(d.number)}</b>{lines(d.label)}</div>
            <h2 className="cst-secH csk-impactH ccj-impactH">{lines(d.heading)}</h2>

            <ol className="cgs-funnel">
              {items(d.funnel, FUNNEL, ["stage","title","sub","val"]).map((f) => (
                <li className="cgs-fRow" key={f.stage}>
                  <span className="cgs-fStage">{f.stage}</span>
                  <span className="cgs-fText">
                    <b>{f.title}</b>
                    <i>{f.sub}</i>
                  </span>
                  <span className="cgs-fVal">{f.val}</span>
                </li>
              ))}
            </ol>

            <p className="cgs-callout cgs-callout--dark">{lines(d.text)}</p>
          </section>
        </div>
      </div>
  ),
  "hero-ad": (d, ctx) => (
    <div className="csp-in">
        <section className="csk-problem" id="csp-sec-hero-ad">
          <div className="csk-problemTop">
            <div>
              <div className="csp-eyebrow2">
                <span className="csp-eyebrow2-dot" aria-hidden="true" />
                <b>{lines(d.number)}</b>{lines(d.label)}</div>
              <h2 className="cst-secH">{lines(d.heading)}</h2>
            </div>
            <p className="csk-problemCopy cgs-heroCopy">{lines(d.text)}</p>
          </div>

          <div className="cgs-heroRow">
            <div className="cgs-lemon">
              <span className="cgs-lemonVal">{lines(d.number2)}</span>
              <p>{lines(d.text2)}</p>
            </div>
            <p className="cgs-callout cgs-callout--mid">{lines(d.text3)}</p>
          </div>
        </section>
      </div>
  ),
  "google": (d, ctx) => (
    <div className="csp-in">
        <section className="csk-sec" id="csp-sec-google">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="cst-secH">{lines(d.heading)}</h2>

          <div className="cgs-gStats">
            {items(d.google, GOOGLE, ["val","desc"]).map((g) => (
              <div className="cgs-gStat" key={g.val}>
                <span className="cgs-gVal">{g.val}</span>
                <p>{g.desc}</p>
              </div>
            ))}
          </div>

          <p className="cgs-callout">{lines(d.text)}</p>
        </section>
      </div>
  ),
  "why": (d, ctx) => (
    <div className="csp-in">
        <section className="csk-sec" id="csp-sec-why">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="cst-secH">{lines(d.heading)}</h2>

          <ol className="cgs-why">
            {items(d.why, WHY, ["title","desc"]).map((w, i) => (
              <li className="csk-card" key={w.title}>
                <span className="cst-reqNum">{numOf(d.why?.[i], i)}</span>
                <h3 className="csk-chip">{w.title}</h3>
                <p>{w.desc}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
  ),
  "celeb": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-reel" id="csp-sec-celeb">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>
            <span className="csp-eyebrow2-sep">·</span>{lines(d.label)}</div>
          <h2 className="csp-reel-h">{lines(d.heading)}</h2>

          <SeekhoFilms films={CELEB_ADS} className="ccj-celeb" />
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
