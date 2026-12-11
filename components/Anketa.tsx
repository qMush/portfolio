"use client";

import { useRef } from "react";
import { useScrollVar, viewProgress } from "@/lib/scroll";
import { Assemble } from "@/components/Reveal";

const CARDS = [
  { q: "Чем занимается ваш бизнес?", a: ["Кофейня в центре города"] },
  { q: "Что человек должен сделать на сайте?", a: ["Записаться", "Написать в WhatsApp"] },
  { q: "Примерный бюджет", a: ["60–120 000 ₸"] },
];

const POINTS = [
  ["5 минут", "несколько простых вопросов о бизнесе"],
  ["Без обязательств", "не знаете ответ — просто пропустите"],
  ["План и цена", "в ответ пришлю, каким будет сайт и сколько стоит"],
] as const;

/** Блок анкеты: объясняет, зачем она нужна. Карточки-вопросы раскрываются веером при скролле. */
export default function Anketa() {
  const ref = useRef<HTMLElement>(null);
  useScrollVar(ref, (el) => viewProgress(el, 0.9, 0.1));

  return (
    <section id="anketa" ref={ref} className="anketa relative scroll-mt-20 overflow-hidden">
      <div className="mx-auto grid max-w-[1440px] items-center gap-16 px-5 py-28 sm:px-8 sm:py-40 lg:grid-cols-2 lg:px-12">
        <div>
          <h2 className="section-kicker">Анкета на сайт</h2>
          <Assemble
            as="p"
            className="mt-6 block font-display text-[clamp(2.5rem,4.4vw,4.75rem)] leading-[0.95] font-extrabold tracking-[-0.05em]"
            parts={[
              { text: "Расскажите о бизнесе — я\u00a0предложу " },
              { text: "готовое решение", className: "text-cobalt" },
            ]}
          />
          <ul className="mt-12 grid gap-6" data-reveal="points">
            {POINTS.map(([title, text], i) => (
              <li key={title} style={{ ["--i" as string]: i }} className="anketa-point flex flex-col gap-1 border-t border-white/10 pt-5 sm:flex-row sm:items-baseline sm:gap-4">
                <span className="shrink-0 font-display sm:w-44 text-xl font-bold tracking-[-0.02em]">{title}</span>
                <span className="text-lg text-ink/65">{text}</span>
              </li>
            ))}
          </ul>
          <a href="/brief/" className="btn-primary btn-primary--xl mt-12">
            Заполнить анкету
            <span aria-hidden="true" className="btn-arrow">
              →
            </span>
          </a>
        </div>

        <div aria-hidden="true" className="anketa-stack">
          {CARDS.map((c, i) => (
            <div key={c.q} className="anketa-card" style={{ ["--i" as string]: i - 1 }}>
              <span className="text-base font-medium text-ink/45">Вопрос {i + 1}</span>
              <span className="mt-3 block font-display text-2xl leading-tight font-bold tracking-[-0.02em]">{c.q}</span>
              <span className="mt-6 flex flex-wrap gap-2">
                {c.a.map((a) => (
                  <span key={a} className="rounded-full bg-cobalt px-4 py-2 text-base font-medium text-night">
                    {a}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
