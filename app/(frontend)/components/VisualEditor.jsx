"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { BASIC, KINDS, blockIndex, withDefaults } from "../designs/pages.js";
import { parseVideoLink, videoStill, SOURCE_NAMES } from "../../../cms/videoLink.js";

// The visual editor: the page as visitors see it (with its latest draft),
// where anything editable is outlined on hover and opens a panel on click:
// text, pictures (upload, library or address), videos and films. Each section
// gets a toolbar to move, duplicate, delete it or add a new one below. Every
// change saves as a draft (through the CMS's API) and the page redraws;
// Publish puts it live.
//
// It finds what's editable by matching each section's CMS values to the page:
// a text field to the element showing that text, a picture to the <img> with
// that address, a film to the player carrying its video ID.

const NAMES = Object.fromEntries([...KINDS["case-study"].designs, ...KINDS.services.designs].map((d) => [d.slug, d.name]));

const strip = (s) => String(s ?? "").replace(/[\s ​]+/g, "");
const clone = (v) => JSON.parse(JSON.stringify(v ?? null));
const dropIds = (v) => {
  if (Array.isArray(v)) return v.map(dropIds);
  if (v && typeof v === "object") {
    const o = {};
    for (const [k, x] of Object.entries(v)) if (k !== "id") o[k] = dropIds(x);
    return o;
  }
  return v;
};

function setPath(obj, path, value) {
  let o = obj;
  for (let k = 0; k < path.length - 1; k++) {
    const key = path[k];
    if (o[key] === undefined || o[key] === null) o[key] = typeof path[k + 1] === "number" ? [] : {};
    o = o[key];
  }
  o[path[path.length - 1]] = value;
}
const getPath = (obj, path) => path.reduce((o, k) => (o == null ? o : o[k]), obj);

// a section's editable values, each with its place in the document
function collect(data, specs, base, prefix = "") {
  const out = [];
  for (const s of specs || []) {
    const v = data?.[s.n];
    const path = [...base, s.n];
    const label = prefix ? `${prefix} · ${s.l}` : s.l;
    if ((s.t === "text" || s.t === "textarea") && typeof v === "string" && v.trim()) out.push({ kind: "text", path, label, value: v, multiline: s.t === "textarea" || v.includes("\n") });
    else if ((s.t === "image" || s.t === "video") && typeof v === "string" && v) {
      const altName = s.n === "src" ? "alt" : s.n.startsWith("image") ? s.n.replace(/^image/, "imageAlt") : `${s.n}Alt`;
      const alt = (specs || []).find((x) => x.n === altName);
      out.push({ kind: s.t, path, label, value: v, altPath: alt ? [...base, alt.n] : null });
    } else if (s.t === "tags" && Array.isArray(v)) v.forEach((t, k) => typeof t === "string" && t && out.push({ kind: "text", path: [...path, k], label, value: t }));
    else if (s.t === "list" && Array.isArray(v))
      v.forEach((row, j) => {
        out.push(...collect(row, s.of, [...path, j], `${s.l} ${j + 1}`));
        // words that count by themselves (a number "01", a label "Phase 1"):
        // shown as their count, clickable to type something else
        for (const x of s.of || []) {
          const tpl = autoOf(x);
          if (tpl && !(typeof row?.[x.n] === "string" && row[x.n].trim()))
            out.push({ kind: "text", path: [...path, j, x.n], label: `${s.l} ${j + 1} · ${x.l}`, value: fillAuto(tpl, j), auto: true, counts: true });
        }
      });
    else if (s.t === "group" && v && typeof v === "object") out.push(...collect(v, s.of, path, label));
    else if (s.t === "films" && Array.isArray(v))
      v.forEach((row, j) => {
        const p = parseVideoLink(row?.link);
        if (p) out.push({ kind: "film", path: [...path, j], listPath: path, label: `${s.l} ${j + 1}`, value: row.link, videoId: p.videoId, streamOnly: !!s.so });
      });
  }
  return out;
}

// a section's repeated items (cards, rows, films): each list with its place
function collectLists(data, specs, base, prefix = "") {
  const out = [];
  for (const s of specs || []) {
    const v = data?.[s.n];
    const path = [...base, s.n];
    const label = prefix ? `${prefix} · ${s.l}` : s.l;
    if ((s.t === "list" || s.t === "films") && Array.isArray(v)) {
      // a fixed list (one row per animation scene) is reworded, not rearranged
      if (!s.fixed) out.push({ path, label, spec: s, length: v.length });
      if (s.t === "list") v.forEach((row, j) => out.push(...collectLists(row, s.of, [...path, j], `${s.l} ${j + 1}`)));
    } else if (s.t === "tags" && Array.isArray(v) && !s.fixed) out.push({ path, label, spec: s, length: v.length, tags: true });
    else if (s.t === "group" && v && typeof v === "object") out.push(...collectLists(v, s.of, path, label));
  }
  return out;
}

// a new item shaped like an existing one: its words become their labels
// ("Title", "Text") to click and replace; pictures and settings are kept
// a field that counts by itself: "num" always, or any with an auto pattern
// ({nn} = 01, 02...; {n} = 1, 2...)
const autoOf = (x) => (x.n === "num" ? "{nn}" : typeof x.auto === "string" ? x.auto : null);
const fillAuto = (tpl, j) => tpl.replace("{nn}", String(j + 1).padStart(2, "0")).replace("{n}", String(j + 1));

