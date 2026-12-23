import { SITE_URL } from "./(frontend)/lib/site";
import { getCampaignSlugs } from "./(frontend)/lib/cms";
import { getPageSlugs } from "./(frontend)/lib/pages";

// every page on the site: the main pages, each service page, case study and
// campaign page (all from the CMS)
export default async function sitemap() {
  const campaigns = await getCampaignSlugs();
  const caseStudies = await getPageSlugs("case-study");
  const services = await getPageSlugs("services");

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
    ...services.map((slug) => page(`/services/${slug}`, 0.8)),
    page("/contact", 0.8),
    ...caseStudies.map((slug) => page(`/case-study/${slug}`, 0.7)),
    ...campaigns.map((slug) => page(`/campaign/${slug}`, 0.5)),
    page("/privacy-policy", 0.2, "yearly"),
    page("/terms-and-conditions", 0.2, "yearly"),
  ];
}
