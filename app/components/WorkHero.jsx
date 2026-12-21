"use client";

import { useRef, useState } from "react";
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
  { key: "apnamart", name: "ApnaMart", logo: "/logos/apnamart-wordmark.svg", size: 0.62 },
  { key: "ivyhomes", name: "Ivy Homes", logo: "/logos/ivy-homes.webp" },
];

export default function WorkHero() {
  const [active, setActive] = useState(BRANDS[0].key);
  const campaign = CAMPAIGNS[active];
  const { film = 0, thumb } = BRANDS.find((b) => b.key === active);
  const title = `${campaign.title} - ${campaign.by}`;
  const screen = useRef(null);

  // a film that starts playing grows to its own 16:9 shape: bring the whole
  // of it, controls included, into view
  const onScreenClick = (e) => {
    if (!e.target.closest(".cmp-videoPlay")) return;
    // the player loads lazily: wait (up to 3s) for it to take its place
    const started = performance.now();
    const check = () => {
      const el = screen.current;
      if (!el) return;
      if (!el.querySelector(".media-skin")) {
        if (performance.now() - started < 3000) requestAnimationFrame(check);
        return;
      }
      const box = el.getBoundingClientRect();
      if (box.top < 0 || box.bottom > window.innerHeight) {
        el.scrollIntoView({ behavior: "smooth", block: "end" });
      }
    };
    requestAnimationFrame(check);
  };

  return (
    <div className="wk-reel">
      <div className="wk-screen" ref={screen} onClick={onScreenClick}>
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
            onClick={() => setActive(b.key)}
          >
            <img src={b.logo} alt={b.name} style={b.size ? { "--logo-size": b.size } : undefined} />
          </button>
        ))}
      </div>
    </div>
  );
}
