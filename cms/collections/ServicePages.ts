import { pageCollection } from "../pageCollection.ts";

// every service page (/services/<address>)
export const ServicePages = pageCollection(
  "services",
  "service-pages",
  { singular: "Service page", plural: "Service pages" },
  "Every service page. Open one to edit it, or start a new one from a copy of an existing page (above the list).",
);
