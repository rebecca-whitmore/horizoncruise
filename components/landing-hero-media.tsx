"use client";

import { useEffect, useRef, useState } from "react";
import styles from "@/app/landing.module.css";

type LandingHeroMediaProps = {
  fallbackSrc: string;
  videoUrl?: string;
};

export function LandingHeroMedia({ fallbackSrc, videoUrl }: LandingHeroMediaProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reduceMotion.matches && videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  function togglePlayback() {
    const video = videoRef.current;
    if (!video) return;

    if (video.paused) {
      void video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  }

  return (
    <div className={styles.media}>
      {/* A still image remains underneath the optional video as its loading fallback. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={styles.fallbackImage} src={fallbackSrc} alt="" />

      {videoUrl ? (
        <>
          <video
            ref={videoRef}
            className={`${styles.video} ${videoReady ? styles.videoReady : ""}`}
            autoPlay
            aria-hidden="true"
            muted
            loop
            playsInline
            preload="metadata"
            poster={fallbackSrc}
            onCanPlay={() => setVideoReady(true)}
          >
            <source src={videoUrl} type="video/mp4" />
          </video>
          {videoReady ? (
            <button
              className={styles.motionControl}
              type="button"
              onClick={togglePlayback}
              aria-label={isPlaying ? "Pause background video" : "Play background video"}
            >
              {isPlaying ? "Pause motion" : "Play motion"}
            </button>
          ) : null}
        </>
      ) : null}
    </div>
  );
}
