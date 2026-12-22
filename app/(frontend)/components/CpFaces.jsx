"use client";

import { useEffect, useRef, useState } from "react";
import TagMark from "./TagMark";

/*
 * "Face Testing" on the Celebrity Performance page, as in the Celebrity
 * Performance design: five steps on the left advance every 4.5 s (a click
 * jumps to one), and one panel on the right narrows 600+ faces to one:
 * the network, the fit filter, the AI population survey, the AI video test
 * and the final face. The panel is 760 x 440 design px, scaled to its column;
 * everything in it moves from data-s. Faces stay anonymous (A to E).
 */

const STEPS = [
  {
    lead: "The network",
    title: "600+ Faces",
    body: "Mid-level film, TV and OTT faces your audience already trusts, at rates we\u2019ve negotiated hard.",
    get: "A network of 600+ faces at performance prices.",
  },
  {
    lead: "Category, audience, budget",
    title: "Fit Filter",
    body: "We filter the network for faces that suit your category, your audience and your budget.",
    get: "A shortlist that already fits your brand.",
  },
  {
    lead: "Proprietary",
    title: "AI Population Survey",
    body: "Our proprietary AI population survey scores every shortlisted face on trust, popularity and fit for your brand and category.",
    get: "The faces your audience is most likely to trust.",
  },
  {
    lead: "Low-scale tests",
    title: "AI Video Face Test",
    body: "AI videos of the top faces run as low-budget ads, so real viewers pick the winner before a single shoot day.",
    get: "Proof from live ads, before you pay for a shoot.",
  },
  {
    lead: "Signed and scripted",
    title: "One Final Face",
    body: "The winning face gets the contract: typically 5\u20136 ads with 1-year digital rights, from one shoot day.",
    get: "One face, chosen by data, ready to shoot.",
  },
];

const DUR = 4500;
// 60 anonymous faces; ten of them make the shortlist
const FIT = [2, 7, 15, 22, 26, 35, 40, 46, 53, 58];
const SURVEY = [
  { f: "A", w: [38, 44, 30] },
  { f: "B", w: [78, 70, 84], sl: true },
  { f: "C", w: [88, 80, 92], sl: true },
  { f: "D", w: [30, 52, 24] },
  { f: "E", w: [72, 64, 76], sl: true },
];
const TESTS = [
  { f: "B", w: 62 },
  { f: "C", w: 22, win: true },
  { f: "E", w: 48 },
];
const DEAL = ["5\u20136 ads", "1-year digital rights", "1 shoot day", "3 hooks a script"];
const IMG = "/services/celebrity-performance/";

