import { readdirSync } from "node:fs";
import { join } from "node:path";
import { SITE_URL } from "./(frontend)/lib/site";
import { getCampaignSlugs } from "./(frontend)/lib/cms";

// every page on the site: the main pages, each case study (one folder per
// study under app/case-study) and each campaign page
export default async function sitemap() {
  const campaigns = await getCampaignSlugs();
  const caseStudies = readdirSync(join(process.cwd(), "app/(frontend)/case-study"), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

  const page = (path, priority, changeFrequency = "monthly") => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  });

  return [
    page("/", 1, "weekly"),
    page("/work", 0.8),
    page("/case-study", 0.8),
    page("/about", 0.8),
    page("/services/performance-creatives", 0.8),
    page("/services/brand-campaigns", 0.8),
    page("/services/media-buying", 0.8),
    page("/services/social-media", 0.8),
    page("/services/celebrity-performance", 0.8),
    page("/contact", 0.8),
    ...caseStudies.map((slug) => page(`/case-study/${slug}`, 0.7)),
    ...campaigns.map((slug) => page(`/campaign/${slug}`, 0.5)),
    page("/privacy-policy", 0.2, "yearly"),
    page("/terms-and-conditions", 0.2, "yearly"),
  ];
}
