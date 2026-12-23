"use client";

import Link from "next/link";
import { useFormFields } from "@payloadcms/ui";
import { thumbSrc } from "../workTabs.js";

const box = { objectFit: "cover", borderRadius: 4, background: "var(--theme-elevation-100)", display: "block" } as const;

// the card's thumbnail as a small picture in the list of work; as the
// list's first column it links to the card's edit page
export function ThumbCell({ rowData, link }: { rowData?: { id?: string | number; image?: string }; link?: boolean }) {
  const src = thumbSrc(rowData?.image);
  const pic = src ? <img src={src} alt="" width={88} height={50} style={box} loading="lazy" /> : <span style={{ ...box, width: 88, height: 50 }} />;
  if (link === false || rowData?.id == null) return pic;
  return (
    <Link href={`/admin/collections/campaigns/${rowData.id}`} prefetch={false} aria-label="Edit" style={{ display: "inline-block" }}>
      {pic}
    </Link>
  );
}

// on a card's page: what its thumbnail looks like, updating as it's typed
export function ThumbPreview() {
  const image = useFormFields(([fields]) => fields.image?.value as string | undefined);
  const src = thumbSrc(image);
  if (!src) return null;
  return <img src={src} alt="" style={{ ...box, width: 320, aspectRatio: "16 / 9", marginBottom: "1.5rem" }} />;
}

// the Hidden column in the list: a word for hidden cards, nothing otherwise
export function HiddenCell({ cellData }: { cellData?: boolean }) {
  return cellData ? <span style={{ color: "var(--theme-warning-500, #e9b949)" }}>Hidden</span> : null;
}
