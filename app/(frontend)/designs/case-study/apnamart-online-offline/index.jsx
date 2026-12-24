// Case study design "apnamart-online-offline": the page's shell and its sections.
// Generated from app/(frontend)/case-study/apnamart-online-offline/page.js; every text, image,
// list and film in a section comes from the CMS (d), with today's content as
// the default (see ./content.js).
import { lines, items, films, texts } from "../../kit.jsx";
import Footer from "../../../components/Footer";
import SiteNav from "../../../components/SiteNav";
import CspSectionNav from "../../../components/CspSectionNav";
import { DeepDiveCards } from "../../../components/CaseStudies";
import { PlayFilm } from "../../../components/FilmLightbox";



const ASSETS = "/casestudy%20images/casestudy-apnamart-online";

// the films the awareness stills play, from the Fayda Uthaiye campaign page
// (/campaign/fayda-uthaao)
const AWARE_FILMS = [
  { video: "4d3a295d434093fb8744e26fb36e3b66", alt: "ApnaMart Fayda Uthaiye film 1" },
  { video: "b9bef7e9a05e8175bd43c6eddd74a664", alt: "ApnaMart Fayda Uthaiye film 2" },
  { video: "e43b93aa9f90f9faf8992f181cc0ae87", alt: "ApnaMart Fayda Uthaiye film 5" },
];

const SECTIONS = [
  { id: "csp-sec-hero", label: "Overview" },
  { id: "csp-sec-problem", label: "Problem Statement" },
  { id: "csp-sec-strategy", label: "Strategy" },
  { id: "csp-sec-phases", label: "The Phases" },
  { id: "csp-sec-phase1", label: "Phase 1" },
  { id: "csp-sec-phase2", label: "Phase 2" },
  { id: "csp-sec-phase3", label: "Phase 3" },
  { id: "csp-sec-results", label: "Results" },
  { id: "csp-sec-more", label: "More Stories" },
];

const END_GOALS = [
  "Awareness of its online presence",
  "Adoption rate of the online delivery service",
  "Increase total number of app downloads",
];

const CITY_FACTORS = [
  "We needed good penetration of ApnaMart. Many cities checked this requirement",
  "The coverage of the stores should be at least 80% of the city’s population.",
  "The city should be in the top performing cities where ApnaMart stores are available",
];





const PHASE_3_COMMS = [
  "The story revolved around the decision-making lady of a middle class house in 3 scenarios - interacting with her maid, her husband and her child. These are seen by every customer of ApnaMart and, hence, made the videos relatable for them.",
  "The scripts were quirky and the story was written to be fun-to-watch just like any content on TV or social media",
];

const RESULT_AFTER = [
  "Performance Ads",
  "Awareness Ads",
  "Billboards",
  "Newspapers",
  "Transit Ads",
  "Pamphlets",
];

function VidrowMark() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path fill="#0B0B0D" d="M0 0 H40 V40 H26.667 V26.667 H13.333 V13.333 H0 Z" />
    </svg>
  );
}

function Eyebrow({ n, children }) {
  return (
    <div className="cao-eyebrow">
      <span className="cao-eyebrowDot" aria-hidden="true" />
      <b>{n}</b>
      <span>{children}</span>
    </div>
  );
}

// a numbered chip with the copy sitting beside it, on a hairline
function ChipList({ items }) {
  return (
    <ul className="cao-list">
      {items.map((t, i) => (
        <li className="cao-listRow" key={`${t}-${i}`}>
          <span className="cao-chip">{`0${i + 1}`}</span>
          <p>{t}</p>
        </li>
      ))}
    </ul>
  );
}

// a list in rows of two (the channel chips)
const pairs = (list) => {
  const a = Array.isArray(list) ? list.filter(Boolean) : [];
  const out = [];
  for (let i = 0; i < a.length; i += 2) out.push(a.slice(i, i + 2));
  return out;
};

function DesignExec({ d }) {
  return (
    <div className="cao-de">
      <div className="cao-deBlock">
        <h3 className="cao-tag">{lines(d.designLabel)}</h3>
        <ChipList items={Array.isArray(d.designing) ? d.designing : []} />
      </div>
      <div className="cao-deBlock">
        <h3 className="cao-tag">{lines(d.execLabel)}</h3>
        <ChipList items={Array.isArray(d.execution) ? d.execution : []} />
      </div>
    </div>
  );
}

