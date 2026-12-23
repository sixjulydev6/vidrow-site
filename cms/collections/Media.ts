import type { CollectionConfig } from "payload";
import { anyone, approved } from "../access.ts";

// pictures and videos uploaded in the CMS (from any image field, or here).
// Kept on disk in cms/media while working locally; on the live site they
// go to Supabase Storage once it's set up.
export const Media: CollectionConfig = {
  slug: "media",
  labels: { singular: "File", plural: "Media library" },
  admin: {
    group: "Library",
    description: "Every picture and video uploaded. Upload here, or straight from any image field on a page.",
    defaultColumns: ["filename", "alt", "mimeType", "updatedAt"],
    listSearchableFields: ["filename", "alt"],
  },
  access: { read: anyone, create: approved, update: approved, delete: approved },
  upload: {
    staticDir: "cms/media",
    mimeTypes: ["image/*", "video/mp4", "video/webm", "video/quicktime"],
    adminThumbnail: ({ doc }) => (String(doc?.mimeType || "").startsWith("image/") ? (doc?.url as string) || null : null),
    displayPreview: true,
  },
  fields: [{ name: "alt", label: "Description", type: "text", admin: { description: "What the file shows, for screen readers." } }],
};
