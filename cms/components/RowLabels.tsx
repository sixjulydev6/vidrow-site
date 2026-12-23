"use client";

import { useRowLabel } from "@payloadcms/ui";

// collapsed rows read at a glance: a list item by its first bit of text, a
// film by its title or link
export function ListRowLabel() {
  const { data, rowNumber } = useRowLabel<Record<string, unknown>>();
  const n = (rowNumber ?? 0) + 1;
  const first = Object.entries(data || {}).find(
    ([k, v]) => k !== "id" && typeof v === "string" && v.trim() && !/^(\/|https?:)/.test(v)
  )?.[1] as string | undefined;
  const text = first ? first.replace(/\s+/g, " ") : "New item";
  return <span>{`${n}. ${text.length > 70 ? text.slice(0, 70) + "…" : text}`}</span>;
}

export function FilmRowLabel() {
  const { data, rowNumber } = useRowLabel<{ title?: string; link?: string }>();
  const n = (rowNumber ?? 0) + 1;
  return <span>{`${n}. ${data?.title || data?.link || "New film"}`}</span>;
}
