import SiteNav from "../components/SiteNav";
import Footer from "../components/Footer";
import SelectedWork from "../components/SelectedWork";
import WorkHero from "../components/WorkHero";
import { WORK_TABS } from "../data/selectedWork";

export const metadata = {
  title: "Work | Vidrow",
  description:
    "Brand films, celebrity and performance ads, global launches and social work Vidrow has made for startups.",
};

export default function WorkPage() {
  return (
    <>
      <header className="hx-bar hx-bar--page">
        <SiteNav logoHref="/" />
      </header>
      <div className="hx-bar-gap" aria-hidden="true" />

      <main className="wk">
        <section className="wk-top">
          <header className="wk-head">
            <h1 className="wk-h">
              The Work That Stood <br />
              On Its Own.
            </h1>
            <p className="wk-sub">
              We partner with founders to build brands <br />
              that redefine markets, not just enter them.
            </p>
          </header>
          <WorkHero />
        </section>
        <SelectedWork tag="Our Works" title="Work Across Industries" tabs={WORK_TABS} />
      </main>

      <Footer />
    </>
  );
}
