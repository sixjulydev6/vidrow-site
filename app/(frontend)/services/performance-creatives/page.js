import SiteNav from "../../components/SiteNav";
import Footer from "../../components/Footer";
import TagMark from "../../components/TagMark";
import BcMotion from "../../components/BcMotion";
import PfcEngine from "../../components/PfcEngine";
import PfcApproach from "../../components/PfcApproach";
import PfcLoop from "../../components/PfcLoop";
import PfcFormats from "../../components/PfcFormats";
import "./performance-creatives.css";
import "./pfc-phone.css";
import PfcPhone from "../../components/PfcPhone";

export const metadata = {
  title: "Performance Creatives | Vidrow",
  description:
    "Research-led scripts, weekly batches and UGC, AI and celebrity-led ad formats for every market, trained on \u20B91,000 Cr+ of ad spend.",
};

const BRANDS = [
  { name: "Jar", logo: "/partnership/jar.svg" },
  { name: "CuriousJr", logo: "/testimonial-logos/casestudy-logo-1.webp" },
  { name: "Helium", logo: "/partnership/helium.svg" },
  { name: "GoodScore", logo: "/partnership/goodscore.svg" },
  { name: "PlatinumRx", logo: "/partnership/platinumRx.svg" },
  { name: "Seekho", logo: "/partnership/seekho.svg" },
  { name: "Pice", logo: "/partnership/pice.svg" },
  { name: "GoCredit", logo: "/partnership/gocredit-mono.svg" },
];

// the A/B test tile: three hooks on one body, and how far each one got
const HOOKS = [
  { name: "H1", score: "45%" },
  { name: "H2", score: "89%", win: true },
  { name: "H3", score: "30%" },
];

// each card's yellow block in its bottom-right corner: a grid of w x h units
// and the filled [col, row] cells
const FORMATS = [
  {
    name: "UGC Ads",
    line: "Creator-style ads \u00B7 Real people, real places",
    points: [
      "Direct to camera, street interviews, skits, podcasts and notebook explainers",
      "Reach beyond any one creator\u2019s follower base",
      "Three hooks on every script",
    ],
    link: { label: "See examples", href: "#examples" },
    corner: { w: 3, h: 2, cells: [[1, 0], [2, 0], [0, 1], [1, 1], [2, 1]] },
  },
  {
    name: "AI Ads",
    line: "AI-native formats \u00B7 Repeatable at scale",
    points: [
      "30% of our performing ads are now AI formats",
      "Scenes a UGC shoot can\u2019t give you: AI stories, interviews, podcasts and FOMO ads",
      "AI and POV videos test hooks and USPs before a shoot",
    ],
    link: { label: "See examples", href: "#examples" },
    corner: { w: 2, h: 3, cells: [[1, 0], [1, 1], [0, 2], [1, 2]] },
  },
  {
    // two parts: the break also keeps NoOrphans from gluing them into one line
    name: <>{"Celebrity\u2011Led"} <br />Performance</>,
    line: "A known face, built for conversion",
    points: [
      "200+ tested celebrity faces",
      "5\u20136 ads with 1\u2011year digital rights, from a one\u2011day shoot",
      "Every format delivered in 4 days",
      "For when regular ads plateau and CAC climbs with spend",
    ],
    link: { label: "Explore Celebrity Performance", href: "/services/celebrity-performance" },
    corner: { w: 2, h: 2, cells: [[0, 0], [0, 1], [1, 1]] },
  },
];

// "What a winning performance creative is made of": three parts and their sum
const PARTS = [
  { title: ["App\u2011native", "format"], body: "Looks like the feed it plays in, so it gets watched, not skipped." },
  { title: ["Hero", "communication"], body: "The pain point, the benefit and the proof that research says will move your user." },
  { title: ["Recommending", "CTA"], body: "A call to action that follows from the story, with an offer that creates urgency." },
  { title: ["Winning creative"], body: "Stops the scroll, earns trust and converts.", sum: true },
];

