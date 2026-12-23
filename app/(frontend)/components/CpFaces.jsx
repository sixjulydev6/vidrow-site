"use client";

import { useEffect, useRef, useState } from "react";
import TagMark from "./TagMark";
import { w, list, row } from "./copy.js";
import { lines } from "../designs/kit.jsx";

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

export default function CpFaces({ d = {} }) {
  // the words, from the CMS where given (the panel's scenes stay five)
  const steps = STEPS.map((st, i) => row(d.steps, i, st));
  const cols = list(d.surveyCols, ["Trust", "Popularity", "Category fit"]);
  const deal = list(d.deal, DEAL);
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
      setStep((s) => (s + 1) % steps.length);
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
    const next = steps[step].get;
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
            <span className="ab-tag">{w(d.label, "Face Testing")}</span>
            <TagMark />
          </div>
          <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
            {lines(w(d.heading, "We Don’t Pick the Face.\nYour Audience Does."), "bc-br")}
          </h2>
        </div>
        <p className="mb-chSub" data-rv="" style={{ "--d": 160 }}>
          {w(d.text, "A proprietary AI population survey and low-budget AI video tests find the face that fits your brand and category, before anyone signs a contract.")}
        </p>
      </div>

      <div className="cpf-body">
        <ol className="smp-list cpf-list" data-rv="" style={{ "--d": 200 }}>
          {steps.map((st, i) => (
            <li key={i} className={i === step ? "is-open" : undefined}>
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
                  <span className="cpft-l0">{w(d.netLabel, "Our network · 600+ faces")}</span>
                  <span className="cpft-l1">{w(d.fitLabel, "Fit filter · category, audience, budget")}</span>
                </p>
                <div className="cpft-grid">
                  {Array.from({ length: 60 }, (_, i) => (
                    <i key={i} className={`cpft-fa${FIT.includes(i) ? " is-fit" : ""}`} style={{ "--i": i }} />
                  ))}
                </div>
                <p className="cpft-tag">
                  <span className="cpft-t0">{w(d.netTag, "600+ faces, rates already negotiated")}</span>
                  <span className="cpft-t1">{w(d.fitTag, "Shortlist: faces that fit your brand")}</span>
                </p>
              </div>

              {/* 03: survey */}
              <div className="cpft-sc cpft-sc--sv">
                <p className="cpft-lbl">{w(d.surveyLabel, "AI population survey · your brand and category")}</p>
                <div className="cpft-sv">
                  <span className="cpft-svHd">
                    <i />
                    <i>{cols[0]}</i>
                    <i>{cols[1]}</i>
                    <i>{cols[2]}</i>
                    <i />
                  </span>
                  {SURVEY.map((r, k) => (
                    <span className={`cpft-svR${r.sl ? " is-sl" : ""}`} style={{ "--r": k }} key={r.f}>
                      <b className="cpft-fa">{r.f}</b>
                      {r.w.map((w, j) => (
                        <i style={{ "--w": `${w}%` }} key={j} />
                      ))}
                      <em>{r.sl ? w(d.shortlistWord, "Shortlist") : ""}</em>
                    </span>
                  ))}
                </div>
              </div>

              {/* 04: AI video test, three faces live as low-budget ads */}
              <div className="cpft-sc cpft-sc--vt">
                <p className="cpft-lbl">{w(d.testLabel, "AI video test · low budget, live on Meta")}</p>
                <div className="cpft-vt">
                  {TESTS.map((c, k) => (
                    <span className={`cpft-vtC${c.win ? " is-win" : ""}`} style={{ "--c": k }} key={c.f}>
                      <span className={`cpft-vtAd${c.win ? " has-ph" : ""}`}>
                        {c.win && <img src={`${IMG}face-c.webp`} alt="" loading="lazy" />}
                        <em>{w(d.adWord, "AI ad")}</em>
                        <b>{w(d.faceWord, "Face")} {c.f}</b>
                      </span>
                      <span className="cpft-vtK">{w(d.costLabel, "Cost per result")}</span>
                      <i className="cpft-vtBar" style={{ "--w": `${c.w}%` }} />
                      <span className="cpft-vtS">{c.win ? w(d.winnerWord, "Winner") : w(d.testedWord, "Tested")}</span>
                    </span>
                  ))}
                </div>
                <p className="cpft-vtNote">{w(d.testNote, "Lower is better. Real viewers, real clicks, no shoot day yet.")}</p>
              </div>

              {/* 05: one final face, signed and scripted */}
              <div className="cpft-sc cpft-sc--fin">
                <div className="cpft-fin">
                  <span className="cpft-finFace has-ph">
                    <img src={`${IMG}face-c-final.webp`} alt="" loading="lazy" />
                    <em>{w(d.finalLabel, "Your face")}</em>
                    <b>{w(d.finalName, "Face C")}</b>
                  </span>
                  <span className="cpft-finB">
                    <b>{w(d.signedTitle, "Signed and Scripted.")}</b>
                    <span className="cpft-finCh">
                      {deal.map((x, k) => (
                        <i style={{ "--t": k }} key={k}>
                          {x}
                        </i>
                      ))}
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </div>
          <p className="cpf-get">
            <span>{w(d.getLabel, "What you get")}</span>
            <b className={getOut ? "is-out" : undefined}>{get}</b>
          </p>
        </div>
      </div>
    </div>
  );
}
