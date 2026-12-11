"use client";

import { useRef } from "react";
import { useScrollVar, viewProgress } from "@/lib/scroll";
import { site } from "@/lib/site";

const TEXT = `Я ${site.person}. Делаю сайты для малого бизнеса — без шаблонов и посредников. Сам рисую, сам программирую, сам на связи. Ваш сайт быстро открывается с телефона и приводит заявки.`;

const FACTS = [
  ["1 на 1", "общаетесь напрямую со мной, без менеджеров"],
  ["24 ч", "отвечаю на сообщения в течение дня"],
  ["5 демо", "живых сайтов, которые можно открыть"],
] as const;

/** Обо мне: слова фразы «зажигаются» одно за другим по мере скролла */
export default function About() {
  const ref = useRef<HTMLElement>(null);
  useScrollVar(ref, (el) => viewProgress(el, 0.75, -0.35));
  const words = TEXT.split(" ");

  return (
    <section id="about" ref={ref} className="about relative scroll-mt-24" style={{ ["--n" as string]: words.length }}>
      <div className="mx-auto max-w-[1440px] px-5 py-28 sm:px-8 sm:py-40 lg:px-12">
        <h2 className="section-kicker">Обо мне</h2>
        <p className="about-text mt-8 font-display text-[clamp(1.9rem,4.6vw,4.6rem)] leading-[1.08] font-bold tracking-[-0.035em]">
          <span className="sr-only">{TEXT}</span>
          <span aria-hidden="true">
            {words.map((w, i) => (
              <span key={i} className="about-word" style={{ ["--i" as string]: i }}>
                {w}{" "}
              </span>
            ))}
          </span>
        </p>

        <ul className="mt-20 grid gap-10 sm:mt-28 md:grid-cols-3 md:gap-8">
          {FACTS.map(([big, small], i) => (
            <li key={big} className="about-fact" style={{ ["--i" as string]: i }}>
              <span className="block font-display text-[3.5rem] leading-none font-extrabold tracking-[-0.05em] text-cobalt sm:text-[4.5rem]">
                {big}
              </span>
              <span className="mt-4 block max-w-[24ch] text-lg leading-snug text-ink/65">{small}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
