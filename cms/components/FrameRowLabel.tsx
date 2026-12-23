"use client";

import { useRowLabel } from "@payloadcms/ui";
import { SOURCE_NAMES } from "../videoLink.js";

// names each film in a campaign's list by its title (or where it's from), so a
// collapsed list can be read at a glance
export function FrameRowLabel() {
  const { data, rowNumber } = useRowLabel<{ alt?: string; source?: string; videoId?: string }>();
  const n = (rowNumber ?? 0) + 1;
  const from = data?.source && data?.videoId ? `${SOURCE_NAMES[data.source as keyof typeof SOURCE_NAMES] || "Untitled"} video` : "";
  const label = data?.alt || from || "New film";
  return <span>{`${n}. ${label}`}</span>;
}
