import { pageCollection } from "../pageCollection.ts";

// every case study page (/case-study/<address>)
export const CaseStudies = pageCollection(
  "case-study",
  "case-studies",
  { singular: "Case study", plural: "Case studies" },
  "Every case study page. Open one to edit it, or start a new one from a copy of an existing page (above the list).",
);
