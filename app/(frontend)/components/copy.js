// words for the animated blocks: the one typed in the CMS, or the one the
// block was designed with (so an empty field never leaves a gap)
export const w = (v, fallback) => (typeof v === "string" && v.trim() ? v : fallback);
// a list from the CMS, or the designed one
export const list = (v, fallback) => (Array.isArray(v) && v.length ? v : fallback);
// row i of a CMS list merged over the designed row (empty fields keep the design's)
export const row = (rows, i, fallback) => {
  const r = Array.isArray(rows) ? rows[i] : null;
  if (!r || typeof r !== "object") return fallback;
  const out = { ...fallback };
  for (const [k, v] of Object.entries(r)) if (typeof v === "string" ? v.trim() : v != null) out[k] = v;
  return out;
};
