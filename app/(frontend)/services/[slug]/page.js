import { cookies, draftMode } from "next/headers";
import { notFound } from "next/navigation";
import CmsPage from "../../components/CmsPage";
import LivePreviewRefresh from "../../components/LivePreviewRefresh";
import PreviewBadge from "../../components/PreviewBadge";
import VisualEditor from "../../components/VisualEditor";
import { KINDS } from "../../designs/pages.js";
import { getPage, getPageSlugs, pageMetadata } from "../../lib/pages";

// every service page (/services/<address>), from the CMS. Each published page is
// built ahead; one published later is built on its first visit, and
// publishing refreshes its page (see cms/pageCollection.ts)
export async function generateStaticParams() {
  return (await getPageSlugs("services")).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { isEnabled } = await draftMode();
  const page = await getPage("services", slug, isEnabled);
  if (!page) return {};
  return pageMetadata("services", page);
}

export default async function Page({ params }) {
  const { slug } = await params;
  const { isEnabled } = await draftMode();
  const page = await getPage("services", slug, isEnabled);
  if (!page) notFound();
  // the visual editor, when an editor opened the page from the CMS with it
  // (cookies are only read while previewing, so published pages stay static)
  const visual = isEnabled && (await cookies()).get("cms-visual")?.value === "1";
  const path = `/services/${slug}`;
  return (
    <>
      <CmsPage kind="services" page={page} path={path} visual={visual} />
      {visual && <VisualEditor kind="services" collection={KINDS["services"].collection} page={page} path={path} />}
      {isEnabled && <LivePreviewRefresh />}
      {isEnabled && !visual && <PreviewBadge path={path} />}
    </>
  );
}
