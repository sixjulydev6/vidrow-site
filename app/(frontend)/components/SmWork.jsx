"use client";

import { useState } from "react";
import TagMark from "./TagMark";
import { w } from "./copy.js";
import { lines } from "../designs/kit.jsx";

/*
 * "Our Work" on the Social Media page: two tabs of three cards, the launches
 * we've amplified and the pages we run.
 */

const STREAM = "https://customer-np97ccync4jeshuk.cloudflarestream.com";
const wide = (id, time) => `${STREAM}/${id}/thumbnails/thumbnail.jpg?time=${time}s&width=640&height=470&fit=crop`;

const PAGES = "/services/social-media/pages/";
// left, right, then the one in front
const PICS = (name) => ["l", "r", "c"].map((k) => `${PAGES}${name}-${k}.jpg`);
const PAGE_CARDS = () => TABS[1].cards;

const TABS = [
  {
    key: "launches",
    label: "Launches We\u2019ve Amplified",
    link: "Watch the launch",
    cards: [
      {
        art: "photo",
        src: "/services/sm-away-akash.webp",
        platform: "instagram",
        title: "Away AI \u00d7 Akash Gupta",
        body: "A celebrity launch film, launched and amplified on Instagram.",
        href: "/campaign/book-flights-with-power",
      },
      {
        art: "x",
        src: wide("fb284d219f57a77997d27f8e7a8e296a", 3),
        platform: "x",
        title: "DRAMA by SyncMonster",
        body: "A product launch on X, led by creators.",
        href: "/campaign/drama-launch-ads",
      },
      {
        art: "logo",
        src: "/partnership/housie.svg",
        platform: "instagram",
        title: "Housie \u00d7 Biswapati Sarkar",
        body: "A celebrity film, amplified on Instagram.",
        href: "/work",
      },
    ],
  },
  {
    key: "pages",
    label: "Pages We Run",
    link: "View on Instagram",
    // each page: three of its reels fanned out, then its logo, name and handle
    cards: [
      {
        art: "fan",
        pics: PICS("away"),
        logo: `${PAGES}logo-away.svg`,
        platform: "instagram",
        title: "Away AI",
        handle: "@heyaway.ai",
        href: "https://www.instagram.com/heyaway.ai/",
      },
      {
        art: "fan",
        pics: PICS("helium"),
        logo: `${PAGES}logo-helium.svg`,
        platform: "instagram",
        title: "Helium Smart Air",
        handle: "@heliumsmart",
        href: "https://www.instagram.com/heliumsmart/",
      },
      {
        art: "fan",
        pics: PICS("apnamart"),
        logo: `${PAGES}logo-apnamart.svg`,
        dark: true,
        platform: "instagram",
        title: "ApnaMart",
        handle: "",
        href: "/campaign/apnamart-social",
      },
    ],
  },
];

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2.2" />
      <circle cx="17.3" cy="6.7" r="1.3" fill="currentColor" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.2-8.3L2 3h6.4l4.4 5.8L17.8 3zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5z" />
    </svg>
  );
}

function Step() {
  return (
    <svg viewBox="10 10 20 20" aria-hidden="true">
      <path d="M10 10 H30 V30 H23.333 V23.333 H16.667 V16.667 H10 Z" />
    </svg>
  );
}

function Play() {
  return (
    <span className="smw-play" aria-hidden="true">
      <svg viewBox="0 0 24 24">
        <path d="M8 5.5v13l10.5-6.5z" />
      </svg>
    </span>
  );
}

function Art({ card }) {
  if (card.art === "fan")
    return (
      <span className="smw-art smw-art--fan">
        {card.pics.map((src, i) => (
          <span className={`smw-fanI smw-fanI--${"lrc"[i]}`} key={i}>
            <img src={src} alt="" loading="lazy" />
          </span>
        ))}
      </span>
    );
  if (card.art === "x")
    return (
      <span className="smw-art smw-art--x">
        <span className="smw-xpost">
          <span className="smw-xhead">
            <i>{(card.xName || "DRAMA").trim().charAt(0)}</i>
            <b>{card.xName || "DRAMA"}</b>
            <XIcon />
          </span>
          <span className="smw-xline" />
          <span className="smw-xshot">
            <img src={card.src} alt="" loading="lazy" />
          </span>
          <span className="smw-xacts" />
        </span>
        <Play />
      </span>
    );
  if (card.art === "logo")
    return (
      <span className="smw-art smw-art--logo">
        <svg className="smw-blocks smw-blocks--v" viewBox="0 0 3 2" aria-hidden="true" shapeRendering="crispEdges">
          <path d="M0 0h3v2h-1v-1h-2z" />
        </svg>
        <img src={card.src} alt="" loading="lazy" />
        <svg className="smw-blocks smw-blocks--y" viewBox="0 0 4 2" aria-hidden="true" shapeRendering="crispEdges">
          <path d="M1 0h2v1h1v1h-4v-1h1z" />
        </svg>
        <Play />
      </span>
    );
  return (
    <span className="smw-art">
      <img src={card.src} alt="" loading="lazy" />
      <Play />
    </span>
  );
}

