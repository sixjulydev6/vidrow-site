import { Fragment, cloneElement, isValidElement } from "react";
import caseStudyRenders from "../designs/case-study/renders.js";
import serviceRenders from "../designs/services/renders.js";
import * as basic from "../designs/generic/index.jsx";
import { blockIndex, withDefaults, BASIC } from "../designs/pages.js";

// a case study or service page from its CMS document: its sections in order,
// each drawn by the design it comes from, inside the shell (nav, side menu,
// footer, page scripts) of the design the page takes its look from

const RENDERS = { "case-study": caseStudyRenders, services: serviceRenders };
const INDEX = { "case-study": blockIndex("case-study"), services: blockIndex("services") };

// in the visual editor each section's outer element carries its position
// (data-cms-i), so the editor can find it; elsewhere the markup is untouched
function mark(el, i) {
  if (!isValidElement(el)) return el;
  if (typeof el.type === "string" || el.type?.cmsFrame) return cloneElement(el, { "data-cms-i": i });
  return (
    <div data-cms-i={i} style={{ display: "contents" }}>
      {el}
    </div>
  );
}

export default function CmsPage({ kind, page, path, visual = false, dives }) {
  const designs = RENDERS[kind];
  const shellDesign = designs[page.design] || designs[Object.keys(designs)[0]];
  const index = INDEX[kind];
  const rail = [];

  const sections = (page.sections || []).map((block, i) => {
    const entry = index.get(block.blockType);
    if (!entry) return null;
    const draw = entry.basic ? basic.render[entry.key] : designs[entry.design]?.render?.[entry.key];
    if (!draw) return null;
    const anchor = entry.def.anchor || `sec-${block.id || i}`;
    if (block.rail) rail.push({ id: anchor, label: block.rail });
    const d = withDefaults(entry.basic ? BASIC.sections[entry.key].defaults : entry.def.defaults, block);
    const out = draw(d, { kind, path, anchor, slug: page.slug, dives });
    return <Fragment key={block.id || i}>{visual ? mark(out, i) : out}</Fragment>;
  });

  const { Shell } = shellDesign;
  return <Shell rail={rail}>{sections}</Shell>;
}
