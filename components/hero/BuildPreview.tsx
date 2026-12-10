"use client";

import type { Biz } from "@/components/hero/useBuilder";

/**
 * Окно с демо-сайтом. Во время сборки поверх появляется «каркас»:
 * сетка, блоки-заготовки и счётчик. Потом новый сайт проявляется сверху вниз.
 */
export default function BuildPreview({
  shown,
  target,
  progress,
  building,
  kind = "desktop",
}: {
  shown: Biz;
  target: Biz;
  progress: number;
  building: boolean;
  kind?: "desktop" | "phone";
}) {
  const src = `/works/${shown.slug}-${kind}.webp`;

  return (
    <div className="relative h-full w-full overflow-hidden" style={{ background: target.pastel }}>
      {/* key = slug: при смене сайта картинка монтируется заново и проигрывает «проявку» */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={shown.slug}
        src={src}
        alt={`Демо-сайт: ${shown.label.toLowerCase()}`}
        className="lab-reveal absolute inset-0 h-full w-full object-cover object-top"
        draggable={false}
      />

      {/* Каркас сборки */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 transition-opacity duration-300 ${building ? "opacity-100" : "pointer-events-none opacity-0"}`}
        style={{ background: target.pastel }}
      >
        <div className="lab-grid absolute inset-0" />
        <div className="absolute inset-0 flex flex-col gap-[4%] p-[7%]">
          <div className="lab-block h-[6%] w-[30%]" style={{ animationDelay: "0ms" }} />
          <div className="lab-block h-[14%] w-[78%]" style={{ animationDelay: "120ms" }} />
          <div className="lab-block h-[5%] w-[52%]" style={{ animationDelay: "220ms" }} />
          <div className="flex gap-[4%]">
            <div className="lab-block h-8 w-[22%] rounded-full" style={{ animationDelay: "320ms" }} />
            <div className="lab-block h-8 w-[18%] rounded-full" style={{ animationDelay: "380ms" }} />
          </div>
          <div className="mt-auto grid grid-cols-3 gap-[4%]">
            {[0, 1, 2].map((i) => (
              <div key={i} className="lab-block aspect-[4/3]" style={{ animationDelay: `${460 + i * 90}ms` }} />
            ))}
          </div>
        </div>
        <div className="lab-scan absolute inset-x-0 h-24" />
        <div className="absolute right-3 bottom-3 rounded-md bg-night/85 px-2.5 py-1.5 font-mono text-xs text-white tabular-nums">
          сборка: {target.forWhom} · {progress}%
        </div>
      </div>
    </div>
  );
}
