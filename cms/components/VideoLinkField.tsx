"use client";

import { FieldDescription, FieldError, FieldLabel, useField } from "@payloadcms/ui";
import { parseVideoLink, SOURCE_NAMES, videoStill } from "../videoLink.js";

// a film's link: paste it, and the film's still and where it's from show
// beside it, or a warning if the link isn't one the site can play
type Props = { path: string; readOnly?: boolean; field: { label?: string; required?: boolean; admin?: { description?: string } } };

export function VideoLinkField({ path, field, readOnly }: Props) {
  const { value, setValue, showError, errorMessage } = useField<string>({ path });
  const parsed = parseVideoLink(value);
  const still = parsed ? videoStill({ ...parsed, thumbSecond: 2 }) : null;
  return (
    <div className="field-type text" style={{ marginBottom: "1rem" }}>
      <FieldLabel label={field?.label || "Video link"} path={path} required={field?.required} />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 132px", gap: "0.75rem", alignItems: "center" }}>
        <div className="field-type__wrap">
          <FieldError path={path} message={errorMessage} showError={showError} />
          <input
            type="text"
            value={value || ""}
            readOnly={readOnly}
            placeholder="https://www.youtube.com/watch?v=…"
            onChange={(e) => setValue(e.target.value)}
            style={{ width: "100%" }}
          />
          <div style={{ marginTop: 6, fontSize: 12, color: parsed || !value ? "var(--theme-elevation-500)" : "var(--theme-error-500, #c0392b)" }}>
            {parsed ? `✓ ${SOURCE_NAMES[parsed.source]} video` : value ? "Not a Cloudflare Stream, YouTube or Instagram link" : ""}
          </div>
        </div>
        {still ? (
          <img src={still} alt="" style={{ width: 132, aspectRatio: "16 / 9", objectFit: "cover", borderRadius: 4 }} />
        ) : (
          <span style={{ width: 132, aspectRatio: "16 / 9", borderRadius: 4, background: "var(--theme-elevation-100)" }} />
        )}
      </div>
      {field?.admin?.description && <FieldDescription description={field.admin.description} path={path} />}
    </div>
  );
}
