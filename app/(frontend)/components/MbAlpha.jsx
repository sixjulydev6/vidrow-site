"use client";

import { useEffect, useRef } from "react";
import { row } from "./copy.js";
import { lines } from "../designs/kit.jsx";

// Media Buying, "Meet Alpha", ported from the Media Buying design: five steps
// on the left, one Alpha window on the right that plays them in turn (plan,
// launch, budget, report and ask, creative analysis). It advances on its own
// while on screen; picking a step jumps there and carries on from it.
const STEPS = [
  {
    who: "Expert",
    title: "Business strategy into campaign strategy",
    body: "Our media buyers turn your business goals and acquisition plan into a campaign plan: channels, audiences, budgets and the ads each one needs.",
  },
  {
    who: "Alpha",
    title: "Take ads live at scale",
    body: "Alpha launches every approved ad across channels, with the same structure, naming and tracking each time. No manual setup holding up a launch.",
  },
  {
    who: "Alpha",
    title: "Spend reallocation\nand creative analysis",
    body: "Alpha moves budget to the ads, audiences and channels bringing results, every day, instead of waiting for a weekly review, with full explanation to every step.",
  },
  {
    who: "Alpha",
    title: "Full-funnel reporting",
    body: "Impressions to installs to revenue in one live view. Ask Alpha anything about the account in plain English.",
  },
  {
    who: "Alpha",
    title: "Deep creative analysis",
    body: "Know what communications are working in which cohort. What should be your next batch of creatives and when would you need it.",
  },
];

const DUR = [5200, 5800, 5600, 9200, 6400];
const NAV_ON = [1, 2, 4, 0, 2]; // sidebar item lit in each step
const NAV = ["Dashboard", "Campaigns", "Creatives", "Search", "Leaderboard", "Alerts"];

const P = "/services/media-buying/";

// the Expert's cursor in step 01: [ms, x, y]
const CUR = [
  [0, 720, 504],
  [200, 448, 184],
  [950, 388, 270],
  [1700, 560, 354],
  [2600, 470, 444],
  [3700, 585, 444],
];

// step 03: the budget split, day by day (sample)
const BD = [
  [25, 25, 25, 25],
  [31, 22, 26, 21],
  [36, 18, 27, 19],
  [41, 14, 28, 17],
  [45, 11, 28, 16],
  [49, 8, 28, 15],
  [52, 6, 28, 14],
];

const LAUNCH = [
  {
    name: "Meta",
    rows: [
      { img: "face_b", code: "VID_META_01", t: 1200 },
      { img: "ugc", code: "VID_META_02", t: 1740 },
      { img: "offer", code: "VID_META_03", t: 2280 },
    ],
  },
  {
    name: "Google",
    rows: [
      { img: "brand", code: "VID_GGL_01", t: 1380 },
      { img: "ai", code: "VID_GGL_02", t: 1920 },
      { img: "anupam", code: "VID_GGL_03", t: 2460, pos: "50% 22%" },
    ],
  },
  {
    name: "TikTok",
    rows: [
      { img: "aiface", code: "VID_TT_01", t: 1560 },
      { img: "street", code: "VID_TT_02", t: 2100 },
      { img: "shop", code: "VID_TT_03", t: 2640 },
    ],
  },
];
const LIVE = LAUNCH.flatMap((c) => c.rows.map((r) => r.t + 320)).sort((a, b) => a - b);

const BUDGET = [
  { name: "Prospecting · Advantage+", ch: "Meta", why: "Running at ₹357 CPA" },
  { name: "Regional · Hindi", ch: "Meta", why: "Frequency hit 4.1, CTR fell 32%" },
  { name: "App campaigns", ch: "Google" },
  { name: "Spark Ads", ch: "TikTok" },
];

const CARDS = [
  { k: "Total spend", up: "↗ 12.4%", to: 3842610, cur: "₹", seed: 3, t: 150 },
  { k: "Total impressions", up: "↗ 9.8%", to: 24618300, seed: 8, t: 280 },
  { k: "Total clicks", up: "↗ 27.1%", to: 516980, seed: 14, t: 410 },
];
const inr = (n) => Math.round(n).toLocaleString("en-IN");

