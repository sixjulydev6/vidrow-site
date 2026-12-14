"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TagMark from "./TagMark";

const WINNERS = new Set([12, 27, 34, 51, 68, 85, 92]);
const GRID_CELLS = Array.from({ length: 100 }, (_, index) => index);
const LAVENDER = "#F0EFF4";
const HEADING_GREY = "#C8C7CD";
const VIOLET = "#715BE4";

function HeroWord({ children, className = "" }) {
  return (
    <span className={`ab-heroWord ${className}`.trim()}>
      {children}
    </span>
  );
}

export function AboutLabel() {
  return (
    <div className="ab-heroTag">
      <span>About Us</span>
      <TagMark />
    </div>
  );
}

export function AnimatedHeading({ headingRef, highlightRef }) {
  return (
    <h1
      aria-label="Seed to Series C is where winners are decided."
      className="ab-heroHeading"
      ref={headingRef}
    >
      <HeroWord>Seed</HeroWord>{" "}
      <HeroWord>to</HeroWord>{" "}
      <HeroWord>Series</HeroWord>{" "}
      <HeroWord>C</HeroWord>{" "}
      <HeroWord>is</HeroWord>{" "}
      <HeroWord>where</HeroWord>
      <br />
      <mark className="ab-heroHighlight">
        <span
          aria-hidden="true"
          className="ab-heroHighlightBg"
          ref={highlightRef}
        />
        <HeroWord>winners</HeroWord>
      </mark>{" "}
      <HeroWord>are</HeroWord>{" "}
      <HeroWord>decided.</HeroWord>
    </h1>
  );
}

function SecondScreenHeading({ headingRef, highlightRef }) {
  return (
    <h2
      aria-label="Winners don’t just build better Product, They build better marketing too."
      className="ab-heroSecondHeading"
      id="about-hero-second-title"
      ref={headingRef}
    >
      <HeroWord>Winners</HeroWord>{" "}
      <HeroWord>don&rsquo;t</HeroWord>{" "}
      <HeroWord>just</HeroWord>{" "}
      <HeroWord>build</HeroWord>{" "}
      <HeroWord>better</HeroWord>{" "}
      <HeroWord>Product,</HeroWord>
      <br />
      <HeroWord>They</HeroWord>{" "}
      <HeroWord>build</HeroWord>{" "}
      <mark className="ab-heroSecondHighlight">
        <span
          aria-hidden="true"
          className="ab-heroSecondHighlightBg"
          ref={highlightRef}
        />
        <HeroWord>better</HeroWord>{" "}
        <HeroWord>marketing</HeroWord>
      </mark>{" "}
      <HeroWord>too.</HeroWord>
    </h2>
  );
}

function ThirdScreenHeading({ headingRef }) {
  return (
    <h2
      aria-label="But most startups get handed a generic marketing playbook."
      className="ab-heroSecondHeading ab-heroThirdHeading"
      id="about-hero-third-title"
      ref={headingRef}
    >
      <HeroWord>But</HeroWord>{" "}
      <HeroWord>most</HeroWord>{" "}
      <HeroWord>startups</HeroWord>{" "}
      <HeroWord>get</HeroWord>{" "}
      <HeroWord>handed</HeroWord>{" "}
      <HeroWord>a</HeroWord>
      <br />
      <HeroWord>generic</HeroWord>{" "}
      <HeroWord>marketing</HeroWord>{" "}
      <HeroWord>playbook.</HeroWord>
    </h2>
  );
}

export function VioletGrid({ gridRef }) {
  return (
    <div
      aria-label="A 10 by 10 grid of squares, with seven highlighted in violet"
      className="ab-heroGrid"
      ref={gridRef}
      role="img"
    >
      {GRID_CELLS.map((cell) => (
        <span
          aria-hidden="true"
          className={`ab-heroDot${WINNERS.has(cell) ? " is-winner" : ""}`}
          data-cell-index={cell}
          key={cell}
        />
      ))}
    </div>
  );
}

export function SupportingText({ textRef }) {
  return (
    <p
      aria-label="100 startups raise a Seed round, but only x% reach Series C."
      className="ab-heroCaption"
      ref={textRef}
    >
      <span className="ab-heroCaptionStage is-stage-grid">
        100 startups raise a Seed round,
      </span>{" "}
      <span className="ab-heroCaptionStage is-stage-ending is-muted">
        but <strong className="ab-heroCaptionEmphasis">only x%</strong> reach
        Series C.
      </span>
    </p>
  );
}

export function ScrollIndicator() {
  return (
    <div className="ab-heroScroll">
      <span>Scroll</span>
      <span className="ab-heroScrollDot" aria-hidden="true" />
    </div>
  );
}

