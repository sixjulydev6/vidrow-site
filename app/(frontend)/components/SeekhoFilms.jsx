"use client";

import { lazy, Suspense, useEffect, useState } from "react";

// the player downloads only once a video is played (see StreamPlayer.jsx)
const StreamPlayer = lazy(() => import("./StreamPlayer"));

const STREAM = "https://customer-np97ccync4jeshuk.cloudflarestream.com";

// only one film plays at a time
let stopActive = null;

function Film({ film }) {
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

  // a film from YouTube or Instagram (added in the CMS) plays in their own player
  const poster = film.yt
    ? `https://i.ytimg.com/vi/${film.yt}/hqdefault.jpg`
    : film.instagram
      ? null
      : `${STREAM}/${film.video}/thumbnails/thumbnail.jpg?time=${film.thumb || 2}s&height=900`;

  if (film.instagram) {
    return (
      <div className="csk-film csk-film--embed">
        <iframe
          src={`https://www.instagram.com/${film.instagramType || "reel"}/${film.instagram}/embed/`}
          title={film.alt || "Instagram video"}
          loading="lazy"
          allowFullScreen
        />
      </div>
    );
  }

  const still = (
    <button type="button" className="csk-filmPlay" onClick={() => setPlaying(true)} aria-label={`Play video: ${film.alt}`}>
      <img src={poster} alt={film.alt} loading="lazy" decoding="async" />
      <span className="csk-filmMark" aria-hidden="true">
        <i />
      </span>
    </button>
  );

  return (
    <div className="csk-film">
      {playing ? (
        film.yt ? (
          <iframe
            className="csk-filmYt"
            src={`https://www.youtube-nocookie.com/embed/${film.yt}?autoplay=1&rel=0&playsinline=1`}
            title={film.alt || "YouTube video"}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <Suspense fallback={still}>
            <StreamPlayer video={film.video} poster={poster} />
          </Suspense>
        )
      ) : (
        still
      )}
    </div>
  );
}

/** The Mandar Chandwadkar films from the Seekho campaign page. Each card shows the
 *  film's own still; clicking it plays the film in place. */
export default function SeekhoFilms({ films, captions, className = "" }) {
  return (
    <div className={`csk-films ${className}`.trim()}>
      {films.map((f, i) =>
        captions ? (
          <figure className="ccj-style" key={`${f.video || f.yt || f.instagram}-${i}`}>
            <Film film={f} />
            <figcaption>{captions[i]}</figcaption>
          </figure>
        ) : (
          <Film key={`${f.video || f.yt || f.instagram}-${i}`} film={f} />
        )
      )}
    </div>
  );
}
