import { Fragment } from "react";
import { parseVideoLink } from "../../../cms/videoLink.js";

// small helpers the page designs use to put CMS content into their markup

// text from the CMS with its line breaks as <br />s. brClass keeps a design's
// responsive breaks (e.g. breaks that only show on desktop); those also get a
// space before them, so the words don't run together where the break is hidden.
export function lines(text, brClass) {
  if (text === null || text === undefined || text === "") return null;
  const parts = String(text).split("\n");
  if (parts.length === 1) return parts[0];
  return parts.map((p, i) => (
    <Fragment key={i}>
      {i > 0 && brClass && " "}
      {i > 0 && <br className={brClass} />}
      {p}
    </Fragment>
  ));
}

const blank = (v) => (Array.isArray(v) ? [] : v && typeof v === "object" ? {} : typeof v === "number" ? v : "");

// a list edited in the CMS, put back in the shape the design's markup reads.
// Things only the design decides (colours, corner shapes) come from the
// original list, cycling by position, so a new row looks like its neighbours.
export function items(list, orig = [], keys = []) {
  if (!Array.isArray(list)) return [];
  return list.map((row, i) => {
    const base = orig.length ? orig[i % orig.length] : {};
    const out = { ...base };
    for (const k of keys) out[k] = row?.[k] ?? blank(base[k]);
    return out;
  });
}

// an item's number: the one typed in the CMS, or its place in the list (01, 02...)
export const numOf = (row, i) => (row && typeof row === "object" && typeof row.num === "string" && row.num.trim()) || String(i + 1).padStart(2, "0");

// a list of plain texts
export const texts = (list) => (Array.isArray(list) ? list.map((r) => r?.text ?? "").filter(Boolean) : []);

// films edited in the CMS (a pasted link each) -> the frames the players read
export function films(list) {
  if (!Array.isArray(list)) return [];
  return list
    .map((r) => {
      const p = parseVideoLink(r?.link);
      if (!p) return null;
      const alt = r.title || undefined;
      const shape = r.shape && r.shape !== "normal" ? { [r.shape]: true } : {};
      if (p.source === "instagram")
        return { instagram: p.videoId, alt, ...(p.instagramType === "p" ? { instagramType: "p" } : {}), ...(r.wideFrame ? { instagramWide: true } : {}) };
      if (p.source === "youtube") return { yt: p.videoId, alt, ...shape, ...(p.short ? { short: true } : {}) };
      return { video: p.videoId, alt, ...shape, ...(r.thumbSecond ? { thumb: r.thumbSecond } : {}) };
    })
    .filter(Boolean);
}
