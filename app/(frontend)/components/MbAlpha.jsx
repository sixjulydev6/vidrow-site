"use client";

// Media Buying, "Meet Alpha", from the mobile performance design: five steps
// on the left, one Alpha window on the right that plays them in turn (plan,
// launch, budget, report and ask, creative analysis). It advances on its own
// while on screen; picking a step jumps there and carries on from it.
// Kept in the design's own compiled form (jsx() calls) so every scene and
// timing stays exactly as designed; the steps' words come from the CMS.
import * as b from "react/jsx-runtime";
import * as c from "react";
import { row } from "./copy.js";
import { lines } from "../designs/kit.jsx";

let d = [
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
        title: (0, b.jsxs)(b.Fragment, {
          children: [
            "Spend reallocation ",
            (0, b.jsx)("br", {}),
            "and creative analysis",
          ],
        }),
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
    ],
    e = [5200, 7900, 5600, 7000, 6400],
    f = [1, 2, 4, 0, 2],
    g = [
      "Dashboard",
      "Campaigns",
      "Creatives",
      "Search",
      "Leaderboard",
      "Alerts",
    ],
    h = "/services/media-buying/",
    i = [
      [0, 720, 504],
      [200, 448, 184],
      [950, 388, 270],
      [1700, 560, 354],
      [2600, 400, 444],
      [3900, 556, 444],
    ],
    j = [
      [25, 25, 25, 25],
      [31, 22, 26, 21],
      [36, 18, 27, 19],
      [41, 14, 28, 17],
      [45, 11, 28, 16],
      [49, 8, 28, 15],
      [52, 6, 28, 14],
    ],
    k = [
      {
        name: "Meta",
        rows: [
          { img: 0, code: "VID_META_01", t: 3300 },
          { img: 1, code: "VID_META_02", t: 3840 },
          { img: 2, code: "VID_META_03", t: 4380 },
        ],
      },
      {
        name: "Google",
        rows: [
          { img: 3, code: "VID_GGL_01", t: 3480 },
          { img: 0, code: "VID_GGL_02", t: 4020 },
          { img: 1, code: "VID_GGL_03", t: 4560 },
        ],
      },
      {
        name: "TikTok",
        rows: [
          { img: 2, code: "VID_TT_01", t: 3660 },
          { img: 0, code: "VID_TT_02", t: 4200 },
          { img: 1, code: "VID_TT_03", t: 4740 },
        ],
      },
    ],
    l = k.flatMap((a) => a.rows.map((a) => a.t + 320)).sort((a, b) => a - b),
    m = [
      {
        name: "Prospecting · Advantage+",
        ch: "Meta",
        why: "Running at ₹357 CPA",
      },
      {
        name: "Regional · Hindi",
        ch: "Meta",
        why: "Frequency hit 4.1, CTR fell 32%",
      },
      { name: "App campaigns", ch: "Google" },
      { name: "Spark Ads", ch: "TikTok" },
    ],
    n = [
      {
        k: "Total spend",
        up: "↗ 12.4%",
        to: 3842610,
        cur: "₹",
        seed: 3,
        t: 150,
      },
      { k: "Total impressions", up: "↗ 9.8%", to: 0x177a53c, seed: 8, t: 280 },
      { k: "Total clicks", up: "↗ 27.1%", to: 516980, seed: 14, t: 410 },
    ],
    o = (a) => Math.round(a).toLocaleString("en-IN"),
    p = n.map((a) =>
      (function (a) {
        var b;
        let c =
            ((b = a), () => ((b = (16807 * b) % 0x7fffffff) - 1) / 0x7ffffffe),
          d = [],
          e = 0.55;
        for (let a = 0; a < 16; a++)
          ((e = Math.min(1, Math.max(0.25, e + (c() - 0.42) * 0.22))),
            d.push(e));
        let f = (a) =>
            "M" +
            a
              .map(
                (a, b) =>
                  `${((b / 15) * 200).toFixed(1)} ${(58 - 54 * a).toFixed(1)}`,
              )
              .join(" L"),
          g = d.map((a) => a * (0.7 + 0.06 * c()));
        return [
          { d: f(d.map((a) => a * (0.26 + 0.06 * c()))), c: "#cfcbe0" },
          { d: f(g), c: "#9482f0" },
          { d: f(d), c: "#121212" },
        ];
      })(a.seed),
    ),
    q = [
      { img: 1, name: "UGC", t: 250 },
      { img: 0, name: "AI ads", t: 360 },
      { img: 3, name: "Brand ads", t: 470 },
      { img: 2, name: "Celeb", t: 580 },
    ],
    r = [
      { name: "Broad", w: [55, 86, 32, 60], t: 900, b: 1, ok: 1750 },
      { name: "Lookalike", w: [44, 30, 52, 92], t: 1320, b: 3, ok: 2170 },
      {
        name: "Regional · Hindi",
        w: [90, 48, 24, 40],
        t: 1740,
        b: 0,
        ok: 2590,
      },
    ],
    s = [[3300, 3430], [3560, 3690], [], [3820]],
    mbHair = [
      "M31 46C30 24 39 17 50 17S70 24 69 46H66C66 37 60 31 50 31S34 37 34 46Z",
      "M31 46C29 23 39 16 51 16C64 16 71 25 69 46H66C66 38 63 32 58 29C50 32 41 31 37 30C35 34 34 39 34 46Z",
      "M28 66V40C28 24 38 16 50 16S72 24 72 40V66H64V40C60 36 54 32 50 28C46 32 40 36 36 40V66Z",
      "M31 46C30 24 39 17 50 17S70 24 69 46H66C66 37 60 31 50 31S34 37 34 46ZM42 14a8 8 0 1 1 16 0a8 8 0 1 1-16 0Z",
    ],
    mbCre = (a) =>
      (0, b.jsxs)("svg", {
        className: "mba-cre",
        viewBox: "13 3 74 97",
        preserveAspectRatio: "xMidYMax meet",
        children: [
          (0, b.jsx)("path", {
            className: "d",
            d: "M14 100C14 80 30 72 50 72S86 80 86 100Z",
          }),
          (0, b.jsx)("path", {
            className: "l",
            d: "M42 56H58V76Q50 82 42 76ZM32 43a18 21 0 1 1 36 0a18 21 0 1 1-36 0Z",
          }),
          (0, b.jsx)("path", { className: "d", d: mbHair[a] }),
        ],
      }),
    t = (a) => ({ "--t": a });
