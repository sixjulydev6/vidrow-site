"use client";

import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import TagMark from "./TagMark";

const WINNERS = new Set([12, 27, 34, 51, 68, 85, 92]);
const GRID_CELLS = Array.from({ length: 100 }, (_, index) => index);
const YELLOW_GRID_COLUMNS = 48;
const YELLOW_GRID_ROWS = 32;
const YELLOW_GRID_CELLS = Array.from(
  { length: YELLOW_GRID_COLUMNS * YELLOW_GRID_ROWS },
  (_, index) => index,
);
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
    <div className="ab-heroThirdCard" ref={headingRef}>
      <div className="ab-heroThirdTags" aria-hidden="true">
        <span className="ab-heroThirdTag ab-heroThirdTag--growth">
          <img src="/Text.svg" alt="" />
          <span className="ab-heroThirdTagText">
            Hire a growth team<span className="ab-heroThirdTagStrike" />
          </span>
        </span>
        <span className="ab-heroThirdTag ab-heroThirdTag--brief">
          <img src="/Text.svg" alt="" />
          <span className="ab-heroThirdTagText">
            Brief → wait → revise<span className="ab-heroThirdTagStrike" />
          </span>
        </span>
        <span className="ab-heroThirdTag ab-heroThirdTag--production">
          <img src="/Text.svg" alt="" />
          <span className="ab-heroThirdTagText">
            Find a production house<span className="ab-heroThirdTagStrike" />
          </span>
        </span>
        <span className="ab-heroThirdTag ab-heroThirdTag--meta">
          <img src="/Text.svg" alt="" />
          <span className="ab-heroThirdTagText">
            Run Meta ads<span className="ab-heroThirdTagStrike" />
          </span>
        </span>
        <span className="ab-heroThirdTag ab-heroThirdTag--google">
          <img src="/Text.svg" alt="" />
          <span className="ab-heroThirdTagText">
            Run Google ads<span className="ab-heroThirdTagStrike" />
          </span>
        </span>
        <span className="ab-heroThirdTag ab-heroThirdTag--socials">
          <img src="/Text.svg" alt="" />
          <span className="ab-heroThirdTagText">
            Post daily on socials<span className="ab-heroThirdTagStrike" />
          </span>
        </span>
        <span className="ab-heroThirdTag ab-heroThirdTag--retainer">
          <img src="/Text.svg" alt="" />
          <span className="ab-heroThirdTagText">
            Sign an agency retainer<span className="ab-heroThirdTagStrike" />
          </span>
        </span>
        <span className="ab-heroThirdTag ab-heroThirdTag--metrics">
          <img src="/Text.svg" alt="" />
          <span className="ab-heroThirdTagText">
            Chase vanity metrics<span className="ab-heroThirdTagStrike" />
          </span>
        </span>
      </div>
      <h2
        aria-label="But most startups get handed a generic marketing playbook."
        className="ab-heroSecondHeading ab-heroThirdHeading"
        id="about-hero-third-title"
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
      <h2
        aria-label="Startups need more than traditional marketing."
        className="ab-heroSecondHeading ab-heroThirdHeading ab-heroThirdNextHeading"
      >
        <HeroWord>Startups</HeroWord>{" "}
        <HeroWord>need</HeroWord>{" "}
        <HeroWord>more</HeroWord>{" "}
        <HeroWord>than</HeroWord>{" "}
        <mark className="ab-heroThirdHighlight">
          <span
            aria-hidden="true"
            className="ab-heroThirdHighlightBg"
          />
          <HeroWord>traditional</HeroWord>{" "}
          <HeroWord>marketing</HeroWord>
        </mark>
        <HeroWord>.</HeroWord>
      </h2>
    </div>
  );
}

function FourthScreenCard({ cardRef }) {
  return (
    <div
      aria-labelledby="about-hero-fourth-title"
      className="ab-heroFourthCard"
      ref={cardRef}
    >
      <h2
        aria-label="It needs to be fast, edgy and experimental."
        className="ab-heroSecondHeading ab-heroFourthHeading"
        id="about-hero-fourth-title"
      >
        <HeroWord>It</HeroWord>{" "}
        <HeroWord>needs</HeroWord>{" "}
        <HeroWord>to</HeroWord>{" "}
        <HeroWord>be</HeroWord>{" "}
        <mark className="ab-heroThirdHighlight ab-heroFourthHighlight">
          <span
            aria-hidden="true"
            className="ab-heroThirdHighlightBg"
          />
          <HeroWord>fast,</HeroWord>{" "}
          <HeroWord>edgy</HeroWord>
        </mark>{" "}
        <HeroWord>and</HeroWord>{" "}
        <HeroWord>experimental.</HeroWord>
      </h2>
      <p className="ab-heroFourthSupport">
        Not slow, expensive and conservative.
      </p>
    </div>
  );
}

