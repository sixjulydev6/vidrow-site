import SiteNav from "../../components/SiteNav";
import Footer from "../../components/Footer";
import TagMark from "../../components/TagMark";
import BcMotion from "../../components/BcMotion";
import MbAlpha from "../../components/MbAlpha";
import BcProcess from "../../components/BcProcess";
import MbPhone from "../../components/MbPhone";
import "./mb-phone.css";

export const metadata = {
  title: "Media Buying | Vidrow",
  description:
    "Vidrow's expert media buyers manage your ad spend on Meta, Google and TikTok, backed by our own algorithms and the tooling your account deserves.",
};

const BRANDS = [
  { name: "Helium", logo: "/partnership/helium.svg" },
  { name: "PlatinumRx", logo: "/partnership/platinumRx.svg" },
  { name: "Masai", logo: "/partnership/MASAI.svg" },
  { name: "ApnaMart", logo: "/logos/apnamart-wordmark.svg?v=2" },
  { name: "Vyapar", logo: "/partnership/vyapar.svg" },
  { name: "Seekho", logo: "/partnership/seekho.svg" },
  { name: "GoodScore", logo: "/partnership/goodscore.svg" },
];

// each card's yellow block in its bottom-right corner: a grid of w x h units
// and the filled [col, row] cells
const CHANNELS = [
  {
    name: "Meta",
    icon: "meta",
    surfaces: "Facebook · Instagram",
    points: [
      "Advantage+ and manual campaign structures",
      "Pixel and Conversions API set up right",
      "Native creative for Reels, Stories and Feed",
      "Regional language testing at scale",
    ],
    corner: { w: 3, h: 2, cells: [[1, 0], [2, 0], [0, 1], [1, 1], [2, 1]] },
  },
  {
    name: "Google",
    icon: "google",
    surfaces: "Search · YouTube · Performance Max · App campaigns",
    points: [
      "App campaigns for installs and in-app events",
      "Search and Performance Max for high-intent demand",
      "YouTube for reach and brand recall",
      "GA4 and offline conversion tracking",
    ],
    corner: { w: 2, h: 3, cells: [[1, 0], [1, 1], [0, 2], [1, 2]] },
  },
  {
    name: "TikTok",
    icon: "tiktok",
    surfaces: "In-Feed · Spark Ads · Smart+",
    points: [
      "Campaigns for your markets outside India",
      "Spark Ads with creator content",
      "TikTok Pixel and Events API set up right",
      "Native 9:16 creative from our editors",
    ],
    corner: { w: 2, h: 2, cells: [[0, 0], [0, 1], [1, 1]] },
  },
];

