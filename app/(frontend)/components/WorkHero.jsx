"use client";

import { useEffect, useRef, useState } from "react";
import CampaignFrame from "./CampaignFrame";
import { CAMPAIGNS } from "../data/campaigns";

// the brands along the foot of the work page's banner, each showing one film of
// its campaign: `film` is its place in the campaign (the first by default) and
// `thumb` the second its poster is taken from
// `size` shrinks a logo whose letters fill its whole height
const BRANDS = [
  { key: "helium", name: "Helium", logo: "/logos/helium-wordmark.webp", size: 0.7, film: 2, thumb: 38 },
  { key: "vyapar", name: "Vyapar", logo: "/logos/vyapar.png" },
  { key: "platinumrx", name: "PlatinumRx", logo: "/featured%20works/logo-platinumrx.webp" },
  { key: "apnamart", name: "ApnaMart", logo: "/logos/apnamart-wordmark.svg?v=2", size: 0.62 },
  { key: "ivyhomes", name: "Ivy Homes", logo: "/logos/ivy-homes.webp" },
];

// how long each brand's film stays up before the next one opens
const STEP_MS = 6000;

export default function WorkHero() {
  const [active, setActive] = useState(BRANDS[0].key);
  // the tabs step on their own, paused while a film plays, while the banner
  // is off screen, and for anyone who asks for less motion
  const [playing, setPlaying] = useState(false);
  const [inView, setInView] = useState(true);
  const [calm, setCalm] = useState(false);
  const campaign = CAMPAIGNS[active];
  const { film = 0, thumb } = BRANDS.find((b) => b.key === active);
  const title = `${campaign.title} - ${campaign.by}`;
  const reel = useRef(null);
  const screen = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    setCalm(matchMedia("(prefers-reduced-motion: reduce)").matches);
    const el = reel.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // follow the player itself: its play button carries data-paused while the
  // film is paused or has ended, so pausing lets the tabs step on again
  useEffect(() => {
    const el = screen.current;
    if (!el) return;
    const read = () => {
      const btn = el.querySelector(".media-play-button");
      if (!btn) return;
      const on = !btn.hasAttribute("data-paused") && !btn.hasAttribute("data-ended");
      // a player that is still starting up reads as paused: a pause counts
      // once the film has run, or once it has had 3s to start and hasn't
      if (on) started.current = true;
      if (!seen.has(btn)) {
        seen.add(btn);
        clearTimeout(grace);
        grace = setTimeout(() => {
          started.current = true;
          read();
        }, 3000);
      }
      if (on || started.current) setPlaying(on);
    };
    const seen = new WeakSet();
    let grace = 0;
    const mo = new MutationObserver(read);
    mo.observe(el, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-paused", "data-ended"] });
    return () => {
      mo.disconnect();
      clearTimeout(grace);
    };
  }, []);

  // the brand just left stays under the new one while it fades in
  const [prev, setPrev] = useState(null);
  const fade = useRef(0);

  const open = (key) => {
    if (key === active) return;
    started.current = false;
    setPlaying(false);
    setPrev(active);
    setActive(key);
    clearTimeout(fade.current);
    fade.current = setTimeout(() => setPrev(null), 900);
  };

  useEffect(() => () => clearTimeout(fade.current), []);

  const next = () => {
    const i = BRANDS.findIndex((b) => b.key === active);
    open(BRANDS[(i + 1) % BRANDS.length].key);
  };

  // pressing play holds the timer at once, while the player loads
  const onScreenClick = (e) => {
    if (e.target.closest(".cmp-videoPlay")) setPlaying(true);
  };

  const paused = playing || !inView;

  return (
    <div className={`wk-reel${calm ? " is-calm" : ""}${paused ? " is-paused" : ""}`} ref={reel} style={{ "--wk-step": `${STEP_MS}ms` }}>
      <div className="wk-screen" ref={screen} onClick={onScreenClick}>
        {/* the brand just left, under the new one as it fades in */}
        {prev && prev !== active && (
          <CampaignFrame
            key={`was-${prev}`}
            frame={{ ...CAMPAIGNS[prev].frames[BRANDS.find((b) => b.key === prev).film || 0], alt: "", thumb: BRANDS.find((b) => b.key === prev).thumb }}
            title={CAMPAIGNS[prev].title}
          />
        )}
        {/* keyed by brand, so switching stops whatever was playing */}
        <CampaignFrame
          key={active}
          frame={{ ...campaign.frames[film], alt: title, thumb }}
          title={title}
          muted={active === "vyapar"}
          useHls={active === "vyapar"}
        />
      </div>
      <div className="wk-brands" role="group" aria-label="Choose a brand's film">
        {BRANDS.map((b) => (
          <button
            key={b.key}
            type="button"
            className="wk-brand"
            aria-pressed={active === b.key}
            onClick={() => open(b.key)}
          >
            <img src={b.logo} alt={b.name} style={b.size ? { "--logo-size": b.size } : undefined} />
            {/* the open tab's top line fills as its timer runs out */}
            {active === b.key && !calm && <span className="wk-timer" aria-hidden="true" onAnimationEnd={next} />}
          </button>
        ))}
      </div>
    </div>
  );
}
