import "server-only";
import { cache } from "react";
import { getPayload } from "payload";
import config from "@payload-config";
import { CMS_ON } from "./cms";
import { KINDS, codePage, codeSlugs } from "../designs/pages.js";

// case study and service pages, from the CMS (or, before the CMS has its
// database, from the code: each design with today's content)

const cms = cache(() => getPayload({ config }));

// one page by its address. draft: the latest saved draft (for previews
// inside the CMS) rather than the published version.
export const getPage = cache(async (kind, slug, draft = false) => {
  if (!CMS_ON) return codePage(kind, slug);
  const payload = await cms();
  const { docs } = await payload.find({
    collection: KINDS[kind].collection,
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
    draft,
    // the preview route has checked the editor's login before turning drafts on
    overrideAccess: draft,
  });
  return docs[0] || null;
});

// every published page's address (for the sitemap and static pages)
export const getPageSlugs = cache(async (kind) => {
  if (!CMS_ON) return codeSlugs(kind);
  const payload = await cms();
  const { docs } = await payload.find({
    collection: KINDS[kind].collection,
    where: { _status: { equals: "published" } },
    limit: 0,
    pagination: false,
    depth: 0,
    select: { slug: true },
  });
  return docs.map((d) => d.slug);
});

// the page's <head>: its title, description and share image. A page with no
// share image of its own keeps the site's (app/(frontend)/opengraph-image.js).
export function pageMetadata(kind, page) {
  const title = page.metaTitle || `${page.title} | Vidrow`;
  const description = page.description || undefined;
  if (!page.shareImage) return { title, description };
  const images = [{ url: page.shareImage, ...(page.shareImageAlt ? { alt: page.shareImageAlt } : {}) }];
  return {
    title,
    description,
    openGraph: { title, description, url: "./", type: "website", siteName: "Vidrow", locale: "en_IN", images },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
  };
}
