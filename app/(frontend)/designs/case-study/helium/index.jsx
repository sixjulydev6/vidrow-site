// Case study design "helium": the page's shell and its sections.
// Generated from app/(frontend)/case-study/helium/page.js; every text, image,
// list and film in a section comes from the CMS (d), with today's content as
// the default (see ./content.js).
import { lines, items, films, texts } from "../../kit.jsx";
import Footer from "../../../components/Footer";
import SiteNav from "../../../components/SiteNav";
import CspHooksRow from "../../../components/CspHooksRow";
import { DeepDiveCards } from "../../../components/CaseStudies";
import CspSectionNav from "../../../components/CspSectionNav";
import SeekhoFilms from "../../../components/SeekhoFilms";
import { CAMPAIGNS } from "../../../data/campaigns";



const SECTIONS = [
  { id: "csp-sec-hero", label: "Overview" },
  { id: "csp-sec-results", label: "90 Days" },
  { id: "csp-sec-selling", label: "The Product" },
  { id: "csp-sec-challenge", label: "The Challenge" },
  { id: "csp-sec-belief", label: "The Belief Gap" },
  { id: "csp-sec-flip", label: "The Flip" },
  { id: "csp-sec-brief", label: "The Brief" },
  { id: "csp-sec-buy", label: "How They Buy" },
  { id: "csp-sec-under", label: "The Underdog" },
  { id: "csp-sec-msg", label: "The Message" },
  { id: "csp-sec-hooks", label: "Brand Ads" },
  { id: "csp-sec-reasons", label: "Five Reasons" },
  { id: "csp-sec-chan", label: "The Channels" },
  { id: "csp-sec-cast", label: "The Casting" },
  { id: "csp-sec-focus", label: "The Focus" },
  { id: "csp-sec-founder", label: "The Founder" },
  { id: "csp-sec-films", label: "One Reason Each" },
  { id: "csp-sec-recap", label: "Where We Are" },
  { id: "csp-sec-ads", label: "Ten Ads" },
  { id: "csp-sec-reviews", label: "The Reviews" },
  { id: "csp-sec-social", label: "Social" },
  { id: "csp-sec-journey", label: "The Journey" },
  { id: "csp-sec-talk", label: "Word of Mouth" },
  { id: "csp-sec-investors", label: "The Investors" },
  { id: "csp-sec-more", label: "More Stories" },
];

// the rail flips light-on-dark over these two dark panels
const DARK_SECTIONS = ["csp-sec-focus", "csp-sec-films"];

// "We engineered the whole journey": five touchpoints, the last one the checkout tick
const JOURNEY = [
  {
    when: "They saw it",
    title: "Brand Films",
    desc: "Sumeet Vyas introduced Helium and built the first layer of trust.",
    img: "journey-1.webp",
  },
  {
    when: "They considered it",
    title: "Performance Ads",
    desc: "One sharp reason, delivered while they were still deciding.",
    img: "journey-2.webp",
  },
  {
    when: "They checked it",
    title: "The Website",
    desc: "The same face, so the brand felt familiar and consistent.",
    img: "journey-3.webp",
  },
  {
    when: "They trusted it",
    title: "YouTube Reviews",
    desc: "When they went looking for proof, Helium was already there.",
    img: "journey-4.webp",
  },
];

// the five Helium films from the campaign page (/campaign/helium), one reason each
const REASON_FILMS = CAMPAIGNS.helium.frames;
// the first four of the tall performance ads on the Helium ads campaign page (/campaign/helium-performance-ads)
const PERF_ADS = CAMPAIGNS["helium-performance-ads"].frames.slice(0, 4);
const REASON_CAPTIONS = [
  "It is the right size",
  "Anti-incumbent",
  "Service, honestly",
  "Built for your weather",
  "\u20b930 a day to run",
];

