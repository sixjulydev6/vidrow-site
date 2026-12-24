"use client";

import { useCallback, useRef, useState } from "react";
import { FieldDescription, FieldLabel, toast, useField, useListDrawer } from "@payloadcms/ui";
import { thumbSrc } from "../workTabs.js";

// a picture (or video) in a section: a preview, and three ways to change it:
// upload a file (button or drag and drop), pick one already in the library,
// or paste an address. The section stores the file's address.

type Props = {
  path: string;
  readOnly?: boolean;
  field: {
    label?: string | Record<string, string> | false;
    required?: boolean;
    admin?: { description?: string; custom?: { accept?: "image" | "video" } };
  };
};

const css = {
  box: {
    display: "grid",
    gridTemplateColumns: "180px 1fr",
    gap: "1rem",
    alignItems: "start",
    padding: "0.75rem",
    border: "1px solid var(--theme-elevation-150)",
    borderRadius: "var(--style-radius-m, 6px)",
    background: "var(--theme-elevation-0)",
  },
  drop: { borderColor: "var(--theme-success-500, #3c9d5d)", background: "var(--theme-success-50, #eefaf1)" },
  thumb: {
    width: 180,
    aspectRatio: "16 / 10",
    objectFit: "contain",
    borderRadius: 4,
    background: "repeating-conic-gradient(var(--theme-elevation-100) 0 25%, var(--theme-elevation-50) 0 50%) 0 0 / 16px 16px",
    display: "grid",
    placeItems: "center",
    color: "var(--theme-elevation-500)",
    fontSize: 12,
    textAlign: "center",
  },
  buttons: { display: "flex", flexWrap: "wrap", gap: "0.5rem", marginBottom: "0.6rem" },
  btn: {
    padding: "0.4rem 0.8rem",
    border: "1px solid var(--theme-elevation-200)",
    borderRadius: 4,
    background: "var(--theme-elevation-50)",
    color: "var(--theme-text)",
    font: "inherit",
    fontSize: 13,
    cursor: "pointer",
  },
  primary: { background: "var(--theme-elevation-800)", color: "var(--theme-elevation-0)", borderColor: "var(--theme-elevation-800)" },
  input: {
    width: "100%",
    padding: "0.45rem 0.6rem",
    border: "1px solid var(--theme-elevation-150)",
    borderRadius: 4,
    background: "var(--theme-input-bg, var(--theme-elevation-0))",
    color: "var(--theme-elevation-600)",
    font: "inherit",
    fontSize: 12,
  },
} as const;

export function MediaField({ path, field, readOnly }: Props) {
  const accept = field?.admin?.custom?.accept === "video" ? "video" : "image";
  const { value, setValue } = useField<string>({ path });
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const [ListDrawer, , { openDrawer, closeDrawer }] = useListDrawer({
    collectionSlugs: ["media"],
    filterOptions: { media: { mimeType: { contains: accept } } },
  });

  const upload = useCallback(
    async (file: File | undefined) => {
      if (!file) return;
      if (!file.type.startsWith(accept)) {
        toast.error(accept === "video" ? "That isn't a video file." : "That isn't a picture.");
        return;
      }
      setBusy(true);
      try {
        const body = new FormData();
        body.append("file", file);
        body.append("_payload", JSON.stringify({ alt: file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ") }));
        const res = await fetch("/api/media", { method: "POST", body, credentials: "include" });
        const json = await res.json();
        if (!res.ok) throw new Error(json?.errors?.[0]?.message || "Upload failed");
        setValue(json.doc.url);
        toast.success("Uploaded");
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "Upload failed");
      } finally {
        setBusy(false);
      }
    },
    [accept, setValue]
  );

  // a bare file name (the original work thumbnails) lives in public/selected
  const src = thumbSrc(value) || "";
  const label = typeof field?.label === "string" ? field.label : accept === "video" ? "Video" : "Image";

  return (
    <div className="field-type" style={{ marginBottom: "1.25rem" }}>
      <FieldLabel label={label} path={path} required={field?.required} />
      <div
        style={{ ...css.box, ...(over ? css.drop : {}) }}
        onDragOver={(e) => {
          if (readOnly) return;
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          if (!readOnly) upload(e.dataTransfer.files?.[0]);
        }}
      >
        {value ? (
          accept === "video" ? (
            <video src={src} style={css.thumb} muted playsInline preload="metadata" />
          ) : (
            <img src={src} alt="" style={css.thumb} />
          )
        ) : (
          <div style={css.thumb}>{busy ? "Uploading…" : `Drop a ${accept === "video" ? "video" : "picture"} here`}</div>
        )}
        <div>
          {!readOnly && (
            <div style={css.buttons}>
              <button type="button" style={{ ...css.btn, ...css.primary }} disabled={busy} onClick={() => fileRef.current?.click()}>
                {busy ? "Uploading…" : value ? "Upload a new one" : "Upload"}
              </button>
              <button type="button" style={css.btn} onClick={openDrawer}>
                Choose from library
              </button>
              {value && (
                <button type="button" style={css.btn} onClick={() => setValue(null)}>
                  Remove
                </button>
              )}
            </div>
          )}
          <input
            style={css.input}
            value={value || ""}
            readOnly={readOnly}
            placeholder="…or paste an address"
            onChange={(e) => setValue(e.target.value || null)}
            aria-label={`${label} address`}
          />
          <input
            ref={fileRef}
            type="file"
            accept={accept === "video" ? "video/*" : "image/*"}
            hidden
            onChange={(e) => {
              upload(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
      </div>
      {field?.admin?.description && <FieldDescription description={field.admin.description} path={path} />}
      <ListDrawer
        onSelect={({ doc }) => {
          if (doc?.url) setValue(doc.url as string);
          closeDrawer();
        }}
      />
    </div>
  );
}
