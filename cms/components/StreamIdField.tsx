"use client";

import { useEffect, useState } from "react";
import { FieldDescription, FieldError, FieldLabel, useField } from "@payloadcms/ui";
import { parseVideoLink, videoLinkOf, videoStill } from "../videoLink.js";

// A Cloudflare Stream film that the page keeps as its video ID, shown and
// pasted as its link: the link is turned into the ID when it's pasted.
type Props = { path: string; readOnly?: boolean; field: { label?: string; required?: boolean; admin?: { description?: string } } };

export function StreamIdField({ path, field, readOnly }: Props) {
  const { value, setValue, showError, errorMessage } = useField<string>({ path });
  const linkOf = (id?: string) => (id ? videoLinkOf({ source: "stream", videoId: id }) : "");
  const [text, setText] = useState(linkOf(value));
  // follow the stored value when it changes from elsewhere (e.g. a reset)
  useEffect(() => {
    if (parseVideoLink(text)?.videoId !== value) setText(linkOf(value));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const parsed = parseVideoLink(text);
  const ok = !!parsed && parsed.source === "stream";
  const still = ok ? videoStill({ ...parsed, thumbSecond: 2 }) : null;

  function onChange(next: string) {
    setText(next);
    const p = parseVideoLink(next);
    // only a Cloudflare film can play here; anything else leaves the box
    // invalid (the CMS won't save it) until a Cloudflare link is pasted
    setValue(p?.source === "stream" ? p.videoId : next.trim() ? next : "");
  }

  return (
    <div className={`field-type text${showError ? " error" : ""}`} style={{ marginBottom: "1rem" }}>
      <FieldLabel label={field?.label || "Cloudflare video link"} path={path} required={field?.required} />
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 132px", gap: "0.75rem", alignItems: "start" }}>
        <div className="field-type__wrap">
          <FieldError path={path} message={errorMessage} showError={showError} />
          <input
            type="text"
            value={text}
            readOnly={readOnly}
            placeholder="https://customer-….cloudflarestream.com/…/watch"
            onChange={(e) => onChange(e.target.value)}
            style={{ width: "100%" }}
          />
          <div style={{ marginTop: 6, fontSize: 12, color: ok || !text ? "var(--theme-elevation-500)" : "var(--theme-error-500, #e5484d)" }}>
            {ok ? "✓ Cloudflare video" : text ? (parsed ? "This film plays from Cloudflare: paste its Cloudflare Stream link" : "Not a Cloudflare Stream link") : ""}
          </div>
        </div>
        {still ? (
          <img src={still} alt="" style={{ width: 132, aspectRatio: "16 / 9", objectFit: "cover", borderRadius: 4, display: "block" }} />
        ) : (
          <span style={{ width: 132, aspectRatio: "16 / 9", borderRadius: 4, background: "var(--theme-elevation-100)", display: "block" }} />
        )}
      </div>
      {field?.admin?.description && <FieldDescription description={field.admin.description} path={path} />}
    </div>
  );
}
