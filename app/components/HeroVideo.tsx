"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

/*
  Full-bleed cinematic hero backdrop: the source clip (milk → premix →
  churn → soft-serve → sprinkles) IS the "show the factory" proof, so it
  carries the hero rather than a decorative 3D scene.

  public/media/hero.mp4|webm (landscape) and hero-m.mp4|webm (portrait,
  served to phones) are pre-processed: the original footage had a
  persistent generator watermark (bottom-right) and a "VINTOP" wordmark
  that typed itself in near the loop's end (a different mark than our
  real header logo — showing both at once read as a mismatch). Both were
  removed at the asset level (feathered mask baked into the encode) —
  see the corresponding globals.css comment. Don't reintroduce raw/
  unprocessed source files here.

  Respects prefers-reduced-motion and Save-Data / constrained connections:
  either disables autoplay and shows the static poster frame instead. The
  decision depends on browser-only APIs, so it's read via
  useSyncExternalStore (server snapshot = poster) rather than flipped
  after mount — same pattern ThemeWidget uses for the same reason. A
  second store picks the portrait cut below 768px and re-evaluates on
  resize/rotation across that breakpoint.

  navigator.connection (saveData/effectiveType) only exists in Chromium —
  Safari and Firefox always read as unconstrained, so a genuinely slow
  connection there would otherwise still attempt to play. onError is the
  browser-agnostic backstop: once every <source> fails to load, the video
  element itself fires "error" and we fall back to the poster image
  instead of a blank frame (see the videoFailed state below for how that
  resets across the mobile/desktop breakpoint).
*/

const MOBILE_QUERY = "(max-width: 767px)";

const DESKTOP_SOURCES = {
  webm: "/media/hero.webm",
  mp4: "/media/hero.mp4",
  poster: "/media/hero-poster.jpg",
};

const MOBILE_SOURCES = {
  webm: "/media/hero-m.webm",
  mp4: "/media/hero-m.mp4",
  poster: "/media/hero-poster-m.jpg",
};

function noopSubscribe() {
  return () => {};
}

function subscribeViewport(onChange: () => void) {
  const mql = window.matchMedia(MOBILE_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

function getIsMobile(): boolean {
  return window.matchMedia(MOBILE_QUERY).matches;
}

function getPlayDecision(): boolean {
  const reduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
  };
  const conn = nav.connection;
  const constrained =
    conn?.saveData === true ||
    conn?.effectiveType === "slow-2g" ||
    conn?.effectiveType === "2g" ||
    conn?.effectiveType === "3g";
  return !reduced && !constrained;
}

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const playVideo = useSyncExternalStore(
    noopSubscribe,
    getPlayDecision,
    () => false,
  );
  // Server assumes desktop; the correct cut is picked on hydration and
  // whenever the viewport crosses the breakpoint.
  const isMobile = useSyncExternalStore(
    subscribeViewport,
    getIsMobile,
    () => false,
  );
  const sources = isMobile ? MOBILE_SOURCES : DESKTOP_SOURCES;

  // Tracks a load/playback failure so onError below can fall back to the
  // poster (see file header). Cleared during render rather than in an
  // effect — the "adjusting state on a prop change" pattern from the
  // React docs — so crossing the breakpoint gives the newly-swapped
  // source its own fresh try instead of staying stuck on the other
  // cut's failure.
  const [videoFailed, setVideoFailed] = useState(false);
  const [failedCut, setFailedCut] = useState(isMobile);
  if (failedCut !== isMobile) {
    setFailedCut(isMobile);
    setVideoFailed(false);
  }
  const showVideo = playVideo && !videoFailed;

  // Swapping <source> src does not reload a <video> on its own; the key
  // remount below does, and this replays it after autoplay settles.
  useEffect(() => {
    if (playVideo) videoRef.current?.play().catch(() => {});
  }, [playVideo, isMobile]);

  return (
    <div className="hero-video-stage" aria-hidden="true">
      {showVideo ? (
        <video
          key={isMobile ? "m" : "d"}
          ref={videoRef}
          className="hero-video"
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          poster={sources.poster}
          onError={() => setVideoFailed(true)}
        >
          <source src={sources.webm} type="video/webm" />
          <source src={sources.mp4} type="video/mp4" />
        </video>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={sources.poster}
          alt=""
          className="hero-video hero-video-poster"
        />
      )}
      <div className="hero-video-scrim" />
      <div className="hero-video-vignette" />
    </div>
  );
}
