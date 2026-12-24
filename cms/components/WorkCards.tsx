"use client";
// The Work list as cards, one row of cards for each tab of the work page in
// page order, with a switch back to the table for bulk actions. Drag a card
// onto another in the same tab to change the order; the list's search box
// narrows the cards too.
import { useCallback, useEffect, useState } from "react";
import { useListQuery } from "@payloadcms/ui";
import { WORK_TAB_DEFS, thumbSrc } from "../workTabs.js";

const KEY = "vidrow-cms-list-view";

type Card = {
  id: string | number;
  name?: string;
  title?: string;
  by?: string;
  slug?: string;
  workTab?: string | null;
  client?: string;
  clientMode?: string;
  image?: string;
  hidden?: boolean;
  _order?: string;
  updatedAt?: string;
};

const GROUPS = [...WORK_TAB_DEFS.map((t) => ({ key: t.key, label: t.label })), { key: "", label: "Not on the work page" }];

export function WorkCards() {
  const { data, query } = useListQuery();
  const [view, setView] = useState<"cards" | "table">("cards");
  const [docs, setDocs] = useState<Card[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [drag, setDrag] = useState<Card | null>(null);
  const [over, setOver] = useState<string | number | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (localStorage.getItem(KEY) === "table") setView("table");
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("vwc-cards", view === "cards");
    return () => document.documentElement.classList.remove("vwc-cards");
  }, [view]);
  const pick = (v: "cards" | "table") => {
    setView(v);
    localStorage.setItem(KEY, v);
  };

  const load = useCallback(() => {
    fetch("/api/campaigns?limit=1000&depth=0&sort=_order", { credentials: "include" })
      .then((r) => r.json())
      .then((j) => {
        setDocs(j.docs || []);
        setLoaded(true);
      })
      .catch(() => setLoaded(true));
  }, []);
  // again whenever the list itself reloads (a save, a delete, a reorder there)
  useEffect(load, [load, data]);

  const search = String((query as { search?: string })?.search || "").trim().toLowerCase();
  const shown = search
    ? docs.filter((d) => [d.name, d.title, d.by, d.slug, d.client].some((v) => v && v.toLowerCase().includes(search)))
    : docs;

  // drop `card` on `target`, both in the same tab: it takes the target's place
  async function drop(target: Card) {
    const card = drag;
    setDrag(null);
    setOver(null);
    if (!card || card.id === target.id || (card.workTab || "") !== (target.workTab || "") || !target._order) return;
    const list = docs.filter((d) => (d.workTab || "") === (target.workTab || ""));
    const down = list.findIndex((d) => d.id === card.id) < list.findIndex((d) => d.id === target.id);
    // show the new order at once, then save it
    const rest = docs.filter((d) => d.id !== card.id);
    const at = rest.findIndex((d) => d.id === target.id) + (down ? 1 : 0);
    setDocs([...rest.slice(0, at), card, ...rest.slice(at)]);
    setSaving(true);
    try {
      await fetch("/api/reorder", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          collectionSlug: "campaigns",
          docsToMove: [card.id],
          newKeyWillBe: down ? "greater" : "less",
          orderableFieldName: "_order",
          target: { id: target.id, key: target._order },
        }),
      });
    } finally {
      setSaving(false);
      load();
    }
  }

  return (
    <>
      <style>{CSS}</style>
      <div className="vwc-bar">
        <div className="vwc-switch" role="tablist" aria-label="Show as">
          <button type="button" role="tab" aria-selected={view === "cards"} className={view === "cards" ? "is-on" : ""} onClick={() => pick("cards")}>
            ▦ Cards
          </button>
          <button type="button" role="tab" aria-selected={view === "table"} className={view === "table" ? "is-on" : ""} onClick={() => pick("table")}>
            ☰ Table
          </button>
        </div>
        {view === "cards" && (
          <span className="vwc-hint">
            {saving ? "Saving the new order…" : "Drag a card onto another in the same tab to move it. Switch to Table to select several and delete them together."}
          </span>
        )}
      </div>
      {view === "cards" && (
        <div className="vwc-groups">
          {GROUPS.map((g) => {
            const cards = shown.filter((d) => (d.workTab || "") === g.key);
            if (!cards.length) return null;
            return (
              <section className="vwc-group" key={g.key || "none"}>
                <h3 className="vwc-head">
                  {g.label} <span>{cards.length}</span>
                </h3>
                <div className="vwc-grid">
                  {cards.map((d) => {
                    const name = d.name || d.title || "Untitled";
                    const edit = `/admin/collections/campaigns/${d.id}`;
                    const page = d.slug ? `/campaign/${d.slug}` : null;
                    const src = thumbSrc(d.image);
                    const second = d.clientMode === "videoCount" ? "Video count" : d.client;
                    const canDrop = drag && drag.id !== d.id && (drag.workTab || "") === (d.workTab || "");
                    return (
                      <article
                        key={d.id}
                        className={`vwc-card${drag?.id === d.id ? " is-drag" : ""}${over === d.id && canDrop ? " is-over" : ""}`}
                        draggable={!search}
                        onDragStart={(e) => {
                          setDrag(d);
                          e.dataTransfer.effectAllowed = "move";
                        }}
                        onDragEnd={() => {
                          setDrag(null);
                          setOver(null);
                        }}
                        onDragOver={(e) => {
                          if (!canDrop) return;
                          e.preventDefault();
                          setOver(d.id);
                        }}
                        onDragLeave={() => over === d.id && setOver(null)}
                        onDrop={(e) => {
                          e.preventDefault();
                          drop(d);
                        }}
                      >
                        <a className="vwc-cover" href={edit} aria-label={`Edit ${name}`} draggable={false}>
                          {src ? <img src={src} alt="" loading="lazy" draggable={false} /> : <span className="vwc-blank">No thumbnail</span>}
                          {d.hidden && <span className="vwc-badge">Hidden</span>}
                        </a>
                        <div className="vwc-body">
                          <a className="vwc-name" href={edit} draggable={false}>
                            {name}
                          </a>
                          <div className="vwc-meta">
                            {second && <span>{second}</span>}
                            <span>{page || "No page address yet"}</span>
                          </div>
                          <div className="vwc-actions">
                            <a className="vwc-primary" href={edit} draggable={false}>
                              ✎ Edit
                            </a>
                            {page && (
                              <a href={page} target="_blank" rel="noreferrer" draggable={false}>
                                View page ↗
                              </a>
                            )}
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
          {loaded && !shown.length && <p className="vwc-empty">No work matches. Clear the search to see it all.</p>}
        </div>
      )}
    </>
  );
}

const CSS = `
.vwc-cards .collection-list__tables,.vwc-cards .collection-list .table,.vwc-cards .collection-list .list-selection,.vwc-cards .collection-list .page-controls,.vwc-cards .list-controls__group-by,.vwc-cards .list-controls__columns,.vwc-cards .list-controls__where,.vwc-cards .search-bar__actions{display:none!important}
.vwc-bar{display:flex;align-items:center;gap:14px;margin:4px 0 20px;flex-wrap:wrap}
.vwc-switch{display:inline-flex;padding:3px;border-radius:8px;background:var(--theme-elevation-100)}
.vwc-switch button{border:0;background:transparent;color:var(--theme-elevation-600);font:inherit;font-size:13px;padding:6px 12px;border-radius:6px;cursor:pointer}
.vwc-switch button.is-on{background:var(--theme-elevation-0);color:var(--theme-text);box-shadow:0 1px 3px rgba(0,0,0,.25)}
.vwc-hint{color:var(--theme-elevation-500);font-size:13px}
.vwc-group{margin-bottom:34px}
.vwc-head{display:flex;align-items:center;gap:10px;margin:0 0 14px;font-size:18px;font-weight:600}
.vwc-head span{font-size:12px;font-weight:600;padding:2px 8px;border-radius:999px;background:var(--theme-elevation-100);color:var(--theme-elevation-600)}
.vwc-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:16px}
.vwc-card{display:flex;flex-direction:column;border-radius:12px;overflow:hidden;background:var(--theme-elevation-50);border:1px solid var(--theme-elevation-100);transition:transform .15s ease,border-color .15s ease,opacity .15s ease;cursor:grab}
.vwc-card:hover{transform:translateY(-2px);border-color:#715BE4}
.vwc-card.is-drag{opacity:.4}
.vwc-card.is-over{border-color:#F5F984;box-shadow:0 0 0 2px #F5F984}
.vwc-cover,.vwc-cover:hover{text-decoration:none!important}
.vwc-cover{position:relative;display:block;aspect-ratio:16/9;overflow:hidden;background:var(--theme-elevation-100)}
.vwc-cover img{position:absolute;inset:0;width:100%!important;height:100%!important;max-width:none!important;object-fit:cover;display:block}
.vwc-blank{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:var(--theme-elevation-500);font-size:13px}
.vwc-badge{position:absolute;top:10px;left:10px;font-size:12px;font-weight:600;padding:4px 9px;border-radius:999px;background:rgba(11,11,13,.78);color:#F5C26B}
.vwc-body{display:flex;flex-direction:column;gap:6px;padding:12px 14px 14px;flex:1}
.vwc-name{font-size:15px;font-weight:600;line-height:1.3;color:var(--theme-text);text-decoration:none}
.vwc-name:hover{color:#8f7cf0}
.vwc-meta{display:flex;flex-direction:column;gap:2px;color:var(--theme-elevation-500);font-size:12.5px}
.vwc-meta span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.vwc-actions{display:flex;gap:8px;margin-top:auto;padding-top:6px;flex-wrap:wrap}
.vwc-actions a{font-size:13px;padding:6px 10px;border-radius:7px;text-decoration:none;color:var(--theme-text);background:var(--theme-elevation-100)}
.vwc-actions a:hover{background:var(--theme-elevation-150)}
.vwc-actions a.vwc-primary{background:#715BE4;color:#fff}
.vwc-actions a.vwc-primary:hover{background:#5f49d6}
.vwc-empty{color:var(--theme-elevation-500)}
`;