function blankFrom(row, specs) {
  const out = { ...row };
  delete out.id;
  for (const s of specs || []) {
    const v = row?.[s.n];
    // addresses (a card's link) are kept: a label in their place would break them
    if (autoOf(s)) out[s.n] = "";
    else if ((s.t === "text" || s.t === "textarea") && /href|url|link$/i.test(s.n)) out[s.n] = v;
    else if (s.t === "text" || s.t === "textarea") out[s.n] = typeof v === "string" && v ? s.l : v;
    else if (s.t === "tags") out[s.n] = Array.isArray(v) && v.length ? [s.l] : [];
    else if (s.t === "list") out[s.n] = Array.isArray(v) && v.length ? [blankFrom(v[0], s.of)] : [];
    else if (s.t === "group") out[s.n] = blankFrom(v || {}, s.of);
    else if (s.t === "films") out[s.n] = [];
    else out[s.n] = dropIds(clone(v));
  }
  return out;
}

const startsWith = (path, prefix) => prefix.every((k, i) => path[i] === k);

// the element holding each item of a list: the smallest box around all of
// that item's editable parts that holds nothing of the other items
function itemBoxes(root, claimed, list) {
  const byRow = Array.from({ length: list.length }, () => []);
  for (const [el, f] of claimed) {
    if (!startsWith(f.path, list.path)) continue;
    const j = f.path[list.path.length];
    if (typeof j === "number" && byRow[j]) byRow[j].push(el);
  }
  const visible = (el) => getComputedStyle(el).display !== "contents";
  // a box that draws nothing of its own (display: contents) can't be
  // outlined: use its first drawn child that holds the row's words
  const drawn = (box, els) => {
    while (box && !visible(box)) box = [...box.children].find((c) => visible(c) && els.some((e) => c.contains(e))) || null;
    return box;
  };
  return byRow.map((els, j) => {
    if (!els.length) return null;
    const others = byRow.flatMap((o, k) => (k === j ? [] : o));
    let box = els[0];
    while (box && box !== root && !els.every((e) => box.contains(e))) box = box.parentElement;
    if (box && box !== root && !others.some((e) => box.contains(e))) {
      // take in plain wrappers around it (a card's own <li>, say)
      while (box.parentElement && box.parentElement !== root && box.parentElement.children.length === 1 && !others.some((e) => box.parentElement.contains(e))) box = box.parentElement;
      return drawn(box, els);
    }
    // one of its words was matched somewhere else on the page (a title
    // repeated in a heading, say): the card is the widest box around most
    // of its words that holds none of the other rows' words
    let best = null, bestN = 0;
    for (const start of els) {
      let b = start, good = null;
      while (b && b !== root && !others.some((e) => b.contains(e))) {
        good = b;
        b = b.parentElement;
      }
      if (!good) continue;
      const n = els.filter((e) => good.contains(e)).length;
      if (n > bestN) [best, bestN] = [good, n];
    }
    return bestN >= 2 ? drawn(best, els) : null;
  });
}

// parts of a page that come from a list shared by several pages
const SHARED = {
  "deep-dives": {
    title: "Deep dive cards",
    text: "These cards are shared: the home page and every case study show them, and a case study never shows its own card. Change a card once and it changes everywhere.",
    href: "/admin/globals/deep-dives",
  },
};

const SKIP = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE"]);

// the elements of one section that show each value
function matchSection(root, fields) {
  const claimed = new Map(); // element -> field
  const els = [root, ...root.querySelectorAll("*")].filter((e) => !SKIP.has(e.tagName));
  const text = new Map(els.map((e) => [e, strip(e.textContent)]));
  const media = [...root.querySelectorAll("img,video,source,iframe")];
  const sameSrc = (e, v) => {
    const s = e.getAttribute("src");
    if (!s) return false;
    try {
      return s === v || decodeURI(s) === decodeURI(v) || e.src === new URL(v, location.href).href;
    } catch {
      return s === v;
    }
  };
  const pick = (f) => {
    if (f.kind === "text") {
      const t = strip(f.value);
      const cands = els.filter((e) => text.get(e) === t);
      const deep = cands.filter((c) => !cands.some((o) => o !== c && c.contains(o)));
      if (deep.length) return deep;
      // loose words beside other parts (a line ending in a highlighted word):
      // the element whose own text, leaving out its child elements, is the value
      return els.filter((e) => strip([...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join("")) === t);
    }
    if (f.kind === "image" || f.kind === "video") return media.filter((e) => sameSrc(e, f.value)).map((e) => (e.tagName === "SOURCE" ? e.parentElement : e));
    if (f.kind === "film") {
      const hits = [...root.querySelectorAll("*")].filter((e) => [...e.attributes].some((a) => a.value.includes(f.videoId)));
      return hits.map((e) => {
        // the film's own box: grow while the parent holds no other player
        let box = e;
        for (let k = 0; k < 4 && box.parentElement && box.parentElement !== root; k++) {
          if (box.parentElement.querySelectorAll("img,iframe,video").length > Math.max(1, box.querySelectorAll("img,iframe,video").length)) break;
          box = box.parentElement;
        }
        return box;
      });
    }
    return [];
  };
  const lists = fields.map(pick);
  // first pass: one element per value, in page order
  fields.forEach((f, n) => {
    const e = lists[n].find((x) => !claimed.has(x));
    if (e) claimed.set(e, f);
  });
  // second pass: repeats of the same value (marquees, mobile copies)
  fields.forEach((f, n) => lists[n].forEach((x) => !claimed.has(x) && claimed.set(x, f)));
  // last: words with no element of their own, sitting in a line beside other
  // parts ("Don't pay for <b>marketing</b>. Pay for..."): the text itself is
  // the target, found under the pointer when clicked
  // (also repeats of a value already placed elsewhere, e.g. a small label
  // that repeats a heading beside its number)
  const loose = new Map();
  const wanted = fields.filter((f) => f.kind === "text");
  const insideClaimed = (el) => {
    for (let e = el; e && e !== root.parentElement; e = e.parentElement) if (claimed.has(e)) return true;
    return false;
  };
  if (wanted.length) {
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = tw.nextNode())) {
      if (SKIP.has(node.parentElement?.tagName)) continue;
      if (insideClaimed(node.parentElement)) continue;
      const t = strip(node.textContent);
      if (!t) continue;
      const f = wanted.find((w) => strip(w.value) === t);
      if (f) loose.set(node, f);
    }
  }
  claimed.loose = loose;
  return claimed;
}

