import SiteNav from "../../components/SiteNav";
import Footer from "../../components/Footer";
import TagMark from "../../components/TagMark";
import Reveal from "../../components/Reveal";
import BcFilm from "../../components/BcFilm";
import BcPhone from "../../components/BcPhone";
import "./bc-phone.css";
import BcMotion from "../../components/BcMotion";
import WyMark from "../../components/WyMark";

export const metadata = {
  title: "Brand Campaigns | Vidrow",
  description:
    "Celebrity-led, founder-led and global launch campaigns, made in-house by Vidrow and pushed across social to make a startup's hero message go viral.",
};

// the hero's 3 x 3 wall: photos from our campaigns, and three figures
const BCI = "/services/brand-campaigns/";
const TILES = [
  { src: `${BCI}t-helium.webp`, alt: "Sumeet Vyas in the Helium brand film" },
  { src: `${BCI}t-shailesh.webp`, alt: "Shailesh Lodha in the Physics Wallah campaign" },
  { n: "10+", label: "Brand campaigns", tone: "violet" },
  { n: "800M+", label: "Views", tone: "acid" },
  { src: `${BCI}t-anupam.webp`, alt: "Anupam Kher in the PlatinumRx campaign" },
  { src: `${BCI}t-eloelo.webp`, alt: "The Eloelo brand campaign" },
  { src: `${BCI}t-mandar.webp`, alt: "A scene from a Vidrow brand film" },
  { n: "12+", label: "Ads made", tone: "ink" },
  { src: `${BCI}t-reel.webp`, alt: "A scene from a Vidrow brand film" },
];

// "we make the ad, then we make it travel": the Helium shoot as a film, the
// reels and the feed post
const FORMATS = ["16:9 film", "9:16 reel", "1:1 post", "6s bumper"];
const PHONES = [
  { handle: "@creator", dot: "acid" },
  { handle: "@memepage", dot: "violet" },
  { handle: "@yourbrand", dot: "white" },
];
const STAGES = [
  { label: "Spark", fill: "25%" },
  { label: "Spread", fill: "62%" },
  { label: "Scale", fill: "100%", tone: "acid" },
];

// "How we build for Product Virality Fit". Step 1 is from the design; 2 to 5
// are drafts to confirm


// "Featured works": photos from the Brand Campaigns design,
// each opening its campaign page; the corners are the grid's six shapes
const FEATURED = [
  { title: "Sumeet Vyas", client: "Helium - Brand film", img: "w-sumeet.webp", href: "/campaign/helium" },
  { title: "Anupam Kher", client: "PlatinumRx - Smart Choice", img: "w-anupam.webp", href: "/campaign/platinumrx-anupam-kher" },
  { title: "Shailesh Lodha", client: "Physics Wallah - Ratta nahi Padhai", img: "w-shailesh.webp", href: "/campaign/curiousjr-shailesh-lodha" },
  { title: "VisualDub", client: "Neural Garage - Global launch", img: "w-visualdub.webp", href: "/campaign/dont-just-dub" },
  { title: "Vyapar", client: "Celebrity-led campaign", img: "w-vyapar.webp", href: "/campaign/vyapar" },
  { title: "Eloelo", client: "Brand campaign", img: "w-eloelo.webp", href: "/campaign/eloelo" },
];
const SW_CORNERS = [
  { w: 2, h: 2, cells: [[1, 0], [0, 1], [1, 1]] },
  { w: 2, h: 3, cells: [[0, 0], [1, 0], [1, 1], [1, 2]] },
  { w: 2, h: 3, cells: [[0, 0], [0, 1], [1, 1], [1, 2]] },
  { w: 3, h: 2, cells: [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1]] },
  { w: 3, h: 2, cells: [[0, 0], [1, 1], [2, 1]] },
  { w: 2, h: 3, cells: [[0, 0], [1, 1], [0, 2], [1, 2]] },
];

