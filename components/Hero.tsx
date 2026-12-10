"use client";

import BuildPreview from "@/components/hero/BuildPreview";
import { useBuilder } from "@/components/hero/useBuilder";
import { Ctas, Headline, LabHeader, Picker } from "@/components/hero/parts";

const ACCENT = "#5b8cff"; // тот же цвет, что --color-cobalt в globals.css

/**
 * Первый экран «Сайт под ваш бизнес»: выбираешь бизнес —
 * на фоне пересобирается настоящий демо-сайт под него.
 */
export default function Hero() {
  const b = useBuilder();
  return (
    <section
      id="top"
      className="relative min-h-[100svh] overflow-hidden bg-night text-white"
      style={{ ["--lab-accent" as string]: ACCENT }}
    >
      {/* Демо-сайт на фоне: на компьютере — десктоп-версия справа, на телефоне — мобильная */}
      <div className="absolute top-20 right-0 bottom-0 hidden w-[72%] overflow-hidden rounded-tl-3xl lg:block">
        <BuildPreview {...b} kind="desktop" />
        <div className="absolute inset-0 bg-gradient-to-r from-night via-night/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent to-night/40" />
      </div>
      <div className="absolute inset-x-0 top-16 h-[52svh] opacity-35 blur-[1.5px] lg:hidden">
        <BuildPreview {...b} kind="phone" />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-night/75 to-night/60" />
      </div>

      <div className="relative z-10 flex min-h-[100svh] flex-col">
        <LabHeader accent={ACCENT} />
        <div className="mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-end px-5 pb-10 sm:px-8 sm:pb-14">
          <Headline
            target={b.target}
            accent={ACCENT}
            className="max-w-[12ch] text-[3.5rem] leading-[0.92] sm:text-[6rem] lg:text-[7.5rem]"
          />
          <div className="mt-8 flex flex-wrap items-end justify-between gap-8 sm:mt-10">
            <div>
              <p className="mb-4 text-lg text-white/60">Выберите бизнес:</p>
              <Picker targetIndex={b.targetIndex} pick={b.pick} accent={ACCENT} />
            </div>
            <Ctas target={b.target} accent={ACCENT} />
          </div>
          <div className="mt-8 h-px w-full bg-white/10 sm:mt-10">
            <div className="h-px" style={{ width: `${b.progress}%`, background: ACCENT }} />
          </div>
        </div>
      </div>
    </section>
  );
}
