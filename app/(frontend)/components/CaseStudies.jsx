import TagMark from "./TagMark";
import Reveal from "./Reveal";
import CsRow from "./CsRow";
import CsThree from "./CsThree";

import { DEEP_DIVES } from "../data/deepDives.js";
export { DEEP_DIVES };

// each copy of the loop repeats the four cards this many times, so one copy
// is always wider than even a very wide screen and the loop never shows a
// gap before it wraps
const REPEAT = 2;

// one story card: the title on top, the cut-out, the brand along the foot
// every image has its alt text; a repeat (there for the sideways loop) is
// hidden from screen readers as a whole instead, so it isn't read twice
// `cta`: the case studies grid adds a "View case study" line along the
// card's foot, shown on hover (the whole card is the link)
export function DiveCard({ d, repeat = false, cta = false }) {
  const Tag = d.href ? "a" : "article";
  const link = d.href ? { href: d.href, tabIndex: repeat ? -1 : undefined } : {};
  const brand = d.logoAlt || d.name;
  return (
    <Tag className={`cs-card cs-card-${d.kind}`} {...link} aria-hidden={repeat || undefined} data-cms-shared="deep-dives">
      {d.logo ? (
        <img
          className={`cs-logo${d.logoFx === "none" ? "" : d.logoFx === "dark" ? " cs-logo--dark" : " cs-logo--white"}`}
          src={d.logo}
          alt={d.logoAlt}
          loading="lazy"
        />
      ) : (
        <span className="cs-name">{d.name}</span>
      )}
      <h3 className="cs-title">
        {d.titleLines
          ? d.titleLines.map((line, i) => <span className="cs-title-line" key={`${line}-${i}`}>{line}</span>)
          : d.title}
      </h3>
      <img className="cs-person" src={d.img} alt={`From the ${brand} case study`} loading="lazy" />
      {cta && d.href && (
        <span className="cs-cta" aria-hidden="true">
          View case study
          <svg viewBox="0 0 16 16">
            <path d="M3 8h9M8.5 4.5 12 8l-3.5 3.5" />
          </svg>
        </span>
      )}
    </Tag>
  );
}

/** The Deep Dives cards. On the homepage they loop sideways; `embed` (the
 *  foot of a case study page) shows three still cards, a random three on
 *  every visit. `exclude` is the href of a case study to leave out: a page
 *  doesn't offer itself. */
function mixBy(list, key) {
  let h = 2166136261;
  for (const ch of String(key)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const rand = () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const k = Math.floor(rand() * (i + 1));
    [out[i], out[k]] = [out[k], out[i]];
  }
  return out;
}

export function DeepDiveCards({ exclude, embed = false, dives: list }) {
  const all = Array.isArray(list) && list.length ? list : DEEP_DIVES;
  const others = exclude ? all.filter((d) => d.href !== exclude) : all;
  // each case study shows the others in its own order (mixed by its address,
  // so a new or copied page doesn't repeat the page it came from, and the
  // order stays put between visits)
  const dives = exclude ? mixBy(others, exclude) : others;

  if (embed) {
    return (
      <CsThree>
        {dives.map((d, i) => (
          <DiveCard key={`${d.href}-${i}`} d={d} />
        ))}
      </CsThree>
    );
  }

  const cards = Array.from({ length: REPEAT }, () => dives).flat();
  return (
    <CsRow>
      <div className="cs-rtrack">
        {[0, 1].map((copy) => (
          <div className="cs-rset" key={copy} aria-hidden={copy === 1 || undefined}>
            {cards.map((d, i) => (
              // only the first pass of the first copy is announced and
              // tabbable; the repeats are there for the loop
              <DiveCard key={i} d={d} repeat={copy === 1 || i >= dives.length} />
            ))}
          </div>
        ))}
      </div>
    </CsRow>
  );
}

export default function CaseStudies({ dives }) {
  return (
    <section className="cs" id="deepdive" data-nav-gap>
      <Reveal className="cs-head">
        <div className="cs-tagwrap">
          <span className="cs-tag">Case Study</span>
          <TagMark />
        </div>
        <h2 className="cs-h">Deep Dives</h2>
        <p className="cs-sub">The latest stories, ideas, and shifts worth paying attention to.</p>
      </Reveal>

      {/* the cards drift sideways on a loop, pausing while one is hovered —
          two copies back to back so the seam never shows */}
      <DeepDiveCards dives={dives} />
    </section>
  );
}
