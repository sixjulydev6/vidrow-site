// Case study design "visual-dub": the page's shell and its sections.
// Generated from app/(frontend)/case-study/visual-dub/page.js; every text, image,
// list and film in a section comes from the CMS (d), with today's content as
// the default (see ./content.js).
import { lines, items, films, texts, numOf } from "../../kit.jsx";
import Footer from "../../../components/Footer";
import SiteNav from "../../../components/SiteNav";
import CspSectionNav from "../../../components/CspSectionNav";
import { PlayFilm } from "../../../components/FilmLightbox";
import { DeepDiveCards } from "../../../components/CaseStudies";



// what VisualDub needed the campaign to do
const REQUIREMENTS = [
  "Increase the Outbound Conversion (emails/InMails)",
  "Establish and strengthen its position as a Global Brand",
  "Engage with and Generate high intent B2B Leads",
  "Explain its technology - highlighting the various use cases and its amazing technology",
];

// the two choices behind the ToFu films
const TOFU_POINTS = [
  "A premium and minimalist set was designed with the different personas to target the global audience. The cast with global resemblance was selected for global appeal.",
  "To engage a larger group of target audience, pain points chosen were not any persona-specific problem but something that is faced by a greater number of personas.",
];

// TODO: placeholder posters, frames from the "Don't Just Dub!" campaign films
// on Cloudflare Stream — swap in each ICP's own film when it arrives
const STREAM = "https://customer-np97ccync4jeshuk.cloudflarestream.com";
const ICPS = [
  { label: "An Influencer", video: "469c1ad832bc1c7343ef4d5b54f53ad5", time: "15s" },
  { label: "A Director", video: "2e7fc86428cb9466d0523671a37f2ec4", time: "3s" },
  { label: "A CTO", video: "5bd02c3a7ae53729c030574fecfbef32", time: "3s" },
];

// what the explainer film had to get right
const CARE = [
  {
    title: "Persona",
    desc: "3 Global Personas from different Industries were chosen combination of which creates an exhaustive set for all the feature use cases of VisualDub",
  },
  {
    title: "Ease and Convenience",
    desc: "The ease of using the platform for Lip Syncing was highlighted in the explainer video",
  },
  {
    title: "Global Identity",
    desc: "The Campaign positions VisualDub as a Global Tech entity based out of the USA. Creates an ease in trust for the global stakeholders",
  },
];

// TODO: placeholder posters for the launch films (same stills as the ICPs)
const LAUNCH_ICPS = [
  { video: "469c1ad832bc1c7343ef4d5b54f53ad5", time: "15s", alt: "Influencer film" },
  { video: "2e7fc86428cb9466d0523671a37f2ec4", time: "3s", alt: "Director film" },
  { video: "5bd02c3a7ae53729c030574fecfbef32", time: "3s", alt: "CTO film" },
];

// TODO: placeholder posters — the "Don't Just Dub!" client films on Cloudflare
// Stream; swap in the MoFu case-study films (and make them play) when they arrive
const MOFU = [
  { video: "94f6ce29c2968c1173c12c300dff400a", alt: "VisualDub case study film 1" },
  { video: "c180ee2f8b1949017e121c9d6db08353", alt: "VisualDub case study film 2" },
  { video: "c971c8572b030712374cfe12e02f2ea4", alt: "VisualDub case study film 3" },
  { video: "8124355290b768643da812671022beed", alt: "VisualDub case study film 4" },
  { video: "6d13affe10d12db0f8b56e4cc7483536", alt: "VisualDub case study film 5" },
  { video: "dc44bf8e719578e8ed1772c66a51e52d", alt: "VisualDub case study film 6" },
];

// the BoFu film: the tech explainer
const EXPLAINER = { video: "fc2d7031d1dc44fab202074f685e635d", time: "3s" };

// the side rail flips light-on-dark over the BoFu band
const DARK_SECTIONS = ["csp-sec-bofu"];

const SECTIONS = [
  { id: "csp-sec-hero", label: "VisualDub" },
  { id: "csp-sec-problem", label: "Problem Statement" },
  { id: "csp-sec-tofu", label: "ToFu Campaign" },
  { id: "csp-sec-creative", label: "Creative Solution" },
  { id: "csp-sec-launch", label: "First Campaign" },
  { id: "csp-sec-mofu", label: "MoFu Campaign" },
  { id: "csp-sec-bofu", label: "BoFu Campaign" },
  { id: "csp-sec-more", label: "More Stories" },
];

// the Vidrow step mark, for the co-brand plate in the banner's corner
function VidrowMark() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path fill="#0B0B0D" d="M0 0 H40 V40 H26.667 V26.667 H13.333 V13.333 H0 Z" />
    </svg>
  );
}