function FifthScreenCard({ cardRef }) {
  return (
    <div
      aria-labelledby="about-hero-fifth-title"
      className="ab-heroFifthCard"
      ref={cardRef}
    >
      <h2
        aria-label="Startups need a growth partner. Not an agency."
        className="ab-heroSecondHeading ab-heroFifthHeading"
        id="about-hero-fifth-title"
      >
        <HeroWord>Startups</HeroWord>{" "}
        <HeroWord>need</HeroWord>{" "}
        <HeroWord>a</HeroWord>{" "}
        <HeroWord>growth</HeroWord>{" "}
        <HeroWord>partner.</HeroWord>
        <br />
        <HeroWord>Not</HeroWord>{" "}
        <HeroWord>an</HeroWord>{" "}
        <HeroWord>agency.</HeroWord>
      </h2>
      <div className="ab-heroFifthComparisons">
        <section
          aria-labelledby="about-hero-agency-title"
          className="ab-heroFifthComparison"
        >
          <div className="ab-heroFifthComparisonHeading">
            <h3 id="about-hero-agency-title">Agency</h3>
            <p>Brings the same box every time.</p>
          </div>
          <div className="ab-heroFifthArtwork">
            <img
              alt="Startup board with a fixed set of violet squares and outlined spaces"
              className="ab-heroFifthBoard"
              src="/agency-board.svg"
            />
            <img
              alt="A fixed six-square agency box"
              className="ab-heroFifthShape ab-heroFifthShape--agency"
              src="/agency-box.svg"
            />
          </div>
        </section>
        <section
          aria-labelledby="about-hero-growth-title"
          className="ab-heroFifthComparison"
        >
          <div className="ab-heroFifthComparisonHeading">
            <h3 id="about-hero-growth-title">Growth partner</h3>
            <p>Changes shape to fit you.</p>
          </div>
          <div className="ab-heroFifthArtwork">
            <img
              alt="Startup board with a fixed set of violet squares and outlined spaces"
              className="ab-heroFifthBoard"
              src="/growth-partner-board.svg"
            />
            <img
              alt="A flexible growth-partner shape"
              className="ab-heroFifthShape ab-heroFifthShape--growth"
              src="/growth-partner-outline.svg"
            />
          </div>
        </section>
      </div>
      <div aria-label="Diagram legend" className="ab-heroFifthLegend">
        <span>
          <i className="ab-heroFifthLegendMark ab-heroFifthLegendMark--startup" />
          Startup
        </span>
        <span>
          <i className="ab-heroFifthLegendMark ab-heroFifthLegendMark--needs" />
          What it needs
        </span>
      </div>
    </div>
  );
}

function SixthScreenCard({ cardRef, gridRef, imageRef }) {
  return (
    <div
      aria-label="Vidrow logo surrounded by an expanding yellow square grid"
      className="ab-heroSixthCard"
      ref={cardRef}
    >
      <div
        aria-hidden="true"
        className="ab-heroSixthGrid"
        ref={gridRef}
      >
        {YELLOW_GRID_CELLS.map((cell) => (
          <span
            className="ab-heroSixthSquare"
            data-grid-column={cell % YELLOW_GRID_COLUMNS}
            data-grid-row={Math.floor(cell / YELLOW_GRID_COLUMNS)}
            key={cell}
          />
        ))}
      </div>
      <img
        alt="Vidrow"
        className="ab-heroSixthImage"
        height="80"
        ref={imageRef}
        src="/vi.svg"
        width="80"
      />
    </div>
  );
}

function SeventhScreenCard({ cardRef, labelRef }) {
  return (
    <div
      aria-labelledby="about-hero-seventh-title"
      className="ab-heroSeventhCard"
      ref={cardRef}
    >
      <div className="ab-heroSeventhMessage">
        <div className="ab-heroSeventhLabel" ref={labelRef}>
          <span>Vidrow</span>
          <i aria-hidden="true" />
        </div>
        <h2
          aria-label="We built Vidrow to help founders reach their next fundraise milestone faster."
          id="about-hero-seventh-title"
        >
          <HeroWord>We</HeroWord>{" "}
          <HeroWord>built</HeroWord>{" "}
          <HeroWord>Vidrow</HeroWord>{" "}
          <HeroWord>to</HeroWord>{" "}
          <HeroWord>help</HeroWord>{" "}
          <HeroWord>founders</HeroWord>{" "}
          <HeroWord>reach</HeroWord>
          <br />
          <HeroWord>their</HeroWord>{" "}
          <HeroWord>next</HeroWord>{" "}
          <HeroWord>fundraise</HeroWord>{" "}
          <HeroWord>milestone</HeroWord>{" "}
          <HeroWord>faster.</HeroWord>
        </h2>
      </div>
    </div>
  );
}

