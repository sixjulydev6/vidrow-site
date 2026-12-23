"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast, useConfig, useListQuery } from "@payloadcms/ui";

// above a list of pages: start a new page as a copy of one that exists, so
// it starts with that page's look and sections, ready to edit
type Doc = { id: number | string; title?: string; slug?: string };

export function NewFromCopy({ collectionSlug }: { collectionSlug: string }) {
  const { data } = useListQuery();
  const router = useRouter();
  const {
    config: {
      routes: { admin, api },
    },
  } = useConfig();
  const docs = ((data?.docs as Doc[]) || []).filter((d) => d.title);
  const [from, setFrom] = useState<string>("");
  const [busy, setBusy] = useState(false);

  async function copy() {
    if (!from) return;
    setBusy(true);
    try {
      const res = await fetch(`${api}/${collectionSlug}/${from}/duplicate`, { method: "POST", credentials: "include", headers: { "Content-Type": "application/json" }, body: "{}" });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.errors?.[0]?.message || "Couldn't copy the page");
      toast.success("Copied. Rename it and change its address in the sidebar.");
      router.push(`${admin}/collections/${collectionSlug}/${json.doc.id}`);
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Couldn't copy the page");
      setBusy(false);
    }
  }

  if (!docs.length) return null;
  return (
    <div id="new-from-copy"
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "0.75rem",
        margin: "0 var(--gutter-h, 60px) 1.5rem",
        padding: "1rem 1.25rem",
        border: "1px dashed var(--theme-elevation-250)",
        borderRadius: 8,
        background: "var(--theme-elevation-50)",
      }}
    >
      <strong style={{ marginRight: "0.25rem" }}>New page from a copy</strong>
      <select
        value={from}
        onChange={(e) => setFrom(e.target.value)}
        style={{ padding: "0.45rem 0.6rem", borderRadius: 4, border: "1px solid var(--theme-elevation-200)", background: "var(--theme-input-bg, var(--theme-elevation-0))", color: "var(--theme-text)", font: "inherit", minWidth: 240 }}
      >
        <option value="">Choose a page to copy…</option>
        {docs.map((d) => (
          <option key={d.id} value={String(d.id)}>
            {d.title}
          </option>
        ))}
      </select>
      <button
        type="button"
        disabled={!from || busy}
        onClick={copy}
        style={{ padding: "0.5rem 1rem", border: 0, borderRadius: 4, background: "var(--theme-elevation-800)", color: "var(--theme-elevation-0)", font: "inherit", cursor: from && !busy ? "pointer" : "default", opacity: from && !busy ? 1 : 0.5 }}
      >
        {busy ? "Copying…" : "Copy and edit"}
      </button>
      <span style={{ color: "var(--theme-elevation-600)", fontSize: 13 }}>
        The copy starts as a draft with the same look and sections, so nothing goes live until you publish it.
      </span>
    </div>
  );
}