export function Shell({ children, rail }) {
  return (
    <>
    <main className="csp csp--vdub">
      <header className="hx-bar hx-bar--page">
        <SiteNav logoHref="/" />
      </header>
      <div className="hx-bar-gap" aria-hidden="true" />

      <CspSectionNav sections={rail} darkSectionIds={DARK_SECTIONS} />

      {children}
    </main>
    <Footer />
    </>
  );
}

export const render = {
  "hero": (d, ctx) => (
    <div className="csp-in" id="csp-sec-hero">
        <h1 className="cst-h">{lines(d.title)}</h1>

        <div className="cst-banner">
          <img fetchPriority="high"
            className="cst-bannerImg cst-bannerImg--full"
            src={d.image}
            alt={d.imageAlt}
          />
          <span className="cst-plate">
            <VidrowMark />
            <i aria-hidden="true" />
            <img className="cst-appLogo" src={d.image2} alt={d.imageAlt2} />
            <span className="cst-appName">{lines(d.name)}</span>
          </span>
        </div>

        <div className="cst-meta">
          <div className="csp-metaItem">
            <span className="csp-metaLabel">{lines(d.label)}</span>
            <span className="csp-metaValue">{lines(d.value)}</span>
          </div>
          <div className="csp-metaItem">
            <span className="csp-metaLabel">{lines(d.label2)}</span>
            <span className="csp-metaValue">{lines(d.value2)}</span>
          </div>
          <div className="csp-metaItem">
            <span className="csp-metaLabel">{lines(d.label3)}</span>
            <span className="csp-metaValue">{lines(d.value3)}</span>
          </div>
          <p className="cst-metaNote">{lines(d.text)}</p>
        </div>
      </div>
  ),
  "problem": (d, ctx) => (
    <div className="csp-in">
        <section className="cst-problem cst-problem--reqs" id="csp-sec-problem">
          <div className="cst-problemTop">
            <div>
              <div className="csp-eyebrow2">
                <span className="csp-eyebrow2-dot" aria-hidden="true" />
                <b>{lines(d.number)}</b>{lines(d.label)}</div>
              <h2 className="cst-secH">{lines(d.heading)}</h2>
            </div>
            <div className="cst-problemCopy">
              <p>{lines(d.text)}</p>
              <p>{lines(d.text2)}</p>
            </div>
          </div>

          <ol className="cst-reqs">
            {texts(d.requirements).map((r, i) => (
              <li className="cst-req" key={r}>
                <span className="cst-reqNum">{numOf(d.requirements?.[i], i)}</span>
                <p>{r}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
  ),
  "tofu": (d, ctx) => (
    <div className="csp-in">
        <section className="cvd-tofu" id="csp-sec-tofu">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="cst-secH">{lines(d.heading)}</h2>

          <div className="cvd-tofuRow">
            <ol className="cvd-points">
              {texts(d.tofuPoints).map((t, i) => (
                <li className="cvd-point" key={i}>
                  <span className="cst-reqNum">{numOf(d.tofuPoints?.[i], i)}</span>
                  <p>{t}</p>
                </li>
              ))}
            </ol>

            <div className="cvd-icps">
              <span className="cst-pmfCap cst-pmfCap--violet">{lines(d.caption)}</span>
              <div className="cvd-icpRow">
                {items(d.icps, ICPS, ["label","video","time"]).map((icp) => (
                  <figure className="cvd-icp" key={icp.label}>
                    <PlayFilm className="cvd-icpShot" video={icp.video} label={`${icp.label} film`}>
                      <img
                        src={`${STREAM}/${icp.video}/thumbnails/thumbnail.jpg?time=${icp.time}&height=600`}
                        alt={`Video still: ${icp.label}`}
                        loading="lazy"
                      />
                      <span className="cvd-play" aria-hidden="true" />
                    </PlayFilm>
                    <figcaption>{icp.label}</figcaption>
                  </figure>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
  ),
  "creative": (d, ctx) => (
    <div className="csp-in">
        <section className="cst-problem cst-problem--reqs cvd-creative" id="csp-sec-creative">
          <div className="cst-problemTop">
          <div>
            <div className="csp-eyebrow2">
              <span className="csp-eyebrow2-dot" aria-hidden="true" />
              <b>{lines(d.number)}</b>{lines(d.label)}</div>
            <h2 className="cst-secH">{lines(d.heading)}</h2>
          </div>
          <div className="cst-problemCopy">
            <p>{lines(d.text)}</p>
            <p>{lines(d.text2)}</p>
          </div>
          </div>

          <span className="cst-pmfCap cst-pmfCap--violet cvd-careCap">{lines(d.caption)}</span>
          <ol className="cvd-care">
            {items(d.care, CARE, ["title","desc"]).map((c, i) => (
              <li className="cvd-careItem" key={c.title}>
                <span className="cvd-careNum">{numOf(d.care?.[i], i)}</span>
                <h3 className="cvd-careTitle">{c.title}</h3>
                <p className="cvd-careDesc">{c.desc}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>
  ),
  "launch": (d, ctx) => (
    <div className="csp-in">
        <section className="cvd-launch" id="csp-sec-launch">
          <div className="csp-eyebrow2">
            <span className="csp-eyebrow2-dot" aria-hidden="true" />
            <b>{lines(d.number)}</b>{lines(d.label)}</div>
          <h2 className="cst-secH">{lines(d.heading)}</h2>
          <p className="cvd-launchCopy">{lines(d.text)}</p>

          <div className="cvd-media">
            <figure className="cvd-mediaItem">
              <div className="cvd-trio">
                {items(d.launchIcps, LAUNCH_ICPS, ["video","time","alt"]).map((v) => (
                  <PlayFilm className="cvd-icpShot cvd-shot" video={v.video} label={v.alt} key={v.alt}>
                    <img
                      src={`${STREAM}/${v.video}/thumbnails/thumbnail.jpg?time=${v.time}&height=600`}
                      alt={v.alt}
                      loading="lazy"
                    />
                    <span className="cvd-play" aria-hidden="true" />
                  </PlayFilm>
                ))}
              </div>
              <figcaption>{lines(d.caption)}</figcaption>
            </figure>

            <figure className="cvd-mediaItem">
              <span className="cvd-icpShot cvd-shot cvd-shot--wide">
                {/* TODO: placeholder — the campaign key art until the master film arrives */}
                <img src={d.image} alt={d.imageAlt} loading="lazy" />
              </span>
              <figcaption>{lines(d.caption2)}</figcaption>
            </figure>

            <figure className="cvd-mediaItem">
              <span className="cvd-icpShot cvd-shot cvd-shot--post">
                <img
                  src={d.image2}
                  alt={d.imageAlt2}
                  loading="lazy"
                />
              </span>
              <figcaption>{lines(d.caption3)}</figcaption>
            </figure>
          </div>
        </section>
      </div>
  ),
  "mofu": (d, ctx) => (
    <div className="csp-in">
        <section className="cvd-mofu" id="csp-sec-mofu">
          <div className="cst-problemTop">
            <div>
              <div className="csp-eyebrow2">
                <span className="csp-eyebrow2-dot" aria-hidden="true" />
                <b>{lines(d.number)}</b>{lines(d.label)}</div>
              <h2 className="cst-secH">{lines(d.heading)}</h2>
            </div>
            <p className="cst-problemCopy cvd-mofuCopy">{lines(d.text)}</p>
          </div>

          <span className="cst-pmfCap cvd-mofuCap">{lines(d.caption)}</span>
          <div className="cvd-mofuGrid">
            {films(d.mofu).filter((f) => f.video).map((v) => (
              <PlayFilm className="cvd-icpShot cvd-mofuShot" video={v.video} label={v.alt} key={v.video}>
                <img
                  src={`${STREAM}/${v.video}/thumbnails/thumbnail.jpg?time=3s&height=600`}
                  alt={v.alt}
                  loading="lazy"
                />
                <span className="cvd-play" aria-hidden="true" />
              </PlayFilm>
            ))}
          </div>
        </section>
      </div>
  ),
  "bofu": (d, ctx) => (
    <div className="cst-outputBand">
        <div className="csp-in">
          <section className="cst-output cvd-bofu" id="csp-sec-bofu">
            <div className="csp-eyebrow2">
              <span className="csp-eyebrow2-dot" aria-hidden="true" />
              <b>{lines(d.number)}</b>{lines(d.label)}</div>
            <h2 className="cst-secH">{lines(d.heading)}</h2>

            <div className="cvd-bofuRow">
              <PlayFilm className="cvd-icpShot cvd-bofuShot" video={EXPLAINER.video} label="VisualDub tech explainer video">
                <img
                  src={`${STREAM}/${EXPLAINER.video}/thumbnails/thumbnail.jpg?time=${EXPLAINER.time}&height=720`}
                  alt={d.imageAlt}
                  loading="lazy"
                />
                <span className="cvd-play" aria-hidden="true" />
              </PlayFilm>

              <div className="cvd-bofuCopy">
                <p>{lines(d.text)}</p>
                <p>{lines(d.text2)}</p>
                <p className="cst-outNote cvd-bofuNote">{lines(d.text3)}</p>
              </div>
            </div>
          </section>
        </div>
      </div>
  ),
  "more": (d, ctx) => (
    <div className="csp-in">
        <section className="csp-more" id="csp-sec-more">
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
