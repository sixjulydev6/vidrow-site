import SiteNav from "../../components/SiteNav";
import Footer from "../../components/Footer";
import TagMark from "../../components/TagMark";
import BcMotion from "../../components/BcMotion";
import SmTravel from "../../components/SmTravel";
import SmPages from "../../components/SmPages";
import SmWork from "../../components/SmWork";

export const metadata = {
  title: "Social Media Marketing | Vidrow",
  description:
    "Vidrow takes a celebrity or founder launch and spreads it through creators, meme pages and X, then runs the pages that keep people coming back.",
};

const STREAM = "https://customer-np97ccync4jeshuk.cloudflarestream.com";
// a still from a vertical film, whole
const tallStill = (id, time) => `${STREAM}/${id}/thumbnails/thumbnail.jpg?time=${time}s&height=720`;

// every logo is drawn at the same height; `size` evens out the ones whose
// letters fill more or less of their box (as on the work page)
const BRANDS = [
  { name: "Away", logo: "/partnership/away.svg" },
  { name: "Helium", logo: "/partnership/helium.svg", size: 1.05 },
  { name: "ApnaMart", logo: "/logos/apnamart-wordmark.svg?v=2", size: 0.56 },
  { name: "Housie", logo: "/partnership/housie.svg", size: 0.86 },
  { name: "PlatinumRx", logo: "/partnership/platinumRx.svg", size: 1.1 },
  { name: "Masai", logo: "/partnership/MASAI.svg", size: 1.08 },
  { name: "Jar", logo: "/partnership/jar.svg" },
  { name: "GoodScore", logo: "/partnership/goodscore.svg", size: 0.8 },
]

// the hero wall, as in the Figma frame: three columns of posts, cut off by a
// fade at the bottom. `r` is each card's width / height; `kind: "text"` is a
// written post (no picture). The order is the load order, row by row.
const WALL = [
  [
    { label: "Launch film", src: tallStill("770d9353aef765fb940c94210897fdf8", 12), alt: "Anupam Kher in PlatinumRx's launch film", r: 0.573, i: 0 },
    { label: "Meme page", src: "/selected/soc-sharechat-hpf-live-clean.webp", alt: "A ShareChat HPF Live post", r: 0.573, i: 3 },
  ],
  [
    { label: "Founder reel", src: "/selected/soc-helium-social.webp", alt: "A reel from Helium's Instagram page", r: 0.742, i: 1 },
    { label: "Reaction video", src: "/selected/soc-apnamart-social.webp", alt: "A creator reel for ApnaMart", r: 0.562, i: 4 },
    { kind: "text", platform: "linkedin", r: 0.75, i: 6 },
  ],
  [
    { label: "UGC page", src: tallStill("d4447351c3ae60b101dfb1bdbeb8420a", 3), alt: "A travel creator's film for Away", r: 0.634, i: 2 },
    { label: "Meme page", src: "/selected/soc-fashion-factory-cgi.webp", alt: "A CGI post for Reliance Fashion Factory", r: 0.562, i: 5 },
    { kind: "blank", r: 0.75, i: 7 },
  ],
];

// the three figures under the brands. TODO: real numbers from the team
// (the Figma frame still has placeholders)
const STATS = [
  {
    title: "Impressions in a Single Launch",
    value: "28M+",
    note: "Our high-water mark for one launch",
    corner: { w: 2, h: 2, cells: [[1, 0], [0, 1], [1, 1]] },
  },
  {
    title: "Creators and Pages in Our Network",
    value: "80,000+",
    note: "Creators, meme pages, infotainment and city pages",
    corner: { w: 3, h: 2, cells: [[1, 0], [0, 1], [1, 1], [2, 1]] },
    raised: true,
  },
  {
    title: "Average Follower Growth",
    value: "70K",
    note: "In 3 months, across the pages we run",
    corner: { w: 2, h: 2, cells: [[1, 0], [0, 1], [1, 1]] },
  },
];

