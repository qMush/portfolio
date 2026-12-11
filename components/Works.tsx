"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Phone from "@/components/Phone";
import { works, type Work } from "@/lib/site";
import { pinProgress, useScrollVar } from "@/lib/scroll";
import { Assemble } from "@/components/Reveal";

/** Светлая подложка → тёмный текст, тёмная → светлый */
function inkFor(hex: string) {
  const n = parseInt(hex.slice(1), 16);
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255];
  return 0.299 * r + 0.587 * g + 0.114 * b > 150 ? "#07080d" : "#eef0f6";
}

function Panel({ w, i }: { w: Work; i: number }) {
  const ink = inkFor(w.accent);
  return (
    <article
      className="work-panel"
      data-reveal="panel"
      style={{ background: w.accent, color: ink, ["--i" as string]: i }}
      aria-label={`${w.kind}: ${w.name}`}
    >
      <div className="work-name">
        <p className="text-lg font-medium opacity-60 sm:text-xl">{w.kind}</p>
        <h3 className="mt-2 font-display text-[15vw] leading-[0.95] font-extrabold tracking-[-0.055em] lg:text-[min(8.5vw,8rem)]">
          {w.name}
        </h3>
        <a
          href={w.url}
          target="_blank"
          rel="noopener noreferrer"
          className="work-link mt-8 inline-flex items-center gap-3 text-lg font-semibold"
          style={{ ["--ink" as string]: ink }}
        >
          Открыть сайт <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="work-shots">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`/works/${w.slug}-desktop.webp`}
          alt={`Сайт «${w.name}» на компьютере`}
          width={1440}
          height={900}
          loading="lazy"
          decoding="async"
          className="work-desktop"
        />
        <div className="work-phone">
          <Phone slug={w.slug} name={w.name} />
        </div>
      </div>
    </article>
  );
}

/**
 * Работы: на ПК секция закрепляется, и пять панелей едут вбок, пока скроллишь вниз.
 * На телефоне — обычный вертикальный список.
 */
export default function Works() {
  const ref = useRef<HTMLElement>(null);
  const [index, setIndex] = useState(0);
  const onChange = useCallback((p: number) => setIndex(Math.min(works.length - 1, Math.round(p * (works.length - 1)))), []);
  useScrollVar(ref, pinProgress, onChange);

  // Пока блок на экране — подсказываем браузеру вынести ленту в отдельный слой (will-change), потом убираем
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => el.classList.toggle("is-live", e.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="works"
      ref={ref}
      className="works relative"
      style={{ ["--n" as string]: works.length }}
      aria-label="Работы"
    >
      <div className="works-stage">
        <div aria-hidden="true" className="works-hud">
          <span className="font-display text-2xl font-bold tracking-[-0.03em]">Работы</span>
          <span className="font-display text-2xl font-bold tabular-nums">
            {index + 1}
            <span className="opacity-40">/{works.length}</span>
          </span>
        </div>
        <Assemble as="h2" className="works-heading block font-display font-extrabold tracking-[-0.05em]" parts={[{ text: "Работы" }]} />
        <div className="works-track">
          {works.map((w, i) => (
            <Panel key={w.slug} w={w} i={i} />
          ))}
        </div>
        <div aria-hidden="true" className="works-progress">
          <i />
        </div>
      </div>
    </section>
  );
}
