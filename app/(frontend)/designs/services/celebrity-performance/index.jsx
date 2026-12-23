// Service page design "celebrity-performance": the page's shell and its sections.
// Generated from app/(frontend)/services/celebrity-performance/page.js; every text, image,
// list and film in a section comes from the CMS (d), with today's content as
// the default (see ./content.js).
import { lines, items, films, texts } from "../../kit.jsx";
import SiteNav from "../../../components/SiteNav";
import Footer from "../../../components/Footer";
import TagMark from "../../../components/TagMark";
import BcMotion from "../../../components/BcMotion";
import CpFaces from "../../../components/CpFaces";
import CpPhone from "../../../components/CpPhone";
import "./cp-phone.css";



// photos from the Celebrity Performance design
const CPI = "/services/celebrity-performance/";

// `size` evens out the logos whose letters fill more or less of their box;
// brands with no logo file yet are set as a wordmark
const BRANDS = [
  { name: "Jar", logo: "/partnership/jar.svg" },
  { name: "Navo" },
  { name: "GoodScore", logo: "/partnership/goodscore.svg", size: 0.8 },
  { name: "PlatinumRx", logo: "/partnership/platinumRx.svg", size: 1.1 },
  { name: "Seekho", logo: "/partnership/seekho.svg", size: 1.25 },
  { name: "CuriousJr" },
  { name: "Oolka", logo: "/partnership/OOLKA.svg", size: 1.3 },
];

const BRAND_FILM = [
  "One hero film, made for awareness",
  "Builds trust and brings CAC down over time",
  "Doesn\u2019t drive quick conversions on its own",
];

const PERFORMANCE_AD = [
  "Unlocks premium audiences that were sceptical before",
  "Cuts CAC while spends scale up",
  "Builds lasting trust, so acquired users retain better",
  "Every hook launched, measured and cut on data, like any other ad",
];

// the performance ad strip: four hooks with the same face, one lit at a time
const HOOKS = [
  { src: `${CPI}oolka-jimmy-shergill-1.webp`, label: "Hook 1" },
  { src: `${CPI}curiousjr-shailesh-lodha-3.webp`, label: "Hook 2" },
  { src: `${CPI}seekho-mandar-1.webp`, label: "Hook 3" },
  { src: `${CPI}platinumrx-anup-soni-3.webp`, label: "Hook 4" },
];

// "A Known Face Stops the Scroll": four results, the 2nd and 4th raised
const PROOF = [
  { value: "+55%", label: "hook rate vs non-celebrity ads", source: "PW CuriousJr \u00d7 Shailesh Lodha", corner: { w: 2, h: 2, cells: [[1, 0], [0, 1], [1, 1]] } },
  { value: "+27%", label: "completion rate", source: "GoodScore \u00d7 Anup Soni", raised: true, corner: { w: 3, h: 2, cells: [[1, 0], [0, 1], [1, 1], [2, 1]] } },
  { value: "2.2", unit: "x", label: "click-through rate on Google vs non-celebrity assets", source: "GoodScore", corner: { w: 2, h: 2, cells: [[0, 0], [0, 1], [1, 1]] } },
  { value: "4 of 5", label: "top Google assets by investment were celebrity cuts", source: "GoodScore", raised: true, corner: { w: 2, h: 2, cells: [[0, 0], [1, 0], [0, 1], [1, 1]] } },
];

