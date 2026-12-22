import type { CollectionConfig } from "payload";
import { anyone, approved } from "../access.ts";

// pictures uploaded in the CMS (card thumbnails, case study images). Stored
// in Supabase Storage on the live site (see payload.config.ts), on disk in
// cms/media when working locally.
export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "Image", plural: "Images" },
  admin: {
    group: "Library",
    description: "Every picture uploaded in the CMS.",
    defaultColumns: ["filename", "alt", "updatedAt"],
  },
  access: { read: anyone, create: approved, update: approved, delete: approved },
  upload: {
    staticDir: "cms/media",
    mimeTypes: ["image/*"],
    adminThumbnail: ({ doc }) => (doc?.url as string) || null,
  },
  fields: [{ name: "alt", label: "Description", type: "text", admin: { description: "What the picture shows, for screen readers." } }],
};
