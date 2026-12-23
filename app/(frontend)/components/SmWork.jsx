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
    link: "See the page",
    cards: [
      {
        art: "photo",
        src: "/selected/soc-apnamart-social.webp",
        platform: "instagram",
        title: "ApnaMart",
        body: "The brand\u2019s own Instagram page, with creator collabs every month.",
        href: "/campaign/apnamart-social",
      },
      {
        art: "photo",
        src: "/selected/soc-helium-social.webp",
        platform: "instagram",
        title: "Helium",
        body: "Founder reels and posts for Helium\u2019s own Instagram page.",
        href: "/campaign/helium-social",
      },
      {
        art: "photo",
        src: "/selected/soc-away-partnership-videos.webp",
        platform: "instagram",
        title: "Away AI",
        body: "Posts and partnership videos with travel creators.",
        href: "/campaign/away-partnership-videos",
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
    cards: (Array.isArray(tb?.cards) ? tb.cards : []).map((c) => ({
      art: c?.art || "photo",
      src: c?.image || "",
      platform: c?.platform || "instagram",
      title: c?.title || "",
      body: c?.body || "",
      href: c?.href || "/work",
      xName: c?.xName || "",
    })),
  }));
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
        <p className="mb-chSub" data-rv="" style={{ "--d": 160 }}>
          {w(d.text, "A few of the brands we’ve taken into the feed.")}
        </p>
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
        {t.cards.map((c, i) => (
          <a className="smw-card" href={c.href} key={i} style={{ "--k": i }}>
            <Art card={c} />
            <span className="smw-body">
              <span className="smw-badge">
                {c.platform === "x" ? <XIcon /> : <InstagramIcon />}
                {c.platform === "x" ? <span className="sr-only">X</span> : w(d.igName, "Instagram")}
              </span>
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              <span className="smw-link">
                {t.link} <Step />
              </span>
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
