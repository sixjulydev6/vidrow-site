import SiteNav from "../components/SiteNav";
import Footer from "../components/Footer";
import TagMark from "../components/TagMark";
import AboutFounders from "../components/AboutFounders";
import AboutTeam from "../components/AboutTeam";
import AboutProof from "../components/AboutProof";
import AboutHow from "../components/AboutHow";

export const metadata = {
  title: "About Us | Vidrow",
  description:
    "Meet the founders and the largely IIT Kanpur team behind Vidrow, a marketing partner that invests in the startups it works with and plans each stage of growth with founders.",
};

// the black band of proof cards
const PROOF = [
  {
    tag: "Recognition",
    title: "Forbes 30 Under 30 Asia",
    body: "Vidrow\u2019s co-founder Aditya Raj Somani was named to the Forbes 30 Under 30 Asia 2025 list in the Social Media, Marketing & Advertising category.",
  },
  {
    tag: "First Startup",
    title: "HPF Films \u2192 Acquired by ShareChat, 2020",
    body: "Aditya and Anushank built and ran HPF Films to a million-dollar revenue mark before its acquisition by ShareChat in 2020.",
  },
  {
    tag: "Foundation",
    title: "IIT Kanpur Engineering-First Team",
    body: "Both founders and the core team come from IIT Kanpur. Ex-Drama and Films Club members of IIT Kanpur, they bring the best blend of creativity, analytics and strategy.",
  },
];

// "We invest capital": three numbered grey cards
const INVEST = [
  {
    label: "01. Why we invest",
    title: ["We only win when", "you win."],
    body: [
      "Our investment ties our upside to your valuation, not our service invoice. We chase business targets rather than vanity metrics. This is our way of saying that we believe in the founder and we want to build alongside them. This is real skin in the game.",
    ],
  },
  {
    label: "02. Who we back",
    title: ["Ambitious founders, from", "pre-seed to Series C."],
    body: [
      "We back startups from pre-seed to Series C, led by founders with aggressive ambitions. We look for products where marketing can make a real difference to growth: categories where sharper positioning, better creative and smarter performance marketing can change the trajectory of a company.",
      "If marketing can be your unfair advantage, we\u2019d like to talk.",
    ],
  },
  {
    label: "03. What you get",
    title: ["Capital, plus a marketing", "team in your corner."],
    body: [
      "We build the traction founders take into investor meetings: user growth, lower CAC and the revenue that makes the next round happen. As investors, that next round matters just as much to us as it does to the founders.",
      "With our investment, founders get more than capital. They get a marketing partner for the whole journey, through thick and thin. When they launch a new product, enter a new market, pivot completely or prepare for the next raise, they will always have an experienced marketing team in their corner.",
    ],
  },
];

// "How Vidrow works": four cards, one open at a time (see AboutHow.jsx)
const HOW = [
  {
    title: "Your out-of-house marketing team.",
    lines: ["Your out\u2011of\u2011house", "marketing team."],
    body: "We act as your marketing function, not a supplier to it. When a problem appears (a new channel, a pivot, a fundraise deadline that changes everything), we engage like a team member, not a vendor waiting for a brief. The scope expands and contracts with where you are.",
  },
  {
    title: "We say no to transactional work.",
    lines: ["We say no to", "transactional work."],
    body: "If you come to us with \u201c20 videos, one week, here\u2019s the money\u201d, we\u2019ll pass. Not because we can\u2019t. Because that\u2019s not how meaningful work happens. We want the problem first. Every engagement starts with a conversation about where you are and what you\u2019re trying to unlock.",
  },
  {
    title: "Engineering mindset, creative output.",
    lines: ["Engineering mindset,", "creative output."],
    body: "The team thinks in numbers first. Creativity is built on top of that. Most of our team comes from engineering and analytical backgrounds, IIT and equivalent. What that means in practice: every creative decision is tied to an outcome it\u2019s supposed to produce.",
  },
  {
    title: "Deep over wide, always.",
    lines: ["Deep over wide,", "always."],
    body: "We\u2019d rather work deeply with five clients than superficially with fifty. Our client base is intentionally small. When you work with us, you get senior attention, not a junior team handling your account while the principals are elsewhere.",
  },
];

export default function AboutPage() {
  return (
    <>
      <header className="hx-bar hx-bar--page">
        <SiteNav logoHref="/" />
      </header>
      <div className="hx-bar-gap" aria-hidden="true" />

      <main className="abx-hero">
        <div className="abx-heroIn">
          <div className="ab-tagwrap">
            <span className="ab-tag">About Us</span>
            <TagMark />
          </div>
          <h1 className="abx-heroH">
            We exist because founders deserve <br className="abx-br" />
            <mark>better marketing</mark> in early stages.
          </h1>
        </div>
        <a className="abx-scroll" href="#proof" aria-label="Scroll to the next section">
          <span>Scroll</span>
          <i aria-hidden="true" />
        </a>
      </main>

      <section className="ab-proof" id="proof">
        <AboutProof cards={PROOF} />
      </section>

      <section className="abx-invest">
        <div className="abx-head">
          <div className="ab-tagwrap">
            <span className="ab-tag">Not an agency, but a partner</span>
            <TagMark />
          </div>
          <h2 className="abx-h">
            We invest capital in the <br className="abx-br" />
            startups we work with
          </h2>
        </div>

        <div className="abx-invGrid">
          {INVEST.map((c) => (
            <article className="abx-inv" key={c.label}>
              <p className="abx-invLabel">{c.label}</p>
              <h3>
                {c.title[0]} <br className="abx-br" />
                {c.title[1]}
              </h3>
              {c.body.map((para, k) => (
                <p className="abx-invBody" key={k}>{para}</p>
              ))}
            </article>
          ))}
        </div>
      </section>

      <section className="abx-how">
        <div className="abx-head">
          <div className="ab-tagwrap">
            <span className="ab-tag">How Vidrow Works</span>
            <TagMark />
          </div>
          <h2 className="abx-h">
            Your problems become our problems. <br className="abx-br" />
            That&rsquo;s the only kind of partnership we build.
          </h2>
        </div>

        <AboutHow cards={HOW} />
      </section>

      <AboutFounders />

      <AboutTeam />

      <Footer />
    </>
  );
}
