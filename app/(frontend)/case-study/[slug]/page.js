import { cookies, draftMode } from "next/headers";
import { notFound } from "next/navigation";
import CmsPage from "../../components/CmsPage";
import LivePreviewRefresh from "../../components/LivePreviewRefresh";
import PreviewBadge from "../../components/PreviewBadge";
import VisualEditor from "../../components/VisualEditor";
import { KINDS } from "../../designs/pages.js";
import { getPage, getPageSlugs, pageMetadata } from "../../lib/pages";
import { loadDeepDives } from "../../../../cms/deepDives";

// every case study (/case-study/<address>), from the CMS. Each published page is
// built ahead; one published later is built on its first visit, and
// publishing refreshes its page (see cms/pageCollection.ts)
export async function generateStaticParams() {
  return (await getPageSlugs("case-study")).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const { isEnabled } = await draftMode();
  const page = await getPage("case-study", slug, isEnabled);
  if (!page) return {};
  return pageMetadata("case-study", page);
}

export default async function Page({ params }) {
  const { slug } = await params;
  const { isEnabled } = await draftMode();
  const page = await getPage("case-study", slug, isEnabled);
  if (!page) notFound();
  // the visual editor, when an editor opened the page from the CMS with it
  // (cookies are only read while previewing, so published pages stay static)
  const visual = isEnabled && (await cookies()).get("cms-visual")?.value === "1";
  const path = `/case-study/${slug}`;
  const dives = await loadDeepDives();
  return (
    <>
      <CmsPage kind="case-study" page={page} path={path} visual={visual} dives={dives} />
      {visual && <VisualEditor kind="case-study" collection={KINDS["case-study"].collection} page={page} path={path} />}
      {isEnabled && <LivePreviewRefresh />}
      {isEnabled && !visual && <PreviewBadge path={path} />}
    </>
  );
}
