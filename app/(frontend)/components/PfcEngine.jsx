import TagMark from "./TagMark";

// Performance Creatives, "The Engine": three cards on the dark band, each
// with a small chart over its points
const WEEKS = ["Day 15", "+1 wk", "+2 wk", "+3 wk", "+4 wk"];

const MIX = [
  { share: 5, pct: "50%", label: "What worked", tone: "acid" },
  { share: 3, pct: "30%", label: "Platform trends", tone: "violet" },
  { share: 2, pct: "20%", label: "New experiments", tone: "new" },
];

// which version of each part won its test
const TESTS = [
  ["Hook", "B"],
  ["Story", "A"],
  ["Feature", "B"],
  ["Trust signal", "B"],
  ["CTA", "A"],
];

function Batches() {
  return (
    <div className="pfc-weeks">
      {WEEKS.map((w, i) => (
        <div key={w}>
          {Array.from({ length: i + 1 }, (_, k) => (
            <i key={k} style={{ "--k": i + (i - k) * 0.4 }} />
          ))}
          <span>{w}</span>
        </div>
      ))}
    </div>
  );
}

function Mix() {
  return (
    <div className="pfc-split">
      {MIX.map((m, g) => (
        <div key={m.pct} className={`pfc-part pfc-part--${m.tone}`} style={{ flexGrow: m.share }}>
          <div className="pfc-blocks">
            {Array.from({ length: m.share }, (_, k) => (
              <i key={k} style={{ "--k": g * 2 + k * 0.5 }} />
            ))}
          </div>
          <div className="pfc-partText">
            <strong>{m.pct}</strong>
            <span>{m.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

function Tests() {
  return (
    <div className="pfc-ab">
      <span />
      <b>A</b>
      <b>B</b>
      {TESTS.map(([part, win], r) => [
        <span key={part}>{part}</span>,
        ...["A", "B"].map((v) => (
          <i key={part + v} className={v === win ? "is-win" : undefined} style={{ "--k": r }} />
        )),
      ])}
    </div>
  );
}

const CARDS = [
  {
    chart: "Batches shipped, week by week",
    Chart: Batches,
    title: "Scalable",
    line: "A full batch of new ads, every week",
    points: [
      "First full batch in 15 days",
      "A new batch every week after, delivered on day 6",
      "Scripts, shoots and edits all in-house",
    ],
  },
  {
    chart: "What goes into one batch",
    Chart: Mix,
    title: "Diversified",
    line: "Every format your audience stops for",
    points: [
      "UGC and creator ads, AI ads and celebrity performance ads",
      "Cast, location and script picked for each audience",
      "Each batch: 50% what worked, 30% platform trends, 20% new experiments",
    ],
  },
  {
    chart: "Every part of the ad, A/B tested",
    Chart: Tests,
    title: "Data\u2011driven",
    line: "Every part of every ad, tested",
    points: [
      "Scripts built in modules, each A/B tested on Meta",
      "Ads read by format, hook, story, feature, trust signal and CTA",
      "Learnings from \u20B91,000 Cr+ of ad spend",
    ],
  },
];

export default function PfcEngine() {
  return (
    <section className="pfc-engine" id="engine">
      <div className="pfc-in">
        <div className="mb-chHead">
          <div>
            <div className="ab-tagwrap" data-rv="">
              <span className="ab-tag">The Engine</span>
              <TagMark />
            </div>
            <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
              Scalable. Diversified. <br />
              {"Data\u2011Driven."}
            </h2>
          </div>
          <p className="mb-chSub pfc-chSub" data-rv="" style={{ "--d": 160 }}>
            The three things a performance account needs from its creatives. Most teams get one or two. Our engine is
            built to give you all three, every week.
          </p>
        </div>

        <div className="pfc-engCards">
          {CARDS.map(({ chart, Chart, title, line, points }, i) => (
            <article className="pfc-engCard" key={title} data-rv="" style={{ "--d": i * 90 }}>
              {/* its own reveal, so on phones, where it follows the text, it
                  plays when it is reached */}
              <div className="pfc-chart" aria-hidden="true" data-rv="" style={{ "--d": 0 }}>
                <span className="pfc-chartHead">{chart}</span>
                <Chart />
              </div>
              <div className="pfc-engBody">
                <span className="pfc-num">{`0${i + 1}`}</span>
                <h3>{title}</h3>
                <p>{line}</p>
                <ul className="mb-points">
                  {points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
