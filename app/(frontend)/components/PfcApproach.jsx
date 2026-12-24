import TagMark from "./TagMark";
import { row, list, w } from "./copy.js";
import { lines } from "../designs/kit.jsx";

// Performance Creatives, "Our Approach", from the mobile performance design:
// the five feeds as cards in a row. When the row is wider than the page the
// section holds still and scrolling moves it along; on phones it is swiped.
// The movement and the cards' icons are in PfcPerf.jsx (row, marks).
const FEEDS = [
  {
    kicker: "Your category",
    title: "Competitor Agent",
    body: "Tracks every winning ad in your category and from your competitors, so we know what your audience already responds to.",
    adds: "Angles your competitors are already winning with.",
  },
  {
    kicker: "The top advertisers",
    title: "Unicorn Hunter",
    body: "Follows the ads India’s biggest startups keep running, so we can see which ideas hold up as spend grows.",
    adds: "Ideas that hold up at scale.",
  },
  {
    kicker: "What people watch",
    title: "Content Crawler",
    body: "Watches the reels, formats and trends people are stopping for right now, before they turn into ads.",
    adds: "Formats your audience already stops for.",
  },
  {
    kicker: "What we have learnt",
    title: "Cross-Industry Tracker",
    body: "Takes what has worked for our partners in one industry and finds where it could work in yours.",
    adds: "Winning ideas from outside your category.",
  },
  {
    kicker: "Your winners",
    title: "Double Down Intelligence",
    body: "Takes the ads already winning in your account and turns them into fresh variants, faster and at a lower cost.",
    adds: "More of what is already working for you.",
  },
];

export default function PfcApproach({ d = {} }) {
  const feeds = list(d.feeds, FEEDS).map((f, i) => row([f], 0, FEEDS[i] || FEEDS[0]));
  return (
    <section className="pfc-approach" id="approach">
      <div className="pfc-in">
        <div className="mb-chHead">
          <div>
            <div className="ab-tagwrap" data-rv="">
              <span className="ab-tag">{w(d.label, "Our Approach")}</span>
              <TagMark />
            </div>
            <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
              {lines(w(d.heading, "Every Ad Is a Hypothesis.\nEvery Winning Ad Is a Proof of Concept."), "bc-br")}
            </h2>
          </div>
          <p className="mb-chSub pfc-apSub" data-rv="" style={{ "--d": 160 }}>
            {w(d.text, "Five feeds tell our team which hypotheses are worth making, and which winners to make more of.")}
          </p>
        </div>
        <ol className="pfc-ideas">
          {feeds.map((f, i) => (
            <li className="pfc-idea" key={f.title} data-rv="" style={{ "--d": i * 90 }}>
              <span className="pfc-ideaTag">{f.kicker}</span>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
              <p className="pfc-ideaAdds">
                <small>{w(d.addsLabel, "What it adds to the batch")}</small>
                {f.adds}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