const BRANDS = [
  { name: "Helium", logo: "/partnership/helium.svg" },
  { name: "PlatinumRx", logo: "/partnership/platinumRx.svg" },
  { name: "ApnaMart", logo: "/logos/apnamart-wordmark.svg?v=2" },
  { name: "Vyapar", logo: "/partnership/vyapar.svg" },
  { name: "Eloelo", logo: "/logos-mono/eloelo.png" },
  { name: "Material Depot", logo: "/partnership/material%20depot.svg" },
  { name: "Ivy Homes", logo: "/partnership/ivy%20homes.svg" },
];

// each card's yellow block in its bottom-right corner: a grid of w x h
// units and the filled [col, row] cells
const KINDS = [
  {
    title: "Celebrity\u2011led campaigns",
    body: "A face your users already trust, carrying your hero message.",
    brands: ["Helium", "PlatinumRx", "Vyapar", "Seekho", "Physics Wallah"],
    link: { label: "See celebrity-led work", href: "/work" },
    corner: { w: 3, h: 2, cells: [[0, 0], [0, 1], [1, 1], [2, 0], [2, 1]] },
  },
  {
    title: "Founder\u2011led launches",
    body: "The founder tells the story nobody else can.",
    brands: [],
    link: { label: "See founder-led launches", href: "/work" },
    corner: { w: 2, h: 3, cells: [[1, 0], [1, 1], [1, 2], [0, 2]] },
  },
  {
    title: "Global launches",
    body: "Launch to the world from India.",
    brands: ["DRAMA", "VisualDub"],
    link: { label: "See global launches", href: "/work" },
    corner: { w: 2, h: 2, cells: [[1, 0], [0, 1], [1, 1]] },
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

export default function BrandCampaignsPage() {
  return (
    <>
      <header className="hx-bar hx-bar--page">
        <SiteNav logoHref="/" />
      </header>
      <div className="hx-bar-gap" aria-hidden="true" />

      <main className="bc">
        <section className="bc-hero">
          <div className="bc-heroIn">
            <div className="bc-copy">
              <div className="ab-tagwrap">
                <span className="ab-tag">Brand campaigns</span>
                <TagMark />
              </div>
              <h1 className="bc-h">
                Brand campaigns <br className="bc-br" />
                that make your hero <br className="bc-br" />
                message go viral.
              </h1>
              <p className="bc-sub">
                Celebrity-led, founder-led and global launches. Made in-house, then pushed across social.
              </p>
              <a className="csl-cta bc-cta" href="#kinds">
                <span>Know more</span>
                <span className="csl-ctaIcon">
                  <Step />
                </span>
              </a>
            </div>

            <div className="bc-wall">
              {TILES.map((t, i) =>
                t.src ? (
                  <img
                    key={i}
                    className={`bc-tile${t.top ? " bc-tile--top" : ""}`}
                    style={{ "--i": i }}
                    src={t.src}
                    alt={t.alt}
                    loading={i < 3 ? "eager" : "lazy"}
                  />
                ) : (
                  <div key={i} className={`bc-tile bc-stat bc-stat--${t.tone}`} style={{ "--i": i }}>
                    <strong data-count={900 + i * 70}>{t.n}</strong>
                    <span>{t.label}</span>
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        <section className="bc-brands" aria-label="Brands we've built campaigns for">
          <p className="bc-brandsLabel" data-rv="">Brands we&rsquo;ve built campaigns for</p>
          <div className="bc-marq" data-rv="" style={{ "--d": 100 }}>
            {/* four runs of the logos: the track slides by half, so it loops */}
            <ul className="bc-logos bc-marqTrack">
              {[0, 1, 2, 3].flatMap((run) =>
                BRANDS.map((b) => (
                  <li key={`${run}-${b.name}`} aria-hidden={run > 0 || undefined}>
                    <img src={b.logo} alt={run > 0 ? "" : b.name} data-logo={b.name} loading="lazy" />
                  </li>
                ))
              )}
            </ul>
          </div>
        </section>

        <section className="bc-kinds" id="kinds">
          <div className="ab-tagwrap" data-rv="">
            <span className="ab-tag">What we make</span>
            <TagMark />
          </div>
          <h2 className="bc-h2" data-rv="" style={{ "--d": 80 }}>Three kinds of brand campaigns</h2>

          <div className="bc-cards">
            {KINDS.map((k, i) => (
              <article className="bc-card" key={k.title} data-rv="" style={{ "--bc-ch": k.corner.h, "--d": i * 90 }}>
                <span className="bc-num">{String(i + 1).padStart(2, "0")}</span>
                <h3>{k.title}</h3>
                <p>{k.body}</p>
                {k.brands.length > 0 && (
                  <ul className="bc-chips">
                    {k.brands.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                <a className="bc-link" href={k.link.href}>
                  <span>{k.link.label}</span>
                  <Step />
                </a>
                <Corner corner={k.corner} />
              </article>
            ))}
          </div>
        </section>

        <section className="bc-amp">
          <div className="bc-ampIn">
            <div className="bc-ampHead">
              <div>
                <div className="ab-tagwrap" data-rv="">
                  <span className="ab-tag">Make + amplify</span>
                  <TagMark />
                </div>
                <h2 className="bc-h2 bc-h2--tight" data-rv="" style={{ "--d": 80 }}>
                  We make the ad. <br />
                  Then we make it travel.
                </h2>
              </div>
              <p className="bc-ampSub" data-rv="" style={{ "--d": 160 }}>
                The team that makes your ad also takes it <br className="bc-br" />
                across social and paid media.
              </p>
            </div>

            <div className="bc-flow" data-rv="">
              <div className="bc-step bc-step--1">
                <p className="bc-stepLabel"><b>01</b>We make it</p>
                <div className="bc-film">
                  <img src={`${BCI}helium-wide.webp`} alt="The Helium brand film being shot" loading="lazy" />
                  <span className="bc-filmCorners" aria-hidden="true" />
                  <span className="bc-filmRec" aria-hidden="true">REC</span>
                  <span className="bc-filmSpec" aria-hidden="true">4K &middot; 24 fps</span>
                  <span className="bc-filmPlay" aria-hidden="true" />
                  <span className="bc-filmName" aria-hidden="true">Brand film &middot; 0:30</span>
                </div>
                <ul className="bc-chips bc-formats">
                  {FORMATS.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>

              <span className="bc-arrow bc-arrow--1" aria-hidden="true" />

              <div className="bc-step bc-step--2">
                <p className="bc-stepLabel"><b>02</b>Social spreads it</p>
                <div className="bc-phones" aria-hidden="true">
                  {PHONES.map((ph) => (
                    <div className="bc-phone" key={ph.handle}>
                      <img src={`${BCI}helium-reel.webp`} alt="" loading="lazy" />
                      <span className="bc-phoneHandle">
                        <i className={`bc-dot bc-dot--${ph.dot}`} />
                        {ph.handle}
                      </span>
                      <span className="bc-phoneRail">
                        <i />
                        <em>00K</em>
                        <i />
                        <i />
                      </span>
                      <span className="bc-phoneCap">
                        <i />
                        <i />
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <span className="bc-arrow bc-arrow--2" aria-hidden="true" />

              <div className="bc-step bc-step--3">
                <p className="bc-stepLabel"><b>03</b>Paid pushes it</p>
                <div className="bc-ads" aria-hidden="true">
                  <div className="bc-ad">
                    <div className="bc-adHead">
                      <i className="bc-adAvatar" />
                      <span>
                        <i className="bc-adName" />
                        Sponsored
                      </span>
                    </div>
                    <img src={`${BCI}helium-wide.webp`} alt="" loading="lazy" />
                    <div className="bc-adFoot">
                      <span>
                        <i />
                        <i />
                      </span>
                      <b>Install now</b>
                    </div>
                  </div>
                  <div className="bc-ad bc-ad--search">
                    <span>Sponsored &middot; yourbrand.com</span>
                    <i className="bc-adLine bc-adLine--violet" />
                    <i className="bc-adLine" />
                    <i className="bc-adLine bc-adLine--short" />
                  </div>
                </div>
              </div>
            </div>

            <Reveal className="bc-stages" threshold={0.4}>
              {STAGES.map((st) => (
                <div className="bc-stage" key={st.label}>
                  <span>{st.label}</span>
                  <i className={`bc-track${st.tone ? ` bc-track--${st.tone}` : ""}`}>
                    <b style={{ "--fill": st.fill }} />
                  </i>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        <section className="bc-first">
          <div className="ab-tagwrap" data-rv="">
            <span className="ab-tag">Product first</span>
            <TagMark />
          </div>
          {/* the lines rise one after another, then a bar wipes across "product" */}
          <h2 className="bc-firstH" data-rv="" style={{ "--d": 120 }}>
            <span className="bc-firstL" style={{ "--i": 0 }}>People can forget the ad.</span>{" "}
            <span className="bc-firstL" style={{ "--i": 1 }}>They can forget the celebrity.</span>{" "}
            <span className="bc-firstL" style={{ "--i": 2 }}>
              They should remember the <mark><span>product.</span></mark>
            </span>
          </h2>
        </section>

        <section className="bc-formula">
          <div className="ab-tagwrap" data-rv="">
            <span className="ab-tag">The Vidrow Formula</span>
            <TagMark />
          </div>
          <div className="bc-eq" data-rv="">
            <span className="bc-eqBox">Most logical process</span>
            <span className="bc-eqOp" aria-hidden="true">+</span>
            <span className="bc-eqBox">Most crazy idea</span>
            <span className="bc-eqOp" aria-hidden="true">=</span>
            <span className="bc-eqBox bc-eqBox--pvf">
              <strong>PVF</strong>
              <small>Product Virality Fit</small>
            </span>
          </div>
          <p className="bc-formulaSub" data-rv="" style={{ "--d": 240 }}>
            PVF is the reason people share your ad is the reason they buy your product.
          </p>
        </section>

        <section className="bc-process">
          <BcFilm />
        </section>

        <section className="bc-featured">
          <div className="bc-featHead">
            <div>
              <div className="ab-tagwrap" data-rv="">
                <span className="ab-tag">Works</span>
                <TagMark />
              </div>
              <h2 className="bc-h2 bc-procH bc-featuredH" data-rv="" style={{ "--d": 80 }}>Featured Works</h2>
            </div>
            <a className="csl-cta bc-cta" href="/work" data-rv="" style={{ "--d": 160 }}>
              <span>See all works</span>
              <span className="csl-ctaIcon">
                <Step />
              </span>
            </a>
          </div>

          <div className="sw-grid bc-featGrid">
            {FEATURED.map((w, i) => {
              const corner = SW_CORNERS[i % SW_CORNERS.length];
              return (
                <a key={w.title} className="sw-item" href={w.href} data-rv="" style={{ "--d": (i % 3) * 90 }}>
                  <span className="sw-shot">
                    <img src={`${BCI}${w.img}`} alt={`${w.title} - ${w.client}`} loading="lazy" decoding="async" />
                  </span>
                  <span className="sw-body">
                    <h3 className="sw-name">{w.title}</h3>
                    <span className="sw-client">{w.client}</span>
                    <span className="sw-view">
                      View Work <WyMark />
                    </span>
                  </span>
                  <svg
                    className="sw-corner"
                    aria-hidden="true"
                    viewBox={`0 0 ${corner.w} ${corner.h}`}
                    style={{ width: `calc(${corner.w} * var(--cu))` }}
                    shapeRendering="crispEdges"
                  >
                    {corner.cells.map(([c, r], k) => (
                      <rect key={`${c}-${r}`} x={c} y={r} width="1.01" height="1.01" fill="#F5F978" style={{ "--k": k, "--cx": corner.w - 1 - c }} />
                    ))}
                  </svg>
                </a>
              );
            })}
          </div>
        </section>
      </main>

      <BcMotion />
      <BcPhone />
      <Footer />
    </>
  );
}
