import type { CollectionConfig, FieldHook } from "payload";
import { approved, isApproved } from "./access.ts";
import { refresh } from "./revalidate.ts";
import { blocksFor, designOptions } from "./sections.ts";
import { KINDS } from "../app/(frontend)/designs/pages.js";

// a case study or service page: an ordered list of sections, each with its
// own fields. Built on drafts: edits save as a draft (automatically, as you
// type) and go live when Publish is pressed; every published version is kept.

type Kind = "case-study" | "services";

const SLUG_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

// a copy gets the first free "<address>-copy", "-copy-2", ... (a plain copy
// would clash with the original, whose address must stay unique)
export const copySlug =
  (collection: string): FieldHook =>
  async ({ value, req }) => {
    const base = `${value}-copy`;
    for (let n = 1; n < 100; n++) {
      const slug = n === 1 ? base : `${base}-${n}`;
      const { totalDocs } = await req.payload.count({ collection: collection as never, where: { slug: { equals: slug } }, overrideAccess: true });
      if (!totalDocs) return slug;
    }
    return `${base}-${Date.now()}`;
  };

export function pageCollection(kind: Kind, slug: string, labels: { singular: string; plural: string }, description: string): CollectionConfig {
  const base = KINDS[kind].path;
  const pathOf = (doc: { slug?: string }) => `${base}/${doc.slug}`;
  return {
    slug,
    labels,
    defaultSort: "title",
    admin: {
      useAsTitle: "title",
      group: "Pages",
      defaultColumns: ["title", "visual", "slug", "design", "_status", "updatedAt"],
      listSearchableFields: ["title", "slug"],
      description,
      pagination: { defaultLimit: 50 },
      preview: (doc) => `/cms-preview?path=${encodeURIComponent(pathOf(doc as { slug?: string }))}`,
      livePreview: {
        url: ({ data }) => (data?.slug ? `/cms-preview?path=${encodeURIComponent(pathOf(data))}` : null),
      },
      components: {
        beforeList: ["/cms/components/NewFromCopy#NewFromCopy"],
        // a click anywhere on a row opens that page
        beforeListTable: ["/cms/components/RowClick#RowClick", "/cms/components/PageCards#PageCards"],
        edit: { beforeDocumentControls: ["/cms/components/FormUndo#FormUndo"] },
      },
    },
    access: {
      // the public sees published pages; editors see drafts too
      read: ({ req: { user } }) => (isApproved(user as never) ? true : { _status: { equals: "published" } }),
      create: approved,
      update: approved,
      delete: approved,
      readVersions: approved,
    },
    versions: {
      drafts: { autosave: { interval: 1500 } },
      maxPerDoc: 30,
    },
    fields: [
      {
        type: "tabs",
        tabs: [
          {
            label: "Sections",
            description: "The page from top to bottom. Open a section to edit it, drag to reorder, use the ⋯ menu to copy, duplicate or remove one, and Add Section for something new.",
            fields: [
              {
                name: "sections",
                type: "blocks",
                labels: { singular: "Section", plural: "Sections" },
                admin: { initCollapsed: true },
                blocks: blocksFor(kind),
              },
            ],
          },
          {
            label: "Search & sharing",
            description: "How the page shows in Google and when its link is shared.",
            fields: [
              { name: "metaTitle", label: "Browser tab title", type: "text", admin: { description: `Leave empty for "<Page name> | Vidrow".` } },
              { name: "description", label: "Description", type: "textarea", admin: { description: "One or two sentences for search results and link previews." } },
              { name: "shareImage", label: "Share image", type: "text", admin: { components: { Field: "/cms/components/MediaField#MediaField" }, custom: { accept: "image" }, description: "Shown when the link is shared (1200 × 630 works best)." } },
              { name: "shareImageAlt", label: "Share image description", type: "text" },
            ],
          },
        ],
      },
      {
        name: "visual",
        label: "Visual editor",
        type: "ui",
        admin: {
          position: "sidebar",
          components: {
            Field: "/cms/components/VisualEditButton#VisualEditButton",
            Cell: "/cms/components/VisualEditButton#VisualEditCell",
          },
        },
      },
      {
        name: "title",
        label: "Page name",
        type: "text",
        required: true,
        admin: { position: "sidebar", description: "What the CMS calls this page." },
        hooks: { beforeDuplicate: [({ value }) => (value ? `${value} (copy)` : value)] },
      },
      {
        name: "slug",
        label: "Page address",
        type: "text",
        required: true,
        unique: true,
        index: true,
        admin: { position: "sidebar", description: `Lowercase words joined by hyphens: the page lives at ${base}/<address>.` },
        validate: (value: string | null | undefined) => !value || SLUG_RE.test(value) || "Use lowercase letters, numbers and hyphens only.",
        hooks: { beforeDuplicate: [copySlug(slug)] },
      },
      {
        name: "design",
        label: "Look",
        type: "select",
        required: true,
        defaultValue: designOptions(kind)[0]?.value,
        options: designOptions(kind),
        admin: {
          position: "sidebar",
          description: "Which existing page's styling this one wears: colours, side menu and animations. A copy keeps the look of the page it came from.",
        },
      },
    ],
    hooks: {
      afterChange: [
        ({ doc, previousDoc }) => {
          // drafts don't change the live site
          if (doc._status !== "published" && previousDoc?._status !== "published") return;
          refresh(pathOf(doc), "/sitemap.xml");
          if (previousDoc?.slug && previousDoc.slug !== doc.slug) refresh(pathOf(previousDoc));
        },
      ],
      afterDelete: [({ doc }) => refresh(pathOf(doc), "/sitemap.xml")],
    },
  };
}
