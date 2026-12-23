"use client";

import { useState } from "react";
import { FieldLabel, useField } from "@payloadcms/ui";
import { parseVideoLink, SOURCE_NAMES, videoLinkOf, videoStill } from "../videoLink.js";

// A campaign film's video, as one link to paste (Cloudflare Stream, YouTube
// or Instagram). The film is still stored as its source and video ID (what
// the site reads); this box fills those in from the link, and shows the link
// back for films already saved.

type Props = { path: string; readOnly?: boolean };

export function FilmLinkField({ path, readOnly }: Props) {
  const base = path.replace(/\.[^.]+$/, "");
  const source = useField<string>({ path: `${base}.source` });
  const videoId = useField<string>({ path: `${base}.videoId` });
  const igType = useField<string>({ path: `${base}.instagramType` });
  const shape = useField<string>({ path: `${base}.shape` });

  const saved = videoLinkOf({ source: source.value, videoId: videoId.value, instagramType: igType.value, shape: shape.value });
  const [text, setText] = useState(saved);
  const parsed = parseVideoLink(text);
  const still = parsed ? videoStill({ ...parsed, thumbSecond: 2 }) : null;
  const error = videoId.showError ? "Paste the film's link" : null;

  function onChange(value: string) {
    setText(value);
    const p = parseVideoLink(value);
    if (!p) {
      // nothing playable: leave no video ID, so the film can't be saved broken
      if (videoId.value) videoId.setValue("");
      return;
    }
    source.setValue(p.source);
    videoId.setValue(p.videoId);
    if (p.source === "instagram") igType.setValue(p.instagramType === "p" ? "p" : "reel");
    if (p.source === "youtube" && p.short) shape.setValue("short");
  }

  return (
    <div className={`field-type text${error ? " error" : ""}`} style={{ marginBottom: "1.5rem" }}>
      <FieldLabel label="Video link" path={path} required />
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 150px", gap: "1rem", alignItems: "start" }}>
        <div className="field-type__wrap">
          <input
            type="text"
            value={text}
            readOnly={readOnly}
            placeholder="Paste a Cloudflare Stream, YouTube or Instagram link"
            onChange={(e) => onChange(e.target.value)}
            style={{ width: "100%" }}
          />
          <div
            style={{
              marginTop: 8,
              fontSize: 13,
              color: error || (text && !parsed) ? "var(--theme-error-500, #e5484d)" : parsed ? "var(--theme-success-500, #3fbf7f)" : "var(--theme-elevation-500)",
            }}
          >
            {parsed
              ? `✓ ${SOURCE_NAMES[parsed.source]} video${parsed.source === "youtube" && parsed.short ? " (Short)" : ""}`
              : text
                ? "That isn't a Cloudflare Stream, YouTube or Instagram link"
                : error || "e.g. https://www.youtube.com/watch?v=… or https://customer-….cloudflarestream.com/…/watch"}
          </div>
          {parsed && (
            <a
              href={videoLinkOf({ ...parsed, shape: parsed.short ? "short" : shape.value })}
              target="_blank"
              rel="noreferrer"
              style={{ display: "inline-block", marginTop: 4, fontSize: 12, color: "var(--theme-elevation-600)" }}
            >
              Open the video ↗
            </a>
          )}
        </div>
        {still ? (
          <img src={still} alt="" style={{ width: 150, aspectRatio: "16 / 9", objectFit: "cover", borderRadius: 6, display: "block" }} />
        ) : (
          <span
            style={{
              width: 150,
              aspectRatio: "16 / 9",
              borderRadius: 6,
              background: "var(--theme-elevation-100)",
              display: "grid",
              placeItems: "center",
              fontSize: 11,
              color: "var(--theme-elevation-500)",
            }}
          >
            {parsed?.source === "instagram" ? "Instagram" : "No preview"}
          </span>
        )}
      </div>
    </div>
  );
}
