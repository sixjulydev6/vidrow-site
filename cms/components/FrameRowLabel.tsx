"use client";

import { useRowLabel } from "@payloadcms/ui";

// names each film in a campaign's list by its title (or source and ID), so a
// collapsed list can be read at a glance
export function FrameRowLabel() {
  const { data, rowNumber } = useRowLabel<{ alt?: string; source?: string; videoId?: string }>();
  const n = (rowNumber ?? 0) + 1;
  const label = data?.alt || [data?.source, data?.videoId].filter(Boolean).join(" ") || "New film";
  return <span>{`${n}. ${label}`}</span>;
}