// sparklines: sample data, seeded so they never change between renders
function rng(s) {
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}
function spark(seed) {
  const R = rng(seed), n = 16, W = 200, H = 62, tot = [];
  let v = 0.55;
  for (let i = 0; i < n; i++) {
    v = Math.min(1, Math.max(0.25, v + (R() - 0.42) * 0.22));
    tot.push(v);
  }
  const line = (arr) => "M" + arr.map((y, i) => `${((i / (n - 1)) * W).toFixed(1)} ${(H - 4 - y * (H - 8)).toFixed(1)}`).join(" L");
  const meta = tot.map((t) => t * (0.7 + R() * 0.06));
  const goog = tot.map((t) => t * (0.26 + R() * 0.06));
  return [
    { d: line(goog), c: "#cfcbe0" },
    { d: line(meta), c: "#9482f0" },
    { d: line(tot), c: "#121212" },
  ];
}
const SPARKS = CARDS.map((c) => spark(c.seed));

// step 05: cohort x kind of ad. b = best kind for that cohort
const KINDS = [
  { img: "ugc", name: "UGC", t: 250 },
  { img: "ai", name: "AI ads", t: 360 },
  { img: "brand", name: "Brand ads", t: 470 },
  { img: "face_b", name: "Celeb", t: 580 },
];
const COHORTS = [
  { name: "Broad", w: [55, 86, 32, 60], t: 900, b: 1, ok: 1750 },
  { name: "Lookalike", w: [44, 30, 52, 92], t: 1320, b: 3, ok: 2170 },
  { name: "Regional · Hindi", w: [90, 48, 24, 40], t: 1740, b: 0, ok: 2590 },
];
const NEXT = [[3300, 3430], [3560, 3690], [], [3820]];

const t = (ms) => ({ "--t": ms });

