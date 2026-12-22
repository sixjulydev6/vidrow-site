"use client";

import { useEffect, useRef } from "react";
import { mountAboutStory } from "./aboutStoryEngine";

// the about page's opening: a pinned scroll story. One screen stays put while
// the page scrolls; each screen-height of scroll swaps in the next one, which
// plays its own entrance. The drawing is built in the browser
// (aboutStoryEngine.js), so the words are also here as plain text for search
// engines and screen readers.
const SCREENS = 10;

export default function AboutStory() {
  const track = useRef(null);
  const pin = useRef(null);
  const area = useRef(null);
  const screens = useRef(null);
  const progress = useRef(null);

  useEffect(
    () =>
      mountAboutStory({
        track: track.current,
        pin: pin.current,
        area: area.current,
        host: screens.current,
        progress: progress.current,
      }),
    []
  );

  return (
    <main className="ast" ref={track} style={{ "--ast-n": SCREENS }}>
      <div className="sr-only">
        <h1>Seed to Series C is where winners are decided.</h1>
        <p>100 startups raise a Seed round, but only a few reach Series C.</p>
        <p>Winners don&rsquo;t just build better product, they build better marketing too.</p>
        <p>
          But most startups get handed a generic marketing playbook. Startups need more than traditional marketing. It
          needs to be fast, edgy and experimental, not slow, expensive and conservative.
        </p>
        <p>
          Startups need a growth partner, not an agency. An agency brings the same box every time. A growth partner
          changes shape to fit you.
        </p>
        <p>
          We built Vidrow to help founders reach their next fundraise milestone faster. We think in systems and stay
          close to revenue. We measure what investors measure, and make sure you hit your next fundraise goal months
          early.
        </p>
        <p>90% of partnering startups successfully raise their next round while working with us.</p>
      </div>
      <div className="ast-pin" ref={pin} aria-hidden="true">
        <div className="ast-area" ref={area} />
        <div ref={screens} />
        <div className="ast-progress" ref={progress} />
      </div>
    </main>
  );
}