export default function AboutHero() {
  const sectionRef = useRef(null);
  const headingRef = useRef(null);
  const highlightRef = useRef(null);
  const gridRef = useRef(null);
  const textRef = useRef(null);
  const progressRef = useRef(null);
  const secondScreenRef = useRef(null);
  const secondHeadingRef = useRef(null);
  const secondHighlightRef = useRef(null);
  const thirdHeadingRef = useRef(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const section = sectionRef.current;
    const heading = headingRef.current;
    const grid = gridRef.current;
    const highlight = highlightRef.current;
    const text = textRef.current;
    const secondScreen = secondScreenRef.current;
    const firstCardContent = section?.querySelector(".ab-heroCardContent");
    const scrollIndicator = section?.querySelector(".ab-heroScroll");
    const progress = section?.querySelector(".ab-heroProgress");
    const secondHeading = secondHeadingRef.current;
    const secondHighlight = secondHighlightRef.current;
    const thirdHeading = thirdHeadingRef.current;

    if (
      !section ||
      !heading ||
      !grid ||
      !highlight ||
      !text ||
      !secondScreen ||
      !firstCardContent ||
      !scrollIndicator ||
      !progress ||
      !secondHeading ||
      !secondHighlight ||
      !thirdHeading
    ) {
      return;
    }

    const context = gsap.context(() => {
      const words = heading.querySelectorAll(".ab-heroWord");
      const gridCaption = text.querySelector(".is-stage-grid");
      const endingCaption = text.querySelector(".is-stage-ending");
      const cells = [...grid.querySelectorAll(".ab-heroDot")];
      const topToBottomOrder = [...cells].sort(
        (first, second) =>
          Number(first.dataset.cellIndex) - Number(second.dataset.cellIndex),
      );
      const clearCells = topToBottomOrder.filter(
        (cell) => !WINNERS.has(Number(cell.dataset.cellIndex)),
      );
      const winnerCells = cells.filter((cell) =>
        WINNERS.has(Number(cell.dataset.cellIndex)),
      );
      const secondWords = secondHeading.querySelectorAll(".ab-heroWord");
      const pinLengthInViewports = 2.7;
      const firstCardEnd = 1.08 / pinLengthInViewports;
      const secondCardEnd = 1.92 / pinLengthInViewports;
      const secondHeadingEnd = 2.16 / pinLengthInViewports;
      const thirdCardEnd = 2.46 / pinLengthInViewports;

      gsap.set(words, { color: HEADING_GREY, autoAlpha: 0 });
      gsap.set(highlight, { scaleX: 0 });
      gsap.set(cells, {
        backgroundColor: VIOLET,
        autoAlpha: 0,
      });
      gsap.set([gridCaption, endingCaption], {
        y: 32,
        autoAlpha: 0,
      });
      gsap.set(secondHeading, { y: () => window.innerHeight });
      gsap.set(thirdHeading, { y: () => window.innerHeight });
      gsap.set(firstCardContent, { yPercent: 0 });
      gsap.set(secondWords, { color: HEADING_GREY, autoAlpha: 0 });
      gsap.set(secondHighlight, { scaleX: 0 });

      const secondHeadingTimeline = gsap.timeline({
        paused: true,
        defaults: { ease: "none" },
      });

      secondHeadingTimeline
        .to(
          secondWords,
          {
            autoAlpha: 1,
            duration: 0.22,
            stagger: 0.24,
          },
          0.1,
        )
        .to(
          secondWords,
          {
            color: "#121212",
            duration: 0.32,
            stagger: 0.24,
          },
          0.2,
        )
        .to(secondHighlight, { scaleX: 1, duration: 0.4 }, 2.85);

      const timeline = gsap.timeline({ defaults: { ease: "none" } });
      let scrollControlsTimeline = false;
      let secondScreenActive = false;
      let replayingFirstCard = false;

      timeline
        .to(
          words,
          {
            autoAlpha: 1,
            duration: 0.18,
            stagger: 0.085,
          },
          0.18,
        )
        .to(
          words,
          {
            color: "#121212",
            duration: 0.24,
            stagger: 0.085,
          },
          0.28,
        )
        .to(
          cells,
          {
            autoAlpha: 1,
            duration: 0.16,
            stagger: 0.01,
          },
          1.28,
        )
        .to(
          clearCells,
          {
            backgroundColor: LAVENDER,
            duration: 0.32,
            stagger: { each: 0.008, from: "random" },
          },
          2.85,
        )
        .to(
          winnerCells,
          {
            backgroundColor: VIOLET,
            scale: 1.12,
            duration: 0.2,
            stagger: 0.035,
          },
          4.9,
        )
        .to(
          winnerCells,
          {
            scale: 1,
            duration: 0.2,
            stagger: 0.035,
          },
          5.2,
        )
        .to(highlight, { scaleX: 1, duration: 0.32 }, 4.9)
        .to(
          gridCaption,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.4,
          },
          1.28,
        )
        .to(
          endingCaption,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.22,
          },
          4.9,
        )
        .to(progressRef.current, { scaleX: 1, duration: 6.43 }, 0);

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${window.innerHeight * pinLengthInViewports}`,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onEnterBack: () => {
          scrollControlsTimeline = true;
          timeline.pause().progress(1);
        },
        onUpdate: (self) => {
          if (self.progress >= firstCardEnd) {
            secondScreenActive = true;
          } else if (
            self.direction < 0 &&
            secondScreenActive &&
            !replayingFirstCard
          ) {
            secondScreenActive = false;
            replayingFirstCard = true;
            scrollControlsTimeline = false;
            timeline.restart();
            secondHeadingTimeline.progress(0);
          }

          if (replayingFirstCard && self.direction > 0) {
            replayingFirstCard = false;
            scrollControlsTimeline = true;
            timeline.pause();
          }

          const heroProgress = Math.min(self.progress / firstCardEnd, 1);
          const screenProgress = Math.min(
            Math.max(
              (self.progress - firstCardEnd) /
                (secondCardEnd - firstCardEnd),
              0,
            ),
            1,
          );
          const secondHeadingProgress = Math.min(
            Math.max(
              (self.progress - secondCardEnd) /
                (secondHeadingEnd - secondCardEnd),
              0,
            ),
            1,
          );
          const thirdCardProgress = Math.min(
            Math.max(
              (self.progress - secondHeadingEnd) /
                (thirdCardEnd - secondHeadingEnd),
              0,
            ),
            1,
          );
          if (self.progress >= firstCardEnd && timeline.progress() < 1) {
            timeline.pause().progress(1);
          }

          if (
            !replayingFirstCard &&
            !scrollControlsTimeline &&
            self.direction < 0
          ) {
            scrollControlsTimeline = true;
            timeline.pause();
          }

          if (scrollControlsTimeline) {
            timeline.progress(heroProgress);
          }

          gsap.set(firstCardContent, { yPercent: -screenProgress * 100 });
          gsap.set(secondHeading, {
            y:
              screenProgress < 1
                ? (1 - screenProgress) * window.innerHeight
                : -thirdCardProgress * window.innerHeight,
          });
          gsap.set(thirdHeading, {
            y: (1 - thirdCardProgress) * window.innerHeight,
          });
          gsap.set(scrollIndicator, { autoAlpha: 1 - screenProgress });
          gsap.set(progress, { autoAlpha: 1 - screenProgress });
          secondHeadingTimeline.progress(secondHeadingProgress);
        },
        onLeave: () => {
          if (timeline.progress() < 1) {
            timeline.pause().progress(1);
          }
          gsap.set(firstCardContent, { yPercent: -100 });
          gsap.set(secondHeading, { y: -window.innerHeight });
          gsap.set(thirdHeading, { y: 0 });
          gsap.set(scrollIndicator, { autoAlpha: 0 });
          gsap.set(progress, { autoAlpha: 0 });
          secondHeadingTimeline.progress(1);
        },
        onLeaveBack: () => {
          secondScreenActive = false;
          gsap.set(firstCardContent, { yPercent: 0 });
          gsap.set(secondHeading, { y: window.innerHeight });
          gsap.set(thirdHeading, { y: window.innerHeight });
          gsap.set(scrollIndicator, { autoAlpha: 1 });
          gsap.set(progress, { autoAlpha: 1 });
          secondHeadingTimeline.progress(0);
        },
      });
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      aria-label="About Vidrow"
      className="ab-hero"
      ref={sectionRef}
    >
      <div className="ab-heroFrame">
        <div className="ab-heroContent">
          <div className="ab-heroCardContent">
            <AboutLabel />
            <div className="ab-heroHeadingWindow">
              <AnimatedHeading
                headingRef={headingRef}
                highlightRef={highlightRef}
              />
            </div>
            <VioletGrid gridRef={gridRef} />
            <div className="ab-heroCaptionWrap">
              <SupportingText textRef={textRef} />
            </div>
          </div>
        </div>
        <div
          aria-labelledby="about-hero-second-title"
          className="ab-heroSecondScreen"
          ref={secondScreenRef}
        >
          <SecondScreenHeading
            headingRef={secondHeadingRef}
            highlightRef={secondHighlightRef}
          />
          <ThirdScreenHeading headingRef={thirdHeadingRef} />
        </div>
        <ScrollIndicator />
        <div className="ab-heroProgress" aria-hidden="true">
          <span ref={progressRef} />
        </div>
      </div>
    </section>
  );
}
