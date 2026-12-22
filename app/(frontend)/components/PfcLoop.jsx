"use client";

import { useEffect, useRef, useState } from "react";

// Performance Creatives, "How It Works": four steps on a loop, the caption on
// the left and one scene on the right that the steps rearrange (CSS moves the
// pieces). Only step 02's copy is from the design: 01, 03 and 04 are drafts
// to confirm
const STEPS = [
  {
    title: "Make Creatives",
    kicker: "One script, three hooks",
    body: "Our writers and editors turn each hypothesis into a script, then cut it with three different hooks.",
    foot: "Same body, a different hook on each",
    batch: "Batch 01 \u00B7 in edit",
  },
  {
    title: "Buy Media",
    kicker: "Live on Meta and Google",
    body: "Our buyers put every ad live with an equal budget, and each test is set up to answer one question.",
    link: { label: "Explore Media Buying", href: "/services/media-buying" },
    foot: "Equal budget per variant, so the read is fair",
    batch: "Batch 01 \u00B7 live",
  },
  {
    title: "Analyse Data",
    kicker: "Every part of the ad, read",
    body: "We read each ad by hook, story, feature, trust signal and CTA, so we know what won and why.",
    foot: "One hook pulls ahead",
    batch: "Batch 01 \u00B7 results in",
  },
  {
    title: "Improve Creatives",
    kicker: "The winner becomes the brief",
    body: "The winning hook goes back to our editors, who build the next batch on top of it.",
    foot: "The winning hook opens the next batch",
    batch: "Batch 02 \u00B7 in edit",
  },
];

const STREAM = "https://customer-np97ccync4jeshuk.cloudflarestream.com";
const still = (id, t) => `${STREAM}/${id}/thumbnails/thumbnail.jpg?time=${t}s&height=300`;
const CARDS = [
  "/services/pc-ugc.webp",
  "/selected/away.webp",
  "/services/pc-live.webp",
  still("eee4958ae733d09721531e8d5884f5ef", 2),
  "/services/pfc-podcast.webp",
  still("f3e6e8c48d59541d586c9e99eecd047d", 6),
];
const CX = [178, 372, 566]; // the three hooks
const W = 72, H = 130, Y = 222;
const SCORE = [34, 128, 52]; // step 03's bars, in px
const NEW_X = [372, 470, 568]; // step 04's fresh variants

const STEP_MS = 5200;

function Step() {
  return (
    <svg viewBox="10 10 20 20" aria-hidden="true">
      <path d="M10 10 H30 V30 H23.333 V23.333 H16.667 V16.667 H10 Z" />
    </svg>
  );
}

function Shot({ src, tag }) {
  return (
    <>
      <svg width={W} height={H}>
        <image href={src} width={W} height={H} preserveAspectRatio="xMidYMin slice" />
      </svg>
      <g className={`pfl-tag pfl-tag--${tag.toLowerCase()}`} transform="translate(4 4)">
        <rect width={tag === "Live" ? 34 : 30} height="15" fill="#F5F978" />
        {tag === "Live" && <rect x="5" y="5.5" width="4" height="4" fill="#121212" />}
        <text x={tag === "Live" ? 12 : 5} y="11" fontSize="9" fontWeight="700">{tag}</text>
      </g>
    </>
  );
}

