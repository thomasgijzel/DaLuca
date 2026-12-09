"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  poster: string;
  /** Accessible description of what the clip shows. */
  label: string;
  className?: string;
  /** Show a sound on/off toggle (clip must have an audio track). */
  soundToggle?: boolean;
  /** Load the file right away (hero) instead of when it nears the viewport. */
  eager?: boolean;
  /** Position override for the control buttons. */
  controlsClassName?: string;
  /** Extra classes for the <video> element. */
  videoClassName?: string;
  /** Overlay content (e.g. a badge), rendered above the video. */
  children?: React.ReactNode;
};

/**
 * Muted, looping clip that only plays while on screen.
 * Respects prefers-reduced-motion (no autoplay) and always offers a pause button (WCAG 2.2.2).
 */
export function LiveVideo({
  src,
  poster,
  label,
  className,
  soundToggle = false,
  eager = false,
  controlsClassName,
  videoClassName,
  children,
}: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const userPaused = useRef(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) userPaused.current = true;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (video.preload === "none") video.preload = "auto";
          if (!userPaused.current) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: "200px 0px", threshold: 0.25 },
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  const togglePlay = () => {
    const video = ref.current;
    if (!video) return;
    if (video.paused) {
      userPaused.current = false;
      video.play().catch(() => {});
    } else {
      userPaused.current = true;
      video.pause();
    }
  };

  const toggleSound = () => {
    const video = ref.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
    if (!video.muted && video.paused) togglePlay();
  };

  const btn =
    "grid size-11 place-items-center rounded-full border border-white/15 bg-ink-950/60 text-ink-50 backdrop-blur-md transition-colors hover:border-gold-400 hover:text-gold-300";

  return (
    <div className={cn("relative overflow-hidden bg-ink-900", className)}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload={eager ? "auto" : "none"}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className={cn("size-full object-cover", videoClassName)}
      />
      {children}
      <div className={cn("absolute bottom-3 right-3 z-10 flex gap-2", controlsClassName)}>
        {soundToggle && (
          <button type="button" onClick={toggleSound} className={btn} aria-pressed={!muted} aria-label={muted ? "Geluid aan" : "Geluid uit"}>
            {muted ? <VolumeX className="size-4" aria-hidden /> : <Volume2 className="size-4" aria-hidden />}
          </button>
        )}
        <button type="button" onClick={togglePlay} className={btn} aria-label={playing ? "Video pauzeren" : "Video afspelen"}>
          {playing ? <Pause className="size-4 fill-current" aria-hidden /> : <Play className="ml-0.5 size-4 fill-current" aria-hidden />}
        </button>
      </div>
    </div>
  );
}
