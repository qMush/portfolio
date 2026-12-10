"use client";

import { useRef, useState, Fragment } from "react";
import { site, works, whatsappLink } from "@/lib/site";

export default function Hero() {
  const [active, setActive] = useState<string | null>(null);
  const peek = useRef<HTMLDivElement>(null);

  // Превью двигаем напрямую через CSS-переменные, без перерисовки React
  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !peek.current) return;
    const w = peek.current.offsetWidth;
    const h = peek.current.offsetHeight;
    const x = Math.min(e.clientX + 28, window.innerWidth - w - 16);
    const y = Math.min(Math.max(e.clientY - h / 2, 16), window.innerHeight - h - 16);
    peek.current.style.setProperty("--x", `${x}px`);
    peek.current.style.setProperty("--y", `${y}px`);
  };

  const current = works.find((w) => w.slug === active);

  return (
    <section className="mx-auto max-w-[1240px] px-5 pt-16 pb-20 sm:px-8 sm:pt-24 sm:pb-28">
      <h1
        onPointerMove={move}
        className="max-w-[20ch] text-[2.5rem] leading-[1.04] font-semibold tracking-[-0.035em] text-balance sm:text-[4rem] lg:text-[5.25rem]"
      >
        Делаю сайты для{" "}
        {works.map((w, i) => (
          <Fragment key={w.slug}>
            <a
              href={`#${w.slug}`}
              className="biz"
              data-active={active === w.slug}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(w.slug)}
              onPointerLeave={() => setActive(null)}
            >
              {w.business}
            </a>
            {i < works.length - 2 ? ", " : i === works.length - 2 ? " и " : "."}
          </Fragment>
        ))}
      </h1>

      <div className="mt-10 flex flex-col gap-8 sm:mt-14 sm:flex-row sm:items-end sm:justify-between">
        <p className="max-w-[46ch] text-lg leading-relaxed text-muted">
          Я {site.person}. Делаю сайты, которые удобно смотреть с телефона, быстро открываются и
          отправляют заявки прямо вам в WhatsApp. Работаю {site.area}.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-accent px-6 py-3.5 font-medium text-white transition-colors hover:bg-accent-ink"
          >
            Написать в WhatsApp
          </a>
          <a
            href="#works"
            className="rounded-full border border-ink/15 px-6 py-3.5 font-medium transition-colors hover:border-ink/40"
          >
            Смотреть работы
          </a>
        </div>
      </div>

      {/* Превью сайта при наведении на название бизнеса (только мышь) */}
      <div ref={peek} className="peek" data-on={!!current} aria-hidden="true">
        {works.map((w) => (
          <img
            key={w.slug}
            src={`/works/${w.slug}-desktop.webp`}
            alt=""
            width={1440}
            height={900}
            className={`w-full rounded-xl border border-ink/10 shadow-[0_24px_60px_-20px_rgba(29,35,48,0.45)] ${
              w.slug === active ? "block" : "hidden"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