// the text under the pointer (for words with no element of their own)
function textAt(x, y) {
  const r = document.caretRangeFromPoint?.(x, y);
  if (r) return r.startContainer;
  return document.caretPositionFromPoint?.(x, y)?.offsetNode || null;
}

const VIOLET = "#715BE4";
const ACID = "#F5FA5E";

const CSS = `
.cmsv-on [data-cms-edit],.cmsv-on [data-cms-loose]{cursor:pointer!important}
.cmsv-on [data-cms-loose]:hover{outline:2px dashed ${VIOLET}!important;outline-offset:4px;border-radius:2px}
.cmsv-on [data-cms-edit]:hover{outline:2px dashed ${VIOLET}!important;outline-offset:4px;border-radius:2px}
.cmsv-on [data-cms-edit].cmsv-active{outline:2px solid ${VIOLET}!important;outline-offset:4px}
.cmsv-on [data-cms-i].cmsv-hover{box-shadow:inset 0 0 0 1px rgba(113,91,228,.35)}
.cmsv-ui,.cmsv-ui *{box-sizing:border-box;font:500 13px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:0;text-transform:none}
.cmsv-ui button{cursor:pointer;border:0;border-radius:6px;padding:7px 11px;background:#26232f;color:#fff}
.cmsv-ui button:hover{background:#34303f}
.cmsv-ui button:disabled{opacity:.5;cursor:default}
.cmsv-ui .cmsv-primary{background:${VIOLET};color:#fff}
.cmsv-ui .cmsv-primary:hover{background:#5f49d6}
.cmsv-ui .cmsv-acid{background:${ACID};color:#0B0B0D}
.cmsv-ui .cmsv-acid:hover{background:#e8ee45}
.cmsv-ui .cmsv-danger{background:#5a1f26}
.cmsv-ui input,.cmsv-ui textarea{width:100%;padding:9px 10px;border-radius:6px;border:1px solid #3a3646;background:#0f0d14;color:#fff;font-weight:400}
.cmsv-ui textarea{min-height:120px;resize:vertical;line-height:1.5}
.cmsv-ui label{display:block;color:#a9a4bb;margin:14px 0 6px;font-size:12px}
.cmsv-bar{position:fixed;left:50%;bottom:18px;transform:translateX(-50%);z-index:2147483600;display:flex;align-items:center;gap:8px;padding:8px;background:#0B0B0D;color:#fff;border-radius:12px;box-shadow:0 10px 40px rgba(0,0,0,.35);white-space:nowrap}
.cmsv-bar .cmsv-status{color:#a9a4bb;padding:0 6px;max-width:260px;overflow:hidden;text-overflow:ellipsis}
.cmsv-bar a{color:#a9a4bb;text-decoration:none;padding:7px 8px}
.cmsv-bar a:hover{color:#fff}
.cmsv-tool{position:fixed;z-index:2147483500;display:flex;gap:4px;align-items:center;padding:4px;background:#0B0B0D;border-radius:8px;box-shadow:0 6px 24px rgba(0,0,0,.3)}
.cmsv-tool b{color:${ACID};padding:0 8px 0 6px;font-weight:600;max-width:240px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cmsv-tool button{padding:5px 8px}
.cmsv-on [data-cms-item].cmsv-item-hover{outline:2px solid ${ACID}!important;outline-offset:6px}
.cmsv-itool{background:#26232f}
.cmsv-itool b{color:#fff}
.cmsv-panel{position:fixed;top:0;right:0;bottom:0;width:min(400px,100vw);z-index:2147483700;background:#17141F;color:#fff;box-shadow:-10px 0 40px rgba(0,0,0,.35);display:flex;flex-direction:column}
.cmsv-panel header{padding:18px 20px 14px;border-bottom:1px solid #2b2736}
.cmsv-panel header small{display:block;color:#a9a4bb;font-size:12px}
.cmsv-panel header strong{display:block;font-size:16px;margin-top:2px}
.cmsv-panel .cmsv-body{padding:6px 20px 20px;overflow:auto;flex:1}
.cmsv-panel footer{padding:14px 20px;border-top:1px solid #2b2736;display:flex;gap:8px;justify-content:flex-end}
.cmsv-thumb{width:100%;aspect-ratio:16/10;object-fit:contain;border-radius:8px;background:repeating-conic-gradient(#221e2c 0 25%,#1b1824 0 50%) 0 0/16px 16px;display:block;margin-top:12px}
.cmsv-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.cmsv-lib{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:10px}
.cmsv-lib button{padding:0;aspect-ratio:1;overflow:hidden;background:#221e2c}
.cmsv-lib img,.cmsv-lib video{width:100%;height:100%;object-fit:cover;display:block}
.cmsv-note{color:#a9a4bb;font-size:12px;margin-top:8px}
.cmsv-pick{position:fixed;inset:0;z-index:2147483800;background:rgba(11,11,13,.6);display:grid;place-items:center}
.cmsv-pick>div{width:min(760px,94vw);max-height:84vh;display:flex;flex-direction:column;background:#17141F;color:#fff;border-radius:14px;overflow:hidden}
.cmsv-pick header{padding:18px 20px;border-bottom:1px solid #2b2736;display:flex;gap:12px;align-items:center}
.cmsv-pick header strong{font-size:16px;white-space:nowrap}
.cmsv-pick .cmsv-list{overflow:auto;overscroll-behavior:contain;padding:8px 20px 20px}
.cmsv-pick h4{margin:16px 0 8px;color:#a9a4bb;font-size:12px;text-transform:uppercase;letter-spacing:.06em}
.cmsv-pick .cmsv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px}
.cmsv-pick .cmsv-grid button{text-align:left;padding:10px 12px;background:#221e2c}
.cmsv-pick .cmsv-grid button small{display:block;color:#a9a4bb;font-weight:400;margin-top:2px}
`;

