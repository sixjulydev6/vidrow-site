import type { Block, Field } from "payload";
import { BASIC, KINDS, blockType } from "../app/(frontend)/designs/pages.js";
import { parseVideoLink } from "./videoLink.js";

// the "Add section" choices of a case study or service page: the basic
// blocks, then every section of every existing page of that kind, grouped by
// the page it comes from. Each block's fields and their defaults come from
// the designs' content.js files, written as
//   { n: name, t: type, l: label, h?: help, o?: select options, of?: row fields, so?: films: Cloudflare only;
//   t "streamId": a Cloudflare film kept as its ID, edited as its link }

type Spec = { n: string; t: string; l: string; h?: string; o?: [string, string][]; of?: Spec[]; so?: boolean; fixed?: number };
type SectionDef = { label: string; rail?: string | null; blurb?: string; fields: Spec[]; defaults: Record<string, unknown> };
type Design = { slug: string; name: string; sections: Record<string, SectionDef> };

const MEDIA_FIELD = "/cms/components/MediaField#MediaField";
const VIDEO_LINK_FIELD = "/cms/components/VideoLinkField#VideoLinkField";
const STREAM_ID_FIELD = "/cms/components/StreamIdField#StreamIdField";
const ROW_LABEL = "/cms/components/RowLabels#ListRowLabel";
const FILM_ROW_LABEL = "/cms/components/RowLabels#FilmRowLabel";

const filmFields: Field[] = [
  {
    name: "link",
    label: "Video link",
    type: "text",
    required: true,
    admin: {
      components: { Field: VIDEO_LINK_FIELD },
      description: "Paste the video's link: Cloudflare Stream, YouTube (also Shorts) or an Instagram post or reel.",
    },
  },
  { name: "title", label: "Film title", type: "text", admin: { description: "Read out by screen readers and used in search results." } },
  {
    type: "row",
    fields: [
      {
        name: "shape",
        type: "select",
        defaultValue: "normal",
        admin: { width: "50%" },
        options: [
          { label: "Normal", value: "normal" },
          { label: "Wide (spans the row)", value: "wide" },
          { label: "Portrait / Short", value: "short" },
          { label: "Square", value: "square" },
        ],
      },
      {
        name: "thumbSecond",
        label: "Still from second",
        type: "number",
        min: 0,
        admin: { width: "50%", description: "Cloudflare only: which moment the still is taken from (2 if empty)." },
      },
    ],
  },
  { name: "wideFrame", label: "Wide Instagram frame", type: "checkbox" },
];

// films that play over the page take Cloudflare Stream links only
const streamOnly: Field[] = filmFields.map((f) =>
  "name" in f && f.name === "link"
    ? ({
        ...f,
        admin: { ...f.admin, description: "Paste the video's Cloudflare Stream link (these films play over the page)." },
        validate: (v: unknown) => parseVideoLink(v)?.source === "stream" || "Use a Cloudflare Stream link here.",
      } as Field)
    : f
);

function toField(s: Spec, def: unknown): Field {
  const admin = s.h ? { description: s.h } : {};
  const dv = def === undefined ? {} : { defaultValue: def };
  switch (s.t) {
    case "textarea":
      return { name: s.n, label: s.l, type: "textarea", admin: { rows: 3, ...admin }, ...dv } as Field;
    case "image":
    case "video":
      return {
        name: s.n,
        label: s.l,
        type: "text",
        admin: { ...admin, components: { Field: MEDIA_FIELD }, custom: { accept: s.t } },
        ...dv,
      } as Field;
    // a Cloudflare Stream film stored as its ID (what the page reads), shown
    // and pasted as its link
    case "streamId":
      return {
        name: s.n,
        label: s.l,
        type: "text",
        admin: { ...admin, components: { Field: STREAM_ID_FIELD } },
        validate: (v: unknown) => !v || /^[a-f0-9]{32}$/i.test(String(v)) || "Paste the video's Cloudflare Stream link.",
        ...dv,
      } as Field;
    case "tags":
      return {
        name: s.n,
        label: s.l,
        type: "text",
        hasMany: true,
        admin: { description: s.h || "Type one and press Enter to add it." },
        ...dv,
      } as Field;
    case "select":
      return {
        name: s.n,
        label: s.l,
        type: "select",
        options: (s.o || []).map(([value, label]) => ({ value, label })),
        admin,
        ...dv,
      } as Field;
    case "checkbox":
      return { name: s.n, label: s.l, type: "checkbox", admin, ...dv } as Field;
    case "group":
      return { name: s.n, label: s.l, type: "group", fields: (s.of || []).map((x) => toField(x, (def as Record<string, unknown>)?.[x.n])) } as Field;
    case "list":
      return {
        name: s.n,
        label: s.l,
        type: "array",
        labels: { singular: "Item", plural: "Items" },
        admin: { initCollapsed: true, components: { RowLabel: ROW_LABEL }, ...admin },
        fields: (s.of || []).map((x) => toField(x, undefined)),
        // a list drawn by an animation with a set number of scenes: reword only
        ...(s.fixed ? { minRows: s.fixed, maxRows: s.fixed } : {}),
        ...dv,
      } as Field;
    case "films":
      return {
        name: s.n,
        label: s.l,
        type: "array",
        labels: { singular: "Film", plural: "Films" },
        admin: { initCollapsed: true, components: { RowLabel: FILM_ROW_LABEL }, ...admin },
        fields: s.so ? streamOnly : filmFields,
        ...dv,
      } as Field;
    default:
      return { name: s.n, label: s.l, type: "text", admin, ...dv } as Field;
  }
}

const railField = (def: string | null | undefined): Field => ({
  name: "rail",
  label: "Side menu label",
  type: "text",
  defaultValue: def || undefined,
  admin: {
    description: "The name of this section in the page's side menu. Leave empty to keep it out of the menu.",
  },
});

function toBlock(kind: string, design: Design, key: string, def: SectionDef, basic: boolean): Block {
  const fields = def.fields.map((s) => toField(s, def.defaults?.[s.n]));
  const fixed: Field[] = fields.length
    ? []
    : [
        {
          name: "fixedNote",
          type: "ui",
          admin: { components: { Field: "/cms/components/FixedSectionNote#FixedSectionNote" } },
        },
      ];
  return {
    slug: blockType(design.slug, key),
    labels: { singular: def.label, plural: def.label },
    admin: {
      disableBlockName: true,
      group: basic ? "Basic blocks" : `From ${design.name}`,
      ...(def.blurb ? { custom: { blurb: def.blurb } } : {}),
    },
    fields: [...(kind === "case-study" ? [railField(basic ? null : def.rail)] : []), ...fixed, ...fields],
  };
}

export function blocksFor(kind: "case-study" | "services"): Block[] {
  const blocks: Block[] = Object.entries((BASIC as Design).sections).map(([key, def]) => toBlock(kind, BASIC as Design, key, def, true));
  for (const design of KINDS[kind].designs as Design[]) {
    for (const [key, def] of Object.entries(design.sections)) blocks.push(toBlock(kind, design, key, def, false));
  }
  return blocks;
}

// the designs a page of this kind can take its look from
export const designOptions = (kind: "case-study" | "services") =>
  (KINDS[kind].designs as Design[]).map((d) => ({ label: d.name, value: d.slug }));