export default function MbAlpha({ d = {} }) {
  // the five steps' words, from the CMS where given (each has its own scene)
  const steps = STEPS.map((st, i) => row(d.steps, i, st));
  const root = useRef(null);

  useEffect(() => {
    const box = root.current;
    if (!box) return;
    const $ = (s, el = box) => el.querySelector(s);
    const $$ = (s, el = box) => [...el.querySelectorAll(s)];
    const aw = $(".mba-aw"), fit = aw.parentNode, cur = $(".mba-cur");
    const items = $$(".mba-i"), scenes = $$(".mba-sc", aw), nav = $$(".mba-nav span", aw);
    const lnCount = $(".mba-lnCount"), bdDay = $(".mba-bdDay"), bdRows = $$(".mba-bd__r");
    const nums = $$(".mba-rc b[data-to]", aw);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let step = 0, timers = [], onScreen = false, ox = 0;

    // the window is laid out at 800 x 536 and scaled to its column; phones drop
    // the 170px sidebar (CSS), so the window is 630 wide and the cursor shifts
    const fitK = () => {
      ox = 800 - aw.offsetWidth;
      aw.style.setProperty("--k", (fit.clientWidth / aw.offsetWidth).toFixed(4));
    };
    const curTo = (x, y) => {
      cur.style.left = `${x - ox}px`;
      cur.style.top = `${y}px`;
    };
    fitK();
    const ro = new ResizeObserver(fitK);
    ro.observe(fit);

    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    const clear = () => {
      timers.forEach(clearTimeout);
      timers = [];
    };

    const setBud = (d) => {
      const v = BD[d];
      bdDay.textContent = `Day ${d + 1}`;
      bdRows.forEach((r, i) => {
        $("i", r).style.width = `${v[i]}%`;
        $(".mba-bd__pc", r).textContent = `${v[i]}%`;
        r.classList.toggle("win", d > 0 && i === 0);
        r.classList.toggle("lose", d > 2 && i === 1);
      });
    };
    const fmt = (el, p) => {
      el.textContent = (el.dataset.cur || "") + inr(+el.dataset.to * p);
    };
    const countUp = (el) => {
      let t0 = null;
      const tick = (now) => {
        if (step !== 3) return;
        if (!t0) t0 = now;
        const p = Math.min(1, (now - t0) / 1300);
        fmt(el, 1 - Math.pow(1 - p, 3));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const enter = (i, instant) => {
      const sc = scenes[i];
      if (i === 0) {
        cur.classList.add("is-on");
        if (instant) curTo(560, 354);
        else CUR.forEach((w) => later(() => curTo(w[1], w[2]), w[0]));
      }
      if (i === 1) {
        lnCount.textContent = instant ? LIVE.length : "0";
        if (!instant) LIVE.forEach((ms, k) => later(() => (lnCount.textContent = k + 1), ms));
      }
      if (i === 2) {
        setBud(instant ? 6 : 0);
        if (!instant) for (let d = 1; d < 7; d++) later(() => setBud(d), 600 + (d - 1) * 640);
      }
      if (i === 3) {
        if (instant) {
          nums.forEach((el) => fmt(el, 1));
          sc.classList.add("is-drawn");
        } else {
          nums.forEach((el) => {
            fmt(el, 0);
            countUp(el);
          });
          later(() => sc.classList.add("is-drawn"), 250);
        }
      }
    };

    const go = (i, instant) => {
      clear();
      step = i;
      aw.setAttribute("data-s", i);
      scenes.forEach((sc, k) => {
        if (k === i) {
          sc.classList.remove("is-play", "is-drawn");
          void sc.offsetWidth;
          sc.classList.add("is-act", "is-play");
        } else if (sc.classList.contains("is-act")) {
          sc.classList.remove("is-act");
          setTimeout(() => {
            if (!sc.classList.contains("is-act")) sc.classList.remove("is-play", "is-drawn");
          }, 480);
        }
      });
      if (i !== 0) cur.classList.remove("is-on");
      else if (!instant) curTo(720, 504);
      nav.forEach((n, k) => n.classList.toggle("on", k === NAV_ON[i]));
      items.forEach((it, k) => {
        it.classList.toggle("is-on", k === i);
        it.classList.remove("is-run");
        $(".mba-b", it).setAttribute("aria-expanded", k === i);
      });
      enter(i, instant);
      if (!instant) {
        void items[i].offsetWidth;
        items[i].classList.add("is-run");
        later(() => go((i + 1) % STEPS.length), DUR[i]);
      }
    };

    const offs = items.map((it, k) => {
      const b = $(".mba-b", it);
      const fn = () => go(k, reduce || !onScreen);
      b.addEventListener("click", fn);
      return () => b.removeEventListener("click", fn);
    });

    go(0, true);
    let io;
    if (!reduce) {
      io = new IntersectionObserver(
        ([e]) => {
          onScreen = e.isIntersecting;
          if (onScreen) go(step);
          else {
            clear();
            items.forEach((it) => it.classList.remove("is-run"));
          }
        },
        { threshold: 0.35 }
      );
      io.observe(box);
    }

    return () => {
      clear();
      ro.disconnect();
      io?.disconnect();
      offs.forEach((f) => f());
    };
  }, []);

  return (
    <div className="mba" ref={root}>
      <div className="mba-steps" data-rv="" style={{ "--d": 120 }}>
        <ol className="mba-list">
          {steps.map((s, i) => (
            <li key={i} className={`mba-i${i === 0 ? " is-on" : ""}`} style={{ "--dur": `${DUR[i]}ms` }}>
              <button className="mba-b" type="button" aria-expanded={i === 0}>
                <span className={`mba-n${i === 0 ? " mba-n--ex" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
                <span className="mba-who">{s.who}</span>
                <span className="mba-t">{lines(s.title)}</span>
              </button>
              <div className="mba-p">
                <div>
                  <p>{s.body}</p>
                </div>
              </div>
              <i className="mba-bar" aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>

      <div className="mba-fit" data-rv="" style={{ "--d": 200 }}>
        <div className="mba-aw" data-s="0" role="img" aria-label="Alpha, sample account">
          <div className="mba-awBar" aria-hidden="true">
            <span className="mba-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="mba-url">alpha.vidrow.co/dashboard</span>
            <span className="mba-live">Live</span>
          </div>
          <aside className="mba-side" aria-hidden="true">
            <div className="mba-logo">
              <span className="mba-mk">
                <i />
                <i />
                <i />
              </span>
              <b>Alpha</b>
            </div>
            <div className="mba-lbl">Manage client</div>
            <div className="mba-sel">Your Brand</div>
            <nav className="mba-nav">
              {NAV.map((n, k) => (
                <span key={n} className={k === NAV_ON[0] ? "on" : undefined}>
                  {n}
                </span>
              ))}
            </nav>
            <div className="mba-sync">Last synced 2:01 AM</div>
          </aside>

          <div className="mba-main" aria-hidden="true">
            {/* 01 · Expert: the campaign plan fills in */}
            <div className="mba-sc mba-sc--plan is-act is-play">
              <div className="mba-h">
                <b>Campaign plan</b>
              </div>
              <p className="mba-sub">Get the best of industry campaign structures.</p>
              <div className="mba-pl">
                <div className="mba-pl__r">
                  <span className="mba-pl__k">Channels</span>
                  <span>
                    <i className="mba-ch a" style={t(350)}>Meta</i>
                    <i className="mba-ch a" style={t(450)}>Google</i>
                    <i className="mba-ch a" style={t(550)}>TikTok</i>
                  </span>
                </div>
                <div className="mba-pl__r">
                  <span className="mba-pl__k">Audiences</span>
                  <span>
                    <i className="mba-ch a" style={t(1050)}>Broad</i>
                    <i className="mba-ch a" style={t(1150)}>Lookalike</i>
                  </span>
                </div>
                <div className="mba-pl__r">
                  <span className="mba-pl__k">Budgets</span>
                  <span className="mba-pl__bar">
                    <i style={{ "--w": "56%", "--t": 1750 }} />
                    <i style={{ "--w": "29%", "--t": 1900 }} />
                    <i style={{ "--w": "13%", "--t": 2050 }} />
                  </span>
                </div>
                <div className="mba-pl__r">
                  <span className="mba-pl__k">Ads</span>
                  <span className="mba-pl__ads">
                    {["face_b", "ugc", "ai", "brand"].map((im, k) => (
                      <span key={im} className="a" style={t(2550 + k * 100)}>
                        <img src={`${P}${im}.webp`} alt="" loading="lazy" />
                        <i className="mba-ok" style={t(3500 + k * 120)} />
                      </span>
                    ))}
                    <b className="mba-pl__ok a" style={t(4100)}>
                      Approved
                    </b>
                  </span>
                </div>
              </div>
            </div>

            {/* 02 · Alpha: every approved ad goes live on each channel, same naming */}
            <div className="mba-sc mba-sc--launch">
              <div className="mba-h">
                <b>Ads live</b>
                <span className="mba-dr">
                  <svg viewBox="0 0 87.3 78" aria-hidden="true">
                    <path d="m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z" fill="#0066da" />
                    <path d="m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z" fill="#00ac47" />
                    <path d="m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.5l5.85 11.5z" fill="#ea4335" />
                    <path d="m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z" fill="#00832d" />
                    <path d="m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z" fill="#2684fc" />
                    <path d="m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z" fill="#ffba00" />
                  </svg>
                  Upload from Drive
                  <svg className="mba-dr__c" viewBox="0 0 16 20">
                    <path d="M1 1L1 16L5 12L8 19L11 18L8 11L14 11Z" />
                  </svg>
                </span>
                <span className="mba-lnCount">0</span>
              </div>
              <p className="mba-sub">Upload creatives directly from Drive in one click.</p>
              <div className="mba-ln">
                {LAUNCH.map((c) => (
                  <div className="mba-ln__c" key={c.name}>
                    <h5>{c.name}</h5>
                    {c.rows.map((r) => (
                      <div className="mba-ln__r a" key={r.code} style={t(r.t)}>
                        <img src={`${P}${r.img}.webp`} alt="" loading="lazy" style={r.pos ? { objectPosition: r.pos } : undefined} />
                        <code>{r.code}</code>
                        <i className="mba-lv" style={t(r.t + 320)}>
                          Live
                        </i>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>

            {/* 03 · Alpha: budget moves to what is working, day by day */}
            <div className="mba-sc mba-sc--bud">
              <div className="mba-h">
                <b>Daily budget</b>
                <span className="mba-bdDay">Day 1</span>
              </div>
              <p className="mba-sub">Not just decision. A data backed explanation.</p>
              <div className="mba-bd">
                {BUDGET.map((r) => (
                  <div className="mba-bd__r" key={r.name}>
                    <span className="mba-bd__l">
                      <b>{r.name}</b>
                      <small>{r.ch}</small>
                    </span>
                    <span className="mba-bd__t">
                      <i />
                    </span>
                    <span className="mba-bd__pc">25%</span>
                    {r.why && <em className="mba-bd__why">{r.why}</em>}
                  </div>
                ))}
              </div>
            </div>

            {/* 04 · Alpha: the live dashboard, then ask it anything */}
            <div className="mba-sc mba-sc--rep">
              <div className="mba-rp">
                <div className="mba-rp__cards">
                  {CARDS.map((c, k) => (
                    <div className="mba-rc a" key={c.k} style={t(c.t)}>
                      <div className="mba-rc__h">
                        <span>{c.k}</span>
                        <em>{c.up}</em>
                      </div>
                      <b data-to={c.to} data-cur={c.cur}>
                        {(c.cur || "") + inr(c.to)}
                      </b>
                      <svg className="mba-spark" viewBox="0 0 200 62" preserveAspectRatio="none" aria-hidden="true">
                        {SPARKS[k].map((p, j) => (
                          <path key={j} pathLength="1" d={p.d} stroke={p.c} />
                        ))}
                      </svg>
                    </div>
                  ))}
                </div>
                <div className="mba-fn">
                  <span className="a" style={{ "--w": "100%", "--t": 900 }}>Impressions</span>
                  <span className="a" style={{ "--w": "74%", "--t": 1050 }}>Clicks</span>
                  <span className="a" style={{ "--w": "50%", "--t": 1200 }}>Installs</span>
                  <span className="a is-y" style={{ "--w": "30%", "--t": 1350 }}>Revenue</span>
                </div>
              </div>
              <div className="mba-ask">
                <span className="mba-ask__pill">Live account</span>
                <p className="mba-ask__q">Why did our CPA go up yesterday?</p>
                <span className="mba-ask__typing">
                  <i />
                  <i />
                  <i />
                </span>
                <p className="mba-ask__a">
                  <b>&ldquo;Regional · Hindi&rdquo;</b> is fatiguing. Frequency hit 4.1 and CTR fell 32%. Move its budget to{" "}
                  <b>&ldquo;Prospecting · Advantage+&rdquo;</b>, which is running at ₹357 CPA.
                </p>
                <div className="mba-ask__to">
                  <span>Connects to</span>
                  <i style={t(7000)}>Claude</i>
                  <i style={t(7120)}>ChatGPT</i>
                  <i style={t(7240)}>Claude Code</i>
                </div>
              </div>
            </div>

            {/* 05 · Alpha: which communication works for which cohort, then the next batch */}
            <div className="mba-sc mba-sc--ana">
              <div className="mba-h">
                <b>Creative analysis</b>
              </div>
              <div className="mba-an">
                <div className="mba-an__r mba-an__r--h">
                  <span />
                  {KINDS.map((k) => (
                    <span className="mba-an__k a" key={k.name} style={t(k.t)}>
                      <img src={`${P}${k.img}.webp`} alt="" loading="lazy" />
                      {k.name}
                    </span>
                  ))}
                </div>
                {COHORTS.map((c) => (
                  <div className="mba-an__r" key={c.name}>
                    <span className="mba-an__c">{c.name}</span>
                    {c.w.map((w, k) => (
                      <span className={`mba-an__t${k === c.b ? " is-b" : ""}`} key={k}>
                        <i style={{ "--w": `${w}%`, "--t": c.t + k * 90 }}>
                          {k === c.b && <u className="mba-ok" style={t(c.ok)} />}
                        </i>
                      </span>
                    ))}
                  </div>
                ))}
                <div className="mba-an__r mba-an__r--n">
                  <span className="mba-an__nb">
                    <b>Next batch</b>
                    <i className="a" style={t(3100)}>
                      By Day 14
                    </i>
                  </span>
                  {NEXT.map((col, k) => (
                    <span className="mba-an__s" key={k}>
                      {col.map((ms) => (
                        <i className="a" key={ms} style={t(ms)} />
                      ))}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mba-cur" aria-hidden="true">
            <svg viewBox="0 0 16 20">
              <path d="M1 1L1 16L5 12L8 19L11 18L8 11L14 11Z" />
            </svg>
            <span>Expert</span>
          </div>
        </div>
      </div>
    </div>
  );
}