// "Our Network": six of the faces, each with the campaign we made with them
const FACES = [
  { name: "Anupam Kher", work: "PlatinumRx \u2013 Smart Choice", src: `${CPI}anupam.webp`, href: "/campaign/platinumrx-anupam-kher" },
  { name: "Jimmy Shergill", work: "Oolka \u2013 Credit Score Badhao", src: `${CPI}jimmy.webp`, href: "/campaign/oolka-jimmy-shergill" },
  { name: "Mandar Chandwadkar", work: "Seekho \u2013 Kuchh Naya Seekho", src: `${CPI}mandar.webp`, href: "/campaign/seekho-mandar-chandwadkar" },
  { name: "Naveen Kasturia", work: "Seekho \u2013 Seekhega India", src: `${CPI}naveen.webp`, href: "/campaign/seekho-naveen-kasturia" },
  { name: "Shailesh Lodha", work: "PhysicsWallah \u2013 Ratta Nahi Padhai", src: `${CPI}shailesh.webp`, href: "/campaign/curiousjr-shailesh-lodha" },
  { name: "Anup Soni", work: "PlatinumRx \u2013 Aapki Mehnat Ki Kamai", src: `${CPI}anupsoni.webp`, href: "/campaign/platinumrx-anup-soni" },
];
const FACE_CORNERS = [
  { w: 2, h: 2, cells: [[1, 0], [0, 1], [1, 1]] },
  { w: 2, h: 2, cells: [[1, 0], [0, 1], [1, 1]] },
  { w: 2, h: 2, cells: [[1, 0], [0, 1], [1, 1]] },
];

// "Is It Right for You?": the three signals, each with its little chart
const SIGNALS = [
  { key: "cac", text: "When UGC isn\u2019t unlocking new audiences or converting skeptical ones" },
  { key: "scale", text: "You plan to scale ad spend by 25%+ in the next 3 months" },
  { key: "spend", text: "Monthly ad spend is \u20b950L+" },
];

function Block({ dark, k }) {
  return <i className={dark ? "is-dark" : undefined} style={{ "--k": k }} />;
}

// CAC flat while UGC runs, then climbing as spend grows
const cw = (v, fallback) => (typeof v === "string" && v.trim() ? v : fallback);

function CacChart({ d = {} }) {
  const cols = [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0, 1], [1, 1, 1, 1], [1, 1, 1, 1, 1, 1]];
  let k = 0;
  return (
    <span className="cpr-chart cpr-chart--cac">
      <small className="cpr-axisY">{cw(d.cacAxisY, "CAC ↑")}</small>
      <span className="cpr-cols">
        {cols.map((col, c) => (
          <span className="cpr-col" key={c}>
            {col.map((d, r) => <Block key={r} dark={d} k={k++} />)}
          </span>
        ))}
      </span>
      <small className="cpr-axisX">{cw(d.cacAxisX, "Spend →")}</small>
    </span>
  );
}

// spend now against spend in three months, a quarter up
function ScaleChart({ d = {} }) {
  return (
    <span className="cpr-chart cpr-chart--scale">
      <span className="cpr-stacks">
        <span className="cpr-stack">
          <span className="cpr-bars">
            {[0, 1, 2, 3].map((r) => <Block key={r} k={r} />)}
          </span>
          <small>{cw(d.scaleNow, "Now")}</small>
        </span>
        <span className="cpr-stack">
          <span className="cpr-bars">
            {[0, 1, 2, 3, 4].map((r) => <Block key={r} dark k={4 + r} />)}
            <b className="cpr-jump">{cw(d.scaleJump, "+25%")}</b>
          </span>
          <small>{cw(d.scaleLater, "In 3 months")}</small>
        </span>
      </span>
    </span>
  );
}

// monthly spend: past the line at 50 lakh
function SpendChart({ d = {} }) {
  let k = 0;
  return (
    <span className="cpr-chart cpr-chart--spend">
      <span className="cpr-blocks">
        {[0, 1, 2].flatMap((r) =>
          Array.from({ length: 12 }, (_, c) => <Block key={`${r}-${c}`} dark={c >= 8} k={c >= 8 ? k++ : 0} />)
        )}
        <b className="cpr-line">
          <span>{cw(d.spendLine, "₹50L+")}</span>
        </b>
      </span>
      <small className="cpr-axisX">{cw(d.spendAxis, "Monthly ad spend →")}</small>
    </span>
  );
}

const CHARTS = { cac: CacChart, scale: ScaleChart, spend: SpendChart };

function Check() {
  return (
    <span className="cpr-check" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
    </span>
  );
}

// "The Script": what a celebrity performance ad is built from
const SCRIPT = [
  { name: ["Winning", "communication"], note: "The message your ad account has already proven, pulled out in the audit." },
  { name: ["On-screen", "persona"], note: "The character your audience already knows the celebrity as." },
  { name: ["Performance", "script"], note: "Hook, story, product, trust signal and CTA, with three hooks on every script." },
];

