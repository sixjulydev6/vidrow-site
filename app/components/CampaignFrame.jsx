"use client";

import { lazy, Suspense, useEffect, useState } from "react";

// the player downloads only once a video is played (see StreamPlayer.jsx)
const StreamPlayer = lazy(() => import("./StreamPlayer"));

const STREAM = "https://customer-np97ccync4jeshuk.cloudflarestream.com";

// only one video plays at a time: the frame currently playing registers its
// stop callback here, and starting another one calls it
let stopActive = null;

// one frame on a campaign page: a still, or — when the frame carries a
// Cloudflare Stream `video` id — the video's own thumbnail with a play mark
// on it, swapped for the Video.js player (Cloudflare Stream engine) once it's
// clicked
export default function CampaignFrame({ frame, title, muted = false, useHls = false }) {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    const stop = () => setPlaying(false);
    if (stopActive && stopActive !== stop) stopActive();
    stopActive = stop;
    return () => {
      if (stopActive === stop) stopActive = null;
    };
  }, [playing]);

  if (frame.instagram) {
    const instagramClass = frame.instagramWide ? " cmp-video--instagram-wide" : "";
    return (
      <div className={`cmp-video cmp-video--short cmp-video--instagram${instagramClass}`}>
        <iframe
          className={`cmp-instagram${frame.instagramWide ? " cmp-instagram--wide" : ""}`}
          src={`https://www.instagram.com/${frame.instagramType || "reel"}/${frame.instagram}/embed/`}
          title={frame.alt || title}
          loading="lazy"
          scrolling="no"
          allow="encrypted-media; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  // a YouTube frame: the video's own thumbnail with the play mark, swapped
  // for YouTube's player (privacy-enhanced, no cookies until played) on click
  if (frame.yt) {
    // portrait and square videos use the thumbnail in their own shape
    const ytPoster = `https://i.ytimg.com/vi/${frame.yt}/${frame.short || frame.square ? "oardefault" : "maxresdefault"}.jpg`;
    // older uploads have no full-size thumbnail: YouTube then answers with a
    // tiny grey placeholder, so fall back to the one every video has
    const fallback = (e) => {
      const img = e.currentTarget;
      if (img.dataset.fb) return;
      if (e.type === "error" || img.naturalWidth <= 120) {
        img.dataset.fb = "1";
        img.src = `https://i.ytimg.com/vi/${frame.yt}/hqdefault.jpg`;
      }
    };
    return (
      <div className={`cmp-video${frame.wide ? " cmp-video--wide" : ""}${frame.short ? " cmp-video--short" : ""}${frame.square ? " cmp-video--square" : ""}`}>
        {playing ? (
          <iframe
            className="cmp-yt"
            src={`https://www.youtube-nocookie.com/embed/${frame.yt}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button type="button" className="cmp-videoPlay" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
            <img loading="lazy" decoding="async" className="cmp-videoPoster" src={ytPoster} alt={frame.alt} onLoad={fallback} onError={fallback} />
            <span className="cmp-videoMark" aria-hidden="true">
              <img loading="lazy" decoding="async" src="/play-step.webp" alt="Play" />
            </span>
          </button>
        )}
      </div>
    );
  }

  if (!frame.video) {
    return <img className="cmp-frame" src={frame.src} alt={frame.alt} />;
  }

  const poster = `${STREAM}/${frame.video}/thumbnails/thumbnail.jpg?time=${frame.thumb || 2}s&height=900`;
  const still = (
    <button type="button" className="cmp-videoPlay" onClick={() => setPlaying(true)} aria-label={`Play video: ${title}`}>
      <img loading="lazy" decoding="async" className="cmp-videoPoster" src={poster} alt={frame.alt} />
      <span className="cmp-videoMark" aria-hidden="true">
        <img loading="lazy" decoding="async" src="/play-step.webp" alt="Play" />
      </span>
    </button>
  );

  return (
    <div className={`cmp-video${frame.wide ? " cmp-video--wide" : ""}${frame.short ? " cmp-video--short" : ""}`}>
      {playing ? (
        <Suspense fallback={still}>
          <StreamPlayer video={frame.video} poster={poster} useHls={useHls} muted={muted} hotkey />
        </Suspense>
      ) : (
        still
      )}
    </div>
  );
}
