import TagMark from "./TagMark";
import { row, list } from "./copy.js";
import { lines } from "../designs/kit.jsx";

// Social Media, "Always-On Pages", from the mobile performance design: six
// cards in a row. On computers the section holds still while page scroll
// slides them past; on phones and tablets it is a row to swipe sideways.
// The movement is in SmSocial.jsx (cards).
const KINDS = [
  { title: "Founder Reels", body: "An episodic series where the founder talks about building the product, in their own voice." },
  { title: "Creator Collabs", body: "Creators from our network post with the brand every month, to their audience and yours." },
  { title: "UGC Pages", body: "Real people using the product, posted on pages built around them." },
  { title: "Carousels", body: "Explainers and lists people save and send to a friend." },
  { title: "Stories", body: "Stories on alternate days, kept in highlights so new visitors find them." },
  { title: "Moments", body: "Quick posts on what the internet is talking about that day." },
];

// one drawn icon per card, in order
const ICONS = [
  "M16 2.5a6.2 6.2 0 1 1 0 12.4 6.2 6.2 0 0 1 0-12.4ZM3.5 29.5v-3a9.5 9.5 0 0 1 9.5-9.5h6a9.5 9.5 0 0 1 9.5 9.5v3ZM14.2 17h3.6l-.8 2.6 1.5 6.2L16 28.5l-2.5-2.7 1.5-6.2Z",
  "M10.5 6a5 5 0 1 1 0 10 5 5 0 0 1 0-10ZM21.5 6a5 5 0 1 1 0 10 5 5 0 0 1 0-10ZM2 26v-1a7 7 0 0 1 7-7h3a7 7 0 0 1 3 .7A9.5 9.5 0 0 0 12.5 26ZM15.5 26v-1a7 7 0 0 1 7-7a7.5 7.5 0 0 1 7.5 7.5v.5Z",
  "M10 2h12a3 3 0 0 1 3 3v22a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3ZM13 10.5v11l8.5-5.5Z",
  "M10 5h12a2 2 0 0 1 2 2v18a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM3 9h2.5v14H3ZM26.5 9H29v14h-2.5Z",
  "M17.36 26.04A12.5 12.5 0 1 1 26.04 17.36L23.90 17.20A10.4 10.4 0 1 0 17.20 23.90ZM14 7.2a3.7 3.7 0 1 1 0 7.4 3.7 3.7 0 0 1 0-7.4ZM8.4 20a6 6 0 0 1 11.2 0A8.2 8.2 0 0 1 8.4 20ZM24.5 19a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11ZM23.7 21.5v2.2h-2.2v1.6h2.2v2.2h1.6v-2.2h2.2v-1.6h-2.2v-2.2Z",
  "M18.5 2 5 18.5h8.5L12 30 27 12.5h-9Z",
];

export default function SmPages({ d = {} }) {
  const kinds = list(d.kinds, KINDS).map((k, i) => row([k], 0, KINDS[i] || KINDS[0]));
  return (
    <div className="smo">
      <div className="smo-pin">
        <div className="smo-head">
          <div className="ab-tagwrap" data-rv="">
            <span className="ab-tag">{lines(d.label)}</span>
            <TagMark />
          </div>
          <h2 className="smp-h" data-rv="" style={{ "--d": 80 }}>{lines(d.heading, "bc-br")}</h2>
          <p className="smp-sub" data-rv="" style={{ "--d": 160 }}>{lines(d.text)}</p>
        </div>
        <div className="smo-view" data-rv="" style={{ "--d": 240 }}>
          <ul className="smo-row">
            {kinds.map((k, i) => (
              <li className="smo-card" key={k.title}>
                <span className="smo-icon" aria-hidden="true">
                  <svg viewBox="0 0 32 32">
                    <path fillRule="evenodd" d={ICONS[i % ICONS.length]} />
                  </svg>
                </span>
                <h3>{k.title}</h3>
                <p>{k.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
