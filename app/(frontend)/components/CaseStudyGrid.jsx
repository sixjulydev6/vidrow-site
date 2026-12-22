"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { DiveCard, DEEP_DIVES } from "./CaseStudies";
import { INDUSTRIES, CASE_STUDY_TAGS, RECENT } from "../data/caseStudyFilters";
import { PR_STAGES } from "../data/partnership";

const brandOf = (d) => d.logoAlt || d.name;

const SORTS = [
  { key: "recent", label: "Recent" },
  { key: "az", label: "A to Z" },
];

// a dropdown: the chosen option is written out in full, and the real select
// lies unseen over the whole box, so a click anywhere on it opens the list
function Pick({ label, value, options, onPick }) {
  return (
    <label>
      <span>{label}</span>
      <b aria-hidden="true">{options.find((o) => o.key === value)?.label}</b>
      <select aria-label={label.replace(":", "")} value={value} onChange={(e) => onPick(e.target.value)}>
        {options.map((o) => (
          <option key={o.key} value={o.key}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export default function CaseStudyGrid() {
  const [industry, setIndustry] = useState("All");
  const [stage, setStage] = useState("all");
  const [sort, setSort] = useState("recent");

  // a filter picked from the pinned bar, far down the list: the new results
  // start under the bar instead of leaving the reader past the end of them.
  // How far the list has run under the bar is read before the change, because
  // browsers shift the page themselves when the list gets shorter
  const section = useRef(null);
  const wasPast = useRef(false);

  // px from where the list starts now to just under the pinned bar
  const offBy = () => {
    const bar = section.current.querySelector(".csl-bar");
    const phone = getComputedStyle(bar).display === "contents"; // only the tabs pin
    const pinned = phone ? bar.firstElementChild : bar;
    const first = phone ? bar.lastElementChild : bar.nextElementSibling;
    const gap = parseFloat(phone ? getComputedStyle(first).marginTop : getComputedStyle(bar).marginBottom);
    const hidden = document.documentElement.classList.contains("nav-hidden");
    const nav = hidden ? 0 : document.querySelector(".hx-bar")?.offsetHeight || 0;
    return first.getBoundingClientRect().top - nav - pinned.offsetHeight - gap;
  };

  const pick = (set, value) => {
    wasPast.current = offBy() < -1;
    set(value);
  };

  useLayoutEffect(() => {
    if (!wasPast.current) return;
    wasPast.current = false;
    // the page is moving itself: the site bar stays as it is (see SiteNav)
    const root = document.documentElement;
    root.dataset.scrollHold = "1";
    window.scrollTo({ top: window.scrollY + offBy(), behavior: "instant" });
    setTimeout(() => delete root.dataset.scrollHold, 150);
  }, [industry, stage, sort]);

  const shown = DEEP_DIVES.filter((d) => {
    const tags = CASE_STUDY_TAGS[d.kind];
    return (industry === "All" || tags.industries.includes(industry)) && (stage === "all" || tags.stage === stage);
  }).sort((a, b) =>
    sort === "az" ? brandOf(a).localeCompare(brandOf(b)) : RECENT.indexOf(a.kind) - RECENT.indexOf(b.kind)
  );

  return (
    <section className="csl" id="stories" ref={section}>
      <div className="csl-bar">
        <div className="csl-chips" role="group" aria-label="Filter case studies by industry">
          {["All", ...INDUSTRIES].map((name) => (
            <button key={name} type="button" aria-pressed={industry === name} onClick={() => pick(setIndustry, name)}>
              {name}
            </button>
          ))}
        </div>
        <div className="csl-selects">
          <Pick
            label="By Stage:"
            value={stage}
            options={[{ key: "all", label: "All" }, ...PR_STAGES]}
            onPick={(v) => pick(setStage, v)}
          />
          <Pick label="Sort by" value={sort} options={SORTS} onPick={(v) => pick(setSort, v)} />
        </div>
      </div>

      {shown.length ? (
        <div className="csl-grid">
          {shown.map((d) => (
            <DiveCard key={d.kind} d={d} cta />
          ))}
        </div>
      ) : (
        <p className="csl-none">No case studies match these filters yet.</p>
      )}
    </section>
  );
}