export default function VisualEditor({ kind, collection, page, path }) {
  const router = useRouter();
  const index = useMemo(() => blockIndex(kind), [kind]);
  const [editing, setEditing] = useState(true);
  const [target, setTarget] = useState(null); // the field being edited
  const [draft, setDraft] = useState(null); // its value(s) in the panel
  const [status, setStatus] = useState(page._status === "draft" ? "Unpublished changes" : "Published");
  const [busy, setBusy] = useState(false);
  const [hover, setHover] = useState(null); // { i, rect }
  const [picker, setPicker] = useState(null); // insert after this index
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [inFrame, setInFrame] = useState(false);
  const [itemHover, setItemHover] = useState(null); // { id, top, right }
  const [shared, setShared] = useState(null); // a SHARED entry clicked
  // undo / redo: the page's sections before each change, and the undone ones
  const past = useRef([]);
  const future = useRef([]);
  const [, setHistoryTick] = useState(0);
  const [confirmItem, setConfirmItem] = useState(null);
  const targets = useRef(new Map());
  const looseTargets = useRef(new Map()); // text node -> field
  const items = useRef(new Map());
  const scrollTo = useRef(null);

  useEffect(() => setInFrame(window.self !== window.top), []);

  const sectionInfo = useCallback(
    (i) => {
      const block = page.sections?.[i];
      const entry = block && index.get(block.blockType);
      if (!entry) return null;
      const defaults = entry.basic ? BASIC.sections[entry.key].defaults : entry.def.defaults;
      return { block, entry, defaults, data: withDefaults(defaults, block) };
    },
    [page, index]
  );

  // find and mark what's editable, after each redraw
  const scan = useCallback(() => {
    document.querySelectorAll("[data-cms-edit]").forEach((e) => e.removeAttribute("data-cms-edit"));
    document.querySelectorAll("[data-cms-item]").forEach((e) => e.removeAttribute("data-cms-item"));
    targets.current = new Map();
    looseTargets.current = new Map();
    document.querySelectorAll("[data-cms-loose]").forEach((e) => e.removeAttribute("data-cms-loose"));
    items.current = new Map();
    let n = 0;
    let m = 0;
    document.querySelectorAll("[data-cms-i]").forEach((root) => {
      const i = Number(root.getAttribute("data-cms-i"));
      const info = sectionInfo(i);
      if (!info) return;
      const fields = collect(info.data, info.entry.def.fields, ["sections", i]).map((f) => ({ ...f, section: i, sectionLabel: info.entry.def.label }));
      const claimed = matchSection(root, fields);
      for (const [el, f] of claimed) {
        const id = String(++n);
        el.setAttribute("data-cms-edit", id);
        targets.current.set(id, f);
      }
      for (const [node, f] of claimed.loose || []) {
        looseTargets.current.set(node, f);
        node.parentElement?.setAttribute("data-cms-loose", "");
      }
      // each card / row of a list gets its own toolbar (move, copy, delete)
      for (const list of collectLists(info.data, info.entry.def.fields, ["sections", i])) {
        const boxes = itemBoxes(root, claimed, list);
        const across = boxes[0] && boxes[1] && Math.abs(boxes[0].getBoundingClientRect().top - boxes[1].getBoundingClientRect().top) < 8;
        boxes.forEach((box, j) => {
          if (!box || box.hasAttribute("data-cms-item")) return;
          const id = String(++m);
          box.setAttribute("data-cms-item", id);
          items.current.set(id, { ...list, index: j, section: i, across });
        });
      }
    });
    if (scrollTo.current !== null) {
      document.querySelector(`[data-cms-i="${scrollTo.current}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      scrollTo.current = null;
    }
  }, [sectionInfo]);

  useEffect(() => {
    if (inFrame) return;
    const a = requestAnimationFrame(scan);
    const b = setTimeout(scan, 900);
    return () => {
      cancelAnimationFrame(a);
      clearTimeout(b);
    };
  }, [scan, inFrame]);

  useEffect(() => {
    document.documentElement.classList.toggle("cmsv-on", editing && !inFrame);
    return () => document.documentElement.classList.remove("cmsv-on");
  }, [editing, inFrame]);

  // clicks inside the page open the editor instead of following links
  useEffect(() => {
    if (!editing || inFrame) return;
    const onClick = (e) => {
      if (e.target.closest(".cmsv-ui")) return;
      const sec = e.target.closest("[data-cms-i]");
      if (!sec) return;
      // loose words under the pointer come first: they sit inside a bigger line
      const lt = textAt(e.clientX, e.clientY);
      if (lt && looseTargets.current.has(lt) && sec.contains(lt)) {
        e.preventDefault();
        e.stopPropagation();
        open(looseTargets.current.get(lt));
        return;
      }
      const find = () =>
        e.target.closest("[data-cms-edit]") ||
        document
          .elementsFromPoint(e.clientX, e.clientY)
          .map((x) => x.closest("[data-cms-edit]"))
          .find((x) => x && sec.contains(x));
      let el = find();
      // words an animation swapped in since the last look: look again
      if (!el) {
        scan();
        el = find();
      }
      e.preventDefault();
      e.stopPropagation();
      if (!el) {
        const sh = e.target.closest("[data-cms-shared]")?.getAttribute("data-cms-shared");
        if (sh && SHARED[sh]) setShared(SHARED[sh]);
        return;
      }
      const f = targets.current.get(el.getAttribute("data-cms-edit"));
      if (f) open(f);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  });

  // the toolbar follows the section under the pointer
  useEffect(() => {
    if (!editing || inFrame) return;
    let current = null;
    const place = (sec) => {
      document.querySelectorAll(".cmsv-hover").forEach((x) => x.classList.remove("cmsv-hover"));
      if (!sec) return setHover(null);
      sec.classList.add("cmsv-hover");
      const r = (sec.style.display === "contents" ? sec.firstElementChild || sec : sec).getBoundingClientRect();
      setHover({ i: Number(sec.getAttribute("data-cms-i")), top: Math.max(r.top + 8, 70), left: Math.max(r.left + 8, 8) });
    };
    let currentItem = null;
    const placeItem = (el) => {
      document.querySelectorAll(".cmsv-item-hover").forEach((x) => x.classList.remove("cmsv-item-hover"));
      if (!el) return setItemHover(null);
      el.classList.add("cmsv-item-hover");
      const r = el.getBoundingClientRect();
      setItemHover({ id: el.getAttribute("data-cms-item"), top: Math.max(r.top + 8, 70), right: Math.max(window.innerWidth - r.right + 8, 8) });
    };
    const onMove = (e) => {
      if (e.target.closest?.(".cmsv-ui")) return;
      const sec = e.target.closest?.("[data-cms-i]") || null;
      if (sec !== current) {
        current = sec;
        place(sec);
      }
      const item = e.target.closest?.("[data-cms-item]") || null;
      if (item !== currentItem) {
        currentItem = item;
        setConfirmItem(null);
        placeItem(item);
      }
    };
    const onScroll = () => {
      if (current) place(current);
      if (currentItem) placeItem(currentItem);
    };
    document.addEventListener("mousemove", onMove);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, [editing, inFrame]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  function open(f) {
    document.querySelectorAll(".cmsv-active").forEach((x) => x.classList.remove("cmsv-active"));
    document.querySelectorAll(`[data-cms-edit]`).forEach((x) => targets.current.get(x.getAttribute("data-cms-edit")) === f && x.classList.add("cmsv-active"));
    setTarget(f);
    const data = { sections: page.sections.map((b, i) => (i === f.section ? sectionInfo(i).data : b)) };
    if (f.kind === "film") {
      const row = getPath(data, f.path) || {};
      setDraft({ link: row.link || "", title: row.title || "" });
    } else setDraft({ value: (f.auto ? f.value : getPath(data, f.path)) ?? "", alt: f.altPath ? getPath(data, f.altPath) ?? "" : null });
  }
  function close() {
    document.querySelectorAll(".cmsv-active").forEach((x) => x.classList.remove("cmsv-active"));
    setTarget(null);
    setDraft(null);
    setShared(null);
  }

  // save a new list of sections as the draft, then redraw the page
  async function saveSections(sections, message = "Saved as draft", step = "change") {
    const before = clone(page.sections);
    setBusy(true);
    setStatus("Saving…");
    try {
      const res = await fetch(`/api/${collection}/${page.id}?draft=true&autosave=true`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ sections }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json?.errors?.[0]?.message || "Couldn't save");
      if (step === "change") {
        past.current = [...past.current.slice(-49), { sections: before, message }];
        future.current = [];
      }
      setHistoryTick((t) => t + 1);
      setStatus(`${message} · not live yet`);
      router.refresh();
      return true;
    } catch (e) {
      setStatus(e.message);
      return false;
    } finally {
      setBusy(false);
    }
  }

  // the sections with one section's defaults filled in, ready to change
  const editable = (i) => page.sections.map((b, k) => (k === i ? clone(sectionInfo(k).data) : clone(b)));

  async function saveField() {
    const f = target;
    const sections = editable(f.section);
    const root = { sections };
    if (f.kind === "film") {
      const row = getPath(root, f.path) || {};
      setPath(root, f.path, { ...row, link: draft.link, title: draft.title });
    } else if (f.counts || f.path[f.path.length - 1] === "num") {
      const v = draft.value.trim();
      setPath(root, f.path, f.auto && v === f.value ? "" : v);
    } else {
      setPath(root, f.path, draft.value);
      if (f.altPath && draft.alt !== null) setPath(root, f.altPath, draft.alt);
    }
    if (await saveSections(sections)) close();
  }

  async function removeFilm() {
    const f = target;
    const sections = editable(f.section);
    const root = { sections };
    const list = getPath(root, f.listPath) || [];
    list.splice(f.path[f.path.length - 1], 1);
    if (await saveSections(sections, "Film removed")) close();
  }

  async function addFilm(link) {
    const f = target;
    const sections = editable(f.section);
    const root = { sections };
    const list = getPath(root, f.listPath) || [];
    list.splice(f.path[f.path.length - 1] + 1, 0, { link, title: "", shape: "normal" });
    setPath(root, f.listPath, list);
    if (await saveSections(sections, "Film added")) close();
  }

  // card / row toolbar: the list's items rearranged, copied or removed
  async function itemAction(it, action) {
    const sections = editable(it.section);
    const root = { sections };
    const list = getPath(root, it.path) || [];
    const j = it.index;
    if (action === "earlier" || action === "later") {
      const k = action === "earlier" ? j - 1 : j + 1;
      if (k < 0 || k >= list.length) return;
      [list[j], list[k]] = [list[k], list[j]];
    } else if (action === "duplicate") list.splice(j + 1, 0, dropIds(clone(list[j])));
    else if (action === "new") list.splice(j + 1, 0, it.tags ? "New" : it.spec.t === "films" ? { link: list[j]?.link || "", title: "", shape: "normal" } : blankFrom(list[j], it.spec.of));
    else if (action === "delete") list.splice(j, 1);
    setPath(root, it.path, list);
    setItemHover(null);
    setConfirmItem(null);
    const words = { earlier: "Moved", later: "Moved", duplicate: "Copied", new: "Added", delete: "Removed" };
    await saveSections(sections, words[action]);
  }

  // section toolbar
  async function move(i, by) {
    const s = clone(page.sections);
    const j = i + by;
    if (j < 0 || j >= s.length) return;
    [s[i], s[j]] = [s[j], s[i]];
    scrollTo.current = j;
    await saveSections(s, "Moved");
  }
  async function duplicate(i) {
    const s = clone(page.sections);
    s.splice(i + 1, 0, dropIds(clone(sectionInfo(i).data)));
    scrollTo.current = i + 1;
    await saveSections(s, "Duplicated");
  }
  async function remove(i) {
    const s = clone(page.sections);
    s.splice(i, 1);
    setConfirmDelete(null);
    setHover(null);
    await saveSections(s, "Section removed");
  }
  async function insert(after, blockType) {
    const entry = index.get(blockType);
    const defaults = entry.basic ? BASIC.sections[entry.key].defaults : entry.def.defaults;
    const s = clone(page.sections);
    s.splice(after + 1, 0, { blockType, ...(kind === "case-study" ? { rail: entry.basic ? null : entry.def.rail || null } : {}), ...dropIds(clone(defaults)) });
    setPicker(null);
    scrollTo.current = after + 1;
    await saveSections(s, "Section added");
  }

  async function undo() {
    const last = past.current[past.current.length - 1];
    if (!last || busy) return;
    close();
    const now = clone(page.sections);
    if (await saveSections(last.sections, `Undid: ${last.message}`, "undo")) {
      past.current = past.current.slice(0, -1);
      future.current = [...future.current, { sections: now, message: last.message }];
      setHistoryTick((t) => t + 1);
    }
  }
  async function redo() {
    const next = future.current[future.current.length - 1];
    if (!next || busy) return;
    close();
    const now = clone(page.sections);
    if (await saveSections(next.sections, `Redid: ${next.message}`, "redo")) {
      future.current = future.current.slice(0, -1);
      past.current = [...past.current, { sections: now, message: next.message }];
      setHistoryTick((t) => t + 1);
    }
  }

  // ⌘Z undoes, ⇧⌘Z or ⌘Y redoes (not while typing in a box)
  useEffect(() => {
    if (inFrame) return;
    const onKey = (e) => {
      if (!(e.metaKey || e.ctrlKey)) return;
      if (e.target.closest?.("input,textarea,[contenteditable='true']")) return;
      const k = e.key.toLowerCase();
      if (k === "z" && !e.shiftKey) (e.preventDefault(), undo());
      else if ((k === "z" && e.shiftKey) || k === "y") (e.preventDefault(), redo());
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  async function publish() {
    setBusy(true);
    setStatus("Publishing…");
    try {
      const res = await fetch(`/api/${collection}/${page.id}`, {
        method: "PATCH",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ _status: "published" }),
      });
      if (!res.ok) throw new Error("Couldn't publish");
      setStatus("Published: live now");
      router.refresh();
    } catch (e) {
      setStatus(e.message);
    } finally {
      setBusy(false);
    }
  }

  if (inFrame) return null;
  const hoverInfo = hover ? sectionInfo(hover.i) : null;

  return (
    <>
      <style>{CSS}</style>

      {editing && hover && hoverInfo && !target && (
        <div className="cmsv-ui cmsv-tool" style={{ top: hover.top, left: hover.left }}>
          <b title={hoverInfo.entry.def.label}>{`${hover.i + 1}. ${hoverInfo.entry.def.label}`}</b>
          <button title="Move up" disabled={busy || hover.i === 0} onClick={() => move(hover.i, -1)}>↑</button>
          <button title="Move down" disabled={busy || hover.i === page.sections.length - 1} onClick={() => move(hover.i, 1)}>↓</button>
          <button title="Duplicate" disabled={busy} onClick={() => duplicate(hover.i)}>Duplicate</button>
          {confirmDelete === hover.i ? (
            <>
              <button className="cmsv-danger" disabled={busy} onClick={() => remove(hover.i)}>Delete it</button>
              <button onClick={() => setConfirmDelete(null)}>Keep</button>
            </>
          ) : (
            <button title="Delete" disabled={busy} onClick={() => setConfirmDelete(hover.i)}>Delete</button>
          )}
          <button className="cmsv-acid" disabled={busy} onClick={() => setPicker(hover.i)}>+ Add below</button>
        </div>
      )}

      {editing && itemHover && !target && picker === null && items.current.get(itemHover.id) && (() => {
        const it = items.current.get(itemHover.id);
        const count = getPath({ sections: page.sections.map((b, k) => (k === it.section ? sectionInfo(k).data : b)) }, it.path)?.length || it.length;
        const [back, fwd] = it.across ? ["←", "→"] : ["↑", "↓"];
        const one = it.spec.t === "films" ? "film" : "item";
        return (
          <div className="cmsv-ui cmsv-tool cmsv-itool" style={{ top: itemHover.top, right: itemHover.right }}>
            <b title={it.label}>{`${it.label} ${it.index + 1} of ${count}`}</b>
            <button title="Move earlier" disabled={busy || it.index === 0} onClick={() => itemAction(it, "earlier")}>{back}</button>
            <button title="Move later" disabled={busy || it.index >= count - 1} onClick={() => itemAction(it, "later")}>{fwd}</button>
            <button title={`Copy this ${one}`} disabled={busy} onClick={() => itemAction(it, "duplicate")}>Duplicate</button>
            <button className="cmsv-acid" title={`Add a new ${one} after this one`} disabled={busy} onClick={() => itemAction(it, "new")}>+ New</button>
            {confirmItem === itemHover.id ? (
              <>
                <button className="cmsv-danger" disabled={busy} onClick={() => itemAction(it, "delete")}>Delete it</button>
                <button onClick={() => setConfirmItem(null)}>Keep</button>
              </>
            ) : (
              <button title={`Delete this ${one}`} disabled={busy} onClick={() => setConfirmItem(itemHover.id)}>Delete</button>
            )}
          </div>
        );
      })()}

      {target && draft && (
        <aside className="cmsv-ui cmsv-panel" aria-label="Edit" data-lenis-prevent>
          <header>
            <small>{`Section ${target.section + 1} · ${target.sectionLabel}`}</small>
            <strong>{target.kind === "film" ? target.label : target.label}</strong>
          </header>
          <div className="cmsv-body">
            {target.kind === "text" && (
              <>
                <label htmlFor="cmsv-text">Text</label>
                {target.multiline ? (
                  <textarea
                    id="cmsv-text"
                    autoFocus
                    value={draft.value}
                    onChange={(e) => setDraft({ ...draft, value: e.target.value })}
                    onKeyDown={(e) => (e.metaKey || e.ctrlKey) && e.key === "Enter" && saveField()}
                  />
                ) : (
                  <input id="cmsv-text" autoFocus value={draft.value} onChange={(e) => setDraft({ ...draft, value: e.target.value })} onKeyDown={(e) => e.key === "Enter" && saveField()} />
                )}
                {target.multiline && <p className="cmsv-note">Press Enter for a line break. ⌘ + Enter saves.</p>}
                {(target.counts || target.path[target.path.length - 1] === "num") && (
                  <p className="cmsv-note">{target.auto ? "This counts by itself and changes when cards move. Type something to fix it." : "Clear it to go back to counting by itself."}</p>
                )}
              </>
            )}
            {(target.kind === "image" || target.kind === "video") && <MediaPicker accept={target.kind} draft={draft} setDraft={setDraft} />}
            {target.kind === "film" && <FilmEditor draft={draft} setDraft={setDraft} onAdd={addFilm} busy={busy} streamOnly={target.streamOnly} />}
          </div>
          <footer>
            {target.kind === "film" && (
              <button className="cmsv-danger" disabled={busy} onClick={removeFilm} style={{ marginRight: "auto" }}>
                Remove film
              </button>
            )}
            <button onClick={close}>Cancel</button>
            <button className="cmsv-primary" disabled={busy || (target.kind === "film" && !filmOk(draft.link, target.streamOnly))} onClick={saveField}>
              {busy ? "Saving…" : "Save"}
            </button>
          </footer>
        </aside>
      )}

      {shared && (
        <aside className="cmsv-ui cmsv-panel" aria-label={shared.title} data-lenis-prevent>
          <header>
            <small>Shared across pages</small>
            <strong>{shared.title}</strong>
          </header>
          <div className="cmsv-body">
            <p className="cmsv-note" style={{ fontSize: 14, lineHeight: 1.5 }}>{shared.text}</p>
          </div>
          <footer>
            <button onClick={() => setShared(null)}>Close</button>
            <a className="cmsv-primary" href={shared.href} target="_blank" rel="noreferrer" style={{ padding: "7px 12px", borderRadius: 6, textDecoration: "none", color: "#fff" }}>
              Edit the cards ↗
            </a>
          </footer>
        </aside>
      )}

      {picker !== null && <SectionPicker index={index} onPick={(t) => insert(picker, t)} onClose={() => setPicker(null)} />}

      <div className="cmsv-ui cmsv-bar">
        <button className={editing ? "cmsv-acid" : ""} onClick={() => (setEditing(!editing), close())}>
          {editing ? "✎ Editing" : "👁 Browsing"}
        </button>
        <button title="Undo (⌘Z)" aria-label="Undo" disabled={busy || !past.current.length} onClick={undo}>↶ Undo</button>
        <button title="Redo (⇧⌘Z)" aria-label="Redo" disabled={busy || !future.current.length} onClick={redo}>↷ Redo</button>
        <span className="cmsv-status">{status}</span>
        <button className="cmsv-primary" disabled={busy} onClick={publish}>
          Publish
        </button>
        <a href={`/admin/collections/${collection}/${page.id}`}>Form editor</a>
        <a href={`/cms-preview?exit=1&path=${encodeURIComponent(path)}`}>Exit</a>
      </div>
    </>
  );
}

// a picture or video: upload, pick from the library, or paste an address
function MediaPicker({ accept, draft, setDraft }) {
  const [lib, setLib] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const file = useRef(null);

  async function upload(f) {
    if (!f) return;
    if (!f.type.startsWith(accept)) return setErr(accept === "video" ? "That isn't a video file." : "That isn't a picture.");
    setBusy(true);
    setErr("");
    try {
      const body = new FormData();
      body.append("file", f);
      body.append("_payload", JSON.stringify({ alt: draft.alt || f.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ") }));
      const res = await fetch("/api/media", { method: "POST", body, credentials: "include" });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.errors?.[0]?.message || "Upload failed");
      setDraft({ ...draft, value: json.doc.url });
    } catch (e) {
      setErr(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function showLibrary() {
    const q = new URLSearchParams({ limit: "60", sort: "-createdAt", depth: "0", "where[mimeType][contains]": accept });
    const res = await fetch(`/api/media?${q}`, { credentials: "include" });
    const json = await res.json();
    setLib(json.docs || []);
  }

  return (
    <div
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        upload(e.dataTransfer.files?.[0]);
      }}
    >
      {draft.value ? (
        accept === "video" ? <video className="cmsv-thumb" src={draft.value} muted playsInline controls /> : <img className="cmsv-thumb" src={draft.value} alt="" />
      ) : (
        <div className="cmsv-thumb" />
      )}
      <div className="cmsv-row">
        <button className="cmsv-acid" disabled={busy} onClick={() => file.current?.click()}>
          {busy ? "Uploading…" : `Upload ${accept === "video" ? "a video" : "a picture"}`}
        </button>
        <button onClick={showLibrary}>Choose from library</button>
      </div>
      <p className="cmsv-note">Or drop a file anywhere in this panel.</p>
      {err && <p className="cmsv-note" style={{ color: "#ff8a8a" }}>{err}</p>}
      <input ref={file} type="file" hidden accept={accept === "video" ? "video/*" : "image/*"} onChange={(e) => (upload(e.target.files?.[0]), (e.target.value = ""))} />
      {lib && (
        <>
          <label>Library</label>
          {lib.length ? (
            <div className="cmsv-lib">
              {lib.map((m) => (
                <button key={m.id} title={m.filename} onClick={() => setDraft({ ...draft, value: m.url })}>
                  {accept === "video" ? <video src={m.url} muted /> : <img src={m.url} alt="" />}
                </button>
              ))}
            </div>
          ) : (
            <p className="cmsv-note">Nothing uploaded yet.</p>
          )}
        </>
      )}
      <label htmlFor="cmsv-src">Address</label>
      <input id="cmsv-src" value={draft.value || ""} onChange={(e) => setDraft({ ...draft, value: e.target.value })} />
      {draft.alt !== null && (
        <>
          <label htmlFor="cmsv-alt">Description (for screen readers)</label>
          <input id="cmsv-alt" value={draft.alt || ""} onChange={(e) => setDraft({ ...draft, alt: e.target.value })} />
        </>
      )}
    </div>
  );
}

const filmOk = (link, streamOnly) => {
  const p = parseVideoLink(link);
  return !!p && (!streamOnly || p.source === "stream");
};

// a film: its link (with a still to check it) and title; or add another
function FilmEditor({ draft, setDraft, onAdd, busy, streamOnly }) {
  const [extra, setExtra] = useState("");
  const p = parseVideoLink(draft.link);
  const ok = filmOk(draft.link, streamOnly);
  const still = p ? videoStill({ ...p, thumbSecond: 2 }) : null;
  return (
    <>
      {still ? <img className="cmsv-thumb" src={still} alt="" /> : <div className="cmsv-thumb" />}
      <label htmlFor="cmsv-link">Video link</label>
      <input id="cmsv-link" autoFocus value={draft.link} onChange={(e) => setDraft({ ...draft, link: e.target.value })} placeholder={streamOnly ? "Cloudflare Stream link" : "Cloudflare, YouTube or Instagram link"} />
      <p className="cmsv-note" style={{ color: ok ? undefined : "#ff8a8a" }}>
        {ok
          ? `✓ ${SOURCE_NAMES[p.source]} video`
          : streamOnly
            ? "These films play over the page: use a Cloudflare Stream link"
            : "Not a Cloudflare Stream, YouTube or Instagram link"}
      </p>
      <label htmlFor="cmsv-title">Film title</label>
      <input id="cmsv-title" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} />
      <label htmlFor="cmsv-add">Add another film after this one</label>
      <div style={{ display: "flex", gap: 8 }}>
        <input id="cmsv-add" value={extra} onChange={(e) => setExtra(e.target.value)} placeholder="Paste its link" />
        <button className="cmsv-acid" disabled={!filmOk(extra, streamOnly) || busy} onClick={() => onAdd(extra)}>
          Add
        </button>
      </div>
    </>
  );
}

// "Add below": each page's sections, with a search (the basic blocks are
// left out: pages already using one keep it)
function SectionPicker({ index, onPick, onClose }) {
  const [q, setQ] = useState("");
  const groups = useMemo(() => {
    const g = new Map();
    for (const [type, e] of index) {
      if (e.basic) continue;
      const name = `From ${NAMES[e.design] || e.design}`;
      const label = e.def.label;
      if (q && !`${label} ${name} ${e.def.blurb || ""}`.toLowerCase().includes(q.toLowerCase())) continue;
      if (!g.has(name)) g.set(name, []);
      g.get(name).push({ type, label, blurb: e.def.blurb || (e.def.fields?.length ? `${e.def.fields.length} things to fill in` : "Animation") });
    }
    return [...g];
  }, [index, q]);
  return (
    <div className="cmsv-ui cmsv-pick" data-lenis-prevent onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div>
        <header>
          <strong>Add a section</strong>
          <input autoFocus placeholder="Search sections…" value={q} onChange={(e) => setQ(e.target.value)} />
          <button onClick={onClose}>Close</button>
        </header>
        <div className="cmsv-list">
          {groups.map(([name, list]) => (
            <div key={name}>
              <h4>{name}</h4>
              <div className="cmsv-grid">
                {list.map((b) => (
                  <button key={b.type} onClick={() => onPick(b.type)}>
                    {b.label}
                    <small>{b.blurb}</small>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