function MetaLogo() {
  return (
    <svg viewBox="0 0 48 28" aria-hidden="true">
      <path
        d="M4 17c0-6.5 3.4-12 7.8-12 4.4 0 7.4 4.2 12.2 11.8C28.8 24.4 31.6 25 34 25c3.6 0 6-3 6-8s-2.6-12-7.6-12c-4.2 0-7.2 4.4-11.6 11.6C16.8 22.4 14.6 25 11 25 7 25 4 21.6 4 17z"
        fill="none"
        stroke="#0866FF"
        strokeWidth="4.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GoogleLogo() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

const TIKTOK_NOTE =
  "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z";

function TikTokLogo() {
  return (
    <svg viewBox="2 0 21 23" aria-hidden="true">
      <path fill="#25F4EE" d={TIKTOK_NOTE} transform="translate(-.6 -.6)" />
      <path fill="#FE2C55" d={TIKTOK_NOTE} transform="translate(.6 .6)" />
      <path fill="#111" d={TIKTOK_NOTE} />
    </svg>
  );
}

// "Numbers founders take to their board": three case studies, with the
// cut-outs and panel colours of their Deep Dives cards
const RESULTS = [
  {
    kind: "st",
    name: "Stealth App",
    stat: "300k",
    body: "Paid users in 80 days, starting from zero.",
    img: "/deepdrive-new/3.webp",
    href: "/case-study/stealth-app",
  },
  {
    kind: "ma",
    name: "Masai School",
    logo: "/deepdrive-new/masai-logo.webp",
    stat: "20x",
    body: "Growth in performance marketing in 10 months.",
    img: "/deepdrive-new/4.webp",
    href: "/case-study/masai",
  },
  {
    kind: "se",
    name: "Seekho",
    logo: "/deepdrive-new/seekho-logo.webp",
    stat: "\u221223%",
    body: "CAC with celebrity performance marketing.",
    img: "/deepdrive-new/9.webp",
    href: "/case-study/seekho",
  },
];

const LOGOS = { meta: MetaLogo, google: GoogleLogo, tiktok: TikTokLogo };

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
  title: ["Find Out Where Your", "Ad Spend Is Leaking."],
  body: "Share view access to your Meta or Google account. We\u2019ll tell you what to cut, scale and test next.",
  primary: { label: "Get free ad audit", short: "Free ad audit", href: "/contact" },
  secondary: { label: "See our work", short: "See work", href: "/work" },
};

export default function MediaBuyingPage() {
  return (
    <>
      <header className="hx-bar hx-bar--page">
        <SiteNav logoHref="/" />
      </header>
      <div className="hx-bar-gap" aria-hidden="true" />

      <main className="bc mb">
        <section className="bc-hero">
          <div className="bc-heroIn mb-heroIn">
            <div className="bc-copy">
              <div className="ab-tagwrap">
                <span className="ab-tag">Media Buying</span>
                <TagMark />
              </div>
              <h1 className="bc-h mb-h">
                Algorithms Buy Your <br className="bc-br" />
                Media. Experts <br className="bc-br" />
                Design the Strategy.
              </h1>
              <p className="bc-sub mb-sub">
                Vidrow&rsquo;s expert media buyers manage your ad spend, backed by our own algorithms and the tooling your
                account deserves.
              </p>
              <div className="mb-ctas">
                <a className="csl-cta bc-cta mb-cta" href="/contact">
                  <span data-short="Free ad audit">Get free ad audit</span>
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
              <div className="bc-tile mb-tile mb-tile--logo" style={{ "--i": 0 }}>
                <span className="mb-logo mb-logo--meta"><MetaLogo /></span>
                <span className="sr-only">Meta</span>
              </div>

              <div className="bc-tile mb-tile mb-spend" style={{ "--i": 1 }} aria-label="Total spend, up 12.4%">
                <span className="mb-spendHead">
                  Total spend <em>&#8599; 12.4%</em>
                </span>
                <strong>&#8377;38,42,610</strong>
                <svg className="mb-spendChart" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
                  <polyline className="mb-line mb-line--violet" pathLength="100" points="0,22 12,21 22,19 32,22 42,23 52,26 60,22 70,25 80,24 90,26 100,24" />
                  <polyline className="mb-line" pathLength="100" points="0,18 12,19 22,17 32,14 42,18 52,22 60,18 70,21 80,20 90,23 100,21" />
                </svg>
              </div>

              <div className="bc-tile bc-stat bc-stat--violet" style={{ "--i": 2 }}>
                <strong data-count="1050">&#8377;1000Cr+</strong>
                <span>Ad spend behind our creative playbook</span>
              </div>

              <div className="bc-tile bc-stat bc-stat--acid" style={{ "--i": 3 }}>
                <strong data-count="1110">&minus;38%</strong>
                <span>CAC while revenue kept climbing</span>
              </div>

              <div className="bc-tile mb-tile mb-ad" style={{ "--i": 4 }}>
                <img src="/services/media-buying/hero-ai.webp" alt="AI ad for Oolka" />
                <span className="mb-adBtn" aria-hidden="true">Install now</span>
              </div>

              <div className="bc-tile mb-tile mb-tile--logo mb-tile--ink" style={{ "--i": 5 }}>
                <span className="mb-logo"><GoogleLogo /></span>
                <span className="sr-only">Google</span>
              </div>

              {/* an ad test: two creator ads live, the winner picked once the tiles are in */}
              <div className="bc-tile mb-tile mb-test" style={{ "--i": 6 }} aria-label="Two ads tested live, the winner picked">
                <span className="mb-liveTag" aria-hidden="true">Live</span>
                <span className="mb-tt mb-tt--l"><img src="/services/media-buying/aiface.webp" alt="" /></span>
                <span className="mb-tt mb-tt--w"><img src="/services/media-buying/shop.webp" alt="" /></span>
                <i className="mb-ttOk" aria-hidden="true" />
              </div>

              <div className="bc-tile bc-stat bc-stat--ink" style={{ "--i": 7 }}>
                <small>Up to</small>
                <strong data-count="1250">10X</strong>
                <span>User acquisition growth in three months</span>
              </div>

              <div className="bc-tile mb-tile mb-tile--logo" style={{ "--i": 8 }}>
                <span className="mb-logo mb-logo--tiktok"><TikTokLogo /></span>
                <span className="sr-only">TikTok</span>
              </div>
            </div>
          </div>
        </section>

        <section className="bc-brands" aria-label="Brands we buy media for">
          <p className="bc-brandsLabel" data-rv="">Media and creative partner to 50+ startups, Seed to Series D</p>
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

        <section className="bc-kinds mb-channels" id="channels">
          <div className="mb-chHead">
            <div>
              <div className="ab-tagwrap" data-rv="">
                <span className="ab-tag">Channels</span>
                <TagMark />
              </div>
              <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
                Meta, Google and TikTok, <br className="bc-br" />
                Run End to End.
              </h2>
            </div>
            <p className="mb-chSub" data-rv="" style={{ "--d": 160 }}>
              Where startups find their users, in India and abroad. One plan across all three, so budget moves to
              whatever is working.
            </p>
          </div>

          <div className="bc-cards">
            {CHANNELS.map((ch, i) => {
              const Logo = LOGOS[ch.icon];
              return (
                <article className="bc-card mb-card" key={ch.name} data-rv="" style={{ "--d": i * 90 }}>
                  <span className={`mb-cardIcon mb-logo--${ch.icon}`}>
                    <Logo />
                  </span>
                  <h3>{ch.name}</h3>
                  <p className="mb-surfaces">{ch.surfaces}</p>
                  <ul className="mb-points">
                    {ch.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <Corner corner={ch.corner} />
                </article>
              );
            })}
          </div>
        </section>
        <section className="mb-tool" id="alpha">
          <div className="mb-toolIn">
            <div className="mb-chHead mb-toolHead">
              <div>
                <div className="ab-tagwrap" data-rv="">
                  <span className="ab-tag">Tooling</span>
                  <TagMark />
                </div>
                <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
                  Meet Alpha. <br />
                  Your Ad Spend Optimiser.
                </h2>
              </div>
              <p className="mb-chSub" data-rv="" style={{ "--d": 160 }}>
                Alpha is Vidrow&rsquo;s in-house media buying engine. Every partner gets a live Alpha dashboard, plus an
                MCP server to ask anything about the account in plain English.
              </p>
            </div>
            <MbAlpha />
          </div>
        </section>

        <section className="mb-why">
          <div className="mb-whyIn">
            <div className="ab-tagwrap" data-rv="">
              <span className="ab-tag">Why Vidrow</span>
              <TagMark />
            </div>
            <h2 className="mb-whyH" data-rv="" style={{ "--d": 80 }}>
              From Creative to Media Buying, <br className="bc-br" />
              With a Unified Strategy.
            </h2>
            <div className="mb-eq bc-eq" data-rv="">
              <div className="mb-eqBox">
                <h3>We make ads</h3>
                <p>UGC, AI and celebrity-led ads from our in-house editors, built on what&rsquo;s already winning in your account.</p>
              </div>
              <span className="mb-eqOp" aria-hidden="true">+</span>
              <div className="mb-eqBox">
                <h3>We buy media</h3>
                <p>Expert buyers and Alpha run your spend on Meta, Google and TikTok, every day.</p>
              </div>
              <span className="mb-eqOp" aria-hidden="true">=</span>
              <div className="mb-eqBox mb-eqBox--acid">
                <h3>{"End\u2011to\u2011end "}<br />ownership</h3>
                <b>of the acquisition funnel</b>
                <p>From first impression to paying user, one team owns the numbers.</p>
              </div>
            </div>
            <p className="mb-whySub" data-rv="" style={{ "--d": 240 }}>
              Most brands split ads and media between two agencies with two plans. At Vidrow one strategy runs through
              both. The team that makes your ads also buys your media, so what we learn from spend goes straight into the
              next ad.
            </p>
          </div>
        </section>
        <section className="mb-how">
          <BcProcess
            tag="How It Works"
            title="Every Ad Earns Its Budget."
            note={
              <>
                Every campaign runs as a controlled test. <br className="bc-br" />
                Budget follows the results, not opinions.
              </>
            }
          />
        </section>

        <section className="bc-kinds mb-results" id="results">
          <div className="mb-chHead">
            <div>
              <div className="ab-tagwrap" data-rv="">
                <span className="ab-tag">Results</span>
                <TagMark />
              </div>
              <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
                Numbers Founders Take to <br className="bc-br" />
                Their Board.
              </h2>
            </div>
            <p className="mb-chSub" data-rv="" style={{ "--d": 160 }}>
              A few outcomes from partners we&rsquo;ve scaled. <br className="bc-br" />
              Full breakdowns are in the case studies.
            </p>
          </div>

          <div className="mb-res">
            {RESULTS.map((r, i) => (
              <a key={r.kind} className={`mb-resCard mb-resCard--${r.kind}`} href={r.href} data-rv="" style={{ "--d": i * 90 }}>
                <span className="mb-resShot">
                  {r.logo ? (
                    <img className="mb-resLogo" src={r.logo} alt={r.name} loading="lazy" />
                  ) : (
                    <span className="mb-resName">{r.name}</span>
                  )}
                  <img className="mb-resImg" src={r.img} alt="" loading="lazy" />
                  <strong className="mb-resStat" data-count={i * 90}>{r.stat}</strong>
                </span>
                <span className="mb-resBody">
                  <h3>{r.name}</h3>
                  <p>{r.body}</p>
                  <span className="mb-resLink">
                    Read case study <Step />
                  </span>
                </span>
              </a>
            ))}
          </div>
        </section>
      </main>

      <BcMotion />
      <MbPhone />
      <Footer cta={FOOTER_CTA} />
    </>
  );
}
