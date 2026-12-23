// Case study design "apnamart": the page's shell and its sections.
// Generated from app/(frontend)/case-study/apnamart/page.js; every text, image,
// list and film in a section comes from the CMS (d), with today's content as
// the default (see ./content.js).
import { lines, items, films, texts, numOf } from "../../kit.jsx";
import Footer from "../../../components/Footer";
import SiteNav from "../../../components/SiteNav";
import CspSectionNav from "../../../components/CspSectionNav";
import { DeepDiveCards } from "../../../components/CaseStudies";
import FilmLightbox from "../../../components/FilmLightbox";



// what was already fixed, and what the ads still had to do
const CONSTRAINTS = [
  "Campaign idea and Celebrity (Mandar Chandwadkar) were finalised",
  "But communication lacked clarity",
  "The final ads needed strong regional resonance",
  "It was essential for the ads to work across Social Media Channels (organically) while also bringing in low CAC through paid distribution",
];

// what matters most to an ApnaMart customer
const OBSERVATIONS = [
  {
    title: "Savings",
    desc: "Customers actively look to maximise discounts and save money. There are high chances that they buy from somewhere else based on price",
  },
  {
    title: "Quality",
    desc: "When it comes to food items, the customers of ApnaMart (mostly married women) value Quality very highly",
  },
  {
    title: "Trust",
    desc: "Trust is an essential aspect for the customers. They inspect grocery items carefully before purchase",
  },
  {
    title: "Variety",
    desc: "Variety across the SKUs becomes a point of attraction by creating a value of aspiration in their minds",
  },
];

// 03: what the ads put front and centre, and how the scripts were written
const PILLARS = [
  "Careful Item Inspection",
  "Highlighting the Diverse range of Products at ApnaMart",
  "Hunting Discounts and availing various offers at ApnaMart",
];

const SCRIPT_CHOICES = [
  {
    title: "Social-media-first storytelling",
    desc: "To make our scripts Social-Media-First and avoid hard-selling of Staples.",
  },
  {
    title: "Character-driven storytelling",
    desc: "Used nuances and created situations that Bhide would often experience",
  },
  {
    title: "Situational humour",
    desc: "To improve the engagement on our ads, we made the scripts fun to watch and added humour",
  },
  { title: "Cultural familiarity", desc: "with the people in ApnaMart\u2019s Operating Regions" },
];

// 04: the five films, each poster cropped from its panel of the hero image
// (the five scenes sit side by side in it); they open the campaign page
// each film's Stream video, from the ApnaMart campaign page (/campaign/apnamart)
const FILMS = [
  { label: "High Quality", video: "f7d99955fde4bd4fa2b020ebaf4f461f" },
  { label: "Hunting Discounts", video: "2a943c2a25a2f0e385e48fb2c78c5af5" },
  { label: "Huge Variety", video: "95a9e8494eedf78dc80f1f26247e94da" },
  { label: "Free Delivery by ApnaMart", video: "7fff47a3392285a788b5c09a3e0e67ed" },
  { label: "Quality Obsession and Inspection", video: "42d0d1564b3b5b27352749f7fab1f42e" },
];

// 05: the results, swatches alternating acid / lilac
const RESULTS = [
  { tag: "Organic views", val: "3.7M+", desc: "From ApnaMart\u2019s Social Media Pages" },
  { tag: "Organic shares", val: "17.8K+", desc: "From ApnaMart\u2019s Social Media Pages" },
  { tag: "In the CPM", val: "50% \u2193", desc: "As compared to their BAU Campaigns" },
  { tag: "In the completion rate", val: "2x \u2191", desc: "As compared to their BAU Campaigns" },
];

// the side rail flips light-on-dark over the results band
const DARK_SECTIONS = ["csp-sec-result"];

