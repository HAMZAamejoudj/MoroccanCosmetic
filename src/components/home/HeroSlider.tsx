"use client";

import { useEffect, useState } from "react";

export type HeroVideo = {
  /** Desktop source (1080p). */
  src: string;
  /** Lighter source for small screens. */
  mobileSrc?: string;
  /** First frame, shown while loading and for reduced-motion users. */
  poster: string;
};

/**
 * Full-bleed looping background video for the home hero (O&3 style).
 * Reduced-motion users get the still poster instead.
 */
export default function HeroSlider({ video }: { video: HeroVideo }) {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {reduced ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={video.poster} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <video
          className="absolute inset-0 h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster={video.poster}
          aria-hidden
        >
          {video.mobileSrc ? (
            <source src={video.mobileSrc} type="video/mp4" media="(max-width: 767px)" />
          ) : null}
          <source src={video.src} type="video/mp4" />
        </video>
      )}

      {/* Light shade only behind the text column; the rest of the video stays clear. */}
      <div className="absolute inset-0 bg-[hsl(var(--shade)/0.42)] md:hidden" />
      <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-[hsl(var(--shade)/0.72)] via-[hsl(var(--shade)/0.28)] via-55% to-transparent" />
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[hsl(var(--shade)/0.55)] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[hsl(var(--shade)/0.45)] to-transparent" />
    </div>
  );
}
