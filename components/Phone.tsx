"use client";

import { useEffect, useRef } from "react";

type Props = { slug: string; name: string; eager?: boolean };

/**
 * Телефон, в котором сам листается сайт.
 * Видео играет только когда телефон на экране; при «уменьшить движение» — статичная картинка.
 */
export default function Phone({ slug, name, eager }: Props) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (v.preload === "none") v.preload = "auto";
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(v);
    return () => io.disconnect();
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
