import { copySlug } from "../pageCollection.ts";
import type { CollectionConfig } from "payload";
import { anyone, approved } from "../access.ts";
import { refresh } from "../revalidate.ts";
import { WORK_TAB_DEFS } from "../workTabs.js";

// one piece of work: its card on /work (which tab, title, thumbnail) and the
// detail page the card opens at /campaign/<address> (films, description).
// Drag cards in the list to change their order on the work page.
export const Campaigns: CollectionConfig = {
  slug: "campaigns",
  labels: { singular: "Work card", plural: "Work" },
  orderable: true,
  admin: {
    group: "Pages",
    useAsTitle: "name",
    defaultColumns: ["thumbnail", "name", "workTab", "client", "hidden"],
    listSearchableFields: ["name", "title", "by", "slug"],
    groupBy: true,
    description:
      "Every card on the work page and the detail page it opens, grouped by work page tab. Click a card to edit it.",
    preview: (doc) => `/campaign/${doc.slug}`,
    pagination: { defaultLimit: 100 },
    // a click anywhere on a row opens that card
    components: { beforeListTable: ["/cms/components/RowClick#RowClick", "/cms/components/WorkCards#WorkCards"], edit: { beforeDocumentControls: ["/cms/components/FormUndo#FormUndo"] } },
  },
  access: { read: anyone, create: approved, update: approved, delete: approved },
  fields: [
    // the name the CMS lists it by: the card title, or the page title for
    // work that has no card
    { name: "name", type: "text", admin: { hidden: true }, index: true },
    {
      name: "thumbnail",
      type: "ui",
      admin: { components: { Cell: "/cms/components/ThumbCell#ThumbCell" } },
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Card",
          description: "How it shows on the work page.",
          fields: [
            {
              name: "workTab",
              label: "Work page tab",
              type: "select",
              options: WORK_TAB_DEFS.map((t) => ({ label: t.label, value: t.key })),
              admin: { description: "Leave empty for work with a detail page but no card on /work." },
            },
            {
              name: "cardTitle",
              label: "Card title",
              type: "text",
              validate: (value: string | null | undefined, { siblingData }: { siblingData: { workTab?: string } }) =>
                !siblingData?.workTab || Boolean(value) || "A card on the work page needs a title.",
            },
            {
              type: "row",
              fields: [
                {
                  name: "clientMode",
                  label: "Second line",
                  type: "select",
                  defaultValue: "text",
                  admin: { width: "40%" },
                  options: [
                    { label: "Text I type", value: "text" },
                    { label: 'Video count ("6 videos")', value: "videoCount" },
                  ],
                },
                {
                  name: "client",
                  label: "Second line text",
                  type: "text",
                  admin: { width: "60%", condition: (_, data) => data?.clientMode !== "videoCount", description: "Usually the brand." },
                },
              ],
            },
            {
              name: "image",
              label: "Thumbnail",
              type: "text",
              admin: {
                components: { Field: "/cms/components/MediaField#MediaField" },
                custom: { accept: "image" },
                description: "Drop a picture on the box, upload one or choose from the library. Empty shows a grey card.",
              },
            },
            {
              name: "hidden",
              type: "checkbox",
              label: "Hidden",
              admin: {
                description: "Kept here, but not shown on the work page.",
                components: { Cell: "/cms/components/ThumbCell#HiddenCell" },
              },
            },
          ],
        },
        {
          label: "Detail page",
          description: "The page the card opens.",
          fields: [
            {
              type: "row",
              fields: [
                { name: "title", label: "Page title", type: "text", required: true, admin: { width: "50%" }, hooks: { beforeDuplicate: [({ value }) => (value ? `${value} (copy)` : value)] } },
                {
                  name: "by",
                  label: "Brand line",
                  type: "text",
                  required: true,
                  admin: { width: "50%", description: 'Shown under the title, e.g. "Vyapar - Manoj Joshi".' },
                },
              ],
            },
            {
              name: "slug",
              label: "Page address",
              type: "text",
              required: true,
              unique: true,
              index: true,
              admin: { description: "Lowercase words joined by hyphens: the page lives at /campaign/<address>." },
              validate: (value: string | null | undefined) =>
                !value || /^[a-z0-9]+(-[a-z0-9]+)*$/.test(value) || "Use lowercase letters, numbers and hyphens only.",
              // Duplicate: the copy gets "<address>-copy" (or -copy-2, ...)
              hooks: { beforeDuplicate: [copySlug("campaigns")] },
            },
            { name: "about", label: "Description", type: "textarea", admin: { description: "The blurb under the title; also used for search results and share previews." } },
            {
              name: "layout",
              type: "select",
              defaultValue: "standard",
              options: [
                { label: "Standard (landscape films)", value: "standard" },
                { label: "Tall (portrait reels)", value: "tall" },
              ],
            },
            {
              name: "frames",
              label: "Films",
              type: "array",
              labels: { singular: "Film", plural: "Films" },
              admin: { initCollapsed: true, components: { RowLabel: "/cms/components/FrameRowLabel#FrameRowLabel" } },
              fields: [
                // one link to paste; it fills in the source and video ID below
                // (stored separately, which is what the site reads)
                { name: "link", type: "ui", admin: { components: { Field: "/cms/components/FilmLinkField#FilmLinkField" } } },
                {
                  name: "source",
                  type: "select",
                  required: true,
                  defaultValue: "stream",
                  admin: { hidden: true },
                  options: [
                    { label: "Cloudflare Stream", value: "stream" },
                    { label: "YouTube", value: "youtube" },
                    { label: "Instagram post / reel", value: "instagram" },
                  ],
                },
                { name: "videoId", label: "Video", type: "text", required: true, admin: { hidden: true } },
                { name: "alt", label: "Film title", type: "text", admin: { description: "Read out by screen readers and used in search results." } },
                {
                  type: "row",
                  fields: [
                    {
                      name: "shape",
                      type: "select",
                      defaultValue: "normal",
                      admin: { width: "50%", condition: (_, row) => row?.source !== "instagram" },
                      options: [
                        { label: "Normal", value: "normal" },
                        { label: "Wide (spans the row)", value: "wide" },
                        { label: "Portrait / Short", value: "short" },
                        { label: "Square", value: "square" },
                      ],
                    },
                    {
                      name: "thumbSecond",
                      label: "Thumbnail at second",
                      type: "number",
                      min: 0,
                      admin: { width: "50%", condition: (_, row) => row?.source === "stream", description: "Which moment of the video its still is taken from (2 if empty)." },
                    },
                    {
                      name: "instagramType",
                      label: "Instagram link type",
                      type: "select",
                      defaultValue: "reel",
                      admin: { hidden: true },
                      options: [
                        { label: "Reel (/reel/)", value: "reel" },
                        { label: "Post (/p/)", value: "p" },
                      ],
                    },
                    {
                      name: "instagramWide",
                      label: "Wide Instagram frame",
                      type: "checkbox",
                      admin: { width: "50%", condition: (_, row) => row?.source === "instagram" },
                    },
                  ],
                },
              ],
            },
            {
              type: "collapsible",
              label: "Player settings",
              admin: { initCollapsed: true },
              fields: [
                { name: "muted", type: "checkbox", label: "Start videos muted" },
                { name: "useHls", type: "checkbox", label: "Play Cloudflare videos through HLS (for videos that stutter in the default player)" },
              ],
            },
          ],
        },
      ],
    },
  ],
  hooks: {
    beforeChange: [({ data }) => ({ ...data, name: data.cardTitle || data.title })],
    afterChange: [
      ({ doc, previousDoc }) => {
        refresh(`/campaign/${doc.slug}`, "/work", "/sitemap.xml");
        if (previousDoc?.slug && previousDoc.slug !== doc.slug) refresh(`/campaign/${previousDoc.slug}`);
      },
    ],
    afterDelete: [({ doc }) => refresh(`/campaign/${doc.slug}`, "/work", "/sitemap.xml")],
  },
};
