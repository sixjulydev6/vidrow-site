import fs from "node:fs";
import path from "node:path";
import type { Payload } from "payload";
import { Gutter } from "@payloadcms/ui";
import { thumbSrc } from "../workTabs.js";
import { PendingApprovals } from "./PendingApprovals";

// The CMS home: the three parts of the site that can be edited, each as a
// card with a peek at what's in it, the pages edited most recently, and the
// media library and team on the side. Replaces Payload's own dashboard (which
// repeated the same collections as plain tiles).

type User = { name?: string; email?: string; role?: string } | null | undefined;
type Doc = Record<string, unknown> & { id: string | number; updatedAt: string };

const VIOLET = "#715BE4";
const ACID = "#F5FA5E";
const OG_DIR = path.join(process.cwd(), "public/og/case-study");

const KIND = {
  campaigns: { label: "Work", chip: "Work" },
  "case-studies": { label: "Case studies", chip: "Case study", base: "/case-study" },
  "service-pages": { label: "Service pages", chip: "Service page", base: "/services" },
} as const;
type Kind = keyof typeof KIND;

const CSS = `
.vd{padding-bottom:4rem}
.vd *{box-sizing:border-box}
.vd a{text-decoration:none;color:inherit}
.vd-head{display:flex;justify-content:space-between;align-items:flex-end;gap:1.5rem;flex-wrap:wrap;margin:.5rem 0 2rem}
.vd-hello{margin:0;font-size:34px;line-height:1.1;letter-spacing:-.02em;font-weight:600}
.vd-sub{margin:.6rem 0 0;color:var(--theme-elevation-600);font-size:15px;max-width:640px;line-height:1.5}
.vd-site{display:inline-flex;align-items:center;gap:.5rem;padding:.6rem 1rem;border-radius:8px;border:1px solid var(--theme-elevation-200);font-size:14px;font-weight:500}
.vd-site:hover{border-color:var(--theme-elevation-400)}
.vd-areas{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.25rem}
@media (max-width:1100px){.vd-areas{grid-template-columns:1fr}}
.vd-card{position:relative;display:flex;flex-direction:column;border:1px solid var(--theme-elevation-150);border-radius:14px;overflow:hidden;background:var(--theme-elevation-50);transition:border-color .15s,transform .15s}
.vd-card:hover{border-color:${VIOLET};transform:translateY(-2px)}
.vd-cover{position:relative;aspect-ratio:16/9;background:var(--theme-elevation-100);display:grid;gap:2px;overflow:hidden;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr)}
.vd-cover--4{grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr))}
.vd-cover img{width:100%;height:100%;min-height:0;object-fit:cover;display:block}
.vd-cover--names{display:flex;flex-wrap:wrap;align-content:center;gap:.5rem;padding:1.25rem;background:linear-gradient(135deg,#1c1830,#120f1c)}
.vd-pill{padding:.4rem .7rem;border-radius:999px;background:rgba(255,255,255,.08);color:#fff;font-size:13px;white-space:nowrap}
.vd-pill:nth-child(3n+1){background:${ACID};color:#0B0B0D}
.vd-count{position:absolute;top:.75rem;right:.75rem;padding:.25rem .6rem;border-radius:999px;background:rgba(11,11,13,.75);color:#fff;font-size:12px;font-weight:600;backdrop-filter:blur(6px)}
.vd-body{display:flex;flex-direction:column;gap:.5rem;padding:1.1rem 1.25rem 1.25rem;flex:1}
.vd-title{margin:0;font-size:19px;font-weight:600;letter-spacing:-.01em}
.vd-text{margin:0;color:var(--theme-elevation-600);font-size:14px;line-height:1.5;flex:1}
.vd-cover-link{position:absolute;inset:0;z-index:1}
.vd-actions{position:relative;z-index:2;display:flex;gap:.5rem;flex-wrap:wrap;margin-top:.6rem}
.vd-btn{display:inline-flex;align-items:center;gap:.4rem;padding:.5rem .9rem;border-radius:8px;font-size:13px;font-weight:500;border:1px solid var(--theme-elevation-200);background:var(--theme-elevation-0)}
.vd-btn:hover{border-color:var(--theme-elevation-400)}
.vd-btn--main{background:${VIOLET};border-color:${VIOLET};color:#fff}
.vd-btn--main:hover{background:#5f49d6;border-color:#5f49d6}
.vd-lower{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:1.25rem;margin-top:1.25rem}
@media (max-width:1100px){.vd-lower{grid-template-columns:1fr}}
.vd-panel{border:1px solid var(--theme-elevation-150);border-radius:14px;background:var(--theme-elevation-50);padding:1.1rem 1.25rem}
.vd-panel h3{margin:0 0 .75rem;font-size:15px;font-weight:600}
.vd-row{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:1rem;padding:.7rem .5rem;margin:0 -.5rem;border-radius:8px}
.vd-row+.vd-row{border-top:1px solid var(--theme-elevation-100)}
.vd-row:hover{background:var(--theme-elevation-100)}
.vd-name{display:block;font-size:14px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.vd-meta{display:flex;align-items:center;gap:.5rem;margin-top:.2rem;color:var(--theme-elevation-500);font-size:12px}
.vd-dot{width:7px;height:7px;border-radius:50%;background:#3fbf7f;display:inline-block}
.vd-dot--draft{background:#e9b949}
.vd-rowlinks{display:flex;gap:.25rem}
.vd-rowlinks a{padding:.35rem .6rem;border-radius:6px;font-size:12px;color:var(--theme-elevation-600)}
.vd-rowlinks a:hover{background:var(--theme-elevation-150);color:var(--theme-text)}
.vd-side{display:flex;flex-direction:column;gap:1.25rem}
.vd-stat{display:flex;align-items:baseline;justify-content:space-between}
.vd-stat b{font-size:28px;font-weight:600;letter-spacing:-.02em}
.vd-small{margin:.35rem 0 .9rem;color:var(--theme-elevation-600);font-size:13px;line-height:1.5}
.vd-tip{display:flex;align-items:flex-start;gap:.6rem;font-size:13px;line-height:1.5;color:var(--theme-elevation-650,var(--theme-elevation-600))}
.vd-tip+.vd-tip{margin-top:.6rem}
.vd-tip p{margin:0}
.vd-tip span{flex:none;width:20px;height:20px;border-radius:6px;background:${ACID};color:#0B0B0D;display:grid;place-items:center;font-size:11px;font-weight:700}
`;

