// the case study and service pages as data: which designs exist, what each
// section block is called in the CMS, and each page as built from the code
// (today's content). Plain JavaScript with no JSX, so the CMS config and the
// seed script can read it too.
import caseStudyDesigns from "./case-study/contents.js";
import serviceDesigns from "./services/contents.js";
import basic from "./generic/content.js";

export const KINDS = {
  "case-study": { collection: "case-studies", path: "/case-study", designs: caseStudyDesigns, label: "Case studies" },
  services: { collection: "service-pages", path: "/services", designs: serviceDesigns, label: "Service pages" },
};

export const BASIC = basic;

const camel = (s) => s.replace(/[^a-zA-Z0-9]+(.)/g, (_, c) => c.toUpperCase()).replace(/[^a-zA-Z0-9]/g, "");

// a section's block name in the CMS: its design and its key, e.g. masaiAoc;
// the basic blocks are basicText, basicImage...
export const blockType = (designSlug, key) => camel(`${designSlug}-${key}`);

// every block a page of this kind can use: block name -> { design, key, def }
export function blockIndex(kind) {
  const map = new Map();
  for (const [key, def] of Object.entries(BASIC.sections)) map.set(blockType(BASIC.slug, key), { design: BASIC.slug, key, def, basic: true });
  for (const design of KINDS[kind].designs)
    for (const [key, def] of Object.entries(design.sections)) map.set(blockType(design.slug, key), { design: design.slug, key, def, basic: false });
  return map;
}

// a section's content with its defaults under anything the CMS hasn't set
// (a field added to a design after the page was saved shows its default)
export function withDefaults(defaults, block) {
  const out = { ...block };
  for (const [k, v] of Object.entries(defaults || {})) if (out[k] === undefined) out[k] = v;
  return out;
}

// a page as the code has it: every section in order, with today's content
export function codePage(kind, slug) {
  const c = KINDS[kind].designs.find((d) => d.slug === slug);
  if (!c) return null;
  return {
    title: c.name,
    slug,
    design: slug,
    metaTitle: c.title || null,
    description: c.description || null,
    shareImage: c.og?.src || null,
    shareImageAlt: c.og?.alt || null,
    sections: c.order.map((key) => ({
      blockType: blockType(slug, key),
      ...(kind === "case-study" ? { rail: c.sections[key].rail || null } : {}),
      ...c.sections[key].defaults,
    })),
  };
}

export const codeSlugs = (kind) => KINDS[kind].designs.map((d) => d.slug);
