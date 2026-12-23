// Case study design "vyapar": the page's shell and its sections.
// Generated from app/(frontend)/case-study/vyapar/page.js; every text, image,
// list and film in a section comes from the CMS (d), with today's content as
// the default (see ./content.js).
import { lines, items, films, texts } from "../../kit.jsx";
import Footer from "../../../components/Footer";
import SiteNav from "../../../components/SiteNav";
import { DeepDiveCards } from "../../../components/CaseStudies";
import CspCoverflow from "../../../components/CspCoverflow";
import CspSectionNav from "../../../components/CspSectionNav";
import { PlayFilm } from "../../../components/FilmLightbox";
import SwipeCarousel from "../../../components/SwipeCarousel";
import styles from "./page.module.css";



const SECTIONS = [
  { id: "vyapar-problem", label: "Problem Statement" },
  { id: "vyapar-brief", label: "The Brief" },
  { id: "vyapar-approach", label: "The Approach" },
  { id: "vyapar-sequence", label: "The Sequence" },
  { id: "vyapar-difference", label: "The Difference" },
  { id: "vyapar-early-adopters", label: "Name It" },
  { id: "vyapar-trust", label: "Give It a Face" },
  { id: "vyapar-community", label: "Stand for Owner" },
  { id: "vyapar-takeaway", label: "The Takeaway" },
  { id: "vyapar-testimonial", label: "In Their Words" },
];

const MANDATE = [
  "Build large Top of the funnel and grow the category itself",
  "Make Vyapar the name the category answers to.",
  "Build with one consistent voice from day one.",
  "Win mass India: small traders, retailers, wholesalers.",
];

const APPROACH = [
  {
    title: "Name it",
    copy: "The first campaign was a dozen films, each aimed at a different owner and emotion.",
    detail: "200 Mn+ impressions in 3 months, and the line still runs today.",
    note: "‘Har Business\nBanega Digital’",
  },
  {
    title: "Give it a face",
    copy: "To win the late majority without pushing CAC, the category needed a familiar face.",
    detail: "Across regional TV & digital in native languages. Brand impact grew multifold.",
    note: "Manoj Joshi played\ntrader, wholesaler &\nretailer",
  },
  {
    title: "Stand for the Owner",
    copy: "Leaders sell a product; authorities speak for the people who use it.",
    detail: "Relatable stories: funny, emotional, philosophical.",
    note: "Travelled organically\ninto family WhatsApp\ngroups.",
  },
  {
    title: "Never let go",
    copy: "Every Vyapar campaign since 2020 has been Vidrow’s.",
    detail: "Consistency turns a leader into the default category answer.",
    note: "6 years of one voice\n& one line.",
  },
];

const SEQUENCE = [
  {
    title: "Name the Category",
    copy: "We launched ‘Har Business Banega Digital’, a campaign of 12+ films, each targeting a different owner type and emotion. The line gave the category a name before any competitor could. It clocked 200 Mn+ views and still runs today.",
  },
  {
    title: "Give It a Face",
    copy: "To reach mass India without inflating CAC, we cast Manoj Joshi, a face the late majority trusted, playing trader, wholesaler, and retailer across regional TV and digital in native languages. Brand impact multiplied without the price tag of a Bollywood A-lister.",
  },
  {
    title: "Stand for the Owner",
    copy: "Category leaders speak for their community. We built relatable stories (funny, emotional, philosophical) that felt less like ads and more like a mirror. These films travelled organically into WhatsApp groups, earning reach no media buy could deliver.",
  },
  {
    title: "Never Let Go",
    copy: "Every Vyapar campaign since 2020 has been Vidrow’s. Six years, one voice, one line. Consistency is what turns a market leader into the default category answer. The brand didn’t just grow, it became the reference point.",
  },
];

const EARLY_FILMS = [
  { src: "/casestudy-vyapar/campaign-01.webp", alt: "Vyapar campaign film with a small-business owner" },
  { src: "/casestudy-vyapar/campaign-02.webp", alt: "Vyapar campaign film featuring a shop customer" },
  { src: "/casestudy-vyapar/campaign-03.webp", alt: "Vyapar campaign film featuring a business owner" },
];