export default function PfcLoop() {
  const [step, setStep] = useState(1);
  const [seen, setSeen] = useState(false);
  const [moved, setMoved] = useState(false);
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (!el || !("IntersectionObserver" in window)) return;
    // reduced motion keeps the still from the design; the list below the
    // film carries all four steps
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => {
      setSeen(e.isIntersecting);
      if (e.isIntersecting) setMoved((m) => m || (setStep(0), true));
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!seen) return;
    const t = setTimeout(() => setStep((step + 1) % STEPS.length), STEP_MS);
    return () => clearTimeout(t);
  }, [seen, step]);

  const s = STEPS[step];
  return (
    <>
      <div className={`bc-film2 pfl pfl--${step + 1}`} ref={root} data-rv="" style={{ "--d": 240 }}>
        <div className="bc-filmCap">
          <div className={`bc-capIn${moved ? " inn" : ""}`} key={step}>
            <span className="bc-capN">{`0${step + 1}`}</span>
            <h3>{s.title}</h3>
            <p className="bc-capK">{s.kicker}</p>
            <p className="pfl-body">{s.body}</p>
            {s.link && (
              <a className="pfl-link" href={s.link.href}>
                {s.link.label} <Step />
              </a>
            )}
          </div>
        </div>

        <div className="bc-filmScene">
          <svg viewBox="0 0 800 520" aria-hidden="true">
            <defs>
              <pattern id="pfl-dots" width="20" height="20" patternUnits="userSpaceOnUse">
                <rect width="3" height="3" fill="#EBEBEF" />
              </pattern>
            </defs>
            <rect width="800" height="520" fill="url(#pfl-dots)" />

            <g className="pfl-chans" fontSize="13" fontWeight="600" textAnchor="middle">
              {[["Meta", 330, 56], ["Google", 418, 72]].map(([n, x, w]) => (
                <g key={n} transform={`translate(${x} 124)`}>
                  <rect x={-w / 2} y="-15" width={w} height="30" fill="#fff" stroke="#121212" strokeWidth="1.5" />
                  <text y="4.5">{n}</text>
                </g>
              ))}
            </g>

            {CX.map((cx, h) => (
              <g key={cx} className={`pfl-hook pfl-hook--${h + 1}`}>
                <g className="pfl-head" transform={`translate(${cx} 190)`} fontSize="13" fontWeight="600" textAnchor="middle">
                  <g className="pfl-headIn">
                    <rect x="-37" y="-15" width="74" height="30" fill="#fff" stroke="#DADADA" />
                    <text y="4.5">{`Hook ${h + 1}`}</text>
                  </g>
                </g>
                {[0, 1].map((k) => (
                  <g key={k} className={`pfl-slot pfl-slot--${k + 1}`} style={{ "--cx": cx }} transform={`translate(${cx + (k ? 5 : -W - 5)} ${Y})`}>
                    <g className="pfl-card" style={{ "--k": h * 2 + k }}>
                      <Shot src={CARDS[h * 2 + k]} tag="Live" />
                    </g>
                  </g>
                ))}
                <g className="pfl-q" transform={`translate(${cx} 392)`}>
                  <rect x="-13" y="-13" width="26" height="26" fill="#121212" />
                  <text y="5" fontSize="14" fontWeight="700" textAnchor="middle" fill="#fff">?</text>
                </g>
                <g className="pfl-score" style={{ "--cx": cx }} transform={`translate(${cx - 77} 372)`}>
                  <g className="pfl-track">
                    <rect width="154" height="14" fill="#E4E3EA" />
                    <rect className="pfl-bar" width={SCORE[h]} height="14" fill={h === 1 ? "#715BE4" : "#C4BFDC"} />
                  </g>
                  {h === 1 && (
                    <g className="pfl-wins" transform="translate(37 24)">
                      <rect width="80" height="24" fill="#F5F978" />
                      <text x="40" y="16" fontSize="12" fontWeight="600" textAnchor="middle">Hook 2 wins</text>
                    </g>
                  )}
                </g>
              </g>
            ))}

            {/* step 04: the winning ad on the left, three new cuts of it */}
            <path className="pfl-line" d={`M250 ${Y + H / 2}H336`} stroke="#121212" strokeWidth="1.5" strokeDasharray="4 5" />
            {NEW_X.map((x, k) => (
              <g key={x} className={`pfl-fresh pfl-fresh--${k + 1}`} transform={`translate(${x - W / 2} ${Y})`}>
                <g className="pfl-new" style={{ "--k": k }}>
                  <Shot src={[CARDS[2], CARDS[0], CARDS[4]][k]} tag="New" />
                </g>
              </g>
            ))}

            <text className="pfl-foot" key={`f${step}`} x="372" y="466" fontSize="14" textAnchor="middle" fill="#6B6B76">{s.foot}</text>
            <g className="pfl-batch" transform="translate(6 476)" fontSize="13" fontWeight="600">
              <rect width="172" height="32" fill="#fff" stroke="#121212" strokeWidth="1.5" />
              <rect x="13" y="10.5" width="11" height="11" fill="#F5F978" stroke="#121212" />
              <text x="33" y="20.5">{s.batch}</text>
            </g>
          </svg>
        </div>
      </div>

      <ol className="bc-sr" aria-label="How it works">
        {STEPS.map((x) => (
          <li key={x.title}>{`${x.title}. ${x.kicker}. ${x.body}`}</li>
        ))}
      </ol>
    </>
  );
}
