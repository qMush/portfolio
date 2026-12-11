"use client";

import { useEffect, useRef } from "react";

type Props = { slug: string; name: string; eager?: boolean };

/* ── Играет только одно видео: то, которое сейчас больше всех видно на экране ── */
const ratios = new Map<HTMLVideoElement, number>();
let playing: HTMLVideoElement | null = null;
let io: IntersectionObserver | null = null;

function pickVideo() {
  let best: HTMLVideoElement | null = null;
  let bestRatio = 0.35; // меньше трети на экране — не играем
  if (!document.hidden) {
    ratios.forEach((r, v) => {
      if (r > bestRatio) {
        best = v;
        bestRatio = r;
      }
    });
  }
  if (best === playing) return;
  playing?.pause();
  playing = best;
  if (best) {
    const v = best as HTMLVideoElement;
    if (v.preload === "none") v.preload = "auto";
    v.play().catch(() => {});
  }
}

function getObserver() {
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => ratios.set(e.target as HTMLVideoElement, e.intersectionRatio));
        pickVideo();
      },
      { threshold: [0, 0.2, 0.35, 0.5, 0.65, 0.8, 1] },
    );
    document.addEventListener("visibilitychange", pickVideo);
  }
  return io;
}

/**
 * Телефон, в котором сам листается сайт.
 * Видео играет, только если этот телефон сейчас главный на экране; при «уменьшить движение» — статичная картинка.
 */
export default function Phone({ slug, name, eager }: Props) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const obs = getObserver();
    obs.observe(v);
    return () => {
      obs.unobserve(v);
      ratios.delete(v);
      if (playing === v) {
        v.pause();
        playing = null;
      }
    };
  }, []);

  return (
    <div className="phone">
      <div className="phone__screen">
        <video
          ref={video}
          muted
          loop
          playsInline
          preload={eager ? "auto" : "none"}
          poster={`/works/${slug}-phone.webp`}
          aria-label={`Сайт «${name}» на телефоне`}
        >
          <source src={`/works/${slug}-phone.mp4`} type="video/mp4" />
        </video>
      </div>
    </div>
  );
}
