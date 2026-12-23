"use client";
// Case study and service page lists as cards (cover, name, address, status,
// and the three ways in), with a switch back to the table for bulk actions.
// The cards follow the list's own search, filters, sorting and pages.
import { useEffect, useRef, useState } from "react";
import { useListQuery } from "@payloadcms/ui";

const BASE: Record<string, string> = { "case-studies": "/case-study", "service-pages": "/services" };
const KEY = "vidrow-cms-list-view";
const COVERS = ["#715BE4", "#F5F984", "#0B0B0D", "#E9E4FF", "#FFD9C2"];
const INK = ["#fff", "#0B0B0D", "#F5F984", "#3b2fa3", "#5a2a0a"];

type Doc = { id: string | number; name?: string; title?: string; slug?: string; design?: string; _status?: string; updatedAt?: string };

function ago(iso?: string) {
  if (!iso) return "";
  const s = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000);
  if (s < 60) return "just now";
  if (s < 3600) return `${Math.floor(s / 60)} min ago`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ago`;
  const d = Math.floor(s / 86400);
  return d < 30 ? `${d} day${d > 1 ? "s" : ""} ago` : new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}
const hash = (t: string) => [...t].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);

function Cover({ doc, collection }: { doc: Doc; collection: string }) {
  const [img, setImg] = useState(collection === "case-studies" && doc.slug ? `/og/case-study/${doc.slug}.jpg` : "");
  const name = doc.name || doc.title || "Untitled";
  const k = hash(doc.design || doc.slug || name) % COVERS.length;
  const [zoom, setZoom] = useState(1);
  // share pictures letterboxed with black bands: zoom past the bands
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth) measure(ref.current);
  }, [img]);
  function measure(im: HTMLImageElement) {
    try {
      const c = document.createElement("canvas");
      c.width = 60;
      c.height = 60;
      const g = c.getContext("2d");
      if (!g) return;
      g.drawImage(im, 0, 0, 60, 60);
      const px = g.getImageData(0, 0, 60, 60).data;
      const dark = (y: number) => {
        let sum = 0;
        for (let x = 0; x < 60; x++) sum += px[(y * 60 + x) * 4] + px[(y * 60 + x) * 4 + 1] + px[(y * 60 + x) * 4 + 2];
        return sum / 180 < 18;
      };
      let top = 0;
      while (top < 25 && dark(top) && dark(59 - top)) top++;
      if (top >= 2) setZoom((60 / (60 - 2 * top)) * 1.04);
    } catch {}
  }
  if (img)
    return (
      <img ref={ref} className="vpc-img" src={img} alt="" loading="lazy" onLoad={(e) => measure(e.currentTarget)} onError={() => setImg("")} style={zoom > 1 ? { transform: `scale(${zoom.toFixed(3)})` } : undefined} />
    );
  return (
    <div className="vpc-tile" style={{ background: COVERS[k], color: INK[k] }}>
      <span>{name}</span>
    </div>
  );
}

export function PageCards({ collectionSlug }: { collectionSlug?: string }) {
  const { data } = useListQuery();
  const [view, setView] = useState<"cards" | "table">("cards");
  const [collection, setCollection] = useState(collectionSlug || "");

  useEffect(() => {
    if (!collection) setCollection(location.pathname.split("/collections/")[1]?.split("/")[0] || "");
    const v = localStorage.getItem(KEY);
    if (v === "table") setView("table");
  }, [collection]);
  useEffect(() => {
    document.documentElement.classList.toggle("vpc-cards", view === "cards");
    return () => document.documentElement.classList.remove("vpc-cards");
  }, [view]);
  const pick = (v: "cards" | "table") => {
    setView(v);
    localStorage.setItem(KEY, v);
  };

  // which pages have a live version (a draft on top of one is still live)
  const [liveIds, setLiveIds] = useState<Set<string>>(new Set());
  useEffect(() => {
    if (!collection) return;
    fetch(`/api/${collection}?limit=500&depth=0&select[_status]=true`, { credentials: "include" })
      .then((r) => r.json())
      .then((j) => setLiveIds(new Set((j.docs || []).filter((x: Doc) => x._status !== "draft").map((x: Doc) => String(x.id)))))
      .catch(() => {});
  }, [collection, data]);

  const docs = (data?.docs || []) as Doc[];
  const base = BASE[collection] || "";
  return (
    <>
      <style>{CSS}</style>
      <div className="vpc-bar">
        <div className="vpc-switch" role="tablist" aria-label="Show as">
          <button type="button" role="tab" aria-selected={view === "cards"} className={view === "cards" ? "is-on" : ""} onClick={() => pick("cards")}>
            ▦ Cards
          </button>
          <button type="button" role="tab" aria-selected={view === "table"} className={view === "table" ? "is-on" : ""} onClick={() => pick("table")}>
            ☰ Table
          </button>
        </div>
        {view === "cards" && <span className="vpc-hint">Switch to Table to select several pages and publish or delete them together.</span>}
      </div>
      {view === "cards" && (
        <div className="vpc-grid">
          {docs.map((d) => {
            const name = d.name || d.title || "Untitled";
            const edit = `/admin/collections/${collection}/${d.id}`;
            const live = d.slug && base ? `${base}/${d.slug}` : null;
            const visual = live ? `/cms-preview?visual=1&path=${encodeURIComponent(live)}` : null;
            const isLive = d._status === "published" || liveIds.has(String(d.id));
            const pending = isLive && d._status === "draft";
            return (
              <article className="vpc-card" key={d.id}>
                <a className="vpc-cover" href={edit} aria-label={`Edit ${name}`}>
                  <Cover doc={d} collection={collection} />
                  <span className={`vpc-status ${isLive ? "is-live" : ""}`} title={pending ? "Live; newer edits are saved as a draft until you publish them" : undefined}>
                    {pending ? "● Live · unpublished changes" : isLive ? "● Live" : "● Draft, not live yet"}
                  </span>
                </a>
                <div className="vpc-body">
                  <a className="vpc-name" href={edit}>
                    {name}
                  </a>
                  <div className="vpc-meta">
                    <span>{live || "No address yet"}</span>
                    <span>Edited {ago(d.updatedAt)}</span>
                  </div>
                  <div className="vpc-actions">
                    {visual && (
                      <a className="vpc-primary" href={visual} target="_blank" rel="noreferrer">
                        ✎ Edit visually
                      </a>
                    )}
                    <a href={edit}>Form editor</a>
                    {live && isLive && (
                      <a href={live} target="_blank" rel="noreferrer" title="Open the live page">
                        View ↗
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
          {!docs.length && <p className="vpc-empty">No pages match. Clear the search or filters to see them all.</p>}
        </div>
      )}
    </>
  );
}

const CSS = `
.vpc-cards .collection-list .table,.vpc-cards .collection-list .list-selection{display:none!important}
.vpc-bar{display:flex;align-items:center;gap:14px;margin:4px 0 16px;flex-wrap:wrap}
.vpc-switch{display:inline-flex;padding:3px;border-radius:8px;background:var(--theme-elevation-100)}
.vpc-switch button{border:0;background:transparent;color:var(--theme-elevation-600);font:inherit;font-size:13px;padding:6px 12px;border-radius:6px;cursor:pointer}
.vpc-switch button.is-on{background:var(--theme-elevation-0);color:var(--theme-text);box-shadow:0 1px 3px rgba(0,0,0,.25)}
.vpc-hint{color:var(--theme-elevation-500);font-size:13px}
.vpc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:18px;margin-bottom:28px}
.vpc-card{display:flex;flex-direction:column;border-radius:12px;overflow:hidden;background:var(--theme-elevation-50);border:1px solid var(--theme-elevation-100);transition:transform .15s ease,border-color .15s ease}
.vpc-card:hover{transform:translateY(-2px);border-color:#715BE4}
.vpc-cover,.vpc-cover:hover{text-decoration:none!important}
.vpc-cover{position:relative;display:block;aspect-ratio:1200/630;overflow:hidden;background:var(--theme-elevation-100)}
.vpc-img{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;display:block}
.vpc-tile{width:100%;height:100%;display:flex;align-items:flex-end;padding:18px 20px;box-sizing:border-box}
.vpc-tile span{font-size:26px;line-height:1.05;font-weight:700;letter-spacing:-.02em}
.vpc-status{position:absolute;top:10px;left:10px;font-size:12px;font-weight:600;padding:4px 9px;border-radius:999px;background:rgba(11,11,13,.78);color:#F5C26B}
.vpc-status.is-live{color:#7ee2a0}
.vpc-body{display:flex;flex-direction:column;gap:8px;padding:14px 16px 16px;flex:1}
.vpc-name{font-size:17px;font-weight:600;color:var(--theme-text);text-decoration:none}
.vpc-name:hover{color:#8f7cf0}
.vpc-meta{display:flex;flex-direction:column;gap:2px;color:var(--theme-elevation-500);font-size:12.5px}
.vpc-meta span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.vpc-actions{display:flex;gap:8px;margin-top:auto;padding-top:6px;flex-wrap:wrap}
.vpc-actions a{font-size:13px;padding:7px 11px;border-radius:7px;text-decoration:none;color:var(--theme-text);background:var(--theme-elevation-100)}
.vpc-actions a:hover{background:var(--theme-elevation-150)}
.vpc-actions a.vpc-primary{background:#715BE4;color:#fff}
.vpc-actions a.vpc-primary:hover{background:#5f49d6}
.vpc-empty{color:var(--theme-elevation-500)}
`;