const SECTIONS = [
  { id: "csp-sec-hero", label: "ApnaMart" },
  { id: "csp-sec-context", label: "Context & Challenge" },
  { id: "csp-sec-customers", label: "Understanding Customers" },
  { id: "csp-sec-strategy", label: "Creative Strategy" },
  { id: "csp-sec-films", label: "Campaign" },
  { id: "csp-sec-result", label: "Result" },
  { id: "csp-sec-more", label: "More Stories" },
];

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
    <main className="csp csp--apna">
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
        <div className="csp-head">
          <h1 className="csp-h">{lines(d.title, "cap-br")}</h1>
          <p className="csp-note cap-note">{lines(d.caption)}</p>
        </div>

        <div className="cst-banner">
          <img fetchPriority="high"
            className="cst-bannerImg cst-bannerImg--full"
            src={d.image}
            alt={d.imageAlt}
          />
          <span className="cst-plate">
            <VidrowMark />
            <i aria-hidden="true" />
            <img className="cst-appLogo cap-logo" src={d.image2} alt={d.imageAlt2} />
          </span>
        </div>

        <div className="cst-meta cap-meta">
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
  "context": (d, ctx) => (
    <div className="csp-in">
        <section className="cst-problem cst-problem--reqs cap-context" id="csp-sec-context">
          <div className="cst-problemTop">
            <div>
              <div className="csp-eyebrow2">
                <span className="csp-eyebrow2-dot" aria-hidden="true" />
                <b>{lines(d.number)}</b>{lines(d.label)}</div>
              <h2 className="cst-secH">{lines(d.heading)}</h2>
            </div>
            <div className="cst-problemCopy">
              <p>{lines(d.text)}</p>
              <p>{lines(d.text2)}</p>
              <p>{lines(d.text3)}</p>
            </div>
          </div>

          <span className="cst-pmfCap cst-pmfCap--violet cap-cap">{lines(d.caption)}</span>
          <ol className="cst-reqs cap-reqs">
            {texts(d.constraints).map((r, i) => (
              <li className="cst-req" key={r}>
                <span className="cst-reqNum">{numOf(d.constraints?.[i], i)}</span>
                <p>{r}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
  ),
  "customers": (d, ctx) => (
    <div className="csp-in">
        <section className="cap-customers" id="csp-sec-customers">
          <div className="cst-problemTop">
            <div>
              <div className="csp-eyebrow2">
                <span className="csp-eyebrow2-dot" aria-hidden="true" />
                <b>{lines(d.number)}</b>{lines(d.label)}</div>
              <h2 className="cst-secH">{lines(d.heading)}</h2>
            </div>
            <p className="cst-problemCopy">{lines(d.text)}</p>
          </div>

          <ol className="cst-steps cap-obs">
            {items(d.observations, OBSERVATIONS, ["title","desc"]).map((o, i) => (
              <li className="cst-step cap-ob" key={o.title}>
                <span className="cst-stepNum">{numOf(d.observations?.[i], i)}</span>
                <h3 className="cap-obTitle">{o.title}</h3>
                <p className="cst-stepDesc">{o.desc}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
  ),
  "strategy": (d, ctx) => (
    <div className="csp-in">
        <section className="cap-strategy" id="csp-sec-strategy">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="cst-secH">{lines(d.heading)}</h2>

          <div className="cap-stratRow">
            <div>
              <p className="cap-stratIntro">{lines(d.caption)}</p>
              <ol className="cap-pillars">
                {texts(d.pillars).map((t, i) => (
                  <li key={t}>
                    <span className="cst-reqNum">{numOf(d.pillars?.[i], i)}</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div>
              <span className="cst-pmfCap cst-pmfCap--violet cap-chooseCap">{lines(d.caption2)}</span>
              <ol className="cap-choices">
                {items(d.scriptChoices, SCRIPT_CHOICES, ["title","desc"]).map((c, i) => (
                  <li key={c.desc}>
                    <span className="cst-reqNum">{numOf(d.scriptChoices?.[i], i)}</span>
                    {c.title && <b className="cap-choiceTitle">{c.title}</b>}
                    <p>{c.desc}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>
      </div>
  ),
  "films": (d, ctx) => (
    <div className="csp-in">
        <section className="cap-films" id="csp-sec-films">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="cst-secH">{lines(d.heading)}</h2>

          {/* each film plays here on the page, over it */}
          <FilmLightbox
            films={items(d.films, FILMS, ["label","video"])}
            className="cap-filmRow"
            tileClass="cap-film"
            shotClass="cap-filmShot"
            labelClass="cap-filmLabel"
          />
        </section>
      </div>
  ),
  "result": (d, ctx) => (
    <div className="cst-outputBand">
        <div className="csp-in">
          <section className="cst-output cap-result" id="csp-sec-result">
            <div className="csp-eyebrow2">
              <span className="csp-eyebrow2-dot" aria-hidden="true" />
              <b>{lines(d.number)}</b>{lines(d.label)}</div>
            <h2 className="cst-secH">{lines(d.heading)}</h2>

            <div className="cst-outStats">
              {items(d.results, RESULTS, ["tag","val","desc"]).map((r, i) => (
                <div className="cst-outStat" key={r.tag}>
                  <span className={`cst-outTag${i % 2 ? " cst-outTag--lilac" : ""}`}>{r.tag}</span>
                  <span className="cst-outVal">{r.val}</span>
                  <p className="cst-outDesc">{r.desc}</p>
                </div>
              ))}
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
