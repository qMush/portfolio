"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { site } from "@/lib/site";
import { heroProgress, useScrollVar } from "@/lib/scroll";

// 3D грузится отдельным файлом уже после того, как текст показан
const GlassScene = dynamic(() => import("@/components/GlassScene"), { ssr: false });

/**
 * Первый экран: стеклянный 3D-объект и крупный заголовок.
 * ПК: экран закреплён — строки заголовка разъезжаются, узел выезжает в центр, растёт,
 * крутится и пролетает сквозь камеру, открывая блок работ.
 */
export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const [scene, setScene] = useState<{ mobile: boolean; reduced: boolean } | null>(null);

  useScrollVar(ref, heroProgress);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 1023px)").matches || navigator.hardwareConcurrency <= 4;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Даём странице отрисоваться, потом подгружаем 3D
    const id = window.setTimeout(() => setScene({ mobile, reduced }), 250);
    return () => window.clearTimeout(id);
  }, []);

  return (
    <section id="top" ref={ref} className="hero relative">
      <div className="hero-stage relative min-h-[100svh] overflow-hidden">
        <div aria-hidden="true" className="hero-glow" />
      {/* В конце сцены объект растворяется, открывая блок работ */}
      <div className="hero-3d absolute inset-0">{scene && <GlassScene {...scene} section={ref} />}</div>
      {/* Плавный переход в фон внизу, чтобы свечение не обрывалось линией */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-b from-transparent to-paper" />

      <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-5 pt-28 pb-10 sm:px-8 sm:pb-14 lg:px-12">
        <h1 className="hero-title font-display font-extrabold tracking-[-0.05em]">
          <span className="hero-line hero-line--a">Сайты, которые</span>
          <span className="hero-line hero-line--b text-cobalt">приводят клиентов</span>
        </h1>

        <div className="hero-foot mt-8 flex flex-col gap-8 sm:mt-10 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-[34ch] text-lg leading-snug text-ink/70 sm:text-xl">
            Для малого бизнеса {site.area.replace(", онлайн", "")}. Заявки — сразу в WhatsApp.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#anketa" className="btn-primary">
              Заполнить анкету
            </a>
            <a href="#works" className="btn-ghost">
              Смотреть работы
            </a>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