// "Results": four case studies, with the cut-outs and colours of their cards
const RESULTS = [
  {
    kind: "gs",
    title: "GoodScore \u00d7 Anup Soni",
    logo: "/partnership/goodscore.svg",
    logoAlt: "GoodScore",
    img: `${CPI}cs-goodscore.webp`,
    stat: "\u221215%",
    body: "Cost per conversion on Meta vs the rest of the account, with 41% cheaper installs and spend scaled 50X in 90 days.",
    href: "/case-study/goodscore",
  },
  {
    kind: "cl",
    title: "PW CuriousJr \u00d7 Shailesh Lodha",
    logo: "/deep%20drives/curious%20jr.webp",
    logoAlt: "CuriousJr",
    img: `${CPI}cs-shailesh.webp`,
    stat: "\u221222%",
    body: "Cost per enrolment vs the rest of the video ads. 27% of spend brought in 32% of enrolments.",
    href: "/case-study/curiousjr-shailesh-lodha",
  },
  {
    kind: "se",
    title: "Seekho \u00d7 Mandar Chandwadkar",
    logo: "/deepdrive-new/seekho-logo.webp",
    logoAlt: "Seekho",
    img: `${CPI}cs-mandar.webp`,
    stat: "\u221223%",
    body: "CAC, with 9 weeks of high performance and new audiences in Gujarat, Maharashtra and Madhya Pradesh.",
    href: "/case-study/seekho",
  },
  {
    kind: "px",
    title: "PlatinumRx \u00d7 3 celebrities",
    logo: "/deepdrive-new/logos/platinumrx.webp",
    logoAlt: "PlatinumRx",
    img: `${CPI}cs-anupam.webp`,
    stat: "3X",
    body: "Growth in 3 months with Anupam Kher, Anup Soni and Mandar Chandwadkar alongside UGC, on one CAC target.",
    href: "/case-study/platinumrx",
  },
];

function Step() {
  return (
    <svg viewBox="10 10 20 20" aria-hidden="true">
      <path d="M10 10 H30 V30 H23.333 V23.333 H16.667 V16.667 H10 Z" />
    </svg>
  );
}

function Corner({ corner }) {
  return (
    <svg
      className="bc-corner"
      aria-hidden="true"
      viewBox={`0 0 ${corner.w} ${corner.h}`}
      style={{ width: `calc(${corner.w} * var(--bc-u))` }}
      shapeRendering="crispEdges"
    >
      {corner.cells.map(([c, r], k) => (
        <rect key={`${c}-${r}`} x={c} y={r} width="1.01" height="1.01" style={{ "--k": k, "--cx": corner.w - 1 - c }} />
      ))}
    </svg>
  );
}

// the footer's closing pitch on this page
const FOOTER_CTA = {
  title: ["Find the Face That", "Brings Your CAC", "Down."],
  body: "Share view access to your ad account. We\u2019ll pull out your winning communication and shortlist the faces your audience is most likely to trust.",
  primary: { label: "Find your face", href: "/contact" },
  secondary: { label: "See celebrity work", short: "See work", href: "/work" },
};

export function Shell({ children, rail }) {
  return (
    <>
      <header className="hx-bar hx-bar--page">
        <SiteNav logoHref="/" />
      </header>
      <div className="hx-bar-gap" aria-hidden="true" />

      <main className="bc mb cp">
        {children}
      </main>

      <BcMotion />
      <CpPhone />
      <Footer cta={FOOTER_CTA} />
    </>
  );
}