export function Shell({ children, rail }) {
  return (
    <>
      <main className="csp csp--seekho cao">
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
          <div className="csk-top">
            <h1 className="cst-h">{lines(d.title)}</h1>
            <p className="csk-note cao-note">{lines(d.text)}</p>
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
          <section className="cao-sec" id="csp-sec-problem">
            <div className="cao-head">
              <div className="cao-headL">
                <Eyebrow n="01">{lines(d.text)}</Eyebrow>
                <h2 className="cao-h">{lines(d.heading)}</h2>
              </div>
              <div className="cao-headR">
                <p>{lines(d.text2)}</p>
                <p>{lines(d.text3)}</p>
              </div>
            </div>

            <p className="cao-label">{lines(d.label)}</p>
            <div className="cao-goals">
              {texts(d.endGoals).map((g, i) => (
                <div className="cao-goal" key={g}>
                  <span className="cao-chip">{`0${i + 1}`}</span>
                  <p>{g}</p>
                </div>
              ))}
            </div>

            <p className="cao-callout">{lines(d.text4)}</p>
          </section>
        </div>
  ),
  "strategy": (d, ctx) => (
    <div className="csp-in">
          <section className="cao-sec" id="csp-sec-strategy">
            <Eyebrow n="02">{lines(d.text)}</Eyebrow>
            <h2 className="cao-h cao-h--wide">{lines(d.heading)}</h2>

            <div className="cao-cols">
              <div className="cao-col">
                <p className="cao-body">{lines(d.text2)}</p>
                <p className="cao-body">{lines(d.text3)}</p>
                <ChipList items={texts(d.cityFactors)} />
                <p className="cao-callout cao-callout--sm">{lines(d.text4)}</p>
              </div>

              <div className="cao-col">
                <p className="cao-body">{lines(d.text5)}</p>
                <p className="cao-label">{lines(d.label)}</p>
                <div className="cao-chips">
                  {pairs(d.channels).map((row, r) => (
                    <div className="cao-chipsRow" key={r}>
                      {row.map((c, k) => (
                        <span className="cao-yChip" key={`${c}-${k}`}>
                          {c}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
  ),
  "phases": (d, ctx) => (
    <div className="csp-in">
          <section className="cao-sec" id="csp-sec-phases">
            <div className="cao-head">
              <div className="cao-headL">
                <Eyebrow n="03">{lines(d.text)}</Eyebrow>
                <h2 className="cao-h">{lines(d.heading)}</h2>
              </div>
              <div className="cao-headR">
                <p>{lines(d.text2)}</p>
                <p>{lines(d.text3)}</p>
              </div>
            </div>

            <div className="cao-phases">
              {(() => {
                // number and label count by themselves unless typed; the
                // highlighted phase is the one ticked, or the last one
                const rows = Array.isArray(d.phases) ? d.phases : [];
                const txt = (v) => (typeof v === "string" ? v.trim() : "");
                const anyHi = rows.some((r) => r?.hi);
                return rows.map((r, i) => {
                  const hi = anyHi ? !!r?.hi : i === rows.length - 1;
                  return (
                    <div className="cao-phaseWrap" key={i}>
                      <div className={`cao-phase${hi ? " hi" : ""}`}>
                        <span className="cao-phaseLabel">{txt(r?.label) || `Phase ${i + 1}`}</span>
                        <b>{txt(r?.num) || String(i + 1).padStart(2, "0")}</b>
                        <p>{r?.title}</p>
                      </div>
                      {i < rows.length - 1 && (
                        <span className="cao-phaseArrow" aria-hidden="true">
                          &rarr;
                        </span>
                      )}
                    </div>
                  );
                });
              })()}
            </div>
          </section>
        </div>
  ),
  "phase1": (d, ctx) => (
    <div className="csp-in">
          <section className="cao-sec" id="csp-sec-phase1">
            <div className="cao-head">
              <div className="cao-headL">
                <Eyebrow n="04">{lines(d.text)}</Eyebrow>
                <h2 className="cao-h">{lines(d.heading)}</h2>
              </div>
              <div className="cao-headR">
                <p>{lines(d.text2)}</p>
                <p>{lines(d.text3)}</p>
              </div>
            </div>

            <div className="cao-split">
              <DesignExec d={d} />

              <div className="cao-assets">
                <figure className="cao-fig">
                  <div className="cao-pamRow">
                    <img src={d.image} alt={d.imageAlt} loading="lazy" />
                    <img src={d.image2} alt={d.imageAlt2} loading="lazy" />
                    <img src={d.image3} alt={d.imageAlt3} loading="lazy" />
                  </div>
                  <figcaption>{lines(d.caption)}</figcaption>
                </figure>
                <figure className="cao-fig">
                  <div className="cao-totoRow">
                    <img src={d.image4} alt={d.imageAlt4} loading="lazy" />
                    <img src={d.image5} alt={d.imageAlt5} loading="lazy" />
                  </div>
                  <figcaption>{lines(d.caption2)}</figcaption>
                </figure>
              </div>
            </div>
          </section>
        </div>
  ),
  "phase2": (d, ctx) => (
    <div className="csp-in">
          <section className="cao-sec" id="csp-sec-phase2">
            <div className="cao-head">
              <div className="cao-headL">
                <Eyebrow n="05">{lines(d.text)}</Eyebrow>
                <h2 className="cao-h">{lines(d.heading)}</h2>
              </div>
              <div className="cao-headR">
                <p>{lines(d.text2)}</p>
                <p>{lines(d.text3)}</p>
              </div>
            </div>

            <div className="cao-split">
              <DesignExec d={d} />

              <div className="cao-assets cao-assets--row">
                <figure className="cao-fig">
                  <img className="cao-bill" src={d.image} alt={d.imageAlt} loading="lazy" />
                  <figcaption>{lines(d.caption)}</figcaption>
                </figure>
                <figure className="cao-fig">
                  <div className="cao-newsCol">
                    <img src={d.image2} alt={d.imageAlt2} loading="lazy" />
                    <img src={d.image3} alt={d.imageAlt3} loading="lazy" />
                  </div>
                  <figcaption>{lines(d.caption2)}</figcaption>
                </figure>
              </div>
            </div>
          </section>
        </div>
  ),
  "phase3": (d, ctx) => (
    <div className="csp-in">
          <section className="cao-sec cao-dark" id="csp-sec-phase3">
            <Eyebrow n="06">{lines(d.text)}</Eyebrow>
            <h2 className="cao-h">{lines(d.heading)}</h2>
            <p className="cao-darkIntro">{lines(d.text2)}</p>

            <p className="cao-label cao-label--acid">{lines(d.label)}</p>
            <ChipList items={texts(d.phase3Comms)} />

            <div className="cao-aware">
              {/* the original stills (their play mark is part of the image);
                  each plays a Fayda Uthaiye film over the page */}
              {films(d.awareFilms).filter((f) => f.video).map((f, i) => (
                <PlayFilm className="cao-awareShot" video={f.video} label={f.alt} tall key={f.video}>
                  <img
                    src={`${ASSETS}/aware-${i + 1}.webp`}
                    alt={`ApnaMart digital awareness video, scene ${i + 1}`}
                    loading="lazy"
                  />
                </PlayFilm>
              ))}
            </div>
          </section>
        </div>
  ),
  "results": (d, ctx) => (
    <div className="csp-in">
          <section className="cao-sec" id="csp-sec-results">
            <Eyebrow n="07">{lines(d.text)}</Eyebrow>
            <h2 className="cao-h cao-h--results">{lines(d.heading)}</h2>

            <div className="cao-results">
              <div className="cao-resultsCopy">
                <p>{lines(d.text2)}</p>
                <p>{lines(d.text3)}</p>
                <p>{lines(d.text4)}</p>
                <p>{lines(d.text5)}</p>
              </div>

              <div className="cao-resultsSide">
                <div className="cao-stat">
                  <span className="cao-statLabel">{lines(d.label)}</span>
                  <b>{lines(d.bold)}</b>
                  <span className="cao-statSub">{lines(d.number)}</span>
                  <span className="cao-statNote">{lines(d.number2)}</span>
                </div>

                <p className="cao-label cao-label--sm">{lines(d.label2)}</p>
                <div className="cao-ba">
                  <div className="cao-baCol">
                    <h3>{lines(d.subheading)}</h3>
                    <ul>
                      <li>{lines(d.item)}</li>
                    </ul>
                  </div>
                  <div className="cao-baCol cao-baCol--after">
                    <h3>{lines(d.subheading2)}</h3>
                    <ul>
                      {(d.resultAfter || []).map((c) => (
                        <li key={c}>{c}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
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
