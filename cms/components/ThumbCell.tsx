"use client";

import { useFormFields } from "@payloadcms/ui";
import { thumbSrc } from "../workTabs.js";

const box = { objectFit: "cover", borderRadius: 4, background: "var(--theme-elevation-100)", display: "block" } as const;

// the card's thumbnail as a small picture in the list of work
export function ThumbCell({ rowData }: { rowData?: { image?: string } }) {
  const src = thumbSrc(rowData?.image);
  if (!src) return <span style={{ ...box, width: 88, height: 50 }} />;
  return <img src={src} alt="" width={88} height={50} style={box} loading="lazy" />;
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