export default function MbAlpha({ d: cms = {} }) {
  // the five steps' words, from the CMS where given (each has its own scene)
  const steps = d.map((st, i) => row(cms.steps, i, st));
  {
      let a = (0, c.useRef)(null);
      return (
        (0, c.useEffect)(() => {
          let b,
            c = a.current;
          if (!c) return;
          let g = (a, b = c) => [...b.querySelectorAll(a)],
            h = ((a, b = c) => b.querySelector(a))(".mba-aw"),
            k = h.parentNode,
            m = ((a, b = c) => b.querySelector(a))(".mba-cur"),
            n = g(".mba-i"),
            p = g(".mba-sc", h),
            q = g(".mba-nav span", h),
            s = ((a, b = c) => b.querySelector(a))(".mba-bdDay"),
            t = g(".mba-bd__r"),
            u = g(".mba-rc b[data-to]", h),
            v = matchMedia("(prefers-reduced-motion: reduce)").matches,
            w = 0,
            x = [],
            y = !1,
            z = 0,
            A = () => {
              ((z = 800 - h.offsetWidth),
                h.style.setProperty(
                  "--k",
                  (k.clientWidth / h.offsetWidth).toFixed(4),
                ));
            },
            B = (a, b) => {
              ((m.style.left = `${a - z}px`), (m.style.top = `${b}px`));
            };
          A();
          let C = new ResizeObserver(A);
          C.observe(k);
          let D = (a, b) => x.push(setTimeout(a, b)),
            E = () => {
              (x.forEach(clearTimeout), (x = []));
            },
            F = (a) => {
              let b = j[a];
              ((s.textContent = `Day ${a + 1}`),
                t.forEach((d, e) => {
                  ((((a = c) => a.querySelector("i"))(d).style.width =
                    `${b[e]}%`),
                    (((a, b = c) => b.querySelector(a))(
                      ".mba-bd__pc",
                      d,
                    ).textContent = `${b[e]}%`),
                    d.classList.toggle("win", a > 0 && 0 === e),
                    d.classList.toggle("lose", a > 2 && 1 === e));
                }));
            },
            G = (a, b) => {
              a.textContent = (a.dataset.cur || "") + o(a.dataset.to * b);
            },
            H = (a, b) => {
              (E(),
                (w = a),
                h.setAttribute("data-s", a),
                p.forEach((b, c) => {
                  c === a
                    ? (b.classList.remove("is-play", "is-drawn"),
                      b.offsetWidth,
                      b.classList.add("is-act", "is-play"))
                    : b.classList.contains("is-act") &&
                      (b.classList.remove("is-act"),
                      setTimeout(() => {
                        b.classList.contains("is-act") ||
                          b.classList.remove("is-play", "is-drawn");
                      }, 480));
                }),
                0 !== a ? m.classList.remove("is-on") : b || B(720, 504),
                q.forEach((b, c) => b.classList.toggle("on", c === f[a])),
                n.forEach((b, d) => {
                  (b.classList.toggle("is-on", d === a),
                    b.classList.remove("is-run"),
                    ((a, b = c) => b.querySelector(a))(
                      ".mba-b",
                      b,
                    ).setAttribute("aria-expanded", d === a));
                }));
              let g = p[a];
              if (
                (0 === a &&
                  (m.classList.add("is-on"),
                  b
                    ? B(560, 354)
                    : i.forEach((a) => D(() => B(a[1], a[2]), a[0]))),
                2 === a && (F(6 * !!b), !b))
              )
                for (let a = 1; a < 7; a++) D(() => F(a), 600 + (a - 1) * 640);
              (3 === a &&
                (b
                  ? (u.forEach((a) => G(a, 1)), g.classList.add("is-drawn"))
                  : (u.forEach((a) => {
                      let b, c;
                      (G(a, 0),
                        (b = null),
                        (c = (d) => {
                          if (3 !== w) return;
                          b || (b = d);
                          let e = Math.min(1, (d - b) / 1300);
                          (G(a, 1 - Math.pow(1 - e, 3)),
                            e < 1 && requestAnimationFrame(c));
                        }),
                        requestAnimationFrame(c));
                    }),
                    D(() => g.classList.add("is-drawn"), 250))),
                b ||
                  (n[a].offsetWidth,
                  n[a].classList.add("is-run"),
                  D(() => H((a + 1) % d.length), e[a])));
            },
            I = n.map((a, b) => {
              let d = ((a, b = c) => b.querySelector(a))(".mba-b", a),
                e = () => H(b, v || !y);
              return (
                d.addEventListener("click", e),
                () => d.removeEventListener("click", e)
              );
            });
          return (
            H(0, !0),
            v ||
              (b = new IntersectionObserver(
                ([a]) => {
                  (y = a.isIntersecting)
                    ? H(w)
                    : (E(), n.forEach((a) => a.classList.remove("is-run")));
                },
                { threshold: 0.35 },
              )).observe(c),
            () => {
              (E(), C.disconnect(), b?.disconnect(), I.forEach((a) => a()));
            }
          );
        }, []),
        (0, b.jsxs)("div", {
          className: "mba",
          ref: a,
          children: [
            (0, b.jsx)("div", {
              className: "mba-steps",
              "data-rv": "",
              style: { "--d": 120 },
              children: (0, b.jsx)("ol", {
                className: "mba-list",
                children: steps.map((a, c) =>
                  (0, b.jsxs)(
                    "li",
                    {
                      className: `mba-i${0 === c ? " is-on" : ""}`,
                      style: { "--dur": `${e[c]}ms` },
                      children: [
                        (0, b.jsxs)("button", {
                          className: "mba-b",
                          type: "button",
                          "aria-expanded": 0 === c,
                          children: [
                            (0, b.jsx)("span", {
                              className: "mba-n",
                              children: String(c + 1).padStart(2, "0"),
                            }),
                            (0, b.jsx)("span", {
                              className: "mba-t",
                              children: typeof a.title === "string" ? lines(a.title.replace(/ *\n/g, " \n")) : a.title,
                            }),
                          ],
                        }),
                        (0, b.jsx)("div", {
                          className: "mba-p",
                          children: (0, b.jsx)("div", {
                            children: (0, b.jsx)("p", { children: a.body }),
                          }),
                        }),
                        (0, b.jsx)("i", {
                          className: "mba-bar",
                          "aria-hidden": "true",
                        }),
                      ],
                    },
                    c,
                  ),
                ),
              }),
            }),
            (0, b.jsx)("div", {
              className: "mba-fit",
              "data-rv": "",
              style: { "--d": 200 },
              children: (0, b.jsxs)("div", {
                className: "mba-aw",
                "data-s": "0",
                role: "img",
                "aria-label": "Alpha, sample account",
                children: [
                  (0, b.jsxs)("div", {
                    className: "mba-awBar",
                    "aria-hidden": "true",
                    children: [
                      (0, b.jsxs)("span", {
                        className: "mba-dots",
                        children: [
                          (0, b.jsx)("i", {}),
                          (0, b.jsx)("i", {}),
                          (0, b.jsx)("i", {}),
                        ],
                      }),
                      (0, b.jsx)("span", {
                        className: "mba-url",
                        children: "alpha.vidrow.co/dashboard",
                      }),
                      (0, b.jsx)("span", {
                        className: "mba-live",
                        children: "Live",
                      }),
                    ],
                  }),
                  (0, b.jsxs)("aside", {
                    className: "mba-side",
                    "aria-hidden": "true",
                    children: [
                      (0, b.jsxs)("div", {
                        className: "mba-logo",
                        children: [
                          (0, b.jsxs)("span", {
                            className: "mba-mk",
                            children: [
                              (0, b.jsx)("i", {}),
                              (0, b.jsx)("i", {}),
                              (0, b.jsx)("i", {}),
                            ],
                          }),
                          (0, b.jsx)("b", { children: "Alpha" }),
                        ],
                      }),
                      (0, b.jsx)("div", {
                        className: "mba-lbl",
                        children: "Manage client",
                      }),
                      (0, b.jsx)("div", {
                        className: "mba-sel",
                        children: "Your Brand",
                      }),
                      (0, b.jsx)("nav", {
                        className: "mba-nav",
                        children: g.map((a, c) =>
                          (0, b.jsx)(
                            "span",
                            {
                              className: c === f[0] ? "on" : void 0,
                              children: a,
                            },
                            a,
                          ),
                        ),
                      }),
                      (0, b.jsx)("div", {
                        className: "mba-sync",
                        children: "Last synced just now",
                      }),
                    ],
                  }),
                  (0, b.jsxs)("div", {
                    className: "mba-main",
                    "aria-hidden": "true",
                    children: [
                      (0, b.jsxs)("div", {
                        className: "mba-sc mba-sc--plan is-act is-play",
                        children: [
                          (0, b.jsx)("div", {
                            className: "mba-h",
                            children: (0, b.jsx)("b", {
                              children: "Campaign plan",
                            }),
                          }),
                          (0, b.jsx)("p", {
                            className: "mba-sub",
                            children:
                              "Get the best of industry campaign structures.",
                          }),
                          (0, b.jsxs)("div", {
                            className: "mba-pl",
                            children: [
                              (0, b.jsxs)("div", {
                                className: "mba-pl__r",
                                children: [
                                  (0, b.jsx)("span", {
                                    className: "mba-pl__k",
                                    children: "Channels",
                                  }),
                                  (0, b.jsxs)("span", {
                                    children: [
                                      (0, b.jsx)("i", {
                                        className: "mba-ch a",
                                        style: t(350),
                                        children: "Meta",
                                      }),
                                      (0, b.jsx)("i", {
                                        className: "mba-ch a",
                                        style: t(450),
                                        children: "Google",
                                      }),
                                      (0, b.jsx)("i", {
                                        className: "mba-ch a",
                                        style: t(550),
                                        children: "TikTok",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, b.jsxs)("div", {
                                className: "mba-pl__r",
                                children: [
                                  (0, b.jsx)("span", {
                                    className: "mba-pl__k",
                                    children: "Audiences",
                                  }),
                                  (0, b.jsxs)("span", {
                                    children: [
                                      (0, b.jsx)("i", {
                                        className: "mba-ch a",
                                        style: t(1050),
                                        children: "Broad",
                                      }),
                                      (0, b.jsx)("i", {
                                        className: "mba-ch a",
                                        style: t(1150),
                                        children: "Lookalike",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, b.jsxs)("div", {
                                className: "mba-pl__r",
                                children: [
                                  (0, b.jsx)("span", {
                                    className: "mba-pl__k",
                                    children: "Budgets",
                                  }),
                                  (0, b.jsxs)("span", {
                                    className: "mba-pl__bar",
                                    children: [
                                      (0, b.jsx)("i", {
                                        style: { "--w": "56%", "--t": 1750 },
                                      }),
                                      (0, b.jsx)("i", {
                                        style: { "--w": "29%", "--t": 1900 },
                                      }),
                                      (0, b.jsx)("i", {
                                        style: { "--w": "13%", "--t": 2050 },
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              (0, b.jsxs)("div", {
                                className: "mba-pl__r",
                                children: [
                                  (0, b.jsx)("span", {
                                    className: "mba-pl__k",
                                    children: "Ads",
                                  }),
                                  (0, b.jsxs)("span", {
                                    className: "mba-pl__ads",
                                    children: [
                                      [
                                        "M31 46C30 24 39 17 50 17S70 24 69 46H66C66 37 60 31 50 31S34 37 34 46Z",
                                        "M31 46C29 23 39 16 51 16C64 16 71 25 69 46H66C66 38 63 32 58 29C50 32 41 31 37 30C35 34 34 39 34 46Z",
                                        "M28 66V40C28 24 38 16 50 16S72 24 72 40V66H64V40C60 36 54 32 50 28C46 32 40 36 36 40V66Z",
                                      ].map((a, c) =>
                                        (0, b.jsxs)(
                                          "span",
                                          {
                                            className: "a",
                                            style: t(2550 + 100 * c),
                                            children: [
                                              (0, b.jsxs)("svg", {
                                                className:
                                                  "mba-fig" +
                                                  (1 === c ? " is-pick" : ""),
                                                style: t(3500),
                                                viewBox: "0 0 100 100",
                                                children: [
                                                  (0, b.jsx)("path", {
                                                    className: "d",
                                                    d: "M14 100C14 80 30 72 50 72S86 80 86 100Z",
                                                  }),
                                                  (0, b.jsx)("path", {
                                                    className: "l",
                                                    d: "M42 56H58V76Q50 82 42 76ZM32 43a18 21 0 1 1 36 0a18 21 0 1 1-36 0Z",
                                                  }),
                                                  (0, b.jsx)("path", {
                                                    className: "d",
                                                    d: a,
                                                  }),
                                                ],
                                              }),
                                              1 === c
                                                ? (0, b.jsx)("i", {
                                                    className: "mba-ok",
                                                    style: t(3700),
                                                  })
                                                : null,
                                            ],
                                          },
                                          c,
                                        ),
                                      ),
                                      (0, b.jsx)("b", {
                                        className: "mba-pl__ok a",
                                        style: t(4100),
                                        children: "Approved",
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, b.jsxs)("div", {
                        className: "mba-sc mba-sc--launch",
                        children: [
                          (0, b.jsxs)("div", {
                            className: "mba-h",
                            children: [
                              (0, b.jsx)("b", { children: "Ads live" }),
                              (0, b.jsxs)("span", {
                                className: "mba-dr",
                                children: [
                                  (0, b.jsxs)("svg", {
                                    viewBox: "0 0 87.3 78",
                                    "aria-hidden": "true",
                                    children: [
                                      (0, b.jsx)("path", {
                                        d: "m6.6 66.85 3.85 6.65c.8 1.4 1.95 2.5 3.3 3.3l13.75-23.8h-27.5c0 1.55.4 3.1 1.2 4.5z",
                                        fill: "#0066da",
                                      }),
                                      (0, b.jsx)("path", {
                                        d: "m43.65 25-13.75-23.8c-1.35.8-2.5 1.9-3.3 3.3l-25.4 44a9.06 9.06 0 0 0 -1.2 4.5h27.5z",
                                        fill: "#00ac47",
                                      }),
                                      (0, b.jsx)("path", {
                                        d: "m73.55 76.8c1.35-.8 2.5-1.9 3.3-3.3l1.6-2.75 7.65-13.25c.8-1.4 1.2-2.95 1.2-4.5h-27.5l5.85 11.5z",
                                        fill: "#ea4335",
                                      }),
                                      (0, b.jsx)("path", {
                                        d: "m43.65 25 13.75-23.8c-1.35-.8-2.9-1.2-4.5-1.2h-18.5c-1.6 0-3.15.45-4.5 1.2z",
                                        fill: "#00832d",
                                      }),
                                      (0, b.jsx)("path", {
                                        d: "m59.8 53h-32.3l-13.75 23.8c1.35.8 2.9 1.2 4.5 1.2h50.8c1.6 0 3.15-.45 4.5-1.2z",
                                        fill: "#2684fc",
                                      }),
                                      (0, b.jsx)("path", {
                                        d: "m73.4 26.5-12.7-22c-.8-1.4-1.95-2.5-3.3-3.3l-13.75 23.8 16.15 28h27.45c0-1.55-.4-3.1-1.2-4.5z",
                                        fill: "#ffba00",
                                      }),
                                    ],
                                  }),
                                  "Upload from Drive",
                                  (0, b.jsx)("svg", {
                                    className: "mba-dr__c",
                                    viewBox: "0 0 16 20",
                                    children: (0, b.jsx)("path", {
                                      d: "M1 1L1 16L5 12L8 19L11 18L8 11L14 11Z",
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, b.jsx)("p", {
                            className: "mba-sub",
                            children:
                              "Upload creatives directly from Drive in one click.",
                          }),
                          (0, b.jsx)("div", {
                            className: "mba-ln",
                            children: k.map((a) =>
                              (0, b.jsxs)(
                                "div",
                                {
                                  className: "mba-ln__c",
                                  children: [
                                    (0, b.jsx)("h5", { children: a.name }),
                                    a.rows.map((a) =>
                                      (0, b.jsxs)(
                                        "div",
                                        {
                                          className: "mba-ln__r a",
                                          style: t(a.t),
                                          children: [
                                            mbCre(a.img),
                                            (0, b.jsx)("code", {
                                              children: a.code,
                                            }),
                                            (0, b.jsx)("i", {
                                              className: "mba-lv",
                                              style: t(a.t + 320),
                                              children: "Live",
                                            }),
                                          ],
                                        },
                                        a.code,
                                      ),
                                    ),
                                  ],
                                },
                                a.name,
                              ),
                            ),
                          }),
                        ],
                      }),
                      (0, b.jsxs)("div", {
                        className: "mba-sc mba-sc--bud",
                        children: [
                          (0, b.jsxs)("div", {
                            className: "mba-h",
                            children: [
                              (0, b.jsx)("b", { children: "Daily budget" }),
                              (0, b.jsx)("span", {
                                className: "mba-bdDay",
                                children: "Day 1",
                              }),
                            ],
                          }),
                          (0, b.jsx)("p", {
                            className: "mba-sub",
                            children:
                              "Not just a decision, a data-backed explanation.",
                          }),
                          (0, b.jsx)("div", {
                            className: "mba-bd",
                            children: m.map((a) =>
                              (0, b.jsxs)(
                                "div",
                                {
                                  className: "mba-bd__r",
                                  children: [
                                    (0, b.jsxs)("span", {
                                      className: "mba-bd__l",
                                      children: [
                                        (0, b.jsx)("b", { children: a.name }),
                                        (0, b.jsx)("small", { children: a.ch }),
                                      ],
                                    }),
                                    (0, b.jsx)("span", {
                                      className: "mba-bd__t",
                                      children: (0, b.jsx)("i", {}),
                                    }),
                                    (0, b.jsx)("span", {
                                      className: "mba-bd__pc",
                                      children: "25%",
                                    }),
                                    a.why &&
                                      (0, b.jsx)("em", {
                                        className: "mba-bd__why",
                                        children: a.why,
                                      }),
                                  ],
                                },
                                a.name,
                              ),
                            ),
                          }),
                        ],
                      }),
                      (0, b.jsxs)("div", {
                        className: "mba-sc mba-sc--rep",
                        children: [
                          (0, b.jsxs)("div", {
                            className: "mba-rp",
                            children: [
                              (0, b.jsx)("div", {
                                className: "mba-rp__cards",
                                children: n.map((a, c) =>
                                  (0, b.jsxs)(
                                    "div",
                                    {
                                      className: "mba-rc a",
                                      style: t(a.t),
                                      children: [
                                        (0, b.jsxs)("div", {
                                          className: "mba-rc__h",
                                          children: [
                                            (0, b.jsx)("span", {
                                              children: a.k,
                                            }),
                                            (0, b.jsx)("em", {
                                              children: a.up,
                                            }),
                                          ],
                                        }),
                                        (0, b.jsx)("b", {
                                          "data-to": a.to,
                                          "data-cur": a.cur,
                                          children: (a.cur || "") + o(a.to),
                                        }),
                                        (0, b.jsx)("svg", {
                                          className: "mba-spark",
                                          viewBox: "0 0 200 62",
                                          preserveAspectRatio: "none",
                                          "aria-hidden": "true",
                                          children: p[c].map((a, c) =>
                                            (0, b.jsx)(
                                              "path",
                                              {
                                                pathLength: "1",
                                                d: a.d,
                                                stroke: a.c,
                                              },
                                              c,
                                            ),
                                          ),
                                        }),
                                      ],
                                    },
                                    a.k,
                                  ),
                                ),
                              }),
                              (0, b.jsxs)("div", {
                                className: "mba-fn",
                                children: [
                                  (0, b.jsx)("span", {
                                    className: "a",
                                    style: { "--w": "100%", "--t": 500 },
                                    children: "Impressions",
                                  }),
                                  (0, b.jsx)("span", {
                                    className: "a",
                                    style: { "--w": "74%", "--t": 600 },
                                    children: "Clicks",
                                  }),
                                  (0, b.jsx)("span", {
                                    className: "a",
                                    style: { "--w": "50%", "--t": 700 },
                                    children: "Installs",
                                  }),
                                  (0, b.jsx)("span", {
                                    className: "a is-y",
                                    style: { "--w": "30%", "--t": 800 },
                                    children: "Revenue",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          (0, b.jsxs)("div", {
                            className: "mba-ask",
                            children: [
                              (0, b.jsx)("span", {
                                className: "mba-ask__pill",
                                children: "Live account",
                              }),
                              (0, b.jsx)("span", {
                                className: "mba-ask__me",
                                children: "You",
                              }),
                              (0, b.jsx)("p", {
                                className: "mba-ask__q",
                                children: "Why did our CPA go up yesterday?",
                              }),
                              (0, b.jsxs)("span", {
                                className: "mba-ask__al",
                                children: [
                                  (0, b.jsxs)("svg", {
                                    viewBox: "0 0 22 22",
                                    children: [
                                      (0, b.jsx)("path", {
                                        fill: "#f5f978",
                                        d: "M0 0h10v10H0zM12 12h10v10H12z",
                                      }),
                                      (0, b.jsx)("path", {
                                        fill: "#121212",
                                        d: "M12 0h10v10H12z",
                                      }),
                                    ],
                                  }),
                                  "Alpha",
                                ],
                              }),
                              (0, b.jsxs)("span", {
                                className: "mba-ask__typing",
                                children: [
                                  (0, b.jsx)("i", {}),
                                  (0, b.jsx)("i", {}),
                                  (0, b.jsx)("i", {}),
                                ],
                              }),
                              (0, b.jsxs)("p", {
                                className: "mba-ask__a",
                                children: [
                                  (0, b.jsx)("b", {
                                    children: "“Regional · Hindi”",
                                  }),
                                  " is fatiguing. Frequency hit 4.1 and CTR fell 32%. Move its budget to",
                                  " ",
                                  (0, b.jsx)("b", {
                                    children: "“Prospecting · Advantage+”",
                                  }),
                                  ", which is running at ₹357 CPA.",
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      (0, b.jsxs)("div", {
                        className: "mba-sc mba-sc--ana",
                        children: [
                          (0, b.jsx)("div", {
                            className: "mba-h",
                            children: (0, b.jsx)("b", {
                              children: "Creative analysis",
                            }),
                          }),
                          (0, b.jsxs)("div", {
                            className: "mba-an",
                            children: [
                              (0, b.jsxs)("div", {
                                className: "mba-an__r mba-an__r--h",
                                children: [
                                  (0, b.jsx)("span", {}),
                                  q.map((a) =>
                                    (0, b.jsxs)(
                                      "span",
                                      {
                                        className: "mba-an__k a",
                                        style: t(a.t),
                                        children: [mbCre(a.img), a.name],
                                      },
                                      a.name,
                                    ),
                                  ),
                                ],
                              }),
                              r.map((a) =>
                                (0, b.jsxs)(
                                  "div",
                                  {
                                    className: "mba-an__r",
                                    children: [
                                      (0, b.jsx)("span", {
                                        className: "mba-an__c",
                                        children: a.name,
                                      }),
                                      a.w.map((c, d) =>
                                        (0, b.jsx)(
                                          "span",
                                          {
                                            className: `mba-an__t${d === a.b ? " is-b" : ""}`,
                                            children: (0, b.jsx)("i", {
                                              style: {
                                                "--w": `${c}%`,
                                                "--t": a.t + 90 * d,
                                              },
                                              children:
                                                d === a.b &&
                                                (0, b.jsx)("u", {
                                                  className: "mba-ok",
                                                  style: t(a.ok),
                                                }),
                                            }),
                                          },
                                          d,
                                        ),
                                      ),
                                    ],
                                  },
                                  a.name,
                                ),
                              ),
                              (0, b.jsxs)("div", {
                                className: "mba-an__r mba-an__r--n",
                                children: [
                                  (0, b.jsxs)("span", {
                                    className: "mba-an__nb",
                                    children: [
                                      (0, b.jsx)("b", {
                                        children: "Next batch",
                                      }),
                                      (0, b.jsx)("i", {
                                        className: "a",
                                        style: t(3100),
                                        children: "By Day 14",
                                      }),
                                    ],
                                  }),
                                  s.map((a, c) =>
                                    (0, b.jsx)(
                                      "span",
                                      {
                                        className: "mba-an__s",
                                        children: a.map((a) =>
                                          (0, b.jsx)(
                                            "i",
                                            { className: "a", style: t(a) },
                                            a,
                                          ),
                                        ),
                                      },
                                      c,
                                    ),
                                  ),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  (0, b.jsxs)("div", {
                    className: "mba-cur",
                    "aria-hidden": "true",
                    children: [
                      (0, b.jsx)("svg", {
                        viewBox: "0 0 16 20",
                        children: (0, b.jsx)("path", {
                          d: "M1 1L1 16L5 12L8 19L11 18L8 11L14 11Z",
                        }),
                      }),
                    ],
                  }),
                ],
              }),
            }),
          ],
        })
      );
  }
}