// the five surviving reasons, scattered around the centred headline —
// x/y are percentages of the section's own box, lifted from the design
const REASONS = [
  { n: "01", tag: "It\u2019s the right size", desc: "0.8 ton. You stop paying to cool air you never use.", x: 7, y: 25 },
  { n: "02", tag: "Anti-incumbent", desc: "No industry jargon. No unnecessary complexity.", x: 40, y: 5 },
  { n: "03", tag: "Service you actually need", desc: "You pay to fix what broke. Nothing sold upfront.", x: 74, y: 22 },
  { n: "04", tag: "Built for your weather", desc: "Mumbai is humid. Jaisalmer is dry. It adjusts.", x: 17, y: 72 },
  { n: "05", tag: "\u20b930 a day to run", desc: "The cheapest AC to own is the cheapest to run.", x: 72, y: 71 },
];


// the four headline numbers under "What happened in just 90 days?" — the
// last is the one called out in acid
const RESULTS = [
  { val: "2%", label: "of all ACs sold online in India" },
  { val: "3.5%", label: "market share on Amazon" },
  { val: "500", label: "ACs a day from their own website" },
  { val: "25,000", label: "Units sold within 90 days", hi: true },
];

// the three Ps that were already fixed before we came in — the fourth,
// promotion, is the acid banner underneath them
const FOUR_PS = [
  {
    tag: "Product",
    val: "0.8 ton",
    desc: "A size the category had never bothered to market.",
  },
  {
    tag: "Price",
    val: "₹16,999",
    desc: "Low enough to be read as cheap, which is the danger.",
  },
  {
    tag: "Place",
    val: "D2C website",
    desc: "A purchase people had only ever made in a shop or on a marketplace.",
  },
];

const CHALLENGES = [
  "Few people bought a ‘cheap’ AC.",
  "Few people bought a 0.8 ton AC.",
  "Few people bought an AC from a D2C website.",
];

// the same three objections read twice: first as the reason nobody believed
// (04), then flipped into the line we ran on (05)
const OBJECTIONS = [
  {
    claim: "Few people bought a cheap AC",
    why: "because cheap means bad quality.",
    flip: "but everyone will buy a great AC at a great price.",
  },
  {
    claim: "Few people bought a 0.8 ton AC",
    why: "because no brand ever marketed one.",
    flip: "because no one told them 0.8 ton is often all they need.",
  },
  {
    claim: "Few people bought an AC from a D2C site",
    why: "because it is an AC, not sunscreen.",
    flip: "because no one built a buying experience they could trust.",
  },
];

const BRIEF_POINTS = [
  {
    n: "01",
    tag: "The temptation",
    desc: "A low price, and the easiest ad in the category to make.",
  },
  {
    n: "02",
    tag: "The trap",
    desc: "Win on price in year one and you are the cheap brand forever.",
  },
  {
    n: "03",
    tag: "The brief",
    desc: "Make people want the product. Never the discount.",
  },
];

// the five moments a purchase is actually made across — the last one is the
// only one that ends in money, so it carries the acid quote
const BUY_STEPS = [
  {
    stage: "Discovery",
    title: "They see the brand",
    desc: "Scrolling Instagram or YouTube. Not shopping for an AC. The brand finds them.",
    quote: "“Never heard of this.”",
  },
  {
    stage: "Consideration",
    title: "They search about it",
    desc: "First proper look at the product. The question is whether this brand looks real.",
    quote: "“Is this a serious company?”",
  },
  {
    stage: "Conviction",
    title: "Convinced about value",
    desc: "A performance ad makes a single value proposition land. Now there is a reason to want it.",
    quote: "“Okay, but why this one?”",
  },
  {
    stage: "Validation",
    title: "They go looking for proof",
    desc: "YouTube reviews, Instagram profile, in someone else’s words, from people the brand does not pay.",
    quote: "“Does anyone independent back this?”",
  },
  {
    stage: "Purchase",
    title: "They order",
    desc: "Back to the same website, this time with the doubt already dealt with.",
    quote: "“Fine. Buying it.”",
    hi: true,
  },
];

const INCUMBENTS = ["Voltas", "LG", "Haier", "Daikin"];