// "What We Do": the three services, as cards like the Media Buying channels
const SERVICES = [
  {
    name: ["Launch", "Amplification"],
    surfaces: "Celebrity and founder launches \u00b7 Instagram and X",
    points: [
      "Teasers and behind the scenes before the drop",
      "The hero film posted as a collab",
      "Meme pages, infotainment pages and city pages carry it",
      "Creators react, remix and debate it",
    ],
    corner: { w: 3, h: 2, cells: [[1, 0], [0, 1], [1, 1], [2, 1]] },
  },
  {
    name: ["Always-On", "Pages"],
    surfaces: "Instagram, X and LinkedIn \u00b7 Every week",
    points: [
      "Founder reels as an episodic series",
      "Creator collabs every month",
      "Carousels, stories and moment marketing",
      "A grid that looks like your brand",
    ],
    corner: { w: 2, h: 2, cells: [[0, 0], [1, 0], [0, 1], [1, 1]] },
  },
  {
    name: ["Creator", "Programs"],
    surfaces: "Creators who start conversations",
    points: [
      "A narrative written for each creator",
      "Some back the product, some question it, so people talk",
      "Creator events, offline",
      "Picked from our in-house directory of creators by niche",
    ],
    corner: { w: 3, h: 2, cells: [[0, 0], [0, 1], [1, 1], [2, 1]] },
  },
];

// "Our Theory": the mix we plan for a creator launch, one card a platform
const THEORY = [
  {
    key: "backs",
    label: "Backs it",
    gets: "Gets seen",
    name: "Instagram",
    kicker: "Reach and culture",
    body: "Reels, collabs, meme pages and city pages. Where a launch gets seen.",
  },
  {
    key: "questions",
    label: "Questions it",
    gets: "Gets shared",
    name: "X",
    kicker: "Conversation",
    body: "Creator narratives, threads and debate. Where a launch gets argued about.",
  },
  {
    key: "founder",
    label: "Founder posts",
    gets: "Gets trusted",
    name: "LinkedIn",
    kicker: "Credibility",
    body: "Founder posts in the founder\u2019s voice. Where a launch gets trusted.",
  },
];

const HEART = "M12 20s-6.6-4-8.4-8C2.3 9 4.2 6 7.2 6c1.9 0 3.2 1 4.8 2.7C13.6 7 14.9 6 16.8 6c3 0 4.9 3 3.6 6-1.8 4-8.4 8-8.4 8z";

function TheoryArt({ kind }) {
  if (kind === "backs")
    return (
      <span className="smy-hearts">
        {Array.from({ length: 7 }, (_, i) => (
          <i key={i} style={{ "--k": i }}>
            <svg viewBox="0 0 24 24"><path d={HEART} /></svg>
          </i>
        ))}
      </span>
    );
  if (kind === "questions")
    return (
      <span className="smy-qs">
        {[0, 1, 2].map((i) => (
          <i key={i} style={{ "--k": i }}>?</i>
        ))}
        <svg className="smy-fan" viewBox="0 0 150 40" preserveAspectRatio="none">
          <path className="smy-fanIn" d="M0 20H40" pathLength="1" />
          <path className="smy-fanOut" d="M70 20C95 20 100 4 140 4M70 20C95 20 100 12 140 12M70 20H140M70 20C95 20 100 28 140 28M70 20C95 20 100 36 140 36" pathLength="1" />
          {[4, 12, 20, 28, 36].map((y) => (
            <circle key={y} cx="142" cy={y} r="2.6" />
          ))}
        </svg>
        <b className="smy-bubble">&bull;&bull;&bull;</b>
      </span>
    );
  return (
    <span className="smy-post">
      <span className="smy-postLogo">
        <svg viewBox="0 0 40 40"><path d="M0 0 H40 V40 H26.667 V26.667 H13.333 V13.333 H0 Z" /></svg>
      </span>
      <span className="smy-postLines"><i /><i /></span>
    </span>
  );
}