const HITS = [
  { n: "30%", label: "of our ads become winners", corner: { w: 2, h: 2, cells: [[1, 0], [0, 1], [1, 1]] } },
  // no count-up: it reads the figure up to the comma only
  { n: "\u20B91,000", unit: "Cr+", label: "ad spend behind our learnings", still: true, corner: { w: 3, h: 2, cells: [[1, 0], [0, 1], [1, 1], [2, 1]] } },
  { n: "1 in 15", still: true, label: "videos becomes a Unicorn of your account", lines: ["videos becomes a", "Unicorn of your account"], corner: { w: 2, h: 2, cells: [[0, 0], [0, 1], [1, 1]] } },
  { n: "7", unit: "days", label: "that\u2019s how fast you get each batch", corner: { w: 2, h: 2, cells: [[0, 0], [1, 0], [1, 1]] } },
];

// Jar has no case study, so its card opens the campaign. The Stealth App case
// study keeps its client unnamed: don't pair it with a brand here
const RESULTS = [
  {
    kind: "ma",
    name: "Masai School",
    logo: "/deepdrive-new/masai-logo.webp",
    stat: "20x",
    body: "Growth in performance marketing in 10 months, at 27% lower cost per result than target.",
    img: "/deepdrive-new/4.webp",
    href: "/case-study/masai",
    cta: "Read case study",
  },
  {
    kind: "ja",
    name: "Jar",
    logo: "/partnership/jar.svg",
    stat: "\u221250%",
    body: "CAC in the first month, and 30% lower over the quarter.",
    img: "/services/pfc-jar.webp",
    href: "/campaign/jar-performance",
    cta: "See the campaign",
  },
  {
    kind: "cj",
    name: "PW CuriousJr",
    logo: "/testimonial-logos/casestudy-logo-1.webp",
    stat: "\u221223%",
    body: "CPL in the first week, while performance marketing scaled 5x.",
    img: "/deepdrive-new/curiousjr-shailesh.webp",
    href: "/case-study/curiousjr",
    cta: "Read case study",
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
  title: ["Your Next Winning Ad", "Is One Test Away."],
  body: "Share view access to your ad account. We\u2019ll read your best and worst ads by hook, story and CTA, and tell you what to test next.",
  primary: { label: "Get free creative audit", short: "Free creative audit", href: "/contact" },
  secondary: { label: "See our work", short: "See work", href: "/work" },
};

export default function PerformanceCreativesPage() {
  return (
    <>
      <header className="hx-bar hx-bar--page">
        <SiteNav logoHref="/" />
      </header>
      <div className="hx-bar-gap" aria-hidden="true" />

      <main className="bc mb pfc">
        <section className="bc-hero">
          <div className="bc-heroIn mb-heroIn">
            <div className="bc-copy">
              <div className="ab-tagwrap">
                <span className="ab-tag">Performance Creatives</span>
                <TagMark />
              </div>
              <h1 className="bc-h mb-h">
                The Unfair <br className="bc-br" />
                Advantage to Your <br className="bc-br" />
                Performance <br className="bc-br" />
                Creative Engine.
              </h1>
              <p className="bc-sub mb-sub">
                Research-led scripts, weekly batches and formats for every market. Trained on &#8377;1,000 Cr+ of ad
                spend, so every new ad starts from what&rsquo;s already winning.
              </p>
              <div className="mb-ctas">
                <a className="csl-cta bc-cta mb-cta" href="/contact">
                  <span data-short="Free creative audit">Get free creative audit</span>
                  <span className="csl-ctaIcon">
                    <Step />
                  </span>
                </a>
                <a className="csl-cta bc-cta mb-cta mb-cta--ghost" href="/work">
                  <span data-short="See work">See our work</span>
                  <span className="csl-ctaIcon">
                    <Step />
                  </span>
                </a>
              </div>
            </div>

            <div className="bc-wall mb-wall">
              <div className="bc-tile mb-tile mb-live" style={{ "--i": 0 }}>
                <img src="/services/performance-creatives/style-direct.webp" alt="From a direct to camera UGC ad for Story TV" />
                <span className="pfc-tag">UGC</span>
              </div>

              <div className="bc-tile mb-tile pfc-test" style={{ "--i": 1 }}>
                <span className="pfc-tileHead">A/B test<span className="pfc-headMore"> &middot; same body</span></span>
                <ul className="pfc-hooks" aria-hidden="true">
                  {HOOKS.map((h) => (
                    <li key={h.name} className={h.win ? "is-win" : undefined}>
                      {h.name}
                      <span><i style={{ width: h.score }} /></span>
                    </li>
                  ))}
                </ul>
                <span className="pfc-win">Hook 2 wins</span>
              </div>

              {/* no count-up: it reads the figure up to the comma only */}
              <div className="bc-tile bc-stat bc-stat--violet" style={{ "--i": 2 }}>
                <strong>&#8377;1,000Cr+</strong>
                <span>Ad spend behind our learnings</span>
              </div>

              <div className="bc-tile bc-stat bc-stat--acid" style={{ "--i": 3 }}>
                <strong data-count="1110">30%</strong>
                <span>of our performing ads are AI formats</span>
              </div>

              <div className="bc-tile mb-tile mb-live" style={{ "--i": 4 }}>
                <img src="/selected/away.webp" alt="From an AI ad for Away" />
                <span className="pfc-tag">AI</span>
              </div>

              <div className="bc-tile bc-stat bc-stat--ink" style={{ "--i": 5 }}>
                <strong data-count="1250">15 days</strong>
                <span>to your first full batch of ads</span>
              </div>

              <div className="bc-tile mb-tile mb-ad" style={{ "--i": 6 }}>
                <img src="/services/performance-creatives/face-mandar-2.webp" alt="Mandar Chandwadkar in Seekho's ad" />
                <span className="mb-adBtn" aria-hidden="true">Install now</span>
              </div>

              <div className="bc-tile mb-tile pfc-week" style={{ "--i": 7 }}>
                <span className="pfc-tileHead">Every week</span>
                <span className="pfc-mix" aria-hidden="true">
                  <i style={{ flexGrow: 5 }} />
                  <i style={{ flexGrow: 3 }} />
                  <i style={{ flexGrow: 2 }} />
                </span>
                <p>A fresh batch: 50% what worked, 30% trends, 20% new bets</p>
              </div>

              <div className="bc-tile mb-tile mb-live" style={{ "--i": 8 }}>
                <img src="/services/performance-creatives/style-street.webp" alt="A street interview ad for CuriousJr" />
                <span className="mb-liveTag" aria-hidden="true">Live</span>
              </div>
            </div>
          </div>
        </section>

        <section className="bc-brands pfc-brands" aria-label="Brands we make ads for">
          <p className="bc-brandsLabel" data-rv="">Media and creative partner to 50+ startups, Seed to Series D</p>
          <div className="bc-marq" data-rv="" style={{ "--d": 100 }}>
            {/* four runs of the logos: the track slides by half, so it loops */}
            <ul className="bc-logos bc-marqTrack">
              {[0, 1, 2, 3].flatMap((run) =>
                BRANDS.map((b) => (
                  <li key={`${run}-${b.name}`} aria-hidden={run > 0 || undefined}>
                    <img src={b.logo} alt={run > 0 ? "" : b.name} loading="lazy" />
                  </li>
                ))
              )}
            </ul>
          </div>
        </section>

        <section className="bc-kinds mb-channels" id="formats">
          <div className="mb-chHead">
            <div>
              <div className="ab-tagwrap" data-rv="">
                <span className="ab-tag">What We Make</span>
                <TagMark />
              </div>
              <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
                UGC Videos, AI Videos and <br className="bc-br" />
                Celebrity Performance.
              </h2>
            </div>
            <p className="mb-chSub pfc-chSub" data-rv="" style={{ "--d": 160 }}>
              Three formats, one creative engine. We pick the cast, location and script for each audience.
            </p>
          </div>

          <div className="bc-cards">
            {FORMATS.map((f, i) => (
              <article className="bc-card mb-card pfc-card" key={f.line} data-rv="" style={{ "--d": i * 90 }}>
                <h3>{f.name}</h3>
                <p className="mb-surfaces">{f.line}</p>
                <ul className="mb-points">
                  {f.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <a className="bc-link pfc-link" href={f.link.href}>
                  <span>{f.link.label}</span>
                  <Step />
                </a>
                <Corner corner={f.corner} />
              </article>
            ))}
          </div>
        </section>

        <PfcEngine />
        <PfcApproach />

        <section className="mb-why pfc-made">
          <div className="mb-whyIn">
            <div className="ab-tagwrap" data-rv="">
              <span className="ab-tag">Communication Approach</span>
              <TagMark />
            </div>
            <h2 className="mb-whyH" data-rv="" style={{ "--d": 80 }}>
              What a Winning Performance <br className="bc-br" />
              Creative Is Made Of.
            </h2>
            <div className="mb-eq bc-eq" data-rv="">
              {PARTS.flatMap((part, i) => [
                i > 0 && (
                  <span className="mb-eqOp" aria-hidden="true" key={`op-${i}`}>
                    {part.sum ? "=" : "+"}
                  </span>
                ),
                <div className={`mb-eqBox${part.sum ? " mb-eqBox--acid" : ""}`} key={part.body}>
                  <h3>
                    {part.title[0]}
                    {part.title[1] && <> <br className="bc-br" />{part.title[1]}</>}
                  </h3>
                  <p>{part.body}</p>
                </div>,
              ])}
            </div>
          </div>
        </section>

        <section className="pfc-how" id="how">
          <div className="pfc-in">
            <div className="mb-chHead">
              <div>
                <div className="ab-tagwrap" data-rv="">
                  <span className="ab-tag">How It Works</span>
                  <TagMark />
                </div>
                <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
                  We Make Creatives. Buy Media. <br className="bc-br" />
                  Analyse Data. Improve Creatives.
                </h2>
              </div>
              <p className="mb-chSub" data-rv="" style={{ "--d": 160 }}>
                Every batch is built on the last one. <br className="bc-br" />
                Four steps, one loop, one team.
              </p>
            </div>
            <PfcLoop />
          </div>
        </section>

        <section className="pfc-engine pfc-hit">
          <div className="pfc-in">
            <div className="mb-chHead">
              <div>
                <div className="ab-tagwrap" data-rv="">
                  <span className="ab-tag">Hit Rate</span>
                  <TagMark />
                </div>
                <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
                  A Creative Hit Rate <br />
                  Never Seen Before.
                </h2>
              </div>
              <p className="mb-chSub pfc-chSub" data-rv="" style={{ "--d": 160 }}>
                Out of every 100 ads we ship, <br className="bc-br" />
                only 20 go on to win.
              </p>
            </div>
            <div className="pfc-hits">
              {HITS.map((h, i) => (
                <article className="pfc-hitCard" key={h.label} data-rv="" style={{ "--d": i * 90 }}>
                  <strong>
                    <span {...(!h.still && { "data-count": i * 90 })}>{h.n}</span>
                    {h.unit && <small>{h.unit}</small>}
                  </strong>
                  <p>
                    {h.lines ? h.lines.map((l) => <span className="pfc-hitLine" key={l}>{l} </span>) : h.label}
                  </p>
                  <Corner corner={h.corner} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <PfcFormats />

        <section className="bc-kinds mb-results pfc-results" id="results">
          <div className="mb-chHead">
            <div>
              <div className="ab-tagwrap" data-rv="">
                <span className="ab-tag">Results</span>
                <TagMark />
              </div>
              <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
                Hypotheses That <br className="bc-br" />
                Turned Into Growth.
              </h2>
            </div>
            <p className="mb-chSub" data-rv="" style={{ "--d": 160 }}>
              A few outcomes from partners we&rsquo;ve scaled. <br className="bc-br" />
              Full breakdowns are in the case studies.
            </p>
          </div>

          <div className="mb-res">
            {RESULTS.map((x, i) => (
              <a key={x.kind} className={`mb-resCard mb-resCard--${x.kind}`} href={x.href} data-rv="" style={{ "--d": i * 90 }}>
                <span className="mb-resShot">
                  <img className="mb-resLogo" src={x.logo} alt="" loading="lazy" />
                  <img className="mb-resImg" src={x.img} alt="" loading="lazy" />
                  <strong className="mb-resStat" data-count={i * 90}>{x.stat}</strong>
                </span>
                <span className="mb-resBody">
                  <h3>{x.name}</h3>
                  <p>{x.body}</p>
                  <span className="mb-resLink">
                    {x.cta} <Step />
                  </span>
                </span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <BcMotion />
      <PfcPhone />
      <Footer cta={FOOTER_CTA} />
    </>
  );
}
