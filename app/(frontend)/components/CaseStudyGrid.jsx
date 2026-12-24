"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { DiveCard, DEEP_DIVES } from "./CaseStudies";
import { INDUSTRIES, CASE_STUDY_TAGS, RECENT } from "../data/caseStudyFilters";

// a dropdown: the chosen option is written out in full, and the real select
// lies unseen over the whole box, so a click anywhere on it opens the list.
// Only the chosen option shows, so the box fits it
function Pick({ label, value, options, onPick }) {
  return (
    <label>
      <span>{label}</span>
      <b aria-hidden="true">
        {options.map((o) => (
          <i key={o.key} className={o.key === value ? "is-on" : undefined}>
            {o.label}
          </i>
        ))}
      </b>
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

  // a filter picked from the pinned bar, far down the list: the new results
  // start under the bar instead of leaving the reader past the end of them.
  // How far the list has run under the bar is read before the change, because
  // browsers shift the page themselves when the list gets shorter
  const section = useRef(null);
  const wasPast = useRef(false);

  // px from where the list starts now to just under the pinned bar
  const offBy = () => {
    const bar = section.current.querySelector(".csl-bar");
    const first = bar.nextElementSibling;
    const gap = parseFloat(getComputedStyle(bar).marginBottom);
    const hidden = document.documentElement.classList.contains("nav-hidden");
    const nav = hidden ? 0 : document.querySelector(".hx-bar")?.offsetHeight || 0;
    return first.getBoundingClientRect().top - nav - bar.offsetHeight - gap;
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
  }, [industry]);

  // newest first
  const shown = DEEP_DIVES.filter(
    (d) => industry === "All" || CASE_STUDY_TAGS[d.kind].industries.includes(industry)
  ).sort((a, b) => RECENT.indexOf(a.kind) - RECENT.indexOf(b.kind));

  return (
    <section className="csl" id="stories" ref={section}>
      <div className="csl-bar">
        <h2 className="csl-title">Case Studies</h2>
        <Pick
          label="Industry:"
          value={industry}
          options={["All", ...INDUSTRIES].map((name) => ({ key: name, label: name }))}
          onPick={(v) => pick(setIndustry, v)}
        />
      </div>

      {shown.length ? (
        <div className="csl-grid">
          {shown.map((d) => (
            <DiveCard key={d.kind} d={d} cta />
          ))}
        </div>
      ) : (
        <p className="csl-none">No case studies match this industry yet.</p>
      )}
    </section>
  );
}
