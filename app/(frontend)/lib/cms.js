import "server-only";
import { cache } from "react";
import { getPayload } from "payload";
import config from "@payload-config";
import { card } from "../data/selectedWork.js";
import { WORK_TAB_DEFS } from "../../../cms/workTabs.js";

// the site's reads from the CMS (Payload, see payload.config.ts), handed back
// in the shapes the pages already use, so the components don't change

const cms = cache(() => getPayload({ config }));

// a film in the CMS -> the frame a campaign page renders
function toFrame(f) {
  const alt = f.alt || undefined;
  if (f.source === "instagram") {
    return {
      instagram: f.videoId,
      alt,
      ...(f.instagramType === "p" ? { instagramType: "p" } : {}),
      ...(f.instagramWide ? { instagramWide: true } : {}),
    };
  }
  const shape = f.shape && f.shape !== "normal" ? { [f.shape]: true } : {};
  if (f.source === "youtube") return { yt: f.videoId, alt, ...shape };
  return { video: f.videoId, alt, ...shape, ...(f.thumbSecond ? { thumb: f.thumbSecond } : {}) };
}

// a work item -> the campaign object its detail page renders
function toCampaign(doc) {
  return {
    slug: doc.slug,
    title: doc.title,
    by: doc.by,
    about: doc.about || undefined,
    ...(doc.layout === "tall" ? { layout: "tall" } : {}),
    frames: (doc.frames || []).map(toFrame),
    muted: Boolean(doc.muted),
    useHls: Boolean(doc.useHls),
  };
}

// one campaign by its page address, or null
export const getCampaign = cache(async (slug) => {
  const payload = await cms();
  const { docs } = await payload.find({ collection: "campaigns", where: { slug: { equals: slug } }, limit: 1, depth: 0 });
  return docs[0] ? toCampaign(docs[0]) : null;
});

// every campaign's page address (for the sitemap and static pages)
export const getCampaignSlugs = cache(async () => {
  const payload = await cms();
  const { docs } = await payload.find({ collection: "campaigns", limit: 0, pagination: false, depth: 0, select: { slug: true } });
  return docs.map((d) => d.slug);
});

// the work page's tabs: each tab's shown cards in the CMS's drag order,
// built into cards the same way as before ("video count" second lines
// counted from the films)
export const getWorkTabs = cache(async () => {
  const payload = await cms();
  const { docs } = await payload.find({
    collection: "campaigns",
    where: { and: [{ workTab: { exists: true } }, { hidden: { not_equals: true } }] },
    sort: "_order",
    limit: 0,
    pagination: false,
    depth: 0,
    select: { workTab: true, cardTitle: true, clientMode: true, client: true, image: true, slug: true, frames: { id: true } },
  });
  return WORK_TAB_DEFS.map((tab) => ({
    cat: tab.key,
    label: tab.label,
    layout: tab.layout,
    items: docs
      .filter((d) => d.workTab === tab.key)
      .map((d, i) => {
        const n = d.frames?.length ?? 0;
        const client = d.clientMode === "videoCount" ? `${n} video${n === 1 ? "" : "s"}` : d.client || "";
        return card(i, [d.cardTitle, client, d.image || null, `/campaign/${d.slug}`]);
      }),
  }));
});