// each film's Stream video, from the Vyapar campaign pages (/campaign/vyapar,
// /campaign/vyapari-ko-salam); a still plays its film on this page
const TRUST_FILMS = [
  { video: "5892a5659d9d6b84b47781adc7664991", src: "/casestudy-vyapar/film-01.webp", alt: "Manoj Joshi in a Vyapar campaign film" },
  { video: "c5183e74e4233770bd96ec0b0ada5c0f", src: "/casestudy-vyapar/film-02.webp", alt: "A character from the Vyapar business campaign" },
  { video: "8a869636f24364c7ecfe0370b2a5e04d", src: "/casestudy-vyapar/film-03.webp", alt: "A shop owner in a Vyapar campaign film" },
  { video: "3a1fe7a7c49a99b2257b49048fdfd7b7", src: "/casestudy-vyapar/hero.webp", alt: "A family watches a Vyapar campaign film" },
];

const COMMUNITY_FILMS = [
  { video: "440166288a851690e221e9deb72a6428", src: "/casestudy-vyapar/story-01.webp", alt: "A woman in a Vyapar community campaign" },
  { video: "aa9c5074c01a2ccba6c86d6dfcfc091e", src: "/casestudy-vyapar/story-02.webp", alt: "An older business owner in a Vyapar community campaign" },
  { video: "7ba43a25ac04a549cd9dc5d24a618c4d", src: "/casestudy-vyapar/story-03.webp", alt: "A young woman in a Vyapar community campaign" },
  { video: "74de7464cae6aeffe53df5637d155b9f", src: "/casestudy-vyapar/story-04.webp", alt: "A character in a Vyapar community campaign" },
  { video: "69465cc384da1c7a6a259b40ff80b91d", src: "/casestudy-vyapar/story-05.webp", alt: "A bride in a Vyapar community campaign" },
  { video: "40993c3cc3b779c6badee38305ef7bca", src: "/casestudy-vyapar/story-06.webp", alt: "A woman reacts in a Vyapar community campaign" },
];

const AUTHORITY_STATS = [
  {
    label: "views",
    value: "400 Mn+",
    copy: "Brand marketing reach generated organically across campaigns.",
  },
  {
    label: "Businesses",
    value: "1 Mn → 1 Cr+",
    copy: "Massive scale achieved without performance spend dilution.",
  },
  {
    label: "now sell “vs Vyapar”",
    value: "9+ rivals",
    copy: "Challengers define themselves against the default category answer.",
  },
];

function SectionLabel({ number, children, light = false }) {
  return (
    <p className={`${styles.sectionLabel}${light ? ` ${styles.sectionLabelLight}` : ""}`}>
      <span aria-hidden="true" />
      <b>{number}</b>
      {children}
    </p>
  );
}

function FilmStrip({ films, className = "" }) {
  return (
    <div className={`${styles.filmStrip} ${className}`}>
      {films.map((film) => (
        <PlayFilm className={styles.film} video={film.video} label={film.alt} key={film.src}>
          <img src={film.src} alt={film.alt} loading="lazy" />
          <span className={styles.play} aria-hidden="true">
            <svg viewBox="0 0 40 40">
              <path d="M15 11.5 29 20 15 28.5z" />
            </svg>
          </span>
        </PlayFilm>
      ))}
    </div>
  );
}

export function Shell({ children, rail }) {
  return (
    <>
      <main className={`csp ${styles.page}`}>
        <header className="hx-bar hx-bar--page">
          <SiteNav logoHref="/" />
        </header>
        <div className="hx-bar-gap" aria-hidden="true" />

        <CspSectionNav
          sections={rail}
          darkSectionIds={["vyapar-early-adopters"]}
        />

        {children}
      </main>
      <Footer />
    </>
  );
}

