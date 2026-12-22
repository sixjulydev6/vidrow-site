import SiteNav from "../../components/SiteNav";
import Footer from "../../components/Footer";
import TagMark from "../../components/TagMark";
import BcMotion from "../../components/BcMotion";
import CpFaces from "../../components/CpFaces";

export const metadata = {
  title: "Celebrity Performance | Vidrow",
  description:
    "Vidrow puts faces your audience already trusts into performance ads, tests them like any other creative, and scales the ones that bring your CAC down.",
};

const STREAM = "https://customer-np97ccync4jeshuk.cloudflarestream.com";
// a square still from a film, for the wall's tiles
const sq = (id, time) => `${STREAM}/${id}/thumbnails/thumbnail.jpg?time=${time}s&width=480&height=480&fit=crop`;
// a wide still, for the brand film card
const wide = (id, time) => `${STREAM}/${id}/thumbnails/thumbnail.jpg?time=${time}s&width=960&height=540&fit=crop`;
// a whole frame of a vertical film; the card shows its top, where the face is
const face = (id, time) => `${STREAM}/${id}/thumbnails/thumbnail.jpg?time=${time}s&height=720`;
// a tall still, for the performance ad strip
const tall = (id, time) => `${STREAM}/${id}/thumbnails/thumbnail.jpg?time=${time}s&width=300&height=480&fit=crop`;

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
  { src: tall("90aafbd2bfb547138ff0687932396ef9", 3), label: "Hook 1" },
  { src: tall("a3d237122e29bd1a120acfeb0e53ab9d", 3), label: "Hook 2" },
  { src: tall("f2cd722984fd853ff5eea465302e6822", 3), label: "Hook 3" },
  { src: tall("7e66347828fc7eb9784eff91d8b8cc89", 3), label: "Hook 4" },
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
  { name: "Anupam Kher", work: "PlatinumRx \u2013 Smart Choice", src: face("770d9353aef765fb940c94210897fdf8", 12), href: "/campaign/platinumrx-anupam-kher" },
  { name: "Jimmy Shergill", work: "Oolka \u2013 Credit Score Badhao", src: face("640929319be62c7a9ca7274e37468f63", 4), href: "/campaign/oolka-jimmy-shergill" },
  { name: "Mandar Chandwadkar", work: "Seekho \u2013 Kuchh Naya Seekho", src: face("fb9afb53398265bd9d65a407e2f39c38", 4), href: "/campaign/seekho-mandar-chandwadkar" },
  { name: "Naveen Kasturia", work: "Seekho \u2013 Seekhega India", src: face("c296a4bd7dd8692eadc8ae9b2977f1f3", 9), href: "/campaign/seekho-naveen-kasturia" },
  { name: "Shailesh Lodha", work: "PhysicsWallah \u2013 Ratta Nahi Padhai", src: face("286c07ac44c4ace2bf472cb426600160", 4), href: "/campaign/curiousjr-shailesh-lodha" },
  { name: "Anup Soni", work: "PlatinumRx \u2013 Aapki Mehnat Ki Kamai", src: face("a4088867f56ea7fc10fbd4e1d5639595", 5), href: "/campaign/platinumrx-anup-soni" },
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
function CacChart() {
  const cols = [[0, 0], [0, 0], [0, 0], [0, 0], [0, 0, 1], [1, 1, 1, 1], [1, 1, 1, 1, 1, 1]];
  let k = 0;
  return (
    <span className="cpr-chart cpr-chart--cac">
      <small className="cpr-axisY">CAC &uarr;</small>
      <span className="cpr-cols">
        {cols.map((col, c) => (
          <span className="cpr-col" key={c}>
            {col.map((d, r) => <Block key={r} dark={d} k={k++} />)}
          </span>
        ))}
      </span>
      <small className="cpr-axisX">Spend &rarr;</small>
    </span>
  );
}

// spend now against spend in three months, a quarter up
function ScaleChart() {
  return (
    <span className="cpr-chart cpr-chart--scale">
      <span className="cpr-stacks">
        <span className="cpr-stack">
          <span className="cpr-bars">
            {[0, 1, 2, 3].map((r) => <Block key={r} k={r} />)}
          </span>
          <small>Now</small>
        </span>
        <span className="cpr-stack">
          <span className="cpr-bars">
            {[0, 1, 2, 3, 4].map((r) => <Block key={r} dark k={4 + r} />)}
            <b className="cpr-jump">+25%</b>
          </span>
          <small>In 3 months</small>
        </span>
      </span>
    </span>
  );
}