export default function CpFaces() {
  const ref = useRef(null);
  const fitRef = useRef(null);
  const stageRef = useRef(null);
  const timer = useRef(0);
  const [onScreen, setOnScreen] = useState(false);
  const [step, setStep] = useState(0);
  const [run, setRun] = useState(0); // restarts the active step's bar
  const [get, setGet] = useState(STEPS[0].get);
  const [getOut, setGetOut] = useState(false);

  // the panel keeps its 760 x 440 design box, scaled to its column (phones
  // lay it out at full width instead, see the CSS)
  useEffect(() => {
    const frame = fitRef.current, stage = stageRef.current;
    if (!frame || !stage) return;
    const fit = () => stage.style.setProperty("--k", (frame.clientWidth / 760).toFixed(4));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(frame);
    return () => ro.disconnect();
  }, []);

  // steps advance every 4.5 s while the section is on screen
  useEffect(() => {
    clearTimeout(timer.current);
    if (!onScreen) return;
    timer.current = setTimeout(() => {
      setStep((s) => (s + 1) % STEPS.length);
      setRun((r) => r + 1);
    }, DUR);
    return () => clearTimeout(timer.current);
  }, [step, run, onScreen]);

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // "what you get" fades out, changes, and comes back
  useEffect(() => {
    const next = STEPS[step].get;
    if (next === get) return;
    setGetOut(true);
    const t = setTimeout(() => {
      setGet(next);
      setGetOut(false);
    }, 280);
    return () => clearTimeout(t);
  }, [step, get]);

  const pick = (i) => {
    setStep(i);
    setRun((r) => r + 1);
  };

  return (
    <div className="cpf-in" ref={ref}>
      <div className="mb-chHead">
        <div>
          <div className="ab-tagwrap" data-rv="">
            <span className="ab-tag">Face Testing</span>
            <TagMark />
          </div>
          <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
            We Don&rsquo;t Pick the Face. <br className="bc-br" />
            Your Audience Does.
          </h2>
        </div>
        <p className="mb-chSub" data-rv="" style={{ "--d": 160 }}>
          A proprietary AI population survey and low-budget AI video tests find the face that fits your brand and
          category, before anyone signs a contract.
        </p>
      </div>

      <div className="cpf-body">
        <ol className="smp-list cpf-list" data-rv="" style={{ "--d": 200 }}>
          {STEPS.map((st, i) => (
            <li key={st.title} className={i === step ? "is-open" : undefined}>
              <button type="button" onClick={() => pick(i)} aria-expanded={i === step}>
                <span className="smp-num">0{i + 1}</span>
                <span className="smp-lead">{st.lead}</span>
                <span className="smp-title">{st.title}</span>
              </button>
              <div className="smp-body">
                <p>{st.body}</p>
              </div>
              {i === step && onScreen && (
                <i className="cpft-bar" key={run} style={{ "--dur": `${DUR}ms` }} aria-hidden="true" />
              )}
            </li>
          ))}
        </ol>

        <div className="cpf-side cpft" data-rv="" style={{ "--d": 260 }}>
          <div className="cpft-fit" ref={fitRef}>
            <div className="cpft-st" ref={stageRef} data-s={step} aria-hidden="true">
              {/* 01 + 02: one grid of 60 faces; the fit filter dims most and lights the shortlist */}
              <div className="cpft-sc cpft-sc--net">
                <p className="cpft-lbl">
                  <span className="cpft-l0">Our network &middot; 600+ faces</span>
                  <span className="cpft-l1">Fit filter &middot; category, audience, budget</span>
                </p>
                <div className="cpft-grid">
                  {Array.from({ length: 60 }, (_, i) => (
                    <i key={i} className={`cpft-fa${FIT.includes(i) ? " is-fit" : ""}`} style={{ "--i": i }} />
                  ))}
                </div>
                <p className="cpft-tag">
                  <span className="cpft-t0">600+ faces, rates already negotiated</span>
                  <span className="cpft-t1">Shortlist: faces that fit your brand</span>
                </p>
              </div>

              {/* 03: survey */}
              <div className="cpft-sc cpft-sc--sv">
                <p className="cpft-lbl">AI population survey &middot; your brand and category</p>
                <div className="cpft-sv">
                  <span className="cpft-svHd">
                    <i />
                    <i>Trust</i>
                    <i>Popularity</i>
                    <i>Category fit</i>
                    <i />
                  </span>
                  {SURVEY.map((r, k) => (
                    <span className={`cpft-svR${r.sl ? " is-sl" : ""}`} style={{ "--r": k }} key={r.f}>
                      <b className="cpft-fa">{r.f}</b>
                      {r.w.map((w, j) => (
                        <i style={{ "--w": `${w}%` }} key={j} />
                      ))}
                      <em>{r.sl ? "Shortlist" : ""}</em>
                    </span>
                  ))}
                </div>
              </div>

              {/* 04: AI video test, three faces live as low-budget ads */}
              <div className="cpft-sc cpft-sc--vt">
                <p className="cpft-lbl">AI video test &middot; low budget, live on Meta</p>
                <div className="cpft-vt">
                  {TESTS.map((c, k) => (
                    <span className={`cpft-vtC${c.win ? " is-win" : ""}`} style={{ "--c": k }} key={c.f}>
                      <span className={`cpft-vtAd${c.win ? " has-ph" : ""}`}>
                        {c.win && <img src={`${IMG}face-c.webp`} alt="" loading="lazy" />}
                        <em>AI ad</em>
                        <b>Face {c.f}</b>
                      </span>
                      <span className="cpft-vtK">Cost per result</span>
                      <i className="cpft-vtBar" style={{ "--w": `${c.w}%` }} />
                      <span className="cpft-vtS">{c.win ? "Winner" : "Tested"}</span>
                    </span>
                  ))}
                </div>
                <p className="cpft-vtNote">Lower is better. Real viewers, real clicks, no shoot day yet.</p>
              </div>

              {/* 05: one final face, signed and scripted */}
              <div className="cpft-sc cpft-sc--fin">
                <div className="cpft-fin">
                  <span className="cpft-finFace has-ph">
                    <img src={`${IMG}face-c-final.webp`} alt="" loading="lazy" />
                    <em>Your face</em>
                    <b>Face C</b>
                  </span>
                  <span className="cpft-finB">
                    <b>Signed and Scripted.</b>
                    <span className="cpft-finCh">
                      {DEAL.map((d, k) => (
                        <i style={{ "--t": k }} key={d}>
                          {d}
                        </i>
                      ))}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <p className="cpf-get">
            <span>What you get</span>
            <b className={getOut ? "is-out" : undefined}>{get}</b>
          </p>
        </div>
      </div>
    </div>
  );
}