function greeting() {
  const h = Number(new Intl.DateTimeFormat("en-GB", { hour: "numeric", hour12: false, timeZone: "Asia/Kolkata" }).format(new Date()));
  return h < 12 ? "Good morning" : h < 17 ? "Good afternoon" : "Good evening";
}

function ago(iso: string) {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
  if (diff < 60) return "just now";
  if (diff < 3600) return rtf.format(-Math.round(diff / 60), "minute");
  if (diff < 86400) return rtf.format(-Math.round(diff / 3600), "hour");
  if (diff < 86400 * 7) return rtf.format(-Math.round(diff / 86400), "day");
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
}

const ogFor = (slug: unknown) =>
  typeof slug === "string" && fs.existsSync(path.join(OG_DIR, `${slug}.jpg`)) ? `/og/case-study/${slug}.jpg` : null;

export async function Dashboard({ payload, user }: { payload: Payload; user?: User }) {
  const find = (collection: string, args: Record<string, unknown> = {}) =>
    payload.find({ collection: collection as never, depth: 0, overrideAccess: true, ...args }).then((r) => r as unknown as { docs: Doc[]; totalDocs: number });

  const [work, cases, services, media, team, ...recentLists] = await Promise.all([
    find("campaigns", { limit: 12, sort: "_order", where: { image: { exists: true } } }),
    find("case-studies", { limit: 40, sort: "title", draft: true }),
    find("service-pages", { limit: 20, sort: "title", draft: true }),
    find("media", { limit: 0 }),
    find("users", { limit: 0 }),
    ...(Object.keys(KIND) as Kind[]).map((c) =>
      find(c, { limit: 6, sort: "-updatedAt", draft: true }).then((r) => r.docs.map((d) => ({ ...d, kind: c })))
    ),
  ]);
  const workTotal = (await find("campaigns", { limit: 0 })).totalDocs;
  const recent = recentLists
    .flat()
    .sort((a, b) => String(b.updatedAt).localeCompare(String(a.updatedAt)))
    .slice(0, 7) as (Doc & { kind: Kind })[];

  const workThumbs = [...new Set(work.docs.map((d) => thumbSrc(d.image)).filter(Boolean))].slice(0, 4) as string[];
  const caseThumbs = cases.docs.map((d) => ogFor(d.slug)).filter(Boolean).slice(0, 4) as string[];
  const first = user?.name?.trim().split(/\s+/)[0];

  const areas = [
    {
      key: "campaigns",
      title: "Work",
      count: workTotal,
      text: "The cards on the work page and the campaign page each one opens: films, titles and thumbnails.",
      cover: workThumbs,
      actions: [
        { href: "/admin/collections/campaigns/create", label: "+ Add a campaign", main: true },
        { href: "/work", label: "View page ↗", blank: true },
      ],
    },
    {
      key: "case-studies",
      title: "Case studies",
      count: cases.totalDocs,
      text: "Each case study, section by section. Edit it on the page itself, or copy one to start a new case study.",
      cover: caseThumbs,
      actions: [
        { href: "/admin/collections/case-studies", label: "Edit a case study", main: true },
        { href: "/admin/collections/case-studies#new-from-copy", label: "New from a copy" },
      ],
    },
    {
      key: "service-pages",
      title: "Service pages",
      count: services.totalDocs,
      text: "The service pages, section by section. Copy one to make a new service page with the same look.",
      names: services.docs.map((d) => String(d.title || "")).filter(Boolean),
      actions: [
        { href: "/admin/collections/service-pages", label: "Edit a service page", main: true },
        { href: "/admin/collections/service-pages#new-from-copy", label: "New from a copy" },
      ],
    },
  ];

  return (
    <Gutter className="vd">
      <style>{CSS}</style>

      <div className="vd-head">
        <div>
          <h1 className="vd-hello">{first ? `${greeting()}, ${first}` : greeting()}</h1>
          <p className="vd-sub">
            Pick what to edit. Case studies and service pages save as drafts while you work, and nothing goes live until you press Publish.
          </p>
        </div>
        <a className="vd-site" href="/" target="_blank" rel="noreferrer">
          Open the website ↗
        </a>
      </div>

      <PendingApprovals payload={payload} user={user as never} />

      <div className="vd-areas">
        {areas.map((a) => (
          <div className="vd-card" key={a.key}>
            <a className="vd-cover-link" href={`/admin/collections/${a.key}`} aria-label={`Open ${a.title}`} />
            {"names" in a && a.names ? (
              <div className="vd-cover vd-cover--names">
                {a.names.map((n) => (
                  <span className="vd-pill" key={n}>
                    {n}
                  </span>
                ))}
              </div>
            ) : (
              <div className={`vd-cover${a.cover && a.cover.length >= 4 ? " vd-cover--4" : ""}`}>
                {(a.cover || []).slice(0, a.cover && a.cover.length >= 4 ? 4 : 1).map((src) => (
                  <img key={src} src={src} alt="" loading="lazy" />
                ))}
              </div>
            )}
            <span className="vd-count">{a.count}</span>
            <div className="vd-body">
              <h2 className="vd-title">{a.title}</h2>
              <p className="vd-text">{a.text}</p>
              <div className="vd-actions">
                {a.actions.map((b) => (
                  <a
                    key={b.label}
                    className={`vd-btn${"main" in b && b.main ? " vd-btn--main" : ""}`}
                    href={b.href}
                    {...("blank" in b && b.blank ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    {b.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="vd-lower">
        <section className="vd-panel">
          <h3>Recently edited</h3>
          {recent.length === 0 && <p className="vd-small">Nothing edited yet.</p>}
          {recent.map((d) => {
            const kind = KIND[d.kind];
            const draft = d._status === "draft";
            const visual = "base" in kind && d.slug ? `/cms-preview?visual=1&path=${encodeURIComponent(`${kind.base}/${d.slug}`)}` : null;
            return (
              <div className="vd-row" key={`${d.kind}-${d.id}`}>
                <a href={`/admin/collections/${d.kind}/${d.id}`} style={{ minWidth: 0 }}>
                  <span className="vd-name">{String(d.title || d.name || "Untitled")}</span>
                  <span className="vd-meta">
                    <span className={`vd-dot${draft ? " vd-dot--draft" : ""}`} />
                    {draft ? "Draft" : "Live"} · {kind.chip} · {ago(d.updatedAt)}
                  </span>
                </a>
                <span className="vd-rowlinks">
                  <a href={`/admin/collections/${d.kind}/${d.id}`}>Edit</a>
                  {visual && (
                    <a href={visual} target="_blank" rel="noreferrer">
                      Edit visually ↗
                    </a>
                  )}
                </span>
              </div>
            );
          })}
        </section>

        <div className="vd-side">
          <section className="vd-panel">
            <div className="vd-stat">
              <h3 style={{ margin: 0 }}>Media library</h3>
              <b>{media.totalDocs}</b>
            </div>
            <p className="vd-small">Every picture and video uploaded. You can also upload straight from any picture on a page.</p>
            <div className="vd-actions" style={{ marginTop: 0 }}>
              <a className="vd-btn" href="/admin/collections/media">
                Open
              </a>
              <a className="vd-btn" href="/admin/collections/media/create">
                Upload
              </a>
            </div>
          </section>

          {user?.role === "admin" && (
            <section className="vd-panel">
              <div className="vd-stat">
                <h3 style={{ margin: 0 }}>Team</h3>
                <b>{team.totalDocs}</b>
              </div>
              <p className="vd-small">People who can sign in to the CMS. New sign-ups wait for your approval.</p>
              <a className="vd-btn" href="/admin/collections/users">
                Manage accounts
              </a>
            </section>
          )}

          <section className="vd-panel">
            <h3>Good to know</h3>
            <div className="vd-tip">
              <span>1</span>
              <p>Open a case study or service page and click <b>Open visual editor</b> to change text, pictures and films right on the page.</p>
            </div>
            <div className="vd-tip">
              <span>2</span>
              <p>Your changes are saved as a draft. Press <b>Publish</b> when they're ready to go live.</p>
            </div>
            <div className="vd-tip">
              <span>3</span>
              <p>To make a new page, copy an existing one with <b>New from a copy</b>, then change it.</p>
            </div>
          </section>
        </div>
      </div>
    </Gutter>
  );
}