// monthly spend: past the line at 50 lakh
function SpendChart() {
  let k = 0;
  return (
    <span className="cpr-chart cpr-chart--spend">
      <span className="cpr-blocks">
        {[0, 1, 2].flatMap((r) =>
          Array.from({ length: 12 }, (_, c) => <Block key={`${r}-${c}`} dark={c >= 8} k={c >= 8 ? k++ : 0} />)
        )}
        <b className="cpr-line">
          <span>&#8377;50L+</span>
        </b>
      </span>
      <small className="cpr-axisX">Monthly ad spend &rarr;</small>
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
    img: "/deepdrive-new/8.webp",
    stat: "\u221215%",
    body: "Cost per conversion on Meta vs the rest of the account, with 41% cheaper installs and spend scaled 50X in 90 days.",
    href: "/case-study/goodscore",
  },
  {
    kind: "cl",
    title: "PW CuriousJr \u00d7 Shailesh Lodha",
    logo: "/deep%20drives/curious%20jr.webp",
    logoAlt: "CuriousJr",
    img: "/deepdrive-new/curiousjr-shailesh.webp",
    stat: "\u221222%",
    body: "Cost per enrolment vs the rest of the video ads. 27% of spend brought in 32% of enrolments.",
    href: "/case-study/curiousjr-shailesh-lodha",
  },
  {
    kind: "se",
    title: "Seekho \u00d7 Mandar Chandwadkar",
    logo: "/deepdrive-new/seekho-logo.webp",
    logoAlt: "Seekho",
    img: "/deepdrive-new/9.webp",
    stat: "\u221223%",
    body: "CAC, with 9 weeks of high performance and new audiences in Gujarat, Maharashtra and Madhya Pradesh.",
    href: "/case-study/seekho",
  },
  {
    kind: "px",
    title: "PlatinumRx \u00d7 3 celebrities",
    logo: "/deepdrive-new/logos/platinumrx.webp",
    logoAlt: "PlatinumRx",
    img: "/deepdrive-new/2.webp?v=2",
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
  secondary: { label: "See celebrity work", href: "/work" },
};

export default function CelebrityPerformancePage() {
  return (
    <>
      <header className="hx-bar hx-bar--page">
        <SiteNav logoHref="/" />
      </header>
      <div className="hx-bar-gap" aria-hidden="true" />

      <main className="bc mb cp">
        <section className="bc-hero">
          <div className="bc-heroIn mb-heroIn">
            <div className="bc-copy">
              <div className="ab-tagwrap">
                <span className="ab-tag">Celebrity Performance</span>
                <TagMark />
              </div>
              <h1 className="bc-h mb-h cp-h">
                Unlock Celebrity <br className="bc-br" />
                Popularity and <br className="bc-br" />
                Credibility for <br className="bc-br" />
                Conversion.
              </h1>
              <p className="bc-sub mb-sub cp-sub">
                Celebrities aren&rsquo;t just for brand films. We put faces your audience already trusts into performance
                ads, test them like any other creative, and scale the ones that bring your CAC down.
              </p>
              <div className="mb-ctas">
                <a className="csl-cta bc-cta mb-cta" href="/contact">
                  <span>Find your face</span>
                  <span className="csl-ctaIcon">
                    <Step />
                  </span>
                </a>
                <a className="csl-cta bc-cta mb-cta mb-cta--ghost" href="/work">
                  <span>See celebrity work</span>
                  <span className="csl-ctaIcon">
                    <Step />
                  </span>
                </a>
              </div>
            </div>

            <div className="bc-wall mb-wall cp-wall">
              <div className="bc-tile mb-tile cp-shot" style={{ "--i": 0 }}>
                <img src={sq("770d9353aef765fb940c94210897fdf8", 12)} alt="Anupam Kher in a PlatinumRx performance ad" />
                <span className="cp-chip">Sponsored</span>
              </div>

              <div className="bc-tile mb-tile cp-test" style={{ "--i": 1 }} aria-label="AI face test on the same script: face B wins">
                <span className="cp-testHead">AI face test &middot; same script</span>
                <ul aria-hidden="true">
                  <li style={{ "--w": "38%", "--k": 0 }}>
                    <b>A</b>
                    <i />
                  </li>
                  <li className="is-win" style={{ "--w": "84%", "--k": 1 }}>
                    <b>B</b>
                    <i />
                  </li>
                  <li style={{ "--w": "28%", "--k": 2 }}>
                    <b>C</b>
                    <i />
                  </li>
                </ul>
                <span className="cp-win">Face B wins</span>
              </div>

              <div className="bc-tile bc-stat bc-stat--violet" style={{ "--i": 2 }}>
                <strong data-count="1050">600+</strong>
                <span>celebrity faces in our network</span>
              </div>

              <div className="bc-tile bc-stat bc-stat--acid" style={{ "--i": 3 }}>
                <strong data-count="1110">&minus;23%</strong>
                <span>CAC for Seekho with Mandar Chandwadkar</span>
              </div>

              <div className="bc-tile mb-tile cp-shot" style={{ "--i": 4 }}>
                <img src={sq("a3d237122e29bd1a120acfeb0e53ab9d", 3)} alt="Mandar Chandwadkar in an ApnaMart performance ad" />
                <span className="cp-chip cp-chip--live">Live</span>
              </div>

              <div className="bc-tile bc-stat bc-stat--ink cp-ai" style={{ "--i": 5 }}>
                <strong>AI Celebs</strong>
                <span>Celeb endorses your brand without any shoot cost</span>
              </div>

              <div className="bc-tile mb-tile cp-shot" style={{ "--i": 6 }}>
                <img src={sq("90aafbd2bfb547138ff0687932396ef9", 3)} alt="Shailesh Lodha in a CuriousJr performance ad" loading="lazy" />
              </div>

              <div className="bc-tile bc-stat bc-stat--ink" style={{ "--i": 7 }}>
                <strong data-count="1250">50X</strong>
                <span>spend scaled for GoodScore, with 15% cheaper conversions</span>
              </div>

              <div className="bc-tile mb-tile cp-shot" style={{ "--i": 8 }}>
                <img src={sq("f2cd722984fd853ff5eea465302e6822", 3)} alt="Shailesh Lodha in a Navo performance ad" loading="lazy" />
                <span className="cp-chip">Sponsored</span>
              </div>
            </div>
          </div>
        </section>

        <section className="bc-brands cp-brands" aria-label="Brands we make celebrity performance ads for">
          <p className="bc-brandsLabel" data-rv="">Celebrity performance ads for</p>
          <div className="bc-marq" data-rv="" style={{ "--d": 100 }}>
            {/* four runs of the logos: the track slides by half, so it loops */}
            <ul className="bc-logos bc-marqTrack">
              {[0, 1, 2, 3].flatMap((run) =>
                BRANDS.map((b) => (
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

        <section className="cp-why" id="why-it-works">
          <div className="cp-whyIn">
            <div className="mb-chHead">
              <div>
                <div className="ab-tagwrap" data-rv="">
                  <span className="ab-tag">Why It Works</span>
                  <TagMark />
                </div>
                <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
                  Not Built for Branding. <br className="bc-br" />
                  Built for Performance.
                </h2>
              </div>
              <p className="mb-chSub" data-rv="" style={{ "--d": 160 }}>
                A celebrity in a brand film builds trust over time. A celebrity in a performance ad does that too, and
                shows up in your CAC.
              </p>
            </div>

            <div className="cp-vs">
              <article className="cp-card cp-card--film" data-rv="">
                <div className="cp-film">
                  <img src={wide("404c8090ebb15d9b0b50fc7821979838", 6)} alt="Anupam Kher in a brand film for PlatinumRx" loading="lazy" />
                  <span className="cp-play" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M8 5.5v13l10.5-6.5z" />
                    </svg>
                  </span>
                  <span className="cp-progress" aria-hidden="true">
                    <i />
                  </span>
                </div>
                <p className="cp-kicker">In a brand film</p>
                <h3>A Face for Recall</h3>
                <ul className="cp-points">
                  {BRAND_FILM.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <a className="cp-link" href="/services/brand-campaigns">
                  Explore Brand Campaigns <Step />
                </a>
              </article>

              <article className="cp-card cp-card--ad" data-rv="" style={{ "--d": 120 }}>
                <div className="cp-hooks" aria-hidden="true">
                  {HOOKS.map((h, k) => (
                    <span className="cp-hook" key={h.label} style={{ "--k": k }}>
                      <img src={h.src} alt="" loading="lazy" />
                      <em>{h.label}</em>
                    </span>
                  ))}
                </div>
                <p className="cp-kicker">In a performance ad</p>
                <h3>A Face That Converts</h3>
                <ul className="cp-points">
                  {PERFORMANCE_AD.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <Corner corner={{ w: 2, h: 2, cells: [[1, 0], [0, 1], [1, 1]] }} />
              </article>
            </div>
          </div>
        </section>

        <section className="cpk" aria-labelledby="cpk-h">
          <div className="cpk-in">
            <h2 className="cpk-h" id="cpk-h" data-rv="">A Known Face Stops the Scroll.</h2>
            <div className="cpk-grid">
              {PROOF.map((p, i) => (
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

        <section className="cpn" id="our-network">
          <div className="cpn-in">
            <div className="mb-chHead">
              <div>
                <div className="ab-tagwrap" data-rv="">
                  <span className="ab-tag">Our Network</span>
                  <TagMark />
                </div>
                <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
                  200+ Faces Your Audience Trusts. <br className="bc-br" />
                  Prices Already Negotiated.
                </h2>
              </div>
              <p className="mb-chSub" data-rv="" style={{ "--d": 160 }}>
                Mid-level film, TV and OTT faces your audience grew up watching. They carry real trust, and we&rsquo;ve
                already negotiated their rates hard.
              </p>
            </div>
            <div className="cpn-grid">
              {FACES.map((f, i) => (
                <a className="cpn-card" href={f.href} key={f.name} data-rv="" style={{ "--d": (i % 3) * 90 }}>
                  <span className="cpn-shot">
                    <img src={f.src} alt={f.name} loading="lazy" />
                  </span>
                  <span className="cpn-body">
                    <h3>{f.name}</h3>
                    <span className="cpn-work">{f.work}</span>
                    <span className="cpn-link">
                      View Work <Step />
                    </span>
                  </span>
                  <Corner corner={FACE_CORNERS[i % 3]} />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="cpr" id="is-it-right">
          <div className="cpr-in">
            <div className="mb-chHead">
              <div>
                <div className="ab-tagwrap" data-rv="">
                  <span className="ab-tag">Is It Right for You?</span>
                  <TagMark />
                </div>
                <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
                  When You Need Step Jumps. <br className="bc-br" />
                  Bring In a Face.
                </h2>
              </div>
              <p className="mb-chSub" data-rv="" style={{ "--d": 160 }}>
                It works best for brands already spending at scale. Any one of these is a signal.
              </p>
            </div>
            <div className="cpr-grid">
              {SIGNALS.map((sg, i) => {
                const Chart = CHARTS[sg.key];
                return (
                  <article className="cpr-card" key={sg.key} data-rv="" style={{ "--d": i * 90 }}>
                    <div className="cpr-art" aria-hidden="true">
                      <Chart />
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

        <section className="cpf" id="face-testing">
          <CpFaces />
        </section>

        <section className="cps" id="the-script">
          <div className="cps-in">
            <div className="ab-tagwrap" data-rv="">
              <span className="ab-tag">The Script</span>
              <TagMark />
            </div>
            <h2 className="smi-h cps-h" data-rv="" style={{ "--d": 80 }}>
              Written Around the Character <br className="bc-br" />
              They Already Love.
            </h2>
            <div className="smi-eq bc-eq cps-eq" data-rv="">
              {SCRIPT.flatMap((b, i) => [
                <div className="smi-box cps-box" key={b.note}>
                  <h3>
                    {b.name[0]}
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
                <h3>
                  Trust that
                  <br />
                  converts
                </h3>
                <p>A celebrity ad that sells the product, not just the star.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="cpx" id="results">
          <div className="cpx-in">
            <div className="mb-chHead">
              <div>
                <div className="ab-tagwrap" data-rv="">
                  <span className="ab-tag">Results</span>
                  <TagMark />
                </div>
                <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
                  Trust That Converts.
                </h2>
              </div>
              <p className="mb-chSub" data-rv="" style={{ "--d": 160 }}>
                Celebrity ads measured against the rest of the account, on the same data. Full breakdowns are in the
                case studies.
              </p>
            </div>
            <div className="mb-res cpx-res">
              {RESULTS.map((r, i) => (
                <a key={r.kind} className={`mb-resCard mb-resCard--${r.kind}`} href={r.href} data-rv="" style={{ "--d": i * 90 }}>
                  <span className="mb-resShot">
                    <img className="mb-resLogo" src={r.logo} alt={r.logoAlt} loading="lazy" />
                    <img className="mb-resImg" src={r.img} alt="" loading="lazy" />
                    <strong className="mb-resStat" data-count={i * 90}>{r.stat}</strong>
                  </span>
                  <span className="mb-resBody">
                    <h3>{r.title}</h3>
                    <p>{r.body}</p>
                    <span className="mb-resLink">
                      Read case study <Step />
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <BcMotion />
      <Footer cta={FOOTER_CTA} />
    </>
  );
}