export const render = {
  "section-1": (d, ctx) => (
    <div className={`csp-in ${styles.heroWrap}`}>
          <section className={styles.hero} id="vyapar-hero">
            <h1 className={styles.heroTitle}>{lines(d.title)}</h1>
            <div className={styles.heroImage}>
              <img
                src={d.image}
                alt={d.imageAlt}
                fetchPriority="high"
              />
              <span className={styles.brandPlate}>
                <svg className={styles.plateMark} viewBox="0 0 40 40" role="img" aria-label="Vidrow">
                  <path fill="#0B0B0D" d="M0 0 H40 V40 H26.667 V26.667 H13.333 V13.333 H0 Z" />
                </svg>
                <i aria-hidden="true" />
                <img className={styles.plateLogo} src={d.image2} alt={d.imageAlt2} />
              </span>
            </div>
            <div className={styles.heroMeta}>
              <div>
                <span>{lines(d.text)}</span>
                <b>{lines(d.bold)}</b>
              </div>
              <div>
                <span>{lines(d.text2)}</span>
                <b>{lines(d.bold2)}</b>
              </div>
              <div className={styles.result}>
                <span>{lines(d.text3)}</span>
                <b>{lines(d.bold3)}</b>
              </div>
              <p>{lines(d.text4)}</p>
            </div>
          </section>
        </div>
  ),
  "vyapar-problem": (d, ctx) => (
    <div className={`csp-in ${styles.contentWrap}`}>
          <section className={styles.problem} id="vyapar-problem">
            <div>
              <SectionLabel number="01">{lines(d.text)}</SectionLabel>
              <h2>{lines(d.heading)}</h2>
            </div>
            <p>{lines(d.text2)}{" "}<strong>{lines(d.bold)}</strong>
            </p>
          </section>
        </div>
  ),
  "vyapar-brief": (d, ctx) => (
    <div className={`csp-in ${styles.contentWrap}`}>
          <section className={styles.brief} id="vyapar-brief">
            <SectionLabel number="02">{lines(d.text)}</SectionLabel>
            <h2>{lines(d.heading)}</h2>
            <div className={styles.situation}>
              <b>{lines(d.bold)}</b>
              <p>{lines(d.text2)}</p>
            </div>
            <div className={styles.mandate}>
              <h3>{lines(d.subheading)}</h3>
              <ol>
                {texts(d.mandate).map((item, index) => (
                  <li key={item}>
                    <span>{lines(d.number)}{index + 1}</span>
                    <b>{item}</b>
                  </li>
                ))}
              </ol>
            </div>
            <p className={styles.briefNote}>{lines(d.text3)}</p>
          </section>
        </div>
  ),
  "vyapar-approach": (d, ctx) => (
    <div className={`csp-in ${styles.contentWrap}`}>
          <section className={styles.approach} id="vyapar-approach">
            <SectionLabel number="03">{lines(d.text)}</SectionLabel>
            <h2>{lines(d.heading)}</h2>
            <SwipeCarousel className={styles.approachGrid}>
              {items(d.approach, APPROACH, ["title","copy","detail","note"]).map((item) => (
                <article className={styles.approachCard} key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                  <p>{item.detail}</p>
                  <b className={styles.approachNote}>{item.note}</b>
                </article>
              ))}
            </SwipeCarousel>
          </section>
        </div>
  ),
  "vyapar-sequence": (d, ctx) => (
    <div className={`csp-in ${styles.contentWrap}`}>
          <section className={styles.sequence} id="vyapar-sequence">
            <SectionLabel number="04">{lines(d.text)}</SectionLabel>
            <h2>{lines(d.heading)}</h2>
            <div className={styles.sequenceGrid}>
              {items(d.sequence, SEQUENCE, ["title","copy"]).map((item, index) => (
                <article className={styles.sequenceCard} key={item.title}>
                  <div>
                    <span>{lines(d.number)}{index + 1}</span>
                    <h3>{item.title}</h3>
                  </div>
                  <p>{item.copy}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
  ),
  "vyapar-difference": (d, ctx) => (
    <div className={`csp-in ${styles.contentWrap}`}>
          <section className={styles.difference} id="vyapar-difference">
            <SectionLabel number="05">{lines(d.text)}</SectionLabel>
            <h2>{lines(d.heading)}</h2>
            <div className={styles.comparison}>
              <article className={styles.competitors}>
                <span>{lines(d.text2)}</span>
                <h3>{lines(d.subheading)}</h3>
                <ul>
                  <li>{lines(d.item)}</li>
                  <li>{lines(d.item2)}</li>
                  <li>{lines(d.item3)}</li>
                  <li>{lines(d.item4)}</li>
                </ul>
              </article>
              <article className={styles.vidrowPlaybook}>
                <span>{lines(d.text3)}</span>
                <h3>{lines(d.subheading2)}</h3>
                <ul>
                  <li>{lines(d.item5)}</li>
                  <li>{lines(d.item6)}</li>
                  <li>{lines(d.item7)}</li>
                  <li>{lines(d.item8)}</li>
                  <li>{lines(d.item9)}</li>
                </ul>
              </article>
            </div>
          </section>
        </div>
  ),
  "vyapar-early-adopters": (d, ctx) => (
    <div className={`csp-in ${styles.contentWrap}`}>
          <section className={styles.earlyAdopters} id="vyapar-early-adopters">
            <SectionLabel number="06" light>{lines(d.text)}</SectionLabel>
            <h2>{lines(d.heading)}</h2>
            <p>{lines(d.text2)}</p>
            <span className={styles.campaignCaption}>{lines(d.text3)}</span>
            <div className={styles.earlyCover}>
              <CspCoverflow slides={items(d.earlyFilms, EARLY_FILMS, ["src","alt"])} start={1} />
            </div>
          </section>
        </div>
  ),
  "vyapar-trust": (d, ctx) => (
    <div className={`csp-in ${styles.contentWrap}`}>
          <section className={styles.storySection} id="vyapar-trust">
            <div className={styles.storyHeading}>
              <div>
                <SectionLabel number="07">{lines(d.text)}</SectionLabel>
                <h2>{lines(d.heading)}</h2>
              </div>
              <p>{lines(d.text2)}</p>
            </div>
            <span className={styles.campaignCaption}>{lines(d.text3)}</span>
            <FilmStrip films={items(d.trustFilms, TRUST_FILMS, ["video","src","alt"])} className={styles.trustFilms} />
          </section>
        </div>
  ),
  "vyapar-community": (d, ctx) => (
    <div className={`csp-in ${styles.contentWrap}`}>
          <section className={styles.storySection} id="vyapar-community">
            <div className={styles.storyHeading}>
              <div>
                <SectionLabel number="08">{lines(d.text)}</SectionLabel>
                <h2>{lines(d.heading)}</h2>
              </div>
              <p>{lines(d.text2)}</p>
            </div>
            <span className={styles.campaignCaption}>{lines(d.text3)}</span>
            <FilmStrip films={items(d.communityFilms, COMMUNITY_FILMS, ["video","src","alt"])} className={styles.communityFilms} />
          </section>
        </div>
  ),
  "vyapar-takeaway": (d, ctx) => (
    <div className={`csp-in ${styles.contentWrap}`}>
          <section className={styles.takeaway} id="vyapar-takeaway">
            <div className={styles.takeawayHead}>
              <div>
                <SectionLabel number="09">{lines(d.text)}</SectionLabel>
                <h2>{lines(d.heading)}</h2>
              </div>
              <div className={styles.takeawayCopy}>
                <p>{lines(d.text2)}</p>
                <b>{lines(d.bold)}</b>
              </div>
            </div>
            <div className={styles.authorityStats}>
              {items(d.authorityStats, AUTHORITY_STATS, ["label","value","copy"]).map((item) => (
                <article className={styles.authorityCard} key={item.label}>
                  <b className={styles.authorityValue}>{item.value}</b>
                  <span className={styles.authorityLabel}>{item.label}</span>
                  <p>{item.copy}</p>
                </article>
              ))}
            </div>
          </section>
        </div>
  ),
  "vyapar-testimonial": (d, ctx) => (
    <div className={`csp-in ${styles.contentWrap}`}>
          <section className={styles.testimonial} id="vyapar-testimonial">
            <SectionLabel number="10">{lines(d.text)}</SectionLabel>
            <h2>{lines(d.heading)}</h2>
            <div className={styles.testimonialGrid}>
              <blockquote className={styles.testimonialQuote}>
                <p>{lines(d.text2)}</p>
                <footer>
                  <b>{lines(d.bold)}</b>
                  <span>{lines(d.text3)}</span>
                </footer>
              </blockquote>
              <img
                className={styles.testimonialPortrait}
                src={d.image}
                alt={d.imageAlt}
                loading="lazy"
              />
            </div>
          </section>
        </div>
  ),
  "section-12": (d, ctx) => (
    <div className={`csp-in ${styles.contentWrap}`}>
          <section className="csp-more" id="vyapar-more">
            <div className="csp-more-head">
              <h2 className="csp-more-h">{lines(d.heading)}</h2>
              <a className="csp-more-cta csp-more-cta--desktop" href={d.link}>
                  <span className="csp-more-cta-label">{lines(d.label)}</span>
                  <span className="csp-more-cta-i" aria-hidden="true">
                    <svg viewBox="0 0 40 40" aria-hidden="true">
                      <path fill="var(--violet)" d="M0 0 H40 V40 H26.667 V26.667 H13.333 V13.333 H0 Z" />
                    </svg>
                  </span>
                </a>
            </div>
            <DeepDiveCards embed exclude={ctx.path} dives={ctx.dives} />
          <div className="csp-more-ctaMobile">
            <a className="csp-more-cta csp-more-cta--mobile" href={d.link2}>
              <span className="csp-more-cta-label">{lines(d.label2)}</span>
              <span className="csp-more-cta-i" aria-hidden="true">
                <svg viewBox="0 0 40 40" aria-hidden="true">
                  <path fill="var(--violet)" d="M0 0 H40 V40 H26.667 V26.667 H13.333 V13.333 H0 Z" />
                </svg>
              </span>
            </a>
          </div>
          </section>
        </div>
  ),
};
