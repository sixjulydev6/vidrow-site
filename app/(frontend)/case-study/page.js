import SiteNav from "../components/SiteNav";
import Footer from "../components/Footer";
import Partnership from "../components/Partnership";
import CaseStudyGrid from "../components/CaseStudyGrid";
import CountUp from "../components/CountUp";

export const metadata = {
  title: "Case Studies | Vidrow",
  description:
    "Deep dives into the problems founders brought to Vidrow, what we built to solve them, and the numbers it moved.",
};

const STATS = [
  { n: "90%", label: "of partnering startups raise their next round while working with us." },
  { n: "57+", label: "Startups. Across Categories. Seed to Series D." },
  { n: "6 years", label: "building alongside founders." },
];

export default function CaseStudiesPage() {
  return (
    <>
      <header className="hx-bar hx-bar--page">
        <SiteNav logoHref="/" />
      </header>
      <div className="hx-bar-gap" aria-hidden="true" />

      <main className="csl-page">
        <section className="csl-hero">
          <div className="csl-copy">
            <h1 className="csl-h">
              Every growth story <br />
              starts with a problem no <br />
              one else wanted to own.
            </h1>
            <p className="csl-sub">
              Deep dives into the problems founders brought us, what we built to solve <br />
              them, and the numbers it moved.
            </p>
            <a className="csl-cta" href="#stories">
              <span>Read case study</span>
              <span className="csl-ctaIcon">
                <svg viewBox="10 10 20 20" aria-hidden="true">
                  <path d="M10 10 H30 V30 H23.333 V23.333 H16.667 V16.667 H10 Z" />
                </svg>
              </span>
            </a>
          </div>

          <div className="csl-sky">
            {/* the stepped skyline, traced from the design (658 x 188) */}
            <svg className="csl-skyD" viewBox="0 0 658 188" preserveAspectRatio="none" aria-hidden="true">
              <path fill="#FCFDB4" d="M0 129H37V93H243V188H0Z" />
              <path fill="#F7F97A" d="M243 93H279V62H434V188H243Z" />
              <path fill="#715BDD" d="M434 82H471V37H506V0H658V188H434Z" />
            </svg>
            {/* phones: its own staircase on a grid of square blocks, nine across,
                three to each figure */}
            <svg className="csl-skyM" viewBox="0 0 9 6" shapeRendering="crispEdges" aria-hidden="true">
              <path fill="#FCFDB4" d="M0 3H3V6H0Z" />
              <path fill="#F7F97A" d="M3 3H4V2H6V6H3Z" />
              <path fill="#715BDD" d="M6 2H7V1H8V0H9V6H6Z" />
            </svg>
            <ul>
              {STATS.map((s, i) => (
                <li key={s.n}>
                  <CountUp value={s.n} delay={i * 60} />
                  <span>{s.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <CaseStudyGrid />
        <Partnership />
      </main>

      <Footer />
    </>
  );
}