function GetsIcon({ kind }) {
  if (kind === "backs")
    return (
      <svg viewBox="0 0 24 24"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="3" fill="currentColor" /></svg>
    );
  if (kind === "questions")
    return <svg viewBox="0 0 24 24"><path d="M21 3 3 10.5l7 2.5 2.5 7L21 3zM10 13l5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></svg>;
  return <svg viewBox="0 0 24 24"><path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" strokeWidth="2.6" /></svg>;
}

function PlatformIcon({ name }) {
  if (name === "Instagram")
    return (
      <svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" /><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" /></svg>
    );
  if (name === "X")
    return <svg viewBox="0 0 24 24"><path fill="currentColor" d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z" /></svg>;
  return (
    <svg viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="2.5" fill="currentColor" /><path fill="#151515" d="M6.5 9.5h2.4V17H6.5zM7.7 5.8a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8zM10.4 9.5h2.3v1h.1c.3-.6 1.1-1.2 2.3-1.2 2.4 0 2.9 1.6 2.9 3.7V17h-2.4v-3.5c0-.8 0-1.9-1.2-1.9s-1.4.9-1.4 1.8V17h-2.4z" /></svg>
  );
}

// "True Integration": the three services that add up to one message
const TEAM = [
  { name: ["Brand", "Campaigns"], note: "We make the film", href: "/services/brand-campaigns" },
  { name: ["Social", "Media"], note: "We take it into the feed", ink: true },
  { name: ["Media", "Buying"], note: "We put spend behind what works", href: "/services/media-buying" },
];

function Step() {
  return (
    <svg viewBox="10 10 20 20" aria-hidden="true">
      <path d="M10 10 H30 V30 H23.333 V23.333 H16.667 V16.667 H10 Z" />
    </svg>
  );
}

function Corner({ corner }) {
  return (
    <svg
      className="bc-corner"
      aria-hidden="true"
      viewBox={`0 0 ${corner.w} ${corner.h}`}
      style={{ width: `calc(${corner.w} * var(--bc-u))` }}
      shapeRendering="crispEdges"
    >
      {corner.cells.map(([c, r], k) => (
        <rect key={`${c}-${r}`} x={c} y={r} width="1.01" height="1.01" style={{ "--k": k, "--cx": corner.w - 1 - c }} />
      ))}
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.3" cy="6.7" r="1.2" fill="currentColor" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="3" fill="#0A66C2" />
      <path fill="#fff" d="M6.5 9.5h2.4V17H6.5zM7.7 5.8a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8zM10.4 9.5h2.3v1h.1c.3-.6 1.1-1.2 2.3-1.2 2.4 0 2.9 1.6 2.9 3.7V17h-2.4v-3.5c0-.8 0-1.9-1.2-1.9s-1.4.9-1.4 1.8V17h-2.4z" />
    </svg>
  );
}

function Badge({ linkedin }) {
  return (
    <span className="sm-badge">
      {linkedin ? <LinkedInIcon /> : <InstagramIcon />}
      {linkedin ? "LinkedIn" : "Instagram"}
    </span>
  );
}

function Post({ post }) {
  const style = { "--r": post.r, "--i": post.i };
  if (post.kind === "text")
    return (
      <div className="sm-post sm-post--text" style={style} aria-hidden="true">
        <Badge linkedin />
        <span className="sm-lines">
          <i /><i /><i />
        </span>
      </div>
    );
  if (post.kind === "blank") return <div className="sm-post sm-post--blank" style={style} aria-hidden="true" />;
  return (
    <figure className="sm-post" style={style}>
      <img src={post.src} alt={post.alt} />
      <Badge linkedin={post.platform === "linkedin"} />
      <span className="sm-acts" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="sm-heart">
          <path d="M12 21s-7.5-4.6-9.5-9.1C1 8.5 3.2 5 6.6 5c2.1 0 3.6 1.2 5.4 3.1C13.8 6.2 15.3 5 17.4 5c3.4 0 5.6 3.5 4.1 6.9C19.5 16.4 12 21 12 21z" />
        </svg>
        <svg viewBox="0 0 24 24">
          <path d="M20 11.5a8 8 0 0 1-11.8 7L4 20l1.4-4A8 8 0 1 1 20 11.5z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
        <svg viewBox="0 0 24 24">
          <path d="M21 3 3 10.5l7 2.5 2.5 7L21 3zM10 13l5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        </svg>
      </span>
      <figcaption>{post.label}</figcaption>
    </figure>
  );
}

