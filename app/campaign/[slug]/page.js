import { notFound } from "next/navigation";
import SiteNav from "../../components/SiteNav";
import Footer from "../../components/Footer";
import CampaignFrame from "../../components/CampaignFrame";
import BackToWork from "../../components/BackToWork";
import { CAMPAIGNS } from "../../data/campaigns";

export function generateStaticParams() {
  return Object.keys(CAMPAIGNS).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = CAMPAIGNS[slug];
  if (!c) return { title: "Campaign | Vidrow" };
  const brand = c.by.split(" - ")[0];
  return {
    title: `${c.title} - ${brand} | Vidrow`,
    // the campaign's own blurb, or a line naming it for the few without one
    description: c.about || `${c.title}, a campaign Vidrow made for ${brand}.`,
  };
}

export default async function CampaignPage({ params }) {
  const { slug } = await params;
  const c = CAMPAIGNS[slug];
  if (!c) notFound();

  return (
    <>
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
