import TagMark from "./TagMark";
import { row, list } from "./copy.js";
import { lines } from "../designs/kit.jsx";

// Social Media, "How a Launch Travels", from the mobile performance design:
// the four waves on the left, one continuous film on the right. The film is
// drawn into .sml-art by SmSocial.jsx (launch), so it starts when it comes
// into view and loops while on screen; phones play the same take, with
// numbered captions under it.
const STAGES = [
  { title: "Tease", kicker: "Before the drop", body: "Teasers and behind the scenes go out first, so people are waiting for the launch." },
  { title: "Drop", kicker: "The hero film", body: "The launch film goes live as a collab, on the brand’s page and the star’s page at once." },
  { title: "Spread", kicker: "Pages carry it", body: "Meme pages, infotainment pages and city pages post it to their own audiences within hours." },
  { title: "Talk", kicker: "Creators react", body: "Creators react, remix and argue about it. Paid boosts go behind the posts that are already travelling." },
];

export default function SmTravel({ d = {} }) {
  const stages = list(d.stages, STAGES).map((s, i) => row([s], 0, STAGES[i] || STAGES[0]));
  return (
    <div className="bc-proc smt">
      <div className="bc-procHead">
        <div>
          <div className="ab-tagwrap" data-rv="">
            <span className="ab-tag">{lines(d.label)}</span>
            <TagMark />
          </div>
          <h2 className="bc-h2 bc-procH" data-rv="" style={{ "--d": 80 }}>{lines(d.heading, "bc-br")}</h2>
        </div>
        <p className="bc-procNote" data-rv="" style={{ "--d": 160 }}>{lines(d.note, "bc-br")}</p>
      </div>
      <div className="sml" data-rv="">
        <ol className="sml-steps">
          {stages.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="sml-art" aria-hidden="true" />
      </div>
    </div>
  );
}