const UNDERDOG_MOVES = [
  {
    n: "01",
    title: "Build something they remember.",
    desc: "A new brand gets one line in someone’s head, if that. It has to be repeatable, and it has to be worth repeating.",
  },
  {
    n: "02",
    title: "Fix what the category got wrong.",
    desc: "Every old industry has habits nobody defends. Oversized units. Jargon. Service sold upfront. Free material.",
  },
  {
    n: "03",
    title: "Then run straight at the giants.",
    desc: "A new entrant that names the incumbent gets something the incumbent cannot buy: people who want it to win.",
  },
];

// the five messages read across: the habit of the category on one side,
// where Helium stood on the other
const MESSAGES = [
  {
    n: "01",
    title: "It is the right size",
    category: "A 1.5 ton unit pushed as the safe default, into Indian rooms that never needed one.",
    helium: "0.8 ton, sized for the room. You stop paying to cool air you never use.",
  },
  {
    n: "02",
    title: "Anti-incumbent",
    category: "Sold on star ratings, inverter grades and compressor jargon a buyer cannot decode.",
    helium: "No jargon. The product explained in the words the buyer would use.",
  },
  {
    n: "03",
    title: "Service you actually need",
    category: "Annual contracts and extended cover sold upfront, before anything has broken.",
    helium: "You pay to fix what broke. Nothing sold before it is needed.",
  },
  {
    n: "04",
    title: "Built for your weather",
    category: "One national specification. The same machine for a humid coast and a dry desert.",
    helium: "It adjusts. Mumbai is humid, Jaisalmer is dry, and the AC knows the difference.",
  },
  {
    n: "05",
    title: "₹30 a day to run",
    category: "Compete on sticker price and festive discounts. The running cost is your problem.",
    helium: "The cheapest AC to own is the cheapest to run. ₹30 a day.",
  },
];

// the channels split by one rule: could we read what came back from it
const CHANNELS_IN = [
  {
    name: "Instagram Ads",
    desc: "Cost per click, cost per order, readable in the same week you spent it.",
  },
  {
    name: "Google Ads",
    desc: "The intent is already there. You see the search, the click and the sale.",
  },
  {
    name: "YouTube Reviews",
    desc: "Creator reviews tracked through links, providing third-party proof of brand credibility.",
  },
];

const CHANNELS_OUT = [
  {
    name: "Billboards",
    desc: "No way to tie a rupee spent to a rupee that came back.",
  },
  {
    name: "TV ads",
    desc: "Large minimums, and an answer that arrives a quarter late.",
  },
];

// how the casting call was made, as four steps and then the two things a
// known face actually buys you
const CASTING = [
  { n: "01", title: "A known\nface", desc: "The only thing that fixes trust fast." },
  { n: "02", title: "Budget\ncapped", desc: "Before any name is discussed." },
  { n: "03", title: "Audience\nsurveyed", desc: "A shortlist, measured." },
  { n: "04", title: "Sumeet\nVyas", desc: "Survey-picked, not guessed." },
];

const CASTING_WHY = [
  {
    n: "01",
    tag: "Credibility",
    desc: "A known person lends the brand belief it has not earned yet.",
  },
  {
    n: "02",
    tag: "Decent attention",
    desc: "A recognisable face buys the first three seconds.",
  },
];

const FOUNDER_POINTS = [
  {
    n: "01",
    tag: "It cannot be copied",
    desc: "A hired face is available to anyone with a budget. The person who built the product is not. It made the ads unmistakably ours.",
  },
  {
    n: "02",
    tag: "It puts someone on the hook",
    desc: "Putting your own face on a claim means you carry the consequence of it being wrong. Buyers read that, even if they never say it.",
  },
  {
    n: "03",
    tag: "People back the underdog",
    desc: "Building in public reads as confidence. For a four-month-old brand, a founder on camera is the cheapest version of it.",
  },
];

const HOOKS = [
  {
    n: "01",
    title: "Every reason\nto buy",
    desc: "Written as its own ad.",
  },
  {
    n: "02",
    title: "Communication\ntesting ads",
    desc: "All of them, live, together.",
  },
  {
    n: "03",
    title: "The market\npicked",
    desc: "We picked the winning message on the test results.",
  },
  {
    n: "04",
    title: "Top 5\ncommunications",
    desc: "That actually landed.",
  },
];