// the tabs as edited in the CMS
function tabsFrom(list) {
  if (!Array.isArray(list) || !list.length) return TABS;
  return list.map((tb, i) => ({
    key: `t${i}`,
    label: tb?.label || "",
    link: tb?.link || "",
    cards: (Array.isArray(tb?.cards) ? tb.cards : []).map((c) => {
      const card = {
        art: c?.art || "photo",
        src: c?.image || "",
        platform: c?.platform || "instagram",
        title: c?.title || "",
        body: c?.body || "",
        href: c?.href || "/work",
        xName: c?.xName || "",
      };
      // on the pages tab, a page we run, by its name: shown as in the design (reels, logo, handle)
      const key = /page/i.test(tb?.label || "") && card.title.toLowerCase().split(" ")[0];
      const page = key && PAGE_CARDS().find((p) => p.title.toLowerCase().startsWith(key));
      return page ? { ...page, title: page.title } : card;
    }),
  }))
    // the pages tab keeps the design's order: Away AI, Helium, ApnaMart
    .map((tb) => {
      if (!tb.cards.some((c) => c.art === "fan")) return tb;
      const at = (c) => { const k = PAGE_CARDS().findIndex((p) => p.title === c.title); return k < 0 ? 99 : k; };
      return { ...tb, link: TABS[1].link, cards: [...tb.cards].sort((x, y) => at(x) - at(y)) };
    });
}

export default function SmWork({ d = {} }) {
  const [tab, setTab] = useState(0);
  const tabs = tabsFrom(d.tabs);
  const t = tabs[tab] || tabs[0];

  return (
    <div className="smw-in">
      <div className="mb-chHead">
        <div>
          <div className="ab-tagwrap" data-rv="">
            <span className="ab-tag">{w(d.label, "Our Work")}</span>
            <TagMark />
          </div>
          <h2 className="bc-h2 mb-chH" data-rv="" style={{ "--d": 80 }}>
            {lines(w(d.heading, "You Knew These Brands.\nNow You Know Who Built Them."), "bc-br")}
          </h2>
        </div>
      </div>

      <div className="smw-tabs" role="tablist" data-rv="" style={{ "--d": 200 }}>
        {tabs.map((tb, i) => (
          <button
            key={tb.key}
            type="button"
            role="tab"
            aria-selected={i === tab}
            className={i === tab ? "is-on" : undefined}
            onClick={() => setTab(i)}
          >
            {tb.label}
          </button>
        ))}
      </div>

      <div className="smw-cards" role="tabpanel" key={t.key}>
        {t.cards.map((c, i) =>
          c.art === "fan" ? (
            <a
              className="smw-card smw-card--page"
              href={c.href}
              key={i}
              style={{ "--k": i }}
              {...(c.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
              <Art card={c} />
              <span className="smw-body">
                <span className="smw-pf">
                  <img src={`${PAGES}ig.svg`} alt="" width="10" height="10" />
                  {w(d.igName, "Instagram")}
                </span>
                <span className="smw-who">
                  <span className={`smw-lg${c.dark ? " is-dark" : ""}`}>
                    <img src={c.logo} alt="" />
                  </span>
                  <span className="smw-name">
                    <h3>{c.title}</h3>
                    {c.handle ? <small>{c.handle}</small> : null}
                  </span>
                </span>
                <span className="smw-link">
                  {t.link} <Step />
                </span>
              </span>
            </a>
          ) : (
          <a className="smw-card" href={c.href} key={i} style={{ "--k": i }}>
            <Art card={c} />
            <span className="smw-body">
              <span className="smw-badge">
                {c.platform === "x" ? <XIcon /> : <InstagramIcon />}
                <span className="sr-only">{c.platform === "x" ? "X" : w(d.igName, "Instagram")}</span>
              </span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              <span className="smw-link">
                {t.link} <Step />
              </span>
            </span>
          </a>
          )
        )}
      </div>
    </div>
  );
}