// the footer's closing pitch on this page
const FOOTER_CTA = {
  title: ["Your Next Launch", "Should Be the One", "People Share."],
  body: "Tell us what you\u2019re launching and when. We\u2019ll come back with a plan: the hero post, the pages, the creators and the waves.",
  primary: { label: "Plan your launch", href: "/contact" },
  secondary: { label: "See our work", href: "/work" },
};

export default function SocialMediaPage() {
  return (
    <>
      <header className="hx-bar hx-bar--page">
        <SiteNav logoHref="/" />
      </header>
      <div className="hx-bar-gap" aria-hidden="true" />

      <main className="bc sm">
        <section className="bc-hero">
          <div className="bc-heroIn sm-heroIn">
            <div className="bc-copy">
              <div className="ab-tagwrap">
                <span className="ab-tag">Social Media Marketing</span>
                <TagMark />
              </div>
              <h1 className="bc-h sm-h">
                Launches People Share. <br className="bc-br" />
                Pages People Follow.
              </h1>
              <p className="bc-sub sm-sub">
                We take a celebrity or founder launch and spread it through creators, meme pages and X. Then we run the
                pages that keep people coming back.
              </p>
              <div className="mb-ctas">
                <a className="csl-cta bc-cta mb-cta" href="/contact">
                  <span>Plan your launch</span>
                  <span className="csl-ctaIcon">
                    <Step />
                  </span>
                </a>
                <a className="csl-cta bc-cta mb-cta mb-cta--ghost" href="/work">
                  <span>See our work</span>
                  <span className="csl-ctaIcon">
                    <Step />
                  </span>
                </a>
              </div>
            </div>

            <div className="sm-wall">
              {WALL.map((col, c) => (
                <div className="sm-col" key={c}>
                  {col.map((post) => (
                    <Post key={post.i} post={post} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bc-brands sm-brands" aria-label="Brands we work with">
          <p className="bc-brandsLabel" data-rv="">Media and creative partner to 50+ startups, Seed to Series D</p>
          <div className="bc-marq" data-rv="" style={{ "--d": 100 }}>
            <ul className="bc-logos bc-marqTrack">
              {[0, 1, 2, 3].flatMap((run) =>
                BRANDS.map((b) => (
                  <li key={`${run}-${b.name}`} aria-hidden={run > 0 || undefined}>
                    <img src={b.logo} alt={run > 0 ? "" : b.name} loading="lazy" style={b.size ? { "--logo-size": b.size } : undefined} />
                  </li>
                ))
              )}
            </ul>
          </div>
        </section>

        <section className="sm-stats" aria-label="Social media in numbers">
          {STATS.map((s, i) => (
            <article
              className={`sm-stat${s.raised ? " sm-stat--raised" : ""}`}
              key={s.title}
              data-rv=""
              style={{ "--d": i * 90 }}
            >
              <h2>{s.title}</h2>
              <strong>{s.value}</strong>
              <p>{s.note}</p>
              <Corner corner={s.corner} />
            </article>
          ))}
        </section>

        <section className="bc-kinds mb-channels sm-what" id="what-we-do">
          <div className="mb-chHead">
            <div>
              <div className="ab-tagwrap" data-rv="">
                <span className="ab-tag">What We Do</span>
                <TagMark />
              </div>
              <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
                Launches, Pages and Creators. <br className="bc-br" />
                Made for the Feed.
              </h2>
            </div>
            <p className="mb-chSub" data-rv="" style={{ "--d": 160 }}>
              Three ways we make a brand part of the feed, <br className="bc-br" />
              not an interruption to it.
            </p>
          </div>

          <div className="bc-cards">
            {SERVICES.map((sv, i) => (
              <article className="bc-card mb-card sm-card" key={sv.name.join(" ")} data-rv="" style={{ "--d": i * 90 }}>
                <h3>
                  {sv.name[0]}
                  <br />
                  {sv.name[1]}
                </h3>
                <p className="mb-surfaces">{sv.surfaces}</p>
                <ul className="mb-points">
                  {sv.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <Corner corner={sv.corner} />
              </article>
            ))}
          </div>
        </section>

        <section className="mb-how sm-how" id="how-a-launch-travels">
          <SmTravel />
        </section>

        <section className="smy" id="our-theory">
          <div className="smy-in">
            <div className="ab-tagwrap" data-rv="">
              <span className="ab-tag">Our Theory</span>
              <TagMark />
            </div>
            <h2 className="smy-h" data-rv="" style={{ "--d": 80 }}>
              Praise Gets Seen. Debate Gets Shared.
            </h2>
            <p className="smy-sub" data-rv="" style={{ "--d": 160 }}>
              When creators launch something with us, most back it and a few question it. The questions start the
              conversation, and the conversation is what spreads.
            </p>
            <p className="smy-mix" data-rv="" style={{ "--d": 200 }}>The mix we plan for a creator launch</p>
            <div className="smy-cards">
              {THEORY.map((c, i) => (
                <article className={`smy-card smy-card--${c.key}`} key={c.key} data-rv="" style={{ "--d": 240 + i * 90 }}>
                  <div className="smy-art" aria-hidden="true">
                    <span className="smy-label">{c.label}</span>
                    <TheoryArt kind={c.key} />
                  </div>
                  <div className="smy-gets">
                    <span className="smy-getsIcon" aria-hidden="true"><GetsIcon kind={c.key} /></span>
                    {c.gets}
                  </div>
                  <div className="smy-foot">
                    <h3>
                      <span className="smy-pIcon" aria-hidden="true"><PlatformIcon name={c.name} /></span>
                      {c.name}
                    </h3>
                    <p className="smy-kicker">{c.kicker}</p>
                    <p>{c.body}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="smp" id="always-on-pages">
          <SmPages />
        </section>

        <section className="smw" id="our-work">
          <SmWork />
        </section>

        <section className="smi" id="true-integration">
          <div className="smi-in">
            <div className="ab-tagwrap" data-rv="">
              <span className="ab-tag">True Integration</span>
              <TagMark />
            </div>
            <h2 className="smi-h" data-rv="" style={{ "--d": 80 }}>
              One Team, From the Film to the Feed.
            </h2>
            <p className="smi-sub" data-rv="" style={{ "--d": 160 }}>
              We make the film, take it into the feed and put paid behind what&rsquo;s working. One plan, so your hero
              message stays the same everywhere.
            </p>
            <div className="smi-eq bc-eq" data-rv="">
              {TEAM.flatMap((b, i) => {
                const Box = b.href ? "a" : "div";
                return [
                  <Box className={`smi-box${b.ink ? " smi-box--ink" : ""}`} href={b.href} key={b.note}>
                    <h3>
                      {b.name[0]}
                      <br />
                      {b.name[1]}
                    </h3>
                    <TagMark />
                    <p>{b.note}</p>
                  </Box>,
                  <span className="smi-op" aria-hidden="true" key={`op${i}`}>
                    {i < 2 ? "+" : "="}
                  </span>,
                ];
              })}
              <div className="smi-box smi-box--acid">
                <h3>A Hero Message That Travels</h3>
                <p>Seen, shared and remembered</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <BcMotion />
      <Footer cta={FOOTER_CTA} />
    </>
  );
}
