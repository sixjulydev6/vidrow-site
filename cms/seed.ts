// fills an empty CMS from the code: the work cards and campaign pages
// (app/(frontend)/data), one item per piece of work, created in work page
// order so the CMS's drag order starts out the same as the page; then every
// case study and service page, section by section, with today's content
// (app/(frontend)/designs). Each kind is copied only while the CMS has none
// of it, so edits made in the CMS are never overwritten.
//
//   npm run seed
import config from "../payload.config.ts";
import { getPayload } from "payload";
import { CAMPAIGNS } from "../app/(frontend)/data/campaigns.js";
import { WORK_TABS_RAW } from "../app/(frontend)/data/selectedWork.js";
import { KINDS, codePage, codeSlugs } from "../app/(frontend)/designs/pages.js";

// campaigns whose page used special player settings (from the campaign page)
const HLS = new Set(["vyapar", "perisclaw-launch", "visualdub-case-studies", "syncmonster-launch-ads", "evertutor-launch", "david-vs-goliath"]);
const MUTED = new Set(["vyapar"]);

type Frame = Record<string, unknown>;

// a frame in the code -> a film in the CMS
function toFilm(f: Frame) {
  const shape = f.short ? "short" : f.square ? "square" : f.wide ? "wide" : "normal";
  if (f.video) return { source: "stream", videoId: f.video, alt: f.alt, shape, thumbSecond: f.thumb ?? null };
  if (f.yt) return { source: "youtube", videoId: f.yt, alt: f.alt, shape };
  if (f.instagram)
    return { source: "instagram", videoId: f.instagram, alt: f.alt, instagramType: f.instagramType || "reel", instagramWide: Boolean(f.instagramWide) };
  throw new Error(`a frame with no video: ${JSON.stringify(f)}`);
}

const payload = await getPayload({ config });

async function seedWork() {
const existing = await payload.count({ collection: "campaigns", overrideAccess: true });
if (existing.totalDocs > 0) {
  console.log(`work: the CMS already has ${existing.totalDocs} items, nothing copied`);
  return;
}

// each campaign's card on the work page, if it has one
const countLine = /^\d+ videos?$/;
const cards = new Map<string, Record<string, unknown>>();
const order: string[] = [];
const skipped: string[] = [];
for (const tab of WORK_TABS_RAW as any[]) {
  for (const [title, client, image, href, hidden] of tab.items) {
    const slug = typeof href === "string" && href.startsWith("/campaign/") ? href.slice("/campaign/".length) : null;
    if (!slug) {
      skipped.push(`${tab.label}: ${title}`);
      continue;
    }
    if (!(CAMPAIGNS as any)[slug]) throw new Error(`card "${title}" opens a campaign that doesn't exist: ${slug}`);
    if (cards.has(slug)) throw new Error(`two cards open the same campaign: ${slug}`);
    const isCount = typeof client === "string" && countLine.test(client);
    cards.set(slug, {
      workTab: tab.cat,
      cardTitle: title,
      clientMode: isCount ? "videoCount" : "text",
      client: isCount ? null : client || null,
      image: image || null,
      hidden: Boolean(hidden),
    });
    order.push(slug);
  }
}

// cards first, in page order, then the campaigns that have no card
const slugs = [...order, ...Object.keys(CAMPAIGNS).filter((s) => !cards.has(s))];
for (const slug of slugs) {
  const c = (CAMPAIGNS as any)[slug];
  await payload.create({
    collection: "campaigns",
    overrideAccess: true,
    depth: 0,
    data: {
      ...(cards.get(slug) || {}),
      slug,
      title: c.title,
      by: c.by,
      about: c.about || null,
      layout: c.layout === "tall" ? "tall" : "standard",
      frames: c.frames.map(toFilm),
      muted: MUTED.has(slug),
      useHls: HLS.has(slug),
    } as never,
  });
}
console.log(`work: ${slugs.length} items (${order.length} with a card, ${slugs.length - order.length} page only)`);
if (skipped.length) console.log(`not copied (hidden cards with no detail page): ${skipped.join("; ")}`);
}

// each case study and service page, published, in the code's order
async function seedPages(kind: keyof typeof KINDS) {
  const { collection, label } = KINDS[kind];
  const existing = await payload.count({ collection: collection as never, overrideAccess: true });
  if (existing.totalDocs > 0) {
    console.log(`${label}: the CMS already has ${existing.totalDocs}, nothing copied`);
    return;
  }
  const slugs = codeSlugs(kind);
  for (const slug of slugs) {
    await payload.create({
      collection: collection as never,
      overrideAccess: true,
      depth: 0,
      draft: false,
      data: { ...codePage(kind, slug), _status: "published" } as never,
    });
  }
  console.log(`${label}: ${slugs.length} pages`);
}

await seedWork();
await seedPages("case-study");
await seedPages("services");
process.exit(0);
