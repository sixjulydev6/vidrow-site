import { notFound } from "next/navigation";
import SiteNav from "../../components/SiteNav";
import Footer from "../../components/Footer";
import CampaignFrame from "../../components/CampaignFrame";
import BackToWork from "../../components/BackToWork";
import { CAMPAIGNS } from "../../data/campaigns";
import { SITE_URL } from "../../lib/site";

const STREAM = "https://customer-np97ccync4jeshuk.cloudflarestream.com";

// where a frame's video plays and its still lives, for search engines and
// share previews (Instagram posts have neither, so they are left out)
function media(f) {
  if (f.video) return {
    thumb: `${STREAM}/${f.video}/thumbnails/thumbnail.jpg?time=2s&height=720`,
    embed: `${STREAM}/${f.video}/iframe`,
    content: `${STREAM}/${f.video}/manifest/video.m3u8`,
  };
  if (f.yt) return {
    thumb: `https://i.ytimg.com/vi/${f.yt}/hqdefault.jpg`,
    embed: `https://www.youtube.com/embed/${f.yt}`,
    content: `https://www.youtube.com/watch?v=${f.yt}`,
  };
  if (f.src) return { thumb: `${SITE_URL}${f.src}` };
  return null;
}

const describe = (c, brand) => c.about || `${c.title}, a campaign Vidrow made for ${brand}.`;

// the campaign as a CreativeWork by Vidrow for the brand, with each of its
// films as a VideoObject
function jsonLd(slug, c) {
  const brand = c.by.split(" - ")[0];
  const url = `${SITE_URL}/campaign/${slug}`;
  const videos = c.frames
    .map((f, i) => ({ f, i, m: media(f) }))
    .filter(({ m }) => m?.embed)
    .map(({ f, i, m }) => ({
      "@type": "VideoObject",
      name: f.alt || `${c.title} - film ${i + 1}`,
      description: describe(c, brand),
      thumbnailUrl: m.thumb,
      embedUrl: m.embed,
      contentUrl: m.content,
    }));
  const image = c.frames.map(media).find((m) => m?.thumb)?.thumb;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    "@id": `${url}#campaign`,
    name: `${c.title} - ${brand}`,
    headline: c.title,
    description: describe(c, brand),
    url,
    ...(image ? { image } : {}),
    inLanguage: "en-IN",
    creator: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Vidrow", url: `${SITE_URL}/` },
    sourceOrganization: { "@type": "Organization", "@id": `${SITE_URL}/#organization` },
    sponsor: { "@type": "Organization", name: brand },
    isPartOf: { "@type": "CollectionPage", name: "Vidrow work", url: `${SITE_URL}/work` },
    ...(videos.length ? { video: videos } : {}),
  };
}

export function generateStaticParams() {
  return Object.keys(CAMPAIGNS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = CAMPAIGNS[slug];
  if (!c) return { title: "Campaign | Vidrow" };
  const brand = c.by.split(" - ")[0];
  const title = `${c.title} - ${brand} | Vidrow`;
  // the campaign's own blurb, or a line naming it for the few without one
  const description = describe(c, brand);
  const image = c.frames.map(media).find((m) => m?.thumb)?.thumb;
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: "./",
      type: "website",
      siteName: "Vidrow",
      locale: "en_IN",
      ...(image ? { images: [{ url: image }] } : {}),
    },
    twitter: { card: "summary_large_image", title, description, ...(image ? { images: [image] } : {}) },
  };
}

export default async function CampaignPage({ params }) {
  const { slug } = await params;
  const c = CAMPAIGNS[slug];
  if (!c) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(slug, c)).replace(/</g, "\\u003c") }}
      />
      <header className="hx-bar hx-bar--page">
        <SiteNav logoHref="/" />
      </header>
      <div className="hx-bar-gap" aria-hidden="true" />

      <main className="cmp">
        <div className="cmp-backBar">
          <BackToWork className="cmp-back" />
        </div>

        <header className="cmp-head">
          <div className="cmp-title">
            <h1 className="cmp-h">{c.title}</h1>
            <p className="cmp-by">{c.by}</p>
          </div>
          {c.about && (
            <p className={`cmp-about${c.about.length <= 70 ? " cmp-about--short" : ""}`}>
              {c.about}
            </p>
          )}
        </header>

        <div className={c.layout === "tall" ? "cmp-frames cmp-frames--tall" : "cmp-frames"}>
          {c.frames.map((f, i) => (
            <CampaignFrame
              key={i}
              frame={f}
              title={`${c.title} - film ${i + 1}`}
              muted={slug === "vyapar"}
              useHls={
                slug === "vyapar" ||
                slug === "perisclaw-launch" ||
                slug === "visualdub-case-studies" ||
                slug === "syncmonster-launch-ads" ||
                slug === "evertutor-launch" ||
                slug === "david-vs-goliath"
              }
            />
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}