export const render = {
  "bc-hero": (d, ctx) => (
    <section className="bc-hero">
          <div className="bc-heroIn mb-heroIn">
            <div className="bc-copy">
              <div className="ab-tagwrap">
                <span className="ab-tag">{lines(d.label)}</span>
                <TagMark />
              </div>
              <h1 className="bc-h mb-h cp-h">{lines(d.title, "bc-br")}</h1>
              <p className="bc-sub mb-sub cp-sub">{lines(d.text)}</p>
              <div className="mb-ctas">
                <a className="csl-cta bc-cta mb-cta" href={d.link}>
                  <span>{lines(d.text2)}</span>
                  <span className="csl-ctaIcon">
                    <Step />
                  </span>
                </a>
                <a className="csl-cta bc-cta mb-cta mb-cta--ghost" href={d.link2}>
                  <span data-short="See work">{lines(d.text3)}</span>
                  <span className="csl-ctaIcon">
                    <Step />
                  </span>
                </a>
              </div>
            </div>

            <div className="bc-wall mb-wall cp-wall">
              <div className="bc-tile mb-tile cp-shot" style={{ "--i": 0 }}>
                <img src={d.image} alt={d.imageAlt} />
                <span className="cp-chip">{lines(d.text4)}</span>
              </div>

              <div className="bc-tile mb-tile cp-test" style={{ "--i": 1 }} aria-label="AI face test on the same script: face B wins">
                <span className="cp-testHead">{lines(d.text5)}</span>
                <ul aria-hidden="true">
                  <li style={{ "--w": "38%", "--k": 0 }}>
                    <b>{lines(d.bold)}</b>
                    <i />
                  </li>
                  <li className="is-win" style={{ "--w": "84%", "--k": 1 }}>
                    <b>{lines(d.bold2)}</b>
                    <i />
                  </li>
                  <li style={{ "--w": "28%", "--k": 2 }}>
                    <b>{lines(d.bold3)}</b>
                    <i />
                  </li>
                </ul>
                <span className="cp-win">{lines(d.text6)}</span>
              </div>

              <div className="bc-tile bc-stat bc-stat--violet" style={{ "--i": 2 }}>
                <strong data-count="1050">{lines(d.bold4)}</strong>
                <span>{lines(d.text7)}</span>
              </div>

              <div className="bc-tile bc-stat bc-stat--acid" style={{ "--i": 3 }}>
                <strong data-count="1110">{lines(d.bold5)}</strong>
                <span>{lines(d.text8)}</span>
              </div>

              <div className="bc-tile mb-tile cp-shot" style={{ "--i": 4 }}>
                <img src={d.image2} alt={d.imageAlt2} />
                <span className="cp-chip cp-chip--live">{lines(d.text9)}</span>
              </div>

              <div className="bc-tile bc-stat bc-stat--ink cp-ai" style={{ "--i": 5 }}>
                <strong>{lines(d.bold6)}</strong>
                <span>{lines(d.text10)}</span>
              </div>

              <div className="bc-tile mb-tile cp-shot" style={{ "--i": 6 }}>
                <img src={d.image3} alt={d.imageAlt3} loading="lazy" />
              </div>

              <div className="bc-tile bc-stat bc-stat--ink" style={{ "--i": 7 }}>
                <strong data-count="1250">{lines(d.bold7)}</strong>
                <span>{lines(d.text11)}</span>
              </div>

              <div className="bc-tile mb-tile cp-shot" style={{ "--i": 8 }}>
                <img src={d.image4} alt={d.imageAlt4} loading="lazy" />
                <span className="cp-chip">{lines(d.text12)}</span>
              </div>
            </div>
          </div>
        </section>
  ),
  "bc-brands": (d, ctx) => (
    <section className="bc-brands cp-brands" aria-label="Brands we make celebrity performance ads for">
          <p className="bc-brandsLabel" data-rv="">{lines(d.label)}</p>
          <div className="bc-marq" data-rv="" style={{ "--d": 100 }}>
            {/* four runs of the logos: the track slides by half, so it loops */}
            <ul className="bc-logos bc-marqTrack">
              {[0, 1, 2, 3].flatMap((run) =>
                items(d.brands, BRANDS, ["name","logo"]).map((b) => (
                  <li key={`${run}-${b.name}`} aria-hidden={run > 0 || undefined}>
                    {b.logo ? (
                      <img
                        src={b.logo}
                        alt={run > 0 ? "" : b.name}
                        loading="lazy"
                        style={b.size ? { "--logo-size": b.size } : undefined}
                      />
                    ) : (
                      <span className="cp-word">{b.name}</span>
                    )}
                  </li>
                ))
              )}
            </ul>
          </div>
        </section>
  ),
  "why-it-works": (d, ctx) => (
    <section className="cp-why" id="why-it-works">
          <div className="cp-whyIn">
            <div className="mb-chHead">
              <div>
                <div className="ab-tagwrap" data-rv="">
                  <span className="ab-tag">{lines(d.label)}</span>
                  <TagMark />
                </div>
                <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>{lines(d.heading, "bc-br")}</h2>
              </div>
              <p className="mb-chSub" data-rv="" style={{ "--d": 160 }}>{lines(d.text)}</p>
            </div>

            <div className="cp-vs">
              <article className="cp-card cp-card--film" data-rv="">
                <div className="cp-film">
                  <img src={d.image} alt={d.imageAlt} loading="lazy" />
                  <span className="cp-play" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M8 5.5v13l10.5-6.5z" />
                    </svg>
                  </span>
                  <span className="cp-progress" aria-hidden="true">
                    <i />
                  </span>
                </div>
                <p className="cp-kicker">{lines(d.label2)}</p>
                <h3>{lines(d.subheading)}</h3>
                <ul className="cp-points">
                  {texts(d.brandFilm).map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <a className="cp-link" href={d.link}>{lines(d.button)}{" "}<Step />
                </a>
              </article>

              <article className="cp-card cp-card--ad" data-rv="" style={{ "--d": 120 }}>
                <div className="cp-hooks" aria-hidden="true">
                  {items(d.hooks, HOOKS, ["src","label"]).map((h, k) => (
                    <span className="cp-hook" key={h.label} style={{ "--k": k }}>
                      <img src={h.src} alt={d.imageAlt2} loading="lazy" />
                      <em>{h.label}</em>
                    </span>
                  ))}
                </div>
                <p className="cp-kicker">{lines(d.label3)}</p>
                <h3>{lines(d.subheading2)}</h3>
                <ul className="cp-points">
                  {texts(d.performanceAd).map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <Corner corner={{ w: 2, h: 2, cells: [[1, 0], [0, 1], [1, 1]] }} />
              </article>
            </div>
          </div>
        </section>
  ),
  "cpk-h": (d, ctx) => (
    <section className="cpk" aria-labelledby="cpk-h">
          <div className="cpk-in">
            <h2 className="cpk-h" id="cpk-h" data-rv="">{lines(d.heading)}</h2>
            <div className="cpk-grid">
              {items(d.proof, PROOF, ["value","label","source","unit"]).map((p, i) => (
                <article className={`cpk-card${p.raised ? " is-raised" : ""}`} key={p.label} data-rv="" style={{ "--d": i * 90 }}>
                  <strong>
                    {p.value}
                    {p.unit && <small>{p.unit}</small>}
                  </strong>
                  <p>{p.label}</p>
                  <span className="cpk-src">{p.source}</span>
                  <Corner corner={p.corner} />
                </article>
              ))}
            </div>
          </div>
        </section>
  ),
  "our-network": (d, ctx) => (
    <section className="cpn" id="our-network">
          <div className="cpn-in">
            <div className="mb-chHead">
              <div>
                <div className="ab-tagwrap" data-rv="">
                  <span className="ab-tag">{lines(d.label)}</span>
                  <TagMark />
                </div>
                <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>{lines(d.heading, "bc-br")}</h2>
              </div>
              <p className="mb-chSub" data-rv="" style={{ "--d": 160 }}>{lines(d.text)}</p>
            </div>
            <div className="cpn-grid">
              {items(d.faces, FACES, ["name","work","src","href"]).map((f, i) => (
                <a className="cpn-card" href={f.href} key={f.name} data-rv="" style={{ "--d": (i % 3) * 90 }}>
                  <span className="cpn-shot">
                    <img src={f.src} alt={f.name} loading="lazy" />
                  </span>
                  <span className="cpn-body">
                    <h3>{f.name}</h3>
                    <span className="cpn-work">{f.work}</span>
                    <span className="cpn-link">{lines(d.button)}{" "}<Step />
                    </span>
                  </span>
                  <Corner corner={FACE_CORNERS[i % 3]} />
                </a>
              ))}
            </div>
          </div>
        </section>
  ),
  "is-it-right": (d, ctx) => (
    <section className="cpr" id="is-it-right">
          <div className="cpr-in">
            <div className="mb-chHead">
              <div>
                <div className="ab-tagwrap" data-rv="">
                  <span className="ab-tag">{lines(d.label)}</span>
                  <TagMark />
                </div>
                <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>{lines(d.heading, "bc-br")}</h2>
              </div>
              <p className="mb-chSub" data-rv="" style={{ "--d": 160 }}>{lines(d.text)}</p>
            </div>
            <div className="cpr-grid">
              {items(d.signals, SIGNALS, ["text"]).map((sg, i) => {
                const Chart = CHARTS[sg.key];
                return (
                  <article className="cpr-card" key={sg.key} data-rv="" style={{ "--d": i * 90 }}>
                    <div className="cpr-art" aria-hidden="true">
                      <Chart d={d} />
                    </div>
                    <p className="cpr-text">
                      <Check />
                      {sg.text}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
  ),
  "face-testing": (d, ctx) => (
    <section className="cpf" id="face-testing">
          <CpFaces d={d} />
        </section>
  ),
  "the-script": (d, ctx) => (
    <section className="cps" id="the-script">
          <div className="cps-in">
            <div className="ab-tagwrap" data-rv="">
              <span className="ab-tag">{lines(d.label)}</span>
              <TagMark />
            </div>
            <h2 className="smi-h cps-h" data-rv="" style={{ "--d": 80 }}>{lines(d.heading, "bc-br")}</h2>
            <div className="smi-eq bc-eq cps-eq" data-rv="">
              {items(d.script, SCRIPT, ["name","note"]).flatMap((b, i) => [
                <div className="smi-box cps-box" key={b.note}>
                  <h3>
                    {b.name[0]}{" "}
                    <br />
                    {b.name[1]}
                  </h3>
                  <p>{b.note}</p>
                </div>,
                <span className="smi-op" aria-hidden="true" key={`op${i}`}>
                  {i < 2 ? "+" : "="}
                </span>,
              ])}
              <div className="smi-box smi-box--acid cps-box">
                <h3>{lines(d.subheading)}</h3>
                <p>{lines(d.text)}</p>
              </div>
            </div>
          </div>
        </section>
  ),
  "results": (d, ctx) => (
    <section className="cpx" id="results">
          <div className="cpx-in">
            <div className="mb-chHead">
              <div>
                <div className="ab-tagwrap" data-rv="">
                  <span className="ab-tag">{lines(d.label)}</span>
                  <TagMark />
                </div>
                <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>{lines(d.heading)}</h2>
              </div>
              <p className="mb-chSub" data-rv="" style={{ "--d": 160 }}>{lines(d.text)}</p>
            </div>
            <div className="mb-res cpx-res">
              {items(d.results, RESULTS, ["title","logo","logoAlt","img","stat","body","href"]).map((r, i) => (
                <a key={r.kind} className={`mb-resCard mb-resCard--${r.kind}`} href={r.href} data-rv="" style={{ "--d": i * 90 }}>
                  <span className="mb-resShot">
                    <img className="mb-resLogo" src={r.logo} alt={r.logoAlt} loading="lazy" />
                    <img className="mb-resImg" src={r.img} alt={d.imageAlt} loading="lazy" />
                    <strong className="mb-resStat" data-count={i * 90}>{r.stat}</strong>
                  </span>
                  <span className="mb-resBody">
                    <h3>
                      {r.title.includes("\u00d7") ? (
                        <>
                          {r.title.slice(0, r.title.indexOf("\u00d7"))}
                          <span>{r.title.slice(r.title.indexOf("\u00d7"))}</span>
                        </>
                      ) : (
                        r.title
                      )}
                    </h3>
                    <p>{r.body}</p>
                    <span className="mb-resLink">{lines(d.button)}{" "}<Step />
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
  ),
};
