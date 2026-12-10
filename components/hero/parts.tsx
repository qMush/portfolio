"use client";

import { bizList, useScramble, type Biz } from "@/components/hero/useBuilder";
import { site, whatsappLink } from "@/lib/site";

export function LabHeader({ accent }: { accent: string }) {
  return (
    <header className="relative z-20 mx-auto flex h-20 w-full max-w-[1320px] items-center justify-between px-5 sm:px-8">
      <a href="/" className="flex items-center gap-2 text-lg font-semibold tracking-[-0.02em]">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: accent }} />
        {site.name}
      </a>
      <nav className="flex items-center gap-6 text-[0.95rem]">
        <a href="#works" className="hidden text-white/60 hover:text-white sm:inline">
          Работы
        </a>
        <a href="#services" className="hidden text-white/60 hover:text-white sm:inline">
          Цены
        </a>
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-white/20 px-4 py-2 font-medium hover:border-white"
        >
          WhatsApp
        </a>
      </nav>
    </header>
  );
}

/** «Сайт для кофейни» — последнее слово перебирает буквы при смене */
export function Headline({ target, accent, className = "" }: { target: Biz; accent: string; className?: string }) {
  const word = useScramble(target.forWhom);
  return (
    <h1 className={`font-semibold tracking-[-0.05em] ${className}`}>
      <span className="block">Сайт для</span>
      <span className="block" style={{ color: accent }} aria-live="polite">
        {word}
      </span>
    </h1>
  );
}

export function Picker({
  targetIndex,
  pick,
  accent,
  className = "",
}: {
  targetIndex: number;
  pick: (i: number) => void;
  accent: string;
  className?: string;
}) {
  return (
    <div role="tablist" aria-label="Выберите ваш бизнес" className={`flex flex-wrap gap-2 ${className}`}>
      {bizList.map((b, i) => {
        const active = i === targetIndex;
        return (
          <button
            key={b.slug}
            role="tab"
            aria-selected={active}
            onClick={() => pick(i)}
            className="rounded-full border px-4 py-2.5 text-base font-medium transition-colors"
            style={
              active
                ? { background: accent, borderColor: accent, color: "#0b0d14" }
                : { borderColor: "rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.8)" }
            }
          >
            {b.label}
          </button>
        );
      })}
    </div>
  );
}

export function Ctas({ target, accent, className = "" }: { target: Biz; accent: string; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <a
        href={`/brief/?type=${target.slug}`}
        className="rounded-full px-7 py-4 text-lg font-semibold text-night transition-[filter] hover:brightness-110"
        style={{ background: accent }}
      >
        Хочу такой сайт
      </a>
      <a
        href={`https://qmush-${target.slug}.vercel.app`}
        target="_blank"
        rel="noopener noreferrer"
        className="rounded-full border border-white/20 px-7 py-4 text-lg font-medium hover:border-white"
      >
        Открыть демо ↗
      </a>
    </div>
  );
}