export function Shell({ children, rail }) {
  return (
    <>
    <main className="csp">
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
        <div className="csp-hl-head">
          <div>
            <h1 className="csp-hl-h">{lines(d.title)}</h1>
          </div>
          <p className="csp-hl-note">{lines(d.text)}</p>
        </div>

        <div className="csp-hl-banner">
          <img fetchPriority="high"
            src={d.image}
            alt={d.imageAlt}
          />
          <span className="csp-bannerTag">
            <img src={d.image2} alt={d.imageAlt2} />
          </span>
        </div>

        <div className="csp-hl-meta">
          <span>{lines(d.text2)}</span>
          <span>{lines(d.text3)}</span>
        </div>
      </div>
  ),
  "results": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-hl-results" id="csp-sec-results">
          <div className="csp-hl-eyebrow">
            <span className="csp-hl-eyebrowDot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="csp-hl-rh">{lines(d.heading)}</h2>
          <p className="csp-hl-rsub">{lines(d.text)}</p>

          <div className="csp-hl-stats">
            {items(d.results, RESULTS, ["val","label"]).map((r) => (
              <div className={`csp-hl-stat${r.hi ? " hi" : ""}`} key={r.val}>
                <b>{r.val}</b>
                <span>{r.label}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
  ),
  "selling": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-ps" id="csp-sec-selling">
          <div className="csp-hl-eyebrow">
            <span className="csp-hl-eyebrowDot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="csp-hl-rh">{lines(d.heading)}</h2>
          <p className="csp-hl-rsub">{lines(d.text)}</p>

          <div className="csp-psCards">
            {items(d.fourPs, FOUR_PS, ["tag","val","desc"]).map((p) => (
              <div className="csp-psCard" key={p.tag}>
                <span className="csp-psTag">{p.tag}</span>
                <b className="csp-psVal">{p.val}</b>
                <p className="csp-psDesc">{p.desc}</p>
              </div>
            ))}
          </div>

          <div className="csp-psBanner">
            <span className="csp-psTag">{lines(d.label2)}</span>
            <p>{lines(d.text2)}</p>
          </div>
        </section>
      </div>
  ),
  "challenge": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-chal" id="csp-sec-challenge">
          <div className="csp-hl-eyebrow">
            <span className="csp-hl-eyebrowDot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="csp-hl-rh">{lines(d.heading)}</h2>

          <ol className="csp-chalList">
            {texts(d.challenges).map((c, i) => (
              <li className="csp-chalRow" key={c}>
                <span className="csp-chalNum">{`0${i + 1}`}</span>
                <p className="csp-chalText">{c}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
  ),
  "belief": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-belief" id="csp-sec-belief">
          <div className="csp-hl-eyebrow">
            <span className="csp-hl-eyebrowDot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="csp-hl-rh">{lines(d.heading)}</h2>

          <div className="csp-objList">
            {items(d.objections, OBJECTIONS, ["claim","why","flip"]).map((o) => (
              <div className="csp-objRow csp-objRow--why" key={o.claim}>
                <p className="csp-objClaim">{o.claim}</p>
                <p className="csp-objAnswer">{o.why}</p>
              </div>
            ))}
          </div>

          <p className="csp-beliefAsk">{lines(d.text)}</p>
        </section>
      </div>
  ),
  "flip": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-flip" id="csp-sec-flip">
          <div className="csp-hl-eyebrow">
            <span className="csp-hl-eyebrowDot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="csp-hl-rh">{lines(d.heading)}</h2>

          <div className="csp-objList">
            {items(d.objections, OBJECTIONS, ["claim","why","flip"]).map((o) => (
              <div className="csp-objRow csp-objRow--flip" key={o.claim}>
                <p className="csp-objClaim">{o.claim}</p>
                <p className="csp-objAnswer">
                  <mark className="csp-objMark">{o.flip}</mark>
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
  ),
  "brief": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-brief" id="csp-sec-brief">
          <div className="csp-brief-head">
            <div>
              <div className="csp-hl-eyebrow">
                <span className="csp-hl-eyebrowDot" aria-hidden="true" />
                <b>{lines(d.number)}</b>{lines(d.label)}</div>
              <h2 className="csp-hl-rh">{lines(d.heading)}</h2>
            </div>
            <p className="csp-brief-copy">{lines(d.text)}</p>
          </div>

          <div className="csp-briefPoints">
            {items(d.briefPoints, BRIEF_POINTS, ["n","tag","desc"]).map((b) => (
              <div className="csp-briefPoint" key={b.n}>
                <span className="csp-underNum">{b.n}</span>
                <span className="csp-underMoveH">{b.tag}</span>
                <p className="csp-briefDesc">{b.desc}</p>
              </div>
            ))}
          </div>

          <p className="csp-briefClock">{lines(d.text2)}{" "}<b>{lines(d.bold)}</b>{" "}{lines(d.text3)}</p>
        </section>
      </div>
  ),
  "buy": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-buy" id="csp-sec-buy">
          <div className="csp-hl-eyebrow">
            <span className="csp-hl-eyebrowDot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="csp-hl-rh">{lines(d.heading)}</h2>
          <p className="csp-hl-rsub">{lines(d.text)}</p>

          <ol className="csp-buySteps">
            {items(d.buySteps, BUY_STEPS, ["stage","title","desc","quote"]).map((s, i) => (
              <li className={`csp-buyStep${s.hi ? " hi" : ""}`} key={s.stage}>
                <span className="csp-buyStage">{s.stage}</span>
                <span className="csp-buyDot">{i + 1}</span>
                <h3 className="csp-buyTitle">{s.title}</h3>
                <p className="csp-buyDesc">{s.desc}</p>
                <p className="csp-buyQuote">{s.quote}</p>
              </li>
            ))}
          </ol>

          <p className="csp-buyNote">{lines(d.text2)}</p>
        </section>
      </div>
  ),
  "under": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-under" id="csp-sec-under">
          <div className="csp-hl-eyebrow">
            <span className="csp-hl-eyebrowDot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>

          <div className="csp-under-head">
            <h2 className="csp-under-h">{lines(d.heading)}</h2>
            <p className="csp-under-copy">{lines(d.text)}</p>
          </div>

          <p className="csp-underLabel">{lines(d.label2)}</p>
          <div className="csp-underGiants">
            {(d.incumbents || []).map((b) => (
              <span className="csp-underGiant" key={b}>
                {b}
              </span>
            ))}
            <span className="csp-underGiantsNote">{lines(d.text2)}</span>
          </div>

          <div className="csp-underMoves">
            {items(d.underdogMoves, UNDERDOG_MOVES, ["n","title","desc"]).map((m) => (
              <div className="csp-underMove" key={m.n}>
                <span className="csp-underNum">{m.n}</span>
                <span className="csp-underMoveH">{m.title}</span>
                <p className="csp-underMoveDesc">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* the stepped black band — the notch on each side is cut with a
            clip-path, inside the same content column as the cards above */}
        <div className="csp-underBand">
          <p>{lines(d.text3)}{" "}<em>{lines(d.text6)}</em>{lines(d.text4)}{" "}<i>{lines(d.text7)}</i>{lines(d.text5)}</p>
        </div>
      </div>
  ),
  "msg": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-msg" id="csp-sec-msg">
          <div className="csp-hl-eyebrow">
            <span className="csp-hl-eyebrowDot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>

          <div className="csp-under-head">
            <h2 className="csp-under-h">{lines(d.heading)}</h2>
            <p className="csp-under-copy">{lines(d.text)}</p>
          </div>

          <div className="csp-msgTable">
            <div className="csp-msgHead">
              <span className="csp-msgCol">{lines(d.text2)}</span>
              <span className="csp-msgCol">{lines(d.text3)}</span>
              <span className="csp-msgCol csp-msgCol--hi">{lines(d.text4)}</span>
            </div>

            {items(d.messages, MESSAGES, ["n","title","category","helium"]).map((m) => (
              <div className="csp-msgRow" key={m.n}>
                <p className="csp-msgName">
                  <span className="csp-msgNum">{m.n}</span>
                  {m.title}
                </p>
                <p className="csp-msgCat">{m.category}</p>
                <p className="csp-msgHelium">{m.helium}</p>
              </div>
            ))}
          </div>

          <p className="csp-buyNote">{lines(d.text5)}</p>
        </section>
      </div>
  ),
  "hooks": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-hooks" id="csp-sec-hooks">
          <div className="csp-hl-eyebrow">
            <span className="csp-hl-eyebrowDot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>

          <h2 className="csp-hooks-h">{lines(d.heading)}</h2>
          <p className="csp-hooks-copy">{lines(d.text)}</p>

          <CspHooksRow hooks={items(d.hooks, HOOKS, ["n","title","desc"])} />
        </section>
      </div>
  ),
  "reasons": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-reasons" id="csp-sec-reasons">
          <h2 className="csp-reasons-h">{lines(d.heading)}</h2>
          {items(d.reasons, REASONS, ["n","tag","desc"]).map((r) => (
            <div className="csp-reason" key={r.n} style={{ "--x": `${r.x}%`, "--y": `${r.y}%` }}>
              <span className="csp-reason-num">{r.n}</span>
              <span className="csp-reason-tag">{r.tag}</span>
              <p className="csp-reason-desc">{r.desc}</p>
            </div>
          ))}
        </section>
      </div>
  ),
  "chan": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-chan" id="csp-sec-chan">
          <div className="csp-hl-eyebrow">
            <span className="csp-hl-eyebrowDot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>

          <div className="csp-under-head">
            <h2 className="csp-under-h">{lines(d.heading)}</h2>
            <p className="csp-under-copy">{lines(d.text)}</p>
          </div>

          <div className="csp-chanCols">
            <div>
              <p className="csp-underLabel csp-underLabel--muted">{lines(d.label2)}</p>
              {items(d.channelsIn, CHANNELS_IN, ["name","desc"]).map((c) => (
                <div className="csp-chanCard" key={c.name}>
                  <h3>{c.name}</h3>
                  <p>{c.desc}</p>
                </div>
              ))}
            </div>

            <div>
              <p className="csp-underLabel csp-underLabel--muted">{lines(d.label3)}</p>
              {items(d.channelsOut, CHANNELS_OUT, ["name","desc"]).map((c) => (
                <div className="csp-chanCard csp-chanCard--out" key={c.name}>
                  <h3>{c.name}</h3>
                  <p>{c.desc}</p>
                </div>
              ))}

              <div className="csp-chanNote">
                <span>{lines(d.text2)}</span>
                <p>{lines(d.text3)}</p>
              </div>
            </div>
          </div>

          <p className="csp-buyNote">{lines(d.text4)}</p>
        </section>
      </div>
  ),
  "cast": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-cast" id="csp-sec-cast">
          <div className="csp-hl-eyebrow">
            <span className="csp-hl-eyebrowDot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="csp-hl-rh">{lines(d.heading)}</h2>
          <p className="csp-castSub">{lines(d.text)}</p>

          <div className="csp-hooks-row csp-castRow">
            {items(d.casting, CASTING, ["n","title","desc"]).map((c) => (
              <div className="csp-hookCard" key={c.n}>
                <span className="csp-hookNum">{c.n}</span>
                <h3 className="csp-hookTitle">{c.title}</h3>
                <p className="csp-hookDesc">{c.desc}</p>
              </div>
            ))}
          </div>

          <div className="csp-castWhy">
            {items(d.castingWhy, CASTING_WHY, ["n","tag","desc"]).map((w) => (
              <div className="csp-castPoint" key={w.n}>
                <span className="csp-underNum">{w.n}</span>
                <span className="csp-underMoveH">{w.tag}</span>
                <p className="csp-castPointDesc">{w.desc}</p>
              </div>
            ))}
          </div>

          <p className="csp-buyNote">{lines(d.text2)}{" "}<em>{lines(d.text3)}</em>
          </p>
        </section>
      </div>
  ),
  "focus": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-focus" id="csp-sec-focus">
          <div className="csp-hl-eyebrow">
            <span className="csp-hl-eyebrowDot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>

          <h2 className="csp-focus-h">{lines(d.heading)}{" "}<em>{lines(d.text)}</em>{" "}{lines(d.heading2)}{" "}<i>{lines(d.text2)}</i>{" "}{lines(d.heading3)}</h2>

          <p className="csp-focus-copy">{lines(d.text3)}</p>

          <div className="csp-focusLine">
            <span>{lines(d.text4)}</span>
            <p>{lines(d.text5)}</p>
          </div>
        </section>
      </div>
  ),
  "founder": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-founder" id="csp-sec-founder">
          <div className="csp-hl-eyebrow">
            <span className="csp-hl-eyebrowDot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="csp-hl-rh">{lines(d.heading)}</h2>
          <p className="csp-castSub">{lines(d.text)}</p>

          <div className="csp-founderRow">
            <div className="csp-founderCard">
              <h3>{lines(d.subheading)}</h3>
              <p>{lines(d.text2)}</p>
            </div>

            {items(d.founderPoints, FOUNDER_POINTS, ["n","tag","desc"]).map((f) => (
              <div className="csp-founderPoint" key={f.n}>
                <span className="csp-underNum">{f.n}</span>
                <span className="csp-underMoveH">{f.tag}</span>
                <p className="csp-castPointDesc">{f.desc}</p>
              </div>
            ))}
          </div>

          <p className="csp-buyNote">{lines(d.text3)}{" "}<em>{lines(d.text4)}</em>
          </p>
        </section>
      </div>
  ),
  "films": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-films chx-films" id="csp-sec-films">
          <div className="csp-hl-eyebrow">
            <span className="csp-hl-eyebrowDot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="chx-films-h">{lines(d.heading)}</h2>
          <p className="chx-films-sub">{lines(d.text)}</p>

          <SeekhoFilms films={films(d.reasonFilms)} captions={(d.reasonCaptions || [])} className="chx-filmRow" />

          <p className="chx-films-note">{lines(d.text2)}</p>
        </section>
      </div>
  ),
  "recap": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-recap" id="csp-sec-recap">
          <div className="csp-hl-eyebrow">
            <span className="csp-hl-eyebrowDot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>

          <ol className="csp-buySteps csp-recapSteps">
            {items(d.buySteps, BUY_STEPS, ["stage","title","desc","quote"]).map((s, i) => (
              <li className={`csp-buyStep${s.hi ? " hi" : ""}`} key={s.stage}>
                <div className="csp-buyBody">
                  <span className="csp-buyStage">{s.stage}</span>
                  <span className="csp-buyDot">{i + 1}</span>
                  <h3 className="csp-buyTitle">{s.title}</h3>
                  <p className="csp-buyDesc">{s.desc}</p>
                </div>
                <p className="csp-buyQuote">{s.quote}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
  ),
  "ads": (d, ctx) => (
    <div className="csp-in">
        <section className="chx-ads" id="csp-sec-ads">
          <div className="csp-hl-eyebrow">
            <span className="csp-hl-eyebrowDot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="csp-hl-rh">{lines(d.heading)}</h2>

          <SeekhoFilms films={films(d.perfAds)} className="chx-adRow" />
        </section>
      </div>
  ),
  "reviews": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-reviews" id="csp-sec-reviews">
          <div className="csp-reviews-body">
            <div className="csp-reviews-copy">
              <div className="csp-hl-eyebrow">
                <span className="csp-hl-eyebrowDot" aria-hidden="true" />
                <b>{lines(d.number)}</b>{lines(d.label)}</div>
              <h2 className="csp-hl-rh">{lines(d.heading)}</h2>
              <p className="csp-reviews-lead">{lines(d.text)}</p>
              <p>{lines(d.text2)}</p>
              <p>{lines(d.text3)}</p>

              <div className="csp-reviewStat">
                <b>{lines(d.bold)}</b>
                <span>{lines(d.text4)}</span>
              </div>

              <p className="csp-buyNote">{lines(d.text5)}{" "}<em>{lines(d.text6)}</em>
              </p>
            </div>

            <figure className="csp-reviewShot">
              <img loading="lazy" decoding="async"
                src={d.image}
                alt={d.imageAlt}
              />
            </figure>
          </div>
        </section>
      </div>
  ),
  "social": (d, ctx) => (
    <div className="csp-in">
        <section className="chx-social" id="csp-sec-social">
          <div className="chx-social-copy">
            <div className="csp-hl-eyebrow">
              <span className="csp-hl-eyebrowDot" aria-hidden="true" />
              <b>{lines(d.number)}</b>{lines(d.label)}</div>
            <h2 className="csp-hl-rh">{lines(d.heading)}</h2>
            <p className="csp-hl-rsub">{lines(d.text)}</p>

            <div className="csp-hl-stats chx-social-stats">
              <div className="csp-hl-stat">
                <b>{lines(d.bold)}</b>
                <span>{lines(d.text2)}</span>
              </div>
              <div className="csp-hl-stat">
                <b>{lines(d.bold2)}</b>
                <span>{lines(d.text3)}</span>
              </div>
              <div className="csp-hl-stat hi">
                <b>{lines(d.bold3)}</b>
                <span>{lines(d.text4)}</span>
              </div>
            </div>

            <p className="csp-briefClock">{lines(d.text5)}</p>
          </div>

          <img loading="lazy" decoding="async"
            className="chx-social-shot"
            src={d.image}
            alt={d.imageAlt}
          />
        </section>
      </div>
  ),
  "journey": (d, ctx) => (
    <div className="csp-in">
        <section className="chx-journey" id="csp-sec-journey">
          <div className="csp-hl-eyebrow">
            <span className="csp-hl-eyebrowDot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="csp-hl-rh">{lines(d.heading)}</h2>
          <p className="csp-hl-rsub">{lines(d.text)}</p>

          <div className="chx-journeyRow">
            {items(d.journey, JOURNEY, ["when","title","desc","img"]).map((j) => (
              <div className="chx-touch" key={j.title}>
                <span className="chx-touchWhen">{j.when}</span>
                <h3 className="chx-touchTitle">{j.title}</h3>
                <p className="chx-touchDesc">{j.desc}</p>
                <img
                  className="chx-touchImg"
                  src={`/casestudy%20images/casestudy-helium/${j.img}`}
                  alt={j.title}
                  loading="lazy"
                />
              </div>
            ))}
            <div className="chx-touch chx-touch--hi">
              <span className="chx-touchWhen">{lines(d.text2)}</span>
              <h3 className="chx-touchTitle">{lines(d.subheading)}</h3>
              <p className="chx-touchDesc">{lines(d.text3)}</p>
              <span className="chx-touchTick" aria-hidden="true">{lines(d.text4)}</span>
            </div>
          </div>

          <p className="csp-buyNote chx-journeyNote">{lines(d.text5)}</p>
        </section>
      </div>
  ),
  "talk": (d, ctx) => (
    <div className="csp-in">
        <section className="chx-talk" id="csp-sec-talk">
          <div className="csp-hl-eyebrow">
            <span className="csp-hl-eyebrowDot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="csp-hl-rh">{lines(d.heading)}</h2>

          <div className="chx-talkRow">
            <img
              className="chx-talkYt"
              src={d.image}
              alt={d.imageAlt}
              loading="lazy"
            />
            <img
              className="chx-talkReel"
              src={d.image2}
              alt={d.imageAlt2}
              loading="lazy"
            />
            <img
              className="chx-talkReel"
              src={d.image3}
              alt={d.imageAlt3}
              loading="lazy"
            />
          </div>
        </section>
      </div>
  ),
  "investors": (d, ctx) => (
    <div className="csp-in">
        <section className="chx-investors" id="csp-sec-investors">
          <div className="csp-hl-eyebrow">
            <span className="csp-hl-eyebrowDot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="csp-hl-rh">{lines(d.heading)}</h2>

          <img
            className="chx-tweet"
            src={d.image}
            alt={d.imageAlt}
            loading="lazy"
          />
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
