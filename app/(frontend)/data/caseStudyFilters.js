// what the case study page filters on, keyed by each card's `kind` (see
// CaseStudies.jsx). The stages follow the partnership table (partnership.js);
// a study with no stage only shows under "All"
export const INDUSTRIES = ["Ed Tech", "Retail", "Consumer", "Fintech", "Hardware", "SaaS", "D2C"];

export const CASE_STUDY_TAGS = {
  he: { industries: ["Hardware", "D2C"], stage: "seed" },
  px: { industries: ["Consumer", "D2C"], stage: "a" },
  st: { industries: ["Consumer"] },
  ma: { industries: ["Ed Tech"], stage: "b" },
  cu: { industries: ["Ed Tech"], stage: "c" },
  ap: { industries: ["Retail"], stage: "c" },
  vy: { industries: ["SaaS", "Fintech"], stage: "b" },
  gs: { industries: ["Fintech"], stage: "a" },
  cl: { industries: ["Ed Tech"], stage: "c" },
  ao: { industries: ["Retail"], stage: "c" },
  se: { industries: ["Ed Tech", "Consumer"], stage: "b" },
  ng: { industries: ["SaaS"], stage: "seed" },
};

// the order the cards open in, per the design
export const RECENT = ["he", "px", "st", "ma", "cu", "ap", "gs", "ao", "vy", "ng", "se", "cl"];
