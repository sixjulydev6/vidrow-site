"use client";

import { useState } from "react";
import { DiveCard, DEEP_DIVES } from "./CaseStudies";
import { INDUSTRIES, CASE_STUDY_TAGS, RECENT } from "../data/caseStudyFilters";
import { PR_STAGES } from "../data/partnership";

const brandOf = (d) => d.logoAlt || d.name;

export default function CaseStudyGrid() {
  const [industry, setIndustry] = useState("All");
  const [stage, setStage] = useState("all");
  const [sort, setSort] = useState("recent");

  const shown = DEEP_DIVES.filter((d) => {
    const tags = CASE_STUDY_TAGS[d.kind];
    return (industry === "All" || tags.industries.includes(industry)) && (stage === "all" || tags.stage === stage);
  }).sort((a, b) =>
    sort === "az" ? brandOf(a).localeCompare(brandOf(b)) : RECENT.indexOf(a.kind) - RECENT.indexOf(b.kind)
  );

  return (
    <section className="csl" id="stories">
      <div className="csl-bar">
        <div className="csl-chips" role="group" aria-label="Filter case studies by industry">
          {["All", ...INDUSTRIES].map((name) => (
            <button key={name} type="button" aria-pressed={industry === name} onClick={() => setIndustry(name)}>
              {name}
            </button>
          ))}
        </div>
        <div className="csl-selects">
          <label>
            <span>By Stage:</span>
            <select value={stage} onChange={(e) => setStage(e.target.value)}>
              <option value="all">All</option>
              {PR_STAGES.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Sort by</span>
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="recent">Recent</option>
              <option value="az">A to Z</option>
            </select>
          </label>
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