function EighthScreenCard({ cardRef }) {
  return (
    <div
      aria-labelledby="about-hero-eighth-title"
      className="ab-heroEighthCard"
      ref={cardRef}
    >
      <div className="ab-heroEighthMessage">
        <h2 id="about-hero-eighth-title">
        <span className="ab-heroEighthWord">We</span>{" "}
        <span className="ab-heroEighthWord">think</span>{" "}
        <span className="ab-heroEighthWord">in</span>{" "}
        <span className="ab-heroEighthWord">systems</span>{" "}
        <span className="ab-heroEighthWord">and</span>{" "}
        <span className="ab-heroEighthWord">stay</span>
          <br />
        <span className="ab-heroEighthWord">close</span>{" "}
        <span className="ab-heroEighthWord">to</span>{" "}
        <span className="ab-heroEighthWord">revenue.</span>
      </h2>
      <p className="ab-heroEighthSupport">
        <span>We measure what investors measure,</span>
        <br />
        <span>
          and make sure you hit{" "}
          <strong>your next fundraise goal months early.</strong>
        </span>
      </p>
      </div>
    </div>
  );
}

function NinthResultsCard({ cardRef }) {
  return (
    <div
      aria-labelledby="about-hero-ninth-title"
      className="ab-heroNinthCard"
      ref={cardRef}
    >
      <div className="ab-heroNinthMessage">
        <img
          alt="Result"
          className="ab-heroNinthLabel"
          height="28"
          src="/result.svg"
          width="60"
        />
        <h2 id="about-hero-ninth-title">
          <span className="ab-heroNinthPercentCurrent">
            1%
          </span>
        </h2>
        <p className="ab-heroNinthSupport">
          <span>of partnering startups successfully raise</span>
          <br />
          <span className="ab-heroNinthSupportExtension">
            <span>their</span>{" "}
            <span>next</span>{" "}
            <span>round</span>{" "}
            <span>while</span>{" "}
            <span>working</span>{" "}
            <span>with</span>{" "}
            <span>us</span>
          </span>
        </p>
      </div>
    </div>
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
  const fourthCardRef = useRef(null);
  const fifthCardRef = useRef(null);
  const sixthCardRef = useRef(null);
  const sixthGridRef = useRef(null);
  const sixthImageRef = useRef(null);
  const seventhCardRef = useRef(null);
  const seventhLabelRef = useRef(null);
  const eighthCardRef = useRef(null);
  const ninthCardRef = useRef(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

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
    const fourthCard = fourthCardRef.current;
    const fifthCard = fifthCardRef.current;
    const sixthCard = sixthCardRef.current;
    const sixthGrid = sixthGridRef.current;
    const seventhCard = seventhCardRef.current;
    const eighthCard = eighthCardRef.current;
    const ninthCard = ninthCardRef.current;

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
      !thirdHeading ||
      !fourthCard ||
      !fifthCard ||
      !sixthCard ||
      !sixthGrid ||
      !seventhCard ||
      !eighthCard ||
      !ninthCard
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
      const thirdWords = thirdHeading.querySelectorAll(
        ".ab-heroThirdHeading:not(.ab-heroThirdNextHeading) .ab-heroWord",
      );
      const thirdTags = thirdHeading.querySelectorAll(".ab-heroThirdTag");
      const pinLengthInViewports = 13.6;
      const firstCardEnd = 1.08 / pinLengthInViewports;
      const secondCardEnd = 1.92 / pinLengthInViewports;
      const secondHeadingEnd = 2.16 / pinLengthInViewports;
      const thirdCardEnd = 2.8 / pinLengthInViewports;
      const thirdDropEnd = 3.76 / pinLengthInViewports;
      const thirdHeadingChangeEnd = 4.32 / pinLengthInViewports;
      const thirdMainHeading = thirdHeading.querySelector(
        ".ab-heroThirdHeading:not(.ab-heroThirdNextHeading)",
      );
      const nextThirdHeading = thirdHeading.querySelector(
        ".ab-heroThirdNextHeading",
      );
      const nextThirdWords = nextThirdHeading.querySelectorAll(".ab-heroWord");
      const thirdTagStrikes = thirdHeading.querySelectorAll(
        ".ab-heroThirdTagStrike",
      );
      const thirdHighlight = nextThirdHeading.querySelector(
        ".ab-heroThirdHighlightBg",
      );
      const fourthWords = fourthCard.querySelectorAll(
        ".ab-heroFourthHeading .ab-heroWord",
      );
      const fourthHighlight = fourthCard.querySelector(
        ".ab-heroThirdHighlightBg",
      );
      const fourthSupport = fourthCard.querySelector(".ab-heroFourthSupport");
      const thirdTagCompression = [
        { x: 24, y: 12 },
        { x: 0, y: 30 },
        { x: -24, y: 12 },
        { x: 18, y: 0 },
        { x: -18, y: 0 },
        { x: 22, y: -12 },
        { x: -22, y: -12 },
        { x: 0, y: -24 },
      ];

      const thirdStrikeEnd = 4.84 / pinLengthInViewports;
      const fourthCardStart = thirdStrikeEnd;
      const fourthCardEnd = 5.6 / pinLengthInViewports;
      const fifthCardStart = fourthCardEnd;
      const fifthCardEnd = 7.2 / pinLengthInViewports;
      const sixthCardStart = fifthCardEnd;
      const sixthCardEnd = 8.6 / pinLengthInViewports;
      const seventhCardStart = sixthCardEnd;
      const seventhCardEnd = 10.6 / pinLengthInViewports;
      const eighthCardStart = seventhCardEnd;
      const ninthCardStart = 11.6 / pinLengthInViewports;
      const fifthHeadingWords = fifthCard.querySelectorAll(
        ".ab-heroFifthHeading .ab-heroWord",
      );
      const fifthComparisonHeadings = fifthCard.querySelectorAll(
        ".ab-heroFifthComparisonHeading",
      );
      const fifthArtwork = fifthCard.querySelectorAll(".ab-heroFifthArtwork");
      const fifthLegend = fifthCard.querySelector(".ab-heroFifthLegend");
      const sixthSquares = [
        ...sixthGrid.querySelectorAll(".ab-heroSixthSquare"),
      ];
      const initialYellowSquares = sixthSquares.filter((square) => {
        const row = Number(square.dataset.gridRow);
        const column = Number(square.dataset.gridColumn);
        return row >= 15 && row <= 17 && column >= 22 && column <= 24;
      });
      const seventhHeadingWords = seventhCard.querySelectorAll(
        "#about-hero-seventh-title .ab-heroWord",
      );
      const eighthHeadingWords = eighthCard.querySelectorAll(
        ".ab-heroEighthWord",
      );
      const eighthSupport = eighthCard.querySelector(".ab-heroEighthSupport");
      const ninthPercentCurrent = ninthCard.querySelector(
        ".ab-heroNinthPercentCurrent",
      );
      const ninthPercentValue = { value: 1 };
      const ninthSupportExtension = ninthCard.querySelector(
        ".ab-heroNinthSupportExtension",
      );
      const ninthSupportWords = ninthSupportExtension.querySelectorAll("span");
      const ninthLabel = ninthCard.querySelector(".ab-heroNinthLabel");
      const ninthSupport = ninthCard.querySelector(".ab-heroNinthSupport");
      const seventhLabel = seventhLabelRef.current;

      if (reduceMotion) {
        gsap.set(words, { color: "#121212", autoAlpha: 1 });
        gsap.set(thirdWords, { y: 0, autoAlpha: 1 });
        gsap.set(thirdTags, { y: 0, autoAlpha: 1 });
        gsap.set(nextThirdWords, { autoAlpha: 1 });
        gsap.set(fourthCard, { autoAlpha: 0 });
        gsap.set(fourthWords, { y: 0, autoAlpha: 1 });
        gsap.set(fourthSupport, { y: 0, autoAlpha: 1 });
        gsap.set(fifthCard, { autoAlpha: 0 });
        gsap.set(sixthCard, { autoAlpha: 0 });
        gsap.set(seventhCard, { autoAlpha: 0 });
        gsap.set(eighthCard, { autoAlpha: 0 });
        gsap.set(ninthCard, { autoAlpha: 0 });
        gsap.set(ninthPercentCurrent, { y: -24, autoAlpha: 0 });
        ninthPercentCurrent.textContent = "1%";
        gsap.set(ninthSupportWords, { y: 0, autoAlpha: 1 });
        gsap.set(eighthHeadingWords, { y: 0, autoAlpha: 1 });
        gsap.set(eighthSupport, { y: 0, autoAlpha: 1 });
        gsap.set(seventhHeadingWords, { y: 0, autoAlpha: 1 });
        gsap.set(seventhLabel, { y: 0, autoAlpha: 1 });
        gsap.set(sixthSquares, { autoAlpha: 1 });
        gsap.set(fifthHeadingWords, { y: 0, autoAlpha: 1 });
        gsap.set(
          [fifthComparisonHeadings, fifthArtwork, fifthLegend],
          { y: 0, autoAlpha: 1 },
        );
        gsap.set(thirdHighlight, { scaleX: 0 });
        gsap.set(fourthHighlight, { scaleX: 1 });
        gsap.set(thirdTagStrikes, { scaleX: 0 });
        gsap.set(highlight, { scaleX: 1 });
        gsap.set(cells, {
          backgroundColor: (index, cell) =>
            WINNERS.has(Number(cell.dataset.cellIndex)) ? VIOLET : LAVENDER,
          autoAlpha: 1,
        });
        gsap.set([gridCaption, endingCaption], {
          clearProps: "transform",
          autoAlpha: 1,
        });
        gsap.set(firstCardContent, { y: 0, autoAlpha: 1 });
        gsap.set(secondHeading, { y: 0, autoAlpha: 0 });
        gsap.set(thirdHeading, { y: 0, autoAlpha: 0 });
        gsap.set(nextThirdHeading, { autoAlpha: 0 });
        gsap.set(secondHighlight, { scaleX: 1 });

        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * pinLengthInViewports}`,
          pin: section,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const showFirst = self.progress < firstCardEnd;
            const showSecond =
              self.progress >= firstCardEnd &&
              self.progress < thirdCardEnd;
            const showFourth =
              self.progress >= fourthCardStart &&
              self.progress < fifthCardStart;
            const showFifth = self.progress >= fifthCardStart;
            const showSixth =
              self.progress >= sixthCardStart &&
              self.progress < seventhCardStart;
            const showSeventh =
              self.progress >= seventhCardStart &&
              self.progress < eighthCardStart;
            const showEighth =
              self.progress >= eighthCardStart &&
              self.progress < ninthCardStart;
            const showNinth = self.progress >= ninthCardStart;
            const showThird =
              self.progress >= secondHeadingEnd &&
              !showFourth &&
              !showFifth &&
              !showSixth &&
              !showSeventh &&
              !showEighth &&
              !showNinth;
            const showNextHeading =
              self.progress >= thirdHeadingChangeEnd &&
              !showFourth &&
              !showFifth &&
              !showSixth &&
              !showSeventh &&
              !showEighth &&
              !showNinth;
            const showStrikeAndHighlight =
              self.progress >= thirdHeadingChangeEnd;

            gsap.set(firstCardContent, { autoAlpha: showFirst ? 1 : 0 });
            gsap.set(secondHeading, { autoAlpha: showSecond ? 1 : 0 });
            gsap.set(thirdHeading, { autoAlpha: showThird ? 1 : 0 });
            gsap.set(thirdMainHeading, {
              autoAlpha:
                showThird && self.progress < thirdHeadingChangeEnd ? 1 : 0,
            });
            gsap.set(nextThirdHeading, {
              autoAlpha: showThird && showNextHeading ? 1 : 0,
            });
            gsap.set(fourthCard, { autoAlpha: showFourth ? 1 : 0 });
            gsap.set(fifthCard, {
              autoAlpha:
                showFifth &&
                !showSixth &&
                !showSeventh &&
                !showEighth &&
                !showNinth
                  ? 1
                  : 0,
            });
            gsap.set(sixthCard, {
              autoAlpha: showSixth || showSeventh ? 1 : 0,
            });
            if (!showEighth) {
              gsap.set(seventhCard, { autoAlpha: showSeventh ? 1 : 0 });
            }
            if (!showEighth) {
              gsap.set(eighthCard, { autoAlpha: 0 });
            }
            gsap.set(ninthCard, { autoAlpha: showNinth ? 1 : 0 });
            gsap.set(thirdTags, {
              autoAlpha: showStrikeAndHighlight ? 0.55 : 1,
            });
            gsap.set(thirdTagStrikes, {
              scaleX: showStrikeAndHighlight ? 1 : 0,
            });
            gsap.set(thirdHighlight, {
              scaleX: showStrikeAndHighlight ? 1 : 0,
            });
            gsap.set(secondScreen, {
              autoAlpha:
                showSecond ||
                showThird ||
                showFourth ||
                showFifth ||
                showSixth ||
                showSeventh ||
                showEighth ||
                showNinth
                  ? 1
                  : 0,
            });
          },
          onLeave: () => {
            gsap.set(firstCardContent, { autoAlpha: 0 });
            gsap.set(secondHeading, { autoAlpha: 0 });
            gsap.set(thirdHeading, { autoAlpha: 0 });
            gsap.set(thirdMainHeading, { autoAlpha: 0 });
            gsap.set(nextThirdHeading, { y: -18, autoAlpha: 0 });
            gsap.set(fourthCard, { autoAlpha: 1 });
            gsap.set(fifthCard, { autoAlpha: 0 });
            gsap.set(sixthCard, { autoAlpha: 0 });
            gsap.set(seventhCard, { autoAlpha: 0 });
            gsap.set(eighthCard, { autoAlpha: 0 });
            gsap.set(ninthCard, { autoAlpha: 1 });
            gsap.set(thirdTags, { autoAlpha: 0.55 });
            gsap.set(thirdTagStrikes, { scaleX: 1 });
            gsap.set(thirdHighlight, { scaleX: 1 });
            gsap.set(fourthHighlight, { scaleX: 1 });
            gsap.set(secondScreen, { autoAlpha: 1 });
          },
          onLeaveBack: () => {
            gsap.set(firstCardContent, { autoAlpha: 1 });
            gsap.set(secondHeading, { autoAlpha: 0 });
            gsap.set(thirdHeading, { autoAlpha: 0 });
            gsap.set(thirdMainHeading, { autoAlpha: 0 });
            gsap.set(nextThirdHeading, { autoAlpha: 0 });
            gsap.set(fourthCard, { autoAlpha: 0 });
            gsap.set(fifthCard, { autoAlpha: 0 });
            gsap.set(sixthCard, { autoAlpha: 0 });
            gsap.set(seventhCard, { autoAlpha: 0 });
            gsap.set(eighthCard, { autoAlpha: 0 });
            gsap.set(ninthCard, { autoAlpha: 0 });
            gsap.set(thirdTags, { autoAlpha: 1 });
            gsap.set(thirdTagStrikes, { scaleX: 0 });
            gsap.set(thirdHighlight, { scaleX: 0 });
            gsap.set(fourthHighlight, { scaleX: 0 });
            gsap.set(secondScreen, { autoAlpha: 0 });
          },
        });
        return;
      }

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
      gsap.set(thirdHeading, { y: () => window.innerHeight });
      gsap.set(thirdHeading, { autoAlpha: 1 });
      gsap.set(secondHeading, { y: 18, autoAlpha: 0 });
      gsap.set(firstCardContent, { y: 0, autoAlpha: 1 });
      gsap.set(secondWords, { color: HEADING_GREY, autoAlpha: 0 });
      gsap.set(thirdWords, { y: 16, autoAlpha: 0 });
      gsap.set(thirdTags, { y: -38, autoAlpha: 0 });
      gsap.set(nextThirdHeading, { y: 12, autoAlpha: 0 });
      gsap.set(nextThirdWords, { autoAlpha: 1 });
      gsap.set(fourthCard, { y: 20, autoAlpha: 0 });
      gsap.set(fourthWords, { y: 18, autoAlpha: 0 });
      gsap.set(fourthSupport, { y: 18, autoAlpha: 0 });
      gsap.set(fourthHighlight, { scaleX: 0 });
      gsap.set(fifthCard, { y: 20, autoAlpha: 0 });
      gsap.set(sixthCard, { y: 20, autoAlpha: 0 });
      gsap.set(seventhCard, { y: 16, autoAlpha: 0 });
      gsap.set(eighthCard, { y: 16, autoAlpha: 0 });
      gsap.set(eighthHeadingWords, { y: 38, autoAlpha: 0 });
      gsap.set(eighthSupport, { y: 38, autoAlpha: 0 });
      gsap.set(ninthCard, { y: 16, autoAlpha: 0 });
      gsap.set(ninthLabel, { y: 8, autoAlpha: 0 });
      ninthPercentCurrent.textContent = "1%";
      gsap.set(ninthPercentCurrent, { y: 24, autoAlpha: 0 });
      gsap.set(ninthSupport, { y: 24, autoAlpha: 0 });
      gsap.set(ninthSupportWords, { y: 16, autoAlpha: 0 });
      gsap.set(seventhHeadingWords, { y: 14, autoAlpha: 0 });
      gsap.set(seventhLabel, { y: 8, autoAlpha: 0 });
      gsap.set(sixthSquares, { autoAlpha: 0 });
      gsap.set(initialYellowSquares, { autoAlpha: 1 });
      gsap.set(fifthHeadingWords, { y: 14, autoAlpha: 0 });
      gsap.set(
        [fifthComparisonHeadings, fifthArtwork, fifthLegend],
        { y: 14, autoAlpha: 0 },
      );
      gsap.set(thirdTagStrikes, { scaleX: 0 });
      gsap.set(thirdHighlight, { scaleX: 0 });
      gsap.set(secondHighlight, { scaleX: 0 });

      const firstToSecondTimeline = gsap.timeline({
        paused: true,
        defaults: { ease: "none" },
      });

      firstToSecondTimeline
        .to(firstCardContent, { y: -18, autoAlpha: 0, duration: 0.4 }, 0)
        .to(secondHeading, { y: 0, autoAlpha: 1, duration: 0.4 }, 0);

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

      const thirdCardTimeline = gsap.timeline({
        paused: true,
        defaults: { ease: "none" },
      });

      thirdCardTimeline
        .to(
          thirdWords,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.16,
            stagger: 0.14,
          },
          0,
        )
        .to(
          thirdTags,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.24,
            stagger: 0.08,
          },
          1.32,
        );

      const thirdTransitionTimeline = gsap.timeline({
        paused: true,
        defaults: { ease: "none" },
      });

      thirdTagCompression.forEach(({ x, y }, index) => {
        thirdTransitionTimeline.to(
          thirdTags[index],
          {
            x,
            y,
            autoAlpha: 0.55,
            duration: 0.56,
          },
          0,
        );
      });
      thirdTransitionTimeline
        .to(
          thirdMainHeading,
          { y: -12, autoAlpha: 0, duration: 0.56 },
          0,
        )
        .to(nextThirdHeading, { y: 0, autoAlpha: 1, duration: 0.56 }, 0);

      const thirdStrikeTimeline = gsap.timeline({
        paused: true,
        defaults: { ease: "none" },
      });

      thirdStrikeTimeline
        .to(thirdTagStrikes, {
          scaleX: 1,
          duration: 0.32,
          stagger: 0.06,
        })
        .to(thirdHighlight, { scaleX: 1, duration: 0.45 }, 0);

      const fourthCardTimeline = gsap.timeline({
        paused: true,
        defaults: { ease: "none" },
      });

      fourthCardTimeline
        .to(thirdHeading, { y: -18, autoAlpha: 0, duration: 0.18 }, 0)
        .to(fourthCard, { y: 0, autoAlpha: 1, duration: 0.18 }, 0.18)
        .to(
          fourthWords,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.1,
            stagger: 0.07,
          },
          0.2,
        )
        .to(fourthHighlight, { scaleX: 1, duration: 0.27 }, 0.8)
        .to(
          fourthSupport,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.3,
          },
          1.08,
        );

      const fifthCardTimeline = gsap.timeline({
        paused: true,
        defaults: { ease: "none" },
      });

      fifthCardTimeline
        .to(fifthCard, { y: 0, autoAlpha: 1, duration: 0.2 }, 0.08)
        .to(
          fifthHeadingWords,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.12,
            stagger: 0.08,
          },
          0.24,
        )
        .to(
          fifthComparisonHeadings,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.2,
            stagger: 0.16,
          },
          0.82,
        )
        .to(
          fifthArtwork,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.22,
            stagger: 0.18,
          },
          1.28,
        )
        .to(fifthLegend, { y: 0, autoAlpha: 1, duration: 0.2 }, 1.82);

      const sixthCardTimeline = gsap.timeline({
        paused: true,
        defaults: { ease: "none" },
      });

      sixthCardTimeline
        .to(fifthCard, { y: -18, autoAlpha: 0, duration: 0.16 }, 0)
        .to(sixthCard, { y: 0, autoAlpha: 1, duration: 0.2 }, 0.08)
        .to(
          sixthSquares,
          {
            autoAlpha: 1,
            duration: 0.2,
            stagger: {
              each: 0.035,
              from: "center",
              grid: [YELLOW_GRID_ROWS, YELLOW_GRID_COLUMNS],
            },
          },
          0.16,
        );

      const seventhCardTimeline = gsap.timeline({
        paused: true,
        defaults: { ease: "none" },
      });

      seventhCardTimeline.to(
        seventhCard,
        { y: 0, autoAlpha: 1, duration: 0.3 },
        0,
      )
        .to(
          seventhLabel,
          { y: 0, autoAlpha: 1, duration: 0.16 },
          0.14,
        )
        .to(
          seventhHeadingWords,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.12,
            stagger: 0.09,
          },
          0.34,
        )
        .to({}, { duration: 0.5 }, 1.5);

      const eighthCardTimeline = gsap.timeline({
        paused: true,
        defaults: { ease: "none" },
      });

      eighthCardTimeline
        .to(seventhCard, { y: -16, autoAlpha: 0, duration: 0.24 }, 0)
        .to(eighthCard, { y: 0, autoAlpha: 1, duration: 0.24 }, 0.06)
        .to(
          eighthHeadingWords,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.12,
            stagger: 0.09,
          },
          0.32,
        )
        .to(
          eighthSupport,
          { y: 0, autoAlpha: 1, duration: 0.24 },
          1.28,
        )
        .to({}, { duration: 0.4 }, 1.52);

      const ninthCardTimeline = gsap.timeline({
        paused: true,
        defaults: { ease: "none" },
      });

      ninthCardTimeline
        .to(eighthCard, { y: -16, autoAlpha: 0, duration: 0.24 }, 0)
        .to(ninthCard, { y: 0, autoAlpha: 1, duration: 0.24 }, 0.06)
        .to(ninthLabel, { y: 0, autoAlpha: 1, duration: 0.16 }, 0.2)
        .to(ninthPercentCurrent, { y: 0, autoAlpha: 1, duration: 0.24 }, 0.32)
        .to(
          ninthPercentValue,
          {
            value: 90,
            duration: 0.52,
            snap: { value: 1 },
            onUpdate: () => {
              ninthPercentCurrent.textContent =
                `${Math.round(ninthPercentValue.value)}%`;
            },
          },
          0.38,
        )
        .to(ninthSupport, { y: 0, autoAlpha: 1, duration: 0.22 }, 0.78)
        .to(
          ninthSupportWords,
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.12,
            stagger: 0.1,
          },
          1.04,
        )
        .to({}, { duration: 0.3 }, 1.82);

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
        pin: section,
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
          const firstToSecondProgress = Math.min(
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
          const thirdRevealProgress = Math.min(
            Math.max(
              (self.progress - secondHeadingEnd) /
                (thirdDropEnd - secondHeadingEnd),
              0,
            ),
            1,
          );
          const thirdTransitionProgress = Math.min(
            Math.max(
              (self.progress - thirdDropEnd) /
                (thirdHeadingChangeEnd - thirdDropEnd),
              0,
            ),
            1,
          );
          const thirdStrikeProgress = Math.min(
            Math.max(
              (self.progress - thirdHeadingChangeEnd) /
                (thirdStrikeEnd - thirdHeadingChangeEnd),
              0,
            ),
            1,
          );
          const fourthCardProgress = Math.min(
            Math.max(
              (self.progress - fourthCardStart) /
                (fourthCardEnd - fourthCardStart),
              0,
            ),
            1,
          );
          const fifthCardProgress = Math.min(
            Math.max(
              (self.progress - fifthCardStart) /
                (fifthCardEnd - fifthCardStart),
              0,
            ),
            1,
          );
          const sixthCardProgress = Math.min(
            Math.max(
              (self.progress - sixthCardStart) /
                (sixthCardEnd - sixthCardStart),
              0,
            ),
            1,
          );
          const seventhCardProgress = Math.min(
            Math.max(
              (self.progress - seventhCardStart) /
                (seventhCardEnd - seventhCardStart),
              0,
            ),
            1,
          );
          const eighthCardProgress = Math.min(
            Math.max(
              (self.progress - eighthCardStart) /
                (ninthCardStart - eighthCardStart),
              0,
            ),
            1,
          );
          const ninthCardProgress = Math.min(
            Math.max(
              (self.progress - ninthCardStart) /
                (1 - ninthCardStart),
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

          firstToSecondTimeline.progress(firstToSecondProgress);
          if (self.progress >= secondCardEnd) {
            gsap.set(secondHeading, {
              y: -thirdCardProgress * window.innerHeight,
            });
          }
          gsap.set(thirdHeading, {
            y: (1 - thirdCardProgress) * window.innerHeight,
          });
          gsap.set(scrollIndicator, { autoAlpha: 1 - screenProgress });
          gsap.set(progress, { autoAlpha: 1 - screenProgress });
          secondHeadingTimeline.progress(secondHeadingProgress);
          thirdCardTimeline.progress(thirdRevealProgress);
          thirdTransitionTimeline.progress(thirdTransitionProgress);
          thirdStrikeTimeline.progress(thirdStrikeProgress);
          fourthCardTimeline.progress(fourthCardProgress);
          if (self.progress >= fifthCardStart) {
            const fourthExitProgress = Math.min(fifthCardProgress / 0.12, 1);
            gsap.set(fourthCard, {
              y: -18 * fourthExitProgress,
              autoAlpha: 1 - fourthExitProgress,
            });
          }
          fifthCardTimeline.progress(fifthCardProgress);
          sixthCardTimeline.progress(sixthCardProgress);
          seventhCardTimeline.progress(seventhCardProgress);
          eighthCardTimeline.progress(eighthCardProgress);
          ninthCardTimeline.progress(ninthCardProgress);
        },
        onLeave: () => {
          if (timeline.progress() < 1) {
            timeline.pause().progress(1);
          }
          gsap.set(firstCardContent, { y: -18, autoAlpha: 0 });
          gsap.set(secondHeading, { y: -window.innerHeight });
          gsap.set(thirdHeading, { y: 0 });
          gsap.set(scrollIndicator, { autoAlpha: 0 });
          gsap.set(progress, { autoAlpha: 0 });
          secondHeadingTimeline.progress(1);
          thirdCardTimeline.progress(1);
          thirdTransitionTimeline.progress(1);
          thirdStrikeTimeline.progress(1);
          fourthCardTimeline.progress(1);
          fifthCardTimeline.progress(1);
          sixthCardTimeline.progress(1);
          seventhCardTimeline.progress(1);
          eighthCardTimeline.progress(1);
          ninthCardTimeline.progress(1);
          gsap.set(fourthCard, { y: -18, autoAlpha: 0 });
          gsap.set(sixthCard, { y: 0, autoAlpha: 0 });
          gsap.set(seventhCard, { autoAlpha: 0 });
          gsap.set(eighthCard, { y: 0, autoAlpha: 0 });
          gsap.set(ninthCard, { y: 0, autoAlpha: 1 });
        },
        onLeaveBack: () => {
          secondScreenActive = false;
          gsap.set(firstCardContent, { y: 0, autoAlpha: 1 });
          gsap.set(secondHeading, { y: 18, autoAlpha: 0 });
          gsap.set(thirdHeading, { y: window.innerHeight });
          gsap.set(scrollIndicator, { autoAlpha: 1 });
          gsap.set(progress, { autoAlpha: 1 });
          secondHeadingTimeline.progress(0);
          firstToSecondTimeline.progress(0);
          thirdCardTimeline.progress(0);
          thirdTransitionTimeline.progress(0);
          thirdStrikeTimeline.progress(0);
          fourthCardTimeline.progress(0);
          fifthCardTimeline.progress(0);
          sixthCardTimeline.progress(0);
          seventhCardTimeline.progress(0);
          eighthCardTimeline.progress(0);
          ninthCardTimeline.progress(0);
          gsap.set(sixthCard, { y: 20, autoAlpha: 0 });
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
          <div className="ab-heroCardStack">
            <SecondScreenHeading
              headingRef={secondHeadingRef}
              highlightRef={secondHighlightRef}
            />
            <ThirdScreenHeading headingRef={thirdHeadingRef} />
            <FourthScreenCard cardRef={fourthCardRef} />
            <FifthScreenCard cardRef={fifthCardRef} />
            <SixthScreenCard
              cardRef={sixthCardRef}
              gridRef={sixthGridRef}
              imageRef={sixthImageRef}
            />
            <SeventhScreenCard
              cardRef={seventhCardRef}
              labelRef={seventhLabelRef}
            />
            <EighthScreenCard cardRef={eighthCardRef} />
            <NinthResultsCard cardRef={ninthCardRef} />
          </div>
        </div>
        <ScrollIndicator />
        <div className="ab-heroProgress" aria-hidden="true">
          <span ref={progressRef} />
        </div>
      </div>
    </section>
  );
}
