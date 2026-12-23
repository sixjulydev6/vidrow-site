"use client";

import { useDocumentInfo, useFormFields } from "@payloadcms/ui";

// opening a case study or service page in the visual editor: the page as it
// looks, where text, pictures and films are edited by clicking them

const BASE: Record<string, string> = { "case-studies": "/case-study", "service-pages": "/services" };
const href = (collection: string, slug?: string) =>
  slug && BASE[collection] ? `/cms-preview?visual=1&path=${encodeURIComponent(`${BASE[collection]}/${slug}`)}` : null;

// at the top of the page's sidebar
export function VisualEditButton() {
  const { id, collectionSlug } = useDocumentInfo();
  const slug = useFormFields(([fields]) => fields.slug?.value as string | undefined);
  const link = id ? href(String(collectionSlug), slug) : null;
  if (!link) return null;
  return (
    <div style={{ marginBottom: "1.75rem" }}>
      <a
        href={link}
        target="_blank"
        rel="noreferrer"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 8,
          padding: "0.85rem 1rem",
          borderRadius: 8,
          background: "#715BE4",
          color: "#fff",
          fontWeight: 600,
          textDecoration: "none",
        }}
      >
        ✎ Open visual editor
      </a>
      <p style={{ margin: "0.5rem 0 0", fontSize: 12, color: "var(--theme-elevation-500)" }}>
        See the page as it looks and click any text, picture or film to change it.
      </p>
    </div>
  );
}

// in the list of pages
export function VisualEditCell({ rowData, collectionSlug }: { rowData?: { slug?: string }; collectionSlug?: string }) {
  const link = href(String(collectionSlug), rowData?.slug);
  if (!link) return null;
  return (
    <a href={link} target="_blank" rel="noreferrer" onClick={(e) => e.stopPropagation()} style={{ color: "#8f7cf0", whiteSpace: "nowrap" }}>
      ✎ Edit visually
    </a>
  );
}
