// the tabs on /work, in page order. A card picks one of these in the CMS
// (its "Work page tab"); the tabs themselves are fixed here in code.
export const WORK_TAB_DEFS = [
  { key: "brand", label: "Brand Marketing", layout: "wide" },
  { key: "brandperf", label: "Brand Performance", layout: "wide" },
  { key: "celeb", label: "Celebrity Performance", layout: "wide" },
  { key: "global", label: "Global Launch", layout: "wide" },
  { key: "content", label: "Branded Content", layout: "wide" },
  { key: "creatives", label: "Performance Creatives", layout: "tall" },
  { key: "social", label: "Social Media", layout: "tall" },
];

// a work item that isn't on the work page (its page is linked from elsewhere)
export const NO_TAB = "none";

// a picture as an address the browser can load: a full address or a site
// path ("/api/media/...") as it is, a bare file name from public/selected
// (how the original thumbnails are stored) under /selected/
export const thumbSrc = (image) =>
  !image ? null : /^(https?:)?\//.test(image) ? image : "/selected/" + encodeURIComponent(image);
